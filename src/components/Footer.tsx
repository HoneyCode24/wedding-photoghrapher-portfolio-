import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { soundEngine } from '../utils/audio';
import { scrollToTarget } from '../utils/scroll';

interface FooterProps {
  onOpenInquire: () => void;
  onOpenStories: () => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC<FooterProps> = ({ onOpenInquire, onOpenStories }) => {
  const scrollToTop = () => {
    soundEngine.playTick();
    scrollToTarget(0);
  };

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, selector: string) => {
    e.preventDefault();
    soundEngine.playTick();
    scrollToTarget(selector);
  };

  return (
    <footer id="contact" className="relative w-full bg-[#0A0A09] text-white pt-16 sm:pt-28 lg:pt-32 pb-10 sm:pb-12 px-4 sm:px-8 lg:px-12 overflow-hidden border-t border-white/15">
      <div className="max-w-[1720px] mx-auto">
        
        {/* Top Grand CTA Banner */}
        <div className="pb-14 sm:pb-20 border-b border-white/15 flex flex-col lg:flex-row lg:items-end justify-between gap-8 sm:gap-10">
          <div className="max-w-2xl">
            <span className="font-sans-clean text-xs sm:text-sm tracking-[0.22em] uppercase text-[#E5A93C] font-semibold block mb-4">
              Commence Your Journey
            </span>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-normal leading-[1.05] tracking-tight">
              Ready to create something timeless?
            </h2>
            <p className="font-sans-clean text-base sm:text-lg text-[#E5E5E0] mt-6 max-w-xl leading-relaxed">
              We document intimate elopements and grand multiday celebrations worldwide. Reserve your celebration date with us.
            </p>
          </div>

          <div>
            <button
              onClick={() => {
                soundEngine.playShutter();
                onOpenInquire();
              }}
              data-cursor="Let's Talk"
              className="group flex items-center gap-4 px-9 py-5 bg-[#E5A93C] text-[#0A0A09] text-xs sm:text-sm font-sans-clean uppercase tracking-[0.22em] font-bold hover:bg-white transition-all transform hover:scale-[1.02] cursor-pointer"
            >
              <span>Begin Your Inquiry</span>
              <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Middle Links Grid */}
        <div className="py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 border-b border-white/15 text-sm font-sans-clean">
          <div>
            <span className="text-xs font-mono text-[#B8B8B2] tracking-widest uppercase block mb-4 font-semibold">
              Studio Locations
            </span>
            <p className="text-[#E5E5E0] leading-relaxed">
              SoHo, New York — 482 Broome St.<br />
              Paris — 14 Rue de Beaujolais<br />
              <span className="text-[#B8B8B2]">Passport always valid.</span>
            </p>
          </div>

          <div>
            <span className="text-xs font-mono text-[#B8B8B2] tracking-widest uppercase block mb-4 font-semibold">
              Direct Contact
            </span>
            <p className="text-[#E5E5E0] leading-relaxed">
              studio@elizavance.com<br />
              +1 (212) 847-0192<br />
              Mon — Fri, 10am — 6pm EST
            </p>
          </div>

          <div>
            <span className="text-xs font-mono text-[#B8B8B2] tracking-widest uppercase block mb-4 font-semibold">
              Navigation
            </span>
            <ul className="space-y-2.5 text-[#E5E5E0]">
              <li>
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    onOpenStories();
                  }}
                  className="hover:text-[#E5A93C] transition-colors cursor-pointer text-left"
                >
                  + The Stories Archive
                </button>
              </li>
              <li>
                <a href="#approach" onClick={(e) => handleAnchorClick(e, '#approach')} className="hover:text-[#E5A93C] transition-colors">
                  01 — Approach &amp; Philosophy
                </a>
              </li>
              <li>
                <a href="#gallery" onClick={(e) => handleAnchorClick(e, '#gallery')} className="hover:text-[#E5A93C] transition-colors">
                  02 — Curated Portfolios
                </a>
              </li>
              <li>
                <a href="#motion" onClick={(e) => handleAnchorClick(e, '#motion')} className="hover:text-[#E5A93C] transition-colors">
                  03 — Motion Reel &amp; Film Strip
                </a>
              </li>
              <li>
                <a href="#commissions" onClick={(e) => handleAnchorClick(e, '#commissions')} className="hover:text-[#E5A93C] transition-colors">
                  04 — Commissions &amp; Investment
                </a>
              </li>
              <li>
                <a href="#press" onClick={(e) => handleAnchorClick(e, '#press')} className="hover:text-[#E5A93C] transition-colors">
                  05 — Editorial Accolades
                </a>
              </li>
            </ul>
          </div>

          <div>
            <span className="text-xs font-mono text-[#B8B8B2] tracking-widest uppercase block mb-4 font-semibold">
              Social &amp; Film Journal
            </span>
            <ul className="space-y-2.5 text-[#E5E5E0]">
              <li>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#E5A93C] transition-colors">
                  Instagram @elizavance
                </a>
              </li>
              <li>
                <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="hover:text-[#E5A93C] transition-colors">
                  Pinterest Editorial Moodboards
                </a>
              </li>
              <li>
                <a href="https://substack.com" target="_blank" rel="noreferrer" className="hover:text-[#E5A93C] transition-colors">
                  Substack “On 35mm &amp; Light”
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Giant Monogram Typography */}
        <div className="pt-12 sm:pt-16 pb-8 sm:pb-12 select-none overflow-hidden">
          <div
            onClick={scrollToTop}
            data-cursor="Top"
            className="cursor-pointer group"
          >
            <span className="font-display text-[13vw] sm:text-[14vw] leading-none tracking-[-0.04em] text-white/10 group-hover:text-white/25 transition-colors uppercase block text-center whitespace-nowrap">
              ELIZA VANCE
            </span>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between text-xs text-[#B8B8B2] font-sans-clean gap-4">
          <span>© {CURRENT_YEAR} Eliza Vance Studio. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <span>Archival 35mm &amp; 120mm Documentation · New York / Paris</span>
            <button onClick={scrollToTop} className="text-white hover:text-[#E5A93C] font-semibold transition-colors cursor-pointer">
              Back to Top ↑
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
