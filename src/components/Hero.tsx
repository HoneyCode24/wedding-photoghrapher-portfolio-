import React, { useState, useEffect, useCallback, useRef } from 'react';
import gsap from 'gsap';
import { STORIES, type Story } from '../data/stories';
import { Expand } from 'lucide-react';
import { useDarkroom } from '../context/useDarkroom';
import { soundEngine } from '../utils/audio';

interface HeroProps {
  hasEntered?: boolean;
  onOpenStoryDetail: (story: Story) => void;
  onOpenInquire: () => void;
  onStoryChange?: (story: Story) => void;
}

export const Hero: React.FC<HeroProps> = ({
  hasEntered = false,
  onOpenStoryDetail,
  onOpenInquire,
  onStoryChange,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const { isContactSheet } = useDarkroom();

  const heroSectionRef = useRef<HTMLElement>(null);
  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasPlayedEntrance = useRef(false);

  const activeStory = STORIES[currentIndex];
  const totalStories = STORIES.length;

  useEffect(() => {
    if (!hasEntered || hasPlayedEntrance.current) return;
    hasPlayedEntrance.current = true;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !heroSectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-word-reveal',
        { y: 42, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.1 }
      )
        .fromTo(
          '.hero-print-reveal',
          { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.05, stagger: 0.12 },
          '-=0.65'
        )
        .fromTo(
          '.hero-copy-reveal',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.08 },
          '-=0.7'
        );
    }, heroSectionRef);

    return () => ctx.revert();
  }, [hasEntered]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
    };
  }, []);

  const goToSlide = useCallback(
    (newIndex: number) => {
      if (isTransitioning || newIndex === currentIndex) return;
      soundEngine.playTick();
      setIsTransitioning(true);
      setCurrentIndex(newIndex);
      if (onStoryChange) {
        onStoryChange(STORIES[newIndex]);
      }
      if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = setTimeout(() => {
        setIsTransitioning(false);
      }, 360);
    },
    [isTransitioning, currentIndex, onStoryChange]
  );

  const nextSlide = useCallback(() => {
    goToSlide((currentIndex + 1) % totalStories);
  }, [currentIndex, totalStories, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide((currentIndex - 1 + totalStories) % totalStories);
  }, [currentIndex, totalStories, goToSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (document.querySelector('[role="dialog"]')) return;
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 1024) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 4;
    const y = (clientY / innerHeight - 0.5) * 4;
    setMouseOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
  };

  const sideLeftImg = activeStory.images.sideLeft || activeStory.images.leftProfile || '/images/side-left.webp';

  return (
    <section
      ref={heroSectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full min-h-[100dvh] pt-18 sm:pt-22 lg:pt-20 pb-6 px-4 sm:px-8 lg:px-12 flex flex-col justify-between overflow-x-hidden select-none transition-colors duration-700 ${
        isContactSheet ? 'bg-[#0A0A09] text-white' : 'bg-white text-[#111110]'
      }`}
    >
      {/* ========================================================================= */}
      {/* DESKTOP HERO ARTBOARD (1024px+ Wide Exhibition Spread)                    */}
      {/* ========================================================================= */}
      <div className="hidden lg:block relative w-full h-[640px] xl:h-[720px] my-auto">
        
        {/* 1. GIANT MONUMENTAL LOGOTYPE */}
        <div className="absolute top-0 inset-x-0 z-0 pointer-events-none select-none px-4 lg:px-6 overflow-hidden">
          <h1
            className={`font-display font-medium text-[15vw] leading-[0.82] tracking-[-0.038em] uppercase w-full flex items-baseline justify-between whitespace-nowrap transition-colors duration-700 ${
              isContactSheet ? 'text-white/15' : 'text-[#111110]'
            }`}
          >
            <span
              className="hero-word-reveal inline-block transition-transform duration-500 ease-out"
              style={{
                transform: `translate3d(${mouseOffset.x * -0.4}px, ${mouseOffset.y * -0.2}px, 0)`,
              }}
            >
              ELIZA
            </span>
            <span
              className="hero-word-reveal inline-block transition-transform duration-500 ease-out"
              style={{
                transform: `translate3d(${mouseOffset.x * -0.6}px, ${mouseOffset.y * -0.3}px, 0)`,
              }}
            >
              VANCE
            </span>
          </h1>
        </div>

        {/* HERO 2: Far-Left Narrow Vertical Card */}
        <div
          data-cursor="Folio"
          data-loupe-src={sideLeftImg}
          onClick={() => {
            soundEngine.playShutter();
            onOpenStoryDetail(activeStory);
          }}
          className={`hero-print-reveal absolute left-[2.5%] top-[40%] w-[7.8%] aspect-[9/16] z-10 shadow-[0_16px_40px_rgba(0,0,0,0.14)] overflow-hidden cursor-pointer group transition-all duration-500 hover:scale-[1.02] border ${
            isContactSheet ? 'bg-black border-[#E5A93C]' : 'bg-[#F2F2F0] border-black/10'
          }`}
          style={{
            transform: `translate3d(${mouseOffset.x * 0.3}px, ${mouseOffset.y * 0.4}px, 0)`,
          }}
        >
          <img
            src={sideLeftImg}
            alt={`${activeStory.couple} architectural study`}
            className={`w-full h-full object-cover object-center contrast-105 transition-all duration-500 group-hover:scale-105 ${
              isTransitioning ? 'opacity-40 scale-102' : 'opacity-100 scale-100'
            }`}
          />
        </div>

        {/* HERO 1: Dominant Center Showcase */}
        <div
          data-cursor="Open"
          data-loupe-src={activeStory.images.mainLaughing}
          onClick={() => {
            soundEngine.playShutter();
            onOpenStoryDetail(activeStory);
          }}
          className={`hero-print-reveal absolute left-[11%] top-[23%] w-[46%] aspect-[16/11] z-10 shadow-[0_24px_56px_rgba(0,0,0,0.18)] overflow-hidden cursor-pointer group transition-all duration-500 hover:scale-[1.008] ${
            isContactSheet ? 'bg-black p-1.5 border-2 border-[#E5A93C]' : 'bg-[#F2F2F0]'
          }`}
          style={{
            transform: `translate3d(${mouseOffset.x * 0.4}px, ${mouseOffset.y * 0.5}px, 0)`,
          }}
        >
          {isContactSheet && (
            <div className="absolute inset-x-0 top-0 py-1 px-3 bg-black/95 flex items-center justify-between font-mono text-[11px] text-[#E5A93C] font-semibold uppercase tracking-wider z-20 border-b border-[#E5A93C]/50 pointer-events-none">
              <span>KODAK PORTRA 400 · 120</span>
              <span>FRAME {activeStory.index} ▷</span>
            </div>
          )}

          <img
            src={activeStory.images.mainLaughing}
            alt={`${activeStory.couple} wedding editorial`}
            fetchPriority="high"
            className={`w-full h-full object-cover object-[center_20%] transition-all duration-500 group-hover:scale-103 ${
              isTransitioning ? 'opacity-35 scale-102' : 'opacity-100 scale-100'
            }`}
          />
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-5 text-white">
            <span className="font-sans-clean text-sm font-medium uppercase tracking-wider">{activeStory.couple}</span>
          </div>
        </div>

        {/* HERO 3: Center-Right Overlapping Vertical Portrait */}
        <div
          data-cursor="Portrait"
          data-loupe-src={activeStory.images.veilPortrait}
          onClick={() => {
            soundEngine.playShutter();
            onOpenStoryDetail(activeStory);
          }}
          className={`hero-print-reveal absolute left-[48.5%] bottom-[2.5%] w-[16%] max-w-[230px] aspect-[3/4] z-25 shadow-[0_28px_64px_rgba(0,0,0,0.3)] overflow-hidden cursor-pointer group transition-all duration-500 hover:scale-[1.015] border ${
            isContactSheet
              ? 'bg-black border-2 border-[#E5A93C] p-1.5'
              : 'bg-[#F2F2F0] border-white'
          }`}
          style={{
            transform: `translate3d(${mouseOffset.x * 0.9}px, ${mouseOffset.y * 1.1}px, 0)`,
          }}
        >
          {isContactSheet && (
            <>
              <div className="absolute inset-x-0 top-0 py-1 px-2.5 bg-black/95 flex items-center justify-between font-mono text-[11px] text-[#E5A93C] font-semibold uppercase tracking-wider z-20 border-b border-[#E5A93C]/50 pointer-events-none">
                <span>CONTAX 645</span>
                <span>{activeStory.index} ▷</span>
              </div>
              <div className="absolute inset-2 border-2 border-dashed border-[#E5A93C] z-30 pointer-events-none flex flex-col justify-end p-1.5">
                <span className="self-end text-[11px] font-mono font-bold tracking-widest bg-[#E5A93C] text-[#0A0A09] px-2 py-0.5">
                  ★ SELECT
                </span>
              </div>
            </>
          )}

          <img
            src={activeStory.images.veilPortrait}
            alt={`${activeStory.couple} bridal portrait`}
            className={`w-full h-full object-cover object-center contrast-105 transition-all duration-500 group-hover:scale-105 ${
              isTransitioning ? 'opacity-35 scale-102' : 'opacity-100 scale-100'
            }`}
          />
          <div className="absolute bottom-3 right-3 w-7 h-7 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm z-30">
            <Expand className="w-3.5 h-3.5 text-[#111110]" />
          </div>
        </div>

        {/* HERO 4: Bottom-Right Landscape Action Shot */}
        <div
          data-cursor="Atmosphere"
          data-loupe-src={activeStory.images.warmReception}
          onClick={() => {
            soundEngine.playShutter();
            onOpenStoryDetail(activeStory);
          }}
          className={`hero-print-reveal absolute left-[61.5%] bottom-[0.5%] w-[20%] max-w-[290px] aspect-[16/10] z-30 shadow-[0_18px_44px_rgba(0,0,0,0.18)] overflow-hidden cursor-pointer group transition-all duration-500 hover:scale-[1.01] ${
            isContactSheet ? 'bg-black p-1 border-2 border-[#E5A93C]' : 'bg-[#F2F2F0]'
          }`}
          style={{
            transform: `translate3d(${mouseOffset.x * 0.5}px, ${mouseOffset.y * 0.6}px, 0)`,
          }}
        >
          <img
            src={activeStory.images.warmReception}
            alt={`${activeStory.couple} reception celebration`}
            className={`w-full h-full object-cover object-center transition-all duration-500 group-hover:scale-105 ${
              isTransitioning ? 'opacity-35 scale-98' : 'opacity-100 scale-100'
            }`}
          />
        </div>

        {/* RIGHT SIDE EDITORIAL TEXT BLOCK & ACTIONS */}
        <div className="absolute left-[69.5%] right-[2%] top-[27%] z-30 text-left">
          <h2
            className={`hero-copy-reveal font-sans-clean font-normal text-[clamp(1.35rem,2vw,2rem)] leading-[1.2] tracking-[-0.015em] transition-colors duration-700 ${
              isContactSheet ? 'text-white' : 'text-[#111110]'
            }`}
          >
            Honest, editorial<br />
            wedding documentation.
          </h2>

          <p
            className={`hero-copy-reveal font-editorial italic text-base xl:text-lg mt-2.5 transition-colors duration-700 ${
              isContactSheet ? 'text-[#E5E5E0]' : 'text-[#2B2B29]'
            }`}
          >
            Based in New York — Available Worldwide
          </p>

          <p
            className={`hero-copy-reveal font-sans-clean text-sm mt-1.5 font-medium transition-colors duration-700 ${
              isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'
            }`}
          >
            • Commissions begin at $6,500
          </p>

          <button
            onClick={() => {
              soundEngine.playShutter();
              onOpenInquire();
            }}
            data-cursor="Book"
            className={`hero-copy-reveal mt-5 px-6 py-3.5 text-xs font-sans-clean uppercase tracking-[0.2em] font-semibold flex items-center justify-between gap-4 transition-all cursor-pointer shadow-md group w-fit ${
              isContactSheet
                ? 'bg-[#E5A93C] text-[#0A0A09] hover:bg-white'
                : 'bg-[#111110] text-white hover:bg-black'
            }`}
          >
            <span>BOOK A CONSULTATION</span>
            <span className="text-sm font-bold transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform">↴</span>
          </button>

          <div
            role="button"
            tabIndex={0}
            onClick={() => {
              soundEngine.playClick();
              onOpenStoryDetail(activeStory);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenStoryDetail(activeStory);
              }
            }}
            data-cursor="Archive"
            className={`hero-copy-reveal mt-4 flex items-center gap-3 text-xs font-sans-clean font-medium uppercase tracking-[0.18em] transition-colors cursor-pointer group w-fit ${
              isContactSheet ? 'text-[#E5A93C] hover:text-white' : 'text-[#111110] hover:opacity-70'
            }`}
          >
            <span className={`w-7 h-[1.5px] transition-all group-hover:w-10 ${
              isContactSheet ? 'bg-[#E5A93C]' : 'bg-[#111110]'
            }`} />
            <span>EXPLORE THE STORIES</span>
            <span className="text-sm transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">↗</span>
          </div>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* MOBILE & TABLET ADAPTIVE EDITORIAL ARTBOARD (< 1024px)                    */}
      {/* Sculpted Exhibition Collage — Zero Overlap, Fits Screen Gracefully        */}
      {/* ========================================================================= */}
      <div className="block lg:hidden w-full pt-3 pb-4 my-auto">
        {/* Editorial Masthead */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-7 sm:mb-9">
          <div>
            <span
              className={`font-mono text-xs uppercase tracking-[0.2em] font-semibold block mb-2 ${
                isContactSheet ? 'text-[#E5A93C]' : 'text-[#4A4A46]'
              }`}
            >
              {activeStory.index} — {activeStory.couple}
            </span>
            <h1
              className={`font-display font-medium text-[clamp(2.45rem,12.8vw,5.4rem)] leading-[0.88] tracking-[-0.035em] uppercase ${
                isContactSheet ? 'text-white' : 'text-[#111110]'
              }`}
            >
              ELIZA VANCE
            </h1>
          </div>

          <div className="md:max-w-xs space-y-2">
            <h2 className="font-sans-clean font-normal text-lg sm:text-xl leading-snug">
              Honest, editorial wedding documentation.
            </h2>
            <p className={`font-editorial italic text-base ${isContactSheet ? 'text-[#E5E5E0]' : 'text-[#2B2B29]'}`}>
              Based in New York — Available Worldwide
            </p>
            <p className={`font-sans-clean text-sm font-medium ${isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'}`}>
              • Commissions begin at $6,500
            </p>
          </div>
        </div>

        {/* Sculpted Overlapping Print Showcase */}
        <div className="relative pb-10 sm:pb-12 mb-5">
          {/* Primary Landscape Centerpiece */}
          <div
            onClick={() => {
              soundEngine.playShutter();
              onOpenStoryDetail(activeStory);
            }}
            className={`relative w-[90%] sm:w-[82%] aspect-[16/11] overflow-hidden shadow-xl cursor-pointer ${
              isContactSheet ? 'bg-black p-1.5 border-2 border-[#E5A93C]' : 'bg-[#F2F2F0]'
            }`}
          >
            {isContactSheet && (
              <div className="absolute inset-x-0 top-0 py-1 px-3 bg-black/90 flex items-center justify-between font-mono text-[11px] text-[#E5A93C] font-semibold uppercase tracking-wider z-20">
                <span>PORTRA 400</span>
                <span>{activeStory.index} ▷</span>
              </div>
            )}
            <img
              src={activeStory.images.mainLaughing}
              alt={activeStory.couple}
              fetchPriority="high"
              className={`w-full h-full object-cover object-[center_20%] transition-opacity duration-300 ${
                isTransitioning ? 'opacity-40' : 'opacity-100'
              }`}
            />
          </div>

          {/* Overlapping Right Vertical Bridal Portrait */}
          <div
            onClick={() => {
              soundEngine.playShutter();
              onOpenStoryDetail(activeStory);
            }}
            className={`absolute right-0 bottom-0 w-[34%] sm:w-[27%] max-w-[190px] aspect-[3/4] overflow-hidden shadow-2xl cursor-pointer border-2 ${
              isContactSheet ? 'bg-black border-[#E5A93C] p-1' : 'bg-white border-white'
            }`}
          >
            {isContactSheet && (
              <span className="absolute bottom-1.5 right-1.5 z-20 px-1.5 py-0.5 text-[10px] font-mono font-bold bg-[#E5A93C] text-[#0A0A09]">
                ★ SELECT
              </span>
            )}
            <img
              src={activeStory.images.veilPortrait}
              alt={`${activeStory.couple} bridal portrait`}
              className={`w-full h-full object-cover object-center transition-opacity duration-300 ${
                isTransitioning ? 'opacity-40' : 'opacity-100'
              }`}
            />
          </div>
        </div>

        {/* Supporting Twin Strip + Compact CTAs */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div
            onClick={() => {
              soundEngine.playShutter();
              onOpenStoryDetail(activeStory);
            }}
            className={`aspect-[16/10] overflow-hidden shadow-md cursor-pointer ${
              isContactSheet ? 'bg-black border border-white/15' : 'bg-[#F2F2F0]'
            }`}
          >
            <img
              src={sideLeftImg}
              alt={`${activeStory.couple} architectural study`}
              className="w-full h-full object-cover contrast-105"
            />
          </div>

          <div
            onClick={() => {
              soundEngine.playShutter();
              onOpenStoryDetail(activeStory);
            }}
            className={`aspect-[16/10] overflow-hidden shadow-md cursor-pointer ${
              isContactSheet ? 'bg-black border border-white/15' : 'bg-[#F2F2F0]'
            }`}
          >
            <img
              src={activeStory.images.warmReception}
              alt={`${activeStory.couple} reception`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => {
              soundEngine.playShutter();
              onOpenInquire();
            }}
            className={`flex-1 sm:flex-none px-6 py-3.5 text-xs font-sans-clean uppercase tracking-[0.18em] font-bold flex items-center justify-center gap-2 cursor-pointer ${
              isContactSheet ? 'bg-[#E5A93C] text-[#0A0A09]' : 'bg-[#111110] text-white'
            }`}
          >
            <span>BOOK A CONSULTATION</span>
            <span>↴</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playClick();
              onOpenStoryDetail(activeStory);
            }}
            className={`py-3 px-1 text-xs font-sans-clean font-semibold uppercase tracking-[0.16em] flex items-center gap-2 cursor-pointer ${
              isContactSheet ? 'text-[#E5A93C]' : 'text-[#111110]'
            }`}
          >
            <span>EXPLORE STORIES</span>
            <span>↗</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SOLID FOOTER CONTROLS & VENUE                                             */}
      {/* ========================================================================= */}
      <div className={`mt-auto pt-4 pb-2 w-full max-w-[1720px] mx-auto px-0 sm:px-4 lg:px-6 flex items-center justify-between gap-4 text-xs sm:text-[13px] tracking-[0.16em] uppercase font-sans-clean font-medium transition-colors duration-700 ${
        isContactSheet ? 'text-[#E5E5E0]' : 'text-[#2B2B29]'
      }`}>
        
        {/* Left: VENUE & LOCATION */}
        <div className="flex items-center gap-2.5 min-w-0">
          <span className={`hidden sm:inline-block w-10 h-[1.5px] shrink-0 ${isContactSheet ? 'bg-[#E5A93C]' : 'bg-[#111110]'}`} />
          <span className="truncate">
            {activeStory.location.toUpperCase()}
          </span>
        </div>

        {/* Right: Slider Controls */}
        <div className="flex items-center gap-4 sm:gap-6 shrink-0">
          <div className={`hidden sm:block w-20 lg:w-28 h-[2px] rounded-full overflow-hidden ${
            isContactSheet ? 'bg-white/20' : 'bg-black/15'
          }`}>
            <div
              className={`h-full transition-all duration-500 ease-out rounded-full ${
                isContactSheet ? 'bg-[#E5A93C]' : 'bg-[#111110]'
              }`}
              style={{
                width: `${((currentIndex + 1) / totalStories) * 100}%`,
              }}
            />
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={prevSlide}
              data-cursor="Prev"
              className="p-2 hover:opacity-60 transition-opacity cursor-pointer transform hover:-translate-x-0.5 text-base"
              aria-label="Previous story"
            >
              ←
            </button>

            <div className={`flex items-center gap-1.5 font-sans-clean text-xs sm:text-sm tracking-[0.18em] font-semibold ${
              isContactSheet ? 'text-white' : 'text-[#111110]'
            }`}>
              <span className="tabular-nums">{activeStory.index}</span>
              <span className="opacity-40 font-light">/</span>
              <span className="opacity-75 tabular-nums">{String(totalStories).padStart(2, '0')}</span>
            </div>

            <button
              onClick={nextSlide}
              data-cursor="Next"
              className="p-2 hover:opacity-60 transition-opacity cursor-pointer transform hover:translate-x-0.5 text-base"
              aria-label="Next story"
            >
              →
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
