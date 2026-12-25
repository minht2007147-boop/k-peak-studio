import React, { useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';

export type CoverPaletteKey =
  | 'gold'
  | 'sapphire'
  | 'emerald'
  | 'violet'
  | 'rose';

interface HolographicSparkleCoverProps {
  palette: CoverPaletteKey;
  className?: string;
  children: React.ReactNode;
  enableTilt?: boolean;
  alwaysSparkle?: boolean;
}

const COVER_GRADIENTS: Record<
  CoverPaletteKey,
  { bg: string; borderGlow: string; patternTint: string }
> = {
  gold: {
    bg: 'from-[#B45309] via-[#D97706] to-[#F59E0B]',
    borderGlow: 'rgba(251, 191, 36, 0.92)',
    patternTint: 'rgba(255, 251, 235, 0.14)',
  },
  sapphire: {
    bg: 'from-[#3730A3] via-[#4F46E5] to-[#0284C7]',
    borderGlow: 'rgba(99, 102, 241, 0.9)',
    patternTint: 'rgba(224, 242, 254, 0.15)',
  },
  emerald: {
    bg: 'from-[#047857] via-[#059669] to-[#0D9488]',
    borderGlow: 'rgba(16, 185, 129, 0.9)',
    patternTint: 'rgba(209, 250, 229, 0.14)',
  },
  violet: {
    bg: 'from-[#5B21B6] via-[#7C3AED] to-[#A855F7]',
    borderGlow: 'rgba(168, 85, 247, 0.9)',
    patternTint: 'rgba(243, 232, 255, 0.15)',
  },
  rose: {
    bg: 'from-[#BE123C] via-[#E11D48] to-[#F43F5E]',
    borderGlow: 'rgba(244, 63, 94, 0.9)',
    patternTint: 'rgba(255, 228, 230, 0.15)',
  },
};

const SPARKLE_POSITIONS = [
  { top: '14%', left: '16%', size: '11px', delay: '0s' },
  { top: '26%', left: '78%', size: '13px', delay: '0.35s' },
  { top: '66%', left: '22%', size: '9px', delay: '0.7s' },
  { top: '74%', left: '84%', size: '12px', delay: '0.2s' },
  { top: '44%', left: '54%', size: '10px', delay: '0.55s' },
  { top: '18%', left: '46%', size: '8px', delay: '0.9s' },
  { top: '82%', left: '48%', size: '9px', delay: '0.45s' },
];

/**
 * 4-Layer High-Visibility Holographic Foil Sparkle Cover (60fps):
 * 1. 3D Micro-Tilt (±6deg) tracking pointer via MotionValue + Spring
 * 2. Prismatic Rainbow Foil Glare (conic + linear gradient, mix-blend-overlay, opacity 0.78 on hover)
 * 3. Diagonal Metallic Shimmer Sweep (skewX(-25deg)) triggered on hover enter
 * 4. 7 Twinkling 4-point CSS Sparkle Stars (✦) + Specular Glowing Border
 */
export const HolographicSparkleCover: React.FC<HolographicSparkleCoverProps> = ({
  palette,
  className = '',
  children,
  enableTilt = true,
  alwaysSparkle = false,
}) => {
  const [hovered, setHovered] = useState(false);

  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const mx = useMotionValue(50);
  const my = useMotionValue(35);
  const pxX = useMotionValue(-300);
  const pxY = useMotionValue(-300);

  const rotateX = useSpring(rawTiltX, { stiffness: 280, damping: 24 });
  const rotateY = useSpring(rawTiltY, { stiffness: 280, damping: 24 });

  // Layer 2: Prismatic Rainbow Foil Glare
  const prismFoilBg = useMotionTemplate`radial-gradient(240px circle at ${mx}% ${my}%, rgba(255,255,255,0.68) 0%, rgba(254,243,199,0.42) 22%, rgba(186,230,253,0.36) 44%, rgba(249,168,212,0.32) 64%, transparent 82%), conic-gradient(from 135deg at ${mx}% ${my}%, rgba(255,255,255,0.22), rgba(253,230,138,0.28), rgba(147,197,253,0.28), rgba(244,114,182,0.28), rgba(255,255,255,0.22))`;

  // Layer 4b: Specular Glowing Border tracking cursor
  const specularBorder = useMotionTemplate`radial-gradient(210px circle at ${pxX}px ${pxY}px, ${COVER_GRADIENTS[palette].borderGlow}, transparent 70%)`;

  const themeStyle = COVER_GRADIENTS[palette] ?? COVER_GRADIENTS.sapphire;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    mx.set(relX * 100);
    my.set(relY * 100);
    pxX.set(e.clientX - rect.left);
    pxY.set(e.clientY - rect.top);

    if (enableTilt) {
      rawTiltX.set((0.5 - relY) * 12); // ±6deg
      rawTiltY.set((relX - 0.5) * 12); // ±6deg
    }
  };

  const handleEnter = () => {
    setHovered(true);
  };

  const handleLeave = () => {
    setHovered(false);
    rawTiltX.set(0);
    rawTiltY.set(0);
    mx.set(50);
    my.set(35);
    pxX.set(-300);
    pxY.set(-300);
  };

  const isLit = hovered || alwaysSparkle;

  return (
    <div style={{ perspective: '900px' }} className="relative h-full w-full">
      <motion.div
        onMouseMove={handleMove}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        style={
          enableTilt
            ? {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
        className={`group relative overflow-hidden bg-gradient-to-br text-white ${themeStyle.bg} ${
          isLit ? 'holo-active' : ''
        } ${className}`}
      >
        {/* Subtle Korean Academic Geometric Lattice Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(${themeStyle.patternTint} 1.2px, transparent 1.2px), linear-gradient(125deg, rgba(255,255,255,0.12) 0%, transparent 48%, rgba(0,0,0,0.14) 100%)`,
            backgroundSize: '18px 18px, 100% 100%',
          }}
        />

        {/* Layer 2: High-Visibility Prismatic Rainbow Foil Glare */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-overlay transition-opacity duration-300"
          style={{
            background: prismFoilBg,
            opacity: hovered ? 0.82 : alwaysSparkle ? 0.34 : 0.16,
          }}
        />

        {/* Layer 3: Diagonal Metallic Shimmer Sweep */}
        <div
          aria-hidden="true"
          className="holo-shimmer-beam pointer-events-none absolute inset-y-0 left-0 w-1/2"
        />

        {/* Layer 4a: 7 Twinkling 4-Point Sparkle Stars (✦) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
            hovered ? 'opacity-100' : alwaysSparkle ? 'opacity-65' : 'opacity-25'
          }`}
        >
          {SPARKLE_POSITIONS.map((star, idx) => (
            <span
              key={idx}
              className="holo-sparkle-star absolute leading-none text-white select-none"
              style={{
                top: star.top,
                left: star.left,
                fontSize: star.size,
                animationDelay: star.delay,
              }}
            >
              ✦
            </span>
          ))}
        </div>

        {/* Layer 4b: Specular Cursor-Tracking Glowing Border */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] p-[1.5px] transition-opacity duration-200"
          style={{
            background: specularBorder,
            opacity: hovered ? 1 : 0,
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />

        {/* Actual Cover Content */}
        <div className="relative z-10 h-full w-full">{children}</div>
      </motion.div>
    </div>
  );
};
