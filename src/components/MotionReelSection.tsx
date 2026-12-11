import React, { useState, useEffect } from 'react';
import { Film, Play, Pause, ArrowUpRight, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useDarkroom } from '../context/useDarkroom';
import { soundEngine } from '../utils/audio';
import { FilmStripMarquee, type FilmStripFrameItem } from './FilmStripMarquee';
import { DEFAULT_FILM_FRAMES } from '../data/filmStripFrames';

interface MotionReelSectionProps {
  onOpenInquire?: (note?: string) => void;
}

export const MotionReelSection: React.FC<MotionReelSectionProps> = ({ onOpenInquire }) => {
  const { isContactSheet } = useDarkroom();

  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speed, setSpeed] = useState<number>(36);
  const [isGateWeaveOn, setIsGateWeaveOn] = useState<boolean>(true);

  const [activeModalFrame, setActiveModalFrame] = useState<{
    index: number;
    frame: FilmStripFrameItem;
  } | null>(null);

  useEffect(() => {
    if (!activeModalFrame) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModalFrame(null);
      } else if (e.key === 'ArrowRight') {
        const nextIdx = (activeModalFrame.index + 1) % DEFAULT_FILM_FRAMES.length;
        soundEngine.playTick();
        setActiveModalFrame({ index: nextIdx, frame: DEFAULT_FILM_FRAMES[nextIdx] });
      } else if (e.key === 'ArrowLeft') {
        const prevIdx =
          (activeModalFrame.index - 1 + DEFAULT_FILM_FRAMES.length) % DEFAULT_FILM_FRAMES.length;
        soundEngine.playTick();
        setActiveModalFrame({ index: prevIdx, frame: DEFAULT_FILM_FRAMES[prevIdx] });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModalFrame]);

  return (
    <section
      id="motion"
      className={`relative w-full py-16 sm:py-28 lg:py-36 px-0 transition-colors duration-700 border-t overflow-hidden ${
        isContactSheet
          ? 'bg-[#0A0A09] text-white border-white/15'
          : 'bg-white text-[#111110] border-[#111110]/15'
      }`}
    >
      {/* 1. SECTION HUD HEADER */}
      <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 mb-8">
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b transition-colors duration-700 ${
            isContactSheet ? 'border-white/15' : 'border-[#111110]/15'
          }`}
        >
          <div>
            <div
              className={`flex flex-wrap items-center gap-3 text-xs sm:text-sm tracking-[0.18em] uppercase font-sans-clean mb-4 transition-colors ${
                isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'
              }`}
            >
              <span
                className={`px-3 py-1 font-mono text-xs font-bold tracking-[0.2em] flex items-center gap-2 ${
                  isContactSheet ? 'bg-[#E5A93C] text-[#0A0A09]' : 'bg-[#111110] text-white'
                }`}
              >
                <Film className="w-3.5 h-3.5" />
                03 — 35MM FILM STRIP MARQUEE
              </span>
              <span className="opacity-40">/</span>
              <span className="font-medium">CONTINUOUS LEFT-TO-RIGHT ROLL</span>
              <span className="opacity-40">/</span>
              <span className="font-mono text-xs">[ 8 ARCHIVAL FRAMES ]</span>
            </div>

            <h2
              className={`font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight font-normal transition-colors ${
                isContactSheet ? 'text-white' : 'text-[#111110]'
              }`}
            >
              Super 8mm &amp; 35mm{' '}
              <span className="font-editorial italic font-normal">
                Film Ribbon
              </span>
            </h2>
            <p
              className={`font-sans-clean text-base sm:text-[17px] mt-3 max-w-2xl leading-[1.65] transition-colors ${
                isContactSheet ? 'text-[#E5E5E0]' : 'text-[#2B2B29]'
              }`}
            >
              A continuous undulating negative ribbon documented on vintage Contax 645, Leica M6, and 1970s Braun Nizo cameras. Click any frame to inspect the exposure.
            </p>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={() => {
                soundEngine.playClick();
                setIsPlaying(!isPlaying);
              }}
              data-cursor={isPlaying ? 'Pause' : 'Play'}
              className={`px-5 py-2.5 text-xs font-mono uppercase tracking-[0.16em] transition-all duration-300 cursor-pointer border flex items-center gap-2 font-bold ${
                isPlaying
                  ? isContactSheet
                    ? 'bg-[#E5A93C] text-[#0A0A09] border-[#E5A93C]'
                    : 'bg-[#111110] text-white border-[#111110]'
                  : isContactSheet
                  ? 'bg-white/10 text-white border-white/25 hover:border-white/50'
                  : 'bg-white text-[#111110] border-[#111110]/30 hover:border-[#111110]'
              }`}
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Play className="w-3.5 h-3.5 fill-current" />
              )}
              <span>{isPlaying ? 'AUTO-ROLLING ON' : 'PAUSED'}</span>
            </button>

            <div
              className={`flex items-center p-1 border text-xs font-mono tracking-wider transition-colors ${
                isContactSheet
                  ? 'border-white/20 bg-white/[0.04]'
                  : 'border-[#111110]/20 bg-white'
              }`}
            >
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setSpeed(36);
                }}
                className={`px-3 py-1.5 transition-colors cursor-pointer ${
                  speed >= 30
                    ? isContactSheet
                      ? 'bg-[#E5A93C] text-[#0A0A09] font-bold'
                      : 'bg-[#111110] text-white font-bold'
                    : isContactSheet
                    ? 'text-[#B8B8B2] hover:text-white'
                    : 'text-[#4A4A46] hover:text-[#111110]'
                }`}
              >
                18 FPS DRIFT
              </button>
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setSpeed(22);
                }}
                className={`px-3 py-1.5 transition-colors cursor-pointer ${
                  speed < 30
                    ? isContactSheet
                      ? 'bg-[#E5A93C] text-[#0A0A09] font-bold'
                      : 'bg-[#111110] text-white font-bold'
                    : isContactSheet
                    ? 'text-[#B8B8B2] hover:text-white'
                    : 'text-[#4A4A46] hover:text-[#111110]'
                }`}
              >
                24 FPS SPEED
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. FILM STRIP MARQUEE STAGE (Pure White in Day / Pure Obsidian in Darkroom) */}
      <div className="relative w-full overflow-hidden">
        <div className="relative z-10 w-full py-4">
          <FilmStripMarquee
            speed={speed}
            isPlaying={isPlaying}
            onSelectImage={(index, frame) => {
              soundEngine.playShutter();
              setActiveModalFrame({ index, frame });
            }}
          />
        </div>
      </div>

      {/* 3. TECHNICAL SPECIFICATIONS & CRAFTSMANSHIP FOOTNOTE */}
      <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 mt-8">
        <div
          className={`p-7 sm:p-9 border transition-colors duration-700 ${
            isContactSheet
              ? 'border-white/15 bg-[#141413]'
              : 'border-[#111110]/15 bg-white'
          }`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 font-mono">
            <div>
              <span
                className={`block text-xs uppercase tracking-widest mb-1.5 font-semibold ${
                  isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'
                }`}
              >
                ANALOG CAMERAS
              </span>
              <span
                className={`text-sm sm:text-base font-medium block ${isContactSheet ? 'text-white' : 'text-[#111110]'}`}
              >
                Contax 645 &amp; Braun Nizo S800
              </span>
              <span
                className={`text-xs block mt-1 ${isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'}`}
              >
                Zeiss Planar 80mm f/2 · Cine Zoom
              </span>
            </div>

            <div>
              <span
                className={`block text-xs uppercase tracking-widest mb-1.5 font-semibold ${
                  isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'
                }`}
              >
                FILM EMULSIONS
              </span>
              <span className={`text-sm sm:text-base font-bold block ${isContactSheet ? 'text-[#E5A93C]' : 'text-[#111110]'}`}>
                Kodak Vision3 50D / 500T
              </span>
              <span
                className={`text-xs block mt-1 ${isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'}`}
              >
                True Chemical Color Negative
              </span>
            </div>

            <div>
              <span
                className={`block text-xs uppercase tracking-widest mb-1.5 font-semibold ${
                  isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'
                }`}
              >
                PROCESSING
              </span>
              <span
                className={`text-sm sm:text-base font-medium block ${isContactSheet ? 'text-white' : 'text-[#111110]'}`}
              >
                ECN-2 Darkroom Chemistry
              </span>
              <span
                className={`text-xs block mt-1 ${isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'}`}
              >
                Bespoke Motion Lab London
              </span>
            </div>

            <div>
              <span
                className={`block text-xs uppercase tracking-widest mb-1.5 font-semibold ${
                  isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'
                }`}
              >
                COMMISSIONING
              </span>
              <button
                onClick={() => {
                  soundEngine.playShutter();
                  if (onOpenInquire) onOpenInquire('Super 8mm & 35mm Motion Coverage');
                }}
                className={`text-sm sm:text-base font-bold flex items-center gap-1.5 transition-colors cursor-pointer group ${
                  isContactSheet
                    ? 'text-[#E5A93C] hover:text-white'
                    : 'text-[#111110] hover:underline'
                }`}
              >
                <span>Add Film to Wedding</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <span
                className={`text-xs block mt-1 ${isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'}`}
              >
                Limited to 18 commissions / year
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 4. LIGHTBOX MODAL FOR CLICKED FRAME */}
      {activeModalFrame && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Film Frame ${activeModalFrame.index + 1}: ${activeModalFrame.frame.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-xl animate-fade-in"
          onClick={() => setActiveModalFrame(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[92dvh] overflow-y-auto bg-[#0A0A09] border border-white/20 shadow-2xl animate-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-white/15 bg-black/50">
              <div className="flex items-center gap-3 text-xs sm:text-sm font-mono uppercase tracking-widest text-[#E5E5E0]">
                <span className="text-[#E5A93C] font-bold">
                  FRAME 0{activeModalFrame.index + 1} / 0{DEFAULT_FILM_FRAMES.length}
                </span>
                <span className="hidden sm:inline text-white/30">/</span>
                <span className="hidden sm:inline">{activeModalFrame.frame.film || 'KODAK VISION3 50D'}</span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    setIsGateWeaveOn((prev) => !prev);
                  }}
                  className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider border cursor-pointer transition-colors font-semibold ${
                    isGateWeaveOn
                      ? 'border-[#E5A93C] bg-[#E5A93C] text-[#0A0A09]'
                      : 'border-white/20 text-[#B8B8B2] hover:text-white'
                  }`}
                >
                  Gate Weave: {isGateWeaveOn ? 'ON' : 'OFF'}
                </button>

                <button
                  onClick={() => setActiveModalFrame(null)}
                  data-cursor="Close"
                  className="p-1.5 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
                  aria-label="Close frame inspector"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Photo Body */}
            <div className="relative aspect-[3/2] w-full max-h-[65vh] bg-black overflow-hidden flex items-center justify-center group">
              <img
                src={activeModalFrame.frame.src}
                alt={activeModalFrame.frame.couple || activeModalFrame.frame.title}
                className={`w-full h-full object-cover ${isGateWeaveOn ? 'animate-gate-weave' : ''}`}
              />
              <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_60%,rgba(0,0,0,0.45)_100%)]" />

              <button
                onClick={() => {
                  const prevIdx =
                    (activeModalFrame.index - 1 + DEFAULT_FILM_FRAMES.length) %
                    DEFAULT_FILM_FRAMES.length;
                  soundEngine.playTick();
                  setActiveModalFrame({ index: prevIdx, frame: DEFAULT_FILM_FRAMES[prevIdx] });
                }}
                data-cursor="Prev"
                aria-label="Previous film frame"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-white/25 text-white flex items-center justify-center hover:bg-[#E5A93C] hover:text-[#0A0A09] hover:border-[#E5A93C] transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={() => {
                  const nextIdx = (activeModalFrame.index + 1) % DEFAULT_FILM_FRAMES.length;
                  soundEngine.playTick();
                  setActiveModalFrame({ index: nextIdx, frame: DEFAULT_FILM_FRAMES[nextIdx] });
                }}
                data-cursor="Next"
                aria-label="Next film frame"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-white/25 text-white flex items-center justify-center hover:bg-[#E5A93C] hover:text-[#0A0A09] hover:border-[#E5A93C] transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Footer Metadata & CTA */}
            <div className="p-5 sm:p-7 bg-[#0A0A09] flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/15">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl text-white font-normal">
                  {activeModalFrame.frame.couple || activeModalFrame.frame.title}
                </h3>
                <p className="font-mono text-xs sm:text-sm text-[#B8B8B2] mt-1">
                  {activeModalFrame.frame.title} · {activeModalFrame.frame.location || 'Curated Archival Negative'}
                </p>
              </div>

              <button
                onClick={() => {
                  const note = `Super 8mm Film Aesthetic (${activeModalFrame.frame.couple || activeModalFrame.frame.title})`;
                  soundEngine.playShutter();
                  setActiveModalFrame(null);
                  if (onOpenInquire) onOpenInquire(note);
                }}
                data-cursor="Inquire"
                className="px-6 py-3.5 bg-[#E5A93C] text-[#0A0A09] hover:bg-white transition-all duration-300 font-sans-clean text-xs uppercase tracking-[0.2em] font-bold flex items-center gap-2 cursor-pointer self-start sm:self-auto"
              >
                <span>Inquire About This Aesthetic</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
