import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Lock,
  Mail,
  MessageCircle,
  RefreshCw,
  Send,
} from 'lucide-react';
import { AURORA_VERSION, JAJAN_PRESETS, TIKTOK_HANDLE, TIKTOK_URL } from '../data/auroraData';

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

  // Defer challenge fetch until user scrolls near the feedback section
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
        text: 'Endpoint verifikasi belum terhubung (mode preview lokal). Di aurora.naan.my.id form ini aktif penuh, atau kirim lewat TikTok @rmdhnan_.',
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

  const tiktokTemplate = `Halo Hanan! [${category} | Aurora v${AURORA_VERSION}]\nPerangkat: ${device || 'Android / Windows / iOS'}\nPesan: ${message || '(tulis saran atau kendala di sini)'}`;

  const handleCopyTikTokTemplate = async () => {
    try {
      await navigator.clipboard.writeText(tiktokTemplate);
      setCopiedTikTok(true);
      window.setTimeout(() => setCopiedTikTok(false), 2200);
    } catch {
      // ignore clipboard fallback
    }
  };

  // === Right Column: "Jajanin" Support Panel ===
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
    <section id="masukan" ref={sectionRef} className="cv-auto border-t border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: Open Unboxed Feedback Form */}
          <div className="min-w-0 lg:col-span-7">
            <h2 className="font-display text-[28px] font-bold tracking-[-0.03em] text-white sm:text-[34px]">
              Kirim saran atau lapor bug
            </h2>
            <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-white/62 sm:text-[15px]">
              Masukan Anda langsung dipakai sebagai acuan perbaikan di pembaruan Aurora berikutnya.
            </p>

            {/* Clean underline channel switcher */}
            <div
              className="mt-6 flex gap-6 border-b border-white/10"
              role="tablist"
              aria-label="Pilih saluran kritik dan saran"
            >
              <button
                type="button"
                role="tab"
                aria-selected={channel === 'email'}
                onClick={() => setChannel('email')}
                className={`inline-flex min-h-[42px] items-center gap-2 border-b-2 pb-2.5 text-[13.5px] font-medium transition-colors ${
                  channel === 'email'
                    ? 'border-white text-white'
                    : 'border-transparent text-white/50 hover:text-white/80'
                }`}
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Form email</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={channel === 'tiktok'}
                onClick={() => setChannel('tiktok')}
                className={`inline-flex min-h-[42px] items-center gap-2 border-b-2 pb-2.5 text-[13.5px] font-medium transition-colors ${
                  channel === 'tiktok'
                    ? 'border-white text-white'
                    : 'border-transparent text-white/50 hover:text-white/80'
                }`}
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>TikTok {TIKTOK_HANDLE}</span>
              </button>
            </div>

            {channel === 'email' ? (
              <form onSubmit={handleFeedbackSubmit} className="mt-6 space-y-4">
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

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fb-name" className="mb-1.5 block text-[13px] font-medium text-white/75">
                      Nama / panggilan
                    </label>
                    <input
                      id="fb-name"
                      type="text"
                      maxLength={60}
                      placeholder="Contoh: Raka"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-white/12 bg-[#0b0d12] px-3.5 py-2.5 text-[16px] text-white placeholder:text-white/30 focus-visible:border-white/50 focus-visible:ring-2 focus-visible:ring-white/20 focus:outline-none sm:text-[14px]"
                    />
                  </div>
                  <div>
                    <label htmlFor="fb-category" className="mb-1.5 block text-[13px] font-medium text-white/75">
                      Kategori
                    </label>
                    <select
                      id="fb-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full rounded-xl border border-white/12 bg-[#0b0d12] px-3.5 py-2.5 text-[16px] text-white focus-visible:border-white/50 focus-visible:ring-2 focus-visible:ring-white/20 focus:outline-none sm:text-[14px]"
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
                  <label htmlFor="fb-device" className="mb-1.5 block text-[13px] font-medium text-white/75">
                    Perangkat (opsional)
                  </label>
                  <input
                    id="fb-device"
                    type="text"
                    maxLength={48}
                    placeholder="Contoh: Redmi Note 12, Windows 11, atau iPhone 15"
                    value={device}
                    onChange={(e) => setDevice(e.target.value)}
                    className="w-full rounded-xl border border-white/12 bg-[#0b0d12] px-3.5 py-2.5 text-[16px] text-white placeholder:text-white/30 focus-visible:border-white/50 focus-visible:ring-2 focus-visible:ring-white/20 focus:outline-none sm:text-[14px]"
                  />
                </div>

                <div>
                  <label htmlFor="fb-message" className="mb-1.5 block text-[13px] font-medium text-white/75">
                    Detail masukan atau bug
                  </label>
                  <textarea
                    id="fb-message"
                    rows={4}
                    required
                    minLength={10}
                    maxLength={1200}
                    placeholder="Jelaskan apa yang perlu diperbaiki atau fitur yang ingin ditambahkan…"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full resize-y rounded-xl border border-white/12 bg-[#0b0d12] px-3.5 py-2.5 text-[16px] text-white placeholder:text-white/30 focus-visible:border-white/50 focus-visible:ring-2 focus-visible:ring-white/20 focus:outline-none sm:text-[14px]"
                  />
                </div>

                {/* Signed Human Math Check */}
                <div className="flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-[#0b0d12] p-3.5">
                  <Lock className="h-4 w-4 text-white/55" aria-hidden="true" />
                  <label htmlFor="fb-math" className="text-[13.5px] font-medium text-white/80">
                    {challenge
                      ? `Verifikasi: ${challenge.a} + ${challenge.b} =`
                      : challengeOffline
                        ? 'Verifikasi server aktif di aurora.naan.my.id'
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
                    className="w-20 rounded-lg border border-white/15 bg-black/60 px-3 py-1.5 font-mono text-[16px] text-white focus-visible:border-white/50 focus-visible:ring-2 focus-visible:ring-white/20 focus:outline-none disabled:opacity-50 sm:text-[14px]"
                  />
                  <button
                    type="button"
                    onClick={() => void loadChallenge()}
                    aria-label="Segarkan angka verifikasi"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-white/65 transition-colors hover:text-white"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                {feedbackNotice && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`rounded-xl border px-4 py-3 text-[13.5px] ${
                      feedbackNotice.ok
                        ? 'border-emerald/30 bg-emerald/10 text-white'
                        : 'border-rose-400/30 bg-rose-500/10 text-rose-200'
                    }`}
                  >
                    <p>{feedbackNotice.text}</p>
                    {feedbackNotice.mailtoUrl && (
                      <a
                        href={feedbackNotice.mailtoUrl}
                        className="mt-2 inline-flex items-center gap-1 font-semibold text-white underline"
                      >
                        <span>Buka aplikasi email secara manual</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-[14.5px] font-semibold text-[#060709] transition-colors hover:bg-white/90 disabled:opacity-60 sm:w-auto"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{submitting ? 'Memverifikasi & mengirim…' : 'Kirim masukan'}</span>
                  </button>
                  <p className="mt-2.5 text-[12px] leading-relaxed text-white/45">
                    Alamat email tidak pernah dicantumkan mentah di kode publik. Dilindungi
                    honeypot, verifikasi server, dan batas 3 pesan per 15 menit.
                  </p>
                </div>
              </form>
            ) : (
              <div className="mt-6 space-y-4">
                <p className="text-[14.5px] leading-relaxed text-white/68">
                  Lebih nyaman lewat DM atau komentar TikTok? Salin format singkat berikut lalu
                  kirim ke <strong className="font-medium text-white">{TIKTOK_HANDLE}</strong>.
                </p>

                <div className="rounded-xl border border-white/10 bg-[#0b0d12] p-4 font-mono text-[13px] leading-relaxed text-white/80 whitespace-pre-wrap">
                  {tiktokTemplate}
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={TIKTOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14px] font-semibold text-[#060709] transition-colors hover:bg-white/90"
                  >
                    <span>Buka TikTok {TIKTOK_HANDLE}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleCopyTikTokTemplate()}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[13.5px] font-medium text-white/85 transition-colors hover:border-white/30 hover:text-white"
                  >
                    {copiedTikTok ? <Check className="h-4 w-4 text-emerald" /> : <Copy className="h-4 w-4" />}
                    <span>{copiedTikTok ? 'Tersalin' : 'Salin format'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Restrained Secondary Support Panel ("Jajanin Hanan") */}
          <aside className="flex min-w-0 flex-col justify-between rounded-2xl aurora-panel p-5 sm:p-7 lg:col-span-5">
            <div>
              <h2 className="font-display text-[24px] font-bold leading-tight tracking-tight text-white sm:text-[26px]">
                Mau jajanin pembuat Aurora?
              </h2>
              <p className="mt-2 text-[14px] leading-relaxed text-white/62">
                Aurora gratis tanpa iklan. Kalau aplikasinya terpakai dan Anda ingin traktir Hanan
                secara sukarela, pilih format pesan lalu kirim lewat WhatsApp.
              </p>

              {/* Preset template selector */}
              <div className="mt-5 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {JAJAN_PRESETS.map((preset) => {
                  const active = preset.id === selectedPreset;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSelectedPreset(preset.id)}
                      className={`flex w-full items-start justify-between gap-3 py-3 text-left transition-colors ${
                        active ? 'text-white' : 'text-white/60 hover:text-white/85'
                      }`}
                    >
                      <div>
                        <div className="text-[14px] font-semibold">{preset.label}</div>
                        <div className="mt-0.5 text-[12px] text-white/48">{preset.hint}</div>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                          active ? 'border-white bg-white' : 'border-white/25'
                        }`}
                      >
                        {active && <span className="h-1.5 w-1.5 rounded-full bg-[#060709]" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Optional custom note */}
              <div className="mt-4">
                <label htmlFor="jajan-note" className="mb-1.5 block text-[12.5px] font-medium text-white/70">
                  Catatan tambahan (opsional)
                </label>
                <input
                  id="jajan-note"
                  type="text"
                  maxLength={220}
                  placeholder="Contoh: Semangat update equalizer-nya!"
                  value={jajanNote}
                  onChange={(e) => setJajanNote(e.target.value)}
                  className="w-full rounded-xl border border-white/12 bg-black/45 px-3.5 py-2.5 text-[16px] text-white placeholder:text-white/30 focus-visible:border-white/50 focus-visible:ring-2 focus-visible:ring-white/20 focus:outline-none sm:text-[13.5px]"
                />
              </div>

              {/* Live preview of WA message */}
              <div className="mt-4 rounded-xl border border-white/[0.08] bg-black/40 p-3.5">
                <div className="mb-1 text-[11px] font-medium text-white/42">Preview pesan WA</div>
                <p className="text-[12.5px] leading-relaxed text-white/78 whitespace-pre-wrap">
                  {fullJajanPreview}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              {jajanError && (
                <p
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-amber-400/25 bg-amber-400/10 px-3.5 py-2 text-[12.5px] text-amber-200"
                >
                  {jajanError}
                </p>
              )}

              <button
                type="button"
                disabled={openingWa}
                onClick={() => void handleOpenJajanChat()}
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14px] font-semibold text-[#060709] transition-colors hover:bg-white/90 disabled:opacity-65"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{openingWa ? 'Membuka WhatsApp…' : 'Chat WA untuk jajanin'}</span>
              </button>

              <button
                type="button"
                onClick={() => void handleCopyJajanText()}
                className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-white/12 px-4 py-2 text-[13px] font-medium text-white/75 transition-colors hover:border-white/28 hover:text-white"
              >
                {copiedJajan ? <Check className="h-4 w-4 text-emerald" /> : <Copy className="h-4 w-4" />}
                <span>{copiedJajan ? 'Format chat tersalin' : 'Salin format chat'}</span>
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
