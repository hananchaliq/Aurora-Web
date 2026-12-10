import crypto from 'node:crypto';
import type { VercelRequest, VercelResponse } from '@vercel/node';

// In-memory sliding-window rate limiter per IP (mitigates bursts & automated flooding)
const ipHits = new Map<string, number[]>();
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_HITS_PER_WINDOW = 3;
const MIN_COOLDOWN_MS = 25 * 1000; // 25s between requests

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

// Ephemeral per-process fallback secret (only used if FEEDBACK_HMAC_SECRET env var is unset)
const EPHEMERAL_FALLBACK_SECRET = crypto.randomBytes(32).toString('hex');

function getSecret(): string {
  const configured = process.env.FEEDBACK_HMAC_SECRET?.trim();
  return configured && configured.length > 0 ? configured : EPHEMERAL_FALLBACK_SECRET;
}

function signChallenge(a: number, b: number, exp: number): string {
  return crypto
    .createHmac('sha256', getSecret())
    .update(`${a}:${b}:${exp}`)
    .digest('hex');
}

function sanitizeLine(raw: unknown, maxLen: number): string {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

function sanitizeMultiline(raw: unknown, maxLen: number): string {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(/\r\n/g, '\n')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

function isAllowedOrigin(req: VercelRequest): boolean {
  const origin = req.headers.origin;
  if (!origin) return true; // same-origin / server curl
  try {
    const parsed = new URL(origin);
    if (parsed.protocol === 'https:') {
      return (
        parsed.hostname === 'aurora.naan.my.id' ||
        parsed.hostname === 'aurora-web.vercel.app' ||
        (parsed.hostname.startsWith('aurora-web-') && parsed.hostname.endsWith('.vercel.app'))
      );
    }
    if (parsed.protocol === 'http:') {
      return parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';
    }
    return false;
  } catch {
    return false;
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');

  if (!isAllowedOrigin(req)) {
    return res.status(403).json({ ok: false, error: 'Origin tidak diizinkan.' });
  }

  // GET: Issue fresh HMAC-signed human math check (stateless & unforgeable)
  if (req.method === 'GET') {
    const a = crypto.randomInt(2, 10);
    const b = crypto.randomInt(2, 10);
    const exp = Date.now() + 20 * 60 * 1000; // valid 20 min
    const sig = signChallenge(a, b, exp);
    return res.status(200).json({ ok: true, challenge: { a, b, exp, sig } });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method tidak didukung.' });
  }

  // Rate limit check per IP
  const ip = getClientIp(req);
  const now = Date.now();
  const prev = (ipHits.get(ip) || []).filter((ts) => now - ts < WINDOW_MS);
  if (prev.length > 0 && now - prev[prev.length - 1] < MIN_COOLDOWN_MS) {
    return res.status(429).json({
      ok: false,
      error: 'Tunggu sebentar (25 detik) sebelum mengirim pesan berikutnya.',
    });
  }
  if (prev.length >= MAX_HITS_PER_WINDOW) {
    return res.status(429).json({
      ok: false,
      error: 'Batas pengiriman sementara tercapai (maks 3 pesan / 15 menit). Gunakan DM TikTok @rmdhnan_ jika mendesak.',
    });
  }

  const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;

  // 1. Honeypot trap (bots auto-fill hidden fields; humans leave it empty)
  if (typeof body.companyWebsite === 'string' && body.companyWebsite.trim().length > 0) {
    return res.status(200).json({ ok: true, mode: 'accepted', message: 'Terima kasih atas masukannya.' });
  }

  // 2. Minimum human fill duration check (rejects instant script spam)
  const mountedAt = typeof body.mountedAt === 'number' ? body.mountedAt : 0;
  const elapsed = now - mountedAt;
  if (mountedAt <= 0 || elapsed < 3000 || elapsed > 24 * 60 * 60 * 1000) {
    return res.status(400).json({
      ok: false,
      error: 'Verifikasi sesi gagal. Muat ulang halaman lalu coba kirim lagi.',
    });
  }

  // 3. Signed human arithmetic verification
  const ch = body.challenge as Record<string, unknown> | undefined;
  const answer = Number(body.challengeAnswer);
  const a = Number(ch?.a);
  const b = Number(ch?.b);
  const exp = Number(ch?.exp);
  const sig = typeof ch?.sig === 'string' ? ch.sig : '';

  if (!Number.isInteger(a) || !Number.isInteger(b) || !Number.isFinite(exp) || now > exp) {
    return res.status(400).json({
      ok: false,
      error: 'Kode verifikasi kedaluwarsa. Klik segarkan angka lalu coba lagi.',
    });
  }
  const expectedSig = signChallenge(a, b, exp);
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return res.status(400).json({ ok: false, error: 'Tanda tangan verifikasi tidak valid.' });
  }
  if (answer !== a + b) {
    return res.status(400).json({
      ok: false,
      error: 'Jawaban verifikasi hitung belum tepat. Coba periksa kembali.',
    });
  }

  // 4. Sanitize & validate fields
  const senderName = sanitizeLine(body.name, 60) || 'Pengguna Aurora';
  const category = sanitizeLine(body.category, 32) || 'Saran Fitur';
  const device = sanitizeLine(body.device, 48) || 'Tidak disebutkan';
  const message = sanitizeMultiline(body.message, 1200);

  if (message.length < 10) {
    return res.status(400).json({
      ok: false,
      error: 'Pesan terlalu singkat (minimal 10 karakter agar mudah ditindaklanjuti).',
    });
  }

  prev.push(now);
  ipHits.set(ip, prev);

  const contactEmail = process.env.CONTACT_EMAIL;
  const subject = `[Aurora v1.5.0 • ${category}] dari ${senderName}`;
  const fullBody = [
    `Nama: ${senderName}`,
    `Kategori: ${category}`,
    `Perangkat: ${device}`,
    `Sumber: aurora.naan.my.id`,
    '',
    'Pesan:',
    message,
  ].join('\n');

  // 5. Server-side direct dispatch when RESEND_API_KEY is configured in Vercel Env
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey && contactEmail) {
    try {
      const fromAddr = process.env.RESEND_FROM_EMAIL || 'Aurora Feedback <onboarding@resend.dev>';
      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddr,
          to: [contactEmail],
          subject,
          text: fullBody,
        }),
      });
      if (resp.ok) {
        return res.status(200).json({
          ok: true,
          mode: 'sent',
          message: 'Saran/kritik berhasil dikirim langsung ke inbox Hanan. Terima kasih banyak!',
        });
      }
    } catch {
      // Fall through cleanly to protected mailto handoff
    }
  }

  // 6. Zero-config protected fallback: return verified mailto handoff ONLY after passing all 4 anti-bot checks
  //    (Email NEVER exists in static HTML/JS/GitHub repo!)
  if (contactEmail) {
    const mailtoUrl = `mailto:${encodeURIComponent(contactEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullBody)}`;
    return res.status(200).json({
      ok: true,
      mode: 'mailto',
      mailtoUrl,
      message: 'Verifikasi manusia berhasil! Membuka aplikasi email Anda dengan pesan yang sudah terformat rapi.',
    });
  }

  return res.status(200).json({
    ok: true,
    mode: 'tiktok_fallback',
    message: 'Verifikasi berhasil. Saat ini saluran email server belum aktif—silakan kirim lewat DM TikTok @rmdhnan_.',
  });
}
