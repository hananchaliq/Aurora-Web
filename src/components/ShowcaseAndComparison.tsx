import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Minus } from 'lucide-react';
import { COMPARISON_ROWS, SHOWCASE_SLIDES } from '../data/auroraData';

export const ShowcaseAndComparison: React.FC = () => {
  const [activeId, setActiveId] = useState(SHOWCASE_SLIDES[0].id);
  const activeSlide = SHOWCASE_SLIDES.find((s) => s.id === activeId) ?? SHOWCASE_SLIDES[0];

  return (
    <section id="keunggulan" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Part 1: Interactive Feature Showcase (Real Media + Controlled State Transition) */}
        <div className="max-w-2xl">
          <h2 className="font-display text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px]">
            Dibangun untuk pengalaman dengar yang hidup—bukan sekadar tombol putar
          </h2>
          <p className="mt-3.5 text-[16px] leading-relaxed text-white/68">
            Pilih setiap modul di bawah untuk melihat hasil render dan tampilan asli Aurora v1.3.0.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Interactive selector list */}
          <div className="space-y-2.5 lg:col-span-7" role="tablist" aria-label="Fitur unggulan Aurora Music">
            {SHOWCASE_SLIDES.map((slide, idx) => {
              const selected = slide.id === activeId;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(slide.id)}
                  className={`group w-full rounded-[24px] p-5 text-left transition-all duration-200 ${
                    selected
                      ? 'aurora-glass-strong border-white/22'
                      : 'border border-white/[0.06] bg-white/[0.02] hover:border-white/14 hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-[11.5px] font-medium text-cyan/90">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-1 font-display text-[19px] font-bold text-white sm:text-[21px]">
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

                  <AnimatePresence initial={false}>
                    {selected && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3.5 border-t border-white/10 pt-3.5 text-[14.5px] leading-relaxed text-white/78">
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
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

          {/* Sticky live media stage */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="mx-auto max-w-[320px] rounded-[34px] p-2 aurora-glass-strong">
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[26px] bg-black">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide.id}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                    className="h-full w-full"
                  >
                    {activeSlide.mediaType === 'video' ? (
                      <video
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
                        src={activeSlide.mediaSrc}
                        alt={activeSlide.title}
                        width={640}
                        height={1380}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: Honest Scannable Comparison Table */}
        <div className="mt-24">
          <div className="max-w-2xl">
            <h2 className="font-display text-[28px] font-bold tracking-[-0.02em] text-white sm:text-[36px]">
              Kenapa Aurora layak jadi pilihan utama Anda?
            </h2>
            <p className="mt-2.5 text-[15.5px] leading-relaxed text-white/65">
              Perbandingan objektif antara Aurora v1.3.0, layanan streaming versi gratis beriklan, dan aplikasi mod pihak ketiga yang kodenya tertutup.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-[24px] aurora-glass">
            <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-white/10 text-[13px] font-semibold text-white/60">
                  <th className="px-5 py-4">Aspek</th>
                  <th className="bg-white/[0.04] px-5 py-4 text-white">Aurora Music v1.3.0</th>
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
