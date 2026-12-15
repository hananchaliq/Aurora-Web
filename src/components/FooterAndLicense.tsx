import React, { useEffect, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import {
  AURORA_DOMAIN,
  AURORA_VERSION,
  GITHUB_PROFILE_URL,
  TIKTOK_HANDLE,
  TIKTOK_URL,
} from '../data/auroraData';

const FULL_LICENSE_TEXT = `Aurora Music Source-Visible Non-Commercial & Anti-Piracy License (v1.0)
Copyright (c) 2026 Hanan (@hananchaliq) — Aurora Music (https://${AURORA_DOMAIN})

1. HAK TRANSPARANSI & AUDIT (DIIZINKAN)
   Siapa pun boleh membaca, meninjau, dan mengaudit kode sumber Aurora Music dan
   Aurora Web untuk tujuan belajar serta memastikan keamanan & privasi aplikasi.

2. PENGGUNAAN PRIBADI (DIIZINKAN)
   Pengguna boleh mengunduh dan memasang file instalasi resmi (APK, IPA, EXE)
   dari https://${AURORA_DOMAIN} atau https://github.com/hananchaliq untuk
   penggunaan pribadi non-komersial.

3. LARANGAN PEMBAJAKAN (DILARANG KERAS TANPA IZIN TERTULIS)
   Tanpa izin tertulis dari Hanan (@hananchaliq), dilarang keras:
   • Mengunggah ulang (re-upload/mirror) APK, IPA, atau EXE resmi maupun modifikasi
     ke situs pihak ketiga, toko tidak resmi, grup Telegram, atau tautan bio lain.
   • Mengganti merek (rebrand), mengkloning, atau mengklaim Aurora, aset UI,
     engine Poster 3D, maupun website ini sebagai karya sendiri.
   • Menghapus/mengubah watermark Aurora, kredit pembuat, atau berkas LICENSE.
   • Memperjualbelikan, menyisipkan iklan/malware, atau memonetisasi proyek ini.

4. DISCLAIMER RILIS AWAL & SIDELOADLY
   Perangkat lunak disediakan apa adanya ("AS IS") pada tahap rilis awal.
   Pemasangan iOS via Sideloadly dilakukan secara sukarela menggunakan Apple ID
   pribadi pengguna.`;

export const FooterAndLicense: React.FC<{ latestVersion?: string }> = ({
  latestVersion = AURORA_VERSION,
}) => {
  const [licenseOpen, setLicenseOpen] = useState(false);

  useEffect(() => {
    if (!licenseOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLicenseOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [licenseOpen]);

  return (
    <footer className="cv-auto border-t border-white/[0.08] bg-[#050608] py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-start">
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <img
                src="/media/aurora-watermark.png"
                alt="Logo Aurora Music"
                width={52}
                height={37}
                loading="lazy"
                decoding="async"
                className="h-7 w-auto object-contain"
              />
              <div>
                <div className="font-display text-[16px] font-bold text-white" translate="no">
                  Aurora Music{' '}
                  <span className="font-mono text-[12px] font-normal text-white/45">
                    v{latestVersion}
                  </span>
                </div>
                <div className="text-[12.5px] text-white/45">{AURORA_DOMAIN}</div>
              </div>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-white/55">
              Dilindungi{' '}
              <button
                type="button"
                onClick={() => setLicenseOpen(true)}
                className="font-medium text-white/85 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
              >
                Aurora Source-Visible Non-Commercial &amp; Anti-Piracy License v1.0
              </button>
              . Kode terbuka untuk diaudit; dilarang re-upload atau rebrand tanpa izin tertulis.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px]">
            <button
              type="button"
              onClick={() => setLicenseOpen(true)}
              className="min-h-[38px] font-medium text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Baca lisensi
            </button>
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1 text-white/65 transition-colors hover:text-white"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1 text-white/65 transition-colors hover:text-white"
            >
              <span>TikTok {TIKTOK_HANDLE}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/[0.07] pt-6 text-[12px] text-white/40 sm:flex-row">
          <span>© 2026 Hanan (@hananchaliq).</span>
          <span>Android, Windows, dan iOS (Sideloadly).</span>
        </div>
      </div>

      {/* Lightweight Accessible License Modal */}
      {licenseOpen && (
        <div
          onClick={() => setLicenseOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 md:bg-black/75 md:backdrop-blur-sm"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="license-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-2xl p-5 aurora-modal sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="license-modal-title"
                  className="font-display text-[20px] font-bold text-white sm:text-[22px]"
                >
                  Lisensi Resmi &amp; Anti-Pembajakan
                </h3>
                <p className="mt-1 text-[13px] text-white/55">
                  Berlaku untuk Aurora-Android, Aurora-Windows, Aurora-iOS, dan Aurora-Web
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLicenseOpen(false)}
                aria-label="Tutup dialog lisensi"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/12 text-white/80 transition-colors hover:border-white/30 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-white/10 bg-black/60 p-4 font-mono text-[12px] leading-relaxed text-white/80 sm:mt-5 sm:text-[12.5px]">
              {FULL_LICENSE_TEXT}
            </pre>
          </div>
        </div>
      )}
    </footer>
  );
};
