import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Sparkles, Compass, ShieldCheck } from 'lucide-react';
import { useDarkroom } from '../context/useDarkroom';
import { soundEngine } from '../utils/audio';

gsap.registerPlugin(ScrollTrigger);

interface PackagesSectionProps {
  onOpenInquire: (tierName?: string) => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({ onOpenInquire }) => {
  const { isContactSheet } = useDarkroom();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.ledger-card', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.ledger-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const tiers = [
    {
      id: 'tier-intimate',
      index: '01',
      title: 'The Intimate Folio',
      subtitle: 'Civil ceremonies, private estates & intimate elopements',
      coverage: 'Up to 6 Hours Principal Coverage',
      investment: 'From $6,500',
      badge: 'Single Day',
      deliverables: [
        'Eliza Vance as lead principal artist',
        'Contax 645 & Leica M6 35mm chemical film + digital hybrid',
        'Handmade Belgian linen proof box with 40 deckled cotton prints',
        'Private high-resolution archival negative vault with global access',
        'Full personal print & high-fashion reproduction rights',
      ],
    },
    {
      id: 'tier-weekend',
      index: '02',
      title: 'The Editorial Weekend',
      subtitle: 'Complete multi-day celebration documented as a living film',
      coverage: 'Welcome Dinner, Full Wedding Day & Day-After Brunch',
      investment: 'From $12,500',
      badge: 'Signature Curation',
      isSignature: true,
      deliverables: [
        'Complete 3-day documentary coverage across all celebration events',
        'Unlimited rolls of 35mm & 120mm medium format chemical film',
        'Kodak Super 8mm motion film reel with 4K Lasergraphics scan',
        'Contributing second photographer & senior lighting technician',
        'Bespoke hand-bound Italian leather heirloom master monograph (40 pages)',
        'Curated preview highlights delivered within 72 hours of the vows',
      ],
    },
    {
      id: 'tier-continental',
      index: '03',
      title: 'The Continental Commission',
      subtitle: 'Grand international destination weekends & bespoke production',
      coverage: 'Multi-Continent Coverage · 4+ Days Tailored Itinerary',
      investment: 'Bespoke Worldwide',
      badge: 'Destination Monograph',
      deliverables: [
        'Full travel production, private aviation & location lighting scouting',
        'Unlimited 35mm, medium format & Kodak Vision3 50D Super 8 film stock',
        'Dedicated darkroom chemist hand-processing every roll in London / NY',
        'Dual signed archival linen clam-shell collector boxes + 2 parent albums',
        'Editorial press syndication coordination & white-glove archival delivery',
      ],
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="commissions"
      className={`relative w-full py-16 sm:py-28 lg:py-36 px-4 sm:px-8 lg:px-12 transition-colors duration-700 border-t ${
        isContactSheet
          ? 'bg-[#0A0A09] text-white border-white/15'
          : 'bg-white text-[#111110] border-[#111110]/15'
      }`}
    >
      <span id="packages" className="absolute -top-24 pointer-events-none" />
      <div className="max-w-[1720px] mx-auto">
        
        {/* 1. SECTION HUD HEADER */}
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
                04 — COMMISSIONS &amp; INVESTMENT
              </span>
              <span className="opacity-40">/</span>
              <span className="font-medium">ARCHIVAL LEDGER</span>
              <span className="opacity-40">/</span>
              <span className="font-mono text-xs">[ 3 CURATIONS ]</span>
            </div>

            <h2
              className={`font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight font-normal transition-colors ${
                isContactSheet ? 'text-white' : 'text-[#111110]'
              }`}
            >
              Bespoke <span className="font-editorial italic font-normal">Documentation</span>
            </h2>
            <p
              className={`font-sans-clean text-base sm:text-[17px] mt-3 max-w-2xl leading-[1.65] transition-colors ${
                isContactSheet ? 'text-[#E5E5E0]' : 'text-[#2B2B29]'
              }`}
            >
              Every celebration is approached with undivided focus. We accept no more than 18 commissions per season worldwide to preserve the uncompromising artistry and physical craftsmanship each story deserves.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <div
              className={`px-4 py-2.5 border text-xs font-mono font-semibold tracking-widest uppercase flex items-center gap-3 transition-colors ${
                isContactSheet
                  ? 'bg-[#141413] border-[#E5A93C] text-[#E5A93C]'
                  : 'bg-[#111110] border-[#111110] text-white'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#E5A93C]" />
              <span>2025/2026: 14 OF 18 COMMISSIONS RESERVED</span>
            </div>
          </div>
        </div>

        {/* 2. ARCHIVAL COMMISSION LEDGER */}
        <div className="ledger-grid grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-8 pt-12">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={`ledger-card p-7 sm:p-10 flex flex-col justify-between transition-all duration-500 relative group border ${
                tier.isSignature
                  ? 'mt-3 lg:mt-0 bg-[#111110] text-white border-[#E5A93C] border-t-4 shadow-[0_28px_72px_rgba(0,0,0,0.28)]'
                  : isContactSheet
                  ? 'bg-[#141413] text-white border-white/15 hover:border-white/40'
                  : 'bg-white text-[#111110] border-[#111110]/20 hover:border-[#111110]'
              }`}
            >
              {/* Bold Gold Signature Badge */}
              {tier.isSignature && (
                <div className="absolute top-0 right-8 -translate-y-1/2 px-4 py-1.5 text-xs tracking-[0.18em] uppercase font-mono font-bold shadow-md flex items-center gap-1.5 bg-[#E5A93C] text-[#0A0A09]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{tier.badge}</span>
                </div>
              )}

              <div>
                {/* Header row */}
                <div
                  className={`flex items-center justify-between pb-4 border-b ${
                    tier.isSignature || isContactSheet ? 'border-white/15' : 'border-[#111110]/15'
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-bold tracking-widest ${
                      tier.isSignature
                        ? 'text-[#E5A93C]'
                        : isContactSheet
                        ? 'text-[#E5E5E0]'
                        : 'text-[#111110]'
                    }`}
                  >
                    LEDGER {tier.index}
                  </span>
                  <span
                    className={`text-xs uppercase tracking-wider font-mono font-medium ${
                      tier.isSignature
                        ? 'text-[#E5E5E0]'
                        : isContactSheet
                        ? 'text-[#B8B8B2]'
                        : 'text-[#4A4A46]'
                    }`}
                  >
                    {tier.badge}
                  </span>
                </div>

                {/* Tier Title & Investment */}
                <div className="pt-6 pb-5">
                  <h3 className="font-display text-2xl sm:text-3xl font-normal leading-tight">
                    {tier.title}
                  </h3>
                  <p
                    className={`text-[15px] font-sans-clean mt-2.5 leading-relaxed ${
                      tier.isSignature
                        ? 'text-[#E5E5E0]'
                        : isContactSheet
                        ? 'text-[#E5E5E0]'
                        : 'text-[#2B2B29]'
                    }`}
                  >
                    {tier.subtitle}
                  </p>

                  <div className="pt-6 pb-2">
                    <span
                      className={`font-display text-3xl sm:text-4xl font-normal block ${
                        tier.isSignature ? 'text-[#E5A93C]' : isContactSheet ? 'text-white' : 'text-[#111110]'
                      }`}
                    >
                      {tier.investment}
                    </span>
                    <span
                      className={`text-xs font-mono tracking-wider uppercase block mt-1.5 font-medium ${
                        tier.isSignature
                          ? 'text-[#B8B8B2]'
                          : isContactSheet
                          ? 'text-[#B8B8B2]'
                          : 'text-[#4A4A46]'
                      }`}
                    >
                      {tier.coverage}
                    </span>
                  </div>
                </div>

                {/* Deliverables Bullet List */}
                <div
                  className={`pt-6 pb-8 border-t ${
                    tier.isSignature || isContactSheet ? 'border-white/15' : 'border-[#111110]/15'
                  }`}
                >
                  <span
                    className={`text-xs font-mono font-bold uppercase tracking-widest block mb-4 ${
                      tier.isSignature
                        ? 'text-[#E5A93C]'
                        : isContactSheet
                        ? 'text-[#B8B8B2]'
                        : 'text-[#111110]'
                    }`}
                  >
                    ARCHIVAL DELIVERABLES
                  </span>
                  <ul className="space-y-3.5 text-sm sm:text-[15px] font-sans-clean">
                    {tier.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 leading-relaxed">
                        <span
                          className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${
                            tier.isSignature || isContactSheet ? 'bg-[#E5A93C]' : 'bg-[#111110]'
                          }`}
                        />
                        <span
                          className={
                            tier.isSignature
                              ? 'text-white'
                              : isContactSheet
                              ? 'text-[#E5E5E0]'
                              : 'text-[#2B2B29]'
                          }
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Inquiry Action Button */}
              <div className="pt-4">
                <button
                  onClick={() => {
                    soundEngine.playShutter();
                    onOpenInquire(`Commission Tier: ${tier.title} (${tier.investment})`);
                  }}
                  data-cursor="Reserve"
                  className={`w-full py-4 px-6 text-xs font-sans-clean uppercase tracking-[0.2em] font-bold flex items-center justify-between transition-all duration-300 cursor-pointer ${
                    tier.isSignature
                      ? 'bg-[#E5A93C] text-[#0A0A09] hover:bg-white'
                      : isContactSheet
                      ? 'bg-white text-[#0A0A09] hover:bg-[#E5A93C]'
                      : 'bg-[#111110] text-white hover:bg-black'
                  }`}
                >
                  <span>Request Commission Details</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 3. CRAFTSMANSHIP COMMITMENT FOOTNOTE */}
        <div
          className={`mt-12 p-8 sm:p-10 border transition-colors duration-700 ${
            isContactSheet
              ? 'border-white/15 bg-[#141413]'
              : 'border-[#111110]/15 bg-white'
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <ShieldCheck
                className={`w-5 h-5 shrink-0 mt-0.5 ${
                  isContactSheet ? 'text-[#E5A93C]' : 'text-[#111110]'
                }`}
              />
              <div>
                <span className={`block font-mono text-xs sm:text-sm uppercase tracking-wider font-bold mb-1.5 ${
                  isContactSheet ? 'text-white' : 'text-[#111110]'
                }`}>
                  18 COMMISSIONS ANNUAL CAP
                </span>
                <p className={`font-sans-clean text-sm leading-relaxed ${isContactSheet ? 'text-[#E5E5E0]' : 'text-[#2B2B29]'}`}>
                  To guarantee unwavering creative focus and master darkroom printing, Eliza Vance accepts strictly 18 celebrations per calendar season.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Sparkles
                className={`w-5 h-5 shrink-0 mt-0.5 ${
                  isContactSheet ? 'text-[#E5A93C]' : 'text-[#111110]'
                }`}
              />
              <div>
                <span className={`block font-mono text-xs sm:text-sm uppercase tracking-wider font-bold mb-1.5 ${
                  isContactSheet ? 'text-white' : 'text-[#111110]'
                }`}>
                  TRUE CHEMICAL DARKROOM CHEMISTRY
                </span>
                <p className={`font-sans-clean text-sm leading-relaxed ${isContactSheet ? 'text-[#E5E5E0]' : 'text-[#2B2B29]'}`}>
                  All 35mm and 120 format negatives are hand-processed using dip-and-dunk ECN-2 chemistry in London and New York pro motion film laboratories.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Compass
                className={`w-5 h-5 shrink-0 mt-0.5 ${
                  isContactSheet ? 'text-[#E5A93C]' : 'text-[#111110]'
                }`}
              />
              <div>
                <span className={`block font-mono text-xs sm:text-sm uppercase tracking-wider font-bold mb-1.5 ${
                  isContactSheet ? 'text-white' : 'text-[#111110]'
                }`}>
                  WORLDWIDE TRAVEL LOGISTICS
                </span>
                <p className={`font-sans-clean text-sm leading-relaxed ${isContactSheet ? 'text-[#E5E5E0]' : 'text-[#2B2B29]'}`}>
                  Passport always current with full international commercial liability insurance. All destination itineraries include dawn scouting and light mapping.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
