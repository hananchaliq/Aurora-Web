import { useEffect, useState } from 'react';
import {
  AURORA_VERSION,
  DOWNLOAD_RELEASES,
  type DownloadRelease,
  type PlatformId,
} from '../data/auroraData';

interface ApiPlatformPayload {
  version?: unknown;
  name?: unknown;
  browser_download_url?: unknown;
  sizeLabel?: unknown;
  sizeBytes?: unknown;
  downloadCount?: unknown;
  digest?: unknown;
  html_url?: unknown;
  publishedAt?: unknown;
}

interface ApiReleasesResponse {
  ok?: unknown;
  latestVersion?: unknown;
  totalDownloads?: unknown;
  platforms?: Partial<Record<PlatformId, ApiPlatformPayload>>;
}

export interface ReleasesState {
  latestVersion: string;
  totalDownloads: number;
  releases: Record<PlatformId, DownloadRelease>;
  isLive: boolean;
}

const INITIAL_STATE: ReleasesState = {
  latestVersion: AURORA_VERSION,
  totalDownloads: 0,
  releases: DOWNLOAD_RELEASES,
  isLive: false,
};

function isGitHubUrl(value: unknown): value is string {
  return typeof value === 'string' && value.startsWith('https://github.com/');
}

function mergePlatformRelease(
  base: DownloadRelease,
  live: ApiPlatformPayload | undefined
): DownloadRelease {
  if (!live || typeof live !== 'object') return base;

  const version =
    typeof live.version === 'string' && live.version.trim().length > 0
      ? live.version.trim()
      : base.version;
  const fileName =
    typeof live.name === 'string' && live.name.trim().length > 0
      ? live.name.trim()
      : base.fileName;
  const directUrl = isGitHubUrl(live.browser_download_url)
    ? live.browser_download_url
    : base.directUrl;
  const releasePageUrl = isGitHubUrl(live.html_url) ? live.html_url : base.releasePageUrl;
  const sizeLabel =
    typeof live.sizeLabel === 'string' && live.sizeLabel.trim().length > 0
      ? live.sizeLabel.trim()
      : base.sizeLabel;
  const sizeBytes =
    typeof live.sizeBytes === 'number' && Number.isFinite(live.sizeBytes) && live.sizeBytes >= 0
      ? live.sizeBytes
      : base.sizeBytes;
  const downloadCount =
    typeof live.downloadCount === 'number' &&
    Number.isFinite(live.downloadCount) &&
    live.downloadCount >= 0
      ? live.downloadCount
      : base.downloadCount;
  const sha256 =
    typeof live.digest === 'string' && /^[a-fA-F0-9]{64}$/.test(live.digest.trim())
      ? live.digest.trim().toLowerCase()
      : base.sha256;
  const publishedAt =
    typeof live.publishedAt === 'string' && live.publishedAt.trim().length > 0
      ? live.publishedAt
      : base.publishedAt;

  // Keep step 1 filename synced if a newer/older release tag is live on GitHub
  const steps =
    fileName !== base.fileName
      ? base.steps.map((step, idx) => (idx === 0 ? step.replace(base.fileName, fileName) : step))
      : base.steps;

  return {
    ...base,
    version,
    fileName,
    sizeLabel,
    sizeBytes,
    downloadCount,
    directUrl,
    releasePageUrl,
    sha256,
    publishedAt,
    steps,
  };
}

/**
 * Starts synchronously with static DOWNLOAD_RELEASES (0ms paint, zero layout shift)
 * and hydrates live GitHub Releases metadata once in the background from /api/releases.
 */
export function useReleases(): ReleasesState {
  const [state, setState] = useState<ReleasesState>(INITIAL_STATE);

  useEffect(() => {
    const controller = new AbortController();

    async function hydrate() {
      try {
        const resp = await fetch('/api/releases', {
          method: 'GET',
          headers: { Accept: 'application/json' },
          signal: controller.signal,
        });
        if (!resp.ok) return;

        const contentType = resp.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) return;

        const data = (await resp.json()) as ApiReleasesResponse;
        if (data.ok !== true || !data.platforms || typeof data.platforms !== 'object') {
          return;
        }

        const android = mergePlatformRelease(DOWNLOAD_RELEASES.android, data.platforms.android);
        const windows = mergePlatformRelease(DOWNLOAD_RELEASES.windows, data.platforms.windows);
        const ios = mergePlatformRelease(DOWNLOAD_RELEASES.ios, data.platforms.ios);

        const latestVersion =
          typeof data.latestVersion === 'string' && data.latestVersion.trim().length > 0
            ? data.latestVersion.trim()
            : AURORA_VERSION;
        const totalDownloads =
          typeof data.totalDownloads === 'number' &&
          Number.isFinite(data.totalDownloads) &&
          data.totalDownloads > 0
            ? Math.floor(data.totalDownloads)
            : 0;

        setState({
          latestVersion,
          totalDownloads,
          releases: { android, windows, ios },
          isLive: true,
        });
      } catch {
        // Silent fallback to static DOWNLOAD_RELEASES on offline/abort/preview environments
      }
    }

    void hydrate();

    return () => {
      controller.abort();
    };
  }, []);

  return state;
}

export function formatDownloadCount(count: number): string {
  if (!Number.isFinite(count) || count <= 0) return '0';
  return new Intl.NumberFormat('id-ID').format(Math.floor(count));
}
