import React, { useState } from 'react';
import { Play, Square } from 'lucide-react';
import { AURORA_VERSION } from '../data/auroraData';
import { IPhone15ProFrame } from './IPhone15ProFrame';

type MobilePreviewId = 'live3d' | 'beranda' | 'player';

const PREVIEW_TABS: { id: MobilePreviewId; label: string }[] = [
  { id: 'live3d', label: 'Live 3D' },
  { id: 'beranda', label: 'Beranda' },
  { id: 'player', label: 'Pemutar' },
];

/**
 * Ultra-lightweight mobile Hero preview:
 * - Authentic iPhone 15 Pro Titanium frame + Dynamic Island
 * - Zero framer-motion, zero scroll parallax, zero giant blur orbs, zero auto-decoding video
 * - Static WebP poster by default for instant LCP; user can tap to play the 3D MP4 on demand
 */
export const HeroMobileStage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<MobilePreviewId>('live3d');
  const [videoPlaying, setVideoPlaying] = useState(false);

  const handleTabChange = (id: MobilePreviewId) => {
    setActiveTab(id);
    if (id !== 'live3d') {
      setVideoPlaying(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[292px]">
      {/* Minimal underline tab bar */}
      <div
        role="tablist"
        aria-label="Pilih tampilan layar iPhone 15 Pro Aurora Music"
        className="mb-5 grid grid-cols-3 border-b border-white/10"
      >
        {PREVIEW_TABS.map((tab) => {
          const selected = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => handleTabChange(tab.id)}
              className={`min-h-[40px] border-b-2 pb-2 text-[13px] font-medium transition-colors ${
                selected
                  ? 'border-white text-white'
                  : 'border-transparent text-white/50 active:text-white/80'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Single crisp iPhone 15 Pro Frame (lite mode = flat fast GPU compositing) */}
      <div className="mx-auto w-[252px] sm:w-[272px]">
        <IPhone15ProFrame
          size="md"
          lite
          dynamicIsland={activeTab === 'live3d' || activeTab === 'player' ? 'now-playing' : 'idle'}
          interactiveIsland={activeTab === 'live3d' || activeTab === 'player'}
          showStatusBar={activeTab === 'live3d'}
          showHomeIndicator={activeTab === 'live3d'}
        >
          {activeTab === 'live3d' ? (
            <div className="relative h-full w-full overflow-hidden bg-[#050608]">
              {videoPlaying ? (
                <video
                  src="/media/live-photo-3d.mp4"
                  poster="/media/live-photo-poster.webp"
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label="Preview Live Photo 3D Aurora Music dengan panel kaca melayang di belakang subjek foto"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <img
                  src="/media/live-photo-poster.webp"
                  alt="Preview Live Photo 3D Aurora Music dengan panel kaca melayang di belakang subjek foto"
                  width={720}
                  height={1280}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[14%] bg-gradient-to-b from-black/60 via-black/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end gap-1 bg-gradient-to-t from-black/85 via-black/50 to-transparent px-3 pt-8 pb-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10.5px] font-semibold text-white/90">
                    Live Photo 3D <span className="font-mono text-white/45">v{AURORA_VERSION}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setVideoPlaying((v) => !v)}
                    aria-label={videoPlaying ? 'Hentikan preview video 3D' : 'Putar preview video 3D'}
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white active:bg-white/20"
                  >
                    {videoPlaying ? (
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
                </div>
                <p className="truncate text-[10px] leading-tight text-white/60">
                  Bayangan subjek nyata &amp; gerak hidup 3D.
                </p>
              </div>
            </div>
          ) : activeTab === 'beranda' ? (
            <img
              src="/media/screen-beranda.webp"
              alt="Tampilan Beranda Aurora Music dengan Liquid Glass Loupe"
              width={493}
              height={1065}
              loading="lazy"
              decoding="async"
              className="block h-full w-full object-cover"
            />
          ) : (
            <img
              src="/media/screen-player.webp"
              alt="Pemutar penuh Aurora Music dengan lirik sinkron dan 12 Audio FX"
              width={493}
              height={1065}
              loading="lazy"
              decoding="async"
              className="block h-full w-full object-cover"
            />
          )}
        </IPhone15ProFrame>
      </div>

      <p className="mt-3.5 text-center text-[12px] text-white/45">
        Tangkapan layar asli Aurora Music v{AURORA_VERSION}
      </p>
    </div>
  );
};
