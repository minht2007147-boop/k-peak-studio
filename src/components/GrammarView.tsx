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

interface GrammarViewProps {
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
  onSpeakText,
  speakingId,
  onRecordHistory,
}) => {
  const [mode, setMode] = useState<'guide' | 'exam'>('guide');

  // Guide filters
  const [search, setSearch] = useState('');
  const [selectedUnit, setSelectedUnit] = useState<number>(0); // 0 = all

  // Grammar Exam state (25 questions, 25 minutes)
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [lockedIds, setLockedIds] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [remainingSec, setRemainingSec] = useState(25 * 60);
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    if (mode !== 'exam' || submitted) return;
    const t = window.setInterval(() => {
      setElapsedSec((e) => e + 1);
      setRemainingSec((r) => (r > 0 ? r - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [mode, submitted]);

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

  return (
    <div className="mt-8 space-y-6">
      {/* Sub-mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <div className="flex flex-wrap gap-2">
          <button
            id="grammar-tab-guide"
            type="button"
            onClick={() => setMode('guide')}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
              mode === 'guide'
                ? 'bg-white text-zinc-950'
                : 'bg-white/5 text-zinc-300 hover:bg-white/10'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Sổ tay Ngữ pháp ({GRAMMAR_PATTERNS.length} cấu trúc · 1과–10과)
          </button>
          <button
            id="grammar-tab-exam"
            type="button"
            onClick={() => setMode('exam')}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
              mode === 'exam'
                ? 'bg-rose-600 text-white'
                : 'bg-white/5 text-zinc-300 hover:bg-white/10'
            }`}
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            Đề thi Ngữ pháp 3 (25 câu · 25 phút)
          </button>
        </div>

        {mode === 'exam' && (
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-zinc-200">
              <Clock className="h-3.5 w-3.5 text-rose-400" />
              {String(Math.floor(remainingSec / 60)).padStart(2, '0')}:
              {String(remainingSec % 60).padStart(2, '0')}
            </span>
            {!submitted ? (
              <button
                id="btn-submit-grammar-exam"
                type="button"
                onClick={handleSubmitExam}
                className="rounded-full bg-rose-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-rose-500"
              >
                Nộp bài ({Object.keys(answers).length}/25)
              </button>
            ) : (
              <div className="flex items-center gap-2">
                {wrongCount > 0 && (
                  <button
                    id="btn-retry-grammar-wrong"
                    type="button"
                    onClick={handleRetryWrong}
                    className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-3.5 py-1.5 text-xs font-bold text-zinc-950 hover:bg-amber-400"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Làm lại {wrongCount} câu sai
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleResetExam}
                  className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:bg-white/10"
                >
                  Làm mới
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* MODE 1: GRAMMAR GUIDE */}
      {mode === 'guide' ? (
        <div className="space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm cấu trúc ngữ pháp (VD: -거든요, -느라고, -더라도, 덕분에...)"
                className="w-full rounded-2xl border border-white/10 bg-white/[0.03] py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-zinc-500 focus:border-rose-500 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedUnit(0)}
                className={`rounded-xl px-3 py-2 text-xs font-semibold ${
                  selectedUnit === 0
                    ? 'bg-white text-zinc-950'
                    : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white'
                }`}
              >
                Tất cả
              </button>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setSelectedUnit(u)}
                  className={`kr-text rounded-xl px-2.5 py-2 text-xs font-semibold ${
                    selectedUnit === u
                      ? 'bg-rose-600 text-white'
                      : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white'
                  }`}
                >
                  {u}과
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {filteredPatterns.map((g) => (
              <article
                key={g.id}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="kr-text rounded-full bg-rose-500/15 px-2.5 py-0.5 text-[11px] font-bold text-rose-300">
                      {g.unitNumber}과 · 문법 3
                    </span>
                  </div>
                  <h3 className="kr-text mt-3 text-xl font-bold text-white">
                    {g.pattern}
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-300">{g.meaning}</p>

                  <div className="mt-3 rounded-xl border border-white/8 bg-black/30 p-3 text-xs text-zinc-300">
                    <strong className="text-zinc-100">Công thức: </strong>
                    {g.conjugation}
                  </div>

                  <div className="mt-3 space-y-2">
                    {g.examples.map((ex, i) => {
                      const exId = `${g.id}-ex-${i}`;
                      return (
                        <div
                          key={exId}
                          className="flex items-start justify-between gap-3 rounded-xl bg-white/[0.03] p-3"
                        >
                          <div className="space-y-0.5">
                            <p className="kr-text text-sm font-medium text-zinc-100">
                              {ex.kr}
                            </p>
                            <p className="text-xs text-zinc-400">{ex.vn}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onSpeakText(ex.kr, 0.9, exId)}
                            className={`shrink-0 rounded-lg p-1.5 transition-colors ${
                              speakingId === exId
                                ? 'bg-rose-600 text-white'
                                : 'bg-white/5 text-zinc-300 hover:bg-white/15'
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

                <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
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
        /* MODE 2: 25-QUESTION GRAMMAR EXAM */
        <div className="space-y-4">
          {submitted && (
            <div className="rounded-3xl border border-rose-500/30 bg-rose-500/10 p-6 text-center">
              <div className="text-xs font-bold tracking-wider text-rose-300 uppercase">
                Kết quả Đề thi Ngữ pháp 3
              </div>
              <div className="mt-2 text-3xl font-extrabold text-white">
                {correctCount} / {GRAMMAR_EXAM_QUESTIONS.length} câu đúng (
                {Math.round((correctCount / GRAMMAR_EXAM_QUESTIONS.length) * 100)}%)
              </div>
              <p className="mt-1 text-xs text-zinc-300">
                {wrongCount > 0
                  ? `Còn ${wrongCount} câu sai — bấm "Làm lại câu sai" để giữ nguyên câu đúng và ôn dứt điểm.`
                  : 'Xuất sắc 100%! Bạn đã làm chủ toàn bộ ngữ pháp Kyunghee 3.'}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4">
            {GRAMMAR_EXAM_QUESTIONS.map((q) => {
              const chosen = answers[q.id];
              const isLocked = lockedIds.includes(q.id);
              const isCorrect = chosen === q.correctKey;

              return (
                <div
                  key={q.id}
                  className={`rounded-2xl border p-5 ${
                    isLocked
                      ? 'border-emerald-500/40 bg-emerald-500/5'
                      : submitted
                        ? isCorrect
                          ? 'border-emerald-500/40 bg-emerald-500/5'
                          : 'border-rose-500/40 bg-rose-500/5'
                        : 'border-white/10 bg-white/[0.03]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 min-w-6 items-center justify-center rounded-md bg-rose-600 px-1.5 text-xs font-bold text-white">
                        {q.number}
                      </span>
                      <span className="kr-text rounded-md bg-white/8 px-2 py-0.5 text-[11px] font-semibold text-zinc-300">
                        {q.unitNumber}과
                      </span>
                      <span className="rounded-md bg-sky-500/15 px-2 py-0.5 text-[11px] font-semibold text-sky-300">
                        {CATEGORY_LABEL[q.category]}
                      </span>
                    </div>

                    {isLocked && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400">
                        <Lock className="h-3.5 w-3.5" />
                        Đã đúng
                      </span>
                    )}
                    {!isLocked && submitted && (
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-bold ${
                          isCorrect ? 'text-emerald-400' : 'text-rose-400'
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
                    <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-sky-500/20 bg-sky-500/10 p-3.5">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-500 text-xs font-bold text-zinc-950">
                        A
                      </span>
                      <div>
                        <p className="kr-text text-sm font-semibold text-white">
                          {q.dialogueA}
                        </p>
                        <div className="mt-1 flex items-center gap-1 text-[11px] text-sky-300">
                          <MessageSquare className="h-3 w-3" />
                          B: (Hoàn thành hội thoại)
                        </div>
                      </div>
                    </div>
                  )}

                  <p className="kr-text mt-3 text-sm font-semibold text-white">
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
                              ? 'border-emerald-500 bg-emerald-500/15 font-semibold text-emerald-200'
                              : isWrongOpt
                                ? 'border-rose-500 bg-rose-500/15 text-rose-200'
                                : selected
                                  ? 'border-rose-500 bg-rose-500/15 font-semibold text-white'
                                  : 'border-white/10 bg-black/25 text-zinc-300 hover:border-white/25'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                              selected
                                ? 'bg-rose-600 text-white'
                                : 'bg-white/10 text-zinc-400'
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
                    <div className="mt-3.5 rounded-xl bg-white/[0.04] p-3 text-xs leading-relaxed text-zinc-300">
                      <strong className="text-rose-400">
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
