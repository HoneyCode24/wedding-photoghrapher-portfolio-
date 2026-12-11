import React, { useState, useEffect } from 'react';
import { X, Camera, MapPin, Calendar, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import type { Story } from '../data/stories';
import { useDarkroom } from '../context/useDarkroom';
import { soundEngine } from '../utils/audio';

interface StoryModalProps {
  story: Story | null;
  onClose: () => void;
  onInquire: (coupleName?: string) => void;
}

export const StoryModal: React.FC<StoryModalProps> = ({
  story,
  onClose,
  onInquire,
}) => {
  const { isContactSheet } = useDarkroom();
  const [activeLightbox, setActiveLightbox] = useState<{ storyId: string; index: number } | null>(null);
  const lightboxIndex =
    story && activeLightbox?.storyId === story.id ? activeLightbox.index : null;

  useEffect(() => {
    if (!story) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) {
          setActiveLightbox(null);
        } else {
          onClose();
        }
      } else if (lightboxIndex !== null) {
        if (e.key === 'ArrowRight') {
          soundEngine.playTick();
          setActiveLightbox({ storyId: story.id, index: (lightboxIndex + 1) % story.gallery.length });
        } else if (e.key === 'ArrowLeft') {
          soundEngine.playTick();
          setActiveLightbox({
            storyId: story.id,
            index: (lightboxIndex - 1 + story.gallery.length) % story.gallery.length,
          });
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [story, lightboxIndex, onClose]);

  if (!story) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Story Monograph: ${story.couple}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 overflow-y-auto"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0A0A09]/80 backdrop-blur-md transition-opacity duration-500 animate-in fade-in"
        onClick={onClose}
      />

      {/* Container */}
      <div
        className={`relative z-10 w-full max-w-5xl shadow-2xl p-5 sm:p-10 md:p-12 max-h-[94dvh] overflow-y-auto animate-in zoom-in-95 border transition-colors duration-500 ${
          isContactSheet
            ? 'bg-[#0A0A09] text-white border-white/20'
            : 'bg-white text-[#111110] border-[#111110]/20'
        }`}
      >
        
        {/* Top bar */}
        <div
          className={`flex items-center justify-between pb-6 border-b ${
            isContactSheet ? 'border-white/15' : 'border-[#111110]/15'
          }`}
        >
          <div className="flex items-center gap-3">
            <span
              className={`font-mono text-xs font-bold tracking-widest px-2.5 py-1 ${
                isContactSheet ? 'bg-[#E5A93C] text-[#0A0A09]' : 'bg-[#111110] text-white'
              }`}
            >
              STORY {story.index}
            </span>
            <span className="opacity-40">/</span>
            <span
              className={`font-sans-clean text-xs sm:text-sm tracking-widest uppercase font-medium ${
                isContactSheet ? 'text-[#E5E5E0]' : 'text-[#4A4A46]'
              }`}
            >
              {story.shortLocation}
            </span>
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
            aria-label="Close story gallery"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Story Title & Editorial Intro */}
        <div
          className={`py-8 border-b ${
            isContactSheet ? 'border-white/15' : 'border-[#111110]/15'
          }`}
        >
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-normal leading-tight">
            {story.couple}
          </h2>
          
          <div
            className={`flex flex-wrap items-center gap-6 mt-4 text-sm font-sans-clean ${
              isContactSheet ? 'text-[#E5E5E0]' : 'text-[#2B2B29]'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              {story.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {story.season}
            </span>
            <span className="flex items-center gap-1.5 font-mono text-xs sm:text-sm">
              <Camera className="w-4 h-4" />
              {story.filmStock}
            </span>
          </div>

          <p
            className={`mt-6 text-lg sm:text-xl font-editorial max-w-2xl leading-relaxed italic ${
              isContactSheet ? 'text-[#E5E5E0]' : 'text-[#2B2B29]'
            }`}
          >
            “{story.description}”
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {story.gallery.map((imgUrl, i) => (
              <div
                key={i}
                data-cursor="Enlarge"
                data-loupe-src={imgUrl}
                onClick={() => {
                  soundEngine.playShutter();
                  setActiveLightbox({ storyId: story.id, index: i });
                }}
                className={`relative overflow-hidden group shadow-sm cursor-pointer border ${
                  isContactSheet ? 'bg-black border-white/15' : 'bg-[#F2F2F0] border-black/10'
                } ${i === 0 ? 'sm:col-span-2 aspect-[16/10]' : 'aspect-[4/5]'}`}
              >
                <img
                  src={imgUrl}
                  alt={`${story.couple} frame ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div
          className={`pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 ${
            isContactSheet ? 'border-white/15' : 'border-[#111110]/15'
          }`}
        >
          <span
            className={`text-sm tracking-wider uppercase font-sans-clean font-medium ${
              isContactSheet ? 'text-[#E5E5E0]' : 'text-[#2B2B29]'
            }`}
          >
            Inspired by this celebration?
          </span>
          <button
            onClick={() => {
              soundEngine.playShutter();
              const couple = story.couple;
              onClose();
              onInquire(couple);
            }}
            data-cursor="Inquire"
            className={`px-8 py-3.5 text-xs font-sans-clean uppercase tracking-[0.2em] font-bold transition-colors cursor-pointer ${
              isContactSheet
                ? 'bg-[#E5A93C] text-[#0A0A09] hover:bg-white'
                : 'bg-[#111110] text-white hover:bg-black'
            }`}
          >
            Inquire About Your Date
          </button>
        </div>

      </div>

      {/* Inner Full-Resolution Print Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4 sm:p-10 animate-fade-in"
          onClick={() => setActiveLightbox(null)}
        >
          <button
            onClick={() => setActiveLightbox(null)}
            data-cursor="Close"
            aria-label="Close enlarged photograph"
            className="absolute top-6 right-6 p-2.5 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              soundEngine.playTick();
              setActiveLightbox({
                storyId: story.id,
                index: (lightboxIndex - 1 + story.gallery.length) % story.gallery.length,
              });
            }}
            data-cursor="Prev"
            aria-label="Previous photograph"
            className="absolute left-3 sm:left-8 p-2.5 sm:p-3 rounded-full bg-black/80 border border-white/25 text-white hover:bg-[#E5A93C] hover:text-[#0A0A09] transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            className="max-w-5xl max-h-[82dvh] overflow-hidden border border-white/20 shadow-2xl"
            data-loupe-src={story.gallery[lightboxIndex]}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={story.gallery[lightboxIndex]}
              alt={`${story.couple} master print ${lightboxIndex + 1}`}
              className="max-h-[78dvh] w-auto object-contain"
            />
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              soundEngine.playTick();
              setActiveLightbox({
                storyId: story.id,
                index: (lightboxIndex + 1) % story.gallery.length,
              });
            }}
            data-cursor="Next"
            aria-label="Next photograph"
            className="absolute right-3 sm:right-8 p-2.5 sm:p-3 rounded-full bg-black/80 border border-white/25 text-white hover:bg-[#E5A93C] hover:text-[#0A0A09] transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-xs sm:text-sm tracking-widest text-white uppercase">
            {story.couple} · Plate {String(lightboxIndex + 1).padStart(2, '0')} / {String(story.gallery.length).padStart(2, '0')}
          </div>
        </div>
      )}
    </div>
  );
};
