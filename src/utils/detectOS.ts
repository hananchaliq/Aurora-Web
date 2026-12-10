import type { PlatformId } from '../data/auroraData';

/**
 * Detects the visitor's primary OS (Android, Windows, or iOS/iPadOS)
 * for routing the Hero primary CTA and iOS Sideloadly guide behavior.
 */
export function detectVisitorOS(): PlatformId {
  if (typeof navigator === 'undefined') return 'android';
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('android')) return 'android';
  if (
    ua.includes('iphone') ||
    ua.includes('ipad') ||
    ua.includes('ipod') ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  ) {
    return 'ios';
  }
  if (ua.includes('windows')) return 'windows';
  return 'android';
}
