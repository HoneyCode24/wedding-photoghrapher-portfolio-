import React, { useMemo } from 'react';
import { type FilmStripFrameItem, DEFAULT_FILM_FRAMES } from '../data/filmStripFrames';

export type { FilmStripFrameItem };

export interface FilmStripMarqueeProps {
  frames?: FilmStripFrameItem[];
  images?: string[];
  speed?: number; // animation duration in seconds (default: 40)
  isPlaying?: boolean;
  className?: string;
  onSelectImage?: (index: number, frame: FilmStripFrameItem) => void;
}

// Physical Dimensions of the Enlarged Cinematic 35mm Ribbon
const TOTAL_FRAMES = 8;
const FRAME_PITCH = 472; // Pitch per frame (wide, grand presence)
const LOOP_WIDTH = TOTAL_FRAMES * FRAME_PITCH; // 3776px single seamless loop
const GAP = 32; // Inter-frame divider bar width
const FRAME_WIDTH = FRAME_PITCH - GAP; // 440px wide photographic frame
const FRAME_HEIGHT = 295; // 295px high (native 3:2 landscape photographic ratio ~1.492)
const H_HALF = FRAME_HEIGHT / 2; // 147.5px
const RAIL_HEIGHT = 56; // Top & bottom sprocket rail height
const RIBBON_HALF = H_HALF + RAIL_HEIGHT; // 203.5px (Total ribbon height: 407px)
const SVG_HEIGHT = 620;
const Y_CENTER = SVG_HEIGHT / 2; // 310px

// Continuous periodic sine wave: exactly 2 full wave cycles across 3776px
const getWaveY = (x: number): number => {
  const theta = (2 * Math.PI * x) / LOOP_WIDTH;
  return 48 * Math.sin(2 * theta) + 14 * Math.sin(4 * theta - 0.4);
};

// Derivative dy/dx for tangent slope and normal calculation
const getWaveSlope = (x: number): number => {
  const theta = (2 * Math.PI * x) / LOOP_WIDTH;
  const dTheta = (2 * Math.PI) / LOOP_WIDTH;
  return (
    48 * 2 * dTheta * Math.cos(2 * theta) +
    14 * 4 * dTheta * Math.cos(4 * theta - 0.4)
  );
};

// Map position string to SVG preserveAspectRatio alignment
const getSvgPreserveAspectRatio = (pos?: string): string => {
  if (!pos) return 'xMidYMid slice';
  const p = pos.toLowerCase();

  const hasTop = p.includes('top') || p.includes('20%') || p.includes('30%') || p.includes('25%') || p.includes('35%');
  const hasBottom = p.includes('bottom') || p.includes('70%') || p.includes('75%') || p.includes('80%');
  const hasLeft = p.includes('left') || p.includes('20%') || p.includes('30%');
  const hasRight = p.includes('right') || p.includes('65%') || p.includes('70%') || p.includes('80%');

  let xAlign = 'xMid';
  let yAlign = 'YMid';

  if (hasLeft) xAlign = 'xMin';
  else if (hasRight) xAlign = 'xMax';

  if (hasTop) yAlign = 'YMin';
  else if (hasBottom) yAlign = 'YMax';

  return `${xAlign}${yAlign} slice`;
};

// Generate curved frame aperture path that exactly matches the filmstrip curvature
const generateCurvedFramePath = (x0: number, x1: number, r: number = 10, steps: number = 14): string => {
  const topPts: [number, number][] = [];
  const btmPts: [number, number][] = [];

  for (let s = 0; s <= steps; s++) {
    const t = s / steps;
    const x = x0 + r + t * (x1 - x0 - 2 * r);
    const y = Y_CENTER + getWaveY(x);
    topPts.push([x, y - H_HALF]);
    btmPts.push([x, y + H_HALF]);
  }

  const yTop0 = Y_CENTER + getWaveY(x0) - H_HALF;
  const yBtm0 = Y_CENTER + getWaveY(x0) + H_HALF;
  const yTop1 = Y_CENTER + getWaveY(x1) - H_HALF;
  const yBtm1 = Y_CENTER + getWaveY(x1) + H_HALF;

  let d = `M ${(x0 + r).toFixed(1)},${topPts[0][1].toFixed(1)}`;
  for (let s = 1; s <= steps; s++) {
    d += ` L ${topPts[s][0].toFixed(1)},${topPts[s][1].toFixed(1)}`;
  }

  // Top right corner
  d += ` Q ${x1.toFixed(1)},${yTop1.toFixed(1)} ${x1.toFixed(1)},${(yTop1 + r).toFixed(1)}`;
  // Right edge
  d += ` L ${x1.toFixed(1)},${(yBtm1 - r).toFixed(1)}`;
  // Bottom right corner
  d += ` Q ${x1.toFixed(1)},${yBtm1.toFixed(1)} ${(x1 - r).toFixed(1)},${btmPts[steps][1].toFixed(1)}`;

  // Bottom edge reverse
  for (let s = steps - 1; s >= 0; s--) {
    d += ` L ${btmPts[s][0].toFixed(1)},${btmPts[s][1].toFixed(1)}`;
  }

  // Bottom left corner
  d += ` Q ${x0.toFixed(1)},${yBtm0.toFixed(1)} ${x0.toFixed(1)},${(yBtm0 - r).toFixed(1)}`;
  // Left edge
  d += ` L ${x0.toFixed(1)},${(yTop0 + r).toFixed(1)}`;
  // Top left corner
  d += ` Q ${x0.toFixed(1)},${yTop0.toFixed(1)} ${(x0 + r).toFixed(1)},${topPts[0][1].toFixed(1)}`;
  d += ' Z';

  return d;
};

interface SvgSegmentProps {
  idPrefix: string;
  frames: FilmStripFrameItem[];
  onSelectImage?: (index: number, frame: FilmStripFrameItem) => void;
}

const FilmStripSvgSegment: React.FC<SvgSegmentProps> = ({
  idPrefix,
  frames,
  onSelectImage,
}) => {
  // Pre-calculate continuous ribbon body and boundary paths
  const { ribbonPath, topEdgePath, bottomEdgePath } = useMemo(() => {
    const steps = 160;
    const topPts: [number, number][] = [];
    const btmPts: [number, number][] = [];

    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * LOOP_WIDTH;
      const y = Y_CENTER + getWaveY(x);

      topPts.push([x, y - RIBBON_HALF]);
      btmPts.push([x, y + RIBBON_HALF]);
    }

    const topStr = topPts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L ');
    const btmStr = btmPts
      .slice()
      .reverse()
      .map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`)
      .join(' L ');

    const ribbon = `M ${topStr} L ${btmStr} Z`;
    const topEdge = `M ${topStr}`;
    const bottomEdge = `M ${btmPts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L ')}`;

    return { ribbonPath: ribbon, topEdgePath: topEdge, bottomEdgePath: bottomEdge };
  }, []);

  // Pre-calculate sprocket perforations locked to frame registers (6 per frame)
  const sprockets = useMemo(() => {
    const list: Array<{
      xTop: number;
      yTop: number;
      xBtm: number;
      yBtm: number;
      angle: number;
    }> = [];

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const xc = i * FRAME_PITCH + FRAME_PITCH / 2;
      for (let k = 0; k < 6; k++) {
        const xs = xc - 196.7 + k * 78.67;
        const ys = Y_CENTER + getWaveY(xs);
        const slope = getWaveSlope(xs);
        const angle = Math.atan(slope) * (180 / Math.PI);

        // Position exactly in the center of the 56px top and bottom rails (14px margins)
        list.push({
          xTop: xs,
          yTop: ys - (H_HALF + 28),
          xBtm: xs,
          yBtm: ys + (H_HALF + 28),
          angle,
        });
      }
    }

    return list;
  }, []);

  // Pre-calculate frame layout data with synchronized curved paths
  const frameLayouts = useMemo(() => {
    return frames.slice(0, TOTAL_FRAMES).map((item, i) => {
      const x0 = i * FRAME_PITCH + GAP / 2;
      const x1 = (i + 1) * FRAME_PITCH - GAP / 2;
      const xc = (x0 + x1) / 2;
      const yc = Y_CENTER + getWaveY(xc);
      const slope = getWaveSlope(xc);
      const angle = Math.atan(slope) * (180 / Math.PI);
      const curvedPath = generateCurvedFramePath(x0, x1, 10, 14);

      return {
        ...item,
        index: i,
        x0,
        x1,
        xc,
        yc,
        angle,
        w: FRAME_WIDTH,
        curvedPath,
      };
    });
  }, [frames]);

  return (
    <svg
      viewBox={`0 0 ${LOOP_WIDTH} ${SVG_HEIGHT}`}
      className="h-[270px] sm:h-[440px] lg:h-[600px] w-auto shrink-0 block select-none pointer-events-auto"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Film Base Linear Gradient (Obsidian with subtle slate-cyan sheen) */}
        <linearGradient id={`${idPrefix}-film-body`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#141a22" />
          <stop offset="25%" stopColor="#0b0f15" />
          <stop offset="75%" stopColor="#070a0e" />
          <stop offset="100%" stopColor="#141a22" />
        </linearGradient>

        {/* Soft Drop Shadow Filter for Physical Ribbon Depth on White Canvas */}
        <filter id={`${idPrefix}-film-shadow`} x="-5%" y="-20%" width="110%" height="150%">
          <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#000000" floodOpacity="0.22" />
        </filter>

        {/* Atmospheric Film Vignette Filter for Photographic Frames */}
        <radialGradient id={`${idPrefix}-vignette`} cx="50%" cy="50%" r="65%">
          <stop offset="48%" stopColor="rgba(0, 0, 0, 0)" />
          <stop offset="100%" stopColor="rgba(0, 0, 0, 0.38)" />
        </radialGradient>

        {/* Acetate Specular Sheen Gradient (Physical Gloss Reflection) */}
        <linearGradient id={`${idPrefix}-acetate-specular`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(255, 255, 255, 0)" />
          <stop offset="40%" stopColor="rgba(255, 255, 255, 0)" />
          <stop offset="48%" stopColor="rgba(255, 255, 255, 0.15)" />
          <stop offset="50%" stopColor="rgba(255, 255, 255, 0.45)" />
          <stop offset="52%" stopColor="rgba(255, 255, 255, 0.18)" />
          <stop offset="60%" stopColor="rgba(255, 255, 255, 0)" />
          <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
        </linearGradient>

        {/* Continuous Ribbon Body ClipPath for Sheen Reflection */}
        <clipPath id={`${idPrefix}-ribbon-clip`}>
          <path d={ribbonPath} />
        </clipPath>

        {/* Geometric ClipPath for each individual frame matching the curved ribbon */}
        {frameLayouts.map((fl) => (
          <clipPath key={`clip-${fl.id}`} id={`${idPrefix}-clip-${fl.id}`}>
            <path d={fl.curvedPath} />
          </clipPath>
        ))}
      </defs>

      {/* =================================================================== */}
      {/* 1. CONTINUOUS FILM STRIP BODY (Dark Charcoal / Deep Obsidian)      */}
      {/* =================================================================== */}
      <g filter={`url(#${idPrefix}-film-shadow)`}>
        {/* Main Ribbon Body Polygon */}
        <path
          d={ribbonPath}
          fill={`url(#${idPrefix}-film-body)`}
          stroke="rgba(0, 0, 0, 0.12)"
          strokeWidth="1"
        />

        {/* Top Rail Specular Highlight Line */}
        <path
          d={topEdgePath}
          fill="none"
          stroke="rgba(255, 255, 255, 0.42)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Bottom Rail Subtle Edge Reflection */}
        <path
          d={bottomEdgePath}
          fill="none"
          stroke="rgba(255, 255, 255, 0.22)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>

      {/* =================================================================== */}
      {/* 1B. TRANSLUCENT ACETATE SPECULAR SHEEN (Physical Glass Reflection) */}
      {/* =================================================================== */}
      <g clipPath={`url(#${idPrefix}-ribbon-clip)`} pointerEvents="none" className="mix-blend-screen">
        <g className="animate-film-sheen opacity-70">
          <rect
            x={0}
            y={0}
            width={LOOP_WIDTH}
            height={SVG_HEIGHT}
            fill={`url(#${idPrefix}-acetate-specular)`}
          />
        </g>
      </g>

      {/* =================================================================== */}
      {/* 2. SPROCKET HOLES (Evenly Spaced 35mm Perforations with Silver Edges)*/}
      {/* =================================================================== */}
      <g>
        {sprockets.map((sp, idx) => (
          <g key={`sprock-${idx}`}>
            {/* Top Perforation Hole (28px height, 20px width, 14px margins) */}
            <rect
              x={-10}
              y={-14}
              width={20}
              height={28}
              rx="4"
              ry="4"
              fill="#03060a"
              stroke="rgba(220, 235, 250, 0.52)"
              strokeWidth="1.3"
              transform={`translate(${sp.xTop.toFixed(1)}, ${sp.yTop.toFixed(1)}) rotate(${sp.angle.toFixed(1)})`}
            />

            {/* Bottom Perforation Hole */}
            <rect
              x={-10}
              y={-14}
              width={20}
              height={28}
              rx="4"
              ry="4"
              fill="#03060a"
              stroke="rgba(220, 235, 250, 0.52)"
              strokeWidth="1.3"
              transform={`translate(${sp.xBtm.toFixed(1)}, ${sp.yBtm.toFixed(1)}) rotate(${sp.angle.toFixed(1)})`}
            />
          </g>
        ))}
      </g>

      {/* =================================================================== */}
      {/* 3. INTER-FRAME DIVIDERS & REGISTRATION MARKS                        */}
      {/* =================================================================== */}
      <g>
        {frameLayouts.map((fl) => (
          <g key={`divider-${fl.id}`}>
            {fl.index < TOTAL_FRAMES - 1 && (
              <g>
                <line
                  x1={fl.x1 + GAP / 2}
                  y1={fl.yc - H_HALF + 15}
                  x2={fl.x1 + GAP / 2}
                  y2={fl.yc + H_HALF - 15}
                  stroke="rgba(255, 255, 255, 0.16)"
                  strokeWidth="1.2"
                />
                <circle cx={fl.x1 + GAP / 2} cy={fl.yc - 80} r="3" fill="#E5A93C" opacity="0.85" />
                <circle cx={fl.x1 + GAP / 2} cy={fl.yc + 80} r="3" fill="#E5A93C" opacity="0.85" />
              </g>
            )}
          </g>
        ))}
      </g>

      {/* =================================================================== */}
      {/* 4. PHOTOGRAPHIC FRAMES (Curved Negative Aperture with Real Photos)  */}
      {/* =================================================================== */}
      <g>
        {frameLayouts.map((fl) => (
          <g
            key={`frame-group-${fl.id}`}
            data-cursor="Inspect"
            className="cursor-pointer group"
            onClick={() => {
              if (onSelectImage) {
                onSelectImage(fl.index, fl);
              }
            }}
          >
            {/* Dark Photocell Well Backing (renders instantly while photo loads) */}
            <path d={fl.curvedPath} fill="#05080c" />

            {/* Actual Wedding Photograph, clipped to the curved frame aperture */}
            <g clipPath={`url(#${idPrefix}-clip-${fl.id})`}>
              {/* Local Coordinate Group: Center is (0, 0). Scaling around (0, 0) expands equally without shifting left! */}
              <g
                transform={`translate(${fl.xc.toFixed(1)}, ${fl.yc.toFixed(1)}) rotate(${fl.angle.toFixed(1)})`}
              >
                <image
                  href={fl.src}
                  x={-fl.w / 2}
                  y={-FRAME_HEIGHT / 2}
                  width={fl.w}
                  height={FRAME_HEIGHT}
                  preserveAspectRatio={getSvgPreserveAspectRatio(fl.position)}
                  style={{
                    transformOrigin: '0px 0px',
                  }}
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />

                {/* Subtle Analog Emulsion Vignette */}
                <rect
                  x={-fl.w / 2}
                  y={-FRAME_HEIGHT / 2}
                  width={fl.w}
                  height={FRAME_HEIGHT}
                  fill={`url(#${idPrefix}-vignette)`}
                  pointerEvents="none"
                />
              </g>
            </g>

            {/* Crisp Silver/White Film Frame Border */}
            <path
              d={fl.curvedPath}
              fill="none"
              stroke="rgba(255, 255, 255, 0.45)"
              strokeWidth="1.8"
              className="transition-all duration-300 group-hover:stroke-[#E5A93C] group-hover:stroke-[2.5]"
              pointerEvents="none"
            />

            {/* Subtle Inner Frame Inset Stroke */}
            <path
              d={fl.curvedPath}
              fill="none"
              stroke="rgba(0, 0, 0, 0.45)"
              strokeWidth="1"
              className="pointer-events-none"
            />
          </g>
        ))}
      </g>
    </svg>
  );
};

export const FilmStripMarquee: React.FC<FilmStripMarqueeProps> = ({
  frames,
  images,
  speed = 40,
  isPlaying = true,
  className = '',
  onSelectImage,
}) => {
  // Normalize input: use frames if provided, or map simple image URLs to frame objects
  const activeFrames: FilmStripFrameItem[] = useMemo(() => {
    if (frames && frames.length > 0) {
      return frames;
    }
    if (images && images.length > 0) {
      return images.slice(0, TOTAL_FRAMES).map((src, i) => {
        const fallback = DEFAULT_FILM_FRAMES[i % DEFAULT_FILM_FRAMES.length];
        return {
          id: `frame-0${i + 1}`,
          src,
          title: fallback.title,
          couple: fallback.couple,
          location: fallback.location,
          film: fallback.film,
          position: fallback.position || 'center',
        };
      });
    }
    return DEFAULT_FILM_FRAMES;
  }, [frames, images]);

  return (
    <div
      className={`relative w-full overflow-hidden select-none py-3 sm:py-6 ${className}`}
      style={{
        perspective: '1400px',
        perspectiveOrigin: '50% 45%',
        maskImage:
          'linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)',
      }}
    >
      {/* 3D Tilted Floating Ribbon Stage */}
      <div
        className="relative w-full flex items-center justify-start"
        style={{
          transformStyle: 'preserve-3d',
          transform: 'rotateX(4.5deg) rotateZ(-0.7deg)',
        }}
      >
        {/* Continuous Left-to-Right Moving Track */}
        <div
          className="animate-filmstrip-ltr flex items-center shrink-0"
          style={{
            animationPlayState: isPlaying ? 'running' : 'paused',
            // @ts-expect-error custom CSS property for dynamic speed
            '--filmstrip-speed': `${speed}s`,
          }}
        >
          {/* Segment 1 */}
          <FilmStripSvgSegment
            idPrefix="strip-a"
            frames={activeFrames}
            onSelectImage={onSelectImage}
          />

          {/* Segment 2 (Identical Duplicate for Seamless Infinite Left-to-Right Loop) */}
          <FilmStripSvgSegment
            idPrefix="strip-b"
            frames={activeFrames}
            onSelectImage={onSelectImage}
          />
        </div>
      </div>
    </div>
  );
};
