import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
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

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Navigasi utama Aurora Music"
        className="mx-auto flex max-w-6xl items-center justify-between rounded-full px-3.5 py-2.5 aurora-dock"
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 rounded-full pr-2 text-white transition-opacity hover:opacity-90"
        >
          <img
            src="/media/aurora-icon.png"
            alt="Ikon Aurora Music"
            width={30}
            height={30}
            className="h-7 w-7 rounded-lg object-contain"
          />
          <span className="font-display text-[17px] font-bold tracking-tight">Aurora</span>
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
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[13px] font-bold text-black transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Unduh</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="mx-auto mt-2.5 max-w-6xl rounded-3xl p-3 aurora-glass-strong md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl px-4 py-3 text-[15px] font-medium text-white/85 transition-colors hover:bg-white/[0.07] hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
