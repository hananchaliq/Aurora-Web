import React, { Suspense, lazy, useMemo, useRef } from 'react';
import { Download, Monitor, ShieldCheck, Smartphone } from 'lucide-react';
import { AURORA_VERSION, DOWNLOAD_RELEASES } from '../data/auroraData';
import { useIsMobile } from '../hooks/useIsMobile';
import { HeroMobileStage } from './HeroMobileStage';
import { IPhone15ProFrame } from './IPhone15ProFrame';

// Lazy-load the heavy framer-motion parallax stage ONLY on desktop viewports (>= 768px)
const HeroDesktopStage = lazy(() => import('./HeroDesktopStage'));

const DesktopStageFallback: React.FC = () => (
  <div className="relative mx-auto flex min-h-[600px] items-center justify-center">
    <div className="w-[274px] lg:w-[286px]">
      <IPhone15ProFrame size="md" dynamicIsland="now-playing" showStatusBar showHomeIndicator>
        <div className="flex h-full w-full flex-col bg-[#050608]">
          <div className="h-[5.6%] shrink-0 bg-[#050608]" />
          <div className="relative aspect-[9/16] w-full shrink-0 overflow-hidden bg-surface">
            <img
              src="/media/live-photo-poster.webp"
              alt="Preview Live Photo 3D Aurora Music"
              width={720}
              height={1280}
              loading="eager"
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex-1 bg-[#06080d]" />
        </div>
      </IPhone15ProFrame>
    </div>
  </div>
);

function detectVisitorOS(): 'android' | 'windows' | 'ios' {
  if (typeof navigator === 'undefined') return 'android';
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('android')) return 'android';
  if (ua.includes('iphone') || ua.includes('ipad') || ua.includes('ipod')) return 'ios';
  if (ua.includes('windows')) return 'windows';
  return 'android';
}

export const HeroParallaxStage: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = useIsMobile();
  const detectedOS = useMemo(() => detectVisitorOS(), []);
  const primaryRelease =
    detectedOS === 'windows' ? DOWNLOAD_RELEASES.windows : DOWNLOAD_RELEASES.android;

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative isolate overflow-hidden pt-24 pb-14 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left: Crisp Editorial Value Proposition & Direct Platform CTA */}
        <div className="lg:col-span-6">
          <div className="mb-4 inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1.5 text-[11.5px] font-medium text-white/85 sm:mb-5 sm:px-3.5 sm:text-[12.5px]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald" />
            <span>v{AURORA_VERSION}</span>
            <span className="hidden text-white/35 min-[360px]:inline">•</span>
            <span className="text-cyan">Android &amp; Windows siap pasang</span>
          </div>

          <h1
            className="font-display text-[32px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-[50px] lg:text-[58px]"
            style={{ textWrap: 'balance' }}
          >
            Pemutar musik Liquid Glass. Tanpa iklan, tanpa kunci.
          </h1>

          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/75 sm:mt-5 sm:text-[17px]">
            Aurora Music menyatukan antarmuka kaca cair 1:1 di Android, Windows, dan iOS dengan{' '}
            <strong className="font-semibold text-white">Poster 3D AI + Live Photo mengambang</strong>,{' '}
            <strong className="font-semibold text-white">12 Audio FX DSP</strong>, serta lirik sinkron yang
            tervalidasi—100% gratis dan kode sumbernya bisa Anda cek sendiri di GitHub.
          </p>

          {/* Primary Platform Download Controls — full-width thumb-friendly on mobile */}
          <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <a
              href={primaryRelease.directUrl}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-white px-5 py-3 text-[14.5px] font-bold text-black transition-transform hover:scale-[1.02] active:scale-[0.98] sm:w-auto sm:px-6 sm:text-[15px] md:shadow-[0_14px_40px_-12px_rgba(255,255,255,0.5)]"
            >
              {primaryRelease.id === 'windows' ? (
                <Monitor className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                Unduh {primaryRelease.platform} ({primaryRelease.sizeLabel})
              </span>
            </a>

            <a
              href="#unduh"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/[0.1] sm:w-auto sm:text-[14.5px]"
            >
              <Download className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
              <span>Semua Platform (Android, Win, iOS)</span>
            </a>
          </div>

          {/* Grounded verified metadata */}
          <dl className="mt-7 grid max-w-lg grid-cols-3 gap-3 border-t border-white/10 pt-5 sm:mt-9 sm:gap-4 sm:pt-6">
            <div>
              <dt className="text-[11.5px] text-white/55 sm:text-[12px]">Iklan &amp; Paywall</dt>
              <dd className="mt-1 whitespace-nowrap font-display text-[17px] font-bold tabular-nums text-white sm:text-[22px]">
                0 Rp
              </dd>
            </div>
            <div>
              <dt className="text-[11.5px] text-white/55 sm:text-[12px]">Audio FX DSP</dt>
              <dd className="mt-1 whitespace-nowrap font-display text-[17px] font-bold tabular-nums text-white sm:text-[22px]">
                12 Preset
              </dd>
            </div>
            <div>
              <dt className="text-[11.5px] text-white/55 sm:text-[12px]">Transparansi</dt>
              <dd className="mt-1 flex items-center gap-1.5 whitespace-nowrap font-display text-[17px] font-bold tabular-nums text-mint sm:text-[22px]">
                <ShieldCheck className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
                <span>4 Repo</span>
              </dd>
            </div>
          </dl>
        </div>

        {/* Right: Ultra-fast Lite iPhone 15 Pro on Mobile | Lazy-Loaded 3-Phone Parallax on Desktop */}
        <div className="lg:col-span-6">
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
