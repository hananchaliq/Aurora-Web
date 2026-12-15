import React, { Suspense, lazy } from 'react';
import { Navbar } from './components/Navbar';
import { HeroParallaxStage } from './components/HeroParallaxStage';
import { ShowcaseAndComparison } from './components/ShowcaseAndComparison';
import { DownloadCenter } from './components/DownloadCenter';
import { TransparencyAndStory } from './components/TransparencyAndStory';
import { FeedbackAndJajan } from './components/FeedbackAndJajan';
import { FooterAndLicense } from './components/FooterAndLicense';
import { useReleases } from './hooks/useReleases';

const ListenInvitePage = lazy(() => import('./components/ListenInvitePage'));

const LISTEN_PATH_RE = /^\/listen(?:\/([^/]*))?\/?$/i;
const VALID_ROOM_CODE_RE = /^AUR-[A-Z0-9]{4,6}$/;

interface ListenRouteMatch {
  matched: true;
  roomCode: string | null;
  rawSegment: string;
}

function safeDecodeSegment(raw: string): string {
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

function matchListenRoute(pathname: string): ListenRouteMatch | null {
  const match = LISTEN_PATH_RE.exec(pathname);
  if (!match) return null;
  const rawSegment = safeDecodeSegment(match[1] || '').trim();
  const normalized = rawSegment.toUpperCase();
  return {
    matched: true,
    roomCode: VALID_ROOM_CODE_RE.test(normalized) ? normalized : null,
    rawSegment,
  };
}

const LandingPage: React.FC = () => {
  const { releases, latestVersion, totalDownloads } = useReleases();

  return (
    <div className="min-h-screen bg-obsidian text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-[13px] focus:font-bold focus:text-black"
      >
        Lewati ke konten utama
      </a>
      <Navbar latestVersion={latestVersion} />
      <main id="main-content">
        <HeroParallaxStage releases={releases} latestVersion={latestVersion} />
        <ShowcaseAndComparison />
        <DownloadCenter
          releases={releases}
          latestVersion={latestVersion}
          totalDownloads={totalDownloads}
        />
        <TransparencyAndStory />
        <FeedbackAndJajan />
      </main>
      <FooterAndLicense latestVersion={latestVersion} />
    </div>
  );
};

export const App: React.FC = () => {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  const listenRoute = matchListenRoute(pathname);

  if (listenRoute) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-obsidian" />}>
        <ListenInvitePage
          roomCode={listenRoute.roomCode}
          rawSegment={listenRoute.rawSegment}
        />
      </Suspense>
    );
  }

  return <LandingPage />;
};

export default App;
