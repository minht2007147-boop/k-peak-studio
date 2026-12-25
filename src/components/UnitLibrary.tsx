import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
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
  Sparkles,
  Star,
} from 'lucide-react';
import { GRAMMAR_MOCK_PACK, GRAMMAR_UNIT_PACKS } from '../data/grammarUnits';
import { SPEAKING_UNIT_PACKS } from '../data/speakingUnits';
import type { StoredAudioMeta } from '../engines/audioIndexedDB';
import type {
  AttemptHistoryItem,
  ExamTheme,
  GrammarUnitPack,
  SpeakingUnitPack,
  SrsCard,
  UnitPack,
  UnitProgress,
  VipStatus,
} from '../types';
import { AnimatedCounter } from './AnimatedCounter';
import { BookDeckCarousel, type BookDeckItem } from './BookDeckCarousel';
import { ExamStartModal, type ExamStartTarget } from './ExamStartModal';
import {
  HolographicSparkleCover,
  type CoverPaletteKey,
} from './HolographicSparkleCover';

interface UnitLibraryProps {
  mode: 'library' | 'reading' | 'listening' | 'speaking';
  theme: ExamTheme;
  units: UnitPack[];
  speakingUnits?: SpeakingUnitPack[];
  progressMap: Record<string, UnitProgress>;
  audioMetaMap: Record<string, StoredAudioMeta>;
  vipStatus: VipStatus;
  examGoal: { date: string; label: string };
  onUpdateExamGoal: (date: string, label: string) => void;
  history: AttemptHistoryItem[];
  srsCards: SrsCard[];
  onOpenUnit: (unit: UnitPack) => void;
  onOpenGrammarPack: (pack: GrammarUnitPack) => void;
  onOpenSpeakingPack: (pack: SpeakingUnitPack) => void;
  onRequestVipUnlock: (title: string) => void;
  onOpenImportStudio: () => void;
  onJumpToSrs: () => void;
  onJumpToTracks: () => void;
}

type FormatFilter = 'all' | 'mock' | 'textbook' | 'mp3' | 'speaking';
type StatusFilter =
  | 'all'
  | 'not_started'
  | 'in_progress'
  | 'completed'
  | 'free'
  | 'vip';
type ScopePill = 'all' | 'mock' | '1-5' | '6-10' | 'extra' | 'tracks' | 'topik';
type SkillPill = 'all' | 'reading' | 'listening' | 'grammar' | 'speaking' | 'srs';

const QUESTION_TYPE_CHIPS = [
  'Kéo thả Tiêu đề',
  'Điền chỗ trống (㉠/㉡)',
  'Đúng/Sai (O/X)',
  'Hội thoại',
  'Ma trận',
  'Sơ đồ / Bảng',
] as const;

interface CatalogCardItem {
  id: string;
  code: string;
  skill: 'reading' | 'listening' | 'grammar' | 'speaking';
  palette: CoverPaletteKey;
  isMock: boolean;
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
  hasMp3: boolean;
  bestScore?: number;
  progressPercent: number;
  status: 'not_started' | 'in_progress' | 'completed';
  startTarget?: ExamStartTarget;
  onDirectLaunch: () => void;
}

function getUnitCode(unit: UnitPack): string {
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
  if (unit?.skill === 'listening') {
    tags.add('Hội thoại');
    if (Array.isArray(unit?.noteSlots) && unit.noteSlots.length > 0) {
      tags.add('Sơ đồ / Bảng');
    }
  }
  if (tags.size === 0) tags.add('Trắc nghiệm');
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
  audioMetaMap,
  vipStatus,
  examGoal,
  onUpdateExamGoal,
  history,
  srsCards,
  onOpenUnit,
  onOpenGrammarPack,
  onOpenSpeakingPack,
  onRequestVipUnlock,
  onOpenImportStudio,
  onJumpToSrs,
  onJumpToTracks,
}) => {
  const [query, setQuery] = useState('');
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [scopePill, setScopePill] = useState<ScopePill>('all');
  const [skillPill, setSkillPill] = useState<SkillPill>('all');
  const [selectedQTypes, setSelectedQTypes] = useState<string[]>([]);
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const [editingGoal, setEditingGoal] = useState(false);
  const [draftDate, setDraftDate] = useState(examGoal.date);
  const [startTarget, setStartTarget] = useState<ExamStartTarget | null>(null);

  const safeUnits = Array.isArray(units) ? units : [];
  const safeSpeaking = Array.isArray(speakingUnits) ? speakingUnits : [];
  const safeProgress = progressMap ?? {};
  const safeAudioMeta = audioMetaMap ?? {};
  const safeHistory = Array.isArray(history) ? history : [];
  const safeSrs = Array.isArray(srsCards) ? srsCards : [];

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
        .sort((a, b) => (a.unitNumber ?? 0) - (b.unitNumber ?? 0)),
    [safeUnits],
  );
  const listeningUnits = useMemo(
    () =>
      safeUnits
        .filter((u) => u?.skill === 'listening' && !u?.isMockExam)
        .sort((a, b) => (a.unitNumber ?? 0) - (b.unitNumber ?? 0)),
    [safeUnits],
  );

  // Build 5 Sculpted 3D Books for Hero BookDeckCarousel
  const deckItems: BookDeckItem[] = useMemo(
    () => [
      {
        id: 'mock-r3',
        rankLabel: '#1',
        code: 'MOCK-R3',
        badgeText: 'ĐỌC 3 CHUẨN',
        titleEn: 'Kyunghee 3 Reading Flagship Mock',
        titleKr: '경희 한국어 읽기 3 종합 모의고사',
        subtitleVn:
          'Đề thi chuẩn Đọc 3 · Kéo thả tiêu đề xuyên cột · Giải thích chuyên sâu 4 lớp',
        statsText: `${mockReading?.estimatedMinutes ?? 30} phút · ${mockReading?.questions?.length ?? 15} câu`,
        skillTags: ['읽기 3', 'Flagship'],
        color: 'gold',
        isVipLocked: !hasElite,
        bestScore: mockReading ? safeProgress[mockReading.id]?.bestScore : undefined,
        ctaLabel: 'Vào Phòng Thi',
        onAction: () => {
          if (mockReading) {
            setStartTarget({
              kind: 'unit',
              unit: mockReading,
              code: 'MOCK-R3',
              isLocked: !hasElite,
            });
          } else {
            onRequestVipUnlock('Kyunghee 3 Reading Flagship Mock (MOCK-R3)');
          }
        },
      },
      {
        id: 'mock-l3',
        rankLabel: '#2',
        code: 'MOCK-L3',
        badgeText: 'FULL AUDIO',
        titleEn: 'Kyunghee 3 Listening Full Audio Mock',
        titleKr: '경희 한국어 듣기 3 종합 모의고사',
        subtitleVn:
          'Nghe 3 chuẩn học phần · Full 160 Tracks IndexedDB · Nhảy dẫn chứng âm thanh',
        statsText: `${mockListening?.estimatedMinutes ?? 25} phút · ${mockListening?.questions?.length ?? 15} câu`,
        skillTags: ['듣기 3', '160 Tracks'],
        color: 'sapphire',
        isVipLocked: !hasElite,
        bestScore: mockListening
          ? safeProgress[mockListening.id]?.bestScore
          : undefined,
        ctaLabel: 'Vào Phòng Thi',
        onAction: () => {
          if (mockListening) {
            setStartTarget({
              kind: 'unit',
              unit: mockListening,
              code: 'MOCK-L3',
              isLocked: !hasElite,
            });
          } else {
            onRequestVipUnlock('Kyunghee 3 Listening Full Audio Mock (MOCK-L3)');
          }
        },
      },
      {
        id: 'mock-g3',
        rankLabel: '#3',
        code: 'MOCK-G3',
        badgeText: 'NGỮ PHÁP SÂU',
        titleEn: 'Kyunghee 3 Grammar Intensive Mock',
        titleKr: '경희 한국어 문법 3 심화 모의고사',
        subtitleVn:
          'Đề chuyên sâu Ngữ pháp 3 · Hội thoại A–B · Tìm câu sai · Nối câu giữ nguyên nghĩa',
        statsText: `${GRAMMAR_MOCK_PACK?.estimatedMinutes ?? 25} phút · ${GRAMMAR_MOCK_PACK?.questions?.length ?? 25} câu`,
        skillTags: ['문법 3', '25 câu'],
        color: 'emerald',
        isVipLocked: !hasElite,
        bestScore: safeProgress[GRAMMAR_MOCK_PACK.id]?.bestScore,
        ctaLabel: 'Vào Phòng Thi',
        onAction: () => {
          setStartTarget({
            kind: 'grammar',
            pack: GRAMMAR_MOCK_PACK,
            code: 'MOCK-G3',
            isLocked: !hasElite,
          });
        },
      },
      {
        id: 'unit-pack-1-10',
        rankLabel: '#4',
        code: '1과–10과',
        badgeText: 'TRỌN BỘ 35 BÀI',
        titleEn: 'Kyunghee 3 Complete Unit Pack',
        titleKr: '경희 한국어 3 전 단원 마스터',
        subtitleVn:
          'Trọn bộ 10 Đọc 3 · 10 Nghe 3 · 10 Ngữ pháp 3 · Phòng Luyện Nói 말하기 3',
        statsText: '35 bài · 1과 – 10과',
        skillTags: ['읽기', '듣기', '문법', '말하기'],
        color: 'violet',
        isVipLocked: false,
        isFreeBadge: true,
        ctaLabel: 'Khám phá Kho đề',
        onAction: () => {
          document
            .getElementById('exam-catalog-body')
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        },
      },
      {
        id: 'topik-srs-mastery',
        rankLabel: '#5',
        code: 'TOPIK II',
        badgeText: 'VOCAB & SRS',
        titleEn: 'TOPIK II & Vocab SRS Mastery',
        titleKr: '토픽 II · 핵심 어휘 SRS',
        subtitleVn:
          'Ôn tủ Từ vựng cuối bài, cụm từ Highlight 1 chạm và lịch sử điểm số đồng bộ Cloud',
        statsText: `${safeSrs.length} thẻ SRS · 80+ từ lõi`,
        skillTags: ['SRS', 'TOPIK II'],
        color: 'ruby',
        isVipLocked: false,
        isFreeBadge: true,
        ctaLabel: 'Mở Sổ SRS ngay',
        onAction: onJumpToSrs,
      },
    ],
    [
      mockReading,
      mockListening,
      hasElite,
      safeProgress,
      safeSrs.length,
      onRequestVipUnlock,
      onJumpToSrs,
    ],
  );

  // Build Complete Unified Catalog (3 Flagship Mocks + 10 Reading + 10 Listening + 10 Grammar + Speaking)
  const allCatalogCards: CatalogCardItem[] = useMemo(() => {
    const items: CatalogCardItem[] = [];

    const calcPct = (id: string, totalQ: number): number => {
      const p = safeProgress[id];
      if (!p) return 0;
      if (p.status === 'completed') return 100;
      const answered = Object.keys(p.answers || {}).length;
      return totalQ > 0 ? Math.min(99, Math.round((answered / totalQ) * 100)) : 0;
    };

    // 1. Flagship Mocks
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
          'Đề thi chuẩn Đọc 3 Kyunghee · Kéo thả tiêu đề xuyên cột · Giải thích 4 lớp & dẫn chứng 1 chạm',
        estimatedMinutes: mockReading.estimatedMinutes ?? 30,
        questionCount: totalQ,
        questionTags: deriveUnitTags(mockReading),
        structureNotes: [
          'Kéo thả tiêu đề đoạn văn xuyên cột [14]–[15]',
          'Trắc nghiệm ý chính & chi tiết học phần',
          'Đúng/Sai O·X + Quiz Từ vựng Chốt bài',
        ],
        isFreeUnit: false,
        isLocked,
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
          'Đề thi chuẩn Nghe 3 Full Audio · Sơ đồ ghi chú kéo thả · Tua đúng đoạn dẫn chứng',
        estimatedMinutes: mockListening.estimatedMinutes ?? 25,
        questionCount: totalQ,
        questionTags: deriveUnitTags(mockListening),
        structureNotes: [
          'Trình phát Audio A–B Loop + tốc độ 0.75x–1.25x',
          'Phiếu ghi chú kéo thả & Transcript Shadowing',
          'Chấm dẫn chứng âm thanh song ngữ Hàn–Việt',
        ],
        isFreeUnit: false,
        isLocked,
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
          'Đề chuyên sâu Ngữ pháp 3 · Điền chỗ trống [ ㉠ ] [ ㉡ ] · Hoàn thành hội thoại A–B · Tìm câu sai',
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

    // 2. Speaking Units (Free showcase right near top when filtered or in Speaking)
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
        questionTags: ['Hội thoại', 'Cue Card', 'Ghi âm'],
        structureNotes: [
          `Phần 1: ${sp.part1.length} câu hỏi phỏng vấn ngắn + giọng mẫu ko-KR`,
          'Phần 2: Cue Card (01:00 chuẩn bị · 02:00 nói + MediaRecorder)',
          `Phần 3: ${sp.part3.length} câu thảo luận mở rộng + dàn ý song ngữ`,
        ],
        isFreeUnit: sp.isFree,
        isLocked,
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

    // 3. Reading 1–15
    for (const u of readingUnits) {
      const code = getUnitCode(u);
      const totalQ = u.questions?.length ?? 0;
      const isFreeUnit = u.unitNumber <= 3 || u.unitNumber >= 11;
      const isLocked = !isFreeUnit && !hasVip;
      const prog = safeProgress[u.id];
      items.push({
        id: u.id,
        code,
        skill: 'reading',
        palette: 'sapphire',
        isMock: false,
        unitNumber: u.unitNumber,
        titleKr: u.titleKr,
        titleVn: u.titleVn,
        description: `${u.titleVn} · Đọc hiểu chuẩn Kyunghee 3 kèm Highlight 2 tầng & dẫn chứng`,
        estimatedMinutes: u.estimatedMinutes ?? 15,
        questionCount: totalQ,
        questionTags: deriveUnitTags(u),
        structureNotes: [
          `${u.paragraphs?.length ?? 2} đoạn văn chuẩn giáo trình ${u.unitNumber <= 10 ? `${u.unitNumber}과` : `Đề mở rộng #${u.unitNumber - 10}`}`,
          `${totalQ} câu hỏi đa dạng (${deriveUnitTags(u).slice(0, 3).join(' · ')})`,
          'Giải thích 4 lớp + Quiz Từ vựng cuối bài',
        ],
        isFreeUnit,
        isLocked,
        hasMp3: false,
        bestScore: prog?.bestScore,
        progressPercent: calcPct(u.id, totalQ),
        status: prog?.status ?? 'not_started',
        startTarget: { kind: 'unit', unit: u, code, isLocked },
        onDirectLaunch: () =>
          isLocked
            ? onRequestVipUnlock(`${u.unitNumber}과 · ${u.titleKr}`)
            : onOpenUnit(u),
      });
    }

    // 4. Listening 1–15
    for (const u of listeningUnits) {
      const code = getUnitCode(u);
      const totalQ = u.questions?.length ?? 0;
      const isFreeUnit = u.unitNumber <= 3 || u.unitNumber >= 11;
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
        description: `${u.titleVn} · Phiếu ghi chú kéo thả · Transcript Shadowing & nhảy đoạn Audio`,
        estimatedMinutes: u.estimatedMinutes ?? 15,
        questionCount: totalQ,
        questionTags: deriveUnitTags(u),
        structureNotes: [
          u.trackNumber ? `Audio mặc định: Track ${u.trackNumber}.mp3 (hoặc TTS ko-KR)` : 'Hỗ trợ Audio MP3 / TTS',
          `${u.transcript?.length ?? 4} lượt thoại song ngữ có mốc giây`,
          'Nhảy đoạn dẫn chứng + Quiz từ vựng chốt bài',
        ],
        isFreeUnit,
        isLocked,
        hasMp3,
        bestScore: prog?.bestScore,
        progressPercent: calcPct(u.id, totalQ),
        status: prog?.status ?? 'not_started',
        startTarget: { kind: 'unit', unit: u, code, isLocked },
        onDirectLaunch: () =>
          isLocked
            ? onRequestVipUnlock(`${u.unitNumber}과 · ${u.titleKr}`)
            : onOpenUnit(u),
      });
    }

    // 5. Grammar 1–15
    for (const gp of GRAMMAR_UNIT_PACKS) {
      const totalQ = gp.questions?.length ?? 0;
      const isFreeUnit = gp.unitNumber <= 3 || gp.unitNumber >= 11;
      const isLocked = !isFreeUnit && !hasVip;
      const prog = safeProgress[gp.id];
      items.push({
        id: gp.id,
        code: gp.code,
        skill: 'grammar',
        palette: 'violet',
        isMock: false,
        unitNumber: gp.unitNumber,
        titleKr: gp.titleKr,
        titleVn: gp.titleVn,
        description: `${gp.titleVn} · Phòng thi 2 cột kéo được · Điền ô trống [ ㉠ ] [ ㉡ ]`,
        estimatedMinutes: gp.estimatedMinutes ?? 15,
        questionCount: totalQ,
        questionTags: ['Điền chỗ trống (㉠/㉡)', 'Hội thoại'],
        structureNotes: [
          `${gp.patterns?.length ?? 3} cấu trúc ngữ pháp cốt lõi`,
          `${gp.contextBlanks?.length ?? 2} ô trống tương tác xuyên cột`,
          'Phân biệt cặp dễ nhầm & Quiz từ vựng chốt bài',
        ],
        isFreeUnit,
        isLocked,
        hasMp3: false,
        bestScore: prog?.bestScore,
        progressPercent: calcPct(gp.id, totalQ),
        status: prog?.status ?? 'not_started',
        startTarget: { kind: 'grammar', pack: gp, code: gp.code, isLocked },
        onDirectLaunch: () =>
          isLocked
            ? onRequestVipUnlock(`${gp.unitNumber}과 문법 · ${gp.titleKr}`)
            : onOpenGrammarPack(gp),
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
      // Skill pill
      if (effectiveSkill !== 'all' && effectiveSkill !== 'srs' && card.skill !== effectiveSkill) {
        return false;
      }

      // Format dropdown
      if (formatFilter === 'mock' && !card.isMock) return false;
      if (formatFilter === 'textbook' && (card.isMock || card.skill === 'speaking')) {
        return false;
      }
      if (formatFilter === 'mp3' && card.skill !== 'listening') return false;
      if (formatFilter === 'speaking' && card.skill !== 'speaking') return false;

      // Status dropdown
      if (statusFilter === 'not_started' && card.status !== 'not_started') return false;
      if (statusFilter === 'in_progress' && card.status !== 'in_progress') return false;
      if (statusFilter === 'completed' && card.status !== 'completed') return false;
      if (statusFilter === 'free' && !card.isFreeUnit) return false;
      if (statusFilter === 'vip' && card.isFreeUnit) return false;

      // Scope / Source pill
      if (scopePill === 'mock' && !card.isMock) return false;
      if (scopePill === '1-5' && (card.isMock || card.unitNumber < 1 || card.unitNumber > 5)) {
        return false;
      }
      if (scopePill === '6-10' && (card.isMock || card.unitNumber < 6 || card.unitNumber > 10)) {
        return false;
      }
      if (scopePill === 'extra' && (card.isMock || card.unitNumber < 11)) {
        return false;
      }
      if (scopePill === 'topik' && !card.isMock && card.unitNumber < 7) return false;

      // Question Type chips (OR match if multiple selected)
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
    effectiveSkill,
    formatFilter,
    statusFilter,
    scopePill,
    selectedQTypes,
    query,
  ]);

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
    ? 'border-[#2E3340] bg-[#1E2128]'
    : 'border-slate-200/80 bg-white shadow-sm';

  const getSkillIcon = (skill: CatalogCardItem['skill']) => {
    if (skill === 'listening') return <Headphones className="h-4 w-4 text-white" />;
    if (skill === 'grammar') return <ClipboardCheck className="h-4 w-4 text-white" />;
    if (skill === 'speaking') return <Mic className="h-4 w-4 text-white" />;
    return <BookOpen className="h-4 w-4 text-white" />;
  };

  const getSkillLabel = (card: CatalogCardItem) => {
    if (card.isMock) return 'ĐỀ TỔNG HỢP';
    if (card.skill === 'reading') return '읽기 3';
    if (card.skill === 'listening') return '듣기 3';
    if (card.skill === 'grammar') return '문법 3';
    return '말하기 3';
  };

  return (
    <div className="mx-auto max-w-[1400px] space-y-8 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      {/* HERO: 5-BOOK 3D SWIPABLE DECK + INFINITE MARQUEE */}
      {mode === 'library' && <BookDeckCarousel items={deckItems} theme={theme} />}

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
                {completedCount}/{totalExams} đề xong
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
                Đọc 3 <strong className="text-indigo-600">({readDone}/{readingUnits.length})</strong>
              </span>
              <span>·</span>
              <span>
                Nghe 3 <strong className="text-emerald-600">({listenDone}/{listeningUnits.length})</strong>
              </span>
              <span>·</span>
              <span>
                Ngữ pháp 3 <strong className="text-violet-600">({gramDone}/{GRAMMAR_UNIT_PACKS.length})</strong>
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
              isSlate ? 'bg-[#262A33]' : 'bg-slate-100'
            }`}
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.max(completionPct, 2)}%` }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-[#4F46E5] via-sky-500 to-emerald-500"
            />
          </div>
        </div>
      </section>

      {/* 2-COLUMN CATALOG BODY (Left Sticky Sidebar 260px + Right 3-Column Visual-Cover Grid) */}
      <section
        id="exam-catalog-body"
        aria-label="Kho đề thi Kyunghee 3"
        className="flex flex-col items-start gap-6 lg:flex-row"
      >
        {/* LEFT STICKY FILTER SIDEBAR (260px) */}
        <aside
          id="catalog-filter-sidebar"
          className={`w-full shrink-0 space-y-4 rounded-2xl border p-4 lg:sticky lg:top-20 lg:w-[260px] ${surfaceCard}`}
        >
          {/* Compact Brand Header */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-[#2E3340]">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#4F46E5] text-[10px] font-extrabold text-white">
                KP
              </span>
              <div>
                <h2
                  className={`text-sm font-extrabold leading-tight ${
                    isSlate ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  Kho đề thi
                </h2>
                <p className="text-[10px] font-medium text-[#64748B]">
                  Kyunghee 3 · TOPIK II
                </p>
              </div>
            </div>
            <span className="rounded-full bg-indigo-50 px-2 py-0.5 font-mono text-[10px] font-bold text-[#4F46E5]">
              {filteredCards.length}
            </span>
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              id="sidebar-search-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm bài, mã đề..."
              className={`w-full rounded-xl border py-2 pr-14 pl-8 text-xs focus:border-[#4F46E5] focus:outline-none ${
                isSlate
                  ? 'border-[#2E3340] bg-[#16181D] text-white placeholder:text-slate-500'
                  : 'border-slate-200 bg-[#F8FAFC] text-slate-900 placeholder:text-slate-400'
              }`}
            />
            <kbd className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 rounded bg-white px-1.5 py-0.5 font-mono text-[9px] font-semibold text-slate-400 ring-1 ring-slate-200">
              Ctrl K
            </kbd>
          </div>

          {/* 2 Compact Dropdowns: Định dạng & Trạng thái */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="mb-1 block text-[10px] font-bold tracking-wider text-[#64748B] uppercase">
                Định dạng
              </label>
              <select
                id="sidebar-format-select"
                value={formatFilter}
                onChange={(e) => setFormatFilter(e.target.value as FormatFilter)}
                className={`w-full rounded-xl border px-2 py-1.5 text-[11px] font-semibold focus:border-[#4F46E5] focus:outline-none ${
                  isSlate
                    ? 'border-[#2E3340] bg-[#16181D] text-white'
                    : 'border-slate-200 bg-[#F8FAFC] text-slate-700'
                }`}
              >
                <option value="all">Tất cả</option>
                <option value="mock">Đề thi chuẩn</option>
                <option value="textbook">Bài theo sách</option>
                <option value="mp3">Full Audio MP3</option>
                <option value="speaking">Speaking</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[10px] font-bold tracking-wider text-[#64748B] uppercase">
                Trạng thái
              </label>
              <select
                id="sidebar-status-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
                className={`w-full rounded-xl border px-2 py-1.5 text-[11px] font-semibold focus:border-[#4F46E5] focus:outline-none ${
                  isSlate
                    ? 'border-[#2E3340] bg-[#16181D] text-white'
                    : 'border-slate-200 bg-[#F8FAFC] text-slate-700'
                }`}
              >
                <option value="all">Tất cả</option>
                <option value="not_started">Chưa làm</option>
                <option value="in_progress">Đang làm dở</option>
                <option value="completed">Đã hoàn thành</option>
                <option value="free">Miễn phí</option>
                <option value="vip">VIP</option>
              </select>
            </div>
          </div>

          {/* Pill Group: Phạm vi / Nguồn */}
          <div className="space-y-1.5">
            <div className="text-[10px] font-bold tracking-wider text-[#64748B] uppercase">
              Phạm vi / Nguồn
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: 'mock', label: 'Đề Tổng hợp' },
                  { id: '1-5', label: '1과–5과' },
                  { id: '6-10', label: '6과–10과' },
                  { id: 'extra', label: 'Đề mở rộng (15)' },
                  { id: 'tracks', label: '160 Track MP3' },
                  { id: 'topik', label: 'TOPIK II' },
                ] as { id: ScopePill; label: string }[]
              ).map((pill) => {
                const active = scopePill === pill.id;
                return (
                  <button
                    key={pill.id}
                    id={`sidebar-scope-${pill.id}`}
                    type="button"
                    onClick={() => {
                      if (pill.id === 'tracks') {
                        onJumpToTracks();
                      } else {
                        setScopePill(pill.id);
                      }
                    }}
                    className={`kr-text rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      active
                        ? 'bg-[#4F46E5] text-white'
                        : isSlate
                          ? 'bg-[#16181D] text-slate-300 hover:bg-[#262A33]'
                          : 'bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-[#4F46E5]'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pill Group: Kỹ năng */}
          <div className="space-y-1.5">
            <div className="text-[10px] font-bold tracking-wider text-[#64748B] uppercase">
              Kỹ năng
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'Tất cả phần' },
                  { id: 'reading', label: '📖 Đọc 3' },
                  { id: 'listening', label: '🎧 Nghe 3' },
                  { id: 'grammar', label: '📐 Ngữ pháp 3' },
                  { id: 'speaking', label: '🎙️ Nói 3' },
                  { id: 'srs', label: '🗂️ Quiz Từ vựng' },
                ] as { id: SkillPill; label: string }[]
              ).map((pill) => {
                const active = effectiveSkill === pill.id;
                return (
                  <button
                    key={pill.id}
                    id={`sidebar-skill-${pill.id}`}
                    type="button"
                    onClick={() => {
                      if (pill.id === 'srs') {
                        onJumpToSrs();
                      } else {
                        setSkillPill(pill.id);
                      }
                    }}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      active
                        ? 'bg-[#4F46E5] text-white'
                        : isSlate
                          ? 'bg-[#16181D] text-slate-300 hover:bg-[#262A33]'
                          : 'bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-[#4F46E5]'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Chip Group: Dạng câu hỏi */}
          <div className="space-y-1.5">
            <div className="text-[10px] font-bold tracking-wider text-[#64748B] uppercase">
              Dạng câu hỏi
            </div>
            <div className="flex flex-wrap gap-1.5">
              {QUESTION_TYPE_CHIPS.map((chip) => {
                const active = selectedQTypes.includes(chip);
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => toggleQType(chip)}
                    className={`rounded-lg border px-2 py-1 text-[10px] font-semibold transition-colors ${
                      active
                        ? 'border-[#4F46E5] bg-indigo-50 text-[#4F46E5]'
                        : isSlate
                          ? 'border-[#2E3340] bg-[#16181D] text-slate-400 hover:text-white'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300'
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Import MP3/JSON Button */}
          <button
            id="btn-section-import-mp3"
            type="button"
            onClick={onOpenImportStudio}
            className={`flex w-full items-center justify-center gap-1.5 rounded-xl border py-2 text-[11px] font-bold transition-colors ${
              isSlate
                ? 'border-[#2E3340] bg-[#16181D] text-indigo-300 hover:border-indigo-400'
                : 'border-indigo-200 bg-indigo-50/70 text-[#4F46E5] hover:bg-indigo-100/80'
            }`}
          >
            <FolderUp className="h-3.5 w-3.5" />
            + Nạp Đề JSON / 160 MP3
          </button>

          {/* Sidebar Footer */}
          <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] dark:border-[#2E3340]">
            <span className="font-medium text-[#64748B]">
              Hiển thị <strong className="text-[#4F46E5]">{filteredCards.length}</strong> đề thi
            </span>
            <button
              id="btn-reset-sidebar-filters"
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-1 font-semibold text-slate-500 hover:text-[#4F46E5]"
            >
              <RotateCcw className="h-3 w-3" />
              Đặt lại
            </button>
          </div>
        </aside>

        {/* RIGHT 3-COLUMN VISUAL-COVER CARD GRID */}
        <div className="min-w-0 flex-1">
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
                    className={`flex flex-col overflow-hidden rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${surfaceCard}`}
                  >
                    {/* Bespoke 132px Holographic Sparkle Visual Cover */}
                    <HolographicSparkleCover
                      palette={card.palette}
                      alwaysSparkle={card.isMock}
                      className="h-[132px] rounded-t-2xl p-3.5"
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
                              Kyunghee 3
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
                                {card.isMock ? 'FLAGSHIP EXAM' : `${card.unitNumber}과 · UNIT`}
                              </div>
                            </div>
                          </div>

                          {card.bestScore !== undefined && (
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
                                  ? 'bg-[#262A33] text-slate-300'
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
                            Thông tin cấu trúc & đáp án
                          </button>

                          {isExpanded && (
                            <ul
                              className={`mt-2 space-y-1 rounded-xl border p-2.5 text-[11px] ${
                                isSlate
                                  ? 'border-[#2E3340] bg-[#16181D] text-slate-300'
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
                              isSlate ? 'bg-[#262A33]' : 'bg-slate-100'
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
