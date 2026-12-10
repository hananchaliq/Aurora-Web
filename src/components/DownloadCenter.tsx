import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Download,
  ExternalLink,
  Laptop,
  ShieldAlert,
  Smartphone,
  XCircle,
} from 'lucide-react';
import {
  AURORA_VERSION,
  DOWNLOAD_RELEASES,
  SIDELOADLY_CONS,
  SIDELOADLY_PROS,
  type DownloadRelease,
} from '../data/auroraData';
import { useIsMobile } from '../hooks/useIsMobile';

const PrimaryInstallerCard: React.FC<{ release: DownloadRelease }> = ({ release }) => {
  const [stepsOpen, setStepsOpen] = useState(false);

  return (
    <article className="flex flex-col justify-between rounded-[24px] p-5 aurora-glass-strong sm:rounded-[28px] sm:p-7">
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] text-white">
              {release.id === 'windows' ? (
                <Laptop className="h-5 w-5 text-cyan" aria-hidden="true" />
              ) : (
                <Smartphone className="h-5 w-5 text-mint" aria-hidden="true" />
              )}
            </div>
            <div>
              <h3 className="font-display text-[22px] font-bold text-white">{release.platform}</h3>
              <p className="font-mono text-[12px] text-white/55">
                v{AURORA_VERSION} • {release.sizeLabel}
              </p>
            </div>
          </div>
          <span className="rounded-full bg-emerald/15 px-3 py-1 text-[12px] font-semibold text-emerald">
            Siap Pasang
          </span>
        </div>

        <p className="mt-4 text-[14.5px] leading-relaxed text-white/75">{release.installType}</p>
        <p className="mt-1.5 text-[13px] text-white/50">{release.requirement}</p>
        <p className="mt-2 truncate font-mono text-[11px] text-white/40" title={`SHA-256: ${release.sha256}`}>
          SHA-256: {release.sha256.slice(0, 16)}…{release.sha256.slice(-12)}
        </p>
      </div>

      <div className="mt-6 space-y-3">
        <a
          href={release.directUrl}
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-[14.5px] font-bold text-black transition-transform hover:scale-[1.015] active:scale-[0.985]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Unduh {release.fileName}</span>
        </a>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
          <button
            type="button"
            onClick={() => setStepsOpen((v) => !v)}
            aria-expanded={stepsOpen}
            className="inline-flex items-center gap-1.5 font-medium text-cyan hover:underline"
          >
            <span>Cara pasang singkat</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${stepsOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          <a
            href={release.releasePageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-white/60 transition-colors hover:text-white"
          >
            <span>Halaman GitHub Release</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {stepsOpen && (
          <ol className="mt-3 space-y-2 rounded-2xl border border-white/10 bg-black/40 p-4 text-[13.5px] leading-relaxed text-white/75">
            {release.steps.map((step, i) => (
              <li key={step} className="flex gap-2.5">
                <span className="font-mono text-[12px] font-semibold text-mint">{i + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </article>
  );
};

export const DownloadCenter: React.FC = () => {
  const ios = DOWNLOAD_RELEASES.ios;
  const isMobile = useIsMobile();
  const [iosDetailsOpen, setIosDetailsOpen] = useState(false);
  const showIosDetails = !isMobile || iosDetailsOpen;

  return (
    <section id="unduh" className="cv-auto relative py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2
            className="font-display text-[26px] font-bold leading-[1.14] tracking-[-0.025em] text-white sm:text-[42px]"
            style={{ textWrap: 'balance' }}
          >
            Unduh resmi Aurora Music v{AURORA_VERSION}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-white/68 sm:text-[16px]">
            Fokus utama rilis instan saat ini untuk <strong className="text-white">Android</strong> dan{' '}
            <strong className="text-white">Windows Portable</strong>. Seluruh file diunduh langsung dari
            GitHub Releases resmi kami—tanpa link iklan berputar dan tanpa perantara.
          </p>
        </div>

        {/* Primary Dual Installers: Android & Windows */}
        <div className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2">
          <PrimaryInstallerCard release={DOWNLOAD_RELEASES.android} />
          <PrimaryInstallerCard release={DOWNLOAD_RELEASES.windows} />
        </div>

        {/* Dedicated Honest iOS Sideloadly Guide, Pros/Cons & Liability Disclaimer */}
        <div
          id="ios-sideloadly"
          className="mt-8 rounded-[24px] border border-white/12 bg-surface p-5 sm:mt-10 sm:rounded-[28px] sm:bg-surface/90 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-5 sm:gap-6 sm:pb-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[12px] font-semibold text-amber-200">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>iOS Tersedia via Sideloadly (Unsigned IPA)</span>
              </div>
              <h3 className="mt-3 font-display text-[21px] font-bold leading-snug text-white sm:text-[28px]">
                Pengguna iPhone? Bisa pasang lewat Sideloadly—baca kelebihan &amp; kekurangannya dulu
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-white/70 sm:text-[14.5px]">
                Karena Aurora 100% gratis dan belum mendaftar akun Apple Developer berbayar ($99/tahun),
                file iOS dibagikan dalam format <code className="font-mono text-cyan">Aurora-unsigned.ipa</code>{' '}
                ({ios.sizeLabel}, iOS 17+) untuk dipasang melalui{' '}
                <a
                  href="https://sideloadly.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-cyan underline underline-offset-4"
                >
                  Sideloadly
                </a>
                .
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:flex-col">
              <a
                href={ios.directUrl}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-[14px] font-bold text-white transition-colors hover:bg-white/20"
              >
                <Download className="h-4 w-4 text-cyan" aria-hidden="true" />
                <span>Unduh IPA v{AURORA_VERSION} ({ios.sizeLabel})</span>
              </a>
              <a
                href="https://sideloadly.io"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-white/10 px-4 py-2 text-[13px] font-medium text-white/75 transition-colors hover:border-white/25 hover:text-white"
              >
                <span>Buka situs Sideloadly</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Mobile-only compact toggle so mobile users don't wade through long iOS docs unless needed */}
          {isMobile && (
            <button
              type="button"
              onClick={() => setIosDetailsOpen((v) => !v)}
              aria-expanded={iosDetailsOpen}
              className="mt-4 flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-left text-[13.5px] font-semibold text-cyan active:bg-white/10"
            >
              <span>
                {iosDetailsOpen
                  ? 'Sembunyikan panduan & kelebihan/kekurangan iOS'
                  : 'Baca kelebihan, kekurangan & cara pasang iOS'}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 transition-transform ${iosDetailsOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          )}

          {showIosDetails && (
            <>
              {/* Honest 2-column Pros vs Cons */}
              <div className="mt-5 grid gap-4 sm:mt-6 sm:gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-emerald/20 bg-emerald/[0.04] p-4 sm:p-5">
                  <h4 className="flex items-center gap-2 font-display text-[16px] font-bold text-mint sm:text-[17px]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Kelebihan Sistem Sideloadly</span>
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-[13.5px] leading-relaxed text-white/78 sm:text-[14px]">
                    {SIDELOADLY_PROS.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-rose-400/20 bg-rose-500/[0.04] p-4 sm:p-5">
                  <h4 className="flex items-center gap-2 font-display text-[16px] font-bold text-rose-300 sm:text-[17px]">
                    <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Kekurangan &amp; Batasan Wajib Diketahui</span>
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-[13.5px] leading-relaxed text-white/78 sm:text-[14px]">
                    {SIDELOADLY_CONS.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Quick 3-step install */}
              <div className="mt-5 rounded-2xl border border-white/10 bg-black/35 p-4 sm:mt-6 sm:p-5">
                <h4 className="text-[14px] font-bold text-white">Langkah singkat pasang iOS via Sideloadly</h4>
                <ol className="mt-3 grid gap-3 text-[13.5px] leading-relaxed text-white/72 md:grid-cols-3">
                  {ios.steps.map((step, i) => (
                    <li key={step} className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                      <span className="font-mono text-[12px] font-semibold text-cyan">Langkah {i + 1}</span>
                      <p className="mt-1">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </>
          )}

          {/* Transparent Liability Disclaimer */}
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-amber-400/[0.07] p-4 text-[13px] leading-relaxed text-amber-100/90 sm:text-[13.5px]">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
            <p>
              <strong className="font-semibold text-amber-200">Disclaimer Transparan (iOS):</strong>{' '}
              Pemasangan melalui Sideloadly bersifat 100% sukarela dengan Apple ID milik pengguna sendiri
              (jika ragu, gunakan Apple ID sekunder khusus sideload). Pengembang tidak pernah meminta
              ataupun menyimpan kata sandi Apple ID Anda, dan tidak bertanggung jawab atas kendala signing,
              kedaluwarsa sertifikat 7 hari, atau kebijakan akun Apple di perangkat Anda.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
