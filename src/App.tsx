import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroParallaxStage } from './components/HeroParallaxStage';
import { ShowcaseAndComparison } from './components/ShowcaseAndComparison';
import { DownloadCenter } from './components/DownloadCenter';
import { TransparencyAndStory } from './components/TransparencyAndStory';
import { FeedbackAndJajan } from './components/FeedbackAndJajan';
import { FooterAndLicense } from './components/FooterAndLicense';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-obsidian text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-[13px] focus:font-bold focus:text-black"
      >
        Lewati ke konten utama
      </a>
      <Navbar />
      <main id="main-content">
        <HeroParallaxStage />
        <ShowcaseAndComparison />
        <DownloadCenter />
        <TransparencyAndStory />
        <FeedbackAndJajan />
      </main>
      <FooterAndLicense />
    </div>
  );
};

export default App;
