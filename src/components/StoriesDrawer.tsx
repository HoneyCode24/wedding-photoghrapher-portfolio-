import React, { useState, useEffect } from 'react';
import { X, ArrowUpRight, Compass, Camera } from 'lucide-react';
import { STORIES, type Story } from '../data/stories';
import { useDarkroom } from '../context/useDarkroom';
import { soundEngine } from '../utils/audio';

interface StoriesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectStory: (story: Story) => void;
}

export const StoriesDrawer: React.FC<StoriesDrawerProps> = ({
  isOpen,
  onClose,
  onSelectStory,
}) => {
  const { isContactSheet } = useDarkroom();
  const [hoveredStory, setHoveredStory] = useState<Story | null>(STORIES[0]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Stories Archive"
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-500 animate-in fade-in"
        onClick={onClose}
      />

      {/* Slide-over panel */}
      <div
        className={`relative z-10 w-full max-w-4xl h-full shadow-2xl flex flex-col md:flex-row overflow-hidden animate-in slide-in-from-right border-l transition-colors duration-500 ${
          isContactSheet
            ? 'bg-[#0A0A09] text-white border-white/15'
            : 'bg-white text-[#111110] border-[#111110]/15'
        }`}
      >
        
        {/* Left column: Preview image */}
        <div className="hidden md:block w-5/12 h-full bg-[#0A0A09] relative overflow-hidden">
          {hoveredStory && (
            <div className="w-full h-full relative" data-loupe-src={hoveredStory.images.veilPortrait}>
              <img
                src={hoveredStory.images.veilPortrait}
                alt={hoveredStory.couple}
                className="w-full h-full object-cover opacity-90 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30" />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <span className="text-xs tracking-[0.2em] uppercase font-mono font-bold text-[#E5A93C]">
                  {hoveredStory.season}
                </span>
                <h4 className="font-display text-3xl font-normal mt-1.5 mb-2">
                  {hoveredStory.couple}
                </h4>
                <p className="text-sm text-white/90 font-sans-clean flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#E5A93C]" />
                  {hoveredStory.location}
                </p>
                <p className="text-xs text-[#E5E5E0] font-mono mt-3 flex items-center gap-2">
                  <Camera className="w-3.5 h-3.5 text-white/70" />
                  {hoveredStory.filmStock}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right column: List of stories */}
        <div className="w-full md:w-7/12 h-full flex flex-col justify-between p-6 sm:p-10 lg:p-12 overflow-y-auto">
          
          {/* Header */}
          <div
            className={`flex items-center justify-between pb-6 border-b ${
              isContactSheet ? 'border-white/15' : 'border-[#111110]/15'
            }`}
          >
            <div>
              <span
                className={`text-xs tracking-[0.2em] uppercase font-mono font-bold block ${
                  isContactSheet ? 'text-[#E5A93C]' : 'text-[#111110]'
                }`}
              >
                The Archive
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-normal mt-1">
                Selected Love Stories
              </h2>
            </div>
            <button
              onClick={() => {
                soundEngine.playClick();
                onClose();
              }}
              data-cursor="Close"
              className={`p-2 -mr-2 transition-colors rounded-full cursor-pointer ${
                isContactSheet
                  ? 'text-white hover:bg-white/10'
                  : 'text-[#111110] hover:bg-black/5'
              }`}
              aria-label="Close stories drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Stories List */}
          <div className={`divide-y my-6 ${isContactSheet ? 'divide-white/15' : 'divide-[#111110]/15'}`}>
            {STORIES.map((story) => (
              <div
                key={story.id}
                onMouseEnter={() => {
                  soundEngine.playTick();
                  setHoveredStory(story);
                }}
                onClick={() => {
                  soundEngine.playShutter();
                  onSelectStory(story);
                  onClose();
                }}
                data-cursor="Open"
                className="py-5 sm:py-6 group cursor-pointer flex items-center justify-between transition-all duration-300 hover:pl-2"
              >
                <div className="flex items-baseline gap-4 sm:gap-6">
                  <span
                    className={`font-mono text-xs sm:text-sm font-bold tracking-widest ${
                      isContactSheet ? 'text-[#E5A93C]' : 'text-[#4A4A46]'
                    }`}
                  >
                    {story.index}
                  </span>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl transition-colors flex items-center gap-2">
                      <span>{story.couple}</span>
                    </h3>
                    <p
                      className={`font-sans-clean text-sm mt-1 tracking-wide ${
                        isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'
                      }`}
                    >
                      {story.shortLocation} — {story.season}
                    </p>
                  </div>
                </div>

                <div
                  className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 ${
                    isContactSheet
                      ? 'border-white/25 group-hover:border-[#E5A93C] group-hover:bg-[#E5A93C] group-hover:text-[#0A0A09]'
                      : 'border-[#111110]/25 group-hover:border-[#111110] group-hover:bg-[#111110] group-hover:text-white'
                  }`}
                >
                  <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            ))}
          </div>

          {/* Footer note */}
          <div
            className={`pt-6 border-t flex items-center justify-between text-xs font-mono ${
              isContactSheet ? 'border-white/15 text-[#B8B8B2]' : 'border-[#111110]/15 text-[#4A4A46]'
            }`}
          >
            <span>{STORIES.length} Documented Experiences</span>
            <span className="tracking-widest uppercase">New York · Worldwide</span>
          </div>

        </div>
      </div>
    </div>
  );
};
