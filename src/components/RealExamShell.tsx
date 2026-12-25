import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Menu,
  Moon,
  RotateCcw,
  Sun,
  Sunset,
  X,
} from 'lucide-react';
import type { ExamTheme } from '../types';

export interface NavQuestionState {
  id: string;
  number: number;
  answered: boolean;
  flagged?: boolean;
  isCorrect?: boolean;
}

interface RealExamShellProps {
  badgeTop: string; // e.g. "K-PEAK"
  badgeBottom: string; // e.g. "경희 3"
  headerTitle: string;
  remainingSec: number;
  isCountdown: boolean;
  partLabel: string; // e.g. "PASSAGE 1", "LISTENING 1", "GRAMMAR 1"
  bannerInstruction: string;
  examTheme: ExamTheme;
  onChangeTheme: (t: ExamTheme) => void;
  fontSizePx: number;
  onChangeFontSize: (fn: (prev: number) => number) => void;
  fontStyle: 'sans' | 'serif';
  onToggleFontStyle: () => void;
  hideHighlights: boolean;
  onToggleHighlights: () => void;
  questions: NavQuestionState[];
  activeIndex: number;
  onSelectQuestion: (idx: number) => void;
  submitted: boolean;
  wrongCount: number;
  onSubmit: () => void;
  onRetryWrong: () => void;
  onResetAll: () => void;
  onExit: () => void;
  subHeaderSlot?: React.ReactNode;
  children: React.ReactNode;
}

export const RealExamShell: React.FC<RealExamShellProps> = ({
  badgeTop,
  badgeBottom,
  headerTitle,
  remainingSec,
  isCountdown,
  partLabel,
  bannerInstruction,
  examTheme,
  onChangeTheme,
  fontSizePx,
  onChangeFontSize,
  fontStyle,
  onToggleFontStyle,
  hideHighlights,
  onToggleHighlights,
  questions,
  activeIndex,
  onSelectQuestion,
  submitted,
  wrongCount,
  onSubmit,
  onRetryWrong,
  onResetAll,
  onExit,
  subHeaderSlot,
  children,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onDocDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', onDocDown);
    return () => window.removeEventListener('mousedown', onDocDown);
  }, [menuOpen]);

  const isSlate = examTheme === 'slate';
  const themeClass =
    examTheme === 'sepia'
      ? 'exam-theme-sepia'
      : isSlate
        ? 'exam-theme-slate'
        : 'exam-theme-paper';

  const minsRemaining = Math.ceil(remainingSec / 60);
  const mm = String(Math.floor(remainingSec / 60)).padStart(2, '0');
  const ss = String(remainingSec % 60).padStart(2, '0');
  const answeredCount = questions.filter((q) => q.answered).length;

  return (
    <div
      className={`${themeClass} flex h-screen flex-col overflow-hidden transition-colors duration-150`}
      style={{
        backgroundColor: 'var(--exam-bg)',
        color: 'var(--exam-text)',
      }}
    >
      {/* 1. TOP OFFICIAL IELTS REAL EXAM HEADER (56px, pure white, minimal) */}
      <header
        className="relative z-40 flex h-14 shrink-0 items-center justify-between border-b px-4 sm:px-5"
        style={{
          backgroundColor: 'var(--exam-bg)',
          borderColor: 'var(--exam-border)',
        }}
      >
        <div className="flex min-w-0 items-center gap-3">
          {/* Official Circular Gold Emblem Seal */}
          <button
            id="btn-exit-exam"
            type="button"
            onClick={onExit}
            title="Quay về Kho đề"
            className="flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-full border-2 border-[#B45309] bg-gradient-to-br from-[#FDE68A] via-[#F59E0B] to-[#D97706] text-[#451A03] shadow-xs transition-transform hover:scale-105"
          >
            <span className="text-[9px] leading-none font-black tracking-tight">
              {badgeTop}
            </span>
            <span className="kr-text mt-0.5 text-[7px] leading-none font-extrabold">
              {badgeBottom}
            </span>
          </button>

          {/* 2-Line Title + Remaining Time */}
          <div className="min-w-0">
            <div className="kr-text truncate text-sm font-bold leading-tight">
              {headerTitle}
            </div>
            <div
              className={`mt-0.5 text-xs ${
                isCountdown && remainingSec <= 120
                  ? 'font-bold text-rose-600'
                  : ''
              }`}
              style={
                !(isCountdown && remainingSec <= 120)
                  ? { color: 'var(--exam-muted)' }
                  : undefined
              }
            >
              {isCountdown
                ? `${minsRemaining} minutes remaining (${mm}:${ss})`
                : `Elapsed time: ${mm}:${ss}`}
            </div>
          </div>
        </div>

        {/* Right: Minimal Hamburger Menu (☰) */}
        <div className="relative" ref={menuRef}>
          <button
            id="btn-real-exam-menu"
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Mở menu phòng thi"
            className="flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {menuOpen && (
            <div
              className={`absolute top-11 right-0 z-50 w-64 space-y-3 rounded-xl border p-3.5 text-xs shadow-2xl ${
                isSlate
                  ? 'border-slate-700 bg-slate-900 text-slate-100'
                  : 'border-slate-200 bg-white text-slate-800'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onExit();
                }}
                className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ArrowLeft className="h-4 w-4 text-[#4F46E5]" />
                Quay về Kho đề
              </button>

              <div className="border-t border-slate-100 pt-2.5 dark:border-slate-800">
                <div className="mb-1.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                  Chế độ bảo vệ mắt
                </div>
                <div className="grid grid-cols-3 gap-1">
                  {(
                    [
                      { id: 'paper', label: 'Sáng', icon: Sun },
                      { id: 'sepia', label: 'Kem', icon: Sunset },
                      { id: 'slate', label: 'Tối', icon: Moon },
                    ] as const
                  ).map((t) => {
                    const Icon = t.icon;
                    return (
                      <button
                        key={t.id}
                        id={`btn-theme-${t.id}`}
                        type="button"
                        onClick={() => onChangeTheme(t.id)}
                        className={`flex flex-col items-center gap-1 rounded-lg border py-1.5 text-[11px] font-semibold ${
                          examTheme === t.id
                            ? 'border-[#D97706] bg-amber-50 text-amber-900'
                            : 'border-slate-200 hover:bg-slate-50 dark:border-slate-700'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 pt-2.5 dark:border-slate-800">
                <span className="font-semibold">Cỡ chữ ({fontSizePx}px)</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onChangeFontSize((s) => Math.max(13, s - 1))}
                    className="rounded border border-slate-200 px-2 py-0.5 font-bold hover:border-amber-500"
                  >
                    A-
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeFontSize((s) => Math.min(20, s + 1))}
                    className="rounded border border-slate-200 px-2 py-0.5 font-bold hover:border-amber-500"
                  >
                    A+
                  </button>
                  <button
                    type="button"
                    onClick={onToggleFontStyle}
                    className="rounded border border-slate-200 px-2 py-0.5 font-semibold hover:border-amber-500"
                  >
                    {fontStyle === 'sans' ? 'Sans' : 'Serif'}
                  </button>
                </div>
              </div>

              <button
                id="btn-toggle-highlights"
                type="button"
                onClick={onToggleHighlights}
                className="flex w-full items-center justify-between rounded-lg border border-slate-200 px-2.5 py-2 font-semibold hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
              >
                <span className="inline-flex items-center gap-2">
                  {hideHighlights ? (
                    <EyeOff className="h-4 w-4 text-amber-500" />
                  ) : (
                    <Eye className="h-4 w-4 text-[#4F46E5]" />
                  )}
                  {hideHighlights ? 'Đang ẩn Highlight' : 'Đang hiện Highlight'}
                </span>
              </button>

              {submitted && (
                <div className="space-y-1.5 border-t border-slate-100 pt-2.5 dark:border-slate-800">
                  {wrongCount > 0 && (
                    <button
                      id="btn-retry-wrong"
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onRetryWrong();
                      }}
                      className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-amber-500 py-2 font-bold text-white hover:bg-amber-600"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Làm lại {wrongCount} câu sai
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onResetAll();
                    }}
                    className="w-full rounded-lg border border-slate-200 py-1.5 font-semibold hover:bg-slate-50"
                  >
                    Làm mới từ đầu
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* 2. FULL-WIDTH OFFICIAL #F2F2EE PASSAGE INSTRUCTION BANNER */}
      <div className="shrink-0 px-3 pt-2.5 pb-1.5">
        <div
          className="rounded-[6px] border px-4 py-2.5 sm:px-5"
          style={{
            backgroundColor: isSlate
              ? '#1E293B'
              : examTheme === 'sepia'
                ? '#EFE7D6'
                : '#F2F2EE',
            borderColor: isSlate ? '#334155' : '#E5E5DF',
          }}
        >
          <div className="text-[13px] font-extrabold tracking-wide uppercase">
            {partLabel}
          </div>
          <div
            className="mt-0.5 text-xs"
            style={{ color: 'var(--exam-muted)' }}
          >
            {bannerInstruction}
          </div>
        </div>
      </div>

      {/* Optional Listening Audio Bar */}
      {subHeaderSlot}

      {/* 3. MAIN 2-COLUMN SPLIT WORKSPACE */}
      <div className="relative min-h-0 flex-1 overflow-hidden">
        {children}

        {/* Floating Dark Square ← → Prev/Next Buttons (bottom-right above footer) */}
        <div className="pointer-events-auto fixed right-4 bottom-[62px] z-30 flex items-center gap-1.5">
          <button
            id="btn-floating-prev"
            type="button"
            onClick={() => onSelectQuestion(activeIndex - 1)}
            disabled={activeIndex <= 0}
            aria-label="Câu trước"
            className="flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#18181B] text-white shadow-md transition-opacity hover:bg-black disabled:opacity-35"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            id="btn-floating-next"
            type="button"
            onClick={() => onSelectQuestion(activeIndex + 1)}
            disabled={activeIndex >= questions.length - 1}
            aria-label="Câu tiếp theo"
            className="flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#18181B] text-white shadow-md transition-opacity hover:bg-black disabled:opacity-35"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 4. OFFICIAL IELTS REAL EXAM BOTTOM FOOTER BAR (52px) */}
      <footer
        id="exam-bottom-navigator"
        className="z-30 flex h-[52px] shrink-0 items-center justify-between border-t"
        style={{
          backgroundColor: 'var(--exam-bg)',
          borderColor: 'var(--exam-border)',
        }}
      >
        <div className="flex min-w-0 flex-1 items-center justify-start gap-4 overflow-x-auto px-4 sm:justify-center">
          <div className="flex shrink-0 items-center gap-2 text-xs">
            <span className="font-extrabold tracking-tight uppercase">
              {partLabel}
            </span>
            <span className="hidden text-[11px] sm:inline" style={{ color: 'var(--exam-muted)' }}>
              {answeredCount} of {questions.length}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {questions.map((q, idx) => {
              const isActive = idx === activeIndex;
              const topTickColor = submitted
                ? q.isCorrect
                  ? 'bg-emerald-500'
                  : 'bg-rose-500'
                : q.flagged
                  ? 'bg-amber-500'
                  : q.answered
                    ? 'bg-[#111827] dark:bg-indigo-400'
                    : 'bg-slate-300 dark:bg-slate-700';

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => onSelectQuestion(idx)}
                  className="group flex flex-col items-center gap-1"
                  title={`Câu ${q.number}${q.flagged ? ' (Đã đánh dấu)' : ''}`}
                >
                  {/* Signature tiny horizontal tick bar right above each question square */}
                  <span
                    className={`h-[3px] w-6 rounded-full transition-colors ${topTickColor}`}
                  />
                  <span
                    className={`flex h-7 min-w-7 items-center justify-center rounded-[2px] border px-1 font-mono text-xs font-semibold transition-colors ${
                      submitted
                        ? q.isCorrect
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                          : 'border-rose-500 bg-rose-50 text-rose-800'
                        : isActive
                          ? 'border-[1.5px] border-[#D97706] bg-amber-50/40 font-extrabold text-[#111827] dark:text-white'
                          : q.answered
                            ? 'border-slate-400 bg-slate-100 text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white'
                            : 'border-slate-300 text-slate-600 hover:border-amber-500 dark:border-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {q.number}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Far-Right Official Checkmark Submit Button (✓) */}
        <button
          id="btn-submit-unit"
          type="button"
          onClick={submitted ? onRetryWrong : onSubmit}
          title={submitted ? 'Làm lại câu sai' : 'Nộp bài (Submit)'}
          className={`flex h-full w-16 shrink-0 items-center justify-center border-l transition-colors ${
            submitted
              ? 'border-slate-200 bg-emerald-600 text-white hover:bg-emerald-700'
              : 'border-slate-200 bg-[#F3F4F6] text-slate-700 hover:bg-[#111827] hover:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          {submitted && wrongCount > 0 ? (
            <RotateCcw className="h-5 w-5" />
          ) : (
            <Check className="h-6 w-6 stroke-[2.5]" />
          )}
        </button>
      </footer>
    </div>
  );
};
