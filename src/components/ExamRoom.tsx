import React, { useEffect, useMemo, useRef, useState } from 'react';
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
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  FileText,
  GripVertical,
  Languages,
  Lock,
  Mic,
  NotebookPen,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import { launchConfetti } from '../engines/confetti';
import { buildFourLayerExplanation } from '../engines/explanationEnricher';
import type {
  ExamTheme,
  HighlightSpan,
  TranscriptLine,
  UnitPack,
  UnitProgress,
  UnitQuestionOption,
  UnitVocabItem,
} from '../types';
import { DetailedExplanationBox } from './DetailedExplanationBox';
import { HighlightableText } from './HighlightableText';
import {
  ListeningPlayer,
  type ListeningPlayerHandle,
} from './ListeningPlayer';
import { ResizableSplitPane } from './ResizableSplitPane';
import { VocabEndQuiz } from './VocabEndQuiz';

interface ExamRoomProps {
  unit: UnitPack;
  progress?: UnitProgress;
  examTheme: ExamTheme;
  onChangeTheme: (theme: ExamTheme) => void;
  highlightsMap: Record<string, HighlightSpan[]>;
  onUpdateSentenceHighlights: (
    unitId: string,
    sentenceId: string,
    updater: (prev: HighlightSpan[]) => HighlightSpan[],
  ) => void;
  onSaveProgress: (
    unitId: string,
    updater: (prev: UnitProgress) => UnitProgress,
  ) => void;
  onRecordHistory: (item: {
    unitId: string;
    unitTitle: string;
    skill: 'reading' | 'listening';
    correct: number;
    total: number;
    scorePercent: number;
    durationSec: number;
  }) => void;
  onSaveSrs: (phrase: string, contextSentence: string, note?: string) => boolean;
  onAttachAudio: (unitId: string, file: File) => Promise<void>;
  onSpeakText: (text: string, rate?: number, id?: string, onEnd?: () => void) => void;
  onSpeakSequence: (
    lines: TranscriptLine[],
    rate?: number,
    startIndex?: number,
    onLineStart?: (line: TranscriptLine) => void,
    onComplete?: () => void,
  ) => void;
  onStopSpeech: () => void;
  speakingId: string | null;
  onExit: () => void;
}

const DraggableOptionChip: React.FC<{
  id: string;
  unitId: string;
  option: UnitQuestionOption;
  spans: HighlightSpan[];
  hideHighlights: boolean;
  onChangeSpans: (updater: (prev: HighlightSpan[]) => HighlightSpan[]) => void;
  onSaveSrs: (phrase: string, context: string, note?: string) => void;
  isUsed: boolean;
  isClickableTarget: boolean;
  disabled: boolean;
  onClick: () => void;
}> = ({
  id,
  option,
  spans,
  hideHighlights,
  onChangeSpans,
  onSaveSrs,
  isUsed,
  isClickableTarget,
  disabled,
  onClick,
}) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id,
    disabled,
    data: { optionKey: option.key, optionText: option.text },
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
      className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm transition-all ${
        disabled ? 'cursor-default opacity-60' : 'cursor-grab active:cursor-grabbing'
      } ${isDragging ? 'opacity-30' : ''} ${
        isClickableTarget
          ? 'border-[#4F46E5] ring-2 ring-indigo-500/20'
          : isUsed
            ? 'opacity-45'
            : 'hover:border-indigo-400/60'
      }`}
      style={{
        backgroundColor: 'var(--exam-bg)',
        borderColor: isClickableTarget ? undefined : 'var(--exam-border)',
      }}
    >
      <GripVertical className="mt-0.5 h-4 w-4 shrink-0 opacity-40" />
      <span className="font-mono text-xs font-bold text-[#4F46E5]">
        {option.key}
      </span>
      <span className="kr-text text-sm leading-snug">
        <HighlightableText
          sentenceId={id}
          text={option.text}
          spans={spans}
          hideHighlights={hideHighlights}
          isSpotlight={false}
          onChangeSpans={onChangeSpans}
          onSaveSrs={onSaveSrs}
        />
      </span>
    </motion.div>
  );
};

const CrossPaneSlotBox: React.FC<{
  slotId: string;
  label: string;
  promptLabel?: string;
  placedOption?: UnitQuestionOption;
  isSelected: boolean;
  isLockedCorrect: boolean;
  isSubmittedWrong: boolean;
  onClickSlot: () => void;
}> = ({
  slotId,
  label,
  promptLabel,
  placedOption,
  isSelected,
  isLockedCorrect,
  isSubmittedWrong,
  onClickSlot,
}) => {
  const { isOver, setNodeRef } = useDroppable({
    id: slotId,
    disabled: isLockedCorrect,
  });

  return (
    <motion.button
      layout
      ref={setNodeRef}
      type="button"
      id={`reading-slot-${slotId}`}
      onClick={onClickSlot}
      className={`mb-3 flex w-full flex-col gap-1.5 rounded-xl border-2 px-4 py-3 text-left transition-all ${
        isLockedCorrect
          ? 'border-emerald-500 bg-emerald-500/10'
          : isSubmittedWrong
            ? 'border-rose-500 bg-rose-500/10'
            : isOver || isSelected
              ? 'border-[#4F46E5] bg-indigo-500/10 shadow-[0_0_0_3px_rgba(79,70,229,0.16)]'
              : placedOption
                ? 'border-indigo-400 bg-indigo-500/8'
                : 'border-dashed opacity-85 hover:opacity-100'
      }`}
      style={
        !isLockedCorrect &&
        !isSubmittedWrong &&
        !isOver &&
        !isSelected &&
        !placedOption
          ? {
              borderColor: 'var(--exam-border)',
              backgroundColor: 'var(--exam-surface)',
            }
          : undefined
      }
    >
      {promptLabel && (
        <div className="kr-text text-[11px] font-semibold opacity-70">
          {promptLabel}
        </div>
      )}
      <div className="flex w-full items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className={`flex h-7 min-w-7 items-center justify-center rounded-lg px-2 text-xs font-bold ${
              isLockedCorrect
                ? 'bg-emerald-500 text-white'
                : isSelected
                  ? 'bg-[#4F46E5] text-white'
                  : 'bg-slate-800 text-white'
            }`}
          >
            {label}
          </span>
          {placedOption ? (
            <motion.span
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="kr-text text-sm font-semibold"
            >
              <span className="mr-1.5 font-mono text-[#4F46E5]">
                ({placedOption.key})
              </span>
              {placedOption.text}
            </motion.span>
          ) : (
            <span className="text-xs opacity-65">
              {isSelected
                ? 'Đang chờ nhận thẻ — bấm vào 1 phương án bên cột phải để đặt vào đây'
                : 'Kéo thẻ đáp án từ cột phải thả vào đây, hoặc bấm để chọn'}
            </span>
          )}
        </div>

        {isLockedCorrect ? (
          <Lock className="h-4 w-4 shrink-0 text-emerald-500" />
        ) : placedOption ? (
          <span className="shrink-0 text-[11px] font-medium opacity-60">
            Bấm để gỡ
          </span>
        ) : (
          <Sparkles
            className={`h-4 w-4 shrink-0 ${
              isSelected ? 'text-[#4F46E5]' : 'opacity-30'
            }`}
          />
        )}
      </div>
    </motion.button>
  );
};

export const ExamRoom: React.FC<ExamRoomProps> = ({
  unit,
  progress,
  examTheme,
  onChangeTheme,
  highlightsMap,
  onUpdateSentenceHighlights,
  onSaveProgress,
  onRecordHistory,
  onSaveSrs,
  onAttachAudio,
  onSpeakText,
  onSpeakSequence,
  onStopSpeech,
  speakingId,
  onExit,
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>(
    progress?.answers ?? {},
  );
  const [lockedCorrectIds, setLockedCorrectIds] = useState<string[]>(
    progress?.lockedCorrectIds ?? [],
  );
  const [submitted, setSubmitted] = useState<boolean>(
    progress?.submitted ?? false,
  );
  const [scratchpad, setScratchpad] = useState<string>(
    progress?.scratchpadNote ?? '',
  );
  const [hideHighlights, setHideHighlights] = useState(false);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [activeDragData, setActiveDragData] = useState<{
    key: string;
    text: string;
  } | null>(null);
  const [spotlightSentenceId, setSpotlightSentenceId] = useState<string | null>(
    null,
  );
  const [activeTranscriptId, setActiveTranscriptId] = useState<string | null>(
    null,
  );
  const [listeningLeftTab, setListeningLeftTab] = useState<'notes' | 'transcript'>(
    progress?.submitted ? 'transcript' : 'notes',
  );
  const [showVnTranslation, setShowVnTranslation] = useState(true);
  const [shadowingCloze, setShadowingCloze] = useState(false);
  const [revealedClozeIds, setRevealedClozeIds] = useState<string[]>([]);
  const [vocabQuizOpen, setVocabQuizOpen] = useState(false);

  const totalCountdownSec = unit.isMockExam ? unit.estimatedMinutes * 60 : 0;
  const [elapsedSec, setElapsedSec] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const sentenceRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const transcriptRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const playerHandleRef = useRef<ListeningPlayerHandle | null>(null);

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

  const persistProgress = (
    nextAnswers: Record<string, string>,
    nextSubmitted = submitted,
    nextLocked = lockedCorrectIds,
    nextNote = scratchpad,
  ) => {
    onSaveProgress(unit.id, (prev) => ({
      ...prev,
      status: nextSubmitted ? 'completed' : 'in_progress',
      answers: nextAnswers,
      lockedCorrectIds: nextLocked,
      submitted: nextSubmitted,
      scratchpadNote: nextNote,
    }));
  };

  const slotToQuestion = useMemo(() => {
    const map: Record<string, (typeof unit.questions)[number]> = {};
    unit.questions.forEach((q) => {
      if (q.type === 'cross_pane_match' && q.slotId) {
        map[q.slotId] = q;
      }
    });
    return map;
  }, [unit.questions]);

  const crossPaneQuestions = useMemo(
    () => unit.questions.filter((q) => q.type === 'cross_pane_match'),
    [unit.questions],
  );
  const sharedCrossPaneOptions = crossPaneQuestions[0]?.options ?? [];

  const sentenceLookup = useMemo(() => {
    const map: Record<string, string> = {};
    unit.paragraphs?.forEach((p) => {
      p.sentences.forEach((s) => {
        map[s.id] = s.text;
      });
    });
    return map;
  }, [unit.paragraphs]);

  const transcriptLookup = useMemo(() => {
    const map: Record<string, TranscriptLine> = {};
    unit.transcript?.forEach((t) => {
      map[t.id] = t;
    });
    return map;
  }, [unit.transcript]);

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
        ? `Đã lưu "${phrase}" + câu ngữ cảnh vào Sổ SRS`
        : `"${phrase}" đã có sẵn trong Sổ SRS`,
    );
  };

  const assignOptionToSlot = (slotId: string, optionKey: string) => {
    const q = slotToQuestion[slotId];
    if (!q || submitted || lockedCorrectIds.includes(q.id)) return;
    const nextAnswers = { ...answers, [q.id]: optionKey };
    setAnswers(nextAnswers);
    setSelectedSlotId(null);
    persistProgress(nextAnswers);
  };

  const handleSlotClick = (slotId: string) => {
    const q = slotToQuestion[slotId];
    if (!q || submitted || lockedCorrectIds.includes(q.id)) return;
    if (answers[q.id]) {
      const next = { ...answers };
      delete next[q.id];
      setAnswers(next);
      persistProgress(next);
      return;
    }
    setSelectedSlotId((prev) => (prev === slotId ? null : slotId));
  };

  const handleOptionChipClick = (optionKey: string) => {
    if (submitted) return;
    if (selectedSlotId) {
      assignOptionToSlot(selectedSlotId, optionKey);
      return;
    }
    const firstEmpty = crossPaneQuestions.find(
      (q) => q.slotId && !answers[q.id] && !lockedCorrectIds.includes(q.id),
    );
    if (firstEmpty?.slotId) {
      assignOptionToSlot(firstEmpty.slotId, optionKey);
    }
  };

  const handleDragStart = (event: DragStartEvent) => {
    const data = event.active.data.current as
      | { optionKey: string; optionText: string }
      | undefined;
    if (data) setActiveDragData({ key: data.optionKey, text: data.optionText });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveDragData(null);
    const { active, over } = event;
    if (!over) return;
    const slotId = String(over.id);
    const data = active.data.current as { optionKey: string } | undefined;
    if (data?.optionKey && slotToQuestion[slotId]) {
      assignOptionToSlot(slotId, data.optionKey);
    }
  };

  const handleSelectOption = (questionId: string, optionKey: string) => {
    // Crucial: if user dragged to highlight text inside an option, do NOT select it!
    if (window.getSelection()?.toString().trim()) return;
    if (submitted || lockedCorrectIds.includes(questionId)) return;
    const next = { ...answers, [questionId]: optionKey };
    setAnswers(next);
    persistProgress(next);
  };

  const handleSubmit = () => {
    const total = unit.questions.length;
    const correctIds = unit.questions
      .filter((q) => answers[q.id] === q.correctKey)
      .map((q) => q.id);
    const scorePercent = Math.round((correctIds.length / Math.max(total, 1)) * 100);

    setSubmitted(true);
    setSelectedSlotId(null);
    if (unit.skill === 'listening') {
      setListeningLeftTab('transcript');
    }
    if (scorePercent >= 80) {
      launchConfetti();
    }

    onSaveProgress(unit.id, (prev) => ({
      ...prev,
      status: 'completed',
      answers,
      lockedCorrectIds: Array.from(
        new Set([...prev.lockedCorrectIds, ...correctIds]),
      ),
      submitted: true,
      lastScore: scorePercent,
      bestScore: Math.max(prev.bestScore ?? 0, scorePercent),
      scratchpadNote: scratchpad,
    }));

    onRecordHistory({
      unitId: unit.id,
      unitTitle: unit.isMockExam
        ? unit.titleKr
        : `${unit.unitNumber}과 · ${unit.titleKr}`,
      skill: unit.skill,
      correct: correctIds.length,
      total,
      scorePercent,
      durationSec: elapsedSec,
    });
  };

  const handleRetryWrong = () => {
    const correctIds = unit.questions
      .filter((q) => answers[q.id] === q.correctKey)
      .map((q) => q.id);
    const preserved: Record<string, string> = {};
    correctIds.forEach((id) => {
      preserved[id] = answers[id];
    });
    setLockedCorrectIds(correctIds);
    setAnswers(preserved);
    setSubmitted(false);
    setSelectedSlotId(null);
    persistProgress(preserved, false, correctIds);
  };

  const handleResetAll = () => {
    setAnswers({});
    setLockedCorrectIds([]);
    setSubmitted(false);
    setSelectedSlotId(null);
    setElapsedSec(0);
    persistProgress({}, false, []);
  };

  const jumpToReadingEvidence = (sentenceId?: string) => {
    if (!sentenceId) return;
    const el = sentenceRefs.current[sentenceId];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setSpotlightSentenceId(null);
      window.requestAnimationFrame(() => setSpotlightSentenceId(sentenceId));
      window.setTimeout(() => {
        setSpotlightSentenceId((curr) => (curr === sentenceId ? null : curr));
      }, 2100);
    }
  };

  const jumpToListeningEvidence = (evidence?: {
    startSec: number;
    endSec: number;
    transcriptId: string;
  }) => {
    if (!evidence) return;
    setListeningLeftTab('transcript');
    setActiveTranscriptId(evidence.transcriptId);
    playerHandleRef.current?.playEvidenceSegment(
      evidence.startSec,
      evidence.endSec,
      evidence.transcriptId,
    );
    window.setTimeout(() => {
      transcriptRefs.current[evidence.transcriptId]?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 80);
  };

  const correctCount = unit.questions.filter(
    (q) => answers[q.id] === q.correctKey,
  ).length;
  const wrongCount = unit.questions.length - correctCount;
  const themeClass =
    examTheme === 'sepia'
      ? 'exam-theme-sepia'
      : examTheme === 'slate'
        ? 'exam-theme-slate'
        : 'exam-theme-paper';

  const usedCrossPaneKeys = new Set(
    crossPaneQuestions.map((q) => answers[q.id]).filter(Boolean),
  );

  const displaySec =
    totalCountdownSec > 0
      ? Math.max(0, totalCountdownSec - elapsedSec)
      : elapsedSec;

  const leftPaneNode =
    unit.skill === 'reading' && unit.paragraphs ? (
      <div className="space-y-6">
        <div
          className="border-b pb-4"
          style={{ borderColor: 'var(--exam-border)' }}
        >
          <h2 className="kr-text text-lg font-bold">{unit.titleKr}</h2>
          <p className="text-xs" style={{ color: 'var(--exam-muted)' }}>
            Bôi đen bất kỳ chữ nào ở cả bài đọc, đề câu hỏi hay phương án đáp án để Highlight 2 tầng 0px giật chữ · Kéo thanh giữa để chỉnh độ rộng.
          </p>
        </div>

        {unit.paragraphs.map((para) => {
          const slotQ = para.slotBefore
            ? slotToQuestion[para.slotBefore.slotId]
            : undefined;
          const placedKey = slotQ ? answers[slotQ.id] : undefined;
          const placedOption = slotQ?.options.find((o) => o.key === placedKey);
          const isLocked = slotQ ? lockedCorrectIds.includes(slotQ.id) : false;
          const isWrong =
            Boolean(slotQ) && submitted && placedKey !== slotQ?.correctKey;

          return (
            <div key={para.id} className="space-y-2">
              {para.slotBefore && (
                <CrossPaneSlotBox
                  slotId={para.slotBefore.slotId}
                  label={para.slotBefore.label}
                  placedOption={placedOption}
                  isSelected={selectedSlotId === para.slotBefore.slotId}
                  isLockedCorrect={
                    isLocked ||
                    (submitted &&
                      Boolean(slotQ) &&
                      placedKey === slotQ?.correctKey)
                  }
                  isSubmittedWrong={isWrong}
                  onClickSlot={() => handleSlotClick(para.slotBefore!.slotId)}
                />
              )}

              <p className="kr-text text-[16px] leading-[1.95] sm:text-[17px]">
                {para.sentences.map((sent) => {
                  const key = `${unit.id}::${sent.id}`;
                  return (
                    <HighlightableText
                      key={sent.id}
                      sentenceId={sent.id}
                      text={sent.text}
                      spans={highlightsMap[key] ?? []}
                      hideHighlights={hideHighlights}
                      isSpotlight={spotlightSentenceId === sent.id}
                      onChangeSpans={(updater) =>
                        onUpdateSentenceHighlights(unit.id, sent.id, updater)
                      }
                      onSaveSrs={handleSaveSrsWithToast}
                      sentenceRef={(el) => {
                        sentenceRefs.current[sent.id] = el;
                      }}
                    />
                  );
                })}
              </p>
            </div>
          );
        })}
      </div>
    ) : (
      <div className="space-y-5">
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
          style={{ borderColor: 'var(--exam-border)' }}
        >
          <div
            className="inline-flex rounded-xl border p-1 text-xs font-semibold"
            style={{ borderColor: 'var(--exam-border)' }}
          >
            <button
              id="listening-tab-notes"
              type="button"
              onClick={() => setListeningLeftTab('notes')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition-colors ${
                listeningLeftTab === 'notes'
                  ? 'bg-[#4F46E5] text-white'
                  : 'opacity-70 hover:opacity-100'
              }`}
            >
              <NotebookPen className="h-3.5 w-3.5" />
              Phiếu Ghi chú & Sơ đồ nghe
            </button>
            <button
              id="listening-tab-transcript"
              type="button"
              onClick={() => setListeningLeftTab('transcript')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition-colors ${
                listeningLeftTab === 'transcript'
                  ? 'bg-[#4F46E5] text-white'
                  : 'opacity-70 hover:opacity-100'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              Lời thoại song ngữ (Transcript)
            </button>
          </div>

          {listeningLeftTab === 'transcript' && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowVnTranslation((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
                  showVnTranslation
                    ? 'border-[#4F46E5] text-[#4F46E5]'
                    : 'opacity-70'
                }`}
                style={
                  !showVnTranslation
                    ? { borderColor: 'var(--exam-border)' }
                    : undefined
                }
              >
                <Languages className="h-3 w-3" />
                Dịch Việt
              </button>
              <button
                id="btn-toggle-shadowing-cloze"
                type="button"
                onClick={() => {
                  setShadowingCloze((v) => !v);
                  setRevealedClozeIds([]);
                }}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
                  shadowingCloze
                    ? 'border-amber-500 bg-amber-500/15 text-amber-600'
                    : 'opacity-70'
                }`}
                style={
                  !shadowingCloze
                    ? { borderColor: 'var(--exam-border)' }
                    : undefined
                }
              >
                <Mic className="h-3 w-3" />
                Shadowing / Che từ khóa
              </button>
            </div>
          )}
        </div>

        {listeningLeftTab === 'notes' ? (
          <div className="space-y-5">
            {unit.noteSlots && unit.noteSlots.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-bold tracking-wider uppercase opacity-70">
                  Sơ đồ điền thông tin nghe được (Kéo thả / Chạm đặt)
                </h3>
                {unit.noteSlots.map((slot) => {
                  const slotQ = slotToQuestion[slot.slotId];
                  const placedKey = slotQ ? answers[slotQ.id] : undefined;
                  const placedOption = slotQ?.options.find(
                    (o) => o.key === placedKey,
                  );
                  const isLocked = slotQ
                    ? lockedCorrectIds.includes(slotQ.id)
                    : false;
                  const isWrong =
                    Boolean(slotQ) &&
                    submitted &&
                    placedKey !== slotQ?.correctKey;

                  return (
                    <CrossPaneSlotBox
                      key={slot.slotId}
                      slotId={slot.slotId}
                      label={slot.label}
                      promptLabel={slot.promptLabel}
                      placedOption={placedOption}
                      isSelected={selectedSlotId === slot.slotId}
                      isLockedCorrect={
                        isLocked ||
                        (submitted &&
                          Boolean(slotQ) &&
                          placedKey === slotQ?.correctKey)
                      }
                      isSubmittedWrong={isWrong}
                      onClickSlot={() => handleSlotClick(slot.slotId)}
                    />
                  );
                })}
              </div>
            )}

            <div className="space-y-2">
              <label
                htmlFor="listening-scratchpad"
                className="block text-xs font-bold tracking-wider uppercase opacity-70"
              >
                Phiếu ghi chú nhanh trong lúc nghe (Tự động lưu)
              </label>
              <textarea
                id="listening-scratchpad"
                rows={7}
                value={scratchpad}
                onChange={(e) => {
                  setScratchpad(e.target.value);
                  persistProgress(
                    answers,
                    submitted,
                    lockedCorrectIds,
                    e.target.value,
                  );
                }}
                placeholder="Ghi nhanh từ khóa, thời gian, địa điểm hoặc số liệu bạn nghe được..."
                className="kr-text w-full rounded-2xl border p-4 text-sm leading-relaxed focus:border-[#4F46E5] focus:outline-none"
                style={{
                  backgroundColor: 'var(--exam-surface)',
                  borderColor: 'var(--exam-border)',
                }}
              />
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-xs" style={{ color: 'var(--exam-muted)' }}>
              Mẹo: Bôi đen trực tiếp trên từng câu thoại để Highlight 2 tầng hoặc bấm <strong>+ Lưu SRS</strong>.
            </p>
            {(unit.transcript ?? []).map((line) => {
              const isActive = activeTranscriptId === line.id;
              const key = `${unit.id}::${line.id}`;
              const isClozeHidden =
                shadowingCloze &&
                Boolean(line.clozeKeyword) &&
                !revealedClozeIds.includes(line.id);

              return (
                <div
                  key={line.id}
                  ref={(el) => {
                    transcriptRefs.current[line.id] = el;
                  }}
                  className={`rounded-2xl border p-4 transition-all ${
                    isActive
                      ? 'border-[#4F46E5] bg-indigo-500/10 shadow-[0_0_0_2px_rgba(79,70,229,0.2)]'
                      : ''
                  }`}
                  style={
                    !isActive
                      ? {
                          borderColor: 'var(--exam-border)',
                          backgroundColor: 'var(--exam-surface)',
                        }
                      : undefined
                  }
                >
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="kr-text rounded-md bg-indigo-500/15 px-2 py-0.5 text-xs font-bold text-[#4F46E5]">
                      {line.speaker}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        jumpToListeningEvidence({
                          startSec: line.startSec,
                          endSec: line.endSec,
                          transcriptId: line.id,
                        })
                      }
                      className="inline-flex items-center gap-1 font-mono text-[11px] opacity-70 hover:text-[#4F46E5] hover:opacity-100"
                    >
                      <Play className="h-3 w-3 fill-current" />
                      00:{String(line.startSec).padStart(2, '0')}–00:
                      {String(line.endSec).padStart(2, '0')}
                    </button>
                  </div>

                  {isClozeHidden && line.clozeKeyword ? (
                    <p className="kr-text text-sm leading-7 font-medium">
                      {line.kr.split(line.clozeKeyword).map((part, pIdx, arr) => (
                        <React.Fragment key={pIdx}>
                          {part}
                          {pIdx < arr.length - 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                setRevealedClozeIds((prev) => [...prev, line.id])
                              }
                              className="mx-1 inline-block rounded bg-amber-500/25 px-2 py-0.5 text-xs font-bold text-amber-700 hover:bg-amber-500/35"
                            >
                              [ ____ · bấm xem ]
                            </button>
                          )}
                        </React.Fragment>
                      ))}
                    </p>
                  ) : (
                    <p className="kr-text text-sm leading-7 font-medium">
                      <HighlightableText
                        sentenceId={line.id}
                        text={line.kr}
                        spans={highlightsMap[key] ?? []}
                        hideHighlights={hideHighlights}
                        isSpotlight={isActive}
                        onChangeSpans={(updater) =>
                          onUpdateSentenceHighlights(unit.id, line.id, updater)
                        }
                        onSaveSrs={handleSaveSrsWithToast}
                      />
                    </p>
                  )}

                  {showVnTranslation && (
                    <p
                      className="mt-1.5 text-xs leading-relaxed"
                      style={{ color: 'var(--exam-muted)' }}
                    >
                      {line.vn}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );

  const rightPaneNode = (
    <div className="space-y-5">
      {submitted && (
        <div
          className="space-y-3 rounded-2xl border border-indigo-200 p-4"
          style={{ backgroundColor: 'var(--exam-surface)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-bold tracking-wider text-[#4F46E5] uppercase">
                Kết quả bài làm
              </div>
              <div className="mt-0.5 text-2xl font-extrabold">
                {correctCount} / {unit.questions.length} câu đúng (
                {Math.round(
                  (correctCount / Math.max(unit.questions.length, 1)) * 100,
                )}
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
                id="btn-open-vocab-quiz"
                type="button"
                onClick={() => setVocabQuizOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#4F46E5] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#4338CA]"
              >
                <Target className="h-3.5 w-3.5" />
                🎯 Làm Quiz Từ vựng Chốt bài
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cross-Pane Option Bank with Universal Highlighting */}
      {sharedCrossPaneOptions.length > 0 && (
        <div
          className="space-y-2.5 rounded-2xl border p-4"
          style={{
            borderColor: 'var(--exam-border)',
            backgroundColor: 'var(--exam-surface)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider uppercase opacity-75">
              {unit.skill === 'reading'
                ? 'Kho thẻ tiêu đề (Kéo thả / Chạm đặt)'
                : 'Kho thẻ thông tin nghe (Kéo sang cột trái)'}
            </span>
            {selectedSlotId && (
              <span className="rounded-full bg-[#4F46E5] px-2.5 py-0.5 text-[10px] font-bold text-white">
                Đang chọn ô [{slotToQuestion[selectedSlotId]?.number}]
              </span>
            )}
          </div>
          <div className="space-y-2">
            {sharedCrossPaneOptions.map((opt) => {
              const chipScopeId = `chip-${opt.key}`;
              return (
                <DraggableOptionChip
                  key={opt.key}
                  id={`drag-opt-${opt.key}`}
                  unitId={unit.id}
                  option={opt}
                  spans={highlightsMap[`${unit.id}::${chipScopeId}`] ?? []}
                  hideHighlights={hideHighlights}
                  onChangeSpans={(u) =>
                    onUpdateSentenceHighlights(unit.id, chipScopeId, u)
                  }
                  onSaveSrs={handleSaveSrsWithToast}
                  isUsed={usedCrossPaneKeys.has(opt.key)}
                  isClickableTarget={Boolean(selectedSlotId)}
                  disabled={submitted}
                  onClick={() => handleOptionChipClick(opt.key)}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Questions with Universal Highlighting on Prompts + Options + 4-Layer Explanations */}
      <div className="space-y-4">
        {unit.questions.map((q) => {
          const chosen = answers[q.id];
          const isLocked = lockedCorrectIds.includes(q.id);
          const isCorrect = chosen === q.correctKey;
          const promptScopeId = `${q.id}-prompt`;
          const promptVnScopeId = `${q.id}-promptVn`;

          const evidenceKr = q.evidenceSentenceId
            ? sentenceLookup[q.evidenceSentenceId]
            : q.evidenceAudio
              ? transcriptLookup[q.evidenceAudio.transcriptId]?.kr
              : undefined;
          const evidenceVn = q.evidenceAudio
            ? transcriptLookup[q.evidenceAudio.transcriptId]?.vn
            : undefined;

          return (
            <div
              key={q.id}
              className={`rounded-2xl border p-4 transition-colors ${
                isLocked
                  ? 'border-emerald-500/60 bg-emerald-500/5'
                  : submitted
                    ? isCorrect
                      ? 'border-emerald-500/60 bg-emerald-500/5'
                      : 'border-rose-500/60 bg-rose-500/5'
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
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 min-w-6 items-center justify-center rounded-md bg-[#4F46E5] px-1.5 text-xs font-bold text-white">
                    {q.number}
                  </span>
                  <span className="text-[11px] font-semibold uppercase opacity-60">
                    {q.type === 'cross_pane_match'
                      ? 'Kéo thả xuyên cột'
                      : q.type === 'ox'
                        ? 'Đúng / Sai (O·X)'
                        : 'Trắc nghiệm'}
                  </span>
                </div>

                {(isLocked || (submitted && isCorrect)) && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                    <CheckCircle2 className="h-4 w-4" />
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

              <p className="kr-text mt-2.5 text-sm leading-relaxed font-semibold">
                <HighlightableText
                  sentenceId={promptScopeId}
                  text={q.promptKr}
                  spans={highlightsMap[`${unit.id}::${promptScopeId}`] ?? []}
                  hideHighlights={hideHighlights}
                  isSpotlight={false}
                  onChangeSpans={(u) =>
                    onUpdateSentenceHighlights(unit.id, promptScopeId, u)
                  }
                  onSaveSrs={handleSaveSrsWithToast}
                />
              </p>

              {q.promptVn && (
                <p className="mt-1 text-xs" style={{ color: 'var(--exam-muted)' }}>
                  <HighlightableText
                    sentenceId={promptVnScopeId}
                    text={q.promptVn}
                    spans={highlightsMap[`${unit.id}::${promptVnScopeId}`] ?? []}
                    hideHighlights={hideHighlights}
                    isSpotlight={false}
                    onChangeSpans={(u) =>
                      onUpdateSentenceHighlights(unit.id, promptVnScopeId, u)
                    }
                    onSaveSrs={handleSaveSrsWithToast}
                  />
                </p>
              )}

              {q.type !== 'cross_pane_match' ? (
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
                        onClick={() => handleSelectOption(q.id, opt.key)}
                        className={`flex w-full cursor-pointer items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-all ${
                          isRightOpt
                            ? 'border-emerald-500 bg-emerald-500/15 font-semibold'
                            : isWrongChosen
                              ? 'border-rose-500 bg-rose-500/15'
                              : selected
                                ? 'border-[#4F46E5] bg-indigo-500/10 font-semibold'
                                : 'hover:border-indigo-400/50'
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
                            spans={highlightsMap[`${unit.id}::${optScopeId}`] ?? []}
                            hideHighlights={hideHighlights}
                            isSpotlight={false}
                            onChangeSpans={(u) =>
                              onUpdateSentenceHighlights(unit.id, optScopeId, u)
                            }
                            onSaveSrs={handleSaveSrsWithToast}
                          />
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div
                  className="mt-3 text-xs"
                  style={{ color: 'var(--exam-muted)' }}
                >
                  Đang đặt vào ô [{q.number}]:{' '}
                  <strong className="kr-text text-[#4F46E5]">
                    {chosen ? `(${chosen})` : 'Chưa đặt'}
                  </strong>
                </div>
              )}

              {submitted && (
                <DetailedExplanationBox
                  correctKey={q.correctKey}
                  explanation={buildFourLayerExplanation({
                    question: q,
                    unitNumber: unit.unitNumber,
                    evidenceKr,
                    evidenceVn,
                  })}
                  onSaveSrs={handleSaveSrsWithToast}
                  onJumpReadingEvidence={
                    unit.skill === 'reading' && q.evidenceSentenceId
                      ? () => jumpToReadingEvidence(q.evidenceSentenceId)
                      : undefined
                  }
                  onJumpListeningEvidence={
                    unit.skill === 'listening' && q.evidenceAudio
                      ? () => jumpToListeningEvidence(q.evidenceAudio)
                      : undefined
                  }
                  listeningRangeLabel={
                    q.evidenceAudio
                      ? `(00:${String(q.evidenceAudio.startSec).padStart(2, '0')}–00:${String(q.evidenceAudio.endSec).padStart(2, '0')})`
                      : undefined
                  }
                />
              )}
            </div>
          );
        })}
      </div>

      {/* End-of-Unit Vocab Mastery Quiz CTA */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200/80 p-4"
        style={{ backgroundColor: 'var(--exam-surface)' }}
      >
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-5 w-5 text-[#4F46E5]" />
          <div>
            <div className="text-xs font-bold">Quiz Từ vựng Chốt bài</div>
            <div className="text-[11px]" style={{ color: 'var(--exam-muted)' }}>
              Rèn 3 chế độ (Phản xạ · Nghe chọn từ · Điền ngữ cảnh) — từ sai tự lưu SRS
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setVocabQuizOpen(true)}
          className="rounded-full bg-[#4F46E5] px-4 py-2 text-xs font-bold text-white hover:bg-[#4338CA]"
        >
          🎯 Làm Quiz Từ vựng →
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
                id="btn-exit-exam"
                type="button"
                onClick={() => {
                  onStopSpeech();
                  onExit();
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-opacity hover:opacity-100"
                style={{ borderColor: 'var(--exam-border)' }}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Kho đề
              </button>
              <div>
                <div className="kr-text text-sm font-bold sm:text-base">
                  {unit.isMockExam
                    ? unit.titleKr
                    : `${unit.unitNumber}과 · ${unit.titleKr}`}
                </div>
                <div className="text-[11px]" style={{ color: 'var(--exam-muted)' }}>
                  {unit.level} ·{' '}
                  {unit.skill === 'reading' ? '읽기 3 (Đọc)' : '듣기 3 (Nghe)'} · Kéo thanh giữa để chỉnh cột
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                id="btn-toggle-highlights"
                type="button"
                onClick={() => setHideHighlights((h) => !h)}
                className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors"
                style={{
                  borderColor: 'var(--exam-border)',
                  backgroundColor: hideHighlights
                    ? 'var(--exam-surface)'
                    : 'transparent',
                }}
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
                    id={`btn-theme-${t.id}`}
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
                className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 font-mono text-xs ${
                  totalCountdownSec > 0 && displaySec <= 120
                    ? 'border-rose-500 text-rose-500'
                    : ''
                }`}
                style={
                  !(totalCountdownSec > 0 && displaySec <= 120)
                    ? { borderColor: 'var(--exam-border)' }
                    : undefined
                }
              >
                <Clock className="h-3.5 w-3.5 opacity-60" />
                {String(Math.floor(displaySec / 60)).padStart(2, '0')}:
                {String(displaySec % 60).padStart(2, '0')}
              </div>

              {!submitted ? (
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  id="btn-submit-unit"
                  type="button"
                  onClick={handleSubmit}
                  className="rounded-xl bg-[#4F46E5] px-4 py-1.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#4338CA]"
                >
                  Nộp bài
                </motion.button>
              ) : (
                <div className="flex items-center gap-1.5">
                  {wrongCount > 0 && (
                    <button
                      id="btn-retry-wrong"
                      type="button"
                      onClick={handleRetryWrong}
                      className="inline-flex items-center gap-1 rounded-xl bg-amber-500 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-amber-600"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Làm lại {wrongCount} câu sai
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="rounded-xl border px-3 py-1.5 text-xs font-semibold"
                    style={{ borderColor: 'var(--exam-border)' }}
                  >
                    Làm mới
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Sticky Listening Master Audio Bar */}
        {unit.skill === 'listening' && (
          <ListeningPlayer
            unitId={unit.id}
            trackNumber={unit.trackNumber}
            audioFileName={unit.audioFileName}
            transcript={unit.transcript ?? []}
            onAttachAudio={onAttachAudio}
            activeTranscriptId={activeTranscriptId}
            onActiveTranscriptChange={setActiveTranscriptId}
            onSpeakText={onSpeakText}
            onSpeakSequence={onSpeakSequence}
            onStopSpeech={onStopSpeech}
            speakingId={speakingId}
            playerHandleRef={playerHandleRef}
          />
        )}

        {/* Resizable Split-Pane Workspace */}
        <ResizableSplitPane
          storageKey={`kpeak_split_${unit.skill}_v1`}
          left={leftPaneNode}
          right={rightPaneNode}
          defaultLeftPercent={55}
        />

        <DragOverlay>
          {activeDragData ? (
            <div className="flex items-center gap-2 rounded-xl border border-[#4F46E5] bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-2xl">
              <span className="font-mono text-[#4F46E5]">
                {activeDragData.key}
              </span>
              <span className="kr-text">{activeDragData.text}</span>
            </div>
          ) : null}
        </DragOverlay>

        <VocabEndQuiz
          open={vocabQuizOpen}
          unitNumber={unit.unitNumber}
          unitTitle={unit.titleKr}
          onClose={() => setVocabQuizOpen(false)}
          onAutoAddWrongToSrs={(item: UnitVocabItem) =>
            onSaveSrs(item.kr, item.exampleKr, item.vn)
          }
          onSpeakText={onSpeakText}
        />

        {toast && (
          <div className="fixed right-5 bottom-5 z-50 rounded-xl bg-slate-900 px-4 py-3 text-xs font-semibold text-white shadow-2xl">
            {toast}
          </div>
        )}
      </div>
    </DndContext>
  );
};
