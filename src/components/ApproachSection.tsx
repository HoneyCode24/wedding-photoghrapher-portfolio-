import React, { useState, useEffect, useRef } from 'react';
import { useDarkroom } from '../context/useDarkroom';
import { soundEngine } from '../utils/audio';

export const ApproachSection: React.FC = () => {
  const { isContactSheet } = useDarkroom();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activePillar, setActivePillar] = useState<number | null>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  const manifestoWords = [
    "We", "don’t", "manufacture", "moments.", "We", "observe", "them", "with",
    "the", "precision", "of", "high", "fashion", "and", "the", "intimacy",
    "of", "35mm", "film."
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (!headlineRef.current) return;
      const rect = headlineRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      const start = windowHeight * 0.88;
      const end = windowHeight * 0.32;
      const progress = Math.min(Math.max((start - rect.top) / (start - end), 0), 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const pillars = [
    {
      id: 1,
      num: '01 / 03',
      tag: 'PORTRA 400 · 35MM',
      title: 'Unobtrusive Presence',
      copy: 'We blend seamlessly into your celebration like old friends with cameras. No intrusive lighting rigs or forced directing—just genuine presence that allows honest human warmth to unfold.',
      img: '/images/story-01-reception.jpg',
      alt: 'Unobtrusive documentary candid in warm natural light',
      topBadge: '★ UNSTAGED CANDID · 02:14 AM',
      bottomSpec: 'LEICA M6 · 35MM SUMMICRON · 1/125s',
      imgClass: 'object-center',
    },
    {
      id: 2,
      num: '02 / 03',
      tag: '120 MEDIUM FORMAT',
      title: 'High-Fashion Sensibility',
      copy: 'Drawing from international fashion editorials, our framing honors fabric textures, architectural geometry, and natural light that feels like an art retrospective rather than conventional wedding shots.',
      img: '/images/side-left.webp',
      alt: 'High-fashion architectural wedding editorial',
      topBadge: '4:5 ARCHIVAL RATIO',
      bottomSpec: 'CONTAX 645 · ZEISS 80MM F/2 · NATURAL LIGHT',
      imgClass: 'object-center',
    },
    {
      id: 3,
      num: '03 / 03',
      tag: 'KODAK PORTRA 400',
      title: 'Tactile Analog Film',
      copy: 'Every celebration is documented with curated analog film stocks: Kodak Portra 400 for velvet skin tones, Tri-X 400 for punchy candid grit, and authentic Kodak Super 8 motion reels.',
      img: '/images/story-01-veil.jpg',
      alt: 'Velvet skin tones on Kodak Portra 400',
      topBadge: 'MASTER ARCHIVAL PRINT',
      bottomSpec: 'PORTRA 400 · WINDOW LIGHT · 50MM F/1.4',
      imgClass: 'object-[center_35%]',
    },
  ];

  return (
    <section
      id="approach"
      className={`relative w-full py-16 sm:py-28 lg:py-36 px-4 sm:px-8 lg:px-12 transition-colors duration-700 border-t ${
        isContactSheet
          ? 'bg-[#0A0A09] text-white border-white/15'
          : 'bg-white text-[#111110] border-[#111110]/15'
      }`}
    >
      <div className="max-w-[1720px] mx-auto">
        
        {/* 1. TOP EDITORIAL TAGLINE & VIEWFINDER HUD */}
        <div
          className={`flex flex-col sm:flex-row items-start sm:items-center justify-between pb-8 border-b gap-4 text-xs sm:text-sm tracking-[0.18em] uppercase font-sans-clean transition-colors duration-700 ${
            isContactSheet ? 'border-white/15 text-[#E5E5E0]' : 'border-[#111110]/15 text-[#2B2B29]'
          }`}
        >
          <div className="flex items-center gap-4">
            <span
              className={`px-3 py-1 font-mono text-xs font-bold tracking-[0.2em] ${
                isContactSheet ? 'bg-[#E5A93C] text-[#0A0A09]' : 'bg-[#111110] text-white'
              }`}
            >
              01 — THE APPROACH
            </span>
            <span className="opacity-40">/</span>
            <span className="font-medium">EDITORIAL &amp; DOCUMENTARY</span>
          </div>

          <div className={`flex items-center gap-3 font-mono text-xs tracking-widest ${
            isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'
          }`}>
            <span className={`w-2 h-2 rounded-full ${isContactSheet ? 'bg-[#E5A93C]' : 'bg-[#111110]'}`} />
            <span>CONTAX 645 · ZEISS 80MM F/2 · PORTRA 400</span>
          </div>
        </div>

        {/* 2. KINETIC WORD-BY-WORD MANIFESTO REVEAL */}
        <div className="py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Illuminated Manifesto Headline */}
          <div className="lg:col-span-8">
            <h2
              ref={headlineRef}
              className="font-display text-[28px] sm:text-4xl md:text-5xl lg:text-[54px] xl:text-[62px] leading-[1.16] sm:leading-[1.12] font-normal tracking-[-0.025em] flex flex-wrap gap-x-2.5 sm:gap-x-3.5 gap-y-1.5 sm:gap-y-2"
            >
              {manifestoWords.map((word, idx) => {
                const threshold = idx / manifestoWords.length;
                const isLit = scrollProgress >= threshold;
                const isHighlight = word.includes("fashion") || word.includes("35mm") || word.includes("intimacy");

                return (
                  <span
                    key={idx}
                    className={`transition-all duration-700 ease-out inline-block ${
                      isLit
                        ? isContactSheet
                          ? isHighlight
                            ? 'text-[#E5A93C] italic font-editorial opacity-100 translate-y-0'
                            : 'text-white opacity-100 translate-y-0'
                          : isHighlight
                          ? 'text-[#111110] italic font-editorial opacity-100 translate-y-0 underline decoration-[#E5A93C] decoration-2 underline-offset-8'
                          : 'text-[#111110] opacity-100 translate-y-0'
                        : isContactSheet
                        ? 'text-white/20 opacity-30 translate-y-1'
                        : 'text-[#111110]/20 opacity-30 translate-y-1'
                    }`}
                  >
                    {word}
                  </span>
                );
              })}
            </h2>

            {/* Progress Indicator */}
            <div className={`mt-10 flex items-center gap-4 text-xs font-mono tracking-widest ${
              isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'
            }`}>
              <span>MANIFESTO REVEAL</span>
              <div className={`w-36 h-[2px] ${isContactSheet ? 'bg-white/15' : 'bg-black/15'} relative overflow-hidden`}>
                <div
                  className={`h-full transition-all duration-300 ${
                    isContactSheet ? 'bg-[#E5A93C]' : 'bg-[#111110]'
                  }`}
                  style={{ width: `${Math.round(scrollProgress * 100)}%` }}
                />
              </div>
              <span className="tabular-nums font-semibold">{Math.round(scrollProgress * 100)}%</span>
            </div>
          </div>
          
          {/* Right Column: Narrative & Bold Proof Callout */}
          <div className="lg:col-span-4 flex flex-col justify-between h-full pt-2">
            <div className="space-y-6">
              <p className={`font-sans-clean text-base sm:text-[17px] leading-[1.7] ${
                isContactSheet ? 'text-[#E5E5E0]' : 'text-[#2B2B29]'
              }`}>
                Every couple possesses an unspoken cadence. Our documentation rejects stiff poses and rehearsed smiles in favor of cinematic candidness: the tension in a veil caught by the wind, whispered jokes during speeches, and the raw abandon of 2 AM dance floors.
              </p>

              {/* Bold Inverted Statement Callout with Architectural Gold Bar */}
              <div className={`p-6 border-l-4 border-[#E5A93C] space-y-2 ${
                isContactSheet
                  ? 'bg-[#141413] text-white border-y border-r border-white/10'
                  : 'bg-[#111110] text-white'
              }`}>
                <span className="text-xs font-mono font-bold tracking-[0.18em] text-[#E5A93C] block uppercase">
                  ★ ART DIRECTOR’S PROOF NOTE
                </span>
                <p className="font-editorial italic text-lg leading-relaxed text-white">
                  “We never stage what should unfold naturally. Observe first, breathe with the room, and let the light do the speaking.”
                </p>
              </div>
            </div>

            {/* Signature & Camera Credo */}
            <div className={`mt-8 pt-6 border-t flex items-center justify-between ${
              isContactSheet ? 'border-white/15' : 'border-[#111110]/15'
            }`}>
              <div>
                <span className={`block font-sans-clean text-sm uppercase tracking-widest font-semibold ${
                  isContactSheet ? 'text-white' : 'text-[#111110]'
                }`}>
                  Medium Format + 35mm
                </span>
                <span className={`font-sans-clean text-sm block mt-0.5 ${
                  isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'
                }`}>
                  Contax 645 · Leica M6 · Hasselblad
                </span>
              </div>
              <span className={`font-editorial italic text-3xl ${
                isContactSheet ? 'text-[#E5A93C]' : 'text-[#111110]'
              }`}>
                Eliza Vance
              </span>
            </div>
          </div>

        </div>

        {/* 3. INTERACTIVE 3-PILLAR EDITORIAL CARDS */}
        <div className={`pt-16 border-t ${isContactSheet ? 'border-white/15' : 'border-[#111110]/15'}`}>
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8">
            <span className={`font-sans-clean text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase ${
              isContactSheet ? 'text-white' : 'text-[#111110]'
            }`}>
              THREE GUIDING PRINCIPLES
            </span>
            <span className={`font-mono text-xs tracking-wider ${
              isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'
            }`}>
              [ HOVER TO REVEAL ANALOG PROOFS ]
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {pillars.map((pillar) => {
              const isActive = activePillar === pillar.id;
              return (
                <div
                  key={pillar.id}
                  onClick={() => {
                    soundEngine.playTick();
                    setActivePillar(isActive ? null : pillar.id);
                  }}
                  onMouseEnter={() => {
                    setActivePillar(pillar.id);
                    soundEngine.playShutter();
                  }}
                  onMouseLeave={() => setActivePillar(null)}
                  className={`group relative p-7 sm:p-9 border transition-all duration-500 cursor-pointer flex flex-col justify-between ${
                    isActive
                      ? isContactSheet
                        ? 'border-[#E5A93C] bg-[#141413] shadow-[0_20px_50px_rgba(0,0,0,0.6)]'
                        : 'border-[#111110] bg-white shadow-[0_24px_56px_rgba(0,0,0,0.1)]'
                      : isContactSheet
                      ? 'border-white/15 bg-transparent hover:border-white/30'
                      : 'border-[#111110]/15 bg-white hover:border-[#111110]/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className={`font-mono text-xs font-semibold tracking-widest ${
                        isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'
                      }`}>
                        [ {pillar.num} ]
                      </span>
                      <span className={`text-xs font-mono font-semibold uppercase tracking-widest px-3 py-1 ${
                        pillar.id === 3
                          ? isContactSheet
                            ? 'bg-[#E5A93C] text-[#0A0A09]'
                            : 'bg-[#111110] text-white'
                          : isContactSheet
                          ? 'bg-white/10 text-white'
                          : 'bg-[#111110]/8 text-[#111110]'
                      }`}>
                        {pillar.tag}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl tracking-tight mb-4">
                      {pillar.title}
                    </h3>

                    <p className={`font-sans-clean text-[15px] sm:text-base leading-[1.65] mb-6 ${
                      isContactSheet ? 'text-[#E5E5E0]' : 'text-[#2B2B29]'
                    }`}>
                      {pillar.copy}
                    </p>
                  </div>

                  {/* Photographic Proof Preview */}
                  <div className="relative w-full aspect-[16/10] overflow-hidden bg-black/10 mt-4">
                    <img
                      src={pillar.img}
                      alt={pillar.alt}
                      className={`w-full h-full object-cover ${pillar.imgClass} transition-all duration-700 ${
                        isActive ? 'scale-105 opacity-100' : 'scale-100 opacity-90'
                      }`}
                    />
                    
                    {/* High-Contrast Spec Overlay (always legible on touch/mobile, hover-revealed on desktop) */}
                    <div className={`absolute inset-0 p-3 flex flex-col justify-between transition-opacity duration-300 ${
                      isActive ? 'opacity-100' : 'opacity-100 lg:opacity-0'
                    }`}>
                      <span className={`self-end text-xs font-mono font-bold tracking-wider px-2.5 py-1 ${
                        pillar.id === 1
                          ? 'bg-[#E5A93C] text-[#0A0A09]'
                          : 'bg-[#111110] text-white'
                      }`}>
                        {pillar.topBadge}
                      </span>
                      <span className="font-mono text-xs text-white bg-black/80 px-2.5 py-1 backdrop-blur-xs w-fit">
                        {pillar.bottomSpec}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
