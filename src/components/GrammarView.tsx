import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Lock,
  MessageSquare,
  RotateCcw,
  Search,
  Volume2,
  XCircle,
} from 'lucide-react';
import { GRAMMAR_EXAM_QUESTIONS, GRAMMAR_PATTERNS } from '../data/grammarData';
import type { ExamTheme } from '../types';

interface GrammarViewProps {
  initialMode?: 'guide' | 'exam';
  theme: ExamTheme;
  onSpeakText: (text: string, rate?: number, id?: string) => void;
  speakingId: string | null;
  onRecordHistory: (item: {
    unitId: string;
    unitTitle: string;
    skill: 'grammar';
    correct: number;
    total: number;
    scorePercent: number;
    durationSec: number;
  }) => void;
}

const CATEGORY_LABEL: Record<string, string> = {
  context: 'Chọn theo ngữ cảnh',
  dialogue: 'Hoàn thành hội thoại A–B',
  error_spot: 'Tìm câu sai ngữ pháp',
  combine: 'Nối câu tương đương',
};

export const GrammarView: React.FC<GrammarViewProps> = ({
  initialMode = 'guide',
  theme,
  onSpeakText,
  speakingId,
  onRecordHistory,
}) => {
  const [mode, setMode] = useState<'guide' | 'exam'>(initialMode);
  const [search, setSearch] = useState('');
  const [selectedUnit, setSelectedUnit] = useState<number>(0);

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [lockedIds, setLockedIds] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [remainingSec, setRemainingSec] = useState(25 * 60);
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    if (mode !== 'exam' || submitted) return;
    const t = window.setInterval(() => {
      setElapsedSec((e) => e + 1);
      setRemainingSec((r) => (r > 0 ? r - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [mode, submitted]);

  const isSlate = theme === 'slate';

  const filteredPatterns = useMemo(() => {
    const q = search.trim().toLowerCase();
    return GRAMMAR_PATTERNS.filter((g) => {
      if (selectedUnit !== 0 && g.unitNumber !== selectedUnit) return false;
      if (!q) return true;
      return (
        g.pattern.toLowerCase().includes(q) ||
        g.meaning.toLowerCase().includes(q) ||
        g.conjugation.toLowerCase().includes(q) ||
        g.confusePair.toLowerCase().includes(q)
      );
    });
  }, [search, selectedUnit]);

  const correctCount = GRAMMAR_EXAM_QUESTIONS.filter(
    (q) => answers[q.id] === q.correctKey,
  ).length;
  const wrongCount = GRAMMAR_EXAM_QUESTIONS.length - correctCount;

  const handleSubmitExam = () => {
    setSubmitted(true);
    const pct = Math.round(
      (correctCount / GRAMMAR_EXAM_QUESTIONS.length) * 100,
    );
    onRecordHistory({
      unitId: 'kh3-grammar-exam',
      unitTitle: '문법 3 · Đề thi Ngữ pháp 3 (25 câu)',
      skill: 'grammar',
      correct: correctCount,
      total: GRAMMAR_EXAM_QUESTIONS.length,
      scorePercent: pct,
      durationSec: elapsedSec,
    });
  };

  const handleRetryWrong = () => {
    const rightIds = GRAMMAR_EXAM_QUESTIONS.filter(
      (q) => answers[q.id] === q.correctKey,
    ).map((q) => q.id);
    const preserved: Record<string, string> = {};
    rightIds.forEach((id) => {
      preserved[id] = answers[id];
    });
    setLockedIds(rightIds);
    setAnswers(preserved);
    setSubmitted(false);
  };

  const handleResetExam = () => {
    setAnswers({});
    setLockedIds([]);
    setSubmitted(false);
    setRemainingSec(25 * 60);
    setElapsedSec(0);
  };

  const cardSurface = isSlate
    ? 'border-[#2E3340] bg-[#1E2128]'
    : 'border-[#E5E7EB] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)]';

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex rounded-full bg-[#F3E8FF] px-2.5 py-0.5 text-xs font-semibold text-[#7E22CE]">
            문법 3 · Kyunghee 3
          </span>
          <h1
            className={`mt-2 text-2xl font-extrabold tracking-tight ${
              isSlate ? 'text-white' : 'text-[#0F172A]'
            }`}
          >
            Sổ tay & Đề thi Ngữ pháp 3
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            28 cấu trúc trọng tâm phủ đủ 1과–10과 kèm ví dụ có loa đọc và đề thi 25 câu bấm giờ.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            id="grammar-tab-guide"
            type="button"
            onClick={() => setMode('guide')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              mode === 'guide'
                ? 'bg-[#4F46E5] text-white'
                : isSlate
                  ? 'border border-[#2E3340] bg-[#1E2128] text-slate-300'
                  : 'border border-[#E5E7EB] bg-white text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Sổ tay ({GRAMMAR_PATTERNS.length})
          </button>
          <button
            id="grammar-tab-exam"
            type="button"
            onClick={() => setMode('exam')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              mode === 'exam'
                ? 'bg-[#4F46E5] text-white'
                : isSlate
                  ? 'border border-[#2E3340] bg-[#1E2128] text-slate-300'
                  : 'border border-[#E5E7EB] bg-white text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            Đề thi Ngữ pháp 3 (25 câu)
          </button>
        </div>
      </div>

      {mode === 'guide' ? (
        <div className="space-y-5">
          {/* Search & Unit Pills */}
          <div className={`flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center ${cardSurface}`}>
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm cấu trúc (VD: -거든요, -느라고, 덕분에, -더라도...)"
                className={`w-full rounded-xl border py-2 pr-4 pl-10 text-sm focus:border-[#4F46E5] focus:outline-none ${
                  isSlate
                    ? 'border-[#2E3340] bg-[#16181D] text-white placeholder:text-slate-500'
                    : 'border-slate-200 bg-[#F8F9FC] text-slate-900 placeholder:text-slate-400'
                }`}
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedUnit(0)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                  selectedUnit === 0
                    ? 'bg-[#4F46E5] text-white'
                    : isSlate
                      ? 'bg-[#262A33] text-slate-300'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Tất cả
              </button>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setSelectedUnit(u)}
                  className={`kr-text rounded-full px-2.5 py-1.5 text-xs font-semibold ${
                    selectedUnit === u
                      ? 'bg-[#4F46E5] text-white'
                      : isSlate
                        ? 'bg-[#262A33] text-slate-300'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {u}과
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {filteredPatterns.map((g) => (
              <article
                key={g.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-all hover:border-indigo-300 ${cardSurface}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="kr-text rounded-full bg-[#F3E8FF] px-2.5 py-0.5 text-xs font-semibold text-[#7E22CE]">
                      {g.unitNumber}과 · 문법 3
                    </span>
                  </div>
                  <h3
                    className={`kr-text mt-3 text-lg font-bold ${
                      isSlate ? 'text-white' : 'text-[#0F172A]'
                    }`}
                  >
                    {g.pattern}
                  </h3>
                  <p className="mt-1 text-sm text-[#64748B]">{g.meaning}</p>

                  <div
                    className={`mt-3 rounded-xl p-3 text-xs leading-relaxed ${
                      isSlate
                        ? 'bg-[#16181D] text-slate-300'
                        : 'bg-[#F8F9FC] text-slate-700'
                    }`}
                  >
                    <strong className={isSlate ? 'text-white' : 'text-slate-900'}>
                      Công thức:{' '}
                    </strong>
                    {g.conjugation}
                  </div>

                  <div className="mt-3 space-y-2">
                    {g.examples.map((ex, i) => {
                      const exId = `${g.id}-ex-${i}`;
                      return (
                        <div
                          key={exId}
                          className={`flex items-start justify-between gap-3 rounded-xl border p-3 ${
                            isSlate
                              ? 'border-[#2E3340] bg-[#16181D]'
                              : 'border-slate-100 bg-slate-50/70'
                          }`}
                        >
                          <div className="space-y-0.5">
                            <p
                              className={`kr-text text-sm font-medium ${
                                isSlate ? 'text-slate-100' : 'text-slate-900'
                              }`}
                            >
                              {ex.kr}
                            </p>
                            <p className="text-xs text-[#64748B]">{ex.vn}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onSpeakText(ex.kr, 0.9, exId)}
                            className={`shrink-0 rounded-lg p-1.5 transition-colors ${
                              speakingId === exId
                                ? 'bg-[#4F46E5] text-white'
                                : isSlate
                                  ? 'bg-[#262A33] text-slate-300 hover:bg-indigo-600 hover:text-white'
                                  : 'bg-white text-[#4F46E5] shadow-2xs ring-1 ring-slate-200 hover:bg-indigo-50'
                            }`}
                            title="Nghe phát âm ko-KR"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div
                  className={`mt-4 flex items-start gap-2 rounded-xl border p-3 text-xs leading-relaxed ${
                    isSlate
                      ? 'border-amber-500/30 bg-amber-500/10 text-amber-200'
                      : 'border-amber-200 bg-[#FEF3C7]/60 text-[#92400E]'
                  }`}
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <div>
                    <strong className="font-bold">Phân biệt cặp dễ nhầm: </strong>
                    {g.confusePair}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : (
        /* 25-QUESTION GRAMMAR EXAM */
        <div className="space-y-5">
          <div
            className={`sticky top-[68px] z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-5 py-3.5 backdrop-blur-md ${cardSurface}`}
          >
            <div className="flex items-center gap-3 text-xs font-semibold">
              <span className="rounded-full bg-[#F3E8FF] px-3 py-1 text-[#7E22CE]">
                MOCK-G3 · 25 câu
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-slate-600 dark:text-slate-300">
                <Clock className="h-3.5 w-3.5 text-[#4F46E5]" />
                {String(Math.floor(remainingSec / 60)).padStart(2, '0')}:
                {String(remainingSec % 60).padStart(2, '0')}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {!submitted ? (
                <button
                  id="btn-submit-grammar-exam"
                  type="button"
                  onClick={handleSubmitExam}
                  className="rounded-full bg-[#4F46E5] px-5 py-2 text-xs font-semibold text-white hover:bg-[#4338CA]"
                >
                  Nộp bài ({Object.keys(answers).length}/25)
                </button>
              ) : (
                <>
                  {wrongCount > 0 && (
                    <button
                      id="btn-retry-grammar-wrong"
                      type="button"
                      onClick={handleRetryWrong}
                      className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-4 py-2 text-xs font-bold text-white hover:bg-amber-600"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Làm lại {wrongCount} câu sai
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleResetExam}
                    className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Làm mới
                  </button>
                </>
              )}
            </div>
          </div>

          {submitted && (
            <div className={`rounded-2xl border border-indigo-200 p-6 text-center ${isSlate ? 'bg-[#1E2128]' : 'bg-indigo-50/70'}`}>
              <div className="text-xs font-bold tracking-wider text-[#4F46E5] uppercase">
                Kết quả Đề thi Ngữ pháp 3
              </div>
              <div
                className={`mt-1.5 text-3xl font-extrabold ${
                  isSlate ? 'text-white' : 'text-[#0F172A]'
                }`}
              >
                {correctCount} / {GRAMMAR_EXAM_QUESTIONS.length} câu đúng (
                {Math.round((correctCount / GRAMMAR_EXAM_QUESTIONS.length) * 100)}%)
              </div>
            </div>
          )}

          <div className="space-y-4">
            {GRAMMAR_EXAM_QUESTIONS.map((q) => {
              const chosen = answers[q.id];
              const isLocked = lockedIds.includes(q.id);
              const isCorrect = chosen === q.correctKey;

              return (
                <div
                  key={q.id}
                  className={`rounded-2xl border p-5 ${
                    isLocked || (submitted && isCorrect)
                      ? 'border-emerald-300 bg-emerald-50/40 dark:bg-emerald-500/10'
                      : submitted && !isCorrect
                        ? 'border-rose-300 bg-rose-50/40 dark:bg-rose-500/10'
                        : cardSurface
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 min-w-6 items-center justify-center rounded-lg bg-[#4F46E5] px-2 text-xs font-bold text-white">
                        {q.number}
                      </span>
                      <span className="kr-text rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-600">
                        {q.unitNumber}과
                      </span>
                      <span className="rounded-full bg-[#E0F2FE] px-2.5 py-0.5 text-[11px] font-semibold text-[#0284C7]">
                        {CATEGORY_LABEL[q.category]}
                      </span>
                    </div>

                    {isLocked && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                        <Lock className="h-3.5 w-3.5" />
                        Đã đúng
                      </span>
                    )}
                    {!isLocked && submitted && (
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-bold ${
                          isCorrect ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <XCircle className="h-4 w-4" />
                        )}
                        {isCorrect ? 'Chính xác' : 'Cần ôn lại'}
                      </span>
                    )}
                  </div>

                  {q.dialogueA && (
                    <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-indigo-100 bg-indigo-50/60 p-3.5">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#4F46E5] text-xs font-bold text-white">
                        A
                      </span>
                      <div>
                        <p className="kr-text text-sm font-semibold text-slate-900">
                          {q.dialogueA}
                        </p>
                        <div className="mt-1 flex items-center gap-1 text-[11px] text-[#4F46E5]">
                          <MessageSquare className="h-3 w-3" />
                          B: (Hoàn thành hội thoại)
                        </div>
                      </div>
                    </div>
                  )}

                  <p
                    className={`kr-text mt-3 text-sm font-semibold ${
                      isSlate ? 'text-white' : 'text-[#0F172A]'
                    }`}
                  >
                    {q.promptKr}
                  </p>

                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {q.options.map((opt) => {
                      const selected = chosen === opt.key;
                      const isRightOpt = submitted && opt.key === q.correctKey;
                      const isWrongOpt =
                        submitted && selected && opt.key !== q.correctKey;

                      return (
                        <button
                          key={opt.key}
                          type="button"
                          disabled={submitted || isLocked}
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [q.id]: opt.key }))
                          }
                          className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-all ${
                            isRightOpt
                              ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-900'
                              : isWrongOpt
                                ? 'border-rose-400 bg-rose-50 text-rose-900'
                                : selected
                                  ? 'border-[#4F46E5] bg-indigo-50 font-semibold text-indigo-950'
                                  : isSlate
                                    ? 'border-[#2E3340] bg-[#16181D] text-slate-200 hover:border-indigo-400'
                                    : 'border-slate-200 bg-[#F8F9FC] text-slate-800 hover:border-indigo-300'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                              selected
                                ? 'bg-[#4F46E5] text-white'
                                : 'bg-white text-slate-500 ring-1 ring-slate-200'
                            }`}
                          >
                            {opt.key}
                          </span>
                          <span className="kr-text leading-snug">{opt.text}</span>
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div className="mt-3.5 rounded-xl bg-indigo-50/70 p-3 text-xs leading-relaxed text-slate-700">
                      <strong className="text-[#4F46E5]">
                        Giải thích (Đáp án {q.correctKey}):{' '}
                      </strong>
                      {q.explanationVn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
