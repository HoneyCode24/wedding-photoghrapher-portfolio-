import React, { useEffect, useRef, useState } from 'react';
import { useDarkroom } from '../context/useDarkroom';

export const CustomCursor: React.FC = () => {
  const { isContactSheet } = useDarkroom();
  const isContactSheetRef = useRef(isContactSheet);

  useEffect(() => {
    isContactSheetRef.current = isContactSheet;
  }, [isContactSheet]);

  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [loupeSrc, setLoupeSrc] = useState<string | null>(null);
  const [isPointerHidden, setIsPointerHidden] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const loupeCanvasRef = useRef<HTMLDivElement>(null);

  const mousePos = useRef({ x: -100, y: -100 });
  const trailingPos = useRef({ x: -100, y: -100 });
  const visibleRef = useRef(false);
  const activeLoupeElRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    // Enable custom cursor only on fine-pointer desktop devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    document.body.classList.add('custom-cursor-active');
    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;

      // Hide custom reticle over native text inputs
      const isFormField = Boolean(target?.closest('input, textarea, select'));
      setIsPointerHidden(isFormField);

      // Check Darkroom Optical Loupe target first when Contact Sheet mode is active
      const loupeEl = target?.closest('[data-loupe-src]') as HTMLElement | null;
      if (isContactSheetRef.current && loupeEl) {
        activeLoupeElRef.current = loupeEl;
        const src = loupeEl.getAttribute('data-loupe-src');
        setLoupeSrc(src);

        if (loupeCanvasRef.current) {
          const rect = loupeEl.getBoundingClientRect();
          const relX = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(rect.width, 1)));
          const relY = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(rect.height, 1)));
          loupeCanvasRef.current.style.backgroundPosition = `${(relX * 100).toFixed(2)}% ${(relY * 100).toFixed(2)}%`;
        }
      } else {
        activeLoupeElRef.current = null;
        setLoupeSrc(null);
      }

      // Check data-cursor label
      const interactiveEl = target?.closest('[data-cursor]');
      if (interactiveEl) {
        const text = interactiveEl.getAttribute('data-cursor') || '';
        setCursorText(text);
        setIsHovered(true);
      } else {
        setCursorText('');
        setIsHovered(false);
      }
    };

    const handleMouseLeave = () => {
      visibleRef.current = false;
      setIsVisible(false);
      setLoupeSrc(null);
      activeLoupeElRef.current = null;
    };

    const handleMouseEnter = () => {
      visibleRef.current = true;
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    const animateTrail = () => {
      trailingPos.current.x += (mousePos.current.x - trailingPos.current.x) * 0.2;
      trailingPos.current.y += (mousePos.current.y - trailingPos.current.y) * 0.2;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${trailingPos.current.x}px, ${trailingPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      animationFrameId = requestAnimationFrame(animateTrail);
    };
    animationFrameId = requestAnimationFrame(animateTrail);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (!isVisible || isPointerHidden) return null;

  const isLoupeActive = isContactSheet && Boolean(loupeSrc);
  const ringSize = isLoupeActive ? '128px' : isHovered ? (cursorText ? '88px' : '48px') : '28px';

  return (
    <>
      {/* Precision center dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 pointer-events-none z-[9999] rounded-full transition-[opacity,width,height] duration-150 ${
          isContactSheet
            ? 'bg-[#E5A93C] ring-1 ring-[#E5A93C]/50 shadow-[0_0_8px_rgba(229,169,60,0.8)]'
            : 'bg-[#111110] ring-1 ring-white/85 shadow-[0_0_4px_rgba(0,0,0,0.45)]'
        }`}
        style={{
          width: isHovered || isLoupeActive ? '0px' : '6px',
          height: isHovered || isLoupeActive ? '0px' : '6px',
          opacity: isVisible ? 1 : 0,
        }}
      />

      {/* Trailing follower badge OR Darkroom 8x Optical Loupe */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 pointer-events-none z-[9998] rounded-full flex items-center justify-center overflow-hidden transition-[width,height,background-color,border-color,color] duration-200 ease-out font-sans-clean font-semibold text-[11px] uppercase tracking-widest shadow-2xl ${
          isLoupeActive
            ? 'border-2 border-[#E5A93C] bg-[#0A0A09] shadow-[0_0_32px_rgba(229,169,60,0.35)]'
            : isContactSheet
            ? 'text-[#0A0A09] bg-[#E5A93C] border border-[#E5A93C]'
            : 'text-white bg-[#111110] border border-white/25'
        }`}
        style={{
          width: ringSize,
          height: ringSize,
          opacity: isVisible ? 1 : 0,
        }}
      >
        {/* Magnified Optical Loupe View */}
        {isLoupeActive && (
          <div className="relative w-full h-full">
            <div
              ref={loupeCanvasRef}
              className="w-full h-full bg-no-repeat"
              style={{
                backgroundImage: `url(${loupeSrc})`,
                backgroundSize: '260% 260%',
              }}
            />
            {/* Optical Reticle Overlay */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              <span className="w-full h-[1px] bg-[#E5A93C]/35 absolute" />
              <span className="h-full w-[1px] bg-[#E5A93C]/35 absolute" />
              <span className="w-5 h-5 rounded-full border border-[#E5A93C]/80" />
            </div>
            <span className="absolute bottom-2 inset-x-0 text-center font-mono text-[10px] font-bold tracking-widest text-[#0A0A09] bg-[#E5A93C] py-0.5">
              8× LOUPE
            </span>
          </div>
        )}

        {/* Standard Editorial Cursor Text */}
        {!isLoupeActive && cursorText && (
          <span className="animate-fade-in text-center px-1 leading-tight select-none font-medium">
            {cursorText}
          </span>
        )}
      </div>
    </>
  );
};
