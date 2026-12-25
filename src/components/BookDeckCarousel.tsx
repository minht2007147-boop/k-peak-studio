import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  Crown,
  Headphones,
  Layers,
  Lock,
  Sparkles,
} from 'lucide-react';
import type { ExamTheme } from '../types';

export type BookDeckThemeKey =
  | 'gold'
  | 'sapphire'
  | 'emerald'
  | 'violet'
  | 'ruby';

export interface BookDeckItem {
  id: string;
  rankLabel: string;
  code: string;
  badgeText: string;
  titleEn: string;
  titleKr: string;
  subtitleVn: string;
  statsText: string;
  skillTags: string[];
  color: BookDeckThemeKey;
  isVipLocked: boolean;
  isFreeBadge?: boolean;
  bestScore?: number;
  ctaLabel: string;
  onAction: () => void;
}

interface BookDeckCarouselProps {
  items: BookDeckItem[];
  theme: ExamTheme;
}

const BOOK_PALETTES: Record<
  BookDeckThemeKey,
  {
    cover: string;
    spine: string;
    edge: string;
    aura: string;
    pillBg: string;
    pillText: string;
    edition: string;
    accentRing: string;
  }
> = {
  gold: {
    cover: 'from-[#B45309] via-[#D97706] to-[#F59E0B]',
    spine: 'bg-[#78350F]',
    edge: 'from-amber-100/90 via-amber-50/70 to-amber-200/80',
    aura: 'radial-gradient(circle, rgba(245, 158, 11, 0.24) 0%, rgba(217, 119, 6, 0.08) 45%, transparent 72%)',
    pillBg: 'bg-[#FEF3C7]',
    pillText: 'text-[#B45309]',
    edition: 'ROYAL GOLD FOIL',
    accentRing: 'ring-amber-300/70',
  },
  sapphire: {
    cover: 'from-[#1E3A8A] via-[#1D4ED8] to-[#3B82F6]',
    spine: 'bg-[#172554]',
    edge: 'from-sky-100/90 via-blue-50/70 to-blue-200/80',
    aura: 'radial-gradient(circle, rgba(59, 130, 246, 0.24) 0%, rgba(29, 78, 216, 0.08) 45%, transparent 72%)',
    pillBg: 'bg-[#E0F2FE]',
    pillText: 'text-[#0284C7]',
    edition: 'DEEP SAPPHIRE',
    accentRing: 'ring-blue-300/70',
  },
  emerald: {
    cover: 'from-[#065F46] via-[#047857] to-[#10B981]',
    spine: 'bg-[#022C22]',
    edge: 'from-emerald-100/90 via-emerald-50/70 to-emerald-200/80',
    aura: 'radial-gradient(circle, rgba(16, 185, 129, 0.24) 0%, rgba(4, 120, 87, 0.08) 45%, transparent 72%)',
    pillBg: 'bg-[#DCFCE7]',
    pillText: 'text-[#15803D]',
    edition: 'IMPERIAL EMERALD',
    accentRing: 'ring-emerald-300/70',
  },
  violet: {
    cover: 'from-[#4C1D95] via-[#6D28D9] to-[#8B5CF6]',
    spine: 'bg-[#2E1065]',
    edge: 'from-violet-100/90 via-purple-50/70 to-violet-200/80',
    aura: 'radial-gradient(circle, rgba(139, 92, 246, 0.24) 0%, rgba(109, 40, 217, 0.08) 45%, transparent 72%)',
    pillBg: 'bg-[#F3E8FF]',
    pillText: 'text-[#7E22CE]',
    edition: 'ROYAL VIOLET',
    accentRing: 'ring-violet-300/70',
  },
  ruby: {
    cover: 'from-[#881337] via-[#BE123C] to-[#F43F5E]',
    spine: 'bg-[#4C0519]',
    edge: 'from-rose-100/90 via-pink-50/70 to-rose-200/80',
    aura: 'radial-gradient(circle, rgba(244, 63, 94, 0.22) 0%, rgba(190, 18, 60, 0.08) 45%, transparent 72%)',
    pillBg: 'bg-[#FFE4E6]',
    pillText: 'text-[#BE123C]',
    edition: 'CRIMSON RUBY',
    accentRing: 'ring-rose-300/70',
  },
};

const MARQUEE_SEGMENTS = [
  'KYUNGHEE 3 ĐỌC HIỂU (읽기 3)',
  'NGHE HIỂU FULL 160 TRACKS (듣기 3)',
  'NGỮ PHÁP TRỌNG TÂM (문법 3)',
  'ĐỀ THI TỔNG HỢP',
  'QUIZ TỪ VỰNG SRS',
  'TOPIK II',
];

function getCircularOffset(index: number, active: number, total: number): number {
  let diff = index - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export const BookDeckCarousel: React.FC<BookDeckCarouselProps> = ({
  items,
  theme,
}) => {
  const safeItems = Array.isArray(items) ? items : [];
  const total = safeItems.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Pointer drag tracking for smooth swipe on mouse & touch
  const dragStartX = useRef<number | null>(null);
  const draggedEnough = useRef(false);

  // 60fps pointer-tracked holographic metallic sheen for center book
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(25);

  const springTiltX = useSpring(tiltX, { stiffness: 260, damping: 24 });
  const springTiltY = useSpring(tiltY, { stiffness: 260, damping: 24 });
  const sheenBg = useMotionTemplate`radial-gradient(280px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.44), rgba(255,255,255,0.12) 38%, transparent 72%)`;

  const goNext = useCallback(() => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Gentle auto-drift, immediately pauses on hover / drag
  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  if (total === 0) return null;

  const activeItem = safeItems[activeIndex] ?? safeItems[0];
  const activePalette = BOOK_PALETTES[activeItem.color] ?? BOOK_PALETTES.gold;
  const isSlate = theme === 'slate';

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    draggedEnough.current = false;
    setIsPaused(true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current !== null) {
      const dx = e.clientX - dragStartX.current;
      if (Math.abs(dx) > 42) {
        draggedEnough.current = true;
        if (dx < 0) goNext();
        else goPrev();
      }
    }
    dragStartX.current = null;
  };

  const handleCenterMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    tiltX.set((0.5 - py) * 11);
    tiltY.set((px - 0.5) * 14);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleCenterLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
    glareX.set(50);
    glareY.set(25);
  };

  const getBookIcon = (id: string) => {
    if (id.includes('listening')) return <Headphones className="h-3.5 w-3.5" />;
    if (id.includes('unit-pack')) return <Layers className="h-3.5 w-3.5" />;
    if (id.includes('topik')) return <Sparkles className="h-3.5 w-3.5" />;
    return <BookOpen className="h-3.5 w-3.5" />;
  };

  return (
    <section
      id="hero-book-deck-section"
      aria-label="Bộ sưu tập 5 cuốn đề thi Kyunghee 3 3D"
      className="space-y-6"
    >
      {/* Hero Stage Card */}
      <div
        className={`relative overflow-hidden rounded-3xl border px-4 pt-7 pb-6 sm:px-8 sm:pt-9 sm:pb-8 ${
          isSlate
            ? 'border-[#2E3340] bg-[#1A1D24]'
            : 'border-[#E5E7EB] bg-white shadow-[0_8px_36px_rgba(15,23,42,0.05)]'
        }`}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          setIsPaused(false);
          handleCenterLeave();
        }}
      >
        {/* Dynamic Ambient Aura Glow matching centered book */}
        <motion.div
          aria-hidden="true"
          key={activeItem.color}
          initial={{ opacity: 0.35 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 blur-2xl"
          style={{ background: activePalette.aura }}
        />

        {/* Compact Academic Header */}
        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/80 px-3 py-1 text-[11px] font-bold text-[#4F46E5]">
            <Sparkles className="h-3 w-3" />
            <span>K-PEAK STUDIO · KYUNGHEE 3 (경희 한국어 3)</span>
          </div>
          <h1
            className={`mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl ${
              isSlate ? 'text-white' : 'text-[#0F172A]'
            }`}
          >
            Phòng Luyện Thi Kyunghee 3 Chuẩn Học Phần & TOPIK II
          </h1>
          <p className="mt-1.5 text-xs text-[#64748B] sm:text-sm">
            Kéo lướt hoặc chạm vào bìa sách 3D để chọn đề · Highlight 2 tầng 0px giật chữ · Full 160 Track MP3
          </p>
        </div>

        {/* 3D Fanned Book Deck Stage */}
        <div
          id="book-deck-stage"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          className="relative z-10 mx-auto mt-6 flex h-[305px] w-full max-w-4xl cursor-grab items-center justify-center select-none active:cursor-grabbing sm:h-[330px]"
          style={{ perspective: '1300px', touchAction: 'pan-y' }}
        >
          {/* Left Arrow */}
          <button
            id="btn-deck-prev"
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Sách trước"
            className={`absolute left-0 z-30 flex h-10 w-10 items-center justify-center rounded-full border shadow-sm backdrop-blur-md transition-all hover:scale-105 sm:left-2 ${
              isSlate
                ? 'border-[#2E3340] bg-[#1E2128]/90 text-white hover:border-indigo-400'
                : 'border-slate-200 bg-white/90 text-slate-700 hover:border-indigo-300 hover:text-[#4F46E5]'
            }`}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Right Arrow */}
          <button
            id="btn-deck-next"
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label="Sách tiếp theo"
            className={`absolute right-0 z-30 flex h-10 w-10 items-center justify-center rounded-full border shadow-sm backdrop-blur-md transition-all hover:scale-105 sm:right-2 ${
              isSlate
                ? 'border-[#2E3340] bg-[#1E2128]/90 text-white hover:border-indigo-400'
                : 'border-slate-200 bg-white/90 text-slate-700 hover:border-indigo-300 hover:text-[#4F46E5]'
            }`}
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* 5 Sculpted 3D Books */}
          {safeItems.map((book, idx) => {
            const offset = getCircularOffset(idx, activeIndex, total);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const palette = BOOK_PALETTES[book.color] ?? BOOK_PALETTES.gold;

            // Fanned 3D positions
            const translateX = offset * 150;
            const rotateY = offset * -22;
            const rotateZ = offset * 2.2;
            const scale = isCenter ? 1.04 : absOffset === 1 ? 0.87 : 0.74;
            const zIndex = 20 - absOffset * 5;
            const opacity = isCenter ? 1 : absOffset === 1 ? 0.88 : 0.56;

            return (
              <motion.div
                key={book.id}
                id={`deck-book-${book.id}`}
                animate={{
                  x: translateX,
                  scale,
                  rotateY,
                  rotateZ,
                  opacity,
                  y: isCenter ? -6 : absOffset * 8,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 26,
                  mass: 0.9,
                }}
                style={{
                  zIndex,
                  transformStyle: 'preserve-3d',
                }}
                onClick={() => {
                  if (draggedEnough.current) {
                    draggedEnough.current = false;
                    return;
                  }
                  if (!isCenter) {
                    setActiveIndex(idx);
                  } else {
                    book.onAction();
                  }
                }}
                className={`absolute w-[210px] sm:w-[235px] ${
                  isCenter ? 'cursor-pointer' : 'cursor-pointer'
                }`}
              >
                <motion.div
                  onMouseMove={isCenter ? handleCenterMove : undefined}
                  onMouseLeave={isCenter ? handleCenterLeave : undefined}
                  style={
                    isCenter
                      ? {
                          rotateX: springTiltX,
                          rotateY: springTiltY,
                          transformStyle: 'preserve-3d',
                        }
                      : undefined
                  }
                  className="relative h-[265px] w-full sm:h-[285px]"
                >
                  {/* Realistic 3D Book Spine (Left thickness) */}
                  <div
                    className={`absolute top-1.5 bottom-1.5 left-0 w-4 rounded-l-md ${palette.spine} shadow-inner`}
                    style={{
                      transform: 'translateX(-7px) rotateY(-58deg)',
                    }}
                  />

                  {/* Subtle Right Page-Block Edge */}
                  <div
                    className={`absolute top-2 right-[-4px] bottom-2 w-1.5 rounded-r-sm bg-gradient-to-b ${palette.edge} shadow-xs`}
                  />

                  {/* Main Sculpted Cover */}
                  <div
                    className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-r-2xl rounded-l-md bg-gradient-to-br p-4 text-white shadow-[0_20px_42px_rgba(15,23,42,0.22)] ring-1 ring-white/25 ${palette.cover}`}
                  >
                    {/* Left spine crease shadow */}
                    <div className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-black/30 via-white/10 to-transparent" />

                    {/* Diagonal metallic holographic sheen tracking pointer */}
                    {isCenter && (
                      <motion.div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{ background: sheenBg }}
                      />
                    )}

                    {/* Top Row: Rank + Edition */}
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 rounded-full bg-black/25 px-2.5 py-0.5 font-mono text-[10px] font-extrabold backdrop-blur-xs">
                        {book.rankLabel} · {book.code}
                      </span>
                      {book.isVipLocked ? (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-white/20 px-2 py-0.5 text-[9px] font-extrabold tracking-wider uppercase backdrop-blur-xs">
                          <Crown className="h-2.5 w-2.5 text-amber-200" />
                          VIP
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-400/25 px-2 py-0.5 text-[9px] font-extrabold tracking-wider uppercase text-emerald-50 backdrop-blur-xs">
                          {book.isFreeBadge ? 'FREE' : 'OPEN'}
                        </span>
                      )}
                    </div>

                    {/* Middle: Korean Academic Typography */}
                    <div className="relative z-10 my-auto space-y-1.5 pl-1.5">
                      <div className="text-[9px] font-bold tracking-[0.22em] text-white/75 uppercase">
                        {palette.edition}
                      </div>
                      <h2 className="text-[15px] leading-snug font-extrabold tracking-tight text-white drop-shadow-xs sm:text-base">
                        {book.titleEn}
                      </h2>
                      <p className="kr-text text-xs font-medium text-white/90">
                        {book.titleKr}
                      </p>
                    </div>

                    {/* Bottom Foil Strip */}
                    <div className="relative z-10 flex items-center justify-between border-t border-white/20 pt-2.5 pl-1.5 text-[10px] font-semibold text-white/90">
                      <span className="inline-flex items-center gap-1">
                        {getBookIcon(book.id)}
                        {book.badgeText}
                      </span>
                      <span className="font-mono text-[10px] opacity-90">
                        {book.bestScore !== undefined
                          ? `${book.bestScore}%`
                          : '경희 3'}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Live Glass Action Pill for Currently Centered Book */}
        <div className="relative z-20 mx-auto mt-3 max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className={`flex flex-col items-center justify-between gap-3 rounded-2xl border px-4 py-3 backdrop-blur-md sm:flex-row sm:px-5 ${
                isSlate
                  ? 'border-[#2E3340] bg-[#16181D]/90'
                  : 'border-slate-200/90 bg-white/85 shadow-[0_6px_24px_rgba(15,23,42,0.06)]'
              }`}
            >
              <div className="min-w-0 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center gap-1.5 sm:justify-start">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${activePalette.pillBg} ${activePalette.pillText}`}
                  >
                    {activeItem.badgeText}
                  </span>
                  {activeItem.isVipLocked ? (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800">
                      <Crown className="h-2.5 w-2.5 text-amber-600" />
                      VIP ELITE
                    </span>
                  ) : (
                    <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-bold text-[#15803D]">
                      MIỄN PHÍ / ĐÃ MỞ
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#64748B]">
                    <Clock className="h-3 w-3" />
                    {activeItem.statsText}
                  </span>
                </div>
                <p className="mt-1 truncate text-xs font-medium text-[#64748B]">
                  {activeItem.subtitleVn}
                </p>
              </div>

              <motion.button
                whileTap={{ scale: 0.96 }}
                id="btn-deck-launch-active"
                type="button"
                onClick={activeItem.onAction}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-colors ${
                  activeItem.isVipLocked
                    ? 'bg-amber-500 hover:bg-amber-600'
                    : 'bg-[#4F46E5] hover:bg-[#4338CA]'
                }`}
              >
                {activeItem.isVipLocked ? (
                  <>
                    <Lock className="h-3.5 w-3.5" />
                    <span>{activeItem.ctaLabel}</span>
                  </>
                ) : (
                  <>
                    <span>{activeItem.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </>
                )}
              </motion.button>
            </motion.div>
          </AnimatePresence>

          {/* Dot Indicators */}
          <div className="mt-4 flex items-center justify-center gap-2">
            {safeItems.map((book, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={book.id}
                  type="button"
                  aria-label={`Chọn ${book.titleEn}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    active
                      ? 'w-7 bg-[#4F46E5]'
                      : isSlate
                        ? 'w-2 bg-slate-600 hover:bg-slate-400'
                        : 'w-2 bg-slate-300 hover:bg-indigo-300'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Infinite Smooth Exam Track Marquee */}
      <div
        aria-label="Lộ trình ôn thi Kyunghee 3"
        className={`relative overflow-hidden rounded-2xl border py-3 ${
          isSlate
            ? 'border-[#2E3340] bg-[#1E2128]'
            : 'border-[#E5E7EB] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.03)]'
        }`}
      >
        <div
          className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r ${
            isSlate ? 'from-[#1E2128] to-transparent' : 'from-white to-transparent'
          }`}
        />
        <div
          className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l ${
            isSlate ? 'from-[#1E2128] to-transparent' : 'from-white to-transparent'
          }`}
        />
        <div className="kpeak-marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {MARQUEE_SEGMENTS.map((seg) => (
                <span
                  key={`${dup}-${seg}`}
                  className="kr-text inline-flex items-center gap-3 px-4 font-mono text-[11px] font-bold tracking-wider text-[#64748B]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4F46E5]" />
                  <span>{seg}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
