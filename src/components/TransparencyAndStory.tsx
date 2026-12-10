import React from 'react';
import { BookOpen, Code2, ExternalLink, Info, Sparkles } from 'lucide-react';
import {
  AURORA_VERSION,
  GITHUB_PROFILE_URL,
  OTHER_PROJECTS,
  REFERENCE_CREDITS,
  TRANSPARENT_REPOS,
} from '../data/auroraData';

export const TransparencyAndStory: React.FC = () => {
  return (
    <section id="transparansi" className="cv-auto relative py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Honest Early Release Banner */}
        <div className="mb-10 flex items-start gap-3.5 rounded-[22px] border border-cyan/25 bg-cyan/[0.06] p-4 sm:mb-14 sm:gap-4 sm:rounded-[26px] sm:p-6">
          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-cyan/15 text-cyan">
            <Info className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-[19px] font-bold text-white sm:text-[21px]">
              Catatan jujur: Aurora v{AURORA_VERSION} masih dalam tahap awal perilisan
            </h2>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-white/78">
              Kami ingin jujur sejak awal—sebagai rilis tahap awal yang dikembangkan mandiri, sangat mungkin
              masih ada kekurangan kecil, bug spesifik di tipe HP/PC tertentu, atau respons jaringan yang
              belum sesempurna aplikasi perusahaan besar. Justru karena itu kami sangat membuka ruang kritik,
              laporan bug, dan saran dari Anda agar setiap pembaruan berikutnya makin matang dan stabil.
            </p>
          </div>
        </div>

        {/* Why Aurora Was Created + References */}
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2
              className="font-display text-[26px] font-bold leading-[1.15] tracking-[-0.025em] text-white sm:text-[38px]"
              style={{ textWrap: 'balance' }}
            >
              Kenapa Aurora dibuat—dan dari mana referensinya
            </h2>
            <div className="mt-5 space-y-4 text-[15.5px] leading-relaxed text-white/74">
              <p>
                Aurora lahir dari proyek belajar dan eksperimen saya (<strong className="text-white">Hanan</strong>,
                pelajar pengembang perangkat lunak di Indonesia) sekaligus menambah portofolio proyek nyata
                lintas platform. Tujuannya sederhana: membuktikan bahwa pemutar musik gratis dan bebas iklan
                tetap bisa punya desain <strong className="text-white">Liquid Glass</strong> yang memanjakan
                mata, audio FX seru, dan fitur kreatif seperti <strong className="text-white">Poster 3D AI</strong>.
              </p>
              <p>
                Seluruh pengembangan menggabungkan perencanaan arsitektur manual dengan{' '}
                <em>AI-assisted engineering</em>, audit kode terbuka, dan pengujian CI otomatis di GitHub
                Actions untuk Android, Windows, maupun iOS.
              </p>
            </div>

            {/* Other projects by Hanan */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-[14.5px] font-bold text-white">
                  <Sparkles className="h-4 w-4 text-violet" aria-hidden="true" />
                  <span>Proyek eksplorasi lain dari Hanan</span>
                </h3>
                <a
                  href={GITHUB_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[12.5px] font-medium text-cyan hover:underline"
                >
                  <span>Semua repo</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
              <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                {OTHER_PROJECTS.map((proj) => (
                  <a
                    key={proj.name}
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-white/[0.08] bg-black/30 p-3 transition-colors hover:border-white/20 hover:bg-white/[0.05]"
                  >
                    <div className="font-mono text-[13px] font-semibold text-white">{proj.name}</div>
                    <p className="mt-0.5 text-[12.5px] text-white/60">{proj.desc}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Transparent References & Inspiration Credits */}
          <div className="lg:col-span-6">
            <div className="rounded-[22px] p-5 aurora-glass sm:rounded-[26px] sm:p-6">
              <h3 className="flex items-center gap-2 font-display text-[20px] font-bold text-white">
                <BookOpen className="h-5 w-5 text-cyan" aria-hidden="true" />
                <span>Referensi &amp; Inspirasi Terbuka</span>
              </h3>
              <p className="mt-1.5 text-[14px] text-white/65">
                Kami menghormati setiap karya dan teknologi terbuka yang menginspirasi pembangunan Aurora:
              </p>
              <ul className="mt-5 divide-y divide-white/[0.08]">
                {REFERENCE_CREDITS.map((ref) => (
                  <li key={ref.name} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="text-[14.5px] font-semibold text-white">{ref.name}</div>
                    <p className="mt-0.5 text-[13.5px] leading-relaxed text-white/65">{ref.role}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 100% Transparent Source Code Repositories */}
        <div className="mt-16">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h3 className="flex items-center gap-2.5 font-display text-[26px] font-bold text-white sm:text-[32px]">
                <Code2 className="h-6 w-6 text-mint" aria-hidden="true" />
                <span>Kode 100% Transparan di GitHub</span>
              </h3>
              <p className="mt-1.5 max-w-2xl text-[15px] text-white/66">
                Curiga ada kode mencurigakan? Anda bisa memeriksa langsung seluruh source code Android,
                Windows, iOS, hingga website ini sebelum mengunduh.
              </p>
            </div>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {TRANSPARENT_REPOS.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-[20px] border border-white/10 bg-surface p-4 transition-colors hover:border-white/25 hover:bg-elevated sm:rounded-[22px] sm:bg-surface/80 sm:p-5 sm:hover:bg-elevated/80"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[15px] font-bold text-white group-hover:text-cyan">
                      hananchaliq/{repo.name}
                    </span>
                    <ExternalLink
                      className="h-4 w-4 text-white/40 transition-colors group-hover:text-white"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1.5 font-mono text-[12px] text-mint/90">{repo.stack}</p>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-white/70">{repo.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
