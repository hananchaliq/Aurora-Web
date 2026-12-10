import React, { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { AURORA_VERSION } from '../data/auroraData';

const NAV_LINKS = [
  { href: '#keunggulan', label: 'Keunggulan' },
  { href: '#unduh', label: 'Unduh' },
  { href: '#ios-sideloadly', label: 'iOS Sideloadly' },
  { href: '#transparansi', label: 'Transparansi' },
  { href: '#masukan', label: 'Saran & Jajanin' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
      style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top))' }}
    >
      <nav
        aria-label="Navigasi utama Aurora Music"
        className="mx-auto flex max-w-6xl items-center justify-between rounded-full px-3 py-2 aurora-dock sm:px-3.5 sm:py-2.5"
      >
        <a
          href="#top"
          className="flex min-h-[38px] items-center gap-2 rounded-full pr-2 text-white transition-opacity hover:opacity-90 sm:gap-2.5"
        >
          <img
            src="/media/aurora-icon.png"
            alt="Ikon Aurora Music"
            width={30}
            height={30}
            className="h-7 w-7 rounded-lg object-contain"
          />
          <span className="font-display text-[16px] font-bold tracking-tight sm:text-[17px]" translate="no">
            Aurora
          </span>
          <span className="hidden rounded-full bg-white/10 px-2 py-0.5 font-mono text-[11px] font-medium text-cyan sm:inline-block">
            v{AURORA_VERSION}
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-[13.5px] font-medium text-white/75 transition-colors hover:bg-white/[0.07] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#unduh"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-bold text-black transition-transform hover:scale-[1.02] active:scale-[0.98] sm:px-4 sm:py-2"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Unduh</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-white md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/12 bg-[#0e121b] p-2.5 shadow-xl md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-[15px] font-medium text-white/88 transition-colors active:bg-white/10 hover:bg-white/[0.07] hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
