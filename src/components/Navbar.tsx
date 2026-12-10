import React, { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { AURORA_VERSION } from '../data/auroraData';

const NAV_LINKS = [
  { href: '#keunggulan', label: 'Fitur' },
  { href: '#unduh', label: 'Unduh' },
  { href: '#ios-sideloadly', label: 'iOS' },
  { href: '#rilis-150', label: 'Pembaruan' },
  { href: '#transparansi', label: 'Kode & Cerita' },
  { href: '#masukan', label: 'Saran' },
];

interface NavbarProps {
  latestVersion?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ latestVersion = AURORA_VERSION }) => {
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
      className="fixed inset-x-0 top-0 z-50 aurora-nav"
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <nav
        aria-label="Navigasi utama Aurora Music"
        className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6"
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 text-white transition-opacity hover:opacity-85"
        >
          <img
            src="/media/aurora-icon.png"
            alt="Ikon Aurora Music"
            width={28}
            height={28}
            className="h-7 w-7 rounded-lg object-contain"
          />
          <span className="font-display text-[17px] font-bold tracking-tight" translate="no">
            Aurora
          </span>
          <span className="hidden font-mono text-[11.5px] text-white/45 sm:inline">
            v{latestVersion}
          </span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13.5px] font-medium text-white/65 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#unduh"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-[13px] font-semibold text-[#060709] transition-colors hover:bg-white/90"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Unduh</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white/85 transition-colors hover:text-white md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#08090c] px-4 py-3 md:hidden">
          <div className="flex flex-col divide-y divide-white/[0.06]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center py-2.5 text-[15px] font-medium text-white/85 transition-colors active:text-white"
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
