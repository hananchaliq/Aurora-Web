import React from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroParallaxStage } from './components/HeroParallaxStage';
import { ShowcaseAndComparison } from './components/ShowcaseAndComparison';
import { DownloadCenter } from './components/DownloadCenter';
import { TransparencyAndStory } from './components/TransparencyAndStory';
import { FeedbackAndJajan } from './components/FeedbackAndJajan';
import { FooterAndLicense } from './components/FooterAndLicense';

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-obsidian text-white">
        <Navbar />
        <main>
          <HeroParallaxStage />
          <ShowcaseAndComparison />
          <DownloadCenter />
          <TransparencyAndStory />
          <FeedbackAndJajan />
        </main>
        <FooterAndLicense />
      </div>
    </MotionConfig>
  );
};

export default App;
