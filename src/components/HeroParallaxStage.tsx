import React, { useMemo, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Download, Monitor, ShieldCheck, Smartphone, Sparkles } from 'lucide-react';
import { AURORA_VERSION, DOWNLOAD_RELEASES } from '../data/auroraData';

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
  const prefersReducedMotion = useReducedMotion();
  const detectedOS = useMemo(() => detectVisitorOS(), []);
  const primaryRelease =
    detectedOS === 'windows' ? DOWNLOAD_RELEASES.windows : DOWNLOAD_RELEASES.android;

  // Scroll-linked multi-depth parallax across the 3 real Aurora showcase planes
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const centerY = useTransform(smoothProgress, [0, 1], [0, prefersReducedMotion ? 0 : -46]);
  const leftCardY = useTransform(smoothProgress, [0, 1], [0, prefersReducedMotion ? 0 : -92]);
  const rightCardY = useTransform(smoothProgress, [0, 1], [0, prefersReducedMotion ? 0 : 68]);
  const auraScale = useTransform(smoothProgress, [0, 1], [1, prefersReducedMotion ? 1 : 1.18]);

  // Subtle pointer-reactive 3D stage tilt (strictly inside stage frame)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { stiffness: 160, damping: 22 });
  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), { stiffness: 160, damping: 22 });

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleStageLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32"
    >
      {/* Subtle Aurora acoustic prism light behind the stage */}
      <motion.div
        style={{ scale: auraScale }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-28 -z-10 mx-auto h-[540px] max-w-5xl opacity-55 blur-[115px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle at 28% 42%, rgba(94,230,255,0.28), transparent 55%), radial-gradient(circle at 68% 36%, rgba(157,125,255,0.26), transparent 55%), radial-gradient(circle at 52% 72%, rgba(71,235,173,0.22), transparent 52%)',
          }}
        />
      </motion.div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 acoustic-grid" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left: Crisp Editorial Value Proposition & Direct Platform CTA */}
        <div className="lg:col-span-6">
          <div className="mb-5 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-1.5 text-[12px] font-medium text-white/85 sm:text-[12.5px]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald" />
            <span>v{AURORA_VERSION}</span>
            <span className="text-white/35">•</span>
            <span className="text-cyan">Android &amp; Windows siap pasang</span>
          </div>

          <h1 className="font-display text-[40px] font-extrabold leading-[1.05] tracking-[-0.03em] text-white sm:text-[54px] lg:text-[60px]">
            Pemutar musik Liquid Glass. Tanpa iklan, tanpa kunci.
          </h1>

          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-white/72 sm:text-[17.5px]">
            Aurora Music menyatukan antarmuka kaca cair 1:1 di Android, Windows, dan iOS dengan{' '}
            <strong className="font-semibold text-white">Poster 3D AI + Live Photo mengambang</strong>,{' '}
            <strong className="font-semibold text-white">12 Audio FX DSP</strong>, serta lirik sinkron yang
            tervalidasi—100% gratis dan kode sumbernya bisa Anda cek sendiri di GitHub.
          </p>

          {/* Primary Platform Download Controls */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={primaryRelease.directUrl}
              className="inline-flex min-h-[50px] items-center gap-2.5 rounded-full bg-white px-6 py-3 text-[15px] font-bold text-black shadow-[0_14px_40px_-12px_rgba(255,255,255,0.55)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {primaryRelease.id === 'windows' ? (
                <Monitor className="h-4.5 w-4.5" aria-hidden="true" />
              ) : (
                <Smartphone className="h-4.5 w-4.5" aria-hidden="true" />
              )}
              <span>
                Unduh {primaryRelease.platform} ({primaryRelease.sizeLabel})
              </span>
            </a>

            <a
              href="#unduh"
              className="inline-flex min-h-[50px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-3 text-[14.5px] font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/[0.1]"
            >
              <Download className="h-4 w-4 text-cyan" aria-hidden="true" />
              <span>Semua Platform (Android, Win, iOS)</span>
            </a>
          </div>

          {/* Grounded verified metadata — NO inflated fake vanity metrics */}
          <dl className="mt-9 grid max-w-lg grid-cols-3 gap-3 border-t border-white/10 pt-6 sm:gap-4">
            <div>
              <dt className="text-[11.5px] text-white/50 sm:text-[12px]">Iklan &amp; Paywall</dt>
              <dd className="mt-1 whitespace-nowrap font-display text-[18px] font-bold text-white sm:text-[22px]">
                0 Rp
              </dd>
            </div>
            <div>
              <dt className="text-[11.5px] text-white/50 sm:text-[12px]">Audio FX DSP</dt>
              <dd className="mt-1 whitespace-nowrap font-display text-[18px] font-bold text-white sm:text-[22px]">
                12 Preset
              </dd>
            </div>
            <div>
              <dt className="text-[11.5px] text-white/50 sm:text-[12px]">Transparansi</dt>
              <dd className="mt-1 flex items-center gap-1.5 whitespace-nowrap font-display text-[18px] font-bold text-mint sm:text-[22px]">
                <ShieldCheck className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
                <span>4 Repo</span>
              </dd>
            </div>
          </dl>
        </div>

        {/* Right: Interactive 3D Multi-Depth Parallax Stage with Real Aurora Media */}
        <div
          onMouseMove={handleStageMove}
          onMouseLeave={handleStageLeave}
          className="relative mx-auto w-full max-w-[490px] lg:col-span-6 lg:max-w-none"
          style={{ perspective: 1100 }}
        >
          <motion.div
            style={prefersReducedMotion ? undefined : { rotateX: tiltX, rotateY: tiltY }}
            className="relative mx-auto flex min-h-[470px] items-center justify-center sm:min-h-[560px]"
          >
            {/* Background Left Plane: Real Aurora Beranda Liquid Glass Loupe */}
            <motion.div
              style={{ y: leftCardY }}
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 top-12 hidden w-[178px] -rotate-6 overflow-hidden rounded-[26px] border border-white/15 bg-surface shadow-[0_26px_60px_-20px_rgba(0,0,0,0.95)] sm:block lg:w-[196px]"
            >
              <img
                src="/media/screen-beranda.webp"
                alt="Tampilan Beranda Aurora Music dengan Liquid Glass Loupe"
                width={392}
                height={850}
                loading="eager"
                className="block h-auto w-full object-cover"
              />
            </motion.div>

            {/* Background Right Plane: Real Aurora Full Player + Audio FX */}
            <motion.div
              style={{ y: rightCardY }}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 bottom-8 hidden w-[178px] rotate-6 overflow-hidden rounded-[26px] border border-white/15 bg-surface shadow-[0_26px_60px_-20px_rgba(0,0,0,0.95)] sm:block lg:w-[196px]"
            >
              <img
                src="/media/screen-player.webp"
                alt="Pemutar penuh Aurora Music dengan lirik sinkron dan 12 Audio FX"
                width={392}
                height={850}
                loading="eager"
                className="block h-auto w-full object-cover"
              />
            </motion.div>

            {/* Center Hero Focal Frame: Real Live Photo 3D Floating Panels Video */}
            <motion.div
              style={{ y: centerY }}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-[258px] overflow-hidden rounded-[34px] border border-white/22 bg-black p-1.5 shadow-[0_34px_90px_-18px_rgba(0,0,0,0.96),0_0_0_1px_rgba(255,255,255,0.08)] sm:w-[278px]"
            >
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[28px] bg-surface">
                <video
                  src="/media/live-photo-3d.mp4"
                  poster="/media/live-photo-poster.webp"
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label="Preview Live Photo 3D Aurora Music dengan panel kaca melayang di belakang subjek foto"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent p-4">
                  <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-cyan">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Live Photo 3D • v{AURORA_VERSION}</span>
                  </div>
                  <p className="mt-0.5 text-[12px] leading-snug text-white/85">
                    Latar &amp; subjek AI 100% statis, hanya panel musik 3D yang melayang.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
          <p className="mt-3 text-center text-[12px] text-white/48">
            Tangkapan layar &amp; render asli langsung dari Aurora Music v{AURORA_VERSION}
          </p>
        </div>
      </div>
    </section>
  );
};
