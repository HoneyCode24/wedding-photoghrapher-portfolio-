import React, { useState, useEffect } from 'react';
import { Menu, X, Film } from 'lucide-react';
import { soundEngine } from '../utils/audio';
import { useDarkroom } from '../context/useDarkroom';
import { scrollToTarget } from '../utils/scroll';

interface NavbarProps {
  onOpenStories: () => void;
  onOpenInquire: () => void;
  storiesCount: number;
  currentCouple?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenStories,
  onOpenInquire,
  currentCouple = 'Clara & Julian',
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const { isContactSheet, toggleContactSheet } = useDarkroom();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleAudio = () => {
    const active = soundEngine.toggle();
    setIsAudioPlaying(active);
  };

  const handleAnchorNav = (e: React.MouseEvent<HTMLAnchorElement>, selector: string) => {
    e.preventDefault();
    soundEngine.playClick();
    setMobileMenuOpen(false);
    scrollToTarget(selector);
  };

  const textColor = isContactSheet ? 'text-white' : 'text-[#111110]';
  const dividerColor = isContactSheet ? 'bg-white/20' : 'bg-[#111110]/20';

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? isContactSheet
            ? 'bg-[#0A0A09]/95 backdrop-blur-md py-3.5 sm:py-4 border-b border-white/15 shadow-[0_4px_24px_rgba(0,0,0,0.6)]'
            : 'bg-white/95 backdrop-blur-md py-3.5 sm:py-4 border-b border-[#111110]/15 shadow-[0_4px_24px_rgba(0,0,0,0.04)]'
          : 'bg-transparent py-4 sm:py-5 lg:py-7'
      }`}
    >
      <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-14 flex items-center justify-between gap-3">
        
        {/* Left: Anchored Studio Brand + Active Feature Indicator */}
        <div className="flex items-center gap-4 lg:gap-6 shrink-0">
          <button
            onClick={() => {
              soundEngine.playClick();
              setMobileMenuOpen(false);
              scrollToTarget(0);
            }}
            data-cursor="Home"
            className={`font-display text-[15px] sm:text-lg tracking-[0.12em] uppercase font-medium hover:opacity-70 transition-opacity cursor-pointer whitespace-nowrap ${textColor}`}
          >
            ELIZA VANCE
          </button>
          <div className={`hidden xl:block w-8 h-[1px] ${dividerColor}`} />
          <span
            className={`hidden xl:inline-block font-mono text-xs tracking-[0.16em] uppercase whitespace-nowrap ${
              isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'
            }`}
          >
            FOLIO: {currentCouple}
          </span>
        </div>

        {/* Center Navigation (Reveals cleanly at lg 1024px+ so tablets never crowd) */}
        <nav className={`hidden lg:flex items-center gap-6 xl:gap-8 text-xs tracking-[0.16em] xl:tracking-[0.18em] uppercase font-sans-clean font-medium ${textColor}`}>
          <button
            onClick={() => {
              soundEngine.playClick();
              onOpenStories();
            }}
            data-cursor="Archive"
            className="flex items-center gap-1.5 hover:opacity-60 transition-opacity cursor-pointer whitespace-nowrap"
          >
            <span>STORIES</span>
            <span className="text-xs transform translate-y-[-1px]">∨</span>
          </button>
          
          <a
            href="#approach"
            onClick={(e) => handleAnchorNav(e, '#approach')}
            data-cursor="Manifesto"
            className="hover:opacity-60 transition-opacity whitespace-nowrap"
          >
            APPROACH
          </a>

          <a
            href="#gallery"
            onClick={(e) => handleAnchorNav(e, '#gallery')}
            data-cursor="Folio"
            className="hover:opacity-60 transition-opacity whitespace-nowrap"
          >
            FOLIO
          </a>

          <a
            href="#motion"
            onClick={(e) => handleAnchorNav(e, '#motion')}
            data-cursor="Motion"
            className="hover:opacity-60 transition-opacity whitespace-nowrap"
          >
            MOTION
          </a>

          <a
            href="#commissions"
            onClick={(e) => handleAnchorNav(e, '#commissions')}
            data-cursor="Investment"
            className="hover:opacity-60 transition-opacity whitespace-nowrap"
          >
            COMMISSIONS
          </a>
        </nav>

        {/* Right Controls (Desktop 1024px+) */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-5 shrink-0">
          
          <button
            onClick={() => {
              soundEngine.playClick();
              toggleContactSheet();
            }}
            data-cursor={isContactSheet ? 'Daylight' : 'Darkroom'}
            title="Toggle 35mm Darkroom Mode"
            aria-label="Toggle 35mm Darkroom Mode"
            className={`px-3 py-1.5 rounded-full border text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
              isContactSheet
                ? 'bg-[#E5A93C] text-[#0A0A09] border-[#E5A93C] font-bold'
                : 'border-[#111110]/25 text-[#111110] hover:bg-[#111110] hover:text-white'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            <span>{isContactSheet ? 'DARKROOM' : '35MM'}</span>
          </button>

          <button
            onClick={toggleAudio}
            data-cursor={isAudioPlaying ? 'Mute' : 'Sound'}
            className={`flex items-center gap-2 text-xs tracking-[0.18em] uppercase font-sans-clean font-medium hover:opacity-60 transition-opacity cursor-pointer whitespace-nowrap ${textColor}`}
          >
            <span className={`text-sm font-mono tracking-tighter ${isAudioPlaying ? 'text-[#E5A93C] animate-pulse' : ''}`}>
              ılı|
            </span>
            <span>SOUND</span>
          </button>

          <span className={`font-light opacity-30 ${textColor}`}>|</span>

          <button
            onClick={() => {
              soundEngine.playShutter();
              onOpenInquire();
            }}
            data-cursor="Book"
            className={`px-4 py-2 text-xs tracking-[0.18em] uppercase font-sans-clean font-semibold transition-all cursor-pointer whitespace-nowrap ${
              isContactSheet
                ? 'bg-[#E5A93C] text-[#0A0A09] hover:bg-white'
                : 'bg-[#111110] text-white hover:bg-black'
            }`}
          >
            INQUIRE +
          </button>
        </div>

        {/* Mobile & Tablet Controls (< 1024px) */}
        <div className="flex lg:hidden items-center gap-2.5 sm:gap-3.5 shrink-0">
          <button
            onClick={() => {
              soundEngine.playClick();
              toggleContactSheet();
            }}
            className={`px-2.5 py-1.5 rounded-full border text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 cursor-pointer ${
              isContactSheet
                ? 'bg-[#E5A93C] border-[#E5A93C] text-[#0A0A09] font-bold'
                : 'border-[#111110]/25 text-[#111110]'
            }`}
            aria-label="Toggle Darkroom"
          >
            <Film className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isContactSheet ? 'DARKROOM' : '35MM'}</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playShutter();
              setMobileMenuOpen(false);
              onOpenInquire();
            }}
            className={`px-3 py-1.5 text-xs tracking-[0.14em] uppercase font-sans-clean font-semibold cursor-pointer whitespace-nowrap ${
              isContactSheet ? 'bg-[#E5A93C] text-[#0A0A09]' : 'bg-[#111110] text-white'
            }`}
          >
            Inquire +
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-1.5 cursor-pointer ${textColor}`}
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Menu Drawer (< 1024px) */}
      {mobileMenuOpen && (
        <div
          className={`lg:hidden fixed inset-x-0 top-full max-h-[calc(100dvh-64px)] overflow-y-auto border-b shadow-2xl px-6 py-7 flex flex-col gap-6 animate-in slide-in-from-top-4 ${
            isContactSheet
              ? 'bg-[#0A0A09] text-white border-white/15'
              : 'bg-white text-[#111110] border-[#111110]/15'
          }`}
        >
          <nav className="flex flex-col gap-1 text-sm tracking-[0.2em] uppercase font-sans-clean font-medium">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                soundEngine.playClick();
                onOpenStories();
              }}
              className={`text-left flex items-center justify-between py-3.5 border-b cursor-pointer ${
                isContactSheet ? 'border-white/15' : 'border-[#111110]/15'
              }`}
            >
              <span>STORIES ARCHIVE</span>
              <span>∨</span>
            </button>
            <a
              href="#approach"
              onClick={(e) => handleAnchorNav(e, '#approach')}
              className={`py-3.5 border-b ${isContactSheet ? 'border-white/15' : 'border-[#111110]/15'}`}
            >
              01 — APPROACH
            </a>
            <a
              href="#gallery"
              onClick={(e) => handleAnchorNav(e, '#gallery')}
              className={`py-3.5 border-b ${isContactSheet ? 'border-white/15' : 'border-[#111110]/15'}`}
            >
              02 — CURATED FOLIO
            </a>
            <a
              href="#motion"
              onClick={(e) => handleAnchorNav(e, '#motion')}
              className={`py-3.5 border-b ${isContactSheet ? 'border-white/15' : 'border-[#111110]/15'}`}
            >
              03 — 35MM MOTION REEL
            </a>
            <a
              href="#commissions"
              onClick={(e) => handleAnchorNav(e, '#commissions')}
              className={`py-3.5 border-b ${isContactSheet ? 'border-white/15' : 'border-[#111110]/15'}`}
            >
              04 — COMMISSIONS
            </a>
            <a
              href="#press"
              onClick={(e) => handleAnchorNav(e, '#press')}
              className={`py-3.5 border-b ${isContactSheet ? 'border-white/15' : 'border-[#111110]/15'}`}
            >
              05 — EDITORIAL ACCOLADES
            </a>
          </nav>

          <div className="flex items-center justify-between pt-1">
            <button
              onClick={toggleAudio}
              className={`flex items-center gap-2 text-xs tracking-widest uppercase font-mono cursor-pointer ${
                isContactSheet ? 'text-[#E5E5E0]' : 'text-[#2B2B29]'
              }`}
            >
              <span>Sound:</span>
              <span className={isAudioPlaying ? 'text-[#E5A93C] font-bold' : ''}>
                {isAudioPlaying ? 'Active' : 'Muted'}
              </span>
            </button>

            <button
              onClick={() => {
                soundEngine.playClick();
                toggleContactSheet();
              }}
              className={`px-3.5 py-2 text-xs font-mono tracking-widest uppercase flex items-center gap-1.5 font-semibold cursor-pointer ${
                isContactSheet ? 'bg-[#E5A93C] text-[#0A0A09]' : 'bg-[#111110] text-white'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              <span>{isContactSheet ? 'Darkroom ON' : 'Darkroom OFF'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
