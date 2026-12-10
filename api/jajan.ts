import type { VercelRequest, VercelResponse } from '@vercel/node';

const ipWindow = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQ = 15;

const PRESET_MESSAGES: Record<string, string> = {
  cemilan:
    'Halo Hanan! Gue habis cobain Aurora Music v1.5.0, keren banget gratis & bebas iklan. Mau jajanin cemilan / es teh nih buat semangatin update berikutnya, kirim QRIS / rekeningnya ya!',
  makan:
    'Halo Hanan! Aurora Music v1.5.0 mantap parah, fitur Live Photo 3D, Dengar Bersama, sama Audio FX-nya kepake banget. Gue mau jajanin makan siang / mie nih buat support project Aurora, boleh minta info QRIS / e-wallet-nya?',
  support:
    'Halo Hanan! Terima kasih udah bikin Aurora Music bebas iklan dan kodenya transparan. Gue mau ikut support & jajanin developer buat bantu pengembangan rilis selanjutnya, bisa kirim QRIS / e-wallet?',
};

function getClientIp(req: VercelRequest): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) return fwd.split(',')[0].trim();
  if (Array.isArray(fwd) && fwd[0]) return fwd[0].trim();
  return req.socket?.remoteAddress || 'unknown';
}

function sanitizeNote(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, 220);
}

function isAllowedOrigin(req: VercelRequest): boolean {
  const origin = req.headers.origin;
  if (!origin) return true;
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

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');

  if (!isAllowedOrigin(req)) {
    return res.status(403).json({ ok: false, error: 'Origin tidak diizinkan.' });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Gunakan tombol di halaman untuk membuka chat.' });
  }

  const contentType = String(req.headers['content-type'] || '').toLowerCase();
  if (!contentType.includes('application/json')) {
    return res.status(415).json({ ok: false, error: 'Format permintaan tidak didukung.' });
  }

  const ip = getClientIp(req);
  const now = Date.now();
  const hits = (ipWindow.get(ip) || []).filter((ts) => now - ts < WINDOW_MS);
  if (hits.length >= MAX_REQ) {
    return res.status(429).json({ ok: false, error: 'Terlalu banyak permintaan. Coba lagi beberapa menit lagi.' });
  }
  hits.push(now);
  ipWindow.set(ip, hits);

  const rawNumber = (process.env.JAJAN_WA_NUMBER || '').replace(/[^0-9]/g, '');
  if (!rawNumber) {
    return res.status(503).json({
      ok: false,
      error: 'Saluran WhatsApp belum dikonfigurasi di server. Hubungi lewat DM TikTok @rmdhnan_.',
    });
  }

  const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
  const presetKey = typeof body.preset === 'string' ? body.preset : 'cemilan';
  const customNote = sanitizeNote(body.note);

  const baseMessage = PRESET_MESSAGES[presetKey] || PRESET_MESSAGES.cemilan;
  const finalText = customNote
    ? `${baseMessage}\n\nCatatan tambahan: ${customNote}`
    : baseMessage;

  const redirectUrl = `https://wa.me/${rawNumber}?text=${encodeURIComponent(finalText)}`;
  return res.status(200).json({ ok: true, redirectUrl });
}
