import React, { useEffect, useState } from 'react';

export type DynamicIslandVariant = 'idle' | 'now-playing' | 'none';
export type IPhoneFrameSize = 'sm' | 'md' | 'lg';

function formatRealTimeClock(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

interface IPhone15ProFrameProps {
  children: React.ReactNode;
  /** Visual scale preset matching concentric iPhone 15 Pro corner radii */
  size?: IPhoneFrameSize;
  /** Dynamic Island mode: compact idle pill or Now Playing Live Activity */
  dynamicIsland?: DynamicIslandVariant;
  /** Allow desktop click-to-expand Live Activity pill inside Dynamic Island */
  interactiveIsland?: boolean;
  /** Render authentic iOS 17/18 status bar (9:41 + Signal/Wi-Fi/Battery) for full-bleed poster media */
  showStatusBar?: boolean;
  /** Render authentic iOS home indicator bar at bottom for media without built-in bar */
  showHomeIndicator?: boolean;
  /** Lightweight flat-compositing mode for mobile devices (no heavy shadows/animations) */
  lite?: boolean;
  /** Optional now-playing label for expanded Dynamic Island */
  nowPlayingTitle?: string;
  nowPlayingArtist?: string;
  className?: string;
}

const SIZE_STYLES: Record<
  IPhoneFrameSize,
  {
    outerRadius: string;
    outerPad: string;
    bezelRadius: string;
    bezelPad: string;
    screenRadius: string;
    islandTop: string;
    islandHeight: string;
    islandIdleW: string;
    islandLiveW: string;
    cameraSize: string;
    statusText: string;
    statusIconScale: string;
  }
> = {
  sm: {
    outerRadius: 'rounded-[32px]',
    outerPad: 'p-[2px]',
    bezelRadius: 'rounded-[30px]',
    bezelPad: 'p-[4.5px]',
    screenRadius: 'rounded-[25.5px]',
    islandTop: 'top-[1.15%]',
    islandHeight: 'h-[3.5%] min-h-[14px]',
    islandIdleW: 'w-[31%]',
    islandLiveW: 'w-[41%]',
    cameraSize: 'h-[6px] w-[6px]',
    statusText: 'text-[8.5px]',
    statusIconScale: 'scale-[0.72] origin-right',
  },
  md: {
    outerRadius: 'rounded-[44px]',
    outerPad: 'p-[2.5px]',
    bezelRadius: 'rounded-[41.5px]',
    bezelPad: 'p-[6.5px]',
    screenRadius: 'rounded-[35px]',
    islandTop: 'top-[1.08%]',
    islandHeight: 'h-[3.55%] min-h-[20px]',
    islandIdleW: 'w-[30%]',
    islandLiveW: 'w-[39%]',
    cameraSize: 'h-[8px] w-[8px]',
    statusText: 'text-[10.5px]',
    statusIconScale: 'scale-[0.82] origin-right',
  },
  lg: {
    outerRadius: 'rounded-[48px]',
    outerPad: 'p-[3px]',
    bezelRadius: 'rounded-[45px]',
    bezelPad: 'p-[7px]',
    screenRadius: 'rounded-[38px]',
    islandTop: 'top-[1.05%]',
    islandHeight: 'h-[3.55%] min-h-[22px]',
    islandIdleW: 'w-[30%]',
    islandLiveW: 'w-[40%]',
    cameraSize: 'h-[9px] w-[9px]',
    statusText: 'text-[11.5px]',
    statusIconScale: 'scale-90 origin-right',
  },
};

const IOSStatusIcons: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center gap-1 text-white ${className}`} aria-hidden="true">
    {/* Cellular 4 bars */}
    <svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor">
      <rect x="0.5" y="6.5" width="2.2" height="3" rx="0.6" />
      <rect x="3.9" y="4.7" width="2.2" height="4.8" rx="0.6" />
      <rect x="7.3" y="2.7" width="2.2" height="6.8" rx="0.6" />
      <rect x="10.7" y="0.7" width="2.2" height="8.8" rx="0.6" />
    </svg>
    {/* Wi-Fi */}
    <svg width="13" height="10" viewBox="0 0 16 12" fill="none">
      <path
        d="M8 9.9a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5Z"
        fill="currentColor"
      />
      <path
        d="M4.6 8.2a4.8 4.8 0 0 1 6.8 0"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M2.2 5.6a8.2 8.2 0 0 1 11.6 0"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
    {/* Battery */}
    <svg width="21" height="10" viewBox="0 0 24 11" fill="none">
      <rect x="0.8" y="0.8" width="19.4" height="9.4" rx="2.6" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" />
      <rect x="2.4" y="2.4" width="14.5" height="6.2" rx="1.4" fill="currentColor" />
      <path d="M21.5 3.6v3.8c.9-.3 1.4-1 1.4-1.9s-.5-1.6-1.4-1.9Z" fill="currentColor" fillOpacity="0.5" />
    </svg>
  </div>
);

/**
 * Authentic iPhone 15 Pro (Black Titanium) device frame with:
 * - Brushed Grade-5 Titanium outer rim, antenna bands, Action/Volume/Power hardware buttons
 * - Ultra-thin uniform OLED screen bezel & exact 493:1065 (9:19.44) Super Retina XDR ratio
 * - Precision-aligned Dynamic Island (covers baked-in center punch-hole cleanly without clipping status icons)
 * - Mobile `lite` mode that strips heavy drop shadows and continuous keyframe motion for instant mobile FPS
 */
export const IPhone15ProFrame: React.FC<IPhone15ProFrameProps> = ({
  children,
  size = 'md',
  dynamicIsland = 'idle',
  interactiveIsland = false,
  showStatusBar = false,
  showHomeIndicator = false,
  lite = false,
  nowPlayingTitle = 'Blinding Lights',
  nowPlayingArtist = 'The Weeknd',
  className = '',
}) => {
  const [expanded, setExpanded] = useState(false);
  const [clockText, setClockText] = useState<string>(() => formatRealTimeClock());
  const s = SIZE_STYLES[size];
  const showIsland = dynamicIsland !== 'none';
  const isNowPlaying = dynamicIsland === 'now-playing';
  const canInteract = interactiveIsland && showIsland;

  useEffect(() => {
    if (!showStatusBar) return;
    const id = window.setInterval(() => {
      setClockText(formatRealTimeClock());
    }, 15_000);
    return () => window.clearInterval(id);
  }, [showStatusBar]);

  const outerTitaniumClass = lite
    ? 'bg-[#343840] border border-white/15 shadow-lg'
    : 'iphone15-titanium-shell';

  return (
    <div className={`relative select-none ${className}`}>
      {/* iPhone 15 Pro Hardware Side Buttons — Left: Action Button + Volume Up + Volume Down */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[2.5px] top-[15.2%] h-[4.2%] w-[3px] rounded-l-[2px] bg-gradient-to-b from-[#666b75] via-[#343841] to-[#52565f]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[2.5px] top-[22.8%] h-[7.4%] w-[3px] rounded-l-[2px] bg-gradient-to-b from-[#666b75] via-[#343841] to-[#52565f]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[2.5px] top-[32.2%] h-[7.4%] w-[3px] rounded-l-[2px] bg-gradient-to-b from-[#666b75] via-[#343841] to-[#52565f]"
      />
      {/* Right: Side / Power Button */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[2.5px] top-[25.5%] h-[11.2%] w-[3px] rounded-r-[2px] bg-gradient-to-b from-[#666b75] via-[#343841] to-[#52565f]"
      />

      {/* Outer Grade-5 Titanium Chassis */}
      <div className={`relative ${s.outerRadius} ${s.outerPad} ${outerTitaniumClass}`}>
        {/* Subtle Titanium Antenna Lines (desktop only for extra realism) */}
        {!lite && (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-[10.5%] h-[2px] w-[3px] bg-black/55"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-[10.5%] h-[2px] w-[3px] bg-black/55"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-[10.5%] h-[2px] w-[3px] bg-black/55"
            />
          </>
        )}

        {/* Inner Ultra-Thin Black OLED Screen Bezel */}
        <div
          className={`relative ${s.bezelRadius} ${s.bezelPad} bg-[#030305] ring-1 ring-inset ring-white/[0.06]`}
        >
          {/* Super Retina XDR Display Viewport — Exact 493:1065 (9:19.44) iPhone 15 Pro Ratio */}
          <div
            className={`relative aspect-[493/1065] w-full overflow-hidden ${s.screenRadius} bg-[#050608] ring-1 ring-white/[0.05]`}
          >
            {/* Optional Authentic iOS Status Bar (used for full-bleed poster media without built-in status bar) */}
            {showStatusBar && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between px-[5.5%] pt-[1.8%] pb-1"
              >
                <span className={`font-sans font-semibold tabular-nums tracking-tight text-white ${s.statusText}`}>
                  {clockText}
                </span>
                <IOSStatusIcons className={s.statusIconScale} />
              </div>
            )}

            {/* Authentic iPhone 15 Pro Dynamic Island */}
            {showIsland && (canInteract ? (
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={expanded}
                aria-label={
                  expanded
                    ? 'Tutup Live Activity Dynamic Island'
                    : `Buka Live Activity Dynamic Island: ${nowPlayingTitle}`
                }
                className={`absolute left-1/2 z-20 -translate-x-1/2 overflow-hidden bg-black text-left ring-1 ring-white/[0.14] transition-[width,height,border-radius,padding] duration-300 ease-[cubic-bezier(0.22,1.15,0.36,1)] will-change-[width,height] focus-visible:ring-2 focus-visible:ring-cyan ${
                  expanded
                    ? 'top-[1.15%] flex h-[11.2%] w-[88%] items-center justify-between gap-2.5 rounded-[22px] px-3 shadow-[0_14px_34px_-8px_rgba(0,0,0,0.95)]'
                    : `${s.islandTop} flex ${s.islandHeight} ${isNowPlaying ? s.islandLiveW : s.islandIdleW} items-center justify-between rounded-full px-[2.4%]`
                }`}
              >
                {expanded ? (
                  <>
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 via-orange-500 to-rose-600 text-black shadow-inner">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M9 18V5l12-2v13" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                          <circle cx="6" cy="18" r="3" />
                          <circle cx="18" cy="16" r="3" />
                        </svg>
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-[11px] font-bold leading-tight text-white">
                          {nowPlayingTitle}
                        </div>
                        <div className="truncate text-[9.5px] text-white/60">
                          {nowPlayingArtist} • Aurora DSP
                        </div>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-end gap-[2.5px] pr-0.5" aria-hidden="true">
                      <span className="aurora-eq-bar aurora-eq-1 h-3 w-[2.5px] rounded-full bg-amber-300" />
                      <span className="aurora-eq-bar aurora-eq-2 h-4 w-[2.5px] rounded-full bg-orange-300" />
                      <span className="aurora-eq-bar aurora-eq-3 h-2.5 w-[2.5px] rounded-full bg-amber-200" />
                      <span className="aurora-eq-bar aurora-eq-4 h-3.5 w-[2.5px] rounded-full bg-amber-300" />
                    </div>
                  </>
                ) : (
                  <>
                    {isNowPlaying ? (
                      <span
                        aria-hidden="true"
                        className="h-[54%] aspect-square shrink-0 rounded-[4px] bg-gradient-to-br from-amber-300 via-orange-500 to-rose-600"
                      />
                    ) : (
                      <span aria-hidden="true" className="w-1" />
                    )}

                    {/* TrueDepth Camera Lens + Live Activity Waveform */}
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span
                        className={`relative block shrink-0 rounded-full bg-[#090d16] ring-1 ring-white/[0.12] ${s.cameraSize}`}
                      >
                        <span className="absolute inset-[22%] rounded-full bg-[radial-gradient(circle_at_35%_35%,#4f7cff_0%,#15214a_55%,#04070f_100%)]" />
                      </span>
                      {isNowPlaying && (
                        <span className="flex items-end gap-[1.5px]">
                          <span className="aurora-eq-bar aurora-eq-1 h-[7px] w-[1.8px] rounded-full bg-amber-300" />
                          <span className="aurora-eq-bar aurora-eq-2 h-[10px] w-[1.8px] rounded-full bg-orange-300" />
                          <span className="aurora-eq-bar aurora-eq-3 h-[6px] w-[1.8px] rounded-full bg-amber-200" />
                        </span>
                      )}
                    </div>
                  </>
                )}
              </button>
            ) : (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute left-1/2 z-20 flex -translate-x-1/2 items-center justify-between rounded-full bg-black px-[2.4%] ring-1 ring-white/[0.11] ${s.islandTop} ${s.islandHeight} ${
                  isNowPlaying ? s.islandLiveW : s.islandIdleW
                }`}
              >
                {isNowPlaying ? (
                  <span className="h-[54%] aspect-square shrink-0 rounded-[4px] bg-gradient-to-br from-amber-300 via-orange-500 to-rose-600" />
                ) : (
                  <span className="w-1" />
                )}

                <div className="flex items-center gap-1.5">
                  <span
                    className={`relative block shrink-0 rounded-full bg-[#090d16] ring-1 ring-white/[0.12] ${s.cameraSize}`}
                  >
                    <span className="absolute inset-[22%] rounded-full bg-[#243b7a]" />
                  </span>
                  {isNowPlaying && (
                    <span className="flex items-end gap-[1.5px]">
                      {/* Static lightweight waveform bars on mobile lite mode; animated on desktop */}
                      <span
                        className={`${lite ? '' : 'aurora-eq-bar aurora-eq-1 '}h-[7px] w-[1.8px] rounded-full bg-amber-300`}
                      />
                      <span
                        className={`${lite ? '' : 'aurora-eq-bar aurora-eq-2 '}h-[10px] w-[1.8px] rounded-full bg-orange-300`}
                      />
                      <span
                        className={`${lite ? '' : 'aurora-eq-bar aurora-eq-3 '}h-[6px] w-[1.8px] rounded-full bg-amber-200`}
                      />
                    </span>
                  )}
                </div>
              </div>
            ))}

            {/* Screen Content */}
            {children}

            {/* Optional Authentic iOS Home Indicator Bar */}
            {showHomeIndicator && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-[1.15%] z-20 flex justify-center"
              >
                <span className="h-[3.5px] w-[35%] rounded-full bg-white/85" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
