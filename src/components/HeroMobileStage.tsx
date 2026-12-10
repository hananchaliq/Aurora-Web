import React, { useState } from 'react';
import { Play, Sparkles, Square } from 'lucide-react';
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
    <div className="mx-auto w-full max-w-[300px]">
      {/* Simple lightweight screen switcher */}
      <div
        role="tablist"
        aria-label="Pilih tampilan layar iPhone 15 Pro Aurora Music"
        className="mb-4 grid grid-cols-3 gap-1 rounded-full border border-white/10 bg-[#0d1017] p-1"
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
              className={`min-h-[36px] rounded-full px-2 py-1.5 text-[12px] font-semibold transition-colors ${
                selected
                  ? 'bg-white text-black'
                  : 'text-white/70 active:bg-white/10 hover:text-white'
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
          showStatusBar={activeTab === 'live3d'}
          showHomeIndicator={activeTab === 'live3d'}
        >
          {activeTab === 'live3d' ? (
            <div className="flex h-full w-full flex-col bg-[#050608]">
              {/* Top safe area for iOS status bar + Dynamic Island */}
              <div className="h-[5.6%] shrink-0 bg-[#050608]" />

              {/* Full uncropped 9:16 Live Photo 3D canvas */}
              <div className="relative aspect-[9/16] w-full shrink-0 overflow-hidden bg-[#0c0e13]">
                {videoPlaying ? (
                  <video
                    src="/media/live-photo-3d.mp4"
                    poster="/media/live-photo-poster.webp"
                    autoPlay
                    loop
                    muted
                    playsInline
                    aria-label="Preview Live Photo 3D Aurora Music dengan panel kaca melayang di belakang subjek foto"
                    className="h-full w-full object-cover"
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
                    className="h-full w-full object-cover"
                  />
                )}
              </div>

              {/* Clean bottom footer below the 9:16 poster (never overlaps cards or home indicator) */}
              <div className="flex flex-1 flex-col justify-start gap-1 bg-[#06080d] px-3 pt-2 pb-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-[10.5px] font-semibold text-cyan">
                    <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>Live Photo 3D • v{AURORA_VERSION}</span>
                  </div>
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
                <p className="truncate text-[10px] leading-tight text-white/75">
                  Subjek AI statis, panel lagu 3D melayang.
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

      <p className="mt-3 text-center text-[12px] text-white/50">
        Tangkapan layar asli Aurora Music v{AURORA_VERSION}
      </p>
    </div>
  );
};
