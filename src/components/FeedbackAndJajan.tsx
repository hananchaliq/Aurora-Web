import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  HeartHandshake,
  Lock,
  Mail,
  MessageCircle,
  RefreshCw,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { JAJAN_PRESETS, TIKTOK_HANDLE, TIKTOK_URL } from '../data/auroraData';

interface ChallengePayload {
  a: number;
  b: number;
  exp: number;
  sig: string;
}

const FEEDBACK_CATEGORIES = ['Laporan Bug', 'Saran Fitur', 'Review / Masukan', 'Kendala Instalasi'];

export const FeedbackAndJajan: React.FC = () => {
  // === Left Column: Protected Feedback (Email Anti-Spam + TikTok) ===
  const [channel, setChannel] = useState<'email' | 'tiktok'>('email');
  const [name, setName] = useState('');
  const [category, setCategory] = useState(FEEDBACK_CATEGORIES[0]);
  const [device, setDevice] = useState('');
  const [message, setMessage] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState(''); // Hidden honeypot for bots
  const [challenge, setChallenge] = useState<ChallengePayload | null>(null);
  const [challengeAnswer, setChallengeAnswer] = useState('');
  const [challengeOffline, setChallengeOffline] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedbackNotice, setFeedbackNotice] = useState<{ ok: boolean; text: string; mailtoUrl?: string } | null>(null);
  const [copiedTikTok, setCopiedTikTok] = useState(false);
  const mountedAtRef = useRef<number>(Date.now());
  const sectionRef = useRef<HTMLElement>(null);
  const challengeRequestedRef = useRef<boolean>(false);

  const loadChallenge = useCallback(async () => {
    challengeRequestedRef.current = true;
    try {
      const resp = await fetch('/api/feedback', { method: 'GET', cache: 'no-store' });
      if (!resp.ok) throw new Error('API offline');
      const data = (await resp.json()) as { ok?: boolean; challenge?: ChallengePayload };
      if (data.ok && data.challenge) {
        setChallenge(data.challenge);
        setChallengeAnswer('');
        setChallengeOffline(false);
        return;
      }
      throw new Error('Invalid challenge');
    } catch {
      setChallengeOffline(true);
    }
  }, []);

  // Defer challenge fetch until user scrolls near the feedback section (saves an eager request on mobile load)
  useEffect(() => {
    mountedAtRef.current = Date.now();
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      void loadChallenge();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) && !challengeRequestedRef.current) {
          void loadChallenge();
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [loadChallenge]);

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackNotice(null);
    if (message.trim().length < 10) {
      setFeedbackNotice({ ok: false, text: 'Tulis minimal 10 karakter agar masukan Anda jelas.' });
      return;
    }
    if (!challenge) {
      setFeedbackNotice({
        ok: false,
        text: 'Endpoint verifikasi belum terhubung (mode preview lokal). Di domain produksi aurora.naan.my.id form ini aktif penuh, atau gunakan TikTok @rmdhnan_.',
      });
      return;
    }
    setSubmitting(true);
    try {
      const resp = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          category,
          device,
          message,
          companyWebsite,
          mountedAt: mountedAtRef.current,
          challenge,
          challengeAnswer: Number(challengeAnswer),
        }),
      });
      const data = (await resp.json()) as {
        ok?: boolean;
        mode?: string;
        message?: string;
        error?: string;
        mailtoUrl?: string;
      };
      if (!resp.ok || !data.ok) {
        setFeedbackNotice({ ok: false, text: data.error || 'Gagal memproses pesan.' });
        void loadChallenge();
        return;
      }
      setFeedbackNotice({
        ok: true,
        text: data.message || 'Pesan berhasil diverifikasi!',
        mailtoUrl: data.mailtoUrl,
      });
      if (data.mode === 'mailto' && data.mailtoUrl) {
        window.location.href = data.mailtoUrl;
      }
      setMessage('');
      setChallengeAnswer('');
      void loadChallenge();
    } catch {
      setFeedbackNotice({
        ok: false,
        text: 'Koneksi bermasalah saat menghubungi server. Coba lagi atau kirim lewat DM TikTok @rmdhnan_.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const tiktokTemplate = `Halo Hanan! [${category} • Aurora v1.3.0]\nPerangkat: ${device || 'Android / Windows / iOS'}\nPesan: ${message || '(tulis saran atau kendala di sini)'}`;

  const handleCopyTikTokTemplate = async () => {
    try {
      await navigator.clipboard.writeText(tiktokTemplate);
      setCopiedTikTok(true);
      window.setTimeout(() => setCopiedTikTok(false), 2200);
    } catch {
      // ignore clipboard fallback
    }
  };

  // === Right Column: "Jajanin" Support Card ===
  const [selectedPreset, setSelectedPreset] = useState<(typeof JAJAN_PRESETS)[number]['id']>('cemilan');
  const [jajanNote, setJajanNote] = useState('');
  const [openingWa, setOpeningWa] = useState(false);
  const [jajanError, setJajanError] = useState<string | null>(null);
  const [copiedJajan, setCopiedJajan] = useState(false);

  const activePreset = JAJAN_PRESETS.find((p) => p.id === selectedPreset) ?? JAJAN_PRESETS[0];
  const fullJajanPreview = jajanNote.trim()
    ? `${activePreset.preview}\n\nCatatan tambahan: ${jajanNote.trim()}`
    : activePreset.preview;

  const handleOpenJajanChat = async () => {
    setJajanError(null);
    setOpeningWa(true);
    try {
      const resp = await fetch('/api/jajan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ preset: selectedPreset, note: jajanNote }),
      });
      const data = (await resp.json()) as { ok?: boolean; redirectUrl?: string; error?: string };
      if (!resp.ok || !data.ok || !data.redirectUrl) {
        setJajanError(data.error || 'Gagal membuka chat WhatsApp. Salin format pesan lalu DM TikTok @rmdhnan_.');
        return;
      }
      window.open(data.redirectUrl, '_blank', 'noopener,noreferrer');
    } catch {
      setJajanError('Endpoint server WA aktif di aurora.naan.my.id. Anda tetap bisa salin format chat di bawah.');
    } finally {
      setOpeningWa(false);
    }
  };

  const handleCopyJajanText = async () => {
    try {
      await navigator.clipboard.writeText(fullJajanPreview);
      setCopiedJajan(true);
      window.setTimeout(() => setCopiedJajan(false), 2200);
    } catch {
      // ignore
    }
  };

  return (
    <section id="masukan" ref={sectionRef} className="cv-auto relative py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-12">
          {/* LEFT: Protected Feedback (Email Shield + TikTok @rmdhnan_) */}
          <div className="rounded-[24px] p-5 aurora-glass-strong sm:rounded-[28px] sm:p-7 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-[26px] font-bold text-white sm:text-[30px]">
                  Open Saran, Kritik &amp; Laporan Bug
                </h2>
                <p className="mt-1 text-[14.5px] text-white/68">
                  Setiap masukan Anda langsung menentukan perbaikan di update Aurora selanjutnya.
                </p>
              </div>
            </div>

            {/* Channel switcher */}
            <div
              className="mt-5 inline-flex rounded-full border border-white/10 bg-black/40 p-1"
              role="tablist"
              aria-label="Pilih saluran kritik dan saran"
            >
              <button
                type="button"
                role="tab"
                aria-selected={channel === 'email'}
                onClick={() => setChannel('email')}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                  channel === 'email' ? 'bg-white text-black' : 'text-white/70 hover:text-white'
                }`}
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email Terproteksi</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={channel === 'tiktok'}
                onClick={() => setChannel('tiktok')}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                  channel === 'tiktok' ? 'bg-white text-black' : 'text-white/70 hover:text-white'
                }`}
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>TikTok {TIKTOK_HANDLE}</span>
              </button>
            </div>

            {channel === 'email' ? (
              <form onSubmit={handleFeedbackSubmit} className="mt-5 space-y-4">
                <div className="flex items-start gap-2.5 rounded-2xl border border-emerald/20 bg-emerald/[0.06] px-3.5 py-2.5 text-[12.5px] leading-relaxed text-emerald/95">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Proteksi anti-spam aktif: alamat email tidak pernah ditampilkan mentah di kode publik,
                    dilindungi honeypot, verifikasi hitung bertanda tangan server, dan rate limit 3 pesan/15 menit.
                  </span>
                </div>

                {/* Hidden Honeypot for automated bots */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="companyWebsite">Website perusahaan</label>
                  <input
                    id="companyWebsite"
                    name="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                  />
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fb-name" className="mb-1.5 block text-[13px] font-medium text-white/80">
                      Nama / Panggilan
                    </label>
                    <input
                      id="fb-name"
                      type="text"
                      maxLength={60}
                      placeholder="Contoh: Raka"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-white/12 bg-black/45 px-3.5 py-2.5 text-[16px] text-white placeholder:text-white/35 focus-visible:border-cyan focus-visible:ring-2 focus-visible:ring-cyan/30 focus:outline-none sm:text-[14px]"
                    />
                  </div>
                  <div>
                    <label htmlFor="fb-category" className="mb-1.5 block text-[13px] font-medium text-white/80">
                      Kategori
                    </label>
                    <select
                      id="fb-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full rounded-xl border border-white/12 bg-[#0b0d12] px-3.5 py-2.5 text-[16px] text-white focus-visible:border-cyan focus-visible:ring-2 focus-visible:ring-cyan/30 focus:outline-none sm:text-[14px]"
                    >
                      {FEEDBACK_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="fb-device" className="mb-1.5 block text-[13px] font-medium text-white/80">
                    Perangkat yang dipakai (opsional)
                  </label>
                  <input
                    id="fb-device"
                    type="text"
                    maxLength={48}
                    placeholder="Contoh: Redmi Note 12 / Windows 11 / iPhone 13"
                    value={device}
                    onChange={(e) => setDevice(e.target.value)}
                    className="w-full rounded-xl border border-white/12 bg-black/45 px-3.5 py-2.5 text-[16px] text-white placeholder:text-white/35 focus-visible:border-cyan focus-visible:ring-2 focus-visible:ring-cyan/30 focus:outline-none sm:text-[14px]"
                  />
                </div>

                <div>
                  <label htmlFor="fb-message" className="mb-1.5 block text-[13px] font-medium text-white/80">
                    Kritik, Saran, atau Detail Bug
                  </label>
                  <textarea
                    id="fb-message"
                    rows={4}
                    required
                    minLength={10}
                    maxLength={1200}
                    placeholder="Tulis jujur apa yang sudah enak dan bagian mana yang masih perlu diperbaiki…"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full resize-y rounded-xl border border-white/12 bg-black/45 px-3.5 py-2.5 text-[16px] text-white placeholder:text-white/35 focus-visible:border-cyan focus-visible:ring-2 focus-visible:ring-cyan/30 focus:outline-none sm:text-[14px]"
                  />
                </div>

                {/* Signed Human Math Check */}
                <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-black/35 p-3.5">
                  <Lock className="h-4 w-4 text-cyan" aria-hidden="true" />
                  <label htmlFor="fb-math" className="text-[13.5px] font-medium text-white/85">
                    {challenge
                      ? `Verifikasi manusia: ${challenge.a} + ${challenge.b} =`
                      : challengeOffline
                        ? 'Verifikasi server aktif saat live di Vercel'
                        : 'Memuat verifikasi…'}
                  </label>
                  <input
                    id="fb-math"
                    type="number"
                    inputMode="numeric"
                    required={Boolean(challenge)}
                    disabled={!challenge}
                    placeholder="?"
                    value={challengeAnswer}
                    onChange={(e) => setChallengeAnswer(e.target.value)}
                    className="w-20 rounded-lg border border-white/15 bg-black/60 px-3 py-1.5 font-mono text-[16px] text-white focus-visible:border-cyan focus-visible:ring-2 focus-visible:ring-cyan/30 focus:outline-none disabled:opacity-50 sm:text-[14px]"
                  />
                  <button
                    type="button"
                    onClick={() => void loadChallenge()}
                    aria-label="Segarkan angka verifikasi"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white/70 hover:text-white"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                  </button>
                </div>

                {feedbackNotice && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`rounded-xl border px-4 py-3 text-[13.5px] ${
                      feedbackNotice.ok
                        ? 'border-emerald/30 bg-emerald/10 text-mint'
                        : 'border-rose-400/30 bg-rose-500/10 text-rose-200'
                    }`}
                  >
                    <p>{feedbackNotice.text}</p>
                    {feedbackNotice.mailtoUrl && (
                      <a
                        href={feedbackNotice.mailtoUrl}
                        className="mt-2 inline-flex items-center gap-1 font-semibold text-white underline"
                      >
                        <span>Klik di sini jika aplikasi email tidak terbuka otomatis</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-[14.5px] font-bold text-black transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? 'Memverifikasi & mengirim…' : 'Kirim Saran / Kritik'}</span>
                </button>
              </form>
            ) : (
              <div className="mt-5 space-y-4">
                <p className="text-[14.5px] leading-relaxed text-white/75">
                  Lebih nyaman kasih masukan lewat kolom komentar atau DM TikTok? Salin format singkat di
                  bawah lalu langsung kirim ke akun resmi{' '}
                  <strong className="text-white">{TIKTOK_HANDLE}</strong>.
                </p>

                <div className="rounded-2xl border border-white/12 bg-black/45 p-4 font-mono text-[13px] leading-relaxed text-white/80 whitespace-pre-wrap">
                  {tiktokTemplate}
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={TIKTOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14px] font-bold text-black transition-transform hover:scale-[1.01]"
                  >
                    <span>Buka TikTok {TIKTOK_HANDLE}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleCopyTikTokTemplate()}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2.5 text-[13.5px] font-semibold text-white hover:bg-white/[0.1]"
                  >
                    {copiedTikTok ? <Check className="h-4 w-4 text-mint" /> : <Copy className="h-4 w-4" />}
                    <span>{copiedTikTok ? 'Tersalin' : 'Salin Format'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: "Jajanin Hanan" Interactive Support Card */}
          <aside className="flex flex-col justify-between rounded-[24px] p-5 aurora-glass sm:rounded-[28px] sm:p-7 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/10 px-3 py-1 text-[12px] font-semibold text-mint">
                <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dukungan Sukarela</span>
              </div>

              <h2 className="mt-3.5 font-display text-[26px] font-bold leading-tight text-white sm:text-[30px]">
                Mau jajanin pembuat Aurora?
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-white/70">
                Aurora 100% gratis tanpa iklan. Kalau aplikasi ini kepake dan Anda mau jajanin Hanan buat
                semangatin update berikutnya, pilih format chat di bawah lalu langsung kirim lewat WhatsApp.
              </p>

              {/* Preset template selector */}
              <div className="mt-5 space-y-2">
                {JAJAN_PRESETS.map((preset) => {
                  const active = preset.id === selectedPreset;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSelectedPreset(preset.id)}
                      className={`w-full rounded-2xl border p-3.5 text-left transition-colors ${
                        active
                          ? 'border-mint/45 bg-mint/[0.09]'
                          : 'border-white/10 bg-black/30 hover:border-white/20'
                      }`}
                    >
                      <div className="text-[14px] font-semibold text-white">{preset.label}</div>
                      <div className="mt-0.5 text-[12.5px] text-white/58">{preset.hint}</div>
                    </button>
                  );
                })}
              </div>

              {/* Optional custom note */}
              <div className="mt-4">
                <label htmlFor="jajan-note" className="mb-1.5 block text-[12.5px] font-medium text-white/75">
                  Tambah catatan bebas (opsional)
                </label>
                <input
                  id="jajan-note"
                  type="text"
                  maxLength={220}
                  placeholder="Contoh: Semangat bikin update fitur equalizer-nya!"
                  value={jajanNote}
                  onChange={(e) => setJajanNote(e.target.value)}
                  className="w-full rounded-xl border border-white/12 bg-black/45 px-3.5 py-2.5 text-[16px] text-white placeholder:text-white/35 focus-visible:border-mint focus-visible:ring-2 focus-visible:ring-mint/30 focus:outline-none sm:text-[13.5px]"
                />
              </div>

              {/* Live preview of WA message */}
              <div className="mt-4 rounded-2xl border border-white/10 bg-black/45 p-3.5">
                <div className="mb-1.5 text-[11.5px] font-semibold text-white/50">Preview pesan chat WA</div>
                <p className="text-[13px] leading-relaxed text-white/82 whitespace-pre-wrap">
                  {fullJajanPreview}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              {jajanError && (
                <p role="status" aria-live="polite" className="rounded-xl border border-amber-400/25 bg-amber-400/10 px-3.5 py-2 text-[12.5px] text-amber-200">
                  {jajanError}
                </p>
              )}

              <button
                type="button"
                disabled={openingWa}
                onClick={() => void handleOpenJajanChat()}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-emerald px-5 py-3 text-[14.5px] font-bold text-[#05120a] transition-transform hover:scale-[1.015] active:scale-[0.985] disabled:opacity-65"
              >
                <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                <span>{openingWa ? 'Membuka WhatsApp…' : 'Chat WA untuk Jajanin'}</span>
              </button>

              <button
                type="button"
                onClick={() => void handleCopyJajanText()}
                className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-[13px] font-semibold text-white/85 transition-colors hover:bg-white/[0.09]"
              >
                {copiedJajan ? <Check className="h-4 w-4 text-mint" /> : <Copy className="h-4 w-4" />}
                <span>{copiedJajan ? 'Format chat tersalin!' : 'Salin Format Chat'}</span>
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
