import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STORIES, type Story } from './data/stories';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ApproachSection } from './components/ApproachSection';
import { GallerySection } from './components/GallerySection';
import { MotionReelSection } from './components/MotionReelSection';
import { PackagesSection } from './components/PackagesSection';
import { PressSection } from './components/PressSection';
import { Footer } from './components/Footer';
import { StoriesDrawer } from './components/StoriesDrawer';
import { InquiryModal } from './components/InquiryModal';
import { StoryModal } from './components/StoryModal';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { DarkroomProvider } from './context/DarkroomContext';
import { useDarkroom } from './context/useDarkroom';
import { setLenisInstance, setScrollLocked } from './utils/scroll';

gsap.registerPlugin(ScrollTrigger);

const AppContent: React.FC = () => {
  const [isStoriesDrawerOpen, setIsStoriesDrawerOpen] = useState(false);
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [inquiryContext, setInquiryContext] = useState<string>('');
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [currentStory, setCurrentStory] = useState<Story>(STORIES[0]);
  const [isLoaded, setIsLoaded] = useState(false);
  const { isContactSheet } = useDarkroom();

  const openInquiry = (contextNote = '') => {
    setInquiryContext(contextNote);
    setIsInquiryModalOpen(true);
  };

  // Initialize Lenis smooth scroll & synchronize with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    setLenisInstance(lenis);
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      setLenisInstance(null);
      lenis.destroy();
    };
  }, []);

  // Lock background Lenis scrolling while any modal or drawer is open
  useEffect(() => {
    const hasOverlay = isStoriesDrawerOpen || isInquiryModalOpen || selectedStory !== null;
    setScrollLocked(hasOverlay);
  }, [isStoriesDrawerOpen, isInquiryModalOpen, selectedStory]);

  return (
    <div
      className={`relative min-h-screen transition-colors duration-700 font-sans ${
        isContactSheet
          ? 'bg-[#0A0A09] text-white selection:bg-[#E5A93C] selection:text-[#0A0A09]'
          : 'bg-white text-[#111110] selection:bg-[#111110] selection:text-white'
      }`}
    >
      {/* Editorial Shutter Preloader & Entrance Reveal */}
      <Preloader onComplete={() => setIsLoaded(true)} />

      {/* Subtle organic film grain texture overlay */}
      <div className={`film-grain transition-opacity duration-700 ${isContactSheet ? 'opacity-05' : 'opacity-025'}`} />

      {/* Luxury magnetic custom cursor & Darkroom optical loupe */}
      <CustomCursor />

      {/* Main navigation with anchored brand mark & active couple indicator */}
      <Navbar
        onOpenStories={() => setIsStoriesDrawerOpen(true)}
        onOpenInquire={() => openInquiry()}
        storiesCount={STORIES.length}
        currentCouple={currentStory.couple}
      />

      <main>
        <Hero
          hasEntered={isLoaded}
          onOpenStoryDetail={(story) => setSelectedStory(story)}
          onOpenInquire={() => openInquiry(`Story Inquiry: ${currentStory.couple}`)}
          onStoryChange={(story) => setCurrentStory(story)}
        />

        {/* 01: The Approach & Manifesto */}
        <ApproachSection />

        {/* 02: Curated Folio & Galleries */}
        <GallerySection
          onSelectStory={(story) => setSelectedStory(story)}
        />

        {/* 03: Analog Super 8mm Motion Reel */}
        <MotionReelSection
          onOpenInquire={(note) => openInquiry(note || 'Super 8mm & 35mm Motion Reel')}
        />

        {/* 04: Commissions & Packages */}
        <PackagesSection
          onOpenInquire={(tierName) => openInquiry(tierName)}
        />

        {/* 05: Press & Editorial Accolades */}
        <PressSection />
      </main>

      {/* Luxury Footer */}
      <Footer
        onOpenInquire={() => openInquiry()}
        onOpenStories={() => setIsStoriesDrawerOpen(true)}
      />

      {/* Drawers & Modals */}
      <StoriesDrawer
        isOpen={isStoriesDrawerOpen}
        onClose={() => setIsStoriesDrawerOpen(false)}
        onSelectStory={(story) => setSelectedStory(story)}
      />

      <InquiryModal
        isOpen={isInquiryModalOpen}
        initialContext={inquiryContext}
        onClose={() => setIsInquiryModalOpen(false)}
      />

      <StoryModal
        story={selectedStory}
        onClose={() => setSelectedStory(null)}
        onInquire={(storyCouple) => openInquiry(storyCouple ? `Inspired by ${storyCouple}` : '')}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <DarkroomProvider>
      <AppContent />
    </DarkroomProvider>
  );
};

export default App;
