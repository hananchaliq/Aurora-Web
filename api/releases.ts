import type { VercelRequest, VercelResponse } from '@vercel/node';

type PlatformId = 'android' | 'windows' | 'ios';

interface GitHubAsset {
  name?: unknown;
  browser_download_url?: unknown;
  size?: unknown;
  download_count?: unknown;
  digest?: unknown;
}

interface GitHubReleasePayload {
  tag_name?: unknown;
  html_url?: unknown;
  published_at?: unknown;
  body?: unknown;
  assets?: unknown;
}

export interface PlatformReleaseFeed {
  id: PlatformId;
  repo: string;
  version: string;
  tag: string;
  name: string;
  browser_download_url: string;
  sizeLabel: string;
  sizeBytes: number;
  downloadCount: number;
  digest: string | null;
  html_url: string;
  publishedAt: string | null;
  releaseNotes: string;
  source: 'github' | 'fallback';
}

interface PlatformConfig {
  id: PlatformId;
  repo: string;
  matchAsset: (assetName: string) => boolean;
  fallbackAssetMatcher?: (assetName: string) => boolean;
  baseline: Omit<PlatformReleaseFeed, 'source'>;
}

const BASELINE_VERSION = '1.5.0';
const FETCH_TIMEOUT_MS = 4500;
const MAX_NOTES_LENGTH = 4000;

const PLATFORM_CONFIGS: readonly PlatformConfig[] = [
  {
    id: 'android',
    repo: 'hananchaliq/Aurora-Android',
    matchAsset: (name) => name.toLowerCase().endsWith('.apk'),
    baseline: {
      id: 'android',
      repo: 'hananchaliq/Aurora-Android',
      version: BASELINE_VERSION,
      tag: `v${BASELINE_VERSION}`,
      name: `Aurora-Android-v${BASELINE_VERSION}.apk`,
      browser_download_url: `https://github.com/hananchaliq/Aurora-Android/releases/download/v${BASELINE_VERSION}/Aurora-Android-v${BASELINE_VERSION}.apk`,
      sizeLabel: '',
      sizeBytes: 0,
      downloadCount: 0,
      digest: null,
      html_url: 'https://github.com/hananchaliq/Aurora-Android/releases/latest',
      publishedAt: null,
      releaseNotes:
        'Dynamic Island sistem ala iPhone 15 Pro, Liquid Glass 1:1 iOS 26 ramah RAM 4–6 GB, Live Photo 3D v2 dengan bayangan subjek & gerak hidup, sumber ganda YT Music + Spotify, Dengar Bersama lintas 3 OS, Sync Streak V2, lirik multi-sumber, swipe gesture, unduh batch playlist, dan auto-update in-app.',
    },
  },
  {
    id: 'windows',
    repo: 'hananchaliq/Aurora-Windows',
    matchAsset: (name) => name.toLowerCase().endsWith('-portable.exe'),
    fallbackAssetMatcher: (name) => name.toLowerCase().endsWith('.exe'),
    baseline: {
      id: 'windows',
      repo: 'hananchaliq/Aurora-Windows',
      version: BASELINE_VERSION,
      tag: `v${BASELINE_VERSION}`,
      name: `Aurora-Windows-${BASELINE_VERSION}-Portable.exe`,
      browser_download_url: `https://github.com/hananchaliq/Aurora-Windows/releases/download/v${BASELINE_VERSION}/Aurora-Windows-${BASELINE_VERSION}-Portable.exe`,
      sizeLabel: '',
      sizeBytes: 0,
      downloadCount: 0,
      digest: null,
      html_url: 'https://github.com/hananchaliq/Aurora-Windows/releases/latest',
      publishedAt: null,
      releaseNotes:
        'Live Photo 3D v2 (ekspor MP4 + paket Live Photo galeri mobile), sumber ganda YT Music + Spotify, Dengar Bersama lintas 3 OS tanpa jeda, Sync Streak & Riwayat V2, lirik multi-sumber, unduh batch playlist, FFmpeg bawaan, dan auto-update in-app.',
    },
  },
  {
    id: 'ios',
    repo: 'hananchaliq/Aurora-iOS',
    matchAsset: (name) => name.toLowerCase().endsWith('.ipa'),
    baseline: {
      id: 'ios',
      repo: 'hananchaliq/Aurora-iOS',
      version: BASELINE_VERSION,
      tag: `v${BASELINE_VERSION}`,
      name: 'Aurora-unsigned.ipa',
      browser_download_url: `https://github.com/hananchaliq/Aurora-iOS/releases/download/v${BASELINE_VERSION}/Aurora-unsigned.ipa`,
      sizeLabel: '',
      sizeBytes: 0,
      downloadCount: 0,
      digest: null,
      html_url: 'https://github.com/hananchaliq/Aurora-iOS/releases/latest',
      publishedAt: null,
      releaseNotes:
        'Liquid Glass 1:1 iOS 26 berbasis Metal, Live Photo 3D v2 dengan bayangan kontak subjek & gerak hidup, sumber ganda YT Music + Spotify, Dengar Bersama lintas 3 OS, Sync Streak & Riwayat V2, lirik multi-sumber, swipe gesture, dan unduh batch playlist.',
    },
  },
];

function isAllowedOrigin(req: VercelRequest): boolean {
  const origin = req.headers.origin;
  if (!origin) return true; // same-origin browser GET, native Aurora apps, curl
  try {
    const parsed = new URL(origin);
    if (parsed.protocol === 'https:') {
      return (
        parsed.hostname === 'aurora.naan.my.id' ||
        parsed.hostname === 'aurora-web.vercel.app' ||
        (parsed.hostname.startsWith('aurora-web-') && parsed.hostname.endsWith('.vercel.app'))
      );
    }
    if (parsed.protocol === 'http:') {
      return parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';
    }
    return false;
  } catch {
    return false;
  }
}

function stripVersionPrefix(tag: string): string {
  const cleaned = tag.trim().replace(/^v/i, '');
  return /^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/.test(cleaned) ? cleaned : BASELINE_VERSION;
}

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) {
    return `${mb.toFixed(1)} MB`;
  }
  const kb = bytes / 1024;
  return `${Math.max(1, Math.round(kb))} KB`;
}

function parseSha256Digest(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const match = /^(?:sha256:)?([a-fA-F0-9]{64})$/.exec(raw.trim());
  return match ? match[1].toLowerCase() : null;
}

function isSafeGitHubUrl(raw: unknown): raw is string {
  return typeof raw === 'string' && raw.startsWith('https://github.com/');
}

function parseSemverTuple(version: string): [number, number, number] {
  const parts = version.split('-')[0].split('.').map((p) => Number.parseInt(p, 10));
  return [
    Number.isFinite(parts[0]) ? parts[0] : 0,
    Number.isFinite(parts[1]) ? parts[1] : 0,
    Number.isFinite(parts[2]) ? parts[2] : 0,
  ];
}

function compareSemver(a: string, b: string): number {
  const ta = parseSemverTuple(a);
  const tb = parseSemverTuple(b);
  for (let i = 0; i < 3; i += 1) {
    if (ta[i] !== tb[i]) return ta[i] - tb[i];
  }
  return 0;
}

async function fetchPlatformRelease(config: PlatformConfig): Promise<PlatformReleaseFeed> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': `Aurora-Web-Release-Sync/${BASELINE_VERSION}`,
      'X-GitHub-Api-Version': '2022-11-28',
    };

    const githubToken = process.env.GITHUB_TOKEN?.trim();
    if (githubToken) {
      headers.Authorization = `Bearer ${githubToken}`;
    }

    const resp = await fetch(`https://api.github.com/repos/${config.repo}/releases/latest`, {
      method: 'GET',
      headers,
      signal: controller.signal,
    });

    if (!resp.ok) {
      return { ...config.baseline, source: 'fallback' };
    }

    const payload = (await resp.json()) as GitHubReleasePayload;
    const assets = Array.isArray(payload.assets) ? (payload.assets as GitHubAsset[]) : [];

    const primaryAsset =
      assets.find((a) => typeof a?.name === 'string' && config.matchAsset(a.name)) ??
      (config.fallbackAssetMatcher
        ? assets.find(
            (a) => typeof a?.name === 'string' && config.fallbackAssetMatcher!(a.name)
          )
        : undefined);

    if (
      !primaryAsset ||
      typeof primaryAsset.name !== 'string' ||
      !isSafeGitHubUrl(primaryAsset.browser_download_url)
    ) {
      return { ...config.baseline, source: 'fallback' };
    }

    const tag =
      typeof payload.tag_name === 'string' && payload.tag_name.trim().length > 0
        ? payload.tag_name.trim()
        : config.baseline.tag;
    const version = stripVersionPrefix(tag);
    const sizeBytes =
      typeof primaryAsset.size === 'number' && Number.isFinite(primaryAsset.size) && primaryAsset.size > 0
        ? Math.floor(primaryAsset.size)
        : 0;
    const downloadCount =
      typeof primaryAsset.download_count === 'number' &&
      Number.isFinite(primaryAsset.download_count) &&
      primaryAsset.download_count > 0
        ? Math.floor(primaryAsset.download_count)
        : 0;
    const htmlUrl = isSafeGitHubUrl(payload.html_url)
      ? payload.html_url
      : config.baseline.html_url;
    const publishedAt =
      typeof payload.published_at === 'string' && payload.published_at.trim().length > 0
        ? payload.published_at
        : null;
    const releaseNotes =
      typeof payload.body === 'string' && payload.body.trim().length > 0
        ? payload.body.replace(/\r\n/g, '\n').trim().slice(0, MAX_NOTES_LENGTH)
        : config.baseline.releaseNotes;

    return {
      id: config.id,
      repo: config.repo,
      version,
      tag,
      name: primaryAsset.name,
      browser_download_url: primaryAsset.browser_download_url,
      sizeLabel: formatBytes(sizeBytes),
      sizeBytes,
      downloadCount,
      digest: parseSha256Digest(primaryAsset.digest),
      html_url: htmlUrl,
      publishedAt,
      releaseNotes,
      source: 'github',
    };
  } catch {
    return { ...config.baseline, source: 'fallback' };
  } finally {
    clearTimeout(timeout);
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (!isAllowedOrigin(req)) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(403).json({ ok: false, error: 'Origin tidak diizinkan.' });
  }

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.setHeader('Cache-Control', 'no-store');
    return res.status(405).json({ ok: false, error: 'Method tidak didukung.' });
  }

  const settled = await Promise.allSettled(
    PLATFORM_CONFIGS.map((config) => fetchPlatformRelease(config))
  );

  const platforms = {} as Record<PlatformId, PlatformReleaseFeed>;
  PLATFORM_CONFIGS.forEach((config, idx) => {
    const result = settled[idx];
    platforms[config.id] =
      result.status === 'fulfilled'
        ? result.value
        : { ...config.baseline, source: 'fallback' };
  });

  const allVersions = [
    platforms.android.version,
    platforms.windows.version,
    platforms.ios.version,
  ];
  const latestVersion = allVersions.reduce(
    (highest, current) => (compareSemver(current, highest) > 0 ? current : highest),
    allVersions[0] || BASELINE_VERSION
  );

  const totalDownloads =
    platforms.android.downloadCount +
    platforms.windows.downloadCount +
    platforms.ios.downloadCount;

  const allLive = PLATFORM_CONFIGS.every((config) => platforms[config.id].source === 'github');
  res.setHeader('Vary', 'Origin');
  res.setHeader(
    'Cache-Control',
    allLive
      ? 'public, s-maxage=300, stale-while-revalidate=600'
      : 'public, s-maxage=45, stale-while-revalidate=60'
  );
  return res.status(200).json({
    ok: true,
    latestVersion,
    totalDownloads,
    syncedAt: new Date().toISOString(),
    platforms,
  });
}
