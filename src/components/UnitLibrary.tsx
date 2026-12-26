import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Crown,
  FolderUp,
  Headphones,
  Lock,
  Mic,
  Play,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
  X,
  Zap,
} from 'lucide-react';
import { GRAMMAR_MOCK_PACK, GRAMMAR_UNIT_PACKS } from '../data/grammarUnits';
import { SPEAKING_UNIT_PACKS } from '../data/speakingUnits';
import type { StoredAudioMeta } from '../engines/audioIndexedDB';
import {
  ALL_AXIS3_QUESTION_TYPES,
  isWeakQuestionType,
} from '../engines/gradeConverter';
import type {
  AttemptHistoryItem,
  ExamTheme,
  GrammarUnitPack,
  QuestionTypeStat,
  SpeakingUnitPack,
  SrsCard,
  UnitPack,
  UnitProgress,
  VipStatus,
} from '../types';
import { AnimatedCounter } from './AnimatedCounter';
import { ArchitecturalHeroBanner } from './ArchitecturalHeroBanner';
import { ExamStartModal, type ExamStartTarget } from './ExamStartModal';
import {
  HolographicSparkleCover,
  type CoverPaletteKey,
} from './HolographicSparkleCover';
import { KPeakKoreanLogo } from './KPeakKoreanLogo';

interface UnitLibraryProps {
  mode: 'library' | 'reading' | 'listening' | 'speaking';
  theme: ExamTheme;
  units: UnitPack[];
  speakingUnits?: SpeakingUnitPack[];
  progressMap: Record<string, UnitProgress>;
  vocabMasteredMap: Record<string, number>;
  audioMetaMap: Record<string, StoredAudioMeta>;
  questionTypeStats: Record<string, QuestionTypeStat>;
  vipStatus: VipStatus;
  examGoal: { date: string; label: string };
  onUpdateExamGoal: (date: string, label: string) => void;
  studiedDays: string[];
  streakCount: number;
  onToggleStudiedDay: (isoDate: string) => void;
  mistakeCount: number;
  history: AttemptHistoryItem[];
  srsCards: SrsCard[];
  onOpenUnit: (unit: UnitPack) => void;
  onOpenGrammarPack: (pack: GrammarUnitPack) => void;
  onOpenSpeakingPack: (pack: SpeakingUnitPack) => void;
  onRequestVipUnlock: (title: string) => void;
  onOpenImportStudio: () => void;
  onOpenPocketSprint: () => void;
  onOpenSmartMistakeExam: () => void;
  onOpenIrregularDrill: () => void;
  onJumpToSrs: () => void;
  onJumpToTracks: () => void;
}

type FormatFilter = 'all' | 'mock' | 'textbook' | 'extended_topik' | 'mp3';
type StatusFilter =
  | 'all'
  | 'free'
  | 'vip'
  | 'not_started'
  | 'in_progress'
  | 'mastered';
type ScopePill =
  | 'all'
  | 'mock'
  | '1-5'
  | '6-10'
  | 'bonus'
  | 'confusable'
  | 'topik'
  | 'tracks';
type SkillPill =
  | 'all'
  | 'reading'
  | 'listening'
  | 'grammar'
  | 'speaking'
  | 'srs';

interface CatalogCardItem {
  id: string;
  code: string;
  skill: 'reading' | 'listening' | 'grammar' | 'speaking';
  palette: CoverPaletteKey;
  isMock: boolean;
  isBonusPlus?: boolean;
  isTopikSim?: boolean;
  isConfusablePack?: boolean;
  unitNumber: number;
  titleKr: string;
  titleVn: string;
  description: string;
  estimatedMinutes: number;
  questionCount: number;
  questionTags: string[];
  structureNotes: string[];
  isFreeUnit: boolean;
  isLocked: boolean;
  isMastered: boolean;
  hasMp3: boolean;
  bestScore?: number;
  progressPercent: number;
  status: 'not_started' | 'in_progress' | 'completed';
  startTarget?: ExamStartTarget;
  onDirectLaunch: () => void;
}

function getUnitCode(unit: UnitPack): string {
  if (unit?.codeOverride) return unit.codeOverride;
  if (unit?.isMockExam) {
    return unit.skill === 'reading' ? 'MOCK-R3' : 'MOCK-L3';
  }
  const prefix = unit?.skill === 'reading' ? 'KH3-R' : 'KH3-L';
  return `${prefix}${String(unit?.unitNumber ?? 0).padStart(2, '0')}`;
}

function deriveUnitTags(unit: UnitPack): string[] {
  const explicit = Array.isArray(unit?.questionTypes) ? unit.questionTypes : [];
  const tags = new Set<string>(explicit);
  const qs = Array.isArray(unit?.questions) ? unit.questions : [];
  if (qs.some((q) => q?.type === 'cross_pane_match')) tags.add('Kéo thả Tiêu đề');
  if (qs.some((q) => q?.type === 'ox')) tags.add('Đúng/Sai (O/X)');
  if (qs.some((q) => q?.type === 'matrix')) tags.add('Ma trận');
  if (qs.some((q) => q?.type === 'inline_input' || q?.type === 'flow_chart')) {
    tags.add('Điền chỗ trống (㉠/㉡)');
  }
  if (qs.some((q) => q?.type === 'diagram_label' || q?.type === 'summary_drag')) {
    tags.add('Sơ đồ / Bảng');
  }
  if (qs.some((q) => q?.type === 'mcq')) {
    tags.add('Chọn ý chính');
  }
  if (unit?.skill === 'listening') {
    tags.add('Hoàn thành hội thoại');
    if (Array.isArray(unit?.noteSlots) && unit.noteSlots.length > 0) {
      tags.add('Sơ đồ / Bảng');
    }
  }
  if (tags.size === 0) tags.add('Chọn ý chính');
  return Array.from(tags);
}

function computeDaysUntil(isoDate: string): number {
  const target = new Date(isoDate);
  if (Number.isNaN(target.getTime())) return 0;
  const now = new Date();
  const diff = target.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

export const UnitLibrary: React.FC<UnitLibraryProps> = ({
  mode,
  theme,
  units,
  speakingUnits = SPEAKING_UNIT_PACKS,
  progressMap,
  vocabMasteredMap,
  audioMetaMap,
  questionTypeStats,
  vipStatus,
  examGoal,
  onUpdateExamGoal,
  studiedDays,
  streakCount,
  onToggleStudiedDay,
  mistakeCount,
  history,
  onOpenUnit,
  onOpenGrammarPack,
  onOpenSpeakingPack,
  onRequestVipUnlock,
  onOpenImportStudio,
  onOpenPocketSprint,
  onOpenSmartMistakeExam,
  onOpenIrregularDrill,
  onJumpToSrs,
  onJumpToTracks,
}) => {
  const [query, setQuery] = useState('');
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [scopePill, setScopePill] = useState<ScopePill>('all');
  const [skillPill, setSkillPill] = useState<SkillPill>('all');
  const [selectedQTypes, setSelectedQTypes] = useState<string[]>([]);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const [editingGoal, setEditingGoal] = useState(false);
  const [draftDate, setDraftDate] = useState(examGoal.date);
  const [startTarget, setStartTarget] = useState<ExamStartTarget | null>(null);

  const safeUnits = Array.isArray(units) ? units : [];
  const safeSpeaking = Array.isArray(speakingUnits) ? speakingUnits : [];
  const safeProgress = progressMap ?? {};
  const safeMastered = vocabMasteredMap ?? {};
  const safeAudioMeta = audioMetaMap ?? {};
  const safeHistory = Array.isArray(history) ? history : [];

  const isSlate = theme === 'slate';
  const hasVip = vipStatus?.tier !== 'free';
  const hasElite = vipStatus?.tier === 'vip_elite';

  const mockReading = safeUnits.find((u) => u?.isMockExam && u?.skill === 'reading');
  const mockListening = safeUnits.find(
    (u) => u?.isMockExam && u?.skill === 'listening',
  );
  const readingUnits = useMemo(
    () =>
      safeUnits
        .filter((u) => u?.skill === 'reading' && !u?.isMockExam)
        .sort((a, b) => {
          const rankA = a.isTopikSim ? 2 : a.isBonusPlus ? 1 : 0;
          const rankB = b.isTopikSim ? 2 : b.isBonusPlus ? 1 : 0;
          if (rankA !== rankB) return rankA - rankB;
          return (a.unitNumber ?? 0) - (b.unitNumber ?? 0);
        }),
    [safeUnits],
  );
  const listeningUnits = useMemo(
    () =>
      safeUnits
        .filter((u) => u?.skill === 'listening' && !u?.isMockExam)
        .sort((a, b) => (a.unitNumber ?? 0) - (b.unitNumber ?? 0)),
    [safeUnits],
  );

  // Build Complete Unified v6.0 Catalog
  const allCatalogCards: CatalogCardItem[] = useMemo(() => {
    const items: CatalogCardItem[] = [];

    const calcPct = (id: string, totalQ: number): number => {
      const p = safeProgress[id];
      if (!p) return 0;
      if (p.status === 'completed') return 100;
      const answered = Object.keys(p.answers || {}).length;
      return totalQ > 0 ? Math.min(99, Math.round((answered / totalQ) * 100)) : 0;
    };

    // 1. Flagship Mocks (3 Royal Gold Covers)
    if (mockReading) {
      const totalQ = mockReading.questions?.length ?? 15;
      const isLocked = !hasElite;
      items.push({
        id: mockReading.id,
        code: 'MOCK-R3',
        skill: 'reading',
        palette: 'gold',
        isMock: true,
        unitNumber: 0,
        titleKr: mockReading.titleKr,
        titleVn: mockReading.titleVn,
        description:
          'Đề thi chuẩn Đọc 3 Kyunghee · Dịch song ngữ tự động · Giải thích 4 lớp & dẫn chứng 1 chạm',
        estimatedMinutes: mockReading.estimatedMinutes ?? 30,
        questionCount: totalQ,
        questionTags: deriveUnitTags(mockReading),
        structureNotes: [
          'Kéo thả tiêu đề đoạn văn xuyên cột [14]–[15]',
          'Bản dịch song ngữ & Soi Ngữ pháp X-Ray sau nộp bài',
          'Vòng lặp Chốt Từ vựng 3 bước mở khóa ✓ MASTERED',
        ],
        isFreeUnit: false,
        isLocked,
        isMastered: (safeMastered[mockReading.id] ?? 0) >= 80,
        hasMp3: false,
        bestScore: safeProgress[mockReading.id]?.bestScore,
        progressPercent: calcPct(mockReading.id, totalQ),
        status: safeProgress[mockReading.id]?.status ?? 'not_started',
        startTarget: { kind: 'unit', unit: mockReading, code: 'MOCK-R3', isLocked },
        onDirectLaunch: () =>
          setStartTarget({ kind: 'unit', unit: mockReading, code: 'MOCK-R3', isLocked }),
      });
    }

    if (mockListening) {
      const totalQ = mockListening.questions?.length ?? 15;
      const isLocked = !hasElite;
      const hasMp3 = Boolean(
        safeAudioMeta[`unit:${mockListening.id}`] ||
          (mockListening.trackNumber &&
            safeAudioMeta[`track:${mockListening.trackNumber}`]),
      );
      items.push({
        id: mockListening.id,
        code: 'MOCK-L3',
        skill: 'listening',
        palette: 'gold',
        isMock: true,
        unitNumber: 0,
        titleKr: mockListening.titleKr,
        titleVn: mockListening.titleVn,
        description:
          'Đề thi chuẩn Nghe 3 Full Audio · Chép chính tả thông minh · Tua đúng đoạn dẫn chứng',
        estimatedMinutes: mockListening.estimatedMinutes ?? 25,
        questionCount: totalQ,
        questionTags: deriveUnitTags(mockListening),
        structureNotes: [
          'Trình phát Audio A–B Loop + tốc độ 0.75x–1.25x',
          'Chép chính tả thông minh (Smart Cloze Dictation)',
          'Chấm dẫn chứng âm thanh song ngữ Hàn–Việt',
        ],
        isFreeUnit: false,
        isLocked,
        isMastered: (safeMastered[mockListening.id] ?? 0) >= 80,
        hasMp3,
        bestScore: safeProgress[mockListening.id]?.bestScore,
        progressPercent: calcPct(mockListening.id, totalQ),
        status: safeProgress[mockListening.id]?.status ?? 'not_started',
        startTarget: { kind: 'unit', unit: mockListening, code: 'MOCK-L3', isLocked },
        onDirectLaunch: () =>
          setStartTarget({ kind: 'unit', unit: mockListening, code: 'MOCK-L3', isLocked }),
      });
    }

    {
      const totalQ = GRAMMAR_MOCK_PACK.questions?.length ?? 25;
      const isLocked = !hasElite;
      items.push({
        id: GRAMMAR_MOCK_PACK.id,
        code: 'MOCK-G3',
        skill: 'grammar',
        palette: 'gold',
        isMock: true,
        unitNumber: 0,
        titleKr: GRAMMAR_MOCK_PACK.titleKr,
        titleVn: GRAMMAR_MOCK_PACK.titleVn,
        description:
          'Đề chuyên sâu Ngữ pháp 3+ · Điền chỗ trống [ ㉠ ] [ ㉡ ] · Hoàn thành hội thoại A–B · Tìm câu sai',
        estimatedMinutes: GRAMMAR_MOCK_PACK.estimatedMinutes ?? 25,
        questionCount: totalQ,
        questionTags: ['Điền chỗ trống (㉠/㉡)', 'Hội thoại', 'Ma trận'],
        structureNotes: [
          'Phủ toàn bộ 28 cấu trúc trọng tâm 1과–10과',
          'Ô trống tương tác kéo thả xuyên cột',
          'Giải thích 4 lớp kèm phân biệt cặp dễ nhầm',
        ],
        isFreeUnit: false,
        isLocked,
        isMastered: (safeMastered[GRAMMAR_MOCK_PACK.id] ?? 0) >= 80,
        hasMp3: false,
        bestScore: safeProgress[GRAMMAR_MOCK_PACK.id]?.bestScore,
        progressPercent: calcPct(GRAMMAR_MOCK_PACK.id, totalQ),
        status: safeProgress[GRAMMAR_MOCK_PACK.id]?.status ?? 'not_started',
        startTarget: { kind: 'grammar', pack: GRAMMAR_MOCK_PACK, code: 'MOCK-G3', isLocked },
        onDirectLaunch: () =>
          setStartTarget({
            kind: 'grammar',
            pack: GRAMMAR_MOCK_PACK,
            code: 'MOCK-G3',
            isLocked,
          }),
      });
    }

    // 2. Reading 3+ (10 Textbook + 5 Extra + 6 Bonus Extended + 2 TOPIK II Sim)
    for (const u of readingUnits) {
      const code = getUnitCode(u);
      const totalQ = u.questions?.length ?? 0;
      const isSpecialReading = Boolean(u.isBonusPlus || u.isTopikSim);
      const isFreeUnit =
        Boolean(u.isFreeOverride) ||
        isSpecialReading ||
        u.unitNumber <= 3 ||
        u.unitNumber >= 11;
      const isLocked = !isFreeUnit && !hasVip;
      const prog = safeProgress[u.id];
      items.push({
        id: u.id,
        code,
        skill: 'reading',
        palette: isSpecialReading ? 'silverBlue' : 'sapphire',
        isMock: false,
        isBonusPlus: u.isBonusPlus,
        isTopikSim: u.isTopikSim,
        unitNumber: u.unitNumber,
        titleKr: u.titleKr,
        titleVn: u.titleVn,
        description: `${u.titleVn} · Dịch song ngữ tự động · Soi Ngữ pháp X-Ray & Chốt từ vựng 3 bước`,
        estimatedMinutes: u.estimatedMinutes ?? 15,
        questionCount: totalQ,
        questionTags: deriveUnitTags(u),
        structureNotes: [
          u.isTopikSim
            ? 'Mô phỏng chuẩn TOPIK II Trung cấp (Tiêu đề báo · Sắp xếp câu · Điền (㉠))'
            : u.isBonusPlus
              ? `Bài đọc mở rộng ${u.unitNumber}과+ rèn phản xạ gặp đề lạ`
              : `${u.paragraphs?.length ?? 2} đoạn văn chuẩn giáo trình Kyunghee 3`,
          `${totalQ} câu hỏi (${deriveUnitTags(u).slice(0, 3).join(' · ')})`,
          'Bản dịch song ngữ + Soi Ngữ pháp + Mẹo biến âm sau nộp bài',
        ],
        isFreeUnit,
        isLocked,
        isMastered: (safeMastered[u.id] ?? 0) >= 80,
        hasMp3: false,
        bestScore: prog?.bestScore,
        progressPercent: calcPct(u.id, totalQ),
        status: prog?.status ?? 'not_started',
        startTarget: { kind: 'unit', unit: u, code, isLocked },
        onDirectLaunch: () =>
          isLocked
            ? onRequestVipUnlock(`${code} · ${u.titleKr}`)
            : onOpenUnit(u),
      });
    }

    // 3. Listening 3 (10 Textbook + 5 Extra)
    for (const u of listeningUnits) {
      const code = getUnitCode(u);
      const totalQ = u.questions?.length ?? 0;
      const isFreeUnit =
        Boolean(u.isFreeOverride) || u.unitNumber <= 3 || u.unitNumber >= 11;
      const isLocked = !isFreeUnit && !hasVip;
      const prog = safeProgress[u.id];
      const hasMp3 = Boolean(
        safeAudioMeta[`unit:${u.id}`] ||
          (u.trackNumber && safeAudioMeta[`track:${u.trackNumber}`]),
      );
      items.push({
        id: u.id,
        code,
        skill: 'listening',
        palette: 'emerald',
        isMock: false,
        unitNumber: u.unitNumber,
        titleKr: u.titleKr,
        titleVn: u.titleVn,
        description: `${u.titleVn} · Phiếu ghi chú kéo thả · Chép chính tả thông minh & nhảy đoạn Audio`,
        estimatedMinutes: u.estimatedMinutes ?? 15,
        questionCount: totalQ,
        questionTags: deriveUnitTags(u),
        structureNotes: [
          u.trackNumber
            ? `Audio mặc định: Track ${u.trackNumber}.mp3 (hoặc TTS ko-KR)`
            : 'Hỗ trợ Audio MP3 / TTS',
          `${u.transcript?.length ?? 4} lượt thoại song ngữ + Chép chính tả phím Tab`,
          'Nhảy đoạn dẫn chứng + Vòng lặp chốt từ vựng 3 bước',
        ],
        isFreeUnit,
        isLocked,
        isMastered: (safeMastered[u.id] ?? 0) >= 80,
        hasMp3,
        bestScore: prog?.bestScore,
        progressPercent: calcPct(u.id, totalQ),
        status: prog?.status ?? 'not_started',
        startTarget: { kind: 'unit', unit: u, code, isLocked },
        onDirectLaunch: () =>
          isLocked
            ? onRequestVipUnlock(`${code} · ${u.titleKr}`)
            : onOpenUnit(u),
      });
    }

    // 4. Grammar 3+ (10 Textbook + 5 Extra + 2 Confusable Pairs Mastery Packs)
    for (const gp of GRAMMAR_UNIT_PACKS) {
      const totalQ = gp.questions?.length ?? 0;
      const isFreeUnit =
        Boolean(gp.isFreeOverride) ||
        Boolean(gp.isConfusablePack) ||
        gp.unitNumber <= 3 ||
        gp.unitNumber >= 11;
      const isLocked = !isFreeUnit && !hasVip;
      const prog = safeProgress[gp.id];
      items.push({
        id: gp.id,
        code: gp.code,
        skill: 'grammar',
        palette: 'violet',
        isMock: false,
        isConfusablePack: gp.isConfusablePack,
        unitNumber: gp.unitNumber,
        titleKr: gp.titleKr,
        titleVn: gp.titleVn,
        description: `${gp.titleVn} · Phòng thi 2 cột kéo được · Điền ô trống [ ㉠ ] [ ㉡ ]`,
        estimatedMinutes: gp.estimatedMinutes ?? 15,
        questionCount: totalQ,
        questionTags: [
          'Điền chỗ trống (㉠/㉡)',
          'Hoàn thành hội thoại',
          'Tìm lỗi sai Ngữ pháp',
        ],
        structureNotes: [
          gp.isConfusablePack
            ? 'Bộ chuyên sâu bóc tách các cặp ngữ pháp hay bẫy nhất'
            : `${gp.patterns?.length ?? 3} cấu trúc ngữ pháp cốt lõi`,
          `${gp.contextBlanks?.length ?? 2} ô trống tương tác xuyên cột`,
          'Giải thích 4 lớp & Vòng lặp chốt từ vựng 3 bước',
        ],
        isFreeUnit,
        isLocked,
        isMastered: (safeMastered[gp.id] ?? 0) >= 80,
        hasMp3: false,
        bestScore: prog?.bestScore,
        progressPercent: calcPct(gp.id, totalQ),
        status: prog?.status ?? 'not_started',
        startTarget: { kind: 'grammar', pack: gp, code: gp.code, isLocked },
        onDirectLaunch: () =>
          isLocked
            ? onRequestVipUnlock(`${gp.code} · ${gp.titleKr}`)
            : onOpenGrammarPack(gp),
      });
    }

    // 5. Speaking 3 (5 Units)
    for (const sp of safeSpeaking) {
      const totalTasks = sp.part1.length + 1 + sp.part3.length;
      const prog = safeProgress[sp.id];
      const isLocked = !sp.isFree && !hasVip;
      items.push({
        id: sp.id,
        code: sp.code,
        skill: 'speaking',
        palette: 'rose',
        isMock: false,
        unitNumber: sp.unitNumber,
        titleKr: sp.titleKr,
        titleVn: sp.titleVn,
        description: `${sp.titleVn} · Phỏng vấn ngắn · Cue Card 01:00/02:00 + Ghi âm trực tiếp · Thảo luận`,
        estimatedMinutes: sp.estimatedMinutes,
        questionCount: totalTasks,
        questionTags: ['Hoàn thành hội thoại', 'Cue Card', 'Ghi âm'],
        structureNotes: [
          `Phần 1: ${sp.part1.length} câu hỏi phỏng vấn ngắn + giọng mẫu ko-KR`,
          'Phần 2: Cue Card (01:00 chuẩn bị · 02:00 nói + MediaRecorder)',
          `Phần 3: ${sp.part3.length} câu thảo luận mở rộng + dàn ý song ngữ`,
        ],
        isFreeUnit: sp.isFree,
        isLocked,
        isMastered: prog?.status === 'completed',
        hasMp3: false,
        bestScore: prog?.bestScore,
        progressPercent: prog?.status === 'completed' ? 100 : prog ? 50 : 0,
        status: prog?.status ?? 'not_started',
        onDirectLaunch: () =>
          isLocked
            ? onRequestVipUnlock(`${sp.code} · ${sp.titleKr}`)
            : onOpenSpeakingPack(sp),
      });
    }

    return items;
  }, [
    mockReading,
    mockListening,
    safeSpeaking,
    readingUnits,
    listeningUnits,
    safeProgress,
    safeMastered,
    safeAudioMeta,
    hasVip,
    hasElite,
    onOpenUnit,
    onOpenGrammarPack,
    onOpenSpeakingPack,
    onRequestVipUnlock,
  ]);

  // KPI & Mastery Strip calculations
  const totalExams = allCatalogCards.length;
  const completedCount = allCatalogCards.filter((c) => c.status === 'completed').length;
  const inProgressCount = allCatalogCards.filter((c) => c.status === 'in_progress').length;
  const masteredTotalCount = allCatalogCards.filter((c) => c.isMastered).length;
  const touchedCount = completedCount + inProgressCount;
  const completionPct =
    totalExams > 0 ? Math.round((completedCount / totalExams) * 100) : 0;

  const totalQuestionsPracticed = useMemo(() => {
    const fromHistory = safeHistory.reduce((acc, h) => acc + (h?.total ?? 0), 0);
    const fromInProgress = Object.values(safeProgress).reduce(
      (acc, p) => acc + (p?.submitted ? 0 : Object.keys(p?.answers || {}).length),
      0,
    );
    return fromHistory + fromInProgress;
  }, [safeHistory, safeProgress]);

  const avgAccuracy =
    safeHistory.length > 0
      ? Math.round(
          safeHistory.reduce((acc, h) => acc + (h?.scorePercent ?? 0), 0) /
            safeHistory.length,
        )
      : null;

  const totalStudyMinutes = Math.max(
    0,
    Math.round(
      safeHistory.reduce((acc, h) => acc + (h?.durationSec ?? 0), 0) / 60,
    ),
  );

  const daysUntilExam = computeDaysUntil(examGoal.date);

  const readDone = allCatalogCards.filter(
    (c) => c.skill === 'reading' && !c.isMock && c.status === 'completed',
  ).length;
  const listenDone = allCatalogCards.filter(
    (c) => c.skill === 'listening' && !c.isMock && c.status === 'completed',
  ).length;
  const gramDone = allCatalogCards.filter(
    (c) => c.skill === 'grammar' && !c.isMock && c.status === 'completed',
  ).length;
  const speakDone = allCatalogCards.filter(
    (c) => c.skill === 'speaking' && c.status === 'completed',
  ).length;
  const mockDone = allCatalogCards.filter(
    (c) => c.isMock && c.status === 'completed',
  ).length;

  // Apply Sidebar Filters
  const effectiveSkill: SkillPill =
    mode === 'reading'
      ? 'reading'
      : mode === 'listening'
        ? 'listening'
        : mode === 'speaking'
          ? 'speaking'
          : skillPill;

  const filteredCards = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allCatalogCards.filter((card) => {
      // Format dropdown
      if (formatFilter === 'mock' && !card.isMock) return false;
      if (formatFilter === 'textbook') {
        if (
          card.isMock ||
          card.isBonusPlus ||
          card.isTopikSim ||
          card.isConfusablePack ||
          card.unitNumber < 1 ||
          card.unitNumber > 10
        ) {
          return false;
        }
      }
      if (formatFilter === 'extended_topik') {
        const isExt =
          Boolean(card.isBonusPlus) ||
          Boolean(card.isTopikSim) ||
          Boolean(card.isConfusablePack) ||
          (!card.isMock && card.unitNumber >= 11);
        if (!isExt) return false;
      }
      if (formatFilter === 'mp3' && card.skill !== 'listening') return false;

      // Skill pill (Axis 2)
      if (effectiveSkill !== 'all' && effectiveSkill !== 'srs' && card.skill !== effectiveSkill) {
        return false;
      }

      // Status dropdown
      if (statusFilter === 'not_started' && card.status !== 'not_started') return false;
      if (statusFilter === 'in_progress' && card.status !== 'in_progress') return false;
      if (statusFilter === 'mastered' && !card.isMastered) return false;
      if (statusFilter === 'free' && !card.isFreeUnit) return false;
      if (statusFilter === 'vip' && card.isFreeUnit) return false;

      // Scope / Source pill (Axis 1)
      if (scopePill === 'mock' && !card.isMock) return false;
      if (scopePill === '1-5') {
        if (
          card.isMock ||
          card.isBonusPlus ||
          card.isTopikSim ||
          card.isConfusablePack ||
          card.unitNumber < 1 ||
          card.unitNumber > 5
        ) {
          return false;
        }
      }
      if (scopePill === '6-10') {
        if (
          card.isMock ||
          card.isBonusPlus ||
          card.isTopikSim ||
          card.isConfusablePack ||
          card.unitNumber < 6 ||
          card.unitNumber > 10
        ) {
          return false;
        }
      }
      if (scopePill === 'bonus') {
        const isBonusCard =
          Boolean(card.isBonusPlus) ||
          (!card.isMock &&
            !card.isTopikSim &&
            !card.isConfusablePack &&
            card.unitNumber >= 11);
        if (!isBonusCard) return false;
      }
      if (scopePill === 'topik' && !card.isTopikSim) return false;
      if (scopePill === 'confusable' && !card.isConfusablePack) return false;

      // Question Type chips (Axis 3, OR match)
      if (selectedQTypes.length > 0) {
        const hasMatch = selectedQTypes.some((qt) => card.questionTags.includes(qt));
        if (!hasMatch) return false;
      }

      // Search text
      if (q) {
        const hay =
          `${card.code} ${card.titleKr} ${card.titleVn} ${card.description} ${card.unitNumber}과 ${card.questionTags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }, [
    allCatalogCards,
    formatFilter,
    effectiveSkill,
    statusFilter,
    scopePill,
    selectedQTypes,
    query,
  ]);

  const hasActiveFilters = Boolean(
    query.trim() ||
      formatFilter !== 'all' ||
      statusFilter !== 'all' ||
      scopePill !== 'all' ||
      skillPill !== 'all' ||
      selectedQTypes.length > 0,
  );

  const toggleQType = (chip: string) => {
    setSelectedQTypes((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip],
    );
  };

  const resetAllFilters = () => {
    setQuery('');
    setFormatFilter('all');
    setStatusFilter('all');
    setScopePill('all');
    setSkillPill('all');
    setSelectedQTypes([]);
  };

  const surfaceCard = isSlate
    ? 'border-[#252F48] bg-[#131826] shadow-[0_12px_32px_-12px_rgba(0,0,0,0.45)]'
    : 'border-slate-200/80 bg-white shadow-[0_12px_32px_-12px_rgba(30,27,75,0.10)]';

  const getSkillIcon = (skill: CatalogCardItem['skill']) => {
    if (skill === 'listening') return <Headphones className="h-4 w-4 text-white" />;
    if (skill === 'grammar') return <ClipboardCheck className="h-4 w-4 text-white" />;
    if (skill === 'speaking') return <Mic className="h-4 w-4 text-white" />;
    return <BookOpen className="h-4 w-4 text-white" />;
  };

  const getSkillLabel = (card: CatalogCardItem) => {
    if (card.isMock) return 'ĐỀ TỔNG HỢP';
    if (card.isTopikSim) return 'TOPIK II SIM';
    if (card.isBonusPlus) return '읽기 3+ BONUS';
    if (card.isConfusablePack) return '혼동 문법 3+';
    if (card.skill === 'reading') return '읽기 3+';
    if (card.skill === 'listening') return '듣기 3';
    if (card.skill === 'grammar') return '문법 3+';
    return '말하기 3';
  };

  return (
    <div className="mx-auto max-w-[1400px] space-y-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      {/* TOP ARCHITECTURAL HERO BANNER (Porcelain Glass + Hanok Lattice + Mini Study Calendar) */}
      {mode === 'library' && (
        <ArchitecturalHeroBanner
          examGoal={examGoal}
          onUpdateExamGoal={onUpdateExamGoal}
          studiedDays={studiedDays}
          streakCount={streakCount}
          onToggleStudiedDay={onToggleStudiedDay}
          mistakeCount={mistakeCount}
          onOpenPocketSprint={onOpenPocketSprint}
          onOpenSmartMistakeExam={onOpenSmartMistakeExam}
        />
      )}

      {/* TOP COMMAND & PROGRESS STRIP (5 KPI Cards + Full-Width Mastery Progress Bar) */}
      <section aria-label="Thống kê tiến độ ôn thi Kyunghee 3" className="space-y-3.5">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {/* KPI 1 */}
          <div className={`rounded-2xl border px-4 py-3 ${surfaceCard}`}>
            <div className="text-[11px] font-semibold text-[#64748B]">
              Tiến độ hoàn thành
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-mono text-2xl font-extrabold text-[#4F46E5]">
                <AnimatedCounter value={completionPct} suffix="%" />
              </span>
              <span className="text-[11px] font-medium text-[#64748B]">
                {completedCount}/{totalExams} đề · {masteredTotalCount} Mastered
              </span>
            </div>
          </div>

          {/* KPI 2 */}
          <div className={`rounded-2xl border px-4 py-3 ${surfaceCard}`}>
            <div className="text-[11px] font-semibold text-[#64748B]">
              Đề đã / đang chạm
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span
                className={`font-mono text-2xl font-extrabold ${
                  isSlate ? 'text-white' : 'text-[#0F172A]'
                }`}
              >
                {touchedCount}/{totalExams}
              </span>
              <span className="text-[11px] font-medium text-amber-600">
                {inProgressCount} làm dở
              </span>
            </div>
          </div>

          {/* KPI 3 */}
          <div className={`rounded-2xl border px-4 py-3 ${surfaceCard}`}>
            <div className="text-[11px] font-semibold text-[#64748B]">
              Lượt câu đã luyện
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-mono text-2xl font-extrabold text-emerald-600">
                <AnimatedCounter value={totalQuestionsPracticed} />
              </span>
              <span className="text-[11px] font-medium text-[#64748B]">câu</span>
            </div>
          </div>

          {/* KPI 4 */}
          <div className={`rounded-2xl border px-4 py-3 ${surfaceCard}`}>
            <div className="text-[11px] font-semibold text-[#64748B]">
              Độ chính xác TB
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-mono text-2xl font-extrabold text-sky-600">
                {avgAccuracy !== null ? (
                  <AnimatedCounter value={avgAccuracy} suffix="%" />
                ) : (
                  '—'
                )}
              </span>
              <span className="text-[11px] font-medium text-[#64748B]">
                {safeHistory.length} lượt thi
              </span>
            </div>
          </div>

          {/* KPI 5: Study Time + Compact Exam Countdown */}
          <div
            className={`col-span-2 rounded-2xl border px-4 py-3 sm:col-span-1 ${surfaceCard}`}
          >
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#64748B]">
              <span>Tổng thời gian ôn</span>
              <button
                type="button"
                onClick={() => {
                  setDraftDate(examGoal.date);
                  setEditingGoal((prev) => !prev);
                }}
                className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-[#4F46E5] hover:underline"
                title="Chỉnh ngày thi Kyunghee 3"
              >
                <Calendar className="h-3 w-3" />
                D-{daysUntilExam}
              </button>
            </div>
            {editingGoal ? (
              <div className="mt-1.5 flex items-center gap-1.5">
                <input
                  type="date"
                  value={draftDate}
                  onChange={(e) => setDraftDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-1.5 py-0.5 text-[11px] text-slate-900"
                />
                <button
                  type="button"
                  onClick={() => {
                    onUpdateExamGoal(draftDate, examGoal.label);
                    setEditingGoal(false);
                  }}
                  className="rounded-lg bg-[#4F46E5] px-2 py-1 text-[10px] font-bold text-white"
                >
                  Lưu
                </button>
              </div>
            ) : (
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-mono text-2xl font-extrabold text-violet-600">
                  <AnimatedCounter value={totalStudyMinutes} />
                </span>
                <span className="text-[11px] font-medium text-[#64748B]">
                  phút · Kỳ thi KH3
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Full-Width Mastery Progress Bar Strip */}
        <div className={`rounded-2xl border px-5 py-3.5 ${surfaceCard}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#4F46E5]" />
              <span
                className={`font-bold ${isSlate ? 'text-white' : 'text-[#0F172A]'}`}
              >
                Tiến độ chinh phục Kyunghee 3
              </span>
              <span className="font-mono text-xs font-extrabold text-[#4F46E5]">
                {completionPct}%
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[#64748B]">
              <span>
                Đọc 3+ <strong className="text-indigo-600">({readDone}/{readingUnits.length})</strong>
              </span>
              <span>·</span>
              <span>
                Nghe 3 <strong className="text-emerald-600">({listenDone}/{listeningUnits.length})</strong>
              </span>
              <span>·</span>
              <span>
                Ngữ pháp 3+ <strong className="text-violet-600">({gramDone}/{GRAMMAR_UNIT_PACKS.length})</strong>
              </span>
              <span>·</span>
              <span>
                Nói 3 <strong className="text-rose-600">({speakDone}/{safeSpeaking.length})</strong>
              </span>
              <span>·</span>
              <span>
                Đề Tổng hợp <strong className="text-amber-600">({mockDone}/3)</strong>
              </span>
            </div>
          </div>

          <div
            className={`mt-2.5 h-2 w-full overflow-hidden rounded-full ${
              isSlate ? 'bg-[#1B2234]' : 'bg-slate-100'
            }`}
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.max(completionPct, 2)}%` }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-[#4F46E5] via-sky-500 to-amber-500"
            />
          </div>
        </div>
      </section>

      {/* MOBILE (< lg) 3-AXIS FILTER DRAWER TRIGGER */}
      <div className="flex items-center justify-between lg:hidden">
        <button
          id="btn-mobile-filter-drawer"
          type="button"
          onClick={() => setMobileFilterOpen(true)}
          className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold shadow-xs transition-colors ${
            isSlate
              ? 'border-[#252F48] bg-[#131826] text-white'
              : 'border-slate-200 bg-white text-[#0F172A]'
          }`}
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#4F46E5]" />
          <span>
            Bộ lọc 3 trục ({filteredCards.length}/{allCatalogCards.length})
          </span>
          {hasActiveFilters && (
            <span className="h-2 w-2 rounded-full bg-[#4F46E5]" />
          )}
        </button>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#4F46E5] hover:bg-indigo-50"
          >
            <RotateCcw className="h-3 w-3" />
            Đặt lại
          </button>
        )}
      </div>

      {/* 2-COLUMN CATALOG BODY (Left Sticky Sidebar 300px + Right 3-Column Holographic Cover Grid) */}
      <section
        id="exam-catalog-body"
        aria-label="Kho đề thi Kyunghee 3"
        className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[300px_1fr]"
      >
        {/* SHARED SIDEBAR FILTER CONTENT HELPER */}
        {(() => {
          const renderFilterSidebarContent = (isDrawer: boolean) => (
            <div className="space-y-4">
              {/* Header: Logo 경희3 + Kho đề thi + Bộ lọc thông minh 3 trục + {filtered}/{total} */}
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-[#252F48]">
                <div className="flex items-center gap-2.5">
                  <KPeakKoreanLogo compact isDark={isSlate} />
                  <div className="min-w-0">
                    <h2
                      className={`text-sm leading-tight font-extrabold ${
                        isSlate ? 'text-white' : 'text-[#0F172A]'
                      }`}
                    >
                      Kho đề thi
                    </h2>
                    <p className="text-[10.5px] font-medium text-[#64748B]">
                      Bộ lọc thông minh 3 trục
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span
                    data-testid="sidebar-filtered-counter"
                    className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-[#4F46E5] dark:bg-indigo-950 dark:text-indigo-200"
                  >
                    {filteredCards.length}/{allCatalogCards.length}
                  </span>
                  {isDrawer && (
                    <button
                      type="button"
                      onClick={() => setMobileFilterOpen(false)}
                      aria-label="Đóng bộ lọc"
                      className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Search Input */}
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  id={isDrawer ? 'mobile-sidebar-search-input' : 'sidebar-search-input'}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tìm tên bài, 1과–10과, ngữ pháp, Track..."
                  className={`w-full rounded-xl border py-2 pr-14 pl-8 text-xs focus:border-[#4F46E5] focus:outline-none ${
                    isSlate
                      ? 'border-[#252F48] bg-[#0B0E17] text-white placeholder:text-slate-500'
                      : 'border-slate-200 bg-[#F7F8FC] text-slate-900 placeholder:text-slate-400'
                  }`}
                />
                <kbd className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 rounded bg-white px-1.5 py-0.5 font-mono text-[9px] font-semibold text-slate-400 ring-1 ring-slate-200">
                  Ctrl K
                </kbd>
              </div>

              {/* 2 Side-by-Side Dropdowns: ĐỊNH DẠNG & TRẠNG THÁI */}
              <div className="grid grid-cols-2 gap-2">
                <label className="block space-y-1">
                  <span className="text-[10px] font-bold tracking-wider text-[#64748B] uppercase">
                    ĐỊNH DẠNG
                  </span>
                  <select
                    id={isDrawer ? 'mobile-filter-format' : 'sidebar-filter-format'}
                    value={formatFilter}
                    onChange={(e) => {
                      const val = e.target.value as FormatFilter;
                      setFormatFilter(val);
                    }}
                    className={`w-full rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold focus:border-[#4F46E5] focus:outline-none ${
                      isSlate
                        ? 'border-[#252F48] bg-[#0B0E17] text-slate-100'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    <option value="all">Tất cả</option>
                    <option value="mock">Đề thi chuẩn (Full)</option>
                    <option value="textbook">Bài theo sách (1과–10과)</option>
                    <option value="extended_topik">Đọc mở rộng / TOPIK II</option>
                    <option value="mp3">Full Audio 160 Tracks</option>
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-[10px] font-bold tracking-wider text-[#64748B] uppercase">
                    TRẠNG THÁI
                  </span>
                  <select
                    id={isDrawer ? 'mobile-filter-status' : 'sidebar-filter-status'}
                    value={statusFilter}
                    onChange={(e) =>
                      setStatusFilter(e.target.value as StatusFilter)
                    }
                    className={`w-full rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold focus:border-[#4F46E5] focus:outline-none ${
                      isSlate
                        ? 'border-[#252F48] bg-[#0B0E17] text-slate-100'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    <option value="all">Tất cả</option>
                    <option value="free">Miễn phí</option>
                    <option value="vip">VIP</option>
                    <option value="not_started">Chưa làm</option>
                    <option value="in_progress">Đang làm dở</option>
                    <option value="mastered">✓ Mastered</option>
                  </select>
                </label>
              </div>

              {/* TRỤC 1 — BỘ ĐỀ / PHẠM VI (Active: Royal Indigo #4F46E5) */}
              <div className="space-y-1.5">
                <div className="text-[10px] font-bold tracking-wider text-[#64748B] uppercase">
                  Trục 1 · BỘ ĐỀ / PHẠM VI
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: 'all', label: 'Tất cả' },
                      { id: 'mock', label: 'Đề Tổng hợp (Mock)' },
                      { id: '1-5', label: 'Bài 1–5 (1과–5과)' },
                      { id: '6-10', label: 'Bài 6–10 (6과–10과)' },
                      { id: 'bonus', label: 'Đọc mở rộng Bonus' },
                      { id: 'confusable', label: 'Cặp ngữ pháp dễ nhầm' },
                      { id: 'topik', label: 'TOPIK II' },
                      { id: 'tracks', label: 'Kho 160 Track MP3' },
                    ] as { id: ScopePill; label: string }[]
                  ).map((pill) => {
                    const active = scopePill === pill.id;
                    return (
                      <button
                        key={pill.id}
                        id={isDrawer ? undefined : `sidebar-scope-${pill.id}`}
                        type="button"
                        onClick={() => {
                          if (pill.id === 'tracks') {
                            setMobileFilterOpen(false);
                            onJumpToTracks();
                          } else {
                            setScopePill(pill.id);
                          }
                        }}
                        className={`kr-text rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                          active
                            ? 'bg-[#4F46E5] text-white shadow-xs'
                            : isSlate
                              ? 'bg-[#1B2234] text-slate-300 hover:bg-[#252F48]'
                              : 'bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-[#4F46E5]'
                        }`}
                      >
                        {pill.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* TRỤC 2 — KỸ NĂNG (Active: Deep Navy + Warm Gold in Light / Indigo in Dark) */}
              <div className="space-y-1.5">
                <div className="text-[10px] font-bold tracking-wider text-[#64748B] uppercase">
                  Trục 2 · KỸ NĂNG
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: 'all', label: 'Tất cả phần' },
                      { id: 'reading', label: '📖 Đọc 3' },
                      { id: 'listening', label: '🎧 Nghe 3' },
                      { id: 'grammar', label: '📐 Ngữ pháp 3' },
                      { id: 'speaking', label: '🎙️ Nói 3' },
                      { id: 'srs', label: '🗂️ Từ vựng SRS' },
                    ] as { id: SkillPill; label: string }[]
                  ).map((pill) => {
                    const active = effectiveSkill === pill.id;
                    return (
                      <button
                        key={pill.id}
                        id={isDrawer ? undefined : `sidebar-skill-${pill.id}`}
                        type="button"
                        onClick={() => {
                          if (pill.id === 'srs') {
                            setMobileFilterOpen(false);
                            onJumpToSrs();
                          } else {
                            setSkillPill(pill.id);
                          }
                        }}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                          active
                            ? isSlate
                              ? 'bg-[#6366F1] text-white shadow-xs'
                              : 'bg-[#1E1B4B] text-[#FDE68A] shadow-xs'
                            : isSlate
                              ? 'bg-[#1B2234] text-slate-300 hover:bg-[#252F48]'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                        }`}
                      >
                        {pill.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* TRỤC 3 — DẠNG CÂU HỎI (With Auto Orange Weakness Dot) */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-wider text-[#64748B] uppercase">
                    Trục 3 · DẠNG CÂU HỎI
                  </span>
                  <span className="inline-flex items-center gap-1 text-[9.5px] font-semibold text-orange-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                    Nên luyện thêm
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {ALL_AXIS3_QUESTION_TYPES.map((chip) => {
                    const active = selectedQTypes.includes(chip);
                    const weak = isWeakQuestionType(questionTypeStats, chip);
                    return (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => toggleQType(chip)}
                        title={
                          weak
                            ? 'Tỷ lệ đúng lịch sử < 65% — Nên luyện thêm dạng bài này'
                            : undefined
                        }
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[10.5px] font-semibold transition-colors ${
                          active
                            ? 'border-[#4F46E5] bg-indigo-50 text-[#4F46E5] dark:bg-indigo-950/60 dark:text-indigo-200'
                            : weak
                              ? isSlate
                                ? 'border-orange-500/40 bg-orange-950/20 text-orange-200 hover:border-orange-400'
                                : 'border-orange-200 bg-orange-50/70 text-orange-800 hover:border-orange-300'
                              : isSlate
                                ? 'border-[#252F48] bg-[#0B0E17] text-slate-300 hover:text-white'
                                : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300'
                        }`}
                      >
                        {weak && (
                          <span
                            data-testid={`weak-dot-${chip}`}
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500"
                          />
                        )}
                        <span>{chip}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quick Tools */}
              <div className="space-y-2 pt-1">
                <button
                  id={isDrawer ? undefined : 'btn-sidebar-irregular-drill'}
                  type="button"
                  onClick={() => {
                    setMobileFilterOpen(false);
                    onOpenIrregularDrill();
                  }}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FDE68A] via-[#F59E0B] to-[#D97706] py-2 text-[11px] font-black text-[#451A03] shadow-2xs transition-all hover:brightness-105"
                >
                  <Zap className="h-3.5 w-3.5 fill-current" />
                  Phản xạ Chia Bất Quy Tắc
                </button>

                <button
                  id={isDrawer ? undefined : 'btn-section-import-mp3'}
                  type="button"
                  onClick={() => {
                    setMobileFilterOpen(false);
                    onOpenImportStudio();
                  }}
                  className={`flex w-full items-center justify-center gap-1.5 rounded-xl border py-2 text-[11px] font-bold transition-colors ${
                    isSlate
                      ? 'border-[#252F48] bg-[#0B0E17] text-indigo-300 hover:border-indigo-400'
                      : 'border-indigo-200 bg-indigo-50/70 text-[#4F46E5] hover:bg-indigo-100/80'
                  }`}
                >
                  <FolderUp className="h-3.5 w-3.5" />
                  + Nạp Đề JSON / 160 MP3
                </button>
              </div>

              {/* Conditional Full-Width Reset Button */}
              {hasActiveFilters && (
                <div className="border-t border-slate-100 pt-3 dark:border-[#252F48]">
                  <button
                    id={isDrawer ? 'mobile-btn-reset-sidebar-filters' : 'btn-reset-sidebar-filters'}
                    type="button"
                    onClick={resetAllFilters}
                    className={`flex w-full items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold transition-colors ${
                      isSlate
                        ? 'border-rose-500/30 bg-rose-950/30 text-rose-300 hover:bg-rose-950/50'
                        : 'border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100'
                    }`}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    ↺ Đặt lại tất cả bộ lọc
                  </button>
                </div>
              )}
            </div>
          );

          return (
            <>
              {/* DESKTOP STICKY LEFT SIDEBAR (300px) */}
              <aside
                id="catalog-filter-sidebar"
                className={`hidden rounded-2xl border p-4 lg:sticky lg:top-20 lg:block ${surfaceCard}`}
              >
                {renderFilterSidebarContent(false)}
              </aside>

              {/* MOBILE SLIDE-OVER FILTER DRAWER */}
              <AnimatePresence>
                {mobileFilterOpen && (
                  <div className="fixed inset-0 z-50 lg:hidden">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setMobileFilterOpen(false)}
                      className="absolute inset-0 bg-slate-900/50 backdrop-blur-xs"
                    />
                    <motion.aside
                      initial={{ x: '-100%' }}
                      animate={{ x: 0 }}
                      exit={{ x: '-100%' }}
                      transition={{ type: 'spring', damping: 28, stiffness: 280 }}
                      className={`relative h-full w-[310px] max-w-[88vw] overflow-y-auto border-r p-4 shadow-2xl ${
                        isSlate
                          ? 'border-[#252F48] bg-[#131826]'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      {renderFilterSidebarContent(true)}
                    </motion.aside>
                  </div>
                )}
              </AnimatePresence>
            </>
          );
        })()}

        {/* RIGHT 3-COLUMN HOLOGRAPHIC SPARKLE COVER CARD GRID */}
        <div className="min-w-0">
          {filteredCards.length === 0 ? (
            <div className={`rounded-2xl border p-12 text-center ${surfaceCard}`}>
              <p
                className={`text-sm font-bold ${
                  isSlate ? 'text-white' : 'text-[#0F172A]'
                }`}
              >
                Không có đề thi nào khớp với bộ lọc hiện tại.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-3 rounded-full bg-[#4F46E5] px-5 py-2 text-xs font-bold text-white hover:bg-[#4338CA]"
              >
                Đặt lại bộ lọc
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredCards.map((card) => {
                const isExpanded = Boolean(expandedCards[card.id]);
                return (
                  <article
                    key={card.id}
                    id={`unit-card-${card.id}`}
                    className={`flex flex-col overflow-hidden rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl ${surfaceCard}`}
                  >
                    {/* Bespoke 134px 3-Layer Holographic Sparkle Visual Cover */}
                    <HolographicSparkleCover
                      palette={card.palette}
                      alwaysSparkle={card.isMock}
                      isMastered={card.isMastered}
                      className="h-[134px] rounded-t-2xl p-3.5"
                    >
                      <div className="flex h-full flex-col justify-between">
                        {/* Top Frosted-Glass Badges */}
                        <div className="flex items-center justify-between gap-1.5">
                          <div className="flex flex-wrap items-center gap-1">
                            {card.isMock ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-black/25 px-2 py-0.5 text-[10px] font-extrabold text-amber-100 backdrop-blur-md">
                                <Star className="h-2.5 w-2.5 fill-amber-300 text-amber-300" />
                                Đề ưu tiên
                              </span>
                            ) : card.isFreeUnit ? (
                              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-extrabold text-white backdrop-blur-md">
                                MIỄN PHÍ
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-0.5 rounded-full bg-black/25 px-2 py-0.5 text-[10px] font-extrabold text-amber-200 backdrop-blur-md">
                                <Crown className="h-2.5 w-2.5 text-amber-300" />
                                VIP
                              </span>
                            )}
                            <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-white/95 backdrop-blur-md">
                              {card.isTopikSim ? 'TOPIK II' : 'Kyunghee 3'}
                            </span>
                            {card.hasMp3 && (
                              <span className="rounded-full bg-emerald-400/30 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-md">
                                Full Audio
                              </span>
                            )}
                          </div>

                          <span className="rounded-md bg-black/25 px-2 py-0.5 font-mono text-[10px] font-extrabold text-white backdrop-blur-md">
                            {card.code}
                          </span>
                        </div>

                        {/* Bottom Left 3D Icon + Skill Tag */}
                        <div className="flex items-end justify-between">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 shadow-inner ring-1 ring-white/30 backdrop-blur-md">
                              {getSkillIcon(card.skill)}
                            </span>
                            <div>
                              <div className="kr-text text-[11px] font-extrabold tracking-wide text-white/95">
                                {getSkillLabel(card)}
                              </div>
                              <div className="font-mono text-[10px] text-white/80">
                                {card.isMock
                                  ? 'FLAGSHIP EXAM'
                                  : card.isTopikSim
                                    ? 'SIMULATION SET'
                                    : card.isBonusPlus
                                      ? `${card.unitNumber}과+ · EXTENDED`
                                      : card.isConfusablePack
                                        ? 'CONFUSABLE PAIRS'
                                        : `${card.unitNumber}과 · UNIT`}
                              </div>
                            </div>
                          </div>

                          {card.bestScore !== undefined && !card.isMastered && (
                            <span className="rounded-full bg-white/25 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-white backdrop-blur-md">
                              {card.bestScore}%
                            </span>
                          )}
                        </div>
                      </div>
                    </HolographicSparkleCover>

                    {/* Clean Card Body */}
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <h3
                          className={`kr-text line-clamp-2 text-[15px] leading-snug font-extrabold ${
                            isSlate ? 'text-white' : 'text-[#0F172A]'
                          }`}
                        >
                          {card.titleKr}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#64748B]">
                          {card.description}
                        </p>

                        {/* Compact Question-Type Tags */}
                        <div className="mt-3 flex flex-wrap gap-1">
                          {card.questionTags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                                isSlate
                                  ? 'bg-[#1B2234] text-slate-300'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Inline Expandable Structure & Answer Info */}
                        <div className="mt-3">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedCards((prev) => ({
                                ...prev,
                                [card.id]: !prev[card.id],
                              }))
                            }
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4F46E5] hover:underline"
                          >
                            {isExpanded ? (
                              <ChevronDown className="h-3.5 w-3.5" />
                            ) : (
                              <ChevronRight className="h-3.5 w-3.5" />
                            )}
                            Thông tin cấu trúc &amp; đáp án
                          </button>

                          {isExpanded && (
                            <ul
                              className={`mt-2 space-y-1 rounded-xl border p-2.5 text-[11px] ${
                                isSlate
                                  ? 'border-[#252F48] bg-[#0B0E17] text-slate-300'
                                  : 'border-slate-100 bg-slate-50 text-slate-600'
                              }`}
                            >
                              {card.structureNotes.map((note) => (
                                <li key={note}>• {note}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>

                      {/* Bottom Meta + Mini Progress + Full-Width CTA */}
                      <div className="mt-4 space-y-2.5 pt-2">
                        <div className="flex items-center justify-between text-[11px] font-medium text-[#64748B]">
                          <span className="font-mono font-semibold">
                            {card.questionCount} câu hỏi
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono font-semibold">
                            <Clock className="h-3 w-3" />
                            {card.estimatedMinutes} phút
                          </span>
                        </div>

                        <div>
                          <div className="mb-1 flex items-center justify-between text-[10px] font-semibold text-[#64748B]">
                            <span>Tiến độ</span>
                            <span className="font-mono">{card.progressPercent}%</span>
                          </div>
                          <div
                            className={`h-1.5 w-full overflow-hidden rounded-full ${
                              isSlate ? 'bg-[#1B2234]' : 'bg-slate-100'
                            }`}
                          >
                            <div
                              className={`h-full rounded-full transition-all ${
                                card.isMock
                                  ? 'bg-gradient-to-r from-amber-500 to-yellow-500'
                                  : 'bg-[#4F46E5]'
                              }`}
                              style={{ width: `${card.progressPercent}%` }}
                            />
                          </div>
                        </div>

                        <motion.button
                          whileTap={{ scale: 0.98 }}
                          type="button"
                          onClick={card.onDirectLaunch}
                          className={`flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold text-white shadow-xs transition-colors ${
                            card.isLocked
                              ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700'
                              : card.isMock
                                ? 'bg-gradient-to-r from-[#D97706] to-[#F59E0B] hover:from-[#B45309] hover:to-[#D97706]'
                                : 'bg-[#4F46E5] hover:bg-[#4338CA]'
                          }`}
                        >
                          {card.isLocked ? (
                            <>
                              <Lock className="h-3.5 w-3.5" />
                              <span>Mở khóa VIP</span>
                            </>
                          ) : (
                            <>
                              <Play className="h-3.5 w-3.5 fill-current" />
                              <span>Bắt đầu</span>
                            </>
                          )}
                        </motion.button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Defensive ExamStartModal */}
      <ExamStartModal
        target={startTarget}
        progress={
          startTarget
            ? safeProgress[
                startTarget.kind === 'unit'
                  ? startTarget.unit.id
                  : startTarget.pack.id
              ]
            : undefined
        }
        onClose={() => setStartTarget(null)}
        onStartUnit={onOpenUnit}
        onStartGrammar={onOpenGrammarPack}
        onRequestVipUnlock={onRequestVipUnlock}
      />
    </div>
  );
};
