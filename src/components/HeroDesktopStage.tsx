import React, { useState } from 'react';
import {
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Pause, Play, Sparkles } from 'lucide-react';
import { AURORA_VERSION } from '../data/auroraData';
import { IPhone15ProFrame } from './IPhone15ProFrame';

interface HeroDesktopStageProps {
  sectionRef: React.RefObject<HTMLElement | null>;
}

/**
 * Rich multi-depth 3-iPhone 15 Pro parallax showcase — lazy-loaded ONLY on desktop viewports (>= 768px)
 * so mobile browsers never download framer-motion or run scroll/pointer 3D tilt physics.
 */
const HeroDesktopStage: React.FC<HeroDesktopStageProps> = ({ sectionRef }) => {
  const prefersReducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const centerY = useTransform(smoothProgress, [0, 1], [0, prefersReducedMotion ? 0 : -42]);
  const leftCardY = useTransform(smoothProgress, [0, 1], [0, prefersReducedMotion ? 0 : -82]);
  const rightCardY = useTransform(smoothProgress, [0, 1], [0, prefersReducedMotion ? 0 : 60]);
  const auraScale = useTransform(smoothProgress, [0, 1], [1, prefersReducedMotion ? 1 : 1.14]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), { stiffness: 160, damping: 22 });
  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), { stiffness: 160, damping: 22 });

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

  const shouldPlayVideo = !prefersReducedMotion && !paused;

  return (
    <MotionConfig reducedMotion="user">
      {/* Desktop-only subtle Aurora acoustic prism glow + acoustic grid */}
      <motion.div
        style={{ scale: auraScale }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-28 -z-10 mx-auto h-[520px] max-w-5xl opacity-50 blur-[105px]"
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

      <div
        onMouseMove={handleStageMove}
        onMouseLeave={handleStageLeave}
        className="relative mx-auto w-full max-w-[520px] lg:max-w-none"
        style={{ perspective: 1150 }}
      >
        <motion.div
          style={prefersReducedMotion ? undefined : { rotateX: tiltX, rotateY: tiltY }}
          className="relative mx-auto flex min-h-[600px] items-center justify-center"
        >
          {/* Left Plane: iPhone 15 Pro — Beranda with Liquid Glass Loupe */}
          <motion.div
            style={{ y: leftCardY }}
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 top-14 w-[192px] -rotate-6 lg:w-[206px]"
          >
            <IPhone15ProFrame size="sm" dynamicIsland="idle">
              <img
                src="/media/screen-beranda.webp"
                alt="Tampilan Beranda Aurora Music dengan Liquid Glass Loupe"
                width={493}
                height={1065}
                loading="eager"
                decoding="async"
                className="block h-full w-full object-cover"
              />
            </IPhone15ProFrame>
          </motion.div>

          {/* Right Plane: iPhone 15 Pro — Full Player + 12 Audio FX */}
          <motion.div
            style={{ y: rightCardY }}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 bottom-8 w-[192px] rotate-6 lg:w-[206px]"
          >
            <IPhone15ProFrame size="sm" dynamicIsland="idle">
              <img
                src="/media/screen-player.webp"
                alt="Pemutar penuh Aurora Music dengan lirik sinkron dan 12 Audio FX"
                width={493}
                height={1065}
                loading="eager"
                decoding="async"
                className="block h-full w-full object-cover"
              />
            </IPhone15ProFrame>
          </motion.div>

          {/* Center Hero Focal iPhone 15 Pro: Live Photo 3D + Interactive Dynamic Island */}
          <motion.div
            style={{ y: centerY }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-[274px] lg:w-[286px]"
          >
            <IPhone15ProFrame
              size="md"
              dynamicIsland="now-playing"
              interactiveIsland
              showStatusBar
              showHomeIndicator
            >
              <div className="flex h-full w-full flex-col bg-[#050608]">
                {/* Top safe area for iPhone 15 Pro Status Bar & Dynamic Island */}
                <div className="h-[5.6%] shrink-0 bg-[#050608]" />

                {/* Uncropped 9:16 Live Photo 3D Render */}
                <div className="relative aspect-[9/16] w-full shrink-0 overflow-hidden bg-surface">
                  {shouldPlayVideo ? (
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
                  ) : (
                    <img
                      src="/media/live-photo-poster.webp"
                      alt="Preview Live Photo 3D Aurora Music dengan panel kaca melayang di belakang subjek foto"
                      width={720}
                      height={1280}
                      loading="eager"
                      fetchPriority="high"
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>

                {/* Clean footer caption below 9:16 canvas + play/pause motion control */}
                <div className="flex flex-1 flex-col justify-start gap-1 bg-[#06080d] px-3.5 pt-2 pb-5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-cyan">
                      <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>Live Photo 3D • v{AURORA_VERSION}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPaused((p) => !p)}
                      aria-label={paused ? 'Putar animasi Live Photo 3D' : 'Jeda animasi Live Photo 3D'}
                      className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-white/80 transition-colors hover:bg-white/20 hover:text-white"
                    >
                      {shouldPlayVideo ? (
                        <Pause className="h-2.5 w-2.5" aria-hidden="true" />
                      ) : (
                        <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  <p className="truncate text-[10.5px] leading-tight text-white/75">
                    Subjek AI 100% statis, panel lagu 3D melayang.
                  </p>
                </div>
              </div>
            </IPhone15ProFrame>
          </motion.div>
        </motion.div>

        <p className="mt-3 text-center text-[12px] text-white/48">
          Tangkapan layar &amp; render asli Aurora Music v{AURORA_VERSION} • Klik Dynamic Island untuk Live Activity
        </p>
      </div>
    </MotionConfig>
  );
};

export default HeroDesktopStage;
