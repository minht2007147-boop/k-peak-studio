import React, { useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { Check } from 'lucide-react';

export type CoverPaletteKey =
  | 'gold'
  | 'sapphire'
  | 'emerald'
  | 'violet'
  | 'rose'
  | 'silverBlue';

interface HolographicSparkleCoverProps {
  palette: CoverPaletteKey;
  className?: string;
  children: React.ReactNode;
  enableTilt?: boolean;
  alwaysSparkle?: boolean;
  isMastered?: boolean;
}

const COVER_GRADIENTS: Record<
  CoverPaletteKey,
  { bg: string; borderGlow: string; patternTint: string }
> = {
  gold: {
    bg: 'from-[#92400E] via-[#D97706] to-[#F59E0B]',
    borderGlow: 'rgba(253, 224, 71, 0.98)',
    patternTint: 'rgba(255, 251, 235, 0.16)',
  },
  sapphire: {
    bg: 'from-[#1E1B4B] via-[#4F46E5] to-[#0284C7]',
    borderGlow: 'rgba(165, 180, 252, 0.96)',
    patternTint: 'rgba(224, 242, 254, 0.16)',
  },
  emerald: {
    bg: 'from-[#064E3B] via-[#059669] to-[#0D9488]',
    borderGlow: 'rgba(110, 231, 183, 0.95)',
    patternTint: 'rgba(209, 250, 229, 0.15)',
  },
  violet: {
    bg: 'from-[#3B0764] via-[#7C3AED] to-[#A855F7]',
    borderGlow: 'rgba(216, 180, 254, 0.96)',
    patternTint: 'rgba(243, 232, 255, 0.16)',
  },
  rose: {
    bg: 'from-[#881337] via-[#E11D48] to-[#F43F5E]',
    borderGlow: 'rgba(253, 164, 175, 0.96)',
    patternTint: 'rgba(255, 228, 230, 0.16)',
  },
  silverBlue: {
    bg: 'from-[#0F172A] via-[#1E40AF] to-[#0369A1]',
    borderGlow: 'rgba(186, 230, 253, 0.98)',
    patternTint: 'rgba(226, 232, 240, 0.18)',
  },
};

const SPARKLE_POSITIONS = [
  { top: '13%', left: '14%', size: '12px', delay: '0s' },
  { top: '22%', left: '80%', size: '14px', delay: '0.28s' },
  { top: '64%', left: '20%', size: '10px', delay: '0.62s' },
  { top: '72%', left: '85%', size: '13px', delay: '0.18s' },
  { top: '42%', left: '52%', size: '11px', delay: '0.48s' },
  { top: '16%', left: '46%', size: '9px', delay: '0.82s' },
  { top: '80%', left: '49%', size: '10px', delay: '0.4s' },
  { top: '48%', left: '88%', size: '9px', delay: '0.7s' },
];

/**
 * v6.0 High-Visibility 3-Layer Holographic Foil Sparkle Cover (60fps):
 * 1. 3D Micro-Tilt (±6deg) + diagonal pearlescent rainbow foil (opacity: 0.85 on hover, mix-blend-color-dodge + overlay)
 * 2. 2px Specular Glowing Border (Gold -> Indigo -> White) chasing cursor along card edge
 * 3. 8 Twinkling 4-point CSS Sparkle Stars (✦) + optional Golden "✓ MASTERED" Seal
 */
export const HolographicSparkleCover: React.FC<HolographicSparkleCoverProps> = ({
  palette,
  className = '',
  children,
  enableTilt = true,
  alwaysSparkle = false,
  isMastered = false,
}) => {
  const [hovered, setHovered] = useState(false);

  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const mx = useMotionValue(50);
  const my = useMotionValue(35);
  const pxX = useMotionValue(-300);
  const pxY = useMotionValue(-300);

  const rotateX = useSpring(rawTiltX, { stiffness: 290, damping: 23 });
  const rotateY = useSpring(rawTiltY, { stiffness: 290, damping: 23 });

  const themeStyle = COVER_GRADIENTS[palette] ?? COVER_GRADIENTS.sapphire;

  // Layer 1: High-visibility Pearlescent Rainbow Foil Glare (0.85 opacity on hover)
  const prismFoilBg = useMotionTemplate`radial-gradient(250px circle at ${mx}% ${my}%, rgba(255,255,255,0.78) 0%, rgba(254,240,138,0.52) 22%, rgba(165,243,252,0.44) 44%, rgba(249,168,212,0.40) 64%, transparent 84%), conic-gradient(from 130deg at ${mx}% ${my}%, rgba(255,255,255,0.32), rgba(253,224,71,0.38), rgba(129,140,248,0.38), rgba(244,114,182,0.38), rgba(255,255,255,0.32))`;

  // Layer 2: 2px Specular Border (Brushed Gold -> Royal Indigo -> White)
  const specularBorder = useMotionTemplate`radial-gradient(230px circle at ${pxX}px ${pxY}px, #FEF08A 0%, ${themeStyle.borderGlow} 38%, rgba(79,70,229,0.75) 65%, transparent 78%)`;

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
    <div style={{ perspective: '920px' }} className="relative h-full w-full">
      <motion.div
        onMouseMove={handleMove}
        onMouseEnter={() => setHovered(true)}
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
        {/* Subtle Korean Academic Lattice Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(${themeStyle.patternTint} 1.25px, transparent 1.25px), linear-gradient(125deg, rgba(255,255,255,0.14) 0%, transparent 48%, rgba(0,0,0,0.16) 100%)`,
            backgroundSize: '18px 18px, 100% 100%',
          }}
        />

        {/* Layer 1a: High-Visibility Prismatic Rainbow Foil (opacity 0.85 on hover) */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-overlay transition-opacity duration-200"
          style={{
            background: prismFoilBg,
            opacity: hovered ? 0.86 : alwaysSparkle ? 0.42 : 0.18,
          }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-color-dodge transition-opacity duration-200"
          style={{
            background: prismFoilBg,
            opacity: hovered ? 0.36 : alwaysSparkle ? 0.15 : 0,
          }}
        />

        {/* Layer 1b: Diagonal Metallic Shimmer Sweep */}
        <div
          aria-hidden="true"
          className="holo-shimmer-beam pointer-events-none absolute inset-y-0 left-0 w-1/2"
        />

        {/* Layer 3: 8 Twinkling 4-Point Sparkle Stars (✦) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${
            hovered ? 'opacity-100' : alwaysSparkle ? 'opacity-75' : 'opacity-30'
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

        {/* Layer 2: 2px Specular Cursor-Tracking Glowing Border */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] p-[2px] transition-opacity duration-150"
          style={{
            background: specularBorder,
            opacity: hovered ? 1 : alwaysSparkle ? 0.55 : 0,
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />

        {/* Golden Metallic "✓ MASTERED" Seal when Vocab Quiz >= 80% */}
        {isMastered && (
          <div
            data-testid="mastered-foil-seal"
            className="pointer-events-none absolute right-2.5 bottom-2.5 z-20 inline-flex items-center gap-1 rounded-full border border-amber-200/90 bg-gradient-to-r from-[#FDE68A] via-[#F59E0B] to-[#D97706] px-2.5 py-0.5 font-mono text-[10px] font-black tracking-wider text-[#451A03] shadow-[0_4px_14px_rgba(245,158,11,0.55)]"
          >
            <Check className="h-3 w-3 stroke-[3]" />
            <span>MASTERED</span>
          </div>
        )}

        {/* Cover Content */}
        <div className="relative z-10 h-full w-full">{children}</div>
      </motion.div>
    </div>
  );
};
