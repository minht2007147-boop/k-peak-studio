import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Edit3,
  Flame,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';

interface ArchitecturalHeroBannerProps {
  examGoal: { date: string; label: string };
  onUpdateExamGoal: (date: string, label: string) => void;
  studiedDays: string[];
  streakCount: number;
  onToggleStudiedDay: (iso: string) => void;
  mistakeCount: number;
  onOpenPocketSprint: () => void;
  onOpenSmartMistakeExam: () => void;
}

const WEEKDAY_LABELS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function toIsoDate(year: number, month0: number, day: number): string {
  return `${year}-${pad2(month0 + 1)}-${pad2(day)}`;
}

export const ArchitecturalHeroBanner: React.FC<ArchitecturalHeroBannerProps> = ({
  examGoal,
  onUpdateExamGoal,
  studiedDays,
  streakCount,
  onToggleStudiedDay,
  mistakeCount,
  onOpenPocketSprint,
  onOpenSmartMistakeExam,
}) => {
  const [now, setNow] = useState(() => Date.now());
  const [editingGoal, setEditingGoal] = useState(false);
  const [draftDate, setDraftDate] = useState(examGoal.date);
  const [draftLabel, setDraftLabel] = useState(examGoal.label);

  const todayDate = useMemo(() => new Date(), []);
  const todayIso = toIsoDate(
    todayDate.getFullYear(),
    todayDate.getMonth(),
    todayDate.getDate(),
  );

  const [calMonth, setCalMonth] = useState(() => ({
    year: todayDate.getFullYear(),
    month0: todayDate.getMonth(),
  }));

  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);

  const countdown = useMemo(() => {
    const target = new Date(`${examGoal.date}T08:00:00`).getTime();
    const diff = Number.isNaN(target) ? 0 : Math.max(0, target - now);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);
    return { days, hours, mins, secs };
  }, [examGoal.date, now]);

  const calendarCells = useMemo(() => {
    const { year, month0 } = calMonth;
    const firstDay = new Date(year, month0, 1);
    // Convert Sunday=0..Saturday=6 into Monday=0..Sunday=6
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month0 + 1, 0).getDate();

    const cells: { day: number | null; iso: string }[] = [];
    for (let i = 0; i < startOffset; i++) {
      cells.push({ day: null, iso: `empty-${i}` });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ day: d, iso: toIsoDate(year, month0, d) });
    }
    return cells;
  }, [calMonth]);

  const studiedSet = useMemo(() => new Set(studiedDays), [studiedDays]);

  const shiftMonth = (delta: number) => {
    setCalMonth((prev) => {
      const d = new Date(prev.year, prev.month0 + delta, 1);
      return { year: d.getFullYear(), month0: d.getMonth() };
    });
  };

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (draftDate) {
      onUpdateExamGoal(
        draftDate,
        draftLabel.trim() || 'Thi Học phần Kyunghee 3',
      );
    }
    setEditingGoal(false);
  };

  return (
    <section
      id="architectural-hero-banner"
      aria-label="Bảng điều hành ôn thi Kyunghee 3"
      className="relative overflow-hidden rounded-3xl border border-indigo-300/30 bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#1E3A8A] p-5 text-white shadow-[0_20px_48px_-14px_rgba(30,27,75,0.38)] sm:p-7"
    >
      {/* Subtle Traditional Korean Hanok Window Lattice (전통 창살) SVG 6% Opacity */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.065]"
      >
        <defs>
          <pattern
            id="hanokLatticePattern"
            width="56"
            height="56"
            patternUnits="userSpaceOnUse"
          >
            <rect
              x="0"
              y="0"
              width="56"
              height="56"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.2"
            />
            <rect
              x="14"
              y="14"
              width="28"
              height="28"
              fill="none"
              stroke="#FDE68A"
              strokeWidth="0.9"
            />
            <line x1="28" y1="0" x2="28" y2="56" stroke="#FFFFFF" strokeWidth="0.8" />
            <line x1="0" y1="28" x2="56" y2="28" stroke="#FFFFFF" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hanokLatticePattern)" />
      </svg>

      {/* Ambient Champagne Gold & Indigo Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-20 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -bottom-24 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl"
      />

      <div className="relative z-10 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* LEFT / CENTER: Frosted Glass Countdown + Motto + 2 Flagship Quick Actions */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.08] p-5 backdrop-blur-md sm:p-6 lg:col-span-8">
          <div className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-amber-400/15 px-3 py-1 text-[11px] font-extrabold tracking-wide text-amber-200">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                <span>KYUNGHEE 3 · PRECISION EXAM STUDIO v6.0</span>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] font-bold text-emerald-200">
                <Flame className="h-3.5 w-3.5 text-amber-400" />
                <span>Streak {streakCount} ngày</span>
              </div>
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl lg:text-[26px]">
                Chinh phục <span className="text-amber-300">경희 한국어 3</span> &amp; TOPIK II Thực Chiến
              </h1>
              <p className="kr-text mt-1 text-xs text-indigo-100/85 sm:text-[13px]">
                “작은 습관의 누적이 고득점을 만든다” — Đọc 3+ · Nghe 160 Tracks · Ngữ pháp 3+ · Bản dịch song ngữ &amp; Chốt từ vựng 3 bước.
              </p>
            </div>

            {/* Live Editable Exam Countdown Strip */}
            <div className="rounded-xl border border-white/15 bg-slate-950/25 p-3.5">
              {!editingGoal ? (
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[11px] font-semibold text-indigo-200">
                      <Calendar className="h-3.5 w-3.5 text-amber-300" />
                      <span className="truncate">{examGoal.label}</span>
                      <button
                        id="btn-edit-exam-date"
                        type="button"
                        onClick={() => {
                          setDraftDate(examGoal.date);
                          setDraftLabel(examGoal.label);
                          setEditingGoal(true);
                        }}
                        className="inline-flex shrink-0 items-center gap-1 rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold text-amber-200 hover:bg-white/20"
                      >
                        <Edit3 className="h-2.5 w-2.5" />
                        Sửa ngày thi
                      </button>
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-indigo-200/75">
                      Ngày mục tiêu: {examGoal.date}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 font-mono">
                    {[
                      { val: countdown.days, unit: 'NGÀY' },
                      { val: pad2(countdown.hours), unit: 'GIỜ' },
                      { val: pad2(countdown.mins), unit: 'PHÚT' },
                      { val: pad2(countdown.secs), unit: 'GIÂY' },
                    ].map((box) => (
                      <div
                        key={box.unit}
                        className="flex min-w-[50px] flex-col items-center rounded-lg border border-white/15 bg-white/10 px-2 py-1"
                      >
                        <span className="text-base leading-tight font-extrabold text-amber-300">
                          {box.val}
                        </span>
                        <span className="text-[8.5px] font-bold tracking-wider text-indigo-100/80">
                          {box.unit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSaveGoal}
                  className="flex flex-col gap-2 sm:flex-row sm:items-center"
                >
                  <input
                    type="date"
                    value={draftDate}
                    onChange={(e) => setDraftDate(e.target.value)}
                    className="rounded-lg border border-white/25 bg-slate-900/80 px-2.5 py-1.5 font-mono text-xs text-white focus:border-amber-300 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={draftLabel}
                    onChange={(e) => setDraftLabel(e.target.value)}
                    placeholder="Tên kỳ thi..."
                    className="flex-1 rounded-lg border border-white/25 bg-slate-900/80 px-3 py-1.5 text-xs text-white focus:border-amber-300 focus:outline-none"
                  />
                  <div className="flex gap-1.5">
                    <button
                      type="submit"
                      className="rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-extrabold text-slate-950 hover:bg-amber-300"
                    >
                      Lưu
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingGoal(false)}
                      className="rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
                    >
                      Hủy
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* 2 High-Value Smart Action Buttons */}
          <div className="mt-4 flex flex-wrap items-center gap-2.5 pt-1">
            <motion.button
              whileTap={{ scale: 0.97 }}
              id="btn-hero-pocket-sprint"
              type="button"
              onClick={onOpenPocketSprint}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FDE68A] via-[#F59E0B] to-[#D97706] px-4 py-2.5 text-xs font-black text-[#451A03] shadow-[0_8px_20px_-4px_rgba(245,158,11,0.55)] transition-transform hover:-translate-y-0.5"
            >
              <Zap className="h-4 w-4 fill-current" />
              <span>⚡ Ôn nhanh 5 phút (Pocket Sprint)</span>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.97 }}
              id="btn-hero-mistake-exam"
              type="button"
              onClick={onOpenSmartMistakeExam}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/12 px-4 py-2.5 text-xs font-extrabold text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              <Target className="h-4 w-4 text-rose-300" />
              <span>🎯 Tạo đề 15 câu hay sai nhất</span>
              {mistakeCount > 0 && (
                <span className="rounded-full bg-rose-500 px-2 py-0.5 font-mono text-[10px] font-black text-white">
                  {mistakeCount}
                </span>
              )}
            </motion.button>
          </div>
        </div>

        {/* RIGHT: Porcelain Ivory Glass Mini Monthly Study Calendar */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/80 bg-[#F7F8FC]/95 p-4 text-[#0F172A] shadow-lg backdrop-blur-md lg:col-span-4">
          <div>
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5">
              <div>
                <div className="font-mono text-xs font-extrabold text-[#1E1B4B]">
                  Tháng {calMonth.month0 + 1} / {calMonth.year}
                </div>
                <div className="text-[10px] font-medium text-[#64748B]">
                  Chạm vào ngày để đánh dấu lịch ôn
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => shiftMonth(-1)}
                  aria-label="Tháng trước"
                  className="rounded-lg border border-slate-200 bg-white p-1 text-slate-600 hover:border-indigo-300 hover:text-[#4F46E5]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => shiftMonth(1)}
                  aria-label="Tháng sau"
                  className="rounded-lg border border-slate-200 bg-white p-1 text-slate-600 hover:border-indigo-300 hover:text-[#4F46E5]"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Weekday Header */}
            <div className="mt-2.5 grid grid-cols-7 text-center font-mono text-[10px] font-bold text-slate-400">
              {WEEKDAY_LABELS.map((w) => (
                <span key={w}>{w}</span>
              ))}
            </div>

            {/* Days Grid */}
            <div className="mt-1.5 grid grid-cols-7 gap-1 text-center">
              {calendarCells.map((cell) => {
                if (cell.day === null) {
                  return <span key={cell.iso} className="h-7" />;
                }
                const isToday = cell.iso === todayIso;
                const isExamDay = cell.iso === examGoal.date;
                const isStudied = studiedSet.has(cell.iso);

                return (
                  <button
                    key={cell.iso}
                    type="button"
                    onClick={() => onToggleStudiedDay(cell.iso)}
                    title={
                      isExamDay
                        ? `Ngày thi mục tiêu (${cell.iso})`
                        : isToday
                          ? `Hôm nay (${cell.iso})`
                          : `Đánh dấu đã ôn (${cell.iso})`
                    }
                    className={`relative flex h-7 flex-col items-center justify-center rounded-lg font-mono text-[11px] font-bold transition-all ${
                      isToday
                        ? 'bg-indigo-50 text-[#4F46E5] ring-2 ring-[#4F46E5]'
                        : isExamDay
                          ? 'bg-amber-100 text-amber-900 ring-1 ring-amber-400'
                          : isStudied
                            ? 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                            : 'text-slate-700 hover:bg-slate-200/70'
                    }`}
                  >
                    <span>{cell.day}</span>
                    <span className="mt-0.2 flex items-center gap-0.5">
                      {isExamDay && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
                      )}
                      {isStudied && (
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Legend */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-2 text-[10px] font-semibold text-[#64748B]">
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full ring-2 ring-[#4F46E5]" />
              Hôm nay
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#D97706]" />
              Ngày thi
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Đã học ({studiedDays.length})
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
