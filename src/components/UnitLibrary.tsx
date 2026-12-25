import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Clock,
  Crown,
  Eye,
  Filter,
  FolderUp,
  Lock,
  RotateCcw,
  Search,
} from 'lucide-react';
import { GRAMMAR_MOCK_PACK, GRAMMAR_UNIT_PACKS } from '../data/grammarUnits';
import type { StoredAudioMeta } from '../engines/audioIndexedDB';
import type {
  AttemptHistoryItem,
  ExamTheme,
  GrammarUnitPack,
  SrsCard,
  UnitPack,
  UnitProgress,
  VipStatus,
} from '../types';
import { BentoStudyHub } from './BentoStudyHub';
import { BookDeckCarousel, type BookDeckItem } from './BookDeckCarousel';
import { ExamStartModal, type ExamStartTarget } from './ExamStartModal';
import { SpotlightCard } from './SpotlightCard';

interface UnitLibraryProps {
  mode: 'library' | 'reading' | 'listening';
  theme: ExamTheme;
  units: UnitPack[];
  progressMap: Record<string, UnitProgress>;
  audioMetaMap: Record<string, StoredAudioMeta>;
  vipStatus: VipStatus;
  examGoal: { date: string; label: string };
  onUpdateExamGoal: (date: string, label: string) => void;
  studiedDays: string[];
  streakCount: number;
  onToggleStudiedDay: (iso: string) => void;
  history: AttemptHistoryItem[];
  srsCards: SrsCard[];
  onOpenUnit: (unit: UnitPack) => void;
  onOpenGrammarPack: (pack: GrammarUnitPack) => void;
  onRequestVipUnlock: (title: string) => void;
  onOpenImportStudio: () => void;
  onJumpToSrs: () => void;
}

type SkillAxis = 'all' | 'reading' | 'listening' | 'grammar' | 'mock';
type ScopeAxis = 'all' | '1-5' | '6-10' | 'mock';
type AccessAxis = 'all' | 'free' | 'vip' | 'unstarted' | 'completed';

interface UnifiedExamCard {
  id: string;
  code: string;
  skill: 'reading' | 'listening' | 'grammar';
  isMock: boolean;
  unitNumber: number;
  titleKr: string;
  titleVn: string;
  description: string;
  estimatedMinutes: number;
  questionCount: number;
  subMeta: string;
  isFreeUnit: boolean;
  isLocked: boolean;
  hasMp3: boolean;
  bestScore?: number;
  status: 'not_started' | 'in_progress' | 'completed';
  startTarget: ExamStartTarget;
  onDirectLaunch: () => void;
}

function getUnitCode(unit: UnitPack): string {
  if (unit?.isMockExam) {
    return unit.skill === 'reading' ? 'MOCK-R3' : 'MOCK-L3';
  }
  const prefix = unit?.skill === 'reading' ? 'KH3-R' : 'KH3-L';
  return `${prefix}${String(unit?.unitNumber ?? 0).padStart(2, '0')}`;
}

function getCardDescription(unit: UnitPack): string {
  const qs = Array.isArray(unit?.questions) ? unit.questions : [];
  const types: string[] = [];
  if (qs.some((q) => q?.type === 'cross_pane_match')) {
    types.push('Kéo thả xuyên cột');
  }
  if (qs.some((q) => q?.type === 'mcq')) {
    types.push('Trắc nghiệm');
  }
  if (qs.some((q) => q?.type === 'ox')) {
    types.push('Đúng/Sai O·X');
  }
  return types.length > 0
    ? `${unit?.titleVn || ''} · ${types.join(' · ')}`
    : unit?.titleVn || 'Bài luyện Kyunghee 3';
}

export const UnitLibrary: React.FC<UnitLibraryProps> = ({
  mode,
  theme,
  units,
  progressMap,
  audioMetaMap,
  vipStatus,
  examGoal,
  onUpdateExamGoal,
  studiedDays,
  streakCount,
  onToggleStudiedDay,
  history,
  srsCards,
  onOpenUnit,
  onOpenGrammarPack,
  onRequestVipUnlock,
  onOpenImportStudio,
  onJumpToSrs,
}) => {
  // 3-Axis Korean Exam Taxonomy state
  const [skillAxis, setSkillAxis] = useState<SkillAxis>('all');
  const [scopeAxis, setScopeAxis] = useState<ScopeAxis>('all');
  const [accessAxis, setAccessAxis] = useState<AccessAxis>('all');
  const [query, setQuery] = useState('');

  // Defensive ExamStartModal target
  const [startTarget, setStartTarget] = useState<ExamStartTarget | null>(null);

  const safeUnits = Array.isArray(units) ? units : [];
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

  // Metrics for Bento Study Hub
  const avgScore =
    safeHistory.length > 0
      ? Math.round(
          safeHistory.reduce((acc, h) => acc + (h?.scorePercent ?? 0), 0) /
            safeHistory.length,
        )
      : null;
  const readingDone = readingUnits.filter(
    (u) => safeProgress[u.id]?.status === 'completed',
  ).length;
  const listeningDone = listeningUnits.filter(
    (u) => safeProgress[u.id]?.status === 'completed',
  ).length;
  const srsMastered = safeSrs.filter((c) => c?.status === 'mastered').length;

  // Build 5 Sculpted 3D Books for the Hero BookDeckCarousel
  const deckItems: BookDeckItem[] = useMemo(() => {
    const items: BookDeckItem[] = [];

    // #1 Royal Gold Foil — Reading Flagship Mock
    items.push({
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
    });

    // #2 Deep Sapphire — Listening Full Audio Mock
    items.push({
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
    });

    // #3 Imperial Emerald — Grammar Intensive Mock
    items.push({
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
    });

    // #4 Royal Violet — Complete Unit Pack (1과 – 10과)
    items.push({
      id: 'unit-pack-1-10',
      rankLabel: '#4',
      code: '1과–10과',
      badgeText: 'TRỌN BỘ 30 BÀI',
      titleEn: 'Kyunghee 3 Complete Unit Pack',
      titleKr: '경희 한국어 3 전 단원 마스터',
      subtitleVn:
        'Trọn bộ 10 bài Đọc 3 · 10 bài Nghe 3 · 10 bài Ngữ pháp 3 ôn cuốn chiếu theo sách',
      statsText: '30 bài · 1과 – 10과',
      skillTags: ['읽기', '듣기', '문법'],
      color: 'violet',
      isVipLocked: false,
      isFreeBadge: true,
      ctaLabel: 'Khám phá Kho đề',
      onAction: () => {
        setSkillAxis('all');
        setScopeAxis('all');
        setAccessAxis('all');
        document
          .getElementById('exam-taxonomy-section')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
    });

    // #5 Crimson Ruby — TOPIK II & Vocab SRS Mastery
    items.push({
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
    });

    return items;
  }, [
    mockReading,
    mockListening,
    hasElite,
    safeProgress,
    safeSrs.length,
    onRequestVipUnlock,
    onJumpToSrs,
  ]);

  // Unified 3-Axis Exam Taxonomy catalog (all Reading, Listening, Grammar + 3 Flagship Mocks)
  const unifiedCards: UnifiedExamCard[] = useMemo(() => {
    const list: UnifiedExamCard[] = [];

    // Flagship Mocks first (so "Đề Tổng hợp" or "Tất cả" can discover them cleanly)
    if (mockReading) {
      const isLocked = !hasElite;
      const prog = safeProgress[mockReading.id];
      list.push({
        id: mockReading.id,
        code: 'MOCK-R3',
        skill: 'reading',
        isMock: true,
        unitNumber: 0,
        titleKr: mockReading.titleKr || '경희 한국어 읽기 3 종합 모의고사',
        titleVn: mockReading.titleVn || 'Đề thi Tổng hợp Đọc 3',
        description: getCardDescription(mockReading),
        estimatedMinutes: mockReading.estimatedMinutes ?? 30,
        questionCount: Array.isArray(mockReading.questions)
          ? mockReading.questions.length
          : 0,
        subMeta: 'Flagship · Kyunghee 3',
        isFreeUnit: false,
        isLocked,
        hasMp3: false,
        bestScore: prog?.bestScore,
        status: prog?.status ?? 'not_started',
        startTarget: {
          kind: 'unit',
          unit: mockReading,
          code: 'MOCK-R3',
          isLocked,
        },
        onDirectLaunch: () =>
          isLocked
            ? onRequestVipUnlock('Kyunghee 3 Reading Flagship Mock (MOCK-R3)')
            : onOpenUnit(mockReading),
      });
    }

    if (mockListening) {
      const isLocked = !hasElite;
      const prog = safeProgress[mockListening.id];
      const hasMp3 = Boolean(
        safeAudioMeta[`unit:${mockListening.id}`] ||
          (mockListening.trackNumber &&
            safeAudioMeta[`track:${mockListening.trackNumber}`]),
      );
      list.push({
        id: mockListening.id,
        code: 'MOCK-L3',
        skill: 'listening',
        isMock: true,
        unitNumber: 0,
        titleKr: mockListening.titleKr || '경희 한국어 듣기 3 종합 모의고사',
        titleVn: mockListening.titleVn || 'Đề thi Tổng hợp Nghe 3',
        description: getCardDescription(mockListening),
        estimatedMinutes: mockListening.estimatedMinutes ?? 25,
        questionCount: Array.isArray(mockListening.questions)
          ? mockListening.questions.length
          : 0,
        subMeta: 'Flagship · Full Audio',
        isFreeUnit: false,
        isLocked,
        hasMp3,
        bestScore: prog?.bestScore,
        status: prog?.status ?? 'not_started',
        startTarget: {
          kind: 'unit',
          unit: mockListening,
          code: 'MOCK-L3',
          isLocked,
        },
        onDirectLaunch: () =>
          isLocked
            ? onRequestVipUnlock('Kyunghee 3 Listening Full Audio Mock (MOCK-L3)')
            : onOpenUnit(mockListening),
      });
    }

    {
      const isLocked = !hasElite;
      const prog = safeProgress[GRAMMAR_MOCK_PACK.id];
      list.push({
        id: GRAMMAR_MOCK_PACK.id,
        code: 'MOCK-G3',
        skill: 'grammar',
        isMock: true,
        unitNumber: 0,
        titleKr: GRAMMAR_MOCK_PACK.titleKr,
        titleVn: GRAMMAR_MOCK_PACK.titleVn,
        description: `${GRAMMAR_MOCK_PACK.titleVn} · Hội thoại A–B · Tìm câu sai · Nối câu`,
        estimatedMinutes: GRAMMAR_MOCK_PACK.estimatedMinutes ?? 25,
        questionCount: Array.isArray(GRAMMAR_MOCK_PACK.questions)
          ? GRAMMAR_MOCK_PACK.questions.length
          : 0,
        subMeta: `Flagship · ${GRAMMAR_MOCK_PACK.patterns?.length ?? 10} cấu trúc`,
        isFreeUnit: false,
        isLocked,
        hasMp3: false,
        bestScore: prog?.bestScore,
        status: prog?.status ?? 'not_started',
        startTarget: {
          kind: 'grammar',
          pack: GRAMMAR_MOCK_PACK,
          code: 'MOCK-G3',
          isLocked,
        },
        onDirectLaunch: () =>
          isLocked
            ? onRequestVipUnlock('Kyunghee 3 Grammar Intensive Mock (MOCK-G3)')
            : onOpenGrammarPack(GRAMMAR_MOCK_PACK),
      });
    }

    // 10 Reading Units
    for (const u of readingUnits) {
      const code = getUnitCode(u);
      const prog = safeProgress[u.id];
      const isFreeUnit = u.unitNumber >= 1 && u.unitNumber <= 3;
      const isLocked = !isFreeUnit && !hasVip;
      list.push({
        id: u.id,
        code,
        skill: 'reading',
        isMock: false,
        unitNumber: u.unitNumber,
        titleKr: u.titleKr,
        titleVn: u.titleVn,
        description: getCardDescription(u),
        estimatedMinutes: u.estimatedMinutes ?? 15,
        questionCount: Array.isArray(u.questions) ? u.questions.length : 0,
        subMeta: `${u.unitNumber}과 · Kyunghee 3`,
        isFreeUnit,
        isLocked,
        hasMp3: false,
        bestScore: prog?.bestScore,
        status: prog?.status ?? 'not_started',
        startTarget: { kind: 'unit', unit: u, code, isLocked },
        onDirectLaunch: () =>
          isLocked
            ? onRequestVipUnlock(`${u.unitNumber}과 · ${u.titleKr}`)
            : onOpenUnit(u),
      });
    }

    // 10 Listening Units
    for (const u of listeningUnits) {
      const code = getUnitCode(u);
      const prog = safeProgress[u.id];
      const isFreeUnit = u.unitNumber >= 1 && u.unitNumber <= 3;
      const isLocked = !isFreeUnit && !hasVip;
      const hasMp3 = Boolean(
        safeAudioMeta[`unit:${u.id}`] ||
          (u.trackNumber && safeAudioMeta[`track:${u.trackNumber}`]),
      );
      list.push({
        id: u.id,
        code,
        skill: 'listening',
        isMock: false,
        unitNumber: u.unitNumber,
        titleKr: u.titleKr,
        titleVn: u.titleVn,
        description: getCardDescription(u),
        estimatedMinutes: u.estimatedMinutes ?? 15,
        questionCount: Array.isArray(u.questions) ? u.questions.length : 0,
        subMeta: `${u.unitNumber}과 · Kyunghee 3`,
        isFreeUnit,
        isLocked,
        hasMp3,
        bestScore: prog?.bestScore,
        status: prog?.status ?? 'not_started',
        startTarget: { kind: 'unit', unit: u, code, isLocked },
        onDirectLaunch: () =>
          isLocked
            ? onRequestVipUnlock(`${u.unitNumber}과 · ${u.titleKr}`)
            : onOpenUnit(u),
      });
    }

    // 10 Grammar Units
    for (const gp of GRAMMAR_UNIT_PACKS) {
      const prog = safeProgress[gp.id];
      const isFreeUnit = gp.unitNumber <= 3;
      const isLocked = !isFreeUnit && !hasVip;
      list.push({
        id: gp.id,
        code: gp.code,
        skill: 'grammar',
        isMock: false,
        unitNumber: gp.unitNumber,
        titleKr: gp.titleKr,
        titleVn: gp.titleVn,
        description: `${gp.titleVn} · Kéo thả [ ㉠ ] [ ㉡ ] · Hội thoại`,
        estimatedMinutes: gp.estimatedMinutes ?? 15,
        questionCount: Array.isArray(gp.questions) ? gp.questions.length : 0,
        subMeta: `${gp.unitNumber}과 · ${gp.patterns?.length ?? 3} cấu trúc`,
        isFreeUnit,
        isLocked,
        hasMp3: false,
        bestScore: prog?.bestScore,
        status: prog?.status ?? 'not_started',
        startTarget: { kind: 'grammar', pack: gp, code: gp.code, isLocked },
        onDirectLaunch: () =>
          isLocked
            ? onRequestVipUnlock(`${gp.unitNumber}과 문법 · ${gp.titleKr}`)
            : onOpenGrammarPack(gp),
      });
    }

    return list;
  }, [
    mockReading,
    mockListening,
    readingUnits,
    listeningUnits,
    safeProgress,
    safeAudioMeta,
    hasVip,
    hasElite,
    onOpenUnit,
    onOpenGrammarPack,
    onRequestVipUnlock,
  ]);

  const effectiveSkillAxis: SkillAxis =
    mode === 'reading'
      ? 'reading'
      : mode === 'listening'
        ? 'listening'
        : skillAxis;

  const filteredCards = useMemo(() => {
    const q = query.trim().toLowerCase();
    return unifiedCards.filter((card) => {
      // Axis 1: Skill
      if (effectiveSkillAxis === 'mock' && !card.isMock) return false;
      if (
        effectiveSkillAxis !== 'all' &&
        effectiveSkillAxis !== 'mock' &&
        card.skill !== effectiveSkillAxis
      ) {
        return false;
      }

      // Axis 2: Unit Scope
      if (scopeAxis === 'mock' && !card.isMock) return false;
      if (
        scopeAxis === '1-5' &&
        (card.isMock || card.unitNumber < 1 || card.unitNumber > 5)
      ) {
        return false;
      }
      if (
        scopeAxis === '6-10' &&
        (card.isMock || card.unitNumber < 6 || card.unitNumber > 10)
      ) {
        return false;
      }

      // Axis 3: Access / Progress
      if (accessAxis === 'free' && !card.isFreeUnit) return false;
      if (accessAxis === 'vip' && card.isFreeUnit) return false;
      if (accessAxis === 'unstarted' && card.status !== 'not_started') {
        return false;
      }
      if (accessAxis === 'completed' && card.status !== 'completed') {
        return false;
      }

      // Text Search
      if (q) {
        const hay =
          `${card.code} ${card.titleKr} ${card.titleVn} ${card.description} ${card.unitNumber}과`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [unifiedCards, effectiveSkillAxis, scopeAxis, accessAxis, query]);

  const hasActiveFilters =
    (mode === 'library' && skillAxis !== 'all') ||
    scopeAxis !== 'all' ||
    accessAxis !== 'all' ||
    query.trim().length > 0;

  const resetFilters = () => {
    setSkillAxis('all');
    setScopeAxis('all');
    setAccessAxis('all');
    setQuery('');
  };

  const cardSurface = isSlate
    ? 'border border-[#2E3340] bg-[#1E2128]'
    : 'border border-[#E5E7EB] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:shadow-[0_10px_28px_rgba(79,70,229,0.08)]';

  const pillClass = (active: boolean) =>
    active
      ? 'bg-[#4F46E5] text-white shadow-2xs'
      : isSlate
        ? 'border border-[#2E3340] bg-[#16181D] text-slate-300 hover:border-indigo-400 hover:text-white'
        : 'border border-[#E5E7EB] bg-white text-[#64748B] hover:border-indigo-300 hover:text-[#0F172A]';

  const getSkillBadgeStyle = (card: UnifiedExamCard) => {
    if (card.isMock) return 'bg-[#E0F2FE] text-[#0284C7]';
    if (card.skill === 'reading') return 'bg-[#DCFCE7] text-[#15803D]';
    if (card.skill === 'listening') return 'bg-[#FEF3C7] text-[#B45309]';
    return 'bg-[#F3E8FF] text-[#7E22CE]';
  };

  const getSkillBadgeLabel = (card: UnifiedExamCard) => {
    if (card.isMock) return 'ĐỀ THI CHUẨN';
    if (card.skill === 'reading') return '읽기 3';
    if (card.skill === 'listening') return '듣기 3';
    return '문법 3';
  };

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
      {/* HERO: 5-BOOK 3D SWIPABLE DECK + INFINITE MARQUEE + BENTO STUDY HUB */}
      {mode === 'library' && (
        <>
          <BookDeckCarousel items={deckItems} theme={theme} />

          <BentoStudyHub
            theme={theme}
            examDate={examGoal.date}
            examLabel={examGoal.label}
            onUpdateExamDate={onUpdateExamGoal}
            studiedDays={studiedDays}
            onToggleTodayStudied={onToggleStudiedDay}
            avgScore={avgScore}
            streakCount={streakCount}
            readingDone={readingDone}
            listeningDone={listeningDone}
            srsMastered={srsMastered}
            srsTotal={safeSrs.length}
          />
        </>
      )}

      {/* 3-AXIS KOREAN EXAM TAXONOMY LIBRARY */}
      <section id="exam-taxonomy-section" aria-labelledby="sec-exam-taxonomy">
        {/* Section Heading + MP3 Import Button */}
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2
                id="sec-exam-taxonomy"
                className={`text-xl font-extrabold tracking-tight sm:text-2xl ${
                  isSlate ? 'text-white' : 'text-[#0F172A]'
                }`}
              >
                {mode === 'reading'
                  ? 'Kho Đề Đọc Hiểu Kyunghee 3 (읽기 3)'
                  : mode === 'listening'
                    ? 'Kho Đề Nghe Hiểu Kyunghee 3 (듣기 3)'
                    : 'Kho Đề Chuẩn 3 Trục · Kyunghee 3 Taxonomy'}
              </h2>
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-mono text-xs font-bold text-[#4F46E5]">
                {filteredCards.length} đề
              </span>
            </div>
            <p className="mt-1 text-sm text-[#64748B]">
              Lọc tức thì theo Kỹ năng · Phạm vi Bài học (1과–10과) · Trạng thái & Gói — bấm vào bất kỳ đề nào để xem cấu trúc hoặc vào thi ngay
            </p>
          </div>

          <button
            id="btn-section-import-mp3"
            type="button"
            onClick={onOpenImportStudio}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
              isSlate
                ? 'border-[#2E3340] bg-[#1E2128] text-slate-200 hover:border-indigo-400'
                : 'border-[#E5E7EB] bg-white text-[#334155] shadow-2xs hover:border-indigo-300 hover:text-[#4F46E5]'
            }`}
          >
            <FolderUp className="h-3.5 w-3.5 text-[#4F46E5]" />
            + Nạp thư mục MP3 / JSON
          </button>
        </div>

        {/* 3-Axis Taxonomy Filter Bar */}
        <div
          id="taxonomy-filter-bar"
          className={`mb-6 space-y-3.5 rounded-2xl border p-4 sm:p-5 ${
            isSlate
              ? 'border-[#2E3340] bg-[#1E2128]'
              : 'border-[#E5E7EB] bg-white shadow-[0_2px_12px_rgba(15,23,42,0.03)]'
          }`}
        >
          {/* Row 1: Search + Reset */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-md">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="taxonomy-search-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm mã đề (MOCK-R3, KH3-L02), chủ đề, số bài (3과)..."
                className={`w-full rounded-full border py-2 pr-4 pl-10 text-xs font-medium focus:border-[#4F46E5] focus:outline-none ${
                  isSlate
                    ? 'border-[#2E3340] bg-[#16181D] text-white placeholder:text-slate-500'
                    : 'border-slate-200 bg-[#F8F9FC] text-slate-900 placeholder:text-slate-400'
                }`}
              />
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 self-start rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-200 sm:self-auto"
              >
                <RotateCcw className="h-3 w-3" />
                Xóa bộ lọc
              </button>
            )}
          </div>

          {/* 3 Axes */}
          <div className="grid grid-cols-1 gap-3 border-t border-slate-100 pt-3.5 dark:border-[#2E3340] lg:grid-cols-3">
            {/* Axis 1: Skill */}
            {mode === 'library' && (
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#64748B] uppercase">
                  <Filter className="h-3 w-3 text-[#4F46E5]" />
                  Trục 1 · Kỹ năng
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: 'all', label: 'Tất cả' },
                      { id: 'mock', label: 'Đề Tổng hợp' },
                      { id: 'reading', label: '읽기 3' },
                      { id: 'listening', label: '듣기 3' },
                      { id: 'grammar', label: '문법 3' },
                    ] as { id: SkillAxis; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      id={`axis-skill-${opt.id}`}
                      type="button"
                      onClick={() => setSkillAxis(opt.id)}
                      className={`kr-text rounded-full px-3 py-1 text-xs font-semibold transition-colors ${pillClass(
                        skillAxis === opt.id,
                      )}`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Axis 2: Unit Scope */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold tracking-wider text-[#64748B] uppercase">
                Trục 2 · Phạm vi bài học
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'all', label: 'Tất cả bài' },
                    { id: '1-5', label: '1과 – 5과' },
                    { id: '6-10', label: '6과 – 10과' },
                    { id: 'mock', label: 'Flagship Mock' },
                  ] as { id: ScopeAxis; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    id={`axis-scope-${opt.id}`}
                    type="button"
                    onClick={() => setScopeAxis(opt.id)}
                    className={`kr-text rounded-full px-3 py-1 text-xs font-semibold transition-colors ${pillClass(
                      scopeAxis === opt.id,
                    )}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Axis 3: Access & Progress */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold tracking-wider text-[#64748B] uppercase">
                Trục 3 · Gói & Tiến độ
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'all', label: 'Tất cả' },
                    { id: 'free', label: 'Miễn phí' },
                    { id: 'vip', label: 'VIP' },
                    { id: 'unstarted', label: 'Chưa làm' },
                    { id: 'completed', label: 'Đã xong' },
                  ] as { id: AccessAxis; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    id={`axis-access-${opt.id}`}
                    type="button"
                    onClick={() => setAccessAxis(opt.id)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${pillClass(
                      accessAxis === opt.id,
                    )}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Filtered Exam Grid */}
        {filteredCards.length === 0 ? (
          <div
            className={`rounded-2xl border p-10 text-center ${
              isSlate
                ? 'border-[#2E3340] bg-[#1E2128]'
                : 'border-[#E5E7EB] bg-white'
            }`}
          >
            <p className="text-sm font-bold text-[#0F172A] dark:text-white">
              Không tìm thấy bài luyện nào khớp với bộ lọc hiện tại.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-3 rounded-full bg-[#4F46E5] px-4 py-2 text-xs font-bold text-white hover:bg-[#4338CA]"
            >
              Hiển thị toàn bộ kho đề
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredCards.map((card) => (
              <SpotlightCard
                key={card.id}
                id={`unit-card-${card.id}`}
                className={`hover:-translate-y-0.5 ${cardSurface} ${
                  card.isMock ? 'ring-1 ring-indigo-200/80' : ''
                }`}
              >
                <div className="flex h-full flex-col justify-between p-5">
                  <div>
                    {/* Row 1: Skill + Tier Badge | Monospace Code */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`kr-text inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${getSkillBadgeStyle(
                            card,
                          )}`}
                        >
                          {getSkillBadgeLabel(card)}
                          {card.hasMp3 && (
                            <span
                              className="h-2 w-2 rounded-full bg-emerald-500"
                              title="Đã có file MP3 gốc"
                            />
                          )}
                        </span>

                        {card.isFreeUnit ? (
                          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 ring-1 ring-emerald-200/70">
                            MIỄN PHÍ
                          </span>
                        ) : (
                          <span
                            className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                              !card.isLocked
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-gradient-to-r from-amber-100 to-yellow-100 text-amber-800 ring-1 ring-amber-300/70'
                            }`}
                          >
                            <Crown className="h-2.5 w-2.5 text-amber-600" />
                            {card.isMock ? 'VIP ELITE' : 'VIP'}
                          </span>
                        )}
                      </div>

                      <span className="font-mono text-xs font-medium text-[#64748B]">
                        {card.code}
                      </span>
                    </div>

                    {/* Row 2: Title */}
                    <h3
                      className={`kr-text mt-3 line-clamp-2 text-[16px] leading-snug font-bold ${
                        isSlate ? 'text-white' : 'text-[#0F172A]'
                      }`}
                    >
                      {card.titleKr}
                    </h3>

                    {/* Row 3: Description */}
                    <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#64748B]">
                      {card.description}
                    </p>

                    {/* Row 4: Meta */}
                    <div className="mt-4 flex items-center justify-between gap-2 text-xs text-[#64748B]">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 opacity-75" />
                        {card.estimatedMinutes} phút · {card.questionCount} câu
                      </span>
                      <span className="kr-text font-mono text-[11px] text-[#64748B]">
                        {card.subMeta}
                      </span>
                    </div>
                  </div>

                  {/* Row 5: Footer */}
                  <div
                    className={`mt-4 flex items-center justify-between border-t pt-3 ${
                      isSlate ? 'border-[#2E3340]' : 'border-slate-100'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setStartTarget(card.startTarget)}
                      className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors ${
                        isSlate
                          ? 'text-slate-400 hover:text-white'
                          : 'text-[#64748B] hover:text-[#0F172A]'
                      }`}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>
                        {card.bestScore !== undefined
                          ? `Cao nhất ${card.bestScore}%`
                          : 'Xem cấu trúc'}
                      </span>
                    </button>

                    <motion.button
                      whileTap={{ scale: 0.96 }}
                      type="button"
                      onClick={card.onDirectLaunch}
                      className={`inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-semibold text-white transition-colors ${
                        card.isLocked
                          ? 'bg-amber-500 hover:bg-amber-600'
                          : 'bg-[#4F46E5] hover:bg-[#4338CA]'
                      }`}
                    >
                      {card.isLocked ? (
                        <>
                          <Lock className="h-3 w-3" />
                          <span>Mở VIP</span>
                        </>
                      ) : (
                        <>
                          <span>Vào thi</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        )}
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
