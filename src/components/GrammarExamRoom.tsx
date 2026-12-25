import React, { useEffect, useMemo, useState } from 'react';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  TouchSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  GripVertical,
  Lightbulb,
  Lock,
  MessageSquare,
  RotateCcw,
  Sparkles,
  Target,
  Volume2,
  XCircle,
} from 'lucide-react';
import { launchConfetti } from '../engines/confetti';
import { buildFourLayerExplanation } from '../engines/explanationEnricher';
import type {
  ExamTheme,
  GrammarUnitPack,
  HighlightSpan,
  UnitProgress,
  UnitVocabItem,
} from '../types';
import { DetailedExplanationBox } from './DetailedExplanationBox';
import { HighlightableText } from './HighlightableText';
import { ResizableSplitPane } from './ResizableSplitPane';
import { VocabEndQuiz } from './VocabEndQuiz';

interface GrammarExamRoomProps {
  pack: GrammarUnitPack;
  progress?: UnitProgress;
  examTheme: ExamTheme;
  onChangeTheme: (theme: ExamTheme) => void;
  highlightsMap: Record<string, HighlightSpan[]>;
  onUpdateHighlights: (
    unitId: string,
    scopeId: string,
    updater: (prev: HighlightSpan[]) => HighlightSpan[],
  ) => void;
  onSaveProgress: (
    unitId: string,
    updater: (prev: UnitProgress) => UnitProgress,
  ) => void;
  onRecordHistory: (item: {
    unitId: string;
    unitTitle: string;
    skill: 'grammar';
    correct: number;
    total: number;
    scorePercent: number;
    durationSec: number;
  }) => void;
  onSaveSrs: (phrase: string, contextSentence: string, note?: string) => boolean;
  onSpeakText: (text: string, rate?: number, id?: string) => void;
  onExit: () => void;
}

const CATEGORY_LABEL: Record<string, string> = {
  cross_pane_match: 'Kéo thả vào chỗ trống',
  context: 'Chọn theo ngữ cảnh',
  dialogue: 'Hoàn thành hội thoại A–B',
  error_spot: 'Tìm câu sai ngữ pháp',
  combine: 'Viết lại / Nối câu',
};

const DraggableGrammarChip: React.FC<{
  id: string;
  optionKey: string;
  text: string;
  isUsed: boolean;
  isTarget: boolean;
  disabled: boolean;
  onClick: () => void;
}> = ({ id, optionKey, text, isUsed, isTarget, disabled, onClick }) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id,
    disabled,
    data: { optionKey, text },
  });

  return (
    <motion.div
      layout
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      onClick={() => {
        if (window.getSelection()?.toString().trim()) return;
        if (!disabled) onClick();
      }}
      className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-all ${
        disabled ? 'cursor-default opacity-60' : 'cursor-grab active:cursor-grabbing'
      } ${isDragging ? 'opacity-30' : ''} ${
        isTarget
          ? 'border-[#4F46E5] ring-2 ring-indigo-500/20'
          : isUsed
            ? 'opacity-45'
            : 'hover:border-indigo-400'
      }`}
      style={{
        backgroundColor: 'var(--exam-bg)',
        borderColor: isTarget ? undefined : 'var(--exam-border)',
      }}
    >
      <GripVertical className="h-3.5 w-3.5 opacity-40" />
      <span className="font-mono text-xs font-bold text-[#4F46E5]">
        {optionKey}
      </span>
      <span className="kr-text">{text}</span>
    </motion.div>
  );
};

const GrammarInlineSlot: React.FC<{
  slotId: string;
  label: string;
  placedText?: string;
  isSelected: boolean;
  isLockedCorrect: boolean;
  isWrong: boolean;
  onClick: () => void;
}> = ({
  slotId,
  label,
  placedText,
  isSelected,
  isLockedCorrect,
  isWrong,
  onClick,
}) => {
  const { isOver, setNodeRef } = useDroppable({
    id: slotId,
    disabled: isLockedCorrect,
  });

  return (
    <button
      ref={setNodeRef}
      type="button"
      onClick={onClick}
      className={`mx-1 inline-flex items-center gap-1 rounded-lg border-2 px-2.5 py-0.5 align-baseline text-sm font-bold transition-all ${
        isLockedCorrect
          ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700'
          : isWrong
            ? 'border-rose-500 bg-rose-500/15 text-rose-700'
            : isOver || isSelected
              ? 'border-[#4F46E5] bg-indigo-500/15 text-[#4F46E5] ring-2 ring-indigo-500/20'
              : placedText
                ? 'border-indigo-400 bg-indigo-50 text-[#4F46E5]'
                : 'border-dashed border-slate-400 bg-slate-100/70 text-slate-600 hover:border-[#4F46E5]'
      }`}
    >
      <span className="font-mono text-[11px]">[{label}]</span>
      <span className="kr-text">{placedText || '______'}</span>
    </button>
  );
};

export const GrammarExamRoom: React.FC<GrammarExamRoomProps> = ({
  pack,
  progress,
  examTheme,
  onChangeTheme,
  highlightsMap,
  onUpdateHighlights,
  onSaveProgress,
  onRecordHistory,
  onSaveSrs,
  onSpeakText,
  onExit,
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>(
    progress?.answers ?? {},
  );
  const [lockedIds, setLockedIds] = useState<string[]>(
    progress?.lockedCorrectIds ?? [],
  );
  const [submitted, setSubmitted] = useState<boolean>(
    progress?.submitted ?? false,
  );
  const [hideHighlights, setHideHighlights] = useState(false);
  const [showFormulaCard, setShowFormulaCard] = useState(!pack.isMockExam);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [activeDrag, setActiveDrag] = useState<{
    key: string;
    text: string;
  } | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [vocabQuizOpen, setVocabQuizOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 140, tolerance: 6 },
    }),
  );

  useEffect(() => {
    if (submitted) return;
    const t = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [submitted]);

  const slotToQuestion = useMemo(() => {
    const map: Record<string, (typeof pack.questions)[number]> = {};
    pack.questions.forEach((q) => {
      if (q.category === 'cross_pane_match' && q.slotId) {
        map[q.slotId] = q;
      }
    });
    return map;
  }, [pack.questions]);

  const crossQuestions = useMemo(
    () => pack.questions.filter((q) => q.category === 'cross_pane_match'),
    [pack.questions],
  );
  const sharedCrossOptions = crossQuestions[0]?.options ?? [];
  const usedCrossKeys = new Set(
    crossQuestions.map((q) => answers[q.id]).filter(Boolean),
  );

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const handleSaveSrsWithToast = (
    phrase: string,
    contextSentence: string,
    note?: string,
  ) => {
    const added = onSaveSrs(phrase, contextSentence, note);
    showToast(
      added
        ? `Đã lưu "${phrase}" vào Sổ SRS`
        : `"${phrase}" đã có sẵn trong Sổ SRS`,
    );
  };

  const persist = (
    nextAnswers: Record<string, string>,
    nextSubmitted = submitted,
    nextLocked = lockedIds,
  ) => {
    onSaveProgress(pack.id, (prev) => ({
      ...prev,
      status: nextSubmitted ? 'completed' : 'in_progress',
      answers: nextAnswers,
      lockedCorrectIds: nextLocked,
      submitted: nextSubmitted,
    }));
  };

  const assignToSlot = (slotId: string, optionKey: string) => {
    const q = slotToQuestion[slotId];
    if (!q || submitted || lockedIds.includes(q.id)) return;
    const next = { ...answers, [q.id]: optionKey };
    setAnswers(next);
    setSelectedSlotId(null);
    persist(next);
  };

  const handleSlotClick = (slotId: string) => {
    const q = slotToQuestion[slotId];
    if (!q || submitted || lockedIds.includes(q.id)) return;
    if (answers[q.id]) {
      const next = { ...answers };
      delete next[q.id];
      setAnswers(next);
      persist(next);
      return;
    }
    setSelectedSlotId((prev) => (prev === slotId ? null : slotId));
  };

  const handleChipClick = (optionKey: string) => {
    if (submitted) return;
    if (selectedSlotId) {
      assignToSlot(selectedSlotId, optionKey);
      return;
    }
    const firstEmpty = crossQuestions.find(
      (q) => q.slotId && !answers[q.id] && !lockedIds.includes(q.id),
    );
    if (firstEmpty?.slotId) assignToSlot(firstEmpty.slotId, optionKey);
  };

  const handleDragStart = (e: DragStartEvent) => {
    const data = e.active.data.current as { optionKey: string; text: string } | undefined;
    if (data) setActiveDrag({ key: data.optionKey, text: data.text });
  };

  const handleDragEnd = (e: DragEndEvent) => {
    setActiveDrag(null);
    if (!e.over) return;
    const slotId = String(e.over.id);
    const data = e.active.data.current as { optionKey: string } | undefined;
    if (data?.optionKey && slotToQuestion[slotId]) {
      assignToSlot(slotId, data.optionKey);
    }
  };

  const handleSubmit = () => {
    const total = pack.questions.length;
    const correctIds = pack.questions
      .filter((q) => answers[q.id] === q.correctKey)
      .map((q) => q.id);
    const pct = Math.round((correctIds.length / Math.max(total, 1)) * 100);

    setSubmitted(true);
    setSelectedSlotId(null);
    if (pct >= 80) launchConfetti();

    onSaveProgress(pack.id, (prev) => ({
      ...prev,
      status: 'completed',
      answers,
      lockedCorrectIds: Array.from(new Set([...prev.lockedCorrectIds, ...correctIds])),
      submitted: true,
      lastScore: pct,
      bestScore: Math.max(prev.bestScore ?? 0, pct),
    }));

    onRecordHistory({
      unitId: pack.id,
      unitTitle: pack.isMockExam ? pack.titleKr : `${pack.unitNumber}과 문법 · ${pack.titleKr}`,
      skill: 'grammar',
      correct: correctIds.length,
      total,
      scorePercent: pct,
      durationSec: elapsedSec,
    });
  };

  const handleRetryWrong = () => {
    const rightIds = pack.questions
      .filter((q) => answers[q.id] === q.correctKey)
      .map((q) => q.id);
    const preserved: Record<string, string> = {};
    rightIds.forEach((id) => {
      preserved[id] = answers[id];
    });
    setLockedIds(rightIds);
    setAnswers(preserved);
    setSubmitted(false);
    persist(preserved, false, rightIds);
  };

  const correctCount = pack.questions.filter(
    (q) => answers[q.id] === q.correctKey,
  ).length;
  const wrongCount = pack.questions.length - correctCount;

  const themeClass =
    examTheme === 'sepia'
      ? 'exam-theme-sepia'
      : examTheme === 'slate'
        ? 'exam-theme-slate'
        : 'exam-theme-paper';

  const countdownTotal = pack.isMockExam ? pack.estimatedMinutes * 60 : 0;
  const displaySec =
    countdownTotal > 0 ? Math.max(0, countdownTotal - elapsedSec) : elapsedSec;

  const leftPaneContent = (
    <div className="space-y-6">
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b pb-4"
        style={{ borderColor: 'var(--exam-border)' }}
      >
        <div>
          <span className="inline-flex rounded-full bg-[#F3E8FF] px-2.5 py-0.5 text-[11px] font-bold text-[#7E22CE]">
            {pack.code} · 문법 3
          </span>
          <h2 className="kr-text mt-1.5 text-lg font-extrabold">
            {pack.contextTitleKr}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setShowFormulaCard((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors"
          style={{ borderColor: 'var(--exam-border)' }}
        >
          <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
          {showFormulaCard ? 'Ẩn thẻ công thức' : 'Hiện thẻ công thức gợi ý'}
        </button>
      </div>

      {/* Interactive Context Blanks [ ㉠ ], [ ㉡ ] */}
      {pack.contextBlanks.length > 0 && (
        <div
          className="space-y-4 rounded-2xl border p-5"
          style={{
            borderColor: 'var(--exam-border)',
            backgroundColor: 'var(--exam-surface)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider uppercase opacity-70">
              Bối cảnh hội thoại có chỗ trống (Kéo thả / Chạm đặt)
            </span>
          </div>

          {pack.contextBlanks.map((blank) => {
            const q = slotToQuestion[blank.slotId];
            const chosenKey = q ? answers[q.id] : undefined;
            const placedText = q?.options.find((o) => o.key === chosenKey)?.text;
            const isLocked = q ? lockedIds.includes(q.id) : false;
            const isCorrect =
              isLocked || (submitted && Boolean(q) && chosenKey === q?.correctKey);
            const isWrong = Boolean(q) && submitted && chosenKey !== q?.correctKey;

            return (
              <div
                key={blank.slotId}
                className="rounded-xl border p-4"
                style={{
                  borderColor: 'var(--exam-border)',
                  backgroundColor: 'var(--exam-bg)',
                }}
              >
                {blank.speaker && (
                  <span className="kr-text mb-1.5 inline-block rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-[#4F46E5]">
                    {blank.speaker}
                  </span>
                )}
                <p className="kr-text text-[15px] leading-8 font-medium">
                  <HighlightableText
                    sentenceId={`${blank.slotId}-before`}
                    text={blank.beforeKr}
                    spans={highlightsMap[`${pack.id}::${blank.slotId}-before`] ?? []}
                    hideHighlights={hideHighlights}
                    isSpotlight={false}
                    onChangeSpans={(u) =>
                      onUpdateHighlights(pack.id, `${blank.slotId}-before`, u)
                    }
                    onSaveSrs={handleSaveSrsWithToast}
                  />
                  <GrammarInlineSlot
                    slotId={blank.slotId}
                    label={blank.label}
                    placedText={placedText}
                    isSelected={selectedSlotId === blank.slotId}
                    isLockedCorrect={isCorrect}
                    isWrong={isWrong}
                    onClick={() => handleSlotClick(blank.slotId)}
                  />
                  {blank.afterKr && (
                    <HighlightableText
                      sentenceId={`${blank.slotId}-after`}
                      text={blank.afterKr}
                      spans={highlightsMap[`${pack.id}::${blank.slotId}-after`] ?? []}
                      hideHighlights={hideHighlights}
                      isSpotlight={false}
                      onChangeSpans={(u) =>
                        onUpdateHighlights(pack.id, `${blank.slotId}-after`, u)
                      }
                      onSaveSrs={handleSaveSrsWithToast}
                    />
                  )}
                </p>
                <p
                  className="mt-1.5 text-xs"
                  style={{ color: 'var(--exam-muted)' }}
                >
                  {blank.vn}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* Toggleable Grammar Formula Reference Table */}
      {showFormulaCard && (
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase opacity-70">
            <BookOpen className="h-3.5 w-3.5 text-[#4F46E5]" />
            Bảng tổng hợp Ngữ pháp ({pack.patterns.length} cấu trúc)
          </div>
          <div className="space-y-3">
            {pack.patterns.map((pat) => (
              <div
                key={pat.id}
                className="rounded-xl border p-4"
                style={{
                  borderColor: 'var(--exam-border)',
                  backgroundColor: 'var(--exam-surface)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="kr-text text-sm font-extrabold text-[#4F46E5]">
                    {pat.pattern}
                  </span>
                  <span className="kr-text rounded-full bg-[#F3E8FF] px-2 py-0.5 text-[10px] font-bold text-[#7E22CE]">
                    {pat.unitNumber}과
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium">{pat.meaning}</p>
                <p
                  className="mt-1.5 text-[11px]"
                  style={{ color: 'var(--exam-muted)' }}
                >
                  <strong>Công thức:</strong> {pat.conjugation}
                </p>
                <div className="mt-2 flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs" style={{ borderColor: 'var(--exam-border)', backgroundColor: 'var(--exam-bg)' }}>
                  <span className="kr-text">{pat.examples[0]?.kr}</span>
                  <button
                    type="button"
                    onClick={() => onSpeakText(pat.examples[0]?.kr || pat.pattern, 0.9, pat.id)}
                    className="shrink-0 rounded-md p-1 text-[#4F46E5] hover:bg-indigo-50"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const rightPaneContent = (
    <div className="space-y-5">
      {/* Submitted Summary + End-of-Unit Vocab Quiz CTA */}
      {submitted && (
        <div
          className="space-y-3 rounded-2xl border border-indigo-200 p-4"
          style={{ backgroundColor: 'var(--exam-surface)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-bold tracking-wider text-[#4F46E5] uppercase">
                Kết quả bài Ngữ pháp
              </div>
              <div className="mt-0.5 text-2xl font-extrabold">
                {correctCount} / {pack.questions.length} câu đúng (
                {Math.round((correctCount / Math.max(pack.questions.length, 1)) * 100)}
                %)
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {wrongCount > 0 && (
                <button
                  type="button"
                  onClick={handleRetryWrong}
                  className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-amber-600"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Làm lại {wrongCount} câu sai
                </button>
              )}
              <button
                id="btn-open-vocab-quiz-grammar"
                type="button"
                onClick={() => setVocabQuizOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#4F46E5] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#4338CA]"
              >
                <Target className="h-3.5 w-3.5" />
                Làm Quiz Từ vựng Chốt bài
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cross-Pane Grammar Chip Bank */}
      {sharedCrossOptions.length > 0 && (
        <div
          className="space-y-2.5 rounded-2xl border p-4"
          style={{
            borderColor: 'var(--exam-border)',
            backgroundColor: 'var(--exam-surface)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider uppercase opacity-75">
              Thẻ cấu trúc kéo thả vào [ ㉠ ] · [ ㉡ ]
            </span>
            {selectedSlotId && (
              <span className="rounded-full bg-[#4F46E5] px-2.5 py-0.5 text-[10px] font-bold text-white">
                Đang chọn chỗ trống
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {sharedCrossOptions.map((opt) => (
              <DraggableGrammarChip
                key={opt.key}
                id={`gram-drag-${opt.key}`}
                optionKey={opt.key}
                text={opt.text}
                isUsed={usedCrossKeys.has(opt.key)}
                isTarget={Boolean(selectedSlotId)}
                disabled={submitted}
                onClick={() => handleChipClick(opt.key)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Questions with Universal Highlighting on Prompts & Options */}
      <div className="space-y-4">
        {pack.questions.map((q) => {
          const chosen = answers[q.id];
          const isLocked = lockedIds.includes(q.id);
          const isCorrect = chosen === q.correctKey;

          return (
            <div
              key={q.id}
              className={`rounded-2xl border p-4 transition-colors ${
                isLocked || (submitted && isCorrect)
                  ? 'border-emerald-400 bg-emerald-500/5'
                  : submitted && !isCorrect
                    ? 'border-rose-400 bg-rose-500/5'
                    : ''
              }`}
              style={
                !isLocked && !submitted
                  ? {
                      borderColor: 'var(--exam-border)',
                      backgroundColor: 'var(--exam-surface)',
                    }
                  : undefined
              }
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 min-w-6 items-center justify-center rounded-lg bg-[#4F46E5] px-2 text-xs font-bold text-white">
                    {q.number}
                  </span>
                  <span className="rounded-full bg-[#F3E8FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#7E22CE]">
                    {CATEGORY_LABEL[q.category]}
                  </span>
                </div>

                {(isLocked || (submitted && isCorrect)) && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                    {isLocked ? <Lock className="h-3.5 w-3.5" /> : <CheckCircle2 className="h-4 w-4" />}
                    Đúng
                  </span>
                )}
                {submitted && !isCorrect && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-600">
                    <XCircle className="h-4 w-4" />
                    Sai
                  </span>
                )}
              </div>

              {q.dialogueA && (
                <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-indigo-200/70 bg-indigo-50/50 p-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#4F46E5] text-xs font-bold text-white">
                    A
                  </span>
                  <div className="text-sm font-semibold">
                    <HighlightableText
                      sentenceId={`${q.id}-dialA`}
                      text={q.dialogueA}
                      spans={highlightsMap[`${pack.id}::${q.id}-dialA`] ?? []}
                      hideHighlights={hideHighlights}
                      isSpotlight={false}
                      onChangeSpans={(u) =>
                        onUpdateHighlights(pack.id, `${q.id}-dialA`, u)
                      }
                      onSaveSrs={handleSaveSrsWithToast}
                    />
                    <div className="mt-1 flex items-center gap-1 text-[11px] font-medium text-[#4F46E5]">
                      <MessageSquare className="h-3 w-3" />
                      B: (Hoàn thành hội thoại)
                    </div>
                  </div>
                </div>
              )}

              <p className="kr-text mt-2.5 text-sm leading-relaxed font-semibold">
                <HighlightableText
                  sentenceId={`${q.id}-prompt`}
                  text={q.promptKr}
                  spans={highlightsMap[`${pack.id}::${q.id}-prompt`] ?? []}
                  hideHighlights={hideHighlights}
                  isSpotlight={false}
                  onChangeSpans={(u) =>
                    onUpdateHighlights(pack.id, `${q.id}-prompt`, u)
                  }
                  onSaveSrs={handleSaveSrsWithToast}
                />
              </p>

              {q.category !== 'cross_pane_match' ? (
                <div className="mt-3 space-y-2">
                  {q.options.map((opt) => {
                    const selected = chosen === opt.key;
                    const isRightOpt = submitted && opt.key === q.correctKey;
                    const isWrongChosen =
                      submitted && selected && opt.key !== q.correctKey;
                    const optScopeId = `${q.id}-opt-${opt.key}`;

                    return (
                      <div
                        key={opt.key}
                        role="button"
                        tabIndex={0}
                        onClick={() => {
                          // Prevent accidental option selection when dragging to highlight text!
                          if (window.getSelection()?.toString().trim()) return;
                          if (submitted || isLocked) return;
                          const next = { ...answers, [q.id]: opt.key };
                          setAnswers(next);
                          persist(next);
                        }}
                        className={`flex w-full cursor-pointer items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-all ${
                          isRightOpt
                            ? 'border-emerald-500 bg-emerald-500/15 font-semibold'
                            : isWrongChosen
                              ? 'border-rose-500 bg-rose-500/15'
                              : selected
                                ? 'border-[#4F46E5] bg-indigo-500/10 font-semibold'
                                : 'hover:border-indigo-400/60'
                        }`}
                        style={
                          !isRightOpt && !isWrongChosen && !selected
                            ? {
                                borderColor: 'var(--exam-border)',
                                backgroundColor: 'var(--exam-bg)',
                              }
                            : undefined
                        }
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                            selected
                              ? 'bg-[#4F46E5] text-white'
                              : 'border opacity-70'
                          }`}
                        >
                          {opt.key}
                        </span>
                        <span className="kr-text leading-snug">
                          <HighlightableText
                            sentenceId={optScopeId}
                            text={opt.text}
                            spans={highlightsMap[`${pack.id}::${optScopeId}`] ?? []}
                            hideHighlights={hideHighlights}
                            isSpotlight={false}
                            onChangeSpans={(u) =>
                              onUpdateHighlights(pack.id, optScopeId, u)
                            }
                            onSaveSrs={handleSaveSrsWithToast}
                          />
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-2.5 text-xs" style={{ color: 'var(--exam-muted)' }}>
                  Đang đặt vào chỗ trống:{' '}
                  <strong className="kr-text text-[#4F46E5]">
                    {chosen
                      ? q.options.find((o) => o.key === chosen)?.text
                      : 'Chưa đặt'}
                  </strong>
                </div>
              )}

              {submitted && (
                <DetailedExplanationBox
                  correctKey={q.correctKey}
                  explanation={buildFourLayerExplanation({
                    question: q,
                    unitNumber: q.unitNumber,
                  })}
                  onSaveSrs={handleSaveSrsWithToast}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* End-of-Unit Vocab Quiz footer card */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200/80 p-4"
        style={{ backgroundColor: 'var(--exam-surface)' }}
      >
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-5 w-5 text-[#4F46E5]" />
          <div>
            <div className="text-xs font-bold">Quiz Từ vựng Chốt bài</div>
            <div className="text-[11px]" style={{ color: 'var(--exam-muted)' }}>
              Rèn phản xạ, nghe phát âm & điền ngữ cảnh 8 từ vựng trọng tâm của bài
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setVocabQuizOpen(true)}
          className="rounded-full bg-[#4F46E5] px-4 py-2 text-xs font-bold text-white hover:bg-[#4338CA]"
        >
          Làm Quiz Từ vựng →
        </button>
      </div>
    </div>
  );

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div
        className={`${themeClass} flex min-h-screen flex-col transition-colors duration-200`}
        style={{
          backgroundColor: 'var(--exam-bg)',
          color: 'var(--exam-text)',
        }}
      >
        {/* Sticky Exam Header */}
        <header
          className="sticky top-0 z-30 border-b px-4 py-3 backdrop-blur-md sm:px-6"
          style={{
            backgroundColor: 'var(--exam-bg)',
            borderColor: 'var(--exam-border)',
          }}
        >
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                id="btn-exit-grammar-exam"
                type="button"
                onClick={onExit}
                className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold"
                style={{ borderColor: 'var(--exam-border)' }}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Kho đề
              </button>
              <div>
                <div className="kr-text text-sm font-bold sm:text-base">
                  {pack.titleKr}
                </div>
                <div className="text-[11px]" style={{ color: 'var(--exam-muted)' }}>
                  {pack.code} · 문법 3 · Kéo thanh giữa để chỉnh tỷ lệ cột
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setHideHighlights((h) => !h)}
                className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold"
                style={{ borderColor: 'var(--exam-border)' }}
              >
                {hideHighlights ? (
                  <EyeOff className="h-3.5 w-3.5 text-amber-500" />
                ) : (
                  <Eye className="h-3.5 w-3.5 text-[#4F46E5]" />
                )}
                <span className="hidden sm:inline">
                  {hideHighlights ? 'Đang ẩn Highlight' : 'Hiện Highlight'}
                </span>
              </button>

              <div
                className="inline-flex items-center rounded-xl border p-0.5 text-[11px] font-semibold"
                style={{ borderColor: 'var(--exam-border)' }}
              >
                {(
                  [
                    { id: 'paper', label: 'Paper' },
                    { id: 'sepia', label: 'Sepia' },
                    { id: 'slate', label: 'Slate' },
                  ] as { id: ExamTheme; label: string }[]
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onChangeTheme(t.id)}
                    className={`rounded-lg px-2.5 py-1 transition-colors ${
                      examTheme === t.id
                        ? 'bg-[#4F46E5] text-white'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div
                className="inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 font-mono text-xs"
                style={{ borderColor: 'var(--exam-border)' }}
              >
                <Clock className="h-3.5 w-3.5 opacity-60" />
                {String(Math.floor(displaySec / 60)).padStart(2, '0')}:
                {String(displaySec % 60).padStart(2, '0')}
              </div>

              {!submitted ? (
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  id="btn-submit-grammar-room"
                  type="button"
                  onClick={handleSubmit}
                  className="rounded-xl bg-[#4F46E5] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#4338CA]"
                >
                  Nộp bài
                </motion.button>
              ) : (
                <button
                  type="button"
                  onClick={() => setVocabQuizOpen(true)}
                  className="rounded-xl bg-[#4F46E5] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#4338CA]"
                >
                  🎯 Quiz Từ vựng
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Resizable Split-Pane Workspace */}
        <ResizableSplitPane
          storageKey="kpeak_split_grammar_v1"
          left={leftPaneContent}
          right={rightPaneContent}
          defaultLeftPercent={48}
        />

        <DragOverlay>
          {activeDrag ? (
            <div className="flex items-center gap-2 rounded-xl border border-[#4F46E5] bg-white px-4 py-2 text-sm font-bold text-slate-900 shadow-xl">
              <span className="font-mono text-[#4F46E5]">{activeDrag.key}</span>
              <span className="kr-text">{activeDrag.text}</span>
            </div>
          ) : null}
        </DragOverlay>

        <VocabEndQuiz
          open={vocabQuizOpen}
          unitNumber={pack.unitNumber}
          unitTitle={pack.titleKr}
          onClose={() => setVocabQuizOpen(false)}
          onAutoAddWrongToSrs={(item: UnitVocabItem) =>
            onSaveSrs(item.kr, item.exampleKr, item.vn)
          }
          onSpeakText={onSpeakText}
        />

        {toast && (
          <div className="fixed right-5 bottom-5 z-50 rounded-xl bg-slate-900 px-4 py-3 text-xs font-semibold text-white shadow-xl">
            {toast}
          </div>
        )}
      </div>
    </DndContext>
  );
};
