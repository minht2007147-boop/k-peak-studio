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
  Ruler,
  Sun,
  Sunset,
  X,
} from 'lucide-react';
import type { ExamTheme } from '../types';
import { KPeakKoreanLogo } from './KPeakKoreanLogo';

export interface NavQuestionState {
  id: string;
  number: number;
  answered: boolean;
  flagged?: boolean;
  isCorrect?: boolean;
}

interface RealExamShellProps {
  badgeTop?: string;
  badgeBottom?: string;
  headerTitle: string;
  remainingSec: number;
  isCountdown: boolean;
  partLabel: string;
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

const THEME_META: Record<
  ExamTheme,
  { next: ExamTheme; label: string; shortLabel: string; Icon: typeof Sun }
> = {
  paper: {
    next: 'sepia',
    label: 'Chuẩn thi Sáng',
    shortLabel: 'Sáng',
    Icon: Sun,
  },
  sepia: {
    next: 'slate',
    label: 'Giấy kem #FAF6EE',
    shortLabel: 'Giấy kem',
    Icon: Sunset,
  },
  slate: {
    next: 'paper',
    label: 'Đêm dịu mắt #0F172A',
    shortLabel: 'Đêm dịu',
    Icon: Moon,
  },
};

export const RealExamShell: React.FC<RealExamShellProps> = ({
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
  const [lineGuideOn, setLineGuideOn] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const lineGuideRef = useRef<HTMLDivElement | null>(null);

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

  // 60fps Zero-Rerender Reading Line Guide tracking mouse Y
  useEffect(() => {
    if (!lineGuideOn) return;
    const updateY = (clientY: number) => {
      if (lineGuideRef.current) {
        lineGuideRef.current.style.transform = `translate3d(0, ${Math.max(48, clientY - 18)}px, 0)`;
      }
    };
    const onMove = (e: MouseEvent) => updateY(e.clientY);
    const onTouch = (e: TouchEvent) => {
      if (e.touches[0]) updateY(e.touches[0].clientY);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouch);
    };
  }, [lineGuideOn]);

  const isSlate = examTheme === 'slate';
  const themeClass =
    examTheme === 'sepia'
      ? 'exam-theme-sepia'
      : isSlate
        ? 'exam-theme-slate'
        : 'exam-theme-paper';

  const currentThemeMeta = THEME_META[examTheme] ?? THEME_META.paper;
  const ThemeIcon = currentThemeMeta.Icon;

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
      {/* 60fps Reading Line Guide Focus Band */}
      {lineGuideOn && (
        <div
          ref={lineGuideRef}
          id="reading-line-guide-band"
          aria-hidden="true"
          className="pointer-events-none fixed top-0 right-0 left-0 z-30 h-9 border-y transition-colors"
          style={{
            transform: 'translate3d(0, 220px, 0)',
            borderColor: isSlate
              ? 'rgba(129, 140, 248, 0.55)'
              : 'rgba(79, 70, 229, 0.38)',
            background: isSlate
              ? 'linear-gradient(90deg, rgba(99,102,241,0.14), rgba(251,191,36,0.10), rgba(99,102,241,0.14))'
              : 'linear-gradient(90deg, rgba(79,70,229,0.07), rgba(253,224,71,0.18), rgba(79,70,229,0.07))',
          }}
        />
      )}

      {/* 1. SLIM 48px (h-12) OFFICIAL REAL-EXAMS HEADER BAR */}
      <header
        className="relative z-40 flex h-12 shrink-0 items-center justify-between gap-2 border-b px-3 sm:px-5"
        style={{
          backgroundColor: 'var(--exam-bg)',
          borderColor: 'var(--exam-border)',
        }}
      >
        {/* Left: Back + Compact KPeakKoreanLogo + Exam Title */}
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            id="btn-exit-exam"
            type="button"
            onClick={onExit}
            title="Quay về Kho đề"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg pr-1.5 py-0.5 transition-opacity hover:opacity-85"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#4F46E5]" />
            <KPeakKoreanLogo compact isDark={isSlate} />
          </button>

          <span
            aria-hidden="true"
            className="hidden h-4 w-px sm:inline-block"
            style={{ backgroundColor: 'var(--exam-border)' }}
          />

          <div className="min-w-0">
            <div className="kr-text truncate text-xs font-extrabold sm:text-[13px]">
              {headerTitle}
            </div>
          </div>
        </div>

        {/* Center: Crisp Monospace Timer */}
        <div
          className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-xs font-bold ${
            isCountdown && remainingSec <= 120
              ? 'border-rose-400 bg-rose-500/10 text-rose-600'
              : ''
          }`}
          style={
            !(isCountdown && remainingSec <= 120)
              ? {
                  borderColor: 'var(--exam-border)',
                  backgroundColor: 'var(--exam-surface)',
                }
              : undefined
          }
          title={
            isCountdown
              ? `Còn khoảng ${minsRemaining} phút`
              : 'Thời gian làm bài'
          }
        >
          {isCountdown ? `⏱ ${mm}:${ss}` : `${mm}:${ss}`}
        </div>

        {/* Right: Quick 1-Click Precision Controls + Hamburger */}
        <div className="flex shrink-0 items-center gap-1.5">
          {/* 1-Click 3-Mode Eye-Care Switcher */}
          <button
            id="btn-cycle-exam-theme"
            type="button"
            onClick={() => onChangeTheme(currentThemeMeta.next)}
            title={`Đổi chế độ nền (Đang dùng: ${currentThemeMeta.label})`}
            className="hidden items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold transition-colors hover:border-[#4F46E5] sm:inline-flex"
            style={{ borderColor: 'var(--exam-border)' }}
          >
            <ThemeIcon className="h-3.5 w-3.5 text-amber-500" />
            <span className="hidden lg:inline">{currentThemeMeta.shortLabel}</span>
          </button>

          {/* Font Size A- / A+ & Sans/Serif */}
          <div
            className="hidden items-center rounded-lg border p-0.5 text-[11px] font-bold md:inline-flex"
            style={{ borderColor: 'var(--exam-border)' }}
          >
            <button
              id="btn-font-decrease"
              type="button"
              onClick={() => onChangeFontSize((s) => Math.max(13, s - 1))}
              className="rounded px-1.5 py-0.5 hover:bg-indigo-500/10"
              title="Giảm cỡ chữ"
            >
              A-
            </button>
            <button
              id="btn-font-increase"
              type="button"
              onClick={() => onChangeFontSize((s) => Math.min(20, s + 1))}
              className="rounded px-1.5 py-0.5 hover:bg-indigo-500/10"
              title="Tăng cỡ chữ"
            >
              A+
            </button>
            <button
              id="btn-font-family"
              type="button"
              onClick={onToggleFontStyle}
              className="rounded border-l px-1.5 py-0.5 font-semibold hover:bg-indigo-500/10"
              style={{ borderColor: 'var(--exam-border)' }}
              title="Đổi phông Sans / Serif"
            >
              {fontStyle === 'sans' ? 'Sans' : 'Serif'}
            </button>
          </div>

          {/* Reading Line Guide Toggle */}
          <button
            id="btn-toggle-line-guide"
            type="button"
            onClick={() => setLineGuideOn((v) => !v)}
            title="Thước đọc tập trung (Reading Line Guide)"
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold transition-colors ${
              lineGuideOn
                ? 'border-[#4F46E5] bg-indigo-500/15 text-[#4F46E5]'
                : 'hover:border-[#4F46E5]'
            }`}
            style={!lineGuideOn ? { borderColor: 'var(--exam-border)' } : undefined}
          >
            <Ruler className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">Thước đọc</span>
          </button>

          {/* Eye Toggle Highlights */}
          <button
            id="btn-toggle-highlights"
            type="button"
            onClick={onToggleHighlights}
            title={hideHighlights ? 'Hiện lại Highlight' : 'Tạm ẩn Highlight để đọc sạch'}
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold transition-colors ${
              hideHighlights
                ? 'border-amber-500 bg-amber-500/15 text-amber-600'
                : 'hover:border-[#4F46E5]'
            }`}
            style={!hideHighlights ? { borderColor: 'var(--exam-border)' } : undefined}
          >
            {hideHighlights ? (
              <EyeOff className="h-3.5 w-3.5" />
            ) : (
              <Eye className="h-3.5 w-3.5 text-[#4F46E5]" />
            )}
          </button>

          {/* Overflow Hamburger Menu */}
          <div className="relative" ref={menuRef}>
            <button
              id="btn-real-exam-menu"
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Mở menu phòng thi"
              className="flex h-8 w-8 items-center justify-center rounded-lg border transition-colors hover:border-[#4F46E5]"
              style={{ borderColor: 'var(--exam-border)' }}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>

            {menuOpen && (
              <div
                className={`absolute top-10 right-0 z-50 w-64 space-y-3 rounded-xl border p-3.5 text-xs shadow-2xl ${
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
                    3 Chế độ bảo vệ mắt
                  </div>
                  <div className="grid grid-cols-3 gap-1">
                    {(
                      [
                        { id: 'paper', label: 'Sáng', icon: Sun },
                        { id: 'sepia', label: 'Giấy kem', icon: Sunset },
                        { id: 'slate', label: 'Đêm dịu', icon: Moon },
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
                              ? 'border-[#4F46E5] bg-indigo-50 text-[#312E81]'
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
                      className="rounded border border-slate-200 px-2 py-0.5 font-bold hover:border-[#4F46E5]"
                    >
                      A-
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeFontSize((s) => Math.min(20, s + 1))}
                      className="rounded border border-slate-200 px-2 py-0.5 font-bold hover:border-[#4F46E5]"
                    >
                      A+
                    </button>
                    <button
                      type="button"
                      onClick={onToggleFontStyle}
                      className="rounded border border-slate-200 px-2 py-0.5 font-semibold hover:border-[#4F46E5]"
                    >
                      {fontStyle === 'sans' ? 'Sans' : 'Serif'}
                    </button>
                  </div>
                </div>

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
                      className="w-full rounded-lg border border-slate-200 py-1.5 font-semibold hover:bg-slate-50 dark:border-slate-700"
                    >
                      Làm mới từ đầu
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* 2. CALM OFFICIAL PASSAGE INSTRUCTION STRIP */}
      <div className="shrink-0 px-3 pt-2 pb-1">
        <div
          className="flex flex-wrap items-center justify-between gap-2 rounded-[6px] border px-3.5 py-2 sm:px-4"
          style={{
            backgroundColor: isSlate
              ? '#1E293B'
              : examTheme === 'sepia'
                ? '#EFE7D6'
                : '#F1F5F9',
            borderColor: isSlate ? '#334155' : '#E2E8F0',
          }}
        >
          <div className="flex flex-wrap items-baseline gap-2.5">
            <span className="font-mono text-xs font-extrabold tracking-wide uppercase">
              {partLabel}
            </span>
            <span
              className="kr-text text-xs"
              style={{ color: 'var(--exam-muted)' }}
            >
              {bannerInstruction}
            </span>
          </div>
          <span
            className="hidden font-mono text-[11px] font-semibold md:inline"
            style={{ color: 'var(--exam-muted)' }}
          >
            Đã trả lời {answeredCount}/{questions.length}
          </span>
        </div>
      </div>

      {/* Optional Listening Master Audio Bar */}
      {subHeaderSlot}

      {/* 3. MAIN 2-COLUMN SPLIT WORKSPACE */}
      <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>

      {/* 4. SLIM h-12 (48px) BOTTOM EXAM NAVIGATOR */}
      <footer
        id="exam-bottom-navigator"
        className="z-30 flex h-12 shrink-0 items-center justify-between gap-2 border-t px-3 sm:px-4"
        style={{
          backgroundColor: 'var(--exam-bg)',
          borderColor: 'var(--exam-border)',
        }}
      >
        <div className="flex min-w-0 flex-1 items-center gap-3 overflow-x-auto py-1">
          <span className="hidden shrink-0 font-mono text-[11px] font-extrabold tracking-tight uppercase sm:inline">
            {partLabel}
          </span>

          <div className="flex items-center gap-1">
            {questions.map((q, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => onSelectQuestion(idx)}
                  title={`Câu ${q.number}${q.flagged ? ' (Đã đánh dấu)' : ''}`}
                  className={`flex h-7 min-w-7 items-center justify-center rounded-[4px] border px-1.5 font-mono text-xs font-bold transition-colors ${
                    submitted
                      ? q.isCorrect
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                        : 'border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200'
                      : isActive
                        ? 'border-[1.5px] border-[#4F46E5] bg-indigo-50 font-black text-[#312E81] dark:border-indigo-400 dark:bg-indigo-950/70 dark:text-white'
                        : q.flagged
                          ? 'border-amber-500 bg-amber-50 text-amber-800'
                          : q.answered
                            ? 'border-slate-500 bg-slate-800 text-white dark:border-slate-500 dark:bg-slate-700'
                            : 'border-slate-300 text-slate-600 hover:border-[#4F46E5] dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  {q.number}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Prev / Next Square Buttons + Submit Button */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            id="btn-floating-prev"
            type="button"
            onClick={() => onSelectQuestion(activeIndex - 1)}
            disabled={activeIndex <= 0}
            aria-label="Câu trước"
            className="flex h-8 w-8 items-center justify-center rounded-[5px] bg-[#1E293B] text-white transition-opacity hover:bg-[#0F172A] disabled:opacity-35"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
          <button
            id="btn-floating-next"
            type="button"
            onClick={() => onSelectQuestion(activeIndex + 1)}
            disabled={activeIndex >= questions.length - 1}
            aria-label="Câu tiếp theo"
            className="flex h-8 w-8 items-center justify-center rounded-[5px] bg-[#1E293B] text-white transition-opacity hover:bg-[#0F172A] disabled:opacity-35"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          <button
            id="btn-submit-unit"
            type="button"
            onClick={submitted ? (wrongCount > 0 ? onRetryWrong : onResetAll) : onSubmit}
            className={`ml-1 inline-flex h-8 items-center gap-1.5 rounded-lg px-3.5 text-xs font-extrabold text-white shadow-xs transition-colors ${
              submitted
                ? wrongCount > 0
                  ? 'bg-amber-500 hover:bg-amber-600'
                  : 'bg-emerald-600 hover:bg-emerald-700'
                : 'bg-[#4F46E5] hover:bg-[#4338CA]'
            }`}
          >
            {submitted ? (
              wrongCount > 0 ? (
                <>
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Làm lại sai ({wrongCount})</span>
                </>
              ) : (
                <>
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  <span>Làm lại mới</span>
                </>
              )
            ) : (
              <>
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                <span>Nộp bài</span>
              </>
            )}
          </button>
        </div>
      </footer>
    </div>
  );
};
