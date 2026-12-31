import React, { Suspense, lazy, useMemo, useRef } from 'react';
import { Download, Monitor, Smartphone } from 'lucide-react';
import {
  DOWNLOAD_RELEASES,
  type DownloadRelease,
  type PlatformId,
} from '../data/auroraData';
import { useIsMobile } from '../hooks/useIsMobile';
import { detectVisitorOS } from '../utils/detectOS';
import { HeroMobileStage } from './HeroMobileStage';
import { IPhone15ProFrame } from './IPhone15ProFrame';

// Lazy-load the desktop parallax stage ONLY on desktop viewports (>= 768px)
const HeroDesktopStage = lazy(() => import('./HeroDesktopStage'));

const DesktopStageFallback: React.FC = () => (
  <div className="relative mx-auto flex min-h-[600px] items-center justify-center">
    <div className="w-[274px] lg:w-[286px]">
      <IPhone15ProFrame size="md" dynamicIsland="now-playing" showStatusBar showHomeIndicator>
        <div className="relative h-full w-full overflow-hidden bg-[#050608]">
          <img
            src="/media/live-photo-poster.webp"
            alt="Preview Live Photo 3D Aurora Music"
            width={720}
            height={1280}
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </IPhone15ProFrame>
    </div>
  </div>
);

interface HeroParallaxStageProps {
  releases?: Record<PlatformId, DownloadRelease>;
  latestVersion?: string;
}

export const HeroParallaxStage: React.FC<HeroParallaxStageProps> = ({
  releases = DOWNLOAD_RELEASES,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = useIsMobile();
  const detectedOS = useMemo(() => detectVisitorOS(), []);
  const isIosVisitor = detectedOS === 'ios';
  const primaryRelease =
    detectedOS === 'windows' ? releases.windows : releases.android;
  const primaryHref = isIosVisitor ? '#ios-sideloadly' : primaryRelease.directUrl;
  const primaryLabel = isIosVisitor
    ? 'Pasang di iPhone (Sideloadly)'
    : `Unduh ${primaryRelease.platform}${primaryRelease.sizeLabel ? ` (${primaryRelease.sizeLabel})` : ''}`;

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative isolate overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left: Editorial Value Proposition & Direct Platform CTA */}
        <div className="min-w-0 lg:col-span-6">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <a
              href="#rilis-150"
              className="inline-flex items-center gap-2 rounded-full border border-[#6bdcff]/30 bg-[#6bdcff]/[0.09] px-3 py-1 font-mono text-[11.5px] font-medium text-[#9be7ff] transition-colors hover:border-[#6bdcff]/55 hover:bg-[#6bdcff]/[0.15]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#4be3ac]" aria-hidden="true" />
              <span>
                Baru Windows v{releases.windows.version} MSI • iOS 27 Liquid Glass
              </span>
            </a>
            <span className="font-mono text-[11.5px] text-white/45">
              Android &amp; iOS v{releases.android.version}
            </span>
          </div>

          <h1
            className="font-display text-[36px] font-bold leading-[1.04] tracking-[-0.035em] text-white sm:text-[54px] lg:text-[62px]"
            style={{ textWrap: 'balance' }}
          >
            Dengar musik bebas iklan. Gratis penuh.
          </h1>

          <p className="mt-5 max-w-lg text-[15.5px] leading-[1.65] text-white/68 sm:text-[17px]">
            Kini dengan ekosistem <strong className="font-medium text-white/90">iOS 27 Liquid Glass</strong>,
            Liquid Toggle 120fps, Pusat Kontrol Cepat, serta installer resmi Windows{' '}
            <code className="font-mono text-[14px] text-[#9be7ff]">.msi</code>. Lengkap dengan Live
            Photo 3D, Dynamic Island, YT Music &amp; Spotify, lirik karaoke, dan Dengar Bersama.
          </p>

          {/* Primary Platform Download Controls */}
          <div className="mt-7 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <a
              href={primaryHref}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-white px-5 py-3 text-center text-[14.5px] font-semibold text-[#060709] transition-colors hover:bg-white/90 sm:w-auto sm:px-6 sm:text-[15px]"
            >
              {!isIosVisitor && primaryRelease.id === 'windows' ? (
                <Monitor className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>{primaryLabel}</span>
            </a>

            <a
              href="#unduh"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-[14px] font-medium text-white/85 transition-colors hover:border-white/35 hover:text-white sm:w-auto sm:text-[14.5px]"
            >
              <Download className="h-4 w-4 shrink-0 text-white/65" aria-hidden="true" />
              <span>Lihat semua platform</span>
            </a>
          </div>

          {/* Grounded verified specs — quiet architectural hairline strip */}
          <dl className="mt-9 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-6">
            <div>
              <dt className="text-[11.5px] text-white/45">Biaya</dt>
              <dd className="mt-1 font-display text-[17px] font-semibold tabular-nums text-white sm:text-[20px]">
                0 Rp
              </dd>
            </div>
            <div>
              <dt className="text-[11.5px] text-white/45">Visual</dt>
              <dd className="mt-1 font-display text-[17px] font-semibold text-white sm:text-[20px]">
                iOS 27 Glass
              </dd>
            </div>
            <div>
              <dt className="text-[11.5px] text-white/45">Windows</dt>
              <dd className="mt-1 font-display text-[17px] font-semibold text-white sm:text-[20px]">
                Setup .msi
              </dd>
            </div>
          </dl>
        </div>

        {/* Right: Lite iPhone 15 Pro on Mobile | Lazy-Loaded 3-Phone Stage on Desktop */}
        <div className="min-w-0 lg:col-span-6">
          {isMobile ? (
            <HeroMobileStage />
          ) : (
            <Suspense fallback={<DesktopStageFallback />}>
              <HeroDesktopStage sectionRef={sectionRef} />
            </Suspense>
          )}
        </div>
      </div>
    </section>
  );
};
