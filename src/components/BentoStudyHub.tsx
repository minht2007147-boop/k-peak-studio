import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Calendar,
  Check,
  Flame,
  Headphones,
  Layers,
  Pencil,
  Sparkles,
} from 'lucide-react';
import type { ExamTheme } from '../types';
import { AnimatedCounter } from './AnimatedCounter';
import { SpotlightCard } from './SpotlightCard';

interface BentoStudyHubProps {
  theme: ExamTheme;
  examDate: string; // YYYY-MM-DD
  examLabel: string;
  onUpdateExamDate: (date: string, label: string) => void;
  studiedDays: string[]; // array of YYYY-MM-DD
  onToggleTodayStudied: (dateStr: string) => void;
  avgScore: number | null;
  streakCount: number;
  readingDone: number;
  listeningDone: number;
  srsMastered: number;
  srsTotal: number;
}

function getCountdownParts(targetDateStr: string) {
  const target = new Date(`${targetDateStr}T08:00:00`).getTime();
  const diff = Math.max(0, target - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  return { days, hours, mins, secs };
}

function getCurrentWeekDates(): { iso: string; dayLabel: string; num: number; isToday: boolean }[] {
  const now = new Date();
  const todayIso = now.toISOString().slice(0, 10);
  const dayOfWeek = now.getDay(); // 0=Sun..6=Sat
  const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  const labels = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

  return labels.map((dayLabel, i) => {
    const d = new Date(now);
    d.setDate(now.getDate() + mondayOffset + i);
    const iso = d.toISOString().slice(0, 10);
    return {
      iso,
      dayLabel,
      num: d.getDate(),
      isToday: iso === todayIso,
    };
  });
}

export const BentoStudyHub: React.FC<BentoStudyHubProps> = ({
  theme,
  examDate,
  examLabel,
  onUpdateExamDate,
  studiedDays,
  onToggleTodayStudied,
  avgScore,
  streakCount,
  readingDone,
  listeningDone,
  srsMastered,
  srsTotal,
}) => {
  const [countdown, setCountdown] = useState(() => getCountdownParts(examDate));
  const [editing, setEditing] = useState(false);
  const [draftDate, setDraftDate] = useState(examDate);
  const [draftLabel, setDraftLabel] = useState(examLabel);

  const isSlate = theme === 'slate';
  const cardSurface = isSlate
    ? 'border border-[#2E3340] bg-[#1E2128]'
    : 'border border-[#E5E7EB] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)]';

  useEffect(() => {
    setCountdown(getCountdownParts(examDate));
    const timer = window.setInterval(() => {
      setCountdown(getCountdownParts(examDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [examDate]);

  const weekDays = getCurrentWeekDates();
  const suggestedUnit = Math.min(10, Math.max(1, readingDone + 1));

  const saveEdit = () => {
    if (draftDate) {
      onUpdateExamDate(draftDate, draftLabel.trim() || examLabel);
    }
    setEditing(false);
  };

  return (
    <section aria-label="Bento điều hành ôn thi" className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Cell 1: Live Exam Countdown (D : H : M : S) */}
      <SpotlightCard className={`lg:col-span-4 ${cardSurface}`}>
        <div className="flex h-full flex-col justify-between p-5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E0F2FE] px-2.5 py-0.5 text-[11px] font-bold text-[#0284C7]">
                <Calendar className="h-3 w-3" />
                Đếm ngược ngày thi
              </span>
              {editing ? (
                <input
                  type="text"
                  value={draftLabel}
                  onChange={(e) => setDraftLabel(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-indigo-300 bg-white px-2 py-1 text-xs font-semibold text-slate-900 focus:outline-none"
                />
              ) : (
                <h3
                  className={`mt-2 text-sm font-bold ${
                    isSlate ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  {examLabel}
                </h3>
              )}
            </div>

            {!editing ? (
              <button
                id="btn-edit-exam-date"
                type="button"
                onClick={() => {
                  setDraftDate(examDate);
                  setDraftLabel(examLabel);
                  setEditing(true);
                }}
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#4F46E5]"
                title="Sửa ngày thi"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={saveEdit}
                className="inline-flex items-center gap-1 rounded-full bg-[#4F46E5] px-2.5 py-1 text-[11px] font-semibold text-white"
              >
                <Check className="h-3 w-3" />
                Lưu
              </button>
            )}
          </div>

          {editing ? (
            <div className="mt-3">
              <input
                type="date"
                value={draftDate}
                onChange={(e) => setDraftDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800"
              />
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-4 gap-2 text-center">
              {[
                { val: countdown.days, unit: 'Ngày' },
                { val: countdown.hours, unit: 'Giờ' },
                { val: countdown.mins, unit: 'Phút' },
                { val: countdown.secs, unit: 'Giây' },
              ].map((cell) => (
                <div
                  key={cell.unit}
                  className={`rounded-xl py-2.5 ${
                    isSlate ? 'bg-[#16181D]' : 'bg-[#F8F9FC]'
                  }`}
                >
                  <div className="font-mono text-lg font-extrabold text-[#4F46E5]">
                    {String(cell.val).padStart(2, '0')}
                  </div>
                  <div className="text-[10px] font-medium text-[#64748B]">
                    {cell.unit}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </SpotlightCard>

      {/* Cell 2: Smart Study Schedule (Weekly Streak Calendar + Rolling Unit Plan) */}
      <SpotlightCard className={`lg:col-span-4 ${cardSurface}`}>
        <div className="flex h-full flex-col justify-between p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-bold text-[#B45309]">
              <Flame className="h-3 w-3" />
              Lịch ôn thi thông minh
            </span>
            <span className="kr-text font-mono text-[11px] font-semibold text-[#4F46E5]">
              Gợi ý hôm nay: {suggestedUnit}과
            </span>
          </div>

          <div className="mt-3 grid grid-cols-7 gap-1.5 text-center">
            {weekDays.map((d) => {
              const studied = studiedDays.includes(d.iso);
              return (
                <button
                  key={d.iso}
                  type="button"
                  onClick={() => onToggleTodayStudied(d.iso)}
                  title="Bấm để đánh dấu ngày đã ôn thi"
                  className={`flex flex-col items-center rounded-xl py-2 transition-all ${
                    studied
                      ? 'bg-[#4F46E5] text-white shadow-xs'
                      : d.isToday
                        ? 'border border-indigo-400 bg-indigo-50 text-[#4F46E5]'
                        : isSlate
                          ? 'bg-[#16181D] text-slate-400 hover:bg-[#262A33]'
                          : 'bg-[#F8F9FC] text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-[10px] font-semibold opacity-80">
                    {d.dayLabel}
                  </span>
                  <span className="mt-0.5 font-mono text-xs font-bold">
                    {d.num}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-3 flex items-center gap-1.5 text-[11px] text-[#64748B]">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#4F46E5]" />
            <span>
              Lộ trình cuốn chiếu <strong className="kr-text">1과 → 10과</strong>: hoàn thành 1 bài Đọc + 1 bài Nghe mỗi ngày.
            </span>
          </p>
        </div>
      </SpotlightCard>

      {/* Cell 3: 5 Key Metrics */}
      <SpotlightCard className={`lg:col-span-4 ${cardSurface}`}>
        <div className="flex h-full flex-col justify-between p-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-bold text-[#15803D]">
              <Award className="h-3 w-3" />
              5 Chỉ số Cốt lõi
            </span>
            <span className="font-mono text-[11px] text-[#64748B]">
              Kyunghee 3
            </span>
          </div>

          {/* Top 2 highlight stats: Avg Score & Streak */}
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <div
              className={`rounded-xl px-3 py-2 ${
                isSlate ? 'bg-[#16181D]' : 'bg-[#F8F9FC]'
              }`}
            >
              <div className="text-[10px] font-medium text-[#64748B]">
                Điểm trung bình
              </div>
              <div className="mt-0.5 text-lg font-extrabold text-[#4F46E5]">
                {avgScore !== null ? (
                  <AnimatedCounter value={avgScore} suffix="%" />
                ) : (
                  '—'
                )}
              </div>
            </div>

            <div
              className={`rounded-xl px-3 py-2 ${
                isSlate ? 'bg-[#16181D]' : 'bg-[#F8F9FC]'
              }`}
            >
              <div className="text-[10px] font-medium text-[#64748B]">
                Chuỗi ngày Streak
              </div>
              <div className="mt-0.5 flex items-center gap-1 text-lg font-extrabold text-amber-600">
                <Flame className="h-4 w-4 fill-amber-500 text-amber-500" />
                <AnimatedCounter value={streakCount} suffix=" ngày" />
              </div>
            </div>
          </div>

          {/* Bottom 3 crisp progress bars */}
          <div className="mt-3 space-y-2 text-[11px]">
            <div>
              <div className="mb-1 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 font-medium text-[#64748B]">
                  <BookOpen className="h-3 w-3 text-emerald-600" />
                  Đọc 3
                </span>
                <span className="font-mono font-bold text-[#0F172A] dark:text-white">
                  {readingDone}/10
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                  style={{ width: `${Math.min(100, (readingDone / 10) * 100)}%` }}
                />
              </div>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 font-medium text-[#64748B]">
                  <Headphones className="h-3 w-3 text-amber-600" />
                  Nghe 3
                </span>
                <span className="font-mono font-bold text-[#0F172A] dark:text-white">
                  {listeningDone}/10
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-amber-500 transition-all duration-500"
                  style={{ width: `${Math.min(100, (listeningDone / 10) * 100)}%` }}
                />
              </div>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 font-medium text-[#64748B]">
                  <Layers className="h-3 w-3 text-[#4F46E5]" />
                  SRS đã thuộc
                </span>
                <span className="font-mono font-bold text-[#0F172A] dark:text-white">
                  {srsMastered}/{Math.max(srsTotal, 1)}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-[#4F46E5] transition-all duration-500"
                  style={{
                    width: `${
                      srsTotal > 0 ? Math.min(100, (srsMastered / srsTotal) * 100) : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
};
