import React, { useState, useRef, useEffect } from 'react';
import { STORIES, type Story } from '../data/stories';
import { ArrowUpRight, Plus, Minus, Film, Compass, ChevronUp, Layers, X } from 'lucide-react';
import { useDarkroom } from '../context/useDarkroom';
import { soundEngine } from '../utils/audio';

interface GallerySectionProps {
  onSelectStory: (story: Story) => void;
}

const coordinates: Record<string, string> = {
  'clara-julian': '40.7061° N, 73.9969° W · DUMBO & TRIBECA',
  'camille-mateo': '45.9622° N, 9.2625° E · VILLA BALBIANO',
  'astrid-soren': '39.7508° N, 2.6468° E · SON MARROIG, DEIÀ',
  'elena-marcus': '51.9868° N, 1.2587° W · THE COTSWOLDS',
  'vivienne-henri': '49.0347° N, 1.9428° E · CHÂTEAU DE VILLETTE',
};

export const GallerySection: React.FC<GallerySectionProps> = ({ onSelectStory }) => {
  const { isContactSheet } = useDarkroom();
  const [activeFilter, setActiveFilter] = useState<'All' | 'Editorial' | 'Destination' | 'Medium Format'>('All');
  const [expandedStoryId, setExpandedStoryId] = useState<string | null>('clara-julian');

  const [hoveredStory, setHoveredStory] = useState<Story | null>(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const [floatingPos, setFloatingPos] = useState({ x: 0, y: 0 });
  const listContainerRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    STORIES.forEach((story) => {
      [story.images.veilPortrait, story.images.mainLaughing, story.images.warmReception].forEach((url) => {
        if (url) {
          const img = new Image();
          img.src = url;
        }
      });
    });
  }, []);

  useEffect(() => {
    let animId: number;
    const updatePosition = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.16;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.16;
      setFloatingPos({
        x: Math.round(currentPos.current.x),
        y: Math.round(currentPos.current.y),
      });
      animId = requestAnimationFrame(updatePosition);
    };
    animId = requestAnimationFrame(updatePosition);
    return () => cancelAnimationFrame(animId);
  }, []);

  const filteredStories = STORIES.filter((s) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Editorial') return s.shortLocation === 'New York' || s.shortLocation === 'Paris' || s.shortLocation === 'Cotswolds';
    if (activeFilter === 'Destination') return s.shortLocation === 'Lake Como' || s.shortLocation === 'Mallorca' || s.shortLocation === 'Paris';
    if (activeFilter === 'Medium Format') return s.filmStock.includes('Contax 645') || s.filmStock.includes('Hasselblad') || s.filmStock.includes('Mamiya');
    return true;
  });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (listContainerRef.current) {
      const rect = listContainerRef.current.getBoundingClientRect();
      targetPos.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    }
  };

  const handleToggleRow = (storyId: string) => {
    soundEngine.playShutter();
    if (expandedStoryId === storyId) {
      setExpandedStoryId(null);
    } else {
      setExpandedStoryId(storyId);
      setHoveredStory(null);

      setTimeout(() => {
        const el = rowRefs.current[storyId];
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top < 80 || rect.bottom > window.innerHeight) {
            el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }
      }, 150);
    }
  };

  return (
    <section
      id="gallery"
      className={`relative w-full py-16 sm:py-28 lg:py-36 px-4 sm:px-8 lg:px-12 transition-colors duration-700 border-t ${
        isContactSheet
          ? 'bg-[#0A0A09] text-white border-white/15'
          : 'bg-white text-[#111110] border-[#111110]/15'
      }`}
    >
      <div className="max-w-[1720px] mx-auto">
        
        {/* 1. SECTION HUD HEADER */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b transition-colors duration-700 ${
            isContactSheet ? 'border-white/15' : 'border-[#111110]/15'
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm tracking-[0.18em] uppercase font-sans-clean mb-4">
              <span
                className={`px-3 py-1 font-mono text-xs font-bold tracking-[0.2em] ${
                  isContactSheet ? 'bg-[#E5A93C] text-[#0A0A09]' : 'bg-[#111110] text-white'
                }`}
              >
                02 — CURATED FOLIO
              </span>
              <span className="opacity-40">/</span>
              <span className={`font-medium ${isContactSheet ? 'text-[#E5E5E0]' : 'text-[#2B2B29]'}`}>
                ARCHIVAL MONOGRAPHS
              </span>
              <span className="opacity-40">/</span>
              <span className={`font-mono text-xs ${isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'}`}>
                [ {filteredStories.length} OF {STORIES.length} CELEBRATIONS ]
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight font-normal">
              Featured <span className="font-editorial italic font-normal">Celebrations</span>
            </h2>
            <p className={`font-sans-clean text-base sm:text-[17px] mt-3 max-w-2xl leading-[1.65] ${
              isContactSheet ? 'text-[#E5E5E0]' : 'text-[#2B2B29]'
            }`}>
              Documented on Medium Format &amp; 35mm film across Europe and the Americas. Hover to preview or select any celebration to open its proof spread.
            </p>
          </div>

          {/* Right Controls: Filter Pills */}
          <div className="flex items-center gap-2 flex-wrap">
            {(['All', 'Editorial', 'Destination', 'Medium Format'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => {
                  soundEngine.playClick();
                  setActiveFilter(filter);
                }}
                data-cursor={filter}
                className={`px-4 py-2.5 text-xs font-sans-clean uppercase tracking-[0.16em] transition-all duration-300 cursor-pointer border ${
                  activeFilter === filter
                    ? isContactSheet
                      ? 'bg-[#E5A93C] text-[#0A0A09] border-[#E5A93C] font-bold'
                      : 'bg-[#111110] text-white border-[#111110] font-semibold'
                    : isContactSheet
                    ? 'bg-transparent text-[#E5E5E0] hover:text-white border-white/20 hover:border-white/50'
                    : 'bg-white text-[#2B2B29] hover:text-[#111110] border-[#111110]/20 hover:border-[#111110]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* 2. ACCORDION MONOGRAPH LIST */}
        <div
          ref={listContainerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoveredStory(null)}
          className="pt-6 relative"
        >
          {/* Table Column Labels Header */}
          <div className={`hidden md:grid grid-cols-12 pb-3 pt-2 border-b text-xs font-mono font-semibold uppercase tracking-widest ${
            isContactSheet ? 'border-white/15 text-[#B8B8B2]' : 'border-[#111110]/15 text-[#4A4A46]'
          }`}>
            <div className="col-span-1">INDEX</div>
            <div className="col-span-4">CELEBRATION</div>
            <div className="col-span-4">LOCATION &amp; VENUE</div>
            <div className="col-span-2">CAMERA FORMAT</div>
            <div className="col-span-1 text-right">FOLIO</div>
          </div>

          {/* Accordion List Rows */}
          <div className={`divide-y ${isContactSheet ? 'divide-white/15' : 'divide-[#111110]/15'}`}>
            {filteredStories.map((story) => {
              const isExpanded = expandedStoryId === story.id;

              return (
                <div
                  key={story.id}
                  ref={(el) => { rowRefs.current[story.id] = el; }}
                  className={`transition-all duration-500 ${
                    isExpanded
                      ? isContactSheet
                        ? 'bg-[#141413] my-3 border border-white/15'
                        : 'bg-white my-3 border-2 border-[#111110]'
                      : ''
                  }`}
                >
                    {/* Row Header */}
                  <div
                    onClick={() => handleToggleRow(story.id)}
                    onMouseEnter={() => {
                      if (!isExpanded) {
                        soundEngine.playClick();
                        setHoveredStory(story);
                      }
                    }}
                    onMouseLeave={() => {
                      setHoveredStory(null);
                    }}
                    data-cursor={isExpanded ? 'Collapse' : 'Expand'}
                    className={`group py-5 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center cursor-pointer transition-all duration-300 px-3.5 sm:px-6 ${
                      isExpanded
                        ? isContactSheet
                          ? 'border-l-4 border-[#E5A93C]'
                          : 'border-l-4 border-[#111110]'
                        : isContactSheet
                        ? 'hover:bg-white/[0.04]'
                        : 'hover:bg-black/[0.02]'
                    }`}
                  >
                    {/* Index Tag + Mobile Plus/Minus */}
                    <div className="md:col-span-1 flex items-center justify-between gap-2">
                      <span className={`font-mono text-xs sm:text-sm tracking-widest font-bold transition-colors ${
                        isExpanded
                          ? isContactSheet ? 'text-[#E5A93C]' : 'text-[#111110]'
                          : isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'
                      }`}>
                        [ {story.index} ]
                      </span>
                      <div className={`md:hidden w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                        isExpanded
                          ? isContactSheet
                            ? 'bg-[#E5A93C] text-[#0A0A09] border-[#E5A93C] rotate-180'
                            : 'bg-[#111110] text-white border-[#111110] rotate-180'
                          : isContactSheet
                          ? 'border-white/25 text-white'
                          : 'border-[#111110]/25 text-[#111110]'
                      }`}>
                        {isExpanded ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </div>
                    </div>

                    {/* Couple Name */}
                    <div className="md:col-span-4">
                      <h3 className={`font-display text-2xl sm:text-3xl lg:text-4xl tracking-tight transition-transform duration-300 ${
                        isExpanded
                          ? 'translate-x-1.5'
                          : 'group-hover:translate-x-1.5'
                      }`}>
                        {story.couple}
                      </h3>
                      <span className={`font-mono text-xs md:hidden block mt-1 uppercase ${
                        isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'
                      }`}>
                        {story.season} · {story.shortLocation}
                      </span>
                    </div>

                    {/* Location & GPS */}
                    <div className="md:col-span-4 space-y-1">
                      <div className={`flex items-center gap-2 font-sans-clean text-sm sm:text-[15px] font-medium tracking-wide ${
                        isContactSheet ? 'text-[#E5E5E0]' : 'text-[#2B2B29]'
                      }`}>
                        <Compass className="w-4 h-4 shrink-0" />
                        <span className="truncate">{story.location}</span>
                      </div>
                      <span className={`font-mono text-xs block ${
                        isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'
                      }`}>
                        {coordinates[story.id]}
                      </span>
                    </div>

                    {/* Film Stock Specs */}
                    <div className="md:col-span-2 hidden md:block space-y-1">
                      <span className={`font-mono text-xs font-semibold tracking-wider uppercase block ${
                        isContactSheet ? 'text-white' : 'text-[#111110]'
                      }`}>
                        {story.filmStock.split('·')[0]}
                      </span>
                      <span className={`font-mono text-xs block ${
                        isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'
                      }`}>
                        {story.season}
                      </span>
                    </div>

                    {/* Expand/Collapse Button (Desktop & Tablet) */}
                    <div className="hidden md:flex md:col-span-1 items-center justify-end">
                      <div className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 ${
                        isExpanded
                          ? isContactSheet
                            ? 'bg-[#E5A93C] text-[#0A0A09] border-[#E5A93C] rotate-180'
                            : 'bg-[#111110] text-white border-[#111110] rotate-180'
                          : isContactSheet
                          ? 'border-white/25 text-white group-hover:border-[#E5A93C] group-hover:text-[#E5A93C]'
                          : 'border-[#111110]/25 text-[#111110] group-hover:border-[#111110] group-hover:bg-[#111110] group-hover:text-white'
                      }`}>
                        {isExpanded ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* EXPANDED DRAWER */}
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      isExpanded ? 'max-h-[1400px] opacity-100 pb-6 pt-1 px-3.5 sm:px-6' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className={`pt-5 pb-2 border-t space-y-5 ${
                      isContactSheet ? 'border-white/15' : 'border-[#111110]/15'
                    }`}>
                      
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                        
                        {/* LEFT COLUMN: Story Essay, Specs & Actions */}
                        <div className="lg:col-span-5 space-y-4 pr-0 lg:pr-3">
                          <div className="space-y-2">
                            <span className={`text-xs font-mono uppercase tracking-widest font-bold block ${
                              isContactSheet ? 'text-[#E5A93C]' : 'text-[#111110]'
                            }`}>
                              MONOGRAPH ESSAY · {story.season}
                            </span>
                            <p className={`font-sans-clean text-[15px] sm:text-base leading-[1.65] ${
                              isContactSheet ? 'text-[#E5E5E0]' : 'text-[#2B2B29]'
                            }`}>
                              “{story.description}”
                            </p>
                          </div>

                          <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono ${
                            isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'
                          }`}>
                            <span className="flex items-center gap-1.5 font-semibold">
                              <Film className={`w-3.5 h-3.5 ${isContactSheet ? 'text-[#E5A93C]' : 'text-[#111110]'}`} />
                              {story.filmStock.split('·')[0]}
                            </span>
                            <span>·</span>
                            <span>Portra 400</span>
                            <span>·</span>
                            <span>24 Master Prints</span>
                          </div>

                          <div className="flex flex-wrap items-center gap-3 pt-1">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                soundEngine.playShutter();
                                onSelectStory(story);
                              }}
                              data-cursor="Open Folio"
                              className={`py-3 px-5 text-xs font-sans-clean uppercase tracking-[0.18em] transition-all duration-300 cursor-pointer flex items-center gap-2 font-semibold ${
                                isContactSheet
                                  ? 'bg-[#E5A93C] text-[#0A0A09] hover:bg-white'
                                  : 'bg-[#111110] text-white hover:bg-black'
                              }`}
                            >
                              <Layers className="w-3.5 h-3.5" />
                              <span>Explore Full Monograph</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>

                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleToggleRow(story.id);
                              }}
                              data-cursor="Close"
                              className={`py-3 px-4 border text-xs font-mono uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center gap-1.5 font-medium ${
                                isContactSheet
                                  ? 'border-white/25 text-white hover:border-white'
                                  : 'border-[#111110]/25 text-[#111110] hover:border-[#111110]'
                              }`}
                            >
                              <X className="w-3.5 h-3.5" />
                              <span>Close</span>
                            </button>
                          </div>
                        </div>

                        {/* RIGHT COLUMN: Horizontal Snap Contact Strip on Mobile, 3-Grid on sm+ */}
                        <div className="lg:col-span-7 flex sm:grid sm:grid-cols-3 gap-3 overflow-x-auto snap-x snap-mandatory pb-1 sm:pb-0 sm:h-56 lg:h-[225px]">
                          
                          <div
                            onClick={(e) => {
                              e.stopPropagation();
                              soundEngine.playShutter();
                              onSelectStory(story);
                            }}
                            data-loupe-src={story.images.veilPortrait}
                            className="group/photo relative w-[70vw] max-w-[260px] shrink-0 snap-start aspect-[4/3] sm:w-auto sm:max-w-none sm:aspect-auto sm:h-full overflow-hidden cursor-pointer border border-black/15 shadow-sm"
                          >
                            <img
                              src={story.images.veilPortrait}
                              alt={`${story.couple} portrait`}
                              className="w-full h-full object-cover object-center transition-all duration-500 group-hover/photo:scale-105"
                            />
                            <div className="absolute bottom-0 inset-x-0 p-2.5 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex items-end justify-between text-white text-xs font-mono tracking-wider">
                              <span>01 · PORTRAIT</span>
                              <span className="text-[#E5A93C] font-semibold">PORTRA</span>
                            </div>
                          </div>

                          <div
                            onClick={(e) => {
                              e.stopPropagation();
                              soundEngine.playShutter();
                              onSelectStory(story);
                            }}
                            data-loupe-src={story.images.mainLaughing}
                            className="group/photo relative w-[70vw] max-w-[260px] shrink-0 snap-start aspect-[4/3] sm:w-auto sm:max-w-none sm:aspect-auto sm:h-full overflow-hidden cursor-pointer border border-black/15 shadow-sm"
                          >
                            <img
                              src={story.images.mainLaughing}
                              alt={`${story.couple} ceremony`}
                              className="w-full h-full object-cover object-center transition-all duration-500 group-hover/photo:scale-105"
                            />
                            <div className="absolute bottom-0 inset-x-0 p-2.5 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex items-end justify-between text-white text-xs font-mono tracking-wider">
                              <span>02 · CEREMONY</span>
                              <span className="text-[#E5A93C] font-semibold">NATURAL</span>
                            </div>
                          </div>

                          <div
                            onClick={(e) => {
                              e.stopPropagation();
                              soundEngine.playShutter();
                              onSelectStory(story);
                            }}
                            data-loupe-src={story.images.warmReception}
                            className="group/photo relative w-[70vw] max-w-[260px] shrink-0 snap-start aspect-[4/3] sm:w-auto sm:max-w-none sm:aspect-auto sm:h-full overflow-hidden cursor-pointer border border-black/15 shadow-sm"
                          >
                            <img
                              src={story.images.warmReception}
                              alt={`${story.couple} reception`}
                              className="w-full h-full object-cover object-center transition-all duration-500 group-hover/photo:scale-105"
                            />
                            <div className="absolute bottom-0 inset-x-0 p-2.5 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex items-end justify-between text-white text-xs font-mono tracking-wider">
                              <span>03 · RECEPTION</span>
                              <span className="text-[#E5A93C] font-semibold">35MM</span>
                            </div>
                          </div>

                        </div>

                      </div>

                      {/* Bottom Collapse Bar */}
                      <div className={`pt-3 flex items-center justify-between border-t text-xs font-mono ${
                        isContactSheet ? 'border-white/15 text-[#B8B8B2]' : 'border-[#111110]/15 text-[#4A4A46]'
                      }`}>
                        <span className="tracking-widest uppercase">
                          {story.couple} · {coordinates[story.id]}
                        </span>
                        
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleRow(story.id);
                          }}
                          className={`flex items-center gap-1.5 font-semibold transition-colors cursor-pointer ${
                            isContactSheet ? 'hover:text-[#E5A93C]' : 'hover:text-[#111110]'
                          }`}
                        >
                          <span>COLLAPSE</span>
                          <ChevronUp className="w-4 h-4" />
                        </button>
                      </div>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Floating Magnetic Preview Canvas */}
          {hoveredStory && expandedStoryId !== hoveredStory.id && (
            <div
              className="hidden lg:block pointer-events-none z-50 w-76 aspect-[3/4] overflow-hidden shadow-2xl transition-opacity duration-300 border-2 border-[#E5A93C] select-none"
              style={{
                left: `${floatingPos.x + 28}px`,
                top: `${floatingPos.y - 130}px`,
                position: 'absolute',
              }}
            >
              <img
                src={hoveredStory.images.veilPortrait}
                alt={hoveredStory.couple}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent flex flex-col justify-end p-5 text-white">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#E5A93C]">
                  KODAK PORTRA 400 · {hoveredStory.shortLocation}
                </span>
                <span className="font-display text-2xl mt-1">{hoveredStory.couple}</span>
                <span className="font-mono text-xs text-white/80 mt-0.5">{coordinates[hoveredStory.id]}</span>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
