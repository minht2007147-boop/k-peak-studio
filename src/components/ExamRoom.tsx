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
  Ban,
  Bookmark,
  CheckCircle2,
  FileText,
  GripVertical,
  Languages,
  Lock,
  Mic,
  NotebookPen,
  Play,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import { launchConfetti } from '../engines/confetti';
import { buildFourLayerExplanation } from '../engines/explanationEnricher';
import { classifyUnitQuestionTag } from '../engines/gradeConverter';
import {
  getParagraphTranslationData,
  getSentenceTranslationVn,
} from '../engines/koreanLinguisticEngine';
import { getParaphrasePairsForQuestion } from '../engines/paraphraseRadar';
import type {
  ExamTheme,
  HighlightSpan,
  MistakeQuestionRecord,
  TranscriptLine,
  UnitPack,
  UnitProgress,
  UnitQuestion,
  UnitQuestionOption,
  UnitVocabItem,
} from '../types';
import { DetailedExplanationBox } from './DetailedExplanationBox';
import { HighlightableText } from './HighlightableText';
import {
  LinguisticLensSentence,
  ParagraphTranslationBox,
  PostSubmitSuperBar,
  SentenceSyncRow,
  SmartClozeDictationTranscript,
  type PostSubmitTranslationMode,
} from './PostSubmitLinguisticView';
import {
  FlowChartRenderer,
  InlineNumberedInputRenderer,
  RadioMatrixRenderer,
  SummaryDragRenderer,
  ZoomableDiagramPanel,
} from './QuestionSuiteRenderers';
import {
  ListeningPlayer,
  type ListeningPlayerHandle,
} from './ListeningPlayer';
import { RealExamShell } from './RealExamShell';
import { ResizableSplitPane } from './ResizableSplitPane';
import { PostSubmitPassageStudyFooter } from './PostSubmitPassageStudyFooter';
import { StoryCardModal } from './StoryCardModal';
import { UnitMasteryLoopPanel } from './UnitMasteryLoopPanel';
import { VocabEndQuiz } from './VocabEndQuiz';

interface ExamRoomProps {
  unit: UnitPack;
  progress?: UnitProgress;
  examTheme: ExamTheme;
  onChangeTheme: (theme: ExamTheme) => void;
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
  vocabMasteredScore?: number;
  onMarkVocabMastered?: (scorePercent: number) => void;
  onRecordMistakes?: (
    items: Omit<MistakeQuestionRecord, 'wrongCount' | 'lastWrongAt'>[],
  ) => void;
  onRecordQuestionTypeStats?: (
    entries: { tag: string; isCorrect: boolean }[],
  ) => void;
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
  onClearAllHighlights: () => void;
  isUsed: boolean;
  isEliminated: boolean;
  onToggleEliminate: () => void;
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
  onClearAllHighlights,
  isUsed,
  isEliminated,
  onToggleEliminate,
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
      onContextMenu={(e) => {
        e.preventDefault();
        if (!disabled) onToggleEliminate();
      }}
      onClick={() => {
        if (window.getSelection()?.toString().trim()) return;
        if (!disabled) onClick();
      }}
      className={`group flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm transition-all ${
        disabled ? 'cursor-default opacity-60' : 'cursor-grab active:cursor-grabbing'
      } ${isDragging ? 'opacity-30' : ''} ${
        isEliminated
          ? 'opacity-40 line-through'
          : isClickableTarget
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
      <span className="kr-text flex-1 text-sm leading-snug">
        <HighlightableText
          sentenceId={id}
          text={option.text}
          spans={spans}
          hideHighlights={hideHighlights}
          isSpotlight={false}
          onChangeSpans={onChangeSpans}
          onSaveSrs={onSaveSrs}
          onClearAllHighlights={onClearAllHighlights}
        />
      </span>
      {!disabled && (
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onToggleEliminate();
          }}
          title={
            isEliminated
              ? 'Bỏ gạch loại trừ'
              : 'Gạch bỏ phương án loại trừ (hoặc chuột phải)'
          }
          className={`shrink-0 rounded p-0.5 transition-opacity ${
            isEliminated
              ? 'text-rose-500 opacity-100'
              : 'text-slate-400 opacity-0 group-hover:opacity-100 hover:text-rose-500'
          }`}
        >
          <Ban className="h-3.5 w-3.5" />
        </button>
      )}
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
  onSaveProgress,
  onRecordHistory,
  onSaveSrs,
  onAttachAudio,
  onSpeakText,
  onSpeakSequence,
  onStopSpeech,
  speakingId,
  vocabMasteredScore = 0,
  onMarkVocabMastered,
  onRecordMistakes,
  onRecordQuestionTypeStats,
  onExit,
}) => {
  // Strictly Session-Only In-Memory RAM Highlights (resets to 0 on exit/reload)
  const [highlightsMap, setSessionHighlights] = useState<
    Record<string, HighlightSpan[]>
  >({});
  // Strictly Session-Only Option Strikethrough Elimination
  const [eliminatedMap, setEliminatedMap] = useState<Record<string, boolean>>(
    {},
  );
  const [listeningPlaying, setListeningPlaying] = useState(false);
  const [storyCardOpen, setStoryCardOpen] = useState(false);

  // Reset session-only highlights & eliminations whenever unit changes
  useEffect(() => {
    setSessionHighlights({});
    setEliminatedMap({});
  }, [unit.id]);

  const onUpdateSentenceHighlights = (
    unitId: string,
    sentenceId: string,
    updater: (prev: HighlightSpan[]) => HighlightSpan[],
  ) => {
    const key = `${unitId}::${sentenceId}`;
    setSessionHighlights((prev) => ({
      ...prev,
      [key]: updater(prev[key] ?? []),
    }));
  };

  const totalHighlights = useMemo(
    () =>
      Object.values(highlightsMap).reduce(
        (acc, spans) => acc + (Array.isArray(spans) ? spans.length : 0),
        0,
      ),
    [highlightsMap],
  );

  const handleClearAllHighlights = () => {
    setSessionHighlights({});
  };

  const toggleEliminate = (key: string) => {
    setEliminatedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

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
  const [fontSizePx, setFontSizePx] = useState<number>(15.5);
  const [fontStyle, setFontStyle] = useState<'sans' | 'serif'>('sans');
  const [activeQuestionIdx, setActiveQuestionIdx] = useState<number>(0);
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const questionRefs = useRef<Record<string, HTMLDivElement | null>>({});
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

  // v6.0 Post-Submit Superpowers State (Default ON = 'paragraph' upon submit!)
  const [translationMode, setTranslationMode] =
    useState<PostSubmitTranslationMode>('paragraph');
  const [grammarXRayOn, setGrammarXRayOn] = useState(false);
  const [slashChunkOn, setSlashChunkOn] = useState(false);
  const [pronunciationOn, setPronunciationOn] = useState(false);
  const [dictationOn, setDictationOn] = useState(false);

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

  const isQuestionCorrect = (q: UnitQuestion, ans?: string) => {
    if (!ans) return false;
    if (q.type === 'inline_input' || q.type === 'flow_chart') {
      const normalized = ans.trim().toLowerCase();
      return [q.correctKey, ...(q.acceptedAnswers ?? [])]
        .map((s) => s.trim().toLowerCase())
        .includes(normalized);
    }
    return ans === q.correctKey;
  };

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
      .filter((q) => isQuestionCorrect(q, answers[q.id]))
      .map((q) => q.id);
    const scorePercent = Math.round((correctIds.length / Math.max(total, 1)) * 100);

    setSubmitted(true);
    setTranslationMode('paragraph');
    setSelectedSlotId(null);
    if (unit.skill === 'listening') {
      setListeningLeftTab('transcript');
    }
    if (scorePercent >= 80) {
      launchConfetti();
    }

    // Record Question Type Weakness Stats
    onRecordQuestionTypeStats?.(
      unit.questions.map((q) => ({
        tag: classifyUnitQuestionTag(q, unit.skill),
        isCorrect: isQuestionCorrect(q, answers[q.id]),
      })),
    );

    // Record wrong questions into Smart Mistake Bank
    const wrongRecords = unit.questions
      .filter(
        (q) =>
          !isQuestionCorrect(q, answers[q.id]) &&
          Array.isArray(q.options) &&
          q.options.length >= 2,
      )
      .map((q) => ({
        key: `${unit.id}::${q.id}`,
        sourceId: unit.id,
        sourceTitle: unit.codeOverride
          ? `${unit.codeOverride} · ${unit.titleKr}`
          : `${unit.unitNumber}과 · ${unit.titleKr}`,
        skill: unit.skill,
        promptKr: q.promptKr,
        promptVn: q.promptVn,
        options: q.options,
        correctKey: q.correctKey,
        explanationVn: q.explanationVn,
      }));
    if (wrongRecords.length > 0) {
      onRecordMistakes?.(wrongRecords);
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
      .filter((q) => isQuestionCorrect(q, answers[q.id]))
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

  const correctCount = unit.questions.filter((q) =>
    isQuestionCorrect(q, answers[q.id]),
  ).length;
  const wrongCount = unit.questions.length - correctCount;

  const usedCrossPaneKeys = new Set(
    crossPaneQuestions.map((q) => answers[q.id]).filter(Boolean),
  );

  const displaySec =
    totalCountdownSec > 0
      ? Math.max(0, totalCountdownSec - elapsedSec)
      : elapsedSec;

  const scrollToQuestion = (idx: number) => {
    const safeIdx = Math.max(0, Math.min(unit.questions.length - 1, idx));
    setActiveQuestionIdx(safeIdx);
    const q = unit.questions[safeIdx];
    if (q && questionRefs.current[q.id]) {
      questionRefs.current[q.id]?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  };

  const focusNextInlineInput = () => {
    const inputs = Array.from(
      document.querySelectorAll<HTMLInputElement>(
        'input[data-exam-inline-input="true"]:not(:disabled)',
      ),
    );
    const activeEl = document.activeElement as HTMLInputElement | null;
    const idx = activeEl ? inputs.indexOf(activeEl) : -1;
    if (idx >= 0 && idx + 1 < inputs.length) {
      inputs[idx + 1].focus();
    }
  };

  const toggleFlag = (qId: string) => {
    setFlaggedIds((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId],
    );
  };

  const lensActive =
    submitted && (grammarXRayOn || slashChunkOn || pronunciationOn);

  const leftPaneNode =
    unit.skill === 'reading' && unit.paragraphs ? (
      <div
        className="space-y-4"
        style={{
          fontSize: `${fontSizePx}px`,
          lineHeight: 1.82,
          fontFamily:
            fontStyle === 'serif'
              ? "'Noto Serif KR', Georgia, serif"
              : undefined,
        }}
      >
        {submitted && (
          <PostSubmitSuperBar
            skill="reading"
            translationMode={translationMode}
            onChangeTranslationMode={setTranslationMode}
            grammarXRayOn={grammarXRayOn}
            onToggleGrammarXRay={() => setGrammarXRayOn((v) => !v)}
            slashChunkOn={slashChunkOn}
            onToggleSlashChunk={() => setSlashChunkOn((v) => !v)}
            pronunciationOn={pronunciationOn}
            onTogglePronunciation={() => setPronunciationOn((v) => !v)}
          />
        )}

        <h2 className="kr-text text-[15px] font-extrabold tracking-tight uppercase">
          {unit.titleKr}
        </h2>

        {unit.diagram && <ZoomableDiagramPanel diagram={unit.diagram} />}

        {unit.paragraphs.map((para) => {
          const slotQ = para.slotBefore
            ? slotToQuestion[para.slotBefore.slotId]
            : undefined;
          const placedKey = slotQ ? answers[slotQ.id] : undefined;
          const placedOption = slotQ?.options.find((o) => o.key === placedKey);
          const isLocked = slotQ ? lockedCorrectIds.includes(slotQ.id) : false;
          const isWrong =
            Boolean(slotQ) && submitted && placedKey !== slotQ?.correctKey;

          const paraTrans = submitted
            ? getParagraphTranslationData(unit.id, para, unit.questions)
            : null;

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

              {submitted && translationMode === 'sentence' ? (
                <div className="space-y-2.5">
                  {para.sentences.map((sent) => {
                    const key = `${unit.id}::${sent.id}`;
                    const vnLine = getSentenceTranslationVn(unit.id, sent);
                    return (
                      <SentenceSyncRow
                        key={sent.id}
                        sentence={sent}
                        vnText={vnLine}
                        isSpotlight={spotlightSentenceId === sent.id}
                        onSpeak={() => onSpeakText(sent.text, 0.92, sent.id)}
                        onSaveSrs={() =>
                          handleSaveSrsWithToast(
                            sent.text,
                            sent.text,
                            vnLine || undefined,
                          )
                        }
                        sentenceRef={(el) => {
                          sentenceRefs.current[sent.id] = el;
                        }}
                        childrenKr={
                          lensActive ? (
                            <LinguisticLensSentence
                              sentence={sent}
                              unitGrammarXRay={unit.grammarXRay}
                              unitPronunciationTips={unit.pronunciationTips}
                              grammarXRayOn={grammarXRayOn}
                              slashChunkOn={slashChunkOn}
                              pronunciationOn={pronunciationOn}
                              isSpotlight={false}
                              onSaveSrs={handleSaveSrsWithToast}
                            />
                          ) : (
                            <HighlightableText
                              sentenceId={sent.id}
                              text={sent.text}
                              spans={highlightsMap[key] ?? []}
                              hideHighlights={hideHighlights}
                              isSpotlight={false}
                              onChangeSpans={(updater) =>
                                onUpdateSentenceHighlights(unit.id, sent.id, updater)
                              }
                              onSaveSrs={handleSaveSrsWithToast}
                            />
                          )
                        }
                      />
                    );
                  })}
                </div>
              ) : (
                <>
                  <p className="kr-text leading-[1.9]">
                    {para.sentences.map((sent) => {
                      const key = `${unit.id}::${sent.id}`;
                      return lensActive ? (
                        <LinguisticLensSentence
                          key={sent.id}
                          sentence={sent}
                          unitGrammarXRay={unit.grammarXRay}
                          unitPronunciationTips={unit.pronunciationTips}
                          grammarXRayOn={grammarXRayOn}
                          slashChunkOn={slashChunkOn}
                          pronunciationOn={pronunciationOn}
                          isSpotlight={spotlightSentenceId === sent.id}
                          onSaveSrs={handleSaveSrsWithToast}
                          sentenceRef={(el) => {
                            sentenceRefs.current[sent.id] = el;
                          }}
                        />
                      ) : (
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
                          onClearAllHighlights={handleClearAllHighlights}
                          sentenceRef={(el) => {
                            sentenceRefs.current[sent.id] = el;
                          }}
                        />
                      );
                    })}
                  </p>

                  {submitted &&
                    translationMode === 'paragraph' &&
                    paraTrans && (
                      <ParagraphTranslationBox
                        fullVn={paraTrans.fullVn}
                        evidencePhrasesVn={paraTrans.evidenceSentencesVn}
                      />
                    )}
                </>
              )}
            </div>
          );
        })}

        {submitted && (
          <PostSubmitPassageStudyFooter
            unit={unit}
            onSaveVocabToSrs={(item) =>
              handleSaveSrsWithToast(item.kr, item.exampleKr, item.vn)
            }
            onSpeakText={onSpeakText}
            onLaunchVocabQuiz={() => setVocabQuizOpen(true)}
          />
        )}
      </div>
    ) : (
      <div className="space-y-5">
        {submitted && (
          <PostSubmitSuperBar
            skill="listening"
            translationMode={translationMode}
            onChangeTranslationMode={setTranslationMode}
            grammarXRayOn={grammarXRayOn}
            onToggleGrammarXRay={() => setGrammarXRayOn((v) => !v)}
            slashChunkOn={slashChunkOn}
            onToggleSlashChunk={() => setSlashChunkOn((v) => !v)}
            pronunciationOn={pronunciationOn}
            onTogglePronunciation={() => setPronunciationOn((v) => !v)}
            dictationOn={dictationOn}
            onToggleDictation={() => {
              setListeningLeftTab('transcript');
              setDictationOn((v) => !v);
            }}
          />
        )}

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
              Phiếu Ghi chú &amp; Sơ đồ nghe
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
                  setDictationOn(false);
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
        ) : submitted && dictationOn ? (
          <SmartClozeDictationTranscript
            transcript={unit.transcript ?? []}
            showVnTranslation={showVnTranslation}
            onReplayLine={(line) =>
              jumpToListeningEvidence({
                startSec: line.startSec,
                endSec: line.endSec,
                transcriptId: line.id,
              })
            }
          />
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
                      {lensActive ? (
                        <LinguisticLensSentence
                          sentence={{
                            id: line.id,
                            text: line.kr,
                            chunksKr: line.chunksKr,
                          }}
                          unitGrammarXRay={unit.grammarXRay}
                          unitPronunciationTips={unit.pronunciationTips}
                          grammarXRayOn={grammarXRayOn}
                          slashChunkOn={slashChunkOn}
                          pronunciationOn={pronunciationOn}
                          isSpotlight={isActive}
                          onSaveSrs={handleSaveSrsWithToast}
                        />
                      ) : (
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
                      )}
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

        {submitted && (
          <PostSubmitPassageStudyFooter
            unit={unit}
            onSaveVocabToSrs={(item) =>
              handleSaveSrsWithToast(item.kr, item.exampleKr, item.vn)
            }
            onSpeakText={onSpeakText}
            onLaunchVocabQuiz={() => setVocabQuizOpen(true)}
          />
        )}
      </div>
    );

  const rightPaneNode = (
    <div className="space-y-5">
      {submitted && (
        <UnitMasteryLoopPanel
          unitNumber={unit.unitNumber}
          customVocabList={unit.vocabList}
          correctCount={correctCount}
          totalQuestions={unit.questions.length}
          wrongCount={wrongCount}
          masteredScore={vocabMasteredScore}
          onRetryWrong={handleRetryWrong}
          onSaveVocabToSrs={(item) =>
            handleSaveSrsWithToast(item.kr, item.exampleKr, item.vn)
          }
          onSpeakText={onSpeakText}
          onLaunchVocabQuiz={() => setVocabQuizOpen(true)}
          onOpenStoryCard={() => setStoryCardOpen(true)}
        />
      )}

      {/* Cross-Pane Option Bank with Universal Highlighting + Strikethrough Elimination */}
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
                ? 'Kho thẻ tiêu đề (Kéo thả / Chuột phải loại trừ)'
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
              const elimKey = `chip::${opt.key}`;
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
                  onClearAllHighlights={handleClearAllHighlights}
                  isUsed={usedCrossPaneKeys.has(opt.key)}
                  isEliminated={Boolean(eliminatedMap[elimKey])}
                  onToggleEliminate={() => toggleEliminate(elimKey)}
                  isClickableTarget={Boolean(selectedSlotId)}
                  disabled={submitted}
                  onClick={() => handleOptionChipClick(opt.key)}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* IELTS Real Exam Frameless Questions Heading & List */}
      <div
        className="space-y-6 pb-8"
        style={{
          fontSize: `${fontSizePx}px`,
          fontFamily:
            fontStyle === 'serif'
              ? "'Noto Serif KR', Georgia, serif"
              : undefined,
        }}
      >
        {unit.questions.length > 0 && (
          <div className="space-y-1">
            <h2 className="text-[17px] font-extrabold tracking-tight">
              Questions {unit.questions[0].number}–
              {unit.questions[unit.questions.length - 1].number}
            </h2>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--exam-muted)' }}>
              Chọn đáp án đúng nhất cho từng câu hỏi. Bôi đen bất kỳ từ nào ở cả 2 cột để Highlight 2 tầng (0px giật chữ) hoặc bấm biểu tượng cờ để đánh dấu xem lại.
            </p>
          </div>
        )}

        {unit.questions.map((q, qIdx) => {
          const chosen = answers[q.id] ?? '';
          const isLocked = lockedCorrectIds.includes(q.id);
          const isCorrect = isQuestionCorrect(q, chosen);
          const isActive = qIdx === activeQuestionIdx;
          const isFlagged = flaggedIds.includes(q.id);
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

          const setDirectAnswer = (val: string) => {
            if (submitted || isLocked) return;
            const next = { ...answers, [q.id]: val };
            setAnswers(next);
            persistProgress(next);
          };

          return (
            <div
              key={q.id}
              ref={(el) => {
                questionRefs.current[q.id] = el;
              }}
              onClick={() => setActiveQuestionIdx(qIdx)}
              className={`space-y-2.5 transition-colors ${
                submitted
                  ? isCorrect
                    ? 'rounded-lg border border-emerald-500/50 bg-emerald-500/5 p-3.5'
                    : 'rounded-lg border border-rose-500/50 bg-rose-500/5 p-3.5'
                  : ''
              }`}
            >
              {/* Question Header Row: [Active Amber Box Number] + Bold Prompt + Right Bookmark Flag */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-start gap-2.5">
                  <span
                    className={`mt-0.5 inline-flex shrink-0 items-center justify-center font-mono text-[13px] font-extrabold transition-colors ${
                      isActive && !submitted
                        ? 'rounded-[2px] border-[1.5px] border-[#D97706] bg-amber-50/40 px-1.5 py-0.2'
                        : 'px-0.5'
                    }`}
                  >
                    {q.number}
                  </span>

                  <div className="min-w-0 flex-1">
                    {q.type !== 'matrix' &&
                      q.type !== 'inline_input' &&
                      q.type !== 'summary_drag' && (
                        <p className="kr-text leading-snug font-bold">
                          <HighlightableText
                            sentenceId={promptScopeId}
                            text={q.promptKr}
                            spans={
                              highlightsMap[`${unit.id}::${promptScopeId}`] ?? []
                            }
                            hideHighlights={hideHighlights}
                            isSpotlight={false}
                            onChangeSpans={(u) =>
                              onUpdateSentenceHighlights(
                                unit.id,
                                promptScopeId,
                                u,
                              )
                            }
                            onSaveSrs={handleSaveSrsWithToast}
                          />
                        </p>
                      )}
                    {q.promptVn && (
                      <p
                        className="mt-0.5 text-xs"
                        style={{ color: 'var(--exam-muted)' }}
                      >
                        <HighlightableText
                          sentenceId={promptVnScopeId}
                          text={q.promptVn}
                          spans={
                            highlightsMap[`${unit.id}::${promptVnScopeId}`] ??
                            []
                          }
                          hideHighlights={hideHighlights}
                          isSpotlight={false}
                          onChangeSpans={(u) =>
                            onUpdateSentenceHighlights(
                              unit.id,
                              promptVnScopeId,
                              u,
                            )
                          }
                          onSaveSrs={handleSaveSrsWithToast}
                        />
                      </p>
                    )}
                  </div>
                </div>

                {/* Right: Bookmark Flag Icon or Graded Status */}
                <div className="flex shrink-0 items-center gap-1.5">
                  {submitted ? (
                    isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                        <CheckCircle2 className="h-4 w-4" />
                        Đúng
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-600">
                        <XCircle className="h-4 w-4" />
                        Sai
                      </span>
                    )
                  ) : (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFlag(q.id);
                      }}
                      title={
                        isFlagged ? 'Bỏ đánh dấu câu này' : 'Đánh dấu xem lại'
                      }
                      className={`rounded p-1 transition-colors ${
                        isFlagged
                          ? 'text-[#D97706]'
                          : 'text-slate-400 hover:text-slate-700'
                      }`}
                    >
                      <Bookmark
                        className={`h-4 w-4 ${isFlagged ? 'fill-[#D97706]' : ''}`}
                      />
                    </button>
                  )}
                </div>
              </div>

              {/* Extended Real-Exam Renderers */}
              {q.type === 'matrix' ? (
                <div className="pl-7">
                  <RadioMatrixRenderer
                    question={q}
                    answer={chosen}
                    submitted={submitted}
                    isLockedCorrect={isLocked}
                    hideHighlights={hideHighlights}
                    highlightsMap={highlightsMap}
                    onUpdateHighlight={(scopeId, u) =>
                      onUpdateSentenceHighlights(unit.id, scopeId, u)
                    }
                    onSaveSrs={handleSaveSrsWithToast}
                    onChangeAnswer={setDirectAnswer}
                  />
                </div>
              ) : q.type === 'inline_input' ? (
                <div className="pl-7">
                  <InlineNumberedInputRenderer
                    question={q}
                    answer={chosen}
                    submitted={submitted}
                    isLockedCorrect={isLocked}
                    hideHighlights={hideHighlights}
                    highlightsMap={highlightsMap}
                    onUpdateHighlight={(scopeId, u) =>
                      onUpdateSentenceHighlights(unit.id, scopeId, u)
                    }
                    onSaveSrs={handleSaveSrsWithToast}
                    onChangeAnswer={setDirectAnswer}
                    onFocusNextInput={focusNextInlineInput}
                  />
                </div>
              ) : q.type === 'flow_chart' ? (
                <div className="pl-7">
                  <FlowChartRenderer
                    question={q}
                    answer={chosen}
                    submitted={submitted}
                    isLockedCorrect={isLocked}
                    hideHighlights={hideHighlights}
                    highlightsMap={highlightsMap}
                    onUpdateHighlight={(scopeId, u) =>
                      onUpdateSentenceHighlights(unit.id, scopeId, u)
                    }
                    onSaveSrs={handleSaveSrsWithToast}
                    onChangeAnswer={setDirectAnswer}
                    onFocusNextInput={focusNextInlineInput}
                  />
                </div>
              ) : q.type === 'summary_drag' ? (
                <div className="pl-7">
                  <SummaryDragRenderer
                    question={q}
                    answer={chosen}
                    submitted={submitted}
                    isLockedCorrect={isLocked}
                    hideHighlights={hideHighlights}
                    highlightsMap={highlightsMap}
                    onUpdateHighlight={(scopeId, u) =>
                      onUpdateSentenceHighlights(unit.id, scopeId, u)
                    }
                    onSaveSrs={handleSaveSrsWithToast}
                    onChangeAnswer={setDirectAnswer}
                  />
                </div>
              ) : q.type !== 'cross_pane_match' ? (
                /* Authentic IELTS Real Exam Frameless Circular Radio Rows + Strikethrough Elimination */
                <div className="space-y-1 pl-1">
                  {q.options.map((opt) => {
                    const selected = chosen === opt.key;
                    const isRightOpt = submitted && opt.key === q.correctKey;
                    const isWrongChosen =
                      submitted && selected && opt.key !== q.correctKey;
                    const optScopeId = `${q.id}-opt-${opt.key}`;
                    const elimKey = `${q.id}::${opt.key}`;
                    const isEliminated = Boolean(eliminatedMap[elimKey]);

                    return (
                      <div
                        key={opt.key}
                        role="button"
                        tabIndex={0}
                        data-testid={`exam-opt-${q.id}-${opt.key}`}
                        onContextMenu={(e) => {
                          e.preventDefault();
                          if (!submitted && !isLocked) toggleEliminate(elimKey);
                        }}
                        onClick={() => handleSelectOption(q.id, opt.key)}
                        className={`group flex w-full cursor-pointer items-start gap-2.5 rounded px-2 py-1.5 text-left transition-colors ${
                          isRightOpt
                            ? 'bg-emerald-500/15 font-semibold'
                            : isWrongChosen
                              ? 'bg-rose-500/15'
                              : isEliminated
                                ? 'opacity-40 line-through'
                                : selected
                                  ? 'bg-amber-50/60 dark:bg-slate-800/80'
                                  : 'hover:bg-slate-100/70 dark:hover:bg-slate-800/50'
                        }`}
                      >
                        <span
                          className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            selected
                              ? 'border-[#111827] dark:border-amber-400'
                              : 'border-slate-500'
                          }`}
                        >
                          {selected && (
                            <span className="h-2 w-2 rounded-full bg-[#111827] dark:bg-amber-400" />
                          )}
                        </span>
                        <span className="kr-text flex-1 leading-snug">
                          <HighlightableText
                            sentenceId={optScopeId}
                            text={opt.text}
                            spans={
                              highlightsMap[`${unit.id}::${optScopeId}`] ?? []
                            }
                            hideHighlights={hideHighlights}
                            isSpotlight={false}
                            onChangeSpans={(u) =>
                              onUpdateSentenceHighlights(unit.id, optScopeId, u)
                            }
                            onSaveSrs={handleSaveSrsWithToast}
                            onClearAllHighlights={handleClearAllHighlights}
                          />
                        </span>
                        {!submitted && !isLocked && (
                          <button
                            type="button"
                            data-testid={`btn-elim-${q.id}-${opt.key}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleEliminate(elimKey);
                            }}
                            title={
                              isEliminated
                                ? 'Bỏ gạch loại trừ'
                                : 'Gạch bỏ phương án loại trừ (hoặc chuột phải)'
                            }
                            className={`mt-0.5 shrink-0 rounded p-0.5 transition-opacity ${
                              isEliminated
                                ? 'text-rose-500 opacity-100'
                                : 'text-slate-400 opacity-0 group-hover:opacity-100 hover:text-rose-500'
                            }`}
                          >
                            <Ban className="h-3.5 w-3.5" />
                          </button>
                        )}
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
                  paraphrasePairs={getParaphrasePairsForQuestion({
                    unitNumber: unit.unitNumber,
                    questionNumber: q.number,
                    explicitPairs: q.paraphrasePairs,
                    evidenceKr,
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
          className="inline-flex items-center gap-1.5 rounded-full bg-[#4F46E5] px-4 py-2 text-xs font-bold text-white hover:bg-[#4338CA]"
        >
          <Target className="h-3.5 w-3.5" />
          <span>Làm Quiz Từ vựng →</span>
        </button>
      </div>
    </div>
  );

  const firstQNum = unit.questions[0]?.number ?? 1;
  const lastQNum = unit.questions[unit.questions.length - 1]?.number ?? unit.questions.length;

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <RealExamShell
        badgeTop="K-PEAK"
        badgeBottom="경희 3"
        headerTitle={
          unit.codeOverride
            ? `[${unit.isTopikSim ? 'TOPIK II' : 'KYUNGHEE 3+'}] ${unit.codeOverride} · ${unit.titleKr}`
            : unit.isMockExam
              ? `[KYUNGHEE 3] ${unit.titleKr}`
              : `[KYUNGHEE 3] ${unit.unitNumber <= 10 ? `${unit.unitNumber}과` : `Extra ${unit.unitNumber - 10}`} · ${unit.titleKr}`
        }
        remainingSec={displaySec}
        elapsedSec={elapsedSec}
        estimatedMinutes={unit.estimatedMinutes}
        isCountdown={totalCountdownSec > 0}
        partLabel={
          unit.codeOverride
            ? `${unit.codeOverride} · ${unit.skill === 'reading' ? '읽기' : '듣기'}`
            : unit.skill === 'reading'
              ? `PASSAGE ${unit.unitNumber || 1} · ${unit.unitNumber ? `${unit.unitNumber}과 읽기` : '종합'}`
              : `LISTENING ${unit.unitNumber || 1} · ${unit.unitNumber ? `${unit.unitNumber}과 듣기` : '종합'}`
        }
        bannerInstruction={`Câu ${firstQNum}–${lastQNum} · ${unit.titleVn}`}
        examTheme={examTheme}
        onChangeTheme={onChangeTheme}
        fontSizePx={fontSizePx}
        onChangeFontSize={setFontSizePx}
        fontStyle={fontStyle}
        onToggleFontStyle={() =>
          setFontStyle((f) => (f === 'sans' ? 'serif' : 'sans'))
        }
        hideHighlights={hideHighlights}
        onToggleHighlights={() => setHideHighlights((h) => !h)}
        totalHighlights={totalHighlights}
        onClearAllHighlights={handleClearAllHighlights}
        isExternalAudioPlaying={listeningPlaying || Boolean(speakingId)}
        questions={unit.questions.map((q) => ({
          id: q.id,
          number: q.number,
          answered: Boolean(answers[q.id]),
          flagged: flaggedIds.includes(q.id),
          isCorrect: isQuestionCorrect(q, answers[q.id]),
        }))}
        activeIndex={activeQuestionIdx}
        onSelectQuestion={scrollToQuestion}
        submitted={submitted}
        wrongCount={wrongCount}
        onSubmit={handleSubmit}
        onRetryWrong={handleRetryWrong}
        onResetAll={handleResetAll}
        onExit={() => {
          setSessionHighlights({});
          setEliminatedMap({});
          onStopSpeech();
          onExit();
        }}
        subHeaderSlot={
          unit.skill === 'listening' ? (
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
              onPlayingChange={setListeningPlaying}
              playerHandleRef={playerHandleRef}
            />
          ) : undefined
        }
      >
        <ResizableSplitPane
          storageKey={`kpeak_split_${unit.skill}_v2`}
          left={leftPaneNode}
          right={rightPaneNode}
          defaultLeftPercent={50}
          heightOffsetPx={unit.skill === 'listening' ? 222 : 148}
        />

        <DragOverlay>
          {activeDragData ? (
            <div className="flex items-center gap-2 rounded-xl border border-[#D97706] bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-2xl">
              <span className="font-mono text-[#D97706]">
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
          customVocabList={unit.vocabList}
          onMastered={onMarkVocabMastered}
          onClose={() => setVocabQuizOpen(false)}
          onAutoAddWrongToSrs={(item: UnitVocabItem) =>
            onSaveSrs(item.kr, item.exampleKr, item.vn)
          }
          onSpeakText={onSpeakText}
        />

        <StoryCardModal
          open={storyCardOpen}
          onClose={() => setStoryCardOpen(false)}
          examTitleKr={unit.titleKr}
          examTitleVn={unit.titleVn}
          skillLabel={
            unit.skill === 'reading' ? '읽기 3+ · ĐỌC HIỂU' : '듣기 3 · NGHE HIỂU'
          }
          correctCount={correctCount}
          totalQuestions={unit.questions.length}
          durationSec={elapsedSec}
          isMastered={vocabMasteredScore >= 80}
        />

        {toast && (
          <div className="fixed right-5 bottom-16 z-50 rounded-xl bg-slate-900 px-4 py-3 text-xs font-semibold text-white shadow-2xl">
            {toast}
          </div>
        )}
      </RealExamShell>
    </DndContext>
  );
};
