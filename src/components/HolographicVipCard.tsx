import React, { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { Crown, Sparkles, Wifi } from 'lucide-react';

interface HolographicVipCardProps {
  holderName: string;
  tierLabel?: string;
}

/**
 * Interactive 3D Metallic Holographic VIP Card (credit-card ratio 1.586:1).
 * Uses framer-motion MotionValues + mix-blend-color-dodge iridescent prism foil
 * shifting smoothly at 60fps with cursor angle.
 */
export const HolographicVipCard: React.FC<HolographicVipCardProps> = ({
  holderName,
  tierLabel = 'VIP ELITE',
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const bgX = useMotionValue(50);
  const bgY = useMotionValue(50);
  const angle = useMotionValue(125);

  const rotateX = useSpring(rawRx, { stiffness: 220, damping: 20 });
  const rotateY = useSpring(rawRy, { stiffness: 220, damping: 20 });

  const prismGradient = useMotionTemplate`linear-gradient(${angle}deg, rgba(255,0,128,0.34) 0%, rgba(255,204,0,0.38) 22%, rgba(0,255,179,0.34) 45%, rgba(56,189,248,0.42) 68%, rgba(168,85,247,0.38) 88%, rgba(255,255,255,0.45) 100%)`;
  const radialGlare = useMotionTemplate`radial-gradient(280px circle at ${bgX}% ${bgY}%, rgba(255,255,255,0.52), transparent 65%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRx.set((0.5 - py) * 22);
    rawRy.set((px - 0.5) * 26);
    bgX.set(Math.round(px * 100));
    bgY.set(Math.round(py * 100));
    angle.set(Math.round(95 + px * 90 + py * 35));
  };

  const handleMouseLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
    bgX.set(50);
    bgY.set(50);
    angle.set(125);
  };

  return (
    <div
      className="mx-auto w-full max-w-[400px] py-2"
      style={{ perspective: 1100 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          aspectRatio: '1.586 / 1',
        }}
        className="relative w-full cursor-pointer overflow-hidden rounded-[22px] border border-amber-300/40 bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#0F172A] p-6 text-white shadow-[0_26px_60px_-18px_rgba(49,46,129,0.55)] select-none"
      >
        {/* Micro-dot metallic texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.55) 0.75px, transparent 0.75px)',
            backgroundSize: '10px 10px',
          }}
        />

        {/* Iridescent Prism Foil Layer */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-75 mix-blend-color-dodge"
          style={{ background: prismGradient }}
        />

        {/* Specular Mouse Glare */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-80 mix-blend-overlay"
          style={{ background: radialGlare }}
        />

        {/* Card Content */}
        <div className="relative z-10 flex h-full flex-col justify-between">
          {/* Top Bar */}
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-[0.2em] text-amber-300 uppercase">
                <Crown className="h-3.5 w-3.5" />
                K-PEAK {tierLabel}
              </div>
              <div className="kr-text mt-0.5 text-xs font-medium text-indigo-200/90">
                경희 한국어 3 · KYUNGHEE 3
              </div>
            </div>
            <Wifi className="h-4 w-4 rotate-90 text-white/60" />
          </div>

          {/* Metallic EMV Chip + Serial */}
          <div className="flex items-center justify-between gap-4">
            <div className="h-9 w-12 rounded-lg border border-amber-200/60 bg-gradient-to-br from-amber-200 via-yellow-400 to-amber-600 p-1 shadow-inner">
              <div className="grid h-full w-full grid-cols-3 gap-0.5 opacity-60">
                <span className="rounded-[1px] border border-amber-900/50" />
                <span className="rounded-[1px] border border-amber-900/50" />
                <span className="rounded-[1px] border border-amber-900/50" />
              </div>
            </div>

            <div className="font-mono text-sm font-bold tracking-[0.18em] text-white/95 drop-shadow-xs">
              KP-ELITE-2026
            </div>
          </div>

          {/* Holder Name & Validity */}
          <div className="flex items-end justify-between border-t border-white/15 pt-3">
            <div>
              <div className="text-[9px] font-semibold tracking-widest text-indigo-200/70 uppercase">
                MEMBER HOLDER
              </div>
              <div className="mt-0.5 text-sm font-bold tracking-wide text-white uppercase">
                {holderName || 'KYUNGHEE SCHOLAR'}
              </div>
            </div>
            <div className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold text-amber-200 backdrop-blur-xs">
              <Sparkles className="h-3 w-3" />
              LIFETIME ACCESS
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
