import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Award, Sparkles } from 'lucide-react';
import { useDarkroom } from '../context/useDarkroom';
import { soundEngine } from '../utils/audio';

gsap.registerPlugin(ScrollTrigger);

export const PressSection: React.FC = () => {
  const { isContactSheet } = useDarkroom();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.press-card', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.press-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const publications = [
    {
      name: 'VOGUE',
      suffix: 'WEDDINGS',
      issue: 'Autumn Global Monograph',
      quote:
        '“Eliza Vance captures the effortless elegance and raw cinematic pulse that modern luxury brides dream of.”',
      author: 'Chloe M. Laurent',
      role: 'Fashion Features Director',
      year: '2025',
    },
    {
      name: 'HARPER’S',
      suffix: 'BAZAAR',
      issue: 'The Bridal Portfolio',
      quote:
        '“One of the preeminent visual storytellers defining the new era of high-fashion documentary photography.”',
      author: 'Julian Thorne',
      role: 'Senior Visual Arts Editor',
      year: '2024',
    },
    {
      name: 'THE ANTI-BRIDE',
      suffix: 'AUSTRALIA / NYC',
      issue: 'Vol. 12 Collector Edition',
      quote:
        '“Unfiltered, bold, and magnetic. Vance brings 35mm grit and high couture together like no one else.”',
      author: 'Editorial Board',
      role: 'Curated Honors',
      year: '2025',
    },
    {
      name: 'RANGEFINDER',
      suffix: 'MAGAZINE',
      issue: 'Honors Index',
      quote:
        '“Named among the 30 Rising Stars of Wedding Photography worldwide for boundary-pushing chemical film technique.”',
      author: 'International Jury',
      role: 'Annual Global Selection',
      year: '2024',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="press"
      className={`relative w-full py-16 sm:py-28 lg:py-36 px-4 sm:px-8 lg:px-12 transition-colors duration-700 border-t ${
        isContactSheet
          ? 'bg-[#0A0A09] text-white border-white/15'
          : 'bg-white text-[#111110] border-[#111110]/15'
      }`}
    >
      <div className="max-w-[1720px] mx-auto">
        
        {/* Section Header */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b transition-colors duration-700 ${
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
                className={`px-3 py-1 font-mono text-xs font-bold tracking-[0.2em] ${
                  isContactSheet ? 'bg-[#E5A93C] text-[#0A0A09]' : 'bg-[#111110] text-white'
                }`}
              >
                05 — EDITORIAL ACCOLADES
              </span>
              <span className="opacity-40">/</span>
              <span className="font-medium">CRITICAL RECOGNITION</span>
              <span className="opacity-40">/</span>
              <span className="font-mono text-xs">[ WORLDWIDE ]</span>
            </div>

            <h2
              className={`font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight font-normal transition-colors ${
                isContactSheet ? 'text-white' : 'text-[#111110]'
              }`}
            >
              As Featured In <span className="font-editorial italic font-normal">Print &amp; Monograph</span>
            </h2>
            <p
              className={`font-sans-clean text-base sm:text-[17px] mt-3 max-w-2xl leading-[1.65] transition-colors ${
                isContactSheet ? 'text-[#E5E5E0]' : 'text-[#2B2B29]'
              }`}
            >
              Documentary works published across the world’s most discerning luxury bridal and fashion editorial titles.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`flex items-center gap-2.5 px-4 py-2.5 text-xs font-mono font-bold tracking-wider border ${
                isContactSheet
                  ? 'border-[#E5A93C] bg-[#E5A93C] text-[#0A0A09]'
                  : 'border-[#111110] bg-[#111110] text-white'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>30 RISING STARS WORLDWIDE</span>
            </div>
          </div>
        </div>

        {/* 4-Column Masthead Grid */}
        <div className="press-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 pt-12">
          {publications.map((pub, idx) => (
            <div
              key={idx}
              onMouseEnter={() => soundEngine.playTick()}
              className={`press-card group relative p-8 sm:p-9 flex flex-col justify-between border transition-all duration-500 ${
                isContactSheet
                  ? 'border-white/15 bg-[#141413] hover:border-[#E5A93C]'
                  : 'border-[#111110]/20 bg-white hover:border-[#111110] shadow-[0_8px_30px_rgba(0,0,0,0.03)]'
              }`}
            >
              <div>
                <div className={`flex items-center justify-between pb-5 border-b text-xs font-mono tracking-widest uppercase ${
                  isContactSheet ? 'border-white/15 text-[#B8B8B2]' : 'border-[#111110]/15 text-[#4A4A46]'
                }`}>
                  <span>{pub.issue}</span>
                  <span className={`font-bold ${isContactSheet ? 'text-[#E5A93C]' : 'text-[#111110]'}`}>
                    {pub.year}
                  </span>
                </div>

                <div className="pt-6 pb-5">
                  <h3 className="font-display tracking-[0.12em] text-xl sm:text-2xl font-semibold leading-tight">
                    {pub.name}
                  </h3>
                  <span className={`font-sans-clean text-xs tracking-[0.2em] uppercase block mt-1.5 font-medium ${
                    isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'
                  }`}>
                    {pub.suffix}
                  </span>
                </div>

                <p
                  className={`font-editorial italic text-lg sm:text-xl leading-relaxed pt-2 transition-colors ${
                    isContactSheet ? 'text-[#E5E5E0]' : 'text-[#2B2B29]'
                  }`}
                >
                  {pub.quote}
                </p>
              </div>

              <div className={`pt-7 mt-8 border-t flex items-center justify-between ${
                isContactSheet ? 'border-white/15' : 'border-[#111110]/15'
              }`}>
                <div>
                  <span className="font-sans-clean text-sm font-semibold block">
                    {pub.author}
                  </span>
                  <span className={`font-sans-clean text-xs block mt-0.5 ${
                    isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'
                  }`}>
                    {pub.role}
                  </span>
                </div>
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all transform group-hover:scale-110 group-hover:rotate-45 ${
                    isContactSheet
                      ? 'bg-white/10 text-[#E5A93C] group-hover:bg-[#E5A93C] group-hover:text-[#0A0A09]'
                      : 'bg-[#111110]/10 text-[#111110] group-hover:bg-[#111110] group-hover:text-white'
                  }`}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              {/* Bold Top Accent Bar on Hover */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ${
                  isContactSheet ? 'bg-[#E5A93C]' : 'bg-[#111110]'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Footnote statement */}
        <div className={`pt-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm font-sans-clean ${
          isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'
        }`}>
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-4 h-4" />
            <span>Archive monographs available for private viewing during studio consultations.</span>
          </div>
          <span>Press kit &amp; syndicate requests: press@elizavance.com</span>
        </div>

      </div>
    </section>
  );
};
