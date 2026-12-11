import React, { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isOpening, setIsOpening] = useState(false);
  const [isHidden, setIsHidden] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (isHidden) {
      onComplete();
      return;
    }

    const hasVisitedBefore = sessionStorage.getItem('ev_visited') === '1';
    const stepIncrementMin = hasVisitedBefore ? 18 : 5;
    const stepDelayMs = hasVisitedBefore ? 18 : 34;
    const holdDelayMs = hasVisitedBefore ? 100 : 240;
    const exitDurationMs = hasVisitedBefore ? 600 : 950;

    let current = 0;
    let holdTimer: ReturnType<typeof setTimeout> | null = null;
    let closeTimer: ReturnType<typeof setTimeout> | null = null;

    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 6) + stepIncrementMin;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        sessionStorage.setItem('ev_visited', '1');

        holdTimer = setTimeout(() => {
          setIsOpening(true);
          onComplete();
        }, holdDelayMs);

        closeTimer = setTimeout(() => {
          setIsHidden(true);
        }, holdDelayMs + exitDurationMs);
      } else {
        setProgress(current);
      }
    }, stepDelayMs);

    return () => {
      clearInterval(interval);
      if (holdTimer) clearTimeout(holdTimer);
      if (closeTimer) clearTimeout(closeTimer);
    };
  }, [isHidden, onComplete]);

  if (isHidden) return null;

  return (
    <div
      className={`fixed inset-0 z-[10000] flex flex-col justify-between px-6 py-8 sm:px-12 sm:py-10 lg:px-16 lg:py-12 bg-[#0A0A09] text-white select-none transition-transform duration-[950ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
        isOpening ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      {/* Top Editorial Margin Bar */}
      <div
        className={`flex items-center justify-between border-b border-white/15 pb-4 text-xs font-sans-clean uppercase tracking-[0.24em] text-[#B8B8B2] transition-all duration-500 ${
          isOpening ? 'opacity-0 -translate-y-2' : 'opacity-100 translate-y-0'
        }`}
      >
        <span>New York · Paris</span>
        <span className="hidden sm:inline text-[#E5A93C] font-semibold">
          Monograph Archive
        </span>
        <span>Est. 2018</span>
      </div>

      {/* Center Stage: Sculptural Editorial Typography */}
      <div
        className={`my-auto flex flex-col items-center justify-center text-center px-2 transition-all duration-500 ${
          isOpening ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
        }`}
      >
        {/* Poetic Italic Lead-in */}
        <p className="font-editorial italic text-lg sm:text-xl md:text-2xl text-[#E5A93C] tracking-wide mb-4 sm:mb-5">
          Light, intimacy &amp; archival film
        </p>

        {/* Monumental Display Logotype */}
        <h2 className="font-display font-normal text-[clamp(2.65rem,8.5vw,6.25rem)] leading-[0.94] tracking-[-0.03em] uppercase text-white">
          ELIZA VANCE
        </h2>

        {/* Symmetrical Expanding Horizon Rule */}
        <div className="w-full max-w-[260px] sm:max-w-[360px] h-[1px] bg-white/15 my-6 sm:my-7 relative overflow-hidden">
          <div
            className="h-full bg-[#E5A93C] origin-center transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>

        {/* Clean Subtitle */}
        <p className="font-sans-clean text-xs sm:text-sm tracking-[0.3em] uppercase text-[#E5E5E0] font-medium">
          Editorial Wedding Documentation
        </p>
      </div>

      {/* Bottom Colophon & Display Numeral Counter */}
      <div
        className={`flex items-end justify-between border-t border-white/15 pt-5 transition-all duration-500 ${
          isOpening ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
        }`}
      >
        <div className="space-y-1">
          <span className="block font-sans-clean text-xs uppercase tracking-[0.22em] text-[#B8B8B2]">
            Medium Format &amp; 35mm
          </span>
          <span className="block font-editorial italic text-sm sm:text-base text-white/85">
            Available Worldwide
          </span>
        </div>

        <div className="flex items-baseline gap-1 font-display tabular-nums leading-none">
          <span className="text-4xl sm:text-5xl lg:text-6xl font-normal text-white tracking-tight">
            {String(progress).padStart(2, '0')}
          </span>
          <span className="text-base sm:text-lg text-[#E5A93C] font-editorial italic">
            %
          </span>
        </div>
      </div>
    </div>
  );
};
