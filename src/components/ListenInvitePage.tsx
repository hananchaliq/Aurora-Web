import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  ExternalLink,
  Music2,
  Pause,
  Radio,
  RefreshCw,
} from 'lucide-react';
import { AURORA_DOMAIN, AURORA_VERSION } from '../data/auroraData';

interface ListenTrack {
  id: string;
  title: string;
  artist: string;
  durationSeconds: number;
  thumbnailURL: string | null;
}

interface ListenRoomState {
  roomCode: string;
  hostName: string;
  track: ListenTrack | null;
  positionSeconds: number;
  isPlaying: boolean;
  updatedAtMs: number;
  peersCount: number;
}

interface ListenApiResponse {
  ok?: boolean;
  serverNowMs?: number;
  state?: ListenRoomState;
  error?: string;
}

type FetchPhase = 'loading' | 'live' | 'not_found' | 'error';

const ROOM_CODE_RE = /^AUR-[A-Z0-9]{4,6}$/;
const POLL_INTERVAL_MS = 3000;

function formatClock(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function computeDisplayPosition(state: ListenRoomState | null, offsetMs: number, nowMs: number): number {
  if (!state) return 0;
  const duration = state.track?.durationSeconds ?? 0;
  const elapsed = state.isPlaying ? Math.max(0, (nowMs + offsetMs - state.updatedAtMs) / 1000) : 0;
  const raw = Math.max(0, state.positionSeconds + elapsed);
  return duration > 0 ? Math.min(duration, raw) : raw;
}

export interface ListenInvitePageProps {
  roomCode: string | null;
  rawSegment?: string;
}

export const ListenInvitePage: React.FC<ListenInvitePageProps> = ({ roomCode, rawSegment = '' }) => {
  const [phase, setPhase] = useState<FetchPhase>(roomCode ? 'loading' : 'not_found');
  const [roomState, setRoomState] = useState<ListenRoomState | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [artBroken, setArtBroken] = useState(false);
  const [manualCode, setManualCode] = useState(() => rawSegment.toUpperCase());
  const [manualError, setManualError] = useState<string | null>(null);
  const [displayPos, setDisplayPos] = useState(0);
  const [pollEpoch, setPollEpoch] = useState(0);

  const offsetMsRef = useRef<number>(0);
  const activeTrackThumb = roomState?.track?.thumbnailURL ?? null;

  useEffect(() => {
    setArtBroken(false);
  }, [activeTrackThumb]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const prevTitle = document.title;
    document.title = roomCode
      ? `Dengar Bersama ${roomCode} — Aurora Music v${AURORA_VERSION}`
      : `Dengar Bersama — Aurora Music v${AURORA_VERSION}`;
    return () => {
      document.title = prevTitle;
    };
  }, [roomCode]);

  const fetchRoom = useCallback(
    async (signal: AbortSignal) => {
      if (!roomCode) return;
      const reqStartMs = Date.now();
      try {
        const resp = await fetch(`/api/listen?room=${encodeURIComponent(roomCode)}`, {
          method: 'GET',
          headers: { Accept: 'application/json' },
          cache: 'no-store',
          signal,
        });
        const reqEndMs = Date.now();
        if (signal.aborted) return;

        if (resp.status === 404) {
          setRoomState(null);
          setPhase('not_found');
          setErrorText(null);
          return;
        }

        const contentType = resp.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
          throw new Error('Server relay tidak mengembalikan JSON.');
        }

        const data = (await resp.json()) as ListenApiResponse;
        if (signal.aborted) return;

        if (!resp.ok || !data.ok || !data.state) {
          setErrorText(data.error || 'Gagal memuat status ruang.');
          setPhase('error');
          return;
        }

        if (typeof data.serverNowMs === 'number' && Number.isFinite(data.serverNowMs)) {
          offsetMsRef.current = data.serverNowMs - (reqStartMs + reqEndMs) / 2;
        }

        setRoomState(data.state);
        setDisplayPos(computeDisplayPosition(data.state, offsetMsRef.current, Date.now()));
        setPhase('live');
        setErrorText(null);
      } catch (err) {
        if (signal.aborted || (err instanceof DOMException && err.name === 'AbortError')) {
          return;
        }
        setErrorText('Tidak dapat terhubung ke server Dengar Bersama saat ini.');
        setPhase('error');
      }
    },
    [roomCode]
  );

  useEffect(() => {
    if (!roomCode) {
      setPhase('not_found');
      setRoomState(null);
      return;
    }

    let disposed = false;
    let timerId: number | undefined;
    let activeController: AbortController | null = null;

    const clearTimer = () => {
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
        timerId = undefined;
      }
    };

    const scheduleNext = () => {
      clearTimer();
      if (disposed) return;
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') {
        return;
      }
      timerId = window.setTimeout(runPoll, POLL_INTERVAL_MS);
    };

    const runPoll = () => {
      clearTimer();
      if (disposed) return;
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') {
        return;
      }
      activeController?.abort();
      const controller = new AbortController();
      activeController = controller;
      void fetchRoom(controller.signal).finally(() => {
        if (!disposed && activeController === controller) {
          scheduleNext();
        }
      });
    };

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        clearTimer();
        activeController?.abort();
        activeController = null;
      } else {
        runPoll();
      }
    };

    runPoll();
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      disposed = true;
      clearTimer();
      document.removeEventListener('visibilitychange', onVisibility);
      activeController?.abort();
      activeController = null;
    };
  }, [roomCode, fetchRoom, pollEpoch]);

  useEffect(() => {
    if (!roomState || !roomState.isPlaying) {
      setDisplayPos(computeDisplayPosition(roomState, offsetMsRef.current, Date.now()));
      return;
    }
    const tickId = window.setInterval(() => {
      setDisplayPos(computeDisplayPosition(roomState, offsetMsRef.current, Date.now()));
    }, 500);
    return () => window.clearInterval(tickId);
  }, [roomState]);

  const handleCopyCode = async () => {
    if (!roomCode) return;
    try {
      await navigator.clipboard.writeText(roomCode);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2200);
    } catch {
      // Clipboard unavailable on insecure context
    }
  };

  const handleRetry = () => {
    if (!roomCode) return;
    setPhase('loading');
    setPollEpoch((n) => n + 1);
  };

  const handleManualJoin = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = manualCode.trim().toUpperCase();
    if (!ROOM_CODE_RE.test(normalized)) {
      setManualError('Masukkan kode ruang dengan format AUR-XXXX (contoh: AUR-7K2M).');
      return;
    }
    setManualError(null);
    window.location.href = `/listen/${encodeURIComponent(normalized)}`;
  };

  const deepLinkUrl = roomCode ? `aurora-sync://listen?room=${encodeURIComponent(roomCode)}` : 'aurora-sync://listen';
  const durationSeconds = roomState?.track?.durationSeconds ?? 0;
  const progressPct = durationSeconds > 0 ? Math.min(100, Math.max(0, (displayPos / durationSeconds) * 100)) : 0;

  return (
    <div className="flex min-h-screen flex-col bg-obsidian text-white">
      {/* Minimal Obsidian Top Bar */}
      <header
        className="aurora-nav sticky top-0 z-40"
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <nav
          aria-label="Navigasi ruang Dengar Bersama"
          className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6"
        >
          <a
            href="/"
            className="flex min-w-0 items-center gap-2.5 text-white transition-opacity hover:opacity-85"
          >
            <img
              src="/media/aurora-icon.png"
              alt="Ikon Aurora Music"
              width={28}
              height={28}
              className="h-7 w-7 shrink-0 rounded-lg object-contain"
            />
            <span className="font-display text-[17px] font-bold tracking-tight" translate="no">
              Aurora
            </span>
            <span className="font-mono text-[11.5px] text-white/45">v{AURORA_VERSION}</span>
          </a>

          <a
            href="/"
            className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 text-[13px] font-medium text-white/65 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Beranda</span>
          </a>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-4 py-10 sm:px-6 sm:py-16">
        {/* Status Eyebrow */}
        <div
          aria-live="polite"
          className="mb-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[12px] text-white/55"
        >
          {phase === 'live' ? (
            <span className="inline-flex items-center gap-1.5 text-white/85">
              <span className="h-2 w-2 rounded-full bg-emerald" aria-hidden="true" />
              <span>Ruang aktif</span>
            </span>
          ) : phase === 'loading' ? (
            <span className="inline-flex items-center gap-1.5">
              <Radio className="h-3.5 w-3.5 text-white/55" aria-hidden="true" />
              <span>Memeriksa ruang…</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-white/50">
              <Radio className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{roomCode ? 'Sesi tidak aktif' : 'Kode ruang tidak valid'}</span>
            </span>
          )}

          {roomCode && (
            <>
              <span className="text-white/25" aria-hidden="true">
                /
              </span>
              <span className="text-white/80">{roomCode}</span>
            </>
          )}

          {phase === 'live' && roomState && (
            <>
              <span className="text-white/25" aria-hidden="true">
                /
              </span>
              <span className="tabular-nums">{roomState.peersCount} pendengar</span>
            </>
          )}
        </div>

        <h1
          className="font-display text-[30px] font-bold leading-[1.08] tracking-[-0.035em] text-white sm:text-[40px]"
          style={{ textWrap: 'balance' }}
        >
          {phase === 'live' && roomState
            ? `Dengar bersama ${roomState.hostName}`
            : 'Undangan Dengar Bersama'}
        </h1>

        <p className="mt-3 text-[14.5px] leading-relaxed text-white/62 sm:text-[15.5px]">
          Sinkronisasi pemutaran lintas Android, Windows, dan iOS tanpa jeda lewat relay Aurora.
        </p>

        {/* Live Status Surface */}
        <section className="mt-7 min-w-0 rounded-2xl aurora-panel p-5 sm:p-6">
          {phase === 'loading' && (
            <div className="space-y-3 py-2">
              <p className="text-[14px] text-white/70">
                Menghubungi relay Dengar Bersama untuk ruang{' '}
                <span className="font-mono text-white">{roomCode}</span>…
              </p>
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-1/3 bg-white/40" />
              </div>
            </div>
          )}

          {phase === 'live' && roomState && (
            <div className="min-w-0">
              <div className="flex min-w-0 items-center gap-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-surface sm:h-24 sm:w-24">
                  {roomState.track?.thumbnailURL && !artBroken ? (
                    <img
                      src={roomState.track.thumbnailURL}
                      alt={`Sampul ${roomState.track.title}`}
                      width={96}
                      height={96}
                      referrerPolicy="no-referrer"
                      onError={() => setArtBroken(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-white/35">
                      <Music2 className="h-7 w-7" aria-hidden="true" />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-[11.5px] font-medium text-white/55">
                    {roomState.track ? (
                      roomState.isPlaying ? (
                        <>
                          <span className="inline-flex h-3 items-end gap-[2px]" aria-hidden="true">
                            <span className="aurora-eq-bar aurora-eq-1 h-2 w-[2px] rounded-full bg-emerald" />
                            <span className="aurora-eq-bar aurora-eq-2 h-3 w-[2px] rounded-full bg-emerald" />
                            <span className="aurora-eq-bar aurora-eq-3 h-1.5 w-[2px] rounded-full bg-emerald" />
                          </span>
                          <span className="text-white/85">Sedang diputar</span>
                        </>
                      ) : (
                        <>
                          <Pause className="h-3 w-3 text-white/50" aria-hidden="true" />
                          <span>Dijeda</span>
                        </>
                      )
                    ) : (
                      <span>Menunggu host memutar lagu</span>
                    )}
                  </div>

                  <h2 className="mt-1 truncate font-display text-[19px] font-bold tracking-tight text-white sm:text-[21px]">
                    {roomState.track ? roomState.track.title : 'Belum ada lagu aktif'}
                  </h2>
                  <p className="mt-0.5 truncate text-[13.5px] text-white/62 sm:text-[14px]">
                    {roomState.track ? roomState.track.artist : `Host: ${roomState.hostName}`}
                  </p>
                </div>
              </div>

              {roomState.track && durationSeconds > 0 && (
                <div className="mt-5">
                  <div
                    role="progressbar"
                    aria-label="Posisi pemutaran lagu"
                    aria-valuemin={0}
                    aria-valuemax={Math.round(durationSeconds)}
                    aria-valuenow={Math.round(displayPos)}
                    className="h-[3px] w-full overflow-hidden rounded-full bg-white/12"
                  >
                    <div
                      className="h-full rounded-full bg-white/90 transition-[width] duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between font-mono text-[11px] tabular-nums text-white/45">
                    <span>{formatClock(displayPos)}</span>
                    <span>{formatClock(durationSeconds)}</span>
                  </div>
                </div>
              )}

              <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-white/[0.08] pt-4">
                <div className="min-w-0">
                  <dt className="text-[11px] text-white/45">Kode ruang</dt>
                  <dd className="mt-0.5 truncate font-mono text-[13px] font-semibold text-white">
                    {roomState.roomCode}
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-[11px] text-white/45">Host</dt>
                  <dd className="mt-0.5 truncate text-[13px] font-medium text-white/90">
                    {roomState.hostName}
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-[11px] text-white/45">Pendengar</dt>
                  <dd className="mt-0.5 truncate font-mono text-[13px] tabular-nums text-white/90">
                    {roomState.peersCount} online
                  </dd>
                </div>
              </dl>
            </div>
          )}

          {phase === 'not_found' && (
            <div className="min-w-0 space-y-4">
              <div>
                <h2 className="font-display text-[18px] font-bold text-white">
                  {roomCode ? `Ruang ${roomCode} tidak ditemukan` : 'Kode ruang belum lengkap'}
                </h2>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/62">
                  {roomCode
                    ? 'Sesi mungkin sudah ditutup host atau berakhir otomatis setelah 2 jam tidak aktif. Minta kode baru dari host atau masukkan kode lain di bawah.'
                    : 'Masukkan kode ruang Dengar Bersama dari teman Anda untuk bergabung.'}
                </p>
              </div>

              <form onSubmit={handleManualJoin} className="flex flex-col gap-2.5 sm:flex-row">
                <label htmlFor="listen-room-input" className="sr-only">
                  Kode ruang Dengar Bersama
                </label>
                <input
                  id="listen-room-input"
                  type="text"
                  maxLength={10}
                  placeholder="AUR-7K2M"
                  value={manualCode}
                  onChange={(e) => setManualCode(e.target.value.toUpperCase())}
                  className="min-w-0 flex-1 rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 font-mono text-[15px] uppercase text-white placeholder:text-white/30 focus:outline-none focus-visible:border-white/50 sm:text-[14px]"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/[0.08] px-4 py-2 text-[13.5px] font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/[0.14]"
                >
                  Cek ruang
                </button>
              </form>

              {manualError && <p className="text-[12.5px] text-rose-300">{manualError}</p>}

              {roomCode && (
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-[13px] font-medium text-white/70 transition-colors hover:text-white"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Periksa ulang ruang {roomCode}</span>
                </button>
              )}
            </div>
          )}

          {phase === 'error' && (
            <div className="min-w-0 space-y-3">
              <p className="text-[14px] leading-relaxed text-white/75">
                {errorText || 'Gagal memuat ruang Dengar Bersama.'}
              </p>
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:border-white/40"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Coba lagi</span>
              </button>
            </div>
          )}
        </section>

        {/* Primary & Secondary Actions */}
        <div className="mt-6 space-y-3">
          {roomCode && (
            <a
              href={deepLinkUrl}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-[14.5px] font-semibold text-[#060709] transition-colors hover:bg-white/90"
            >
              <span>Buka di Aurora</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          )}

          <div className={`grid gap-2.5 ${roomCode ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
            {roomCode && (
              <button
                type="button"
                onClick={() => void handleCopyCode()}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[13.5px] font-medium text-white/88 transition-colors hover:border-white/35 hover:text-white"
              >
                {copiedCode ? (
                  <>
                    <Check className="h-4 w-4 shrink-0 text-emerald" aria-hidden="true" />
                    <span>Kode tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 shrink-0 text-white/65" aria-hidden="true" />
                    <span className="truncate">Salin Kode Ruang ({roomCode})</span>
                  </>
                )}
              </button>
            )}

            <a
              href="/#unduh"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[13.5px] font-medium text-white/88 transition-colors hover:border-white/35 hover:text-white"
            >
              <Download className="h-4 w-4 shrink-0 text-white/65" aria-hidden="true" />
              <span className="truncate">Unduh Aurora v{AURORA_VERSION}</span>
            </a>
          </div>
        </div>

        <div className="mt-7 border-t border-white/[0.08] pt-5 text-[12.5px] leading-relaxed text-white/48">
          <p>
            Belum punya aplikasi Aurora Music? Unduh gratis untuk Android, Windows, atau iOS, lalu
            buka kembali tautan ini atau masukkan kode ruang di menu Dengar Bersama.
          </p>
          <a
            href="/"
            className="mt-3 inline-flex items-center gap-1.5 font-medium text-white/75 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Kembali ke {AURORA_DOMAIN}</span>
          </a>
        </div>
      </main>
    </div>
  );
};

export default ListenInvitePage;
