import React from 'react';
import { ExternalLink } from 'lucide-react';
import {
  AURORA_VERSION,
  AURORA_WINDOWS_VERSION,
  GITHUB_PROFILE_URL,
  OTHER_PROJECTS,
  REFERENCE_CREDITS,
  RELEASE_HIGHLIGHTS_V150,
  TRANSPARENT_REPOS,
} from '../data/auroraData';

export const TransparencyAndStory: React.FC = () => {
  return (
    <section id="transparansi" className="cv-auto border-t border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Editorial v1.5.0 Release Summary (open 2x2 hairline grid, zero nested boxes) */}
        <span id="rilis-140" className="sr-only" aria-hidden="true" />
        <div id="rilis-150" className="mb-14 border-b border-white/10 pb-12 sm:mb-16 sm:pb-14">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-[24px] font-bold tracking-[-0.025em] text-white sm:text-[30px]">
              Pembaruan Aplikasi Terbaru
            </h2>
            <span className="font-mono text-[12px] text-white/55">
              Android v{AURORA_VERSION} • Windows v{AURORA_WINDOWS_VERSION} • iOS v{AURORA_VERSION}
            </span>
          </div>
          <div className="mt-6 grid gap-x-8 gap-y-8 border-t border-white/[0.08] pt-6 md:grid-cols-3">
            {RELEASE_HIGHLIGHTS_V150.map((item) => (
              <article key={item.platform} className="min-w-0">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-mono text-[13px] font-semibold text-white">
                    {item.platform}
                  </h3>
                  <span className="rounded-full border border-white/15 bg-white/[0.05] px-2 py-0.5 font-mono text-[11px] text-white/80">
                    v{item.version}
                  </span>
                </div>
                <p className="mt-1.5 text-[14px] font-medium leading-relaxed text-white/85">
                  {item.summary}
                </p>
                <ul className="mt-3 space-y-2 text-[13.5px] leading-relaxed text-white/62">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/45"
                        aria-hidden="true"
                      />
                      <span className="min-w-0">{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        {/* Why Aurora Was Created + References (open 2-column layout, zero nested cards) */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-6">
            <h2
              className="font-display text-[28px] font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-[36px]"
              style={{ textWrap: 'balance' }}
            >
              Kenapa Aurora dibuat
            </h2>
            <div className="mt-5 space-y-4 text-[15px] leading-[1.7] text-white/68 sm:text-[15.5px]">
              <p>
                Aurora berangkat dari proyek belajar dan portofolio mandiri saya (
                <strong className="font-medium text-white">Hanan</strong>, pelajar pengembang
                perangkat lunak di Indonesia). Tujuannya sederhana: membuat pemutar musik gratis
                tanpa iklan dengan tampilan Liquid Glass yang rapi, efek audio DSP, dan fitur
                Poster 3D AI.
              </p>
              <p>
                Proses pengembangannya memadukan perencanaan arsitektur manual dengan{' '}
                <em>AI-assisted engineering</em>, audit kode terbuka, dan build otomatis lewat
                GitHub Actions untuk Android, Windows, serta iOS.
              </p>
            </div>

            {/* Other projects — clean hairline list instead of boxed sub-cards */}
            <div className="mt-10 border-t border-white/10 pt-6">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-[14px] font-semibold text-white">Proyek lain di GitHub</h3>
                <a
                  href={GITHUB_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[12.5px] text-white/55 transition-colors hover:text-white"
                >
                  <span>Semua repo</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
              <ul className="mt-3 divide-y divide-white/[0.07]">
                {OTHER_PROJECTS.map((proj) => (
                  <li key={proj.name}>
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-baseline justify-between gap-4 py-2.5 text-[13.5px] transition-colors"
                    >
                      <span className="font-mono font-medium text-white/90 group-hover:text-white">
                        {proj.name}
                      </span>
                      <span className="truncate text-[12.5px] text-white/50 group-hover:text-white/70">
                        {proj.desc}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Transparent References & Inspiration Credits (open editorial list) */}
          <div className="min-w-0 lg:col-span-6">
            <h3 className="font-display text-[20px] font-bold tracking-tight text-white">
              Referensi &amp; inspirasi terbuka
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-white/58">
              Beberapa proyek, desain, dan pustaka komunitas yang menjadi rujukan dalam
              membangun Aurora:
            </p>
            <ul className="mt-5 divide-y divide-white/[0.08] border-t border-white/[0.08]">
              {REFERENCE_CREDITS.map((ref) => (
                <li key={ref.name} className="py-4">
                  <div className="text-[14.5px] font-semibold text-white/92">{ref.name}</div>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-white/60">{ref.role}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 100% Transparent Source Code Repositories — Clean Hairline Grid */}
        <div className="mt-16 border-t border-white/10 pt-12 sm:mt-20">
          <div className="max-w-2xl">
            <h3 className="font-display text-[24px] font-bold tracking-[-0.025em] text-white sm:text-[30px]">
              Kode sumber terbuka di GitHub
            </h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-white/62 sm:text-[15px]">
              Seluruh source code Android, Windows, iOS, hingga situs ini dapat diperiksa langsung
              sebelum Anda mengunduh berkas instalasinya.
            </p>
          </div>

          <div className="mt-8 grid gap-x-8 divide-y divide-white/[0.08] border-y border-white/[0.08] sm:grid-cols-2 sm:divide-y-0">
            {TRANSPARENT_REPOS.map((repo, idx) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group block py-5 transition-colors ${
                  idx >= 2 ? 'sm:border-t sm:border-white/[0.08]' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[14.5px] font-semibold text-white group-hover:underline group-hover:underline-offset-4">
                    hananchaliq/{repo.name}
                  </span>
                  <ExternalLink
                    className="h-4 w-4 shrink-0 text-white/35 transition-colors group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1 font-mono text-[11.5px] text-white/45">{repo.stack}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-white/65">{repo.description}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
