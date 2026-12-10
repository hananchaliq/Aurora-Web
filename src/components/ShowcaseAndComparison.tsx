import React, { useState } from 'react';
import { Check, Minus, Pause, Play, Sparkles, Square } from 'lucide-react';
import { AURORA_VERSION, COMPARISON_ROWS, SHOWCASE_SLIDES } from '../data/auroraData';
import { useIsMobile } from '../hooks/useIsMobile';
import { IPhone15ProFrame } from './IPhone15ProFrame';

const MOBILE_SHORT_LABELS: Record<string, string> = {
  'live-poster': 'Poster 3D',
  'liquid-glass': 'Liquid Glass',
  'audio-dsp': 'Audio FX',
  'studio-control': 'Studio',
};

export const ShowcaseAndComparison: React.FC = () => {
  const isMobile = useIsMobile();
  const [activeId, setActiveId] = useState(SHOWCASE_SLIDES[0].id);
  const [mobileVideoPlaying, setMobileVideoPlaying] = useState(false);
  const [desktopVideoPaused, setDesktopVideoPaused] = useState(false);

  const activeSlide = SHOWCASE_SLIDES.find((s) => s.id === activeId) ?? SHOWCASE_SLIDES[0];
  const isPosterVideo = activeSlide.mediaType === 'video';
  const showNowPlayingIsland =
    activeSlide.id === 'live-poster' ||
    activeSlide.id === 'liquid-glass' ||
    activeSlide.id === 'audio-dsp';

  const handleSelectSlide = (id: string) => {
    setActiveId(id);
    setMobileVideoPlaying(false);
  };

  const renderPhoneMedia = (liteMode: boolean) => {
    if (isPosterVideo) {
      const shouldPlay = liteMode ? mobileVideoPlaying : !desktopVideoPaused;
      return (
        <div className="flex h-full w-full flex-col bg-[#050608]">
          {/* Safe area for authentic iOS Status Bar + Dynamic Island */}
          <div className="h-[5.6%] shrink-0 bg-[#050608]" />

          {/* Full uncropped 9:16 Live Photo 3D canvas */}
          <div className="relative aspect-[9/16] w-full shrink-0 overflow-hidden bg-[#0c0e13]">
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
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={activeSlide.posterSrc ?? '/media/live-photo-poster.webp'}
                alt={activeSlide.title}
                width={720}
                height={1280}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            )}
          </div>

          {/* Clean bottom bar below 9:16 video so floating cards & home indicator are never crowded */}
          <div className="flex flex-1 flex-col justify-start gap-1 bg-[#06080d] px-3.5 pt-2 pb-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-cyan">
                <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Live Photo 3D • v{AURORA_VERSION}</span>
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
            <p className="truncate text-[10px] leading-tight text-white/72">
              Subjek AI 100% statis, panel lagu 3D melayang.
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
    <section id="keunggulan" className="cv-auto relative py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Part 1: Feature Showcase */}
        <div className="max-w-2xl">
          <h2
            className="font-display text-[26px] font-bold leading-[1.14] tracking-[-0.025em] text-white sm:text-[40px]"
            style={{ textWrap: 'balance' }}
          >
            Dibangun untuk pengalaman dengar yang hidup—bukan sekadar tombol putar
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-white/68 sm:text-[16px]">
            Pilih setiap modul di bawah untuk melihat hasil render dan tampilan asli Aurora v{AURORA_VERSION}.
          </p>
        </div>

        {/* MOBILE LITE SHOWCASE (< 768px): Compact Tabs -> Instant iPhone 15 Pro Preview -> Concise Details */}
        {isMobile ? (
          <div className="mt-6 space-y-5">
            <div
              role="tablist"
              aria-label="Fitur unggulan Aurora Music"
              className="grid grid-cols-2 gap-2"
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
                    className={`min-h-[42px] rounded-xl border px-3 py-2 text-[13px] font-semibold transition-colors ${
                      selected
                        ? 'border-white bg-white text-black'
                        : 'border-white/10 bg-[#0d1017] text-white/80 active:bg-white/10'
                    }`}
                  >
                    {MOBILE_SHORT_LABELS[slide.id] ?? slide.title}
                  </button>
                );
              })}
            </div>

            {/* Single uncropped iPhone 15 Pro preview immediately visible after tapping tab */}
            <div className="mx-auto w-[252px]">
              <IPhone15ProFrame
                size="md"
                lite
                dynamicIsland={showNowPlayingIsland ? 'now-playing' : 'idle'}
                showStatusBar={isPosterVideo}
                showHomeIndicator={isPosterVideo}
              >
                {renderPhoneMedia(true)}
              </IPhone15ProFrame>
            </div>

            {/* Lightweight flat details card */}
            <div className="rounded-2xl border border-white/10 bg-[#0e121b] p-4">
              <h3 className="font-display text-[18px] font-bold leading-snug text-white">
                {activeSlide.title}
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-white/75">
                {activeSlide.description}
              </p>
              <ul className="mt-3.5 flex flex-wrap gap-1.5">
                {activeSlide.specs.map((spec) => (
                  <li
                    key={spec}
                    className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11.5px] font-medium text-white/85"
                  >
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          /* DESKTOP SHOWCASE (>= 768px): Selector list + Sticky Interactive iPhone 15 Pro */
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-2.5 lg:col-span-7" role="tablist" aria-label="Fitur unggulan Aurora Music">
              {SHOWCASE_SLIDES.map((slide) => {
                const selected = slide.id === activeId;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleSelectSlide(slide.id)}
                    className={`group w-full rounded-[24px] p-5 text-left transition-colors duration-200 ${
                      selected
                        ? 'aurora-glass-strong border-white/22'
                        : 'border border-white/[0.06] bg-white/[0.02] hover:border-white/14 hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-[19px] font-bold text-white sm:text-[21px]">
                          {slide.title}
                        </h3>
                        <p className="mt-1 text-[14px] leading-relaxed text-white/65">
                          {slide.subtitle}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full transition-colors ${
                          selected ? 'bg-mint shadow-[0_0_12px_#47ebad]' : 'bg-white/15 group-hover:bg-white/35'
                        }`}
                      />
                    </div>

                    {selected && (
                      <div className="mt-3.5 border-t border-white/10 pt-3.5">
                        <p className="text-[14.5px] leading-relaxed text-white/78">
                          {slide.description}
                        </p>
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {slide.specs.map((spec) => (
                            <li
                              key={spec}
                              className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 text-[12px] font-medium text-white/85"
                            >
                              {spec}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Sticky Authentic iPhone 15 Pro + Dynamic Island Stage (exact 493:1065 uncropped) */}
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

        {/* Part 2: Honest Scannable Comparison — Stacked Simple Cards on Mobile, Table on Desktop */}
        <div className="mt-16 sm:mt-24">
          <div className="max-w-2xl">
            <h2
              className="font-display text-[24px] font-bold tracking-[-0.02em] text-white sm:text-[36px]"
              style={{ textWrap: 'balance' }}
            >
              Kenapa Aurora layak jadi pilihan utama Anda?
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-white/65 sm:text-[15.5px]">
              Perbandingan objektif antara Aurora v{AURORA_VERSION}, layanan streaming versi gratis beriklan, dan aplikasi mod pihak ketiga yang kodenya tertutup.
            </p>
          </div>

          {/* Mobile Stacked Cards (no horizontal scroll, ultra-fast flat DOM) */}
          <div className="mt-6 space-y-2.5 md:hidden">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.feature}
                className="rounded-2xl border border-white/10 bg-[#0d1017] p-4"
              >
                <div className="text-[14px] font-semibold text-white">{row.feature}</div>
                <div className="mt-2 flex items-start gap-2 rounded-xl bg-emerald/[0.08] px-3 py-2 text-[13px] font-semibold text-mint">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald" aria-hidden="true" />
                  <span>Aurora: {row.aurora}</span>
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2 text-[12px] leading-snug text-white/60">
                  <div>
                    <div className="text-[11px] font-medium text-white/45">Streaming Gratis</div>
                    <div className="mt-0.5">{row.freeStream}</div>
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-white/45">App Mod</div>
                    <div className="mt-0.5">{row.modApps}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Scannable Table */}
          <div className="mt-8 hidden overflow-x-auto rounded-[24px] aurora-glass md:block">
            <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-white/10 text-[13px] font-semibold text-white/60">
                  <th className="px-5 py-4">Aspek</th>
                  <th className="bg-white/[0.04] px-5 py-4 text-white">Aurora Music v{AURORA_VERSION}</th>
                  <th className="px-5 py-4">Streaming Gratis Umum</th>
                  <th className="px-5 py-4">App Mod Tidak Jelas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.07]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="transition-colors hover:bg-white/[0.02]">
                    <td className="px-5 py-4 font-medium text-white/90">{row.feature}</td>
                    <td className="bg-white/[0.04] px-5 py-4 font-semibold text-mint">
                      <span className="inline-flex items-center gap-2">
                        <Check className="h-4 w-4 shrink-0 text-emerald" aria-hidden="true" />
                        <span>{row.aurora}</span>
                      </span>
                    </td>
                    <td className="px-5 py-4 text-white/60">
                      <span className="inline-flex items-center gap-2">
                        <Minus className="h-3.5 w-3.5 shrink-0 text-white/30" aria-hidden="true" />
                        <span>{row.freeStream}</span>
                      </span>
                    </td>
                    <td className="px-5 py-4 text-white/55">
                      <span className="inline-flex items-center gap-2">
                        <Minus className="h-3.5 w-3.5 shrink-0 text-white/30" aria-hidden="true" />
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
