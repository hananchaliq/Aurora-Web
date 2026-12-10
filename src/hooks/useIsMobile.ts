import { useEffect, useState } from 'react';

const MOBILE_MEDIA_QUERY = '(max-width: 767px)';
const COARSE_POINTER_QUERY = '(hover: none) and (pointer: coarse) and (max-width: 1024px)';

function getInitialIsMobile(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  const smallViewport = window.matchMedia(MOBILE_MEDIA_QUERY).matches;
  const coarseTablet = window.matchMedia(COARSE_POINTER_QUERY).matches;
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  const saveData = Boolean(nav.connection?.saveData);
  return smallViewport || coarseTablet || saveData;
}

/**
 * Detects mobile / touch-constrained / save-data environments synchronously on client
 * so heavy desktop animations, parallax, and video auto-decoding are never mounted on phones.
 */
export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(getInitialIsMobile);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;

    const mqWidth = window.matchMedia(MOBILE_MEDIA_QUERY);
    const mqCoarse = window.matchMedia(COARSE_POINTER_QUERY);

    const update = () => setIsMobile(getInitialIsMobile());
    update();

    mqWidth.addEventListener('change', update);
    mqCoarse.addEventListener('change', update);
    return () => {
      mqWidth.removeEventListener('change', update);
      mqCoarse.removeEventListener('change', update);
    };
  }, []);

  return isMobile;
}
