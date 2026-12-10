import crypto from 'node:crypto';
import type { VercelRequest, VercelResponse } from '@vercel/node';

export interface ListenTrack {
  id: string;
  title: string;
  artist: string;
  durationSeconds: number;
  thumbnailURL: string | null;
}

export interface PublicListenState {
  roomCode: string;
  hostName: string;
  track: ListenTrack | null;
  positionSeconds: number;
  isPlaying: boolean;
  updatedAtMs: number;
  peersCount: number;
}

interface StoredRoom {
  roomCode: string;
  hostToken: string;
  hostName: string;
  track: ListenTrack | null;
  positionSeconds: number;
  isPlaying: boolean;
  updatedAtMs: number;
  lastActivityMs: number;
}

type StoreResult<T> = { ok: true; value: T } | { ok: false; unavailable: true };

const ROOM_CODE_RE = /^AUR-[A-Z0-9]{4,6}$/;
const GUEST_ID_RE = /^[A-Za-z0-9_-]{3,64}$/;
const ROOM_CHARSET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const ROOM_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours
const ROOM_TTL_SECONDS = 7200;
const GUEST_TTL_MS = 30 * 1000; // 30 seconds
const MAX_ACTIVE_ROOMS = 500;
const MAX_GUESTS_PER_ROOM = 200;
const MAX_POSITION_SECONDS = 86400;

const RATE_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQ_PER_WINDOW = 240;
const CREATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_CREATES_PER_WINDOW = 25;
const MAX_RATE_KEYS = 2000;
const REDIS_TIMEOUT_MS = 2500;
const STORE_UNAVAILABLE_MSG = 'Layanan ruang sementara sibuk, coba lagi.';

const memoryRooms = new Map<string, StoredRoom>();
const memoryGuests = new Map<string, Map<string, number>>();
const ipRequests = new Map<string, number[]>();
const ipCreates = new Map<string, number[]>();

function getClientIp(req: VercelRequest): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim();
  }
  if (Array.isArray(fwd) && fwd[0]) {
    return fwd[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function normalizeHostEnv(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed.includes('://') ? trimmed : `https://${trimmed}`);
    return parsed.hostname || null;
  } catch {
    return null;
  }
}

function isAllowedOrigin(origin: string | undefined): boolean {
  if (!origin) return true; // Native Aurora Android/iOS/Windows apps & same-origin
  try {
    const parsed = new URL(origin);
    const host = parsed.hostname.toLowerCase();
    if (parsed.protocol === 'https:') {
      if (host === 'aurora.naan.my.id' || host === 'aurora-web.vercel.app') {
        return true;
      }
      const vercelUrlHost = normalizeHostEnv(process.env.VERCEL_URL);
      const vercelBranchHost = normalizeHostEnv(process.env.VERCEL_BRANCH_URL);
      return (vercelUrlHost !== null && host === vercelUrlHost) || (vercelBranchHost !== null && host === vercelBranchHost);
    }
    if (parsed.protocol === 'http:') {
      return host === 'localhost' || host === '127.0.0.1';
    }
    return false;
  } catch {
    return false;
  }
}

function applySecurityHeaders(req: VercelRequest, res: VercelResponse): boolean {
  res.setHeader('Cache-Control', 'no-store');
  const origin = req.headers.origin;
  if (!isAllowedOrigin(origin)) {
    return false;
  }
  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
  return true;
}

function checkRateLimit(
  store: Map<string, number[]>,
  ip: string,
  now: number,
  windowMs: number,
  maxHits: number
): boolean {
  if (store.size >= MAX_RATE_KEYS) {
    for (const [key, timestamps] of store.entries()) {
      const active = timestamps.filter((ts) => now - ts < windowMs);
      if (active.length === 0) {
        store.delete(key);
      } else {
        store.set(key, active);
      }
    }
    // Evict oldest keys if map is still above capacity after pruning expired entries
    if (store.size >= MAX_RATE_KEYS && !store.has(ip)) {
      for (const oldestKey of store.keys()) {
        store.delete(oldestKey);
        if (store.size < MAX_RATE_KEYS) break;
      }
    }
  }
  const recent = (store.get(ip) || []).filter((ts) => now - ts < windowMs);
  if (recent.length >= maxHits) {
    store.delete(ip);
    store.set(ip, recent);
    return false;
  }
  store.delete(ip);
  store.set(ip, [...recent, now]);
  return true;
}

function sanitizeLine(raw: unknown, maxLen: number): string {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(/[\r\n\t\u0000-\u001F\u007F]+/g, ' ')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

function isBlockedThumbnailHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, '').replace(/\.+$/, '');
  if (!host || !host.includes('.')) return true;
  if (
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal')
  ) {
    return true;
  }
  // Reject IPv6 literals (covers ::1, ::, link-local fe80::, ULA fc00::/fd00::, IPv4-mapped ::ffff:*)
  if (host.includes(':')) {
    return true;
  }
  const ipv4Match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
  if (ipv4Match) {
    const a = Number(ipv4Match[1]);
    const b = Number(ipv4Match[2]);
    const c = Number(ipv4Match[3]);
    const d = Number(ipv4Match[4]);
    if (a > 255 || b > 255 || c > 255 || d > 255) return true;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
  }
  return false;
}

function sanitizeThumbnailUrl(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 512 || /[\u0000-\u001F\u007F]/.test(trimmed)) {
    return null;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') {
      return null;
    }
    if (parsed.username || parsed.password) {
      return null;
    }
    if (isBlockedThumbnailHost(parsed.hostname)) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function normalizeRoomCode(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const normalized = raw.trim().toUpperCase();
  return ROOM_CODE_RE.test(normalized) ? normalized : null;
}

function normalizeGuestId(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  return GUEST_ID_RE.test(trimmed) ? trimmed : null;
}

function parseFiniteSeconds(raw: unknown): number | null {
  if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 0 || raw > MAX_POSITION_SECONDS) {
    return null;
  }
  return Math.round(raw * 1000) / 1000;
}

function sanitizeTrack(raw: unknown): { ok: true; value: ListenTrack | null } | { ok: false; error: string } {
  if (raw === null || raw === undefined) {
    return { ok: true, value: null };
  }
  if (typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, error: 'Format track tidak valid.' };
  }
  const obj = raw as Record<string, unknown>;
  const id = sanitizeLine(obj.id, 128);
  const title = sanitizeLine(obj.title, 160);
  if (!id || !title) {
    return { ok: false, error: 'Track wajib memiliki id dan title yang valid.' };
  }
  const artist = sanitizeLine(obj.artist, 140) || 'Artis tidak diketahui';
  const durationRaw = obj.durationSeconds;
  let durationSeconds = 0;
  if (durationRaw !== undefined && durationRaw !== null) {
    const parsedDuration = parseFiniteSeconds(durationRaw);
    if (parsedDuration === null) {
      return { ok: false, error: 'Durasi track tidak valid.' };
    }
    durationSeconds = parsedDuration;
  }
  const thumbnailURL = sanitizeThumbnailUrl(obj.thumbnailURL ?? obj.thumbnailUrl);
  return {
    ok: true,
    value: { id, title, artist, durationSeconds, thumbnailURL },
  };
}

function hasExplicitHostToken(body: Record<string, unknown>): boolean {
  if (body.hostToken === undefined || body.hostToken === null) {
    return false;
  }
  if (
    body.hostToken === '' &&
    typeof body.guestId === 'string' &&
    body.guestId.trim().length > 0
  ) {
    return false;
  }
  return true;
}

function verifyHostToken(expected: string, provided: unknown): boolean {
  if (typeof provided !== 'string' || provided.length === 0 || provided.length > 256 || !expected) {
    return false;
  }
  const expectedDigest = crypto.createHash('sha256').update(expected).digest();
  const providedDigest = crypto.createHash('sha256').update(provided).digest();
  return crypto.timingSafeEqual(expectedDigest, providedDigest);
}

function toPublicState(room: StoredRoom, activeGuestCount: number): PublicListenState {
  return {
    roomCode: room.roomCode,
    hostName: room.hostName,
    track: room.track,
    positionSeconds: room.positionSeconds,
    isPlaying: room.isPlaying,
    updatedAtMs: room.updatedAtMs,
    peersCount: 1 + activeGuestCount,
  };
}

interface RedisConfig {
  url: string;
  token: string;
}

function getRedisConfig(): RedisConfig | null {
  const url = (process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '')
    .trim()
    .replace(/\/+$/, '');
  const token = (process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '').trim();
  return url && token ? { url, token } : null;
}

async function runRedisCommand(
  cfg: RedisConfig,
  args: readonly (string | number)[]
): Promise<{ ok: true; result: unknown } | { ok: false }> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REDIS_TIMEOUT_MS);
  try {
    const resp = await fetch(cfg.url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${cfg.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(args),
      signal: controller.signal,
    });
    if (!resp.ok) return { ok: false };
    const payload: unknown = await resp.json();
    if (!payload || typeof payload !== 'object' || Array.isArray(payload) || 'error' in payload) {
      return { ok: false };
    }
    return { ok: true, result: (payload as { result?: unknown }).result };
  } catch {
    return { ok: false };
  } finally {
    clearTimeout(timeout);
  }
}

function roomRedisKey(roomCode: string): string {
  return `aurora:listen:room:${roomCode}`;
}

function guestsRedisKey(roomCode: string): string {
  return `aurora:listen:guests:${roomCode}`;
}

function pruneExpiredMemoryRooms(now: number): void {
  for (const [code, room] of memoryRooms.entries()) {
    if (now - room.lastActivityMs > ROOM_TTL_MS) {
      memoryRooms.delete(code);
      memoryGuests.delete(code);
    }
  }
}

function isStoredRoom(raw: unknown): raw is StoredRoom {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
  const r = raw as Record<string, unknown>;
  return (
    typeof r.roomCode === 'string' &&
    typeof r.hostToken === 'string' &&
    typeof r.hostName === 'string' &&
    typeof r.positionSeconds === 'number' &&
    typeof r.isPlaying === 'boolean' &&
    typeof r.updatedAtMs === 'number' &&
    typeof r.lastActivityMs === 'number'
  );
}

async function loadRoom(roomCode: string, now: number): Promise<StoreResult<StoredRoom | null>> {
  const cfg = getRedisConfig();
  if (cfg) {
    const redisRes = await runRedisCommand(cfg, ['GET', roomRedisKey(roomCode)]);
    if (!redisRes.ok) {
      return { ok: false, unavailable: true };
    }
    if (typeof redisRes.result !== 'string') {
      return { ok: true, value: null };
    }
    try {
      const parsed: unknown = JSON.parse(redisRes.result);
      if (!isStoredRoom(parsed) || now - parsed.lastActivityMs > ROOM_TTL_MS) {
        await deleteRoom(roomCode);
        return { ok: true, value: null };
      }
      return { ok: true, value: parsed };
    } catch {
      return { ok: true, value: null };
    }
  }

  const cached = memoryRooms.get(roomCode);
  if (!cached) return { ok: true, value: null };
  if (now - cached.lastActivityMs > ROOM_TTL_MS) {
    memoryRooms.delete(roomCode);
    memoryGuests.delete(roomCode);
    return { ok: true, value: null };
  }
  return { ok: true, value: cached };
}

async function saveRoom(room: StoredRoom, now: number, isNew: boolean): Promise<StoreResult<boolean>> {
  const cfg = getRedisConfig();
  if (cfg) {
    const redisRes = await runRedisCommand(cfg, [
      'SET',
      roomRedisKey(room.roomCode),
      JSON.stringify(room),
      'EX',
      ROOM_TTL_SECONDS,
    ]);
    if (!redisRes.ok) {
      return { ok: false, unavailable: true };
    }
    return { ok: true, value: true };
  }

  pruneExpiredMemoryRooms(now);
  if (isNew && !memoryRooms.has(room.roomCode) && memoryRooms.size >= MAX_ACTIVE_ROOMS) {
    return { ok: true, value: false };
  }
  memoryRooms.set(room.roomCode, room);
  return { ok: true, value: true };
}

async function deleteRoom(roomCode: string): Promise<StoreResult<void>> {
  const cfg = getRedisConfig();
  if (cfg) {
    const res = await runRedisCommand(cfg, ['DEL', roomRedisKey(roomCode), guestsRedisKey(roomCode)]);
    if (!res.ok) {
      return { ok: false, unavailable: true };
    }
    return { ok: true, value: undefined };
  }
  memoryRooms.delete(roomCode);
  memoryGuests.delete(roomCode);
  return { ok: true, value: undefined };
}

function parseRedisHashEntries(raw: unknown): Array<[string, number]> {
  const entries: Array<[string, number]> = [];
  if (Array.isArray(raw)) {
    for (let i = 0; i + 1 < raw.length; i += 2) {
      const id = String(raw[i]);
      const ts = Number(raw[i + 1]);
      if (Number.isFinite(ts)) {
        entries.push([id, ts]);
      }
    }
    return entries;
  }
  if (raw && typeof raw === 'object') {
    for (const [id, val] of Object.entries(raw as Record<string, unknown>)) {
      const ts = Number(val);
      if (Number.isFinite(ts)) {
        entries.push([id, ts]);
      }
    }
  }
  return entries;
}

async function readActiveGuests(
  roomCode: string,
  now: number
): Promise<StoreResult<{ active: Map<string, number>; staleIds: string[] }>> {
  const cfg = getRedisConfig();
  if (cfg) {
    const res = await runRedisCommand(cfg, ['HGETALL', guestsRedisKey(roomCode)]);
    if (!res.ok) {
      return { ok: false, unavailable: true };
    }
    const active = new Map<string, number>();
    const staleIds: string[] = [];
    for (const [id, lastSeen] of parseRedisHashEntries(res.result)) {
      if (now - lastSeen <= GUEST_TTL_MS) {
        active.set(id, lastSeen);
      } else {
        staleIds.push(id);
      }
    }
    return { ok: true, value: { active, staleIds } };
  }

  const existing = memoryGuests.get(roomCode);
  const active = new Map<string, number>();
  const staleIds: string[] = [];
  if (existing) {
    for (const [id, lastSeen] of existing.entries()) {
      if (now - lastSeen <= GUEST_TTL_MS) {
        active.set(id, lastSeen);
      } else {
        staleIds.push(id);
      }
    }
    if (staleIds.length > 0) {
      if (active.size === 0) {
        memoryGuests.delete(roomCode);
      } else {
        memoryGuests.set(roomCode, active);
      }
    }
  }
  return { ok: true, value: { active, staleIds } };
}

async function getActiveGuestCount(roomCode: string, now: number): Promise<StoreResult<number>> {
  const guestsRes = await readActiveGuests(roomCode, now);
  if (!guestsRes.ok) return guestsRes;

  const { active, staleIds } = guestsRes.value;
  const cfg = getRedisConfig();
  if (cfg && staleIds.length > 0) {
    await runRedisCommand(cfg, ['HDEL', guestsRedisKey(roomCode), ...staleIds]);
  }
  return { ok: true, value: active.size };
}

async function touchGuestPresence(
  roomCode: string,
  guestId: string,
  now: number
): Promise<StoreResult<number>> {
  const guestsRes = await readActiveGuests(roomCode, now);
  if (!guestsRes.ok) return guestsRes;

  const { active, staleIds } = guestsRes.value;
  const canInsert = active.has(guestId) || active.size < MAX_GUESTS_PER_ROOM;
  const cfg = getRedisConfig();

  if (cfg) {
    if (staleIds.length > 0) {
      await runRedisCommand(cfg, ['HDEL', guestsRedisKey(roomCode), ...staleIds]);
    }
    if (canInsert) {
      const setRes = await runRedisCommand(cfg, [
        'HSET',
        guestsRedisKey(roomCode),
        guestId,
        String(now),
      ]);
      if (!setRes.ok) return { ok: false, unavailable: true };
      await runRedisCommand(cfg, ['EXPIRE', guestsRedisKey(roomCode), ROOM_TTL_SECONDS]);
      active.set(guestId, now);
    }
    return { ok: true, value: active.size };
  }

  if (canInsert) {
    const next = new Map(active);
    next.set(guestId, now);
    memoryGuests.set(roomCode, next);
    return { ok: true, value: next.size };
  }
  return { ok: true, value: active.size };
}

async function removeGuestPresence(
  roomCode: string,
  guestId: string,
  now: number
): Promise<StoreResult<number>> {
  const guestsRes = await readActiveGuests(roomCode, now);
  if (!guestsRes.ok) return guestsRes;

  const { active, staleIds } = guestsRes.value;
  active.delete(guestId);
  const cfg = getRedisConfig();

  if (cfg) {
    const delFields = Array.from(new Set([...staleIds, guestId]));
    const delRes = await runRedisCommand(cfg, ['HDEL', guestsRedisKey(roomCode), ...delFields]);
    if (!delRes.ok) return { ok: false, unavailable: true };
    return { ok: true, value: active.size };
  }

  if (active.size === 0) {
    memoryGuests.delete(roomCode);
  } else {
    memoryGuests.set(roomCode, new Map(active));
  }
  return { ok: true, value: active.size };
}

async function clearGuestPresence(roomCode: string): Promise<StoreResult<void>> {
  const cfg = getRedisConfig();
  if (cfg) {
    const res = await runRedisCommand(cfg, ['DEL', guestsRedisKey(roomCode)]);
    if (!res.ok) return { ok: false, unavailable: true };
    return { ok: true, value: undefined };
  }
  memoryGuests.delete(roomCode);
  return { ok: true, value: undefined };
}

function generateRoomCode(): string {
  const bytes = crypto.randomBytes(4);
  let suffix = '';
  for (let i = 0; i < 4; i += 1) {
    suffix += ROOM_CHARSET[bytes[i] % ROOM_CHARSET.length];
  }
  return `AUR-${suffix}`;
}

async function allocateRoomCode(now: number): Promise<StoreResult<string | null>> {
  for (let attempt = 0; attempt < 12; attempt += 1) {
    const candidate = generateRoomCode();
    const existing = await loadRoom(candidate, now);
    if (!existing.ok) return existing;
    if (!existing.value) return { ok: true, value: candidate };
  }
  return { ok: true, value: null };
}

function parseRequestBody(req: VercelRequest): Record<string, unknown> | null {
  if (req.body && typeof req.body === 'object' && !Array.isArray(req.body)) {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string' && req.body.trim().length > 0) {
    try {
      const parsed: unknown = JSON.parse(req.body);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
    } catch {
      return null;
    }
  }
  return null;
}

function readSingleQuery(value: string | string[] | undefined): string | undefined {
  if (typeof value === 'string') return value;
  if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
  return undefined;
}

function respondUnavailable(res: VercelResponse, now: number) {
  return res.status(503).json({
    ok: false,
    serverNowMs: now,
    error: STORE_UNAVAILABLE_MSG,
  });
}

async function handleGet(req: VercelRequest, res: VercelResponse, now: number) {
  const roomCode = normalizeRoomCode(readSingleQuery(req.query.room));
  if (!roomCode) {
    return res.status(400).json({
      ok: false,
      serverNowMs: now,
      error: 'Format kode ruang tidak valid (contoh: AUR-7K2M).',
    });
  }

  const rawGuestId = readSingleQuery(req.query.guestId);
  let guestId: string | null = null;
  if (rawGuestId !== undefined && rawGuestId.trim().length > 0) {
    guestId = normalizeGuestId(rawGuestId);
    if (!guestId) {
      return res.status(400).json({
        ok: false,
        serverNowMs: now,
        error: 'Format guestId tidak valid.',
      });
    }
  }

  const roomRes = await loadRoom(roomCode, now);
  if (!roomRes.ok) return respondUnavailable(res, now);
  const room = roomRes.value;
  if (!room) {
    return res.status(404).json({
      ok: false,
      serverNowMs: now,
      error: 'Ruang tidak ditemukan atau sudah berakhir.',
    });
  }

  const countRes = guestId
    ? await touchGuestPresence(roomCode, guestId, now)
    : await getActiveGuestCount(roomCode, now);
  if (!countRes.ok) return respondUnavailable(res, now);

  return res.status(200).json({
    ok: true,
    serverNowMs: now,
    state: toPublicState(room, countRes.value),
  });
}

async function handleCreate(body: Record<string, unknown>, ip: string, res: VercelResponse, now: number) {
  if (!checkRateLimit(ipCreates, ip, now, CREATE_WINDOW_MS, MAX_CREATES_PER_WINDOW)) {
    return res.status(429).json({
      ok: false,
      serverNowMs: now,
      error: 'Terlalu banyak ruang dibuat. Coba lagi beberapa menit lagi.',
    });
  }

  let roomCode: string | null = null;
  let existingRoom: StoredRoom | null = null;
  if (body.roomCode !== undefined && body.roomCode !== null && body.roomCode !== '') {
    roomCode = normalizeRoomCode(body.roomCode);
    if (!roomCode) {
      return res.status(400).json({
        ok: false,
        serverNowMs: now,
        error: 'Format roomCode harus AUR-XXXX (4–6 karakter alfanumerik).',
      });
    }
    const existingRes = await loadRoom(roomCode, now);
    if (!existingRes.ok) return respondUnavailable(res, now);
    existingRoom = existingRes.value;
    if (existingRoom && !verifyHostToken(existingRoom.hostToken, body.hostToken)) {
      return res.status(409).json({
        ok: false,
        serverNowMs: now,
        error: 'Kode ruang sedang dipakai sesi lain.',
      });
    }
  } else {
    const allocatedRes = await allocateRoomCode(now);
    if (!allocatedRes.ok) return respondUnavailable(res, now);
    roomCode = allocatedRes.value;
    if (!roomCode) {
      return res.status(503).json({
        ok: false,
        serverNowMs: now,
        error: 'Server sedang sibuk membuat kode ruang. Coba lagi.',
      });
    }
  }

  const trackResult = sanitizeTrack(body.track);
  if (!trackResult.ok) {
    return res.status(400).json({ ok: false, serverNowMs: now, error: trackResult.error });
  }

  let positionSeconds = 0;
  if (body.positionSeconds !== undefined) {
    const parsedPos = parseFiniteSeconds(body.positionSeconds);
    if (parsedPos === null) {
      return res.status(400).json({ ok: false, serverNowMs: now, error: 'positionSeconds tidak valid.' });
    }
    positionSeconds = parsedPos;
  }

  if (body.isPlaying !== undefined && typeof body.isPlaying !== 'boolean') {
    return res.status(400).json({ ok: false, serverNowMs: now, error: 'isPlaying harus berupa boolean.' });
  }
  const isPlaying = body.isPlaying === true;
  const hostName = sanitizeLine(body.hostName, 48) || 'Host Aurora';
  const hostToken = existingRoom
    ? existingRoom.hostToken
    : crypto.randomBytes(24).toString('base64url');

  const newRoom: StoredRoom = {
    roomCode,
    hostToken,
    hostName,
    track: trackResult.value,
    positionSeconds,
    isPlaying,
    updatedAtMs: now,
    lastActivityMs: now,
  };

  const saveRes = await saveRoom(newRoom, now, !existingRoom);
  if (!saveRes.ok) return respondUnavailable(res, now);
  if (!saveRes.value) {
    return res.status(503).json({
      ok: false,
      serverNowMs: now,
      error: 'Kapasitas ruang aktif sementara penuh. Coba beberapa saat lagi.',
    });
  }

  let activeGuestCount = 0;
  if (existingRoom) {
    const countRes = await getActiveGuestCount(roomCode, now);
    if (!countRes.ok) return respondUnavailable(res, now);
    activeGuestCount = countRes.value;
  } else {
    const clearRes = await clearGuestPresence(roomCode);
    if (!clearRes.ok) return respondUnavailable(res, now);
  }

  return res.status(200).json({
    ok: true,
    roomCode,
    hostToken,
    serverNowMs: now,
    state: toPublicState(newRoom, activeGuestCount),
  });
}

async function handleSync(body: Record<string, unknown>, res: VercelResponse, now: number) {
  const roomCode = normalizeRoomCode(body.roomCode);
  if (!roomCode) {
    return res.status(400).json({ ok: false, serverNowMs: now, error: 'roomCode tidak valid.' });
  }

  const roomRes = await loadRoom(roomCode, now);
  if (!roomRes.ok) return respondUnavailable(res, now);
  const room = roomRes.value;
  if (!room) {
    return res.status(404).json({
      ok: false,
      serverNowMs: now,
      error: 'Ruang tidak ditemukan atau sudah berakhir.',
    });
  }

  if (!verifyHostToken(room.hostToken, body.hostToken)) {
    return res.status(403).json({
      ok: false,
      serverNowMs: now,
      error: 'Token host tidak valid.',
    });
  }

  let nextTrack = room.track;
  if ('track' in body) {
    const trackResult = sanitizeTrack(body.track);
    if (!trackResult.ok) {
      return res.status(400).json({ ok: false, serverNowMs: now, error: trackResult.error });
    }
    nextTrack = trackResult.value;
  }

  let nextPosition = room.positionSeconds;
  if (body.positionSeconds !== undefined) {
    const parsedPos = parseFiniteSeconds(body.positionSeconds);
    if (parsedPos === null) {
      return res.status(400).json({ ok: false, serverNowMs: now, error: 'positionSeconds tidak valid.' });
    }
    nextPosition = parsedPos;
  }

  let nextPlaying = room.isPlaying;
  if (body.isPlaying !== undefined) {
    if (typeof body.isPlaying !== 'boolean') {
      return res.status(400).json({ ok: false, serverNowMs: now, error: 'isPlaying harus berupa boolean.' });
    }
    nextPlaying = body.isPlaying;
  }

  const nextHostName = sanitizeLine(body.hostName, 48) || room.hostName;
  const updatedRoom: StoredRoom = {
    ...room,
    hostName: nextHostName,
    track: nextTrack,
    positionSeconds: nextPosition,
    isPlaying: nextPlaying,
    updatedAtMs: now,
    lastActivityMs: now,
  };

  const saveRes = await saveRoom(updatedRoom, now, false);
  if (!saveRes.ok) return respondUnavailable(res, now);

  const countRes = await getActiveGuestCount(roomCode, now);
  if (!countRes.ok) return respondUnavailable(res, now);

  return res.status(200).json({
    ok: true,
    roomCode,
    serverNowMs: now,
    state: toPublicState(updatedRoom, countRes.value),
  });
}

async function handleHeartbeat(body: Record<string, unknown>, res: VercelResponse, now: number) {
  const roomCode = normalizeRoomCode(body.roomCode);
  if (!roomCode) {
    return res.status(400).json({ ok: false, serverNowMs: now, error: 'roomCode tidak valid.' });
  }

  const roomRes = await loadRoom(roomCode, now);
  if (!roomRes.ok) return respondUnavailable(res, now);
  const room = roomRes.value;
  if (!room) {
    return res.status(404).json({
      ok: false,
      serverNowMs: now,
      error: 'Ruang tidak ditemukan atau sudah berakhir.',
    });
  }

  if (hasExplicitHostToken(body)) {
    if (!verifyHostToken(room.hostToken, body.hostToken)) {
      return res.status(403).json({ ok: false, serverNowMs: now, error: 'Token host tidak valid.' });
    }
    const refreshed: StoredRoom = {
      ...room,
      lastActivityMs: now,
    };
    const saveRes = await saveRoom(refreshed, now, false);
    if (!saveRes.ok) return respondUnavailable(res, now);

    const countRes = await getActiveGuestCount(roomCode, now);
    if (!countRes.ok) return respondUnavailable(res, now);

    return res.status(200).json({
      ok: true,
      roomCode,
      serverNowMs: now,
      state: toPublicState(refreshed, countRes.value),
    });
  }

  const guestId = normalizeGuestId(body.guestId);
  if (!guestId) {
    return res.status(400).json({
      ok: false,
      serverNowMs: now,
      error: 'Sertakan hostToken atau guestId yang valid.',
    });
  }

  const countRes = await touchGuestPresence(roomCode, guestId, now);
  if (!countRes.ok) return respondUnavailable(res, now);

  return res.status(200).json({
    ok: true,
    roomCode,
    serverNowMs: now,
    state: toPublicState(room, countRes.value),
  });
}

async function handleLeave(body: Record<string, unknown>, res: VercelResponse, now: number) {
  const roomCode = normalizeRoomCode(body.roomCode);
  if (!roomCode) {
    return res.status(400).json({ ok: false, serverNowMs: now, error: 'roomCode tidak valid.' });
  }

  const roomRes = await loadRoom(roomCode, now);
  if (!roomRes.ok) return respondUnavailable(res, now);
  const room = roomRes.value;
  if (!room) {
    return res.status(404).json({
      ok: false,
      serverNowMs: now,
      error: 'Ruang tidak ditemukan atau sudah berakhir.',
    });
  }

  if (hasExplicitHostToken(body)) {
    if (!verifyHostToken(room.hostToken, body.hostToken)) {
      return res.status(403).json({ ok: false, serverNowMs: now, error: 'Token host tidak valid.' });
    }
    const delRes = await deleteRoom(roomCode);
    if (!delRes.ok) return respondUnavailable(res, now);
    return res.status(200).json({
      ok: true,
      roomCode,
      closed: true,
      serverNowMs: now,
      state: null,
    });
  }

  const guestId = normalizeGuestId(body.guestId);
  if (!guestId) {
    return res.status(400).json({
      ok: false,
      serverNowMs: now,
      error: 'Sertakan hostToken atau guestId untuk keluar dari ruang.',
    });
  }

  const countRes = await removeGuestPresence(roomCode, guestId, now);
  if (!countRes.ok) return respondUnavailable(res, now);

  return res.status(200).json({
    ok: true,
    roomCode,
    closed: false,
    serverNowMs: now,
    state: toPublicState(room, countRes.value),
  });
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const now = Date.now();
  if (!applySecurityHeaders(req, res)) {
    return res.status(403).json({ ok: false, serverNowMs: now, error: 'Origin tidak diizinkan.' });
  }

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST, OPTIONS');
    return res.status(405).json({ ok: false, serverNowMs: now, error: 'Method tidak didukung.' });
  }

  const ip = getClientIp(req);
  if (!checkRateLimit(ipRequests, ip, now, RATE_WINDOW_MS, MAX_REQ_PER_WINDOW)) {
    return res.status(429).json({
      ok: false,
      serverNowMs: now,
      error: 'Terlalu banyak permintaan. Tunggu beberapa detik lalu coba lagi.',
    });
  }

  if (req.method === 'GET') {
    return handleGet(req, res, now);
  }

  const body = parseRequestBody(req);
  if (!body) {
    return res.status(400).json({
      ok: false,
      serverNowMs: now,
      error: 'Body JSON tidak valid.',
    });
  }

  switch (body.action) {
    case 'create':
      return handleCreate(body, ip, res, now);
    case 'sync':
      return handleSync(body, res, now);
    case 'heartbeat':
      return handleHeartbeat(body, res, now);
    case 'leave':
      return handleLeave(body, res, now);
    default:
      return res.status(400).json({
        ok: false,
        serverNowMs: now,
        error: 'Action harus berupa create, sync, heartbeat, atau leave.',
      });
  }
}
