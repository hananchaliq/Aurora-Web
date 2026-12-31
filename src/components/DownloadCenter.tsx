import React, { useEffect, useState } from 'react';
import {
  ChevronDown,
  Download,
  ExternalLink,
  Laptop,
  Smartphone,
} from 'lucide-react';
import {
  DOWNLOAD_RELEASES,
  SIDELOADLY_CONS,
  SIDELOADLY_PROS,
  type DownloadRelease,
  type PlatformId,
} from '../data/auroraData';
import { useIsMobile } from '../hooks/useIsMobile';
import { formatDownloadCount } from '../hooks/useReleases';
import { detectVisitorOS } from '../utils/detectOS';

const PrimaryInstallerPanel: React.FC<{ release: DownloadRelease }> = ({ release }) => {
  const [stepsOpen, setStepsOpen] = useState(false);

  return (
    <article className="flex min-w-0 flex-col justify-between rounded-2xl aurora-panel p-5 sm:p-7">
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <div className="flex min-w-0 items-center gap-2.5">
            {release.id === 'windows' ? (
              <Laptop className="h-5 w-5 shrink-0 text-white/75" aria-hidden="true" />
            ) : (
              <Smartphone className="h-5 w-5 shrink-0 text-white/75" aria-hidden="true" />
            )}
            <h3 className="font-display text-[21px] font-bold tracking-tight text-white sm:text-[22px]">
              {release.platform}
            </h3>
          </div>
          <span className="shrink-0 font-mono text-[12px] tabular-nums text-white/50">
            v{release.version}
            {release.sizeLabel ? ` / ${release.sizeLabel}` : ''}
          </span>
        </div>

        <p className="mt-3 text-[14.5px] leading-relaxed text-white/78">{release.installType}</p>
        <p className="mt-1 text-[13px] text-white/50">{release.requirement}</p>
        <p className="mt-2 truncate font-mono text-[11.5px] text-white/55" title={release.fileName}>
          {release.fileName}
        </p>
        {release.sha256 ? (
          <p
            className="mt-1 truncate font-mono text-[11px] text-white/38"
            title={`SHA-256: ${release.sha256}`}
          >
            SHA-256 {release.sha256.slice(0, 14)}…{release.sha256.slice(-10)}
          </p>
        ) : (
          <p className="mt-1 truncate font-mono text-[11px] text-white/38">
            Checksum tersedia di halaman rilis GitHub
          </p>
        )}
      </div>

      <div className="mt-6 min-w-0 space-y-3.5">
        <a
          href={release.directUrl}
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-[14px] font-semibold text-[#060709] transition-colors hover:bg-white/90 sm:text-[14.5px]"
        >
          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">
            Unduh {release.id === 'windows' ? 'Installer MSI' : 'APK Resmi'}
            {release.sizeLabel ? ` (${release.sizeLabel})` : ''}
          </span>
        </a>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
          <button
            type="button"
            onClick={() => setStepsOpen((v) => !v)}
            aria-expanded={stepsOpen}
            className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-white/80 transition-colors hover:text-white"
          >
            <span>Cara pasang</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${stepsOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          <a
            href={release.releasePageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1 text-white/55 transition-colors hover:text-white"
          >
            <span>GitHub Release</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {stepsOpen && (
          <ol className="space-y-2 border-t border-white/10 pt-3.5 text-[13.5px] leading-relaxed text-white/72">
            {release.steps.map((step, i) => (
              <li key={step} className="flex gap-2.5">
                <span className="font-mono text-[12px] text-white/45">{i + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </article>
  );
};

function shouldAutoOpenIosGuide(): boolean {
  if (typeof window === 'undefined') return false;
  return detectVisitorOS() === 'ios' || window.location.hash === '#ios-sideloadly';
}

interface DownloadCenterProps {
  releases?: Record<PlatformId, DownloadRelease>;
  latestVersion?: string;
  totalDownloads?: number;
}

export const DownloadCenter: React.FC<DownloadCenterProps> = ({
  releases = DOWNLOAD_RELEASES,
  totalDownloads = 0,
}) => {
  const ios = releases.ios;
  const isMobile = useIsMobile();
  const [iosDetailsOpen, setIosDetailsOpen] = useState<boolean>(shouldAutoOpenIosGuide);
  const showIosDetails = !isMobile || iosDetailsOpen;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const syncIosHash = () => {
      if (window.location.hash === '#ios-sideloadly') {
        setIosDetailsOpen(true);
      }
    };
    syncIosHash();
    window.addEventListener('hashchange', syncIosHash);
    return () => window.removeEventListener('hashchange', syncIosHash);
  }, []);

  return (
    <section id="unduh" className="cv-auto border-t border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2
            className="font-display text-[28px] font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-[40px]"
            style={{ textWrap: 'balance' }}
          >
            Unduh Aurora Music
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-white/62 sm:text-[16px]">
            Pilih perangkat yang kamu pakai di bawah ini untuk{' '}
            <strong className="font-medium text-white">Android</strong>,{' '}
            <strong className="font-medium text-white">Windows</strong>, atau{' '}
            <strong className="font-medium text-white">iPhone</strong>. Semua aplikasi mendapat
            notif pembaruan otomatis jika ada versi baru dan diunduh langsung dari GitHub resmi
            tanpa iklan.
          </p>
          <p className="mt-2.5 font-mono text-[12px] tabular-nums text-white/45">
            {totalDownloads > 0
              ? `${formatDownloadCount(totalDownloads)} unduhan di GitHub Releases`
              : 'Langsung dari GitHub Releases resmi'}
          </p>
        </div>

        {/* Primary Dual Installers: Android & Windows */}
        <div className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2">
          <PrimaryInstallerPanel release={releases.android} />
          <PrimaryInstallerPanel release={releases.windows} />
        </div>

        {/* Open Architectural iOS Sideloadly Subsection (no nested box inside box) */}
        <div id="ios-sideloadly" className="mt-14 border-t border-white/10 pt-10 sm:mt-16 sm:pt-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="min-w-0 max-w-2xl">
              <p className="font-mono text-[12px] text-amber-200/80">
                iOS 17+ / Sideloadly IPA{ios.sizeLabel ? ` / ${ios.sizeLabel}` : ''}
              </p>
              <h3 className="mt-2 font-display text-[24px] font-bold tracking-tight text-white sm:text-[30px]">
                Pasang di iPhone lewat Sideloadly
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-white/65">
                Karena Aurora sepenuhnya gratis dan belum mendaftar akun Apple Developer berbayar
                ($99/tahun), versi iOS dibagikan dalam format{' '}
                <code className="font-mono text-[13.5px] text-white/90">{ios.fileName}</code> untuk
                dipasang mandiri lewat{' '}
                <a
                  href="https://sideloadly.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline decoration-white/35 underline-offset-4 transition-colors hover:decoration-white"
                >
                  Sideloadly
                </a>
                .
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:flex-col">
              <a
                href={ios.directUrl}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:border-white/45 hover:bg-white/[0.11]"
              >
                <Download className="h-4 w-4 text-white/80" aria-hidden="true" />
                <span>
                  Unduh IPA v{ios.version}
                  {ios.sizeLabel ? ` (${ios.sizeLabel})` : ''}
                </span>
              </a>
              <a
                href="https://sideloadly.io"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 text-[13px] font-medium text-white/60 transition-colors hover:text-white"
              >
                <span>Buka sideloadly.io</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Mobile-only compact toggle to keep page lean for non-iOS visitors */}
          {isMobile && (
            <button
              type="button"
              onClick={() => setIosDetailsOpen((v) => !v)}
              aria-expanded={iosDetailsOpen}
              className="mt-6 flex min-h-[44px] w-full items-center justify-between gap-2 border-y border-white/10 py-3 text-left text-[13.5px] font-medium text-white/85"
            >
              <span>
                {iosDetailsOpen
                  ? 'Sembunyikan kelebihan, batasan & cara pasang iOS'
                  : 'Baca kelebihan, batasan & cara pasang iOS'}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-white/60 transition-transform ${
                  iosDetailsOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          )}

          {showIosDetails && (
            <div className="mt-8 space-y-8">
              {/* Open 2-column Pros vs Cons */}
              <div className="grid gap-8 md:grid-cols-2">
                <div className="min-w-0">
                  <h4 className="font-display text-[16px] font-bold text-white">
                    Kelebihan Sideloadly
                  </h4>
                  <ul className="mt-3.5 space-y-2.5 text-[14px] leading-relaxed text-white/70">
                    {SIDELOADLY_PROS.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="min-w-0">
                  <h4 className="font-display text-[16px] font-bold text-white">
                    Batasan yang perlu diketahui
                  </h4>
                  <ul className="mt-3.5 space-y-2.5 text-[14px] leading-relaxed text-white/70">
                    {SIDELOADLY_CONS.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-300/80" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Clean numbered 3-step install */}
              <div className="border-t border-white/[0.08] pt-7">
                <h4 className="text-[14px] font-semibold text-white">
                  Langkah pasang iOS via Sideloadly
                </h4>
                <ol className="mt-4 grid gap-6 text-[13.5px] leading-relaxed text-white/68 md:grid-cols-3">
                  {ios.steps.map((step, i) => (
                    <li key={step} className="min-w-0">
                      <span className="font-mono text-[12px] text-white/45">0{i + 1}</span>
                      <p className="mt-1.5">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}

          {/* Calm editorial disclaimer (left hairline instead of loud amber box) */}
          <p className="mt-7 border-l-2 border-amber-400/50 pl-4 text-[13px] leading-relaxed text-white/62 sm:text-[13.5px]">
            <strong className="font-semibold text-white/88">Catatan iOS:</strong> Pemasangan lewat
            Sideloadly bersifat sukarela memakai Apple ID Anda sendiri (disarankan memakai Apple ID
            sekunder bila ragu). Pengembang tidak pernah meminta atau menyimpan kata sandi Apple ID
            Anda, dan tidak bertanggung jawab atas kendala signing, masa berlaku sertifikat 7 hari,
            maupun kebijakan perangkat Apple.
          </p>
        </div>
      </div>
    </section>
  );
};
