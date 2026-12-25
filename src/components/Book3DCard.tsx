import React, { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { ArrowRight, Clock, Crown, Lock } from 'lucide-react';
import type { ExamTheme } from '../types';
import { SpotlightCard } from './SpotlightCard';

export type FlagshipColor = 'gold' | 'sapphire' | 'emerald';

interface Book3DCardProps {
  id: string;
  rankLabel: string;
  code: string;
  badgeText: string;
  titleEn: string;
  titleKr: string;
  subtitleVn: string;
  metaText: string;
  color: FlagshipColor;
  theme: ExamTheme;
  isVipLocked: boolean;
  bestScore?: number;
  onStart: () => void;
}

const PALETTE: Record<
  FlagshipColor,
  {
    coverGradient: string;
    spineColor: string;
    accentBorder: string;
    spotlight: string;
    borderGlow: string;
    badgeBg: string;
    foilTag: string;
  }
> = {
  gold: {
    coverGradient: 'linear-gradient(145deg, #F59E0B 0%, #D97706 55%, #92400E 100%)',
    spineColor: '#78350F',
    accentBorder: 'border-amber-200/90',
    spotlight: 'rgba(245, 158, 11, 0.09)',
    borderGlow: 'rgba(217, 119, 6, 0.55)',
    badgeBg: 'bg-[#FEF3C7] text-[#B45309]',
    foilTag: 'ROYAL GOLD EDITION',
  },
  sapphire: {
    coverGradient: 'linear-gradient(145deg, #3B82F6 0%, #1D4ED8 55%, #1E3A8A 100%)',
    spineColor: '#172554',
    accentBorder: 'border-blue-200/90',
    spotlight: 'rgba(59, 130, 246, 0.09)',
    borderGlow: 'rgba(29, 78, 216, 0.55)',
    badgeBg: 'bg-[#E0F2FE] text-[#0284C7]',
    foilTag: 'DEEP SAPPHIRE EDITION',
  },
  emerald: {
    coverGradient: 'linear-gradient(145deg, #10B981 0%, #047857 55%, #064E3B 100%)',
    spineColor: '#022C22',
    accentBorder: 'border-emerald-200/90',
    spotlight: 'rgba(16, 185, 129, 0.09)',
    borderGlow: 'rgba(4, 120, 87, 0.55)',
    badgeBg: 'bg-[#DCFCE7] text-[#15803D]',
    foilTag: 'IMPERIAL EMERALD EDITION',
  },
};

export const Book3DCard: React.FC<Book3DCardProps> = ({
  id,
  rankLabel,
  code,
  badgeText,
  titleEn,
  titleKr,
  subtitleVn,
  metaText,
  color,
  theme,
  isVipLocked,
  bestScore,
  onStart,
}) => {
  const bookRef = useRef<HTMLDivElement | null>(null);
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const rotateX = useSpring(rawRx, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRy, { stiffness: 260, damping: 24 });

  const sheen = useMotionTemplate`linear-gradient(125deg, transparent 22%, rgba(255,255,255,0.48) ${glareX}%, rgba(255,255,255,0.12) ${glareY}%, transparent 78%)`;

  const p = PALETTE[color];
  const isSlate = theme === 'slate';

  const handleBookMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = bookRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRx.set((0.5 - py) * 20);
    rawRy.set((px - 0.5) * 24);
    glareX.set(Math.round(px * 70 + 15));
    glareY.set(Math.round(py * 60 + 25));
  };

  const handleBookLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  return (
    <SpotlightCard
      id={id}
      spotlightColor={p.spotlight}
      borderGlowColor={p.borderGlow}
      className={`border ${
        isSlate
          ? 'border-[#2E3340] bg-[#1E2128]'
          : `${p.accentBorder} bg-white shadow-[0_6px_24px_rgba(15,23,42,0.05)]`
      }`}
    >
      <div className="flex h-full flex-col justify-between p-5">
        {/* Top Row: Flagship Badge + VIP/Code */}
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${p.badgeBg}`}
          >
            {rankLabel} · {badgeText}
          </span>
          <div className="flex items-center gap-1.5">
            {isVipLocked ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800">
                <Crown className="h-3 w-3 text-amber-600" />
                VIP
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                MỞ KHÓA
              </span>
            )}
            <span className="font-mono text-xs font-semibold text-[#64748B]">
              {code}
            </span>
          </div>
        </div>

        {/* 3D Protruding Book Cover Stage */}
        <div
          ref={bookRef}
          onMouseMove={handleBookMove}
          onMouseLeave={handleBookLeave}
          onClick={onStart}
          className="my-5 flex cursor-pointer items-center justify-center py-2"
          style={{ perspective: 950 }}
        >
          <motion.div
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }}
            className="relative h-44 w-36 select-none sm:h-48 sm:w-40"
          >
            {/* Book Paper Stack Edge (Right side) */}
            <div
              className="absolute top-1.5 right-[-6px] bottom-1.5 w-2.5 rounded-r-sm bg-gradient-to-r from-slate-200 via-white to-slate-300 shadow-inner"
              style={{ transform: 'translateZ(-6px)' }}
            />

            {/* Book Spine (Left side) */}
            <div
              className="absolute top-0 bottom-0 left-0 w-4 rounded-l-lg shadow-inner"
              style={{
                background: p.spineColor,
                transform: 'translateZ(2px)',
              }}
            />

            {/* Main 3D Front Cover */}
            <div
              className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-r-xl rounded-l-md p-4 pl-6 text-white shadow-[0_18px_32px_-12px_rgba(15,23,42,0.45)]"
              style={{ background: p.coverGradient }}
            >
              {/* Metallic diagonal sheen glare */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ background: sheen }}
              />

              {/* Spine crease highlight */}
              <div className="pointer-events-none absolute inset-y-0 left-4 w-px bg-white/30" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="rounded bg-white/20 px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wider backdrop-blur-xs">
                  {code}
                </span>
                <Crown className="h-3.5 w-3.5 text-white/90" />
              </div>

              <div className="relative z-10 space-y-1">
                <div className="text-[9px] font-bold tracking-[0.14em] text-white/80 uppercase">
                  {p.foilTag}
                </div>
                <div className="kr-text text-sm leading-snug font-extrabold drop-shadow-xs">
                  {titleKr}
                </div>
              </div>

              <div className="relative z-10 border-t border-white/25 pt-2 text-[10px] font-semibold tracking-wide text-white/90">
                KYUNGHEE 3 · K-PEAK
              </div>
            </div>
          </motion.div>
        </div>

        {/* Info & Action Footer */}
        <div>
          <h3
            className={`text-[15px] leading-snug font-extrabold ${
              isSlate ? 'text-white' : 'text-[#0F172A]'
            }`}
          >
            {titleEn}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
            {subtitleVn}
          </p>

          <div
            className={`mt-4 flex items-center justify-between border-t pt-3 ${
              isSlate ? 'border-[#2E3340]' : 'border-slate-100'
            }`}
          >
            <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
              <Clock className="h-3.5 w-3.5" />
              <span>{metaText}</span>
              {bestScore !== undefined && (
                <span className="ml-1 font-mono font-bold text-emerald-600">
                  · {bestScore}%
                </span>
              )}
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={onStart}
              className="inline-flex items-center gap-1 rounded-full bg-[#4F46E5] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#4338CA]"
            >
              {isVipLocked ? (
                <>
                  <Lock className="h-3 w-3" />
                  <span>Mở VIP</span>
                </>
              ) : (
                <>
                  <span>Vào thi</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </>
              )}
            </motion.button>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
};
