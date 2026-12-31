import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Minus, Pause, Play, Square, Sparkles } from 'lucide-react';
import { AURORA_VERSION, COMPARISON_ROWS, SHOWCASE_SLIDES } from '../data/auroraData';
import { useIsMobile } from '../hooks/useIsMobile';
import { IPhone15ProFrame } from './IPhone15ProFrame';

const WebLiquidToggle: React.FC<{
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}> = ({ checked, onChange, label }) => {
  const [pressed, setPressed] = useState(false);
  return (
    <motion.button
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={checked}
      whileTap={{ scale: 0.96 }}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onClick={() => onChange(!checked)}
      className="relative flex h-[30px] w-[52px] shrink-0 cursor-pointer items-center rounded-full p-[3px] outline-none focus-visible:ring-2 focus-visible:ring-[#6bdcff]"
      style={{
        background: checked
          ? 'linear-gradient(135deg, #34d399 0%, #4cc9f0 100%)'
          : 'rgba(255, 255, 255, 0.14)',
        boxShadow: checked
          ? 'inset 0 1px 0 rgba(255,255,255,0.42), 0 4px 14px rgba(76,201,240,0.28)'
          : 'inset 0 1px 0 rgba(255,255,255,0.16), inset 0 2px 6px rgba(0,0,0,0.35)',
        transition: 'background 220ms ease, box-shadow 220ms ease',
      }}
    >
      <motion.span
        initial={false}
        animate={{
          x: checked ? 22 : 0,
          scaleX: pressed ? 1.34 : 1,
          scaleY: pressed ? 1.12 : 1,
        }}
        transition={{
          x: { type: 'spring', stiffness: 460, damping: 27, mass: 0.82 },
          scaleX: { type: 'spring', stiffness: 560, damping: 24, mass: 0.72 },
          scaleY: { type: 'spring', stiffness: 560, damping: 24, mass: 0.72 },
        }}
        style={{
          transformOrigin: checked ? 'right center' : 'left center',
          background: pressed
            ? 'linear-gradient(180deg, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.34) 100%)'
            : 'linear-gradient(180deg, #ffffff 0%, #eef2f7 100%)',
          boxShadow: pressed
            ? 'inset 0 1.5px 0 rgba(255,255,255,0.95), 0 4px 14px rgba(0,0,0,0.36)'
            : 'inset 0 1px 0 rgba(255,255,255,1), 0 2px 6px rgba(0,0,0,0.34)',
        }}
        className="relative block h-6 w-6 overflow-hidden rounded-full"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-1 top-[2px] h-[6px] rounded-full bg-white/75"
        />
      </motion.span>
    </motion.button>
  );
};

export const ShowcaseAndComparison: React.FC = () => {
  const isMobile = useIsMobile();
  const [activeId, setActiveId] = useState(SHOWCASE_SLIDES[0].id);
  const [mobileVideoPlaying, setMobileVideoPlaying] = useState(false);
  const [desktopVideoPaused, setDesktopVideoPaused] = useState(false);
  const [liquidDemoOn, setLiquidDemoOn] = useState(true);

  const activeSlide = SHOWCASE_SLIDES.find((s) => s.id === activeId) ?? SHOWCASE_SLIDES[0];
  const isPosterVideo = activeSlide.mediaType === 'video';
  const showNowPlayingIsland =
    activeSlide.id === 'live-poster' ||
    activeSlide.id === 'liquid-glass' ||
    activeSlide.id === 'listen-sync' ||
    activeSlide.id === 'audio-dsp';

  const handleSelectSlide = (id: string) => {
    setActiveId(id);
    setMobileVideoPlaying(false);
  };

  const renderPhoneMedia = (liteMode: boolean) => {
    if (isPosterVideo) {
      const shouldPlay = liteMode ? mobileVideoPlaying : !desktopVideoPaused;
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#050608]">
          {shouldPlay ? (
            <video
              key="showcase-video"
              src={activeSlide.mediaSrc}
              poster={activeSlide.posterSrc}
              autoPlay
              loop
              muted
              playsInline
              aria-label={activeSlide.title}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <img
              src={activeSlide.posterSrc ?? '/media/live-photo-poster.webp'}
              alt={activeSlide.title}
              width={720}
              height={1280}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[14%] bg-gradient-to-b from-black/60 via-black/20 to-transparent"
          />

          <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end gap-1 bg-gradient-to-t from-black/85 via-black/50 to-transparent px-3.5 pt-8 pb-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10.5px] font-semibold text-white/90">
                Live Photo 3D <span className="font-mono text-white/45">v{AURORA_VERSION}</span>
              </span>
              {liteMode ? (
                <button
                  type="button"
                  onClick={() => setMobileVideoPlaying((v) => !v)}
                  aria-label={mobileVideoPlaying ? 'Hentikan video 3D' : 'Putar video 3D'}
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white active:bg-white/20"
                >
                  {mobileVideoPlaying ? (
                    <>
                      <Square className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                      <span>Stop</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                      <span>Putar</span>
                    </>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setDesktopVideoPaused((p) => !p)}
                  aria-label={desktopVideoPaused ? 'Putar animasi video' : 'Jeda animasi video'}
                  className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-white/80 transition-colors hover:bg-white/20 hover:text-white"
                >
                  {desktopVideoPaused ? (
                    <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                  ) : (
                    <Pause className="h-2.5 w-2.5" aria-hidden="true" />
                  )}
                </button>
              )}
            </div>
            <p className="truncate text-[10px] leading-tight text-white/60">
              Bayangan subjek nyata &amp; gerak hidup 3D.
            </p>
          </div>
        </div>
      );
    }

    return (
      <img
        key={activeSlide.id}
        src={activeSlide.mediaSrc}
        alt={activeSlide.title}
        width={493}
        height={1065}
        loading="lazy"
        decoding="async"
        className="block h-full w-full object-cover"
      />
    );
  };

  return (
    <section id="keunggulan" className="cv-auto border-t border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Part 1: Feature Showcase + Interactive iOS 27 Liquid Toggle Demo */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              className="font-display text-[28px] font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-[40px]"
              style={{ textWrap: 'balance' }}
            >
              Fitur unggulan Aurora Music
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-white/62 sm:text-[16px]">
              Pilih fitur di bawah atau klik langsung demo{' '}
              <strong className="font-medium text-white/90">Liquid Toggle iOS 27</strong> di samping.
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md">
            <div className="flex items-center gap-2.5">
              <Sparkles
                className={`h-4 w-4 transition-colors ${liquidDemoOn ? 'text-[#6bdcff]' : 'text-white/45'}`}
                aria-hidden="true"
              />
              <div>
                <div className="text-[13px] font-semibold text-white">Liquid Glass iOS 27</div>
                <div className="font-mono text-[11px] text-white/50">
                  {liquidDemoOn ? 'Spatial 8D & Glass aktif' : 'Klik untuk coba efek cair'}
                </div>
              </div>
            </div>
            <WebLiquidToggle
              checked={liquidDemoOn}
              onChange={setLiquidDemoOn}
              label="Coba Liquid Toggle iOS 27"
            />
          </div>
        </div>

        {/* MOBILE LITE SHOWCASE (< 768px): Underline Tabs -> Uncropped iPhone 15 Pro -> Clean Unboxed Copy */}
        {isMobile ? (
          <div className="mt-7 space-y-6">
            <div
              role="tablist"
              aria-label="Fitur unggulan Aurora Music"
              className="grid grid-cols-4 border-b border-white/10"
            >
              {SHOWCASE_SLIDES.map((slide) => {
                const selected = slide.id === activeId;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleSelectSlide(slide.id)}
                    className={`min-h-[42px] min-w-0 truncate border-b-2 px-1 pb-2 text-[12px] font-medium transition-colors ${
                      selected
                        ? 'border-white text-white'
                        : 'border-transparent text-white/50 active:text-white/80'
                    }`}
                  >
                    {slide.shortLabel}
                  </button>
                );
              })}
            </div>

            <div className="mx-auto w-[252px]">
              <IPhone15ProFrame
                size="md"
                lite
                dynamicIsland={showNowPlayingIsland ? 'now-playing' : 'idle'}
                interactiveIsland={showNowPlayingIsland}
                showStatusBar={isPosterVideo}
                showHomeIndicator={isPosterVideo}
              >
                {renderPhoneMedia(true)}
              </IPhone15ProFrame>
            </div>

            <div className="border-t border-white/10 pt-4">
              <h3 className="font-display text-[19px] font-bold leading-snug text-white">
                {activeSlide.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-white/70">
                {activeSlide.description}
              </p>
              <p className="mt-3.5 font-mono text-[11.5px] leading-relaxed text-white/50">
                {activeSlide.specs.join(' / ')}
              </p>
            </div>
          </div>
        ) : (
          /* DESKTOP SHOWCASE (>= 768px): Architectural Hairline Index + Sticky iPhone 15 Pro */
          <div className="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div
              className="divide-y divide-white/[0.09] border-y border-white/[0.09] lg:col-span-7"
              role="tablist"
              aria-label="Fitur unggulan Aurora Music"
            >
              {SHOWCASE_SLIDES.map((slide) => {
                const selected = slide.id === activeId;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleSelectSlide(slide.id)}
                    className={`w-full border-l-2 py-6 pl-5 pr-3 text-left transition-colors ${
                      selected
                        ? 'border-white bg-white/[0.02]'
                        : 'border-transparent hover:bg-white/[0.015]'
                    }`}
                  >
                    <h3
                      className={`font-display text-[20px] font-bold tracking-tight transition-colors sm:text-[22px] ${
                        selected ? 'text-white' : 'text-white/72'
                      }`}
                    >
                      {slide.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-white/58">
                      {slide.subtitle}
                    </p>

                    {selected && (
                      <div className="mt-4 pt-1">
                        <p className="max-w-xl text-[14.5px] leading-[1.68] text-white/78">
                          {slide.description}
                        </p>
                        <p className="mt-4 font-mono text-[12px] text-white/50">
                          {slide.specs.join(' / ')}
                        </p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Sticky Authentic iPhone 15 Pro + Dynamic Island Stage */}
            <div className="lg:sticky lg:top-24 lg:col-span-5">
              <div className="mx-auto w-[296px] xl:w-[306px]">
                <IPhone15ProFrame
                  size="lg"
                  dynamicIsland={showNowPlayingIsland ? 'now-playing' : 'idle'}
                  interactiveIsland
                  showStatusBar={isPosterVideo}
                  showHomeIndicator={isPosterVideo}
                >
                  {renderPhoneMedia(false)}
                </IPhone15ProFrame>
              </div>
            </div>
          </div>
        )}

        {/* Part 2: Honest Comparison — Hairline List on Mobile, Open Editorial Table on Desktop */}
        <div className="mt-20 sm:mt-28">
          <div className="max-w-2xl">
            <h2
              className="font-display text-[26px] font-bold tracking-[-0.025em] text-white sm:text-[34px]"
              style={{ textWrap: 'balance' }}
            >
              Kenapa pilih Aurora Music?
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-white/62">
              Perbandingan singkat antara Aurora Music, layanan streaming gratis yang banyak iklan,
              dan aplikasi mod tidak resmi.
            </p>
          </div>

          {/* Mobile Hairline Comparison List (no card soup, zero horizontal scroll) */}
          <div className="mt-7 divide-y divide-white/[0.09] border-y border-white/[0.09] md:hidden">
            {COMPARISON_ROWS.map((row) => (
              <div key={row.feature} className="py-4">
                <div className="text-[14.5px] font-semibold text-white">{row.feature}</div>
                <div className="mt-2 flex items-start gap-2 text-[13.5px] font-medium text-white/92">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald" aria-hidden="true" />
                  <span>Aurora: {row.aurora}</span>
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-3 pl-6 text-[12px] leading-snug text-white/55">
                  <div>
                    <div className="text-[11px] text-white/40">Streaming gratis</div>
                    <div className="mt-0.5">{row.freeStream}</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-white/40">App mod</div>
                    <div className="mt-0.5">{row.modApps}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Open Architectural Table */}
          <div className="mt-9 hidden overflow-x-auto border-y border-white/[0.09] md:block">
            <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-white/[0.09] text-[12.5px] font-medium text-white/50">
                  <th className="py-3.5 pr-5">Aspek</th>
                  <th className="bg-white/[0.03] px-5 py-3.5 font-semibold text-white">
                    Aurora v{AURORA_VERSION}
                  </th>
                  <th className="px-5 py-3.5">Streaming gratis</th>
                  <th className="py-3.5 pl-5">App mod pihak ketiga</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.07]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="py-4 pr-5 font-medium text-white/88">{row.feature}</td>
                    <td className="bg-white/[0.03] px-5 py-4 font-medium text-white">
                      <span className="inline-flex items-center gap-2">
                        <Check className="h-4 w-4 shrink-0 text-emerald" aria-hidden="true" />
                        <span>{row.aurora}</span>
                      </span>
                    </td>
                    <td className="px-5 py-4 text-white/58">
                      <span className="inline-flex items-center gap-2">
                        <Minus className="h-3.5 w-3.5 shrink-0 text-white/25" aria-hidden="true" />
                        <span>{row.freeStream}</span>
                      </span>
                    </td>
                    <td className="py-4 pl-5 text-white/52">
                      <span className="inline-flex items-center gap-2">
                        <Minus className="h-3.5 w-3.5 shrink-0 text-white/25" aria-hidden="true" />
                        <span>{row.modApps}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
