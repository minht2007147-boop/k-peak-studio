import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Clock,
  Crown,
  Eye,
  FolderUp,
  Lock,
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
import { Book3DCard } from './Book3DCard';
import { SpotlightCard } from './SpotlightCard';
import { UnitPreviewModal } from './UnitPreviewModal';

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
}

type ReadingQuickFilter = 'all' | '1-5' | '6-10' | 'unstarted';

function getUnitCode(unit: UnitPack): string {
  if (unit.isMockExam) {
    return unit.skill === 'reading' ? 'MOCK-R3' : 'MOCK-L3';
  }
  const prefix = unit.skill === 'reading' ? 'KH3-R' : 'KH3-L';
  return `${prefix}${String(unit.unitNumber).padStart(2, '0')}`;
}

function getCardDescription(unit: UnitPack): string {
  const types: string[] = [];
  if (unit.questions.some((q) => q.type === 'cross_pane_match')) {
    types.push('Kéo thả xuyên cột');
  }
  if (unit.questions.some((q) => q.type === 'mcq')) {
    types.push('Trắc nghiệm');
  }
  if (unit.questions.some((q) => q.type === 'ox')) {
    types.push('Đúng/Sai O·X');
  }
  return `${unit.titleVn} · ${types.join(' · ')}`;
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
}) => {
  const [readingFilter, setReadingFilter] = useState<ReadingQuickFilter>('all');
  const [previewTarget, setPreviewTarget] = useState<{
    unit: UnitPack;
    code: string;
  } | null>(null);

  const isSlate = theme === 'slate';
  const hasVip = vipStatus.tier !== 'free';
  const hasElite = vipStatus.tier === 'vip_elite';

  const mockReading = units.find((u) => u.isMockExam && u.skill === 'reading');
  const mockListening = units.find((u) => u.isMockExam && u.skill === 'listening');

  const readingUnits = useMemo(
    () =>
      units
        .filter((u) => u.skill === 'reading' && !u.isMockExam)
        .sort((a, b) => a.unitNumber - b.unitNumber),
    [units],
  );

  const listeningUnits = useMemo(
    () =>
      units
        .filter((u) => u.skill === 'listening' && !u.isMockExam)
        .sort((a, b) => a.unitNumber - b.unitNumber),
    [units],
  );

  const filteredReading = useMemo(() => {
    return readingUnits.filter((u) => {
      if (readingFilter === '1-5') return u.unitNumber >= 1 && u.unitNumber <= 5;
      if (readingFilter === '6-10') return u.unitNumber >= 6 && u.unitNumber <= 10;
      if (readingFilter === 'unstarted') {
        const p = progressMap[u.id];
        return !p || p.status === 'not_started';
      }
      return true;
    });
  }, [readingUnits, readingFilter, progressMap]);

  // Metrics for Bento Hub
  const avgScore =
    history.length > 0
      ? Math.round(
          history.reduce((acc, h) => acc + h.scorePercent, 0) / history.length,
        )
      : null;
  const readingDone = readingUnits.filter(
    (u) => progressMap[u.id]?.status === 'completed',
  ).length;
  const listeningDone = listeningUnits.filter(
    (u) => progressMap[u.id]?.status === 'completed',
  ).length;
  const srsMastered = srsCards.filter((c) => c.status === 'mastered').length;

  const cardSurface = isSlate
    ? 'border border-[#2E3340] bg-[#1E2128]'
    : 'border border-[#E5E7EB] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:shadow-[0_10px_28px_rgba(79,70,229,0.08)]';

  const renderStandardCard = (unit: UnitPack) => {
    const code = getUnitCode(unit);
    const prog = progressMap[unit.id];
    const isFreeUnit = unit.unitNumber >= 1 && unit.unitNumber <= 3;
    const isLocked = !isFreeUnit && !hasVip;
    const hasMp3 =
      unit.skill === 'listening' &&
      Boolean(
        audioMetaMap[`unit:${unit.id}`] ||
          (unit.trackNumber && audioMetaMap[`track:${unit.trackNumber}`]),
      );

    const handleLaunch = () => {
      if (isLocked) {
        onRequestVipUnlock(`${unit.unitNumber}과 · ${unit.titleKr}`);
      } else {
        onOpenUnit(unit);
      }
    };

    return (
      <SpotlightCard
        key={unit.id}
        id={`unit-card-${unit.id}`}
        className={`hover:-translate-y-0.5 ${cardSurface}`}
      >
        <div className="flex h-full flex-col justify-between p-5">
          <div>
            {/* Row 1: Skill + Tier Badge | Monospace Code */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    unit.skill === 'reading'
                      ? 'bg-[#DCFCE7] text-[#15803D]'
                      : 'bg-[#FEF3C7] text-[#B45309]'
                  }`}
                >
                  {unit.skill === 'reading' ? '읽기 3' : '듣기 3'}
                  {hasMp3 && (
                    <span
                      className="h-2 w-2 rounded-full bg-emerald-500"
                      title="Đã có file MP3 gốc"
                    />
                  )}
                </span>

                {isFreeUnit ? (
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 ring-1 ring-emerald-200/70">
                    MIỄN PHÍ
                  </span>
                ) : (
                  <span
                    className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                      hasVip
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-gradient-to-r from-amber-100 to-yellow-100 text-amber-800 ring-1 ring-amber-300/70'
                    }`}
                  >
                    <Crown className="h-2.5 w-2.5 text-amber-600" />
                    VIP
                  </span>
                )}
              </div>

              <span className="font-mono text-xs font-medium text-[#64748B]">
                {code}
              </span>
            </div>

            {/* Row 2: Title */}
            <h3
              className={`kr-text mt-3 line-clamp-2 text-[16px] leading-snug font-bold ${
                isSlate ? 'text-white' : 'text-[#0F172A]'
              }`}
            >
              {unit.titleKr}
            </h3>

            {/* Row 3: Description */}
            <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#64748B]">
              {getCardDescription(unit)}
            </p>

            {/* Row 4: Meta */}
            <div className="mt-4 flex items-center justify-between gap-2 text-xs text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 opacity-75" />
                {unit.estimatedMinutes} phút · {unit.questions.length} câu
              </span>
              <span className="kr-text font-mono text-[11px] text-[#64748B]">
                {unit.unitNumber}과 · Kyunghee 3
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
              onClick={() => setPreviewTarget({ unit, code })}
              className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors ${
                isSlate
                  ? 'text-slate-400 hover:text-white'
                  : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              <span>
                {prog?.bestScore !== undefined
                  ? `Cao nhất ${prog.bestScore}%`
                  : 'Xem cấu trúc'}
              </span>
            </button>

            <motion.button
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={handleLaunch}
              className={`inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                isLocked
                  ? 'bg-amber-500 text-white hover:bg-amber-600'
                  : 'bg-[#4F46E5] text-white hover:bg-[#4338CA]'
              }`}
            >
              {isLocked ? (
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
    );
  };

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* SECTION 1: 3 FLAGSHIP 3D BOOKS + BENTO STUDY COMMAND HUB (Overview only) */}
      {mode === 'library' && (
        <>
          <section aria-labelledby="sec-flagship-books">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h1
                  id="sec-flagship-books"
                  className={`text-xl font-extrabold tracking-tight sm:text-2xl ${
                    isSlate ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  3 Cuốn Đề Tuyển Chọn · Kyunghee 3 Flagship
                </h1>
                <p className="mt-1 text-sm text-[#64748B]">
                  Rê chuột lên bìa sách 3D để khám phá · Đề chuẩn bấm giờ sát cấu trúc thi học phần
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-[#64748B]">
                MOCK-R3 · MOCK-L3 · MOCK-G3
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {mockReading && (
                <Book3DCard
                  id="flagship-book-reading"
                  rankLabel="#1"
                  code="MOCK-R3"
                  badgeText="ĐỌC 3 CHUẨN"
                  titleEn="Kyunghee 3 Reading Flagship Mock"
                  titleKr="경희 한국어 읽기 3 종합 모의고사"
                  subtitleVn="Đề thi chuẩn Đọc 3 · Kéo thả tiêu đề xuyên cột · Giải thích 4 lớp"
                  metaText="30 phút · 15 câu"
                  color="gold"
                  theme={theme}
                  isVipLocked={!hasElite}
                  bestScore={progressMap[mockReading.id]?.bestScore}
                  onStart={() =>
                    hasElite
                      ? onOpenUnit(mockReading)
                      : onRequestVipUnlock('Kyunghee 3 Reading Flagship Mock (MOCK-R3)')
                  }
                />
              )}

              {mockListening && (
                <Book3DCard
                  id="flagship-book-listening"
                  rankLabel="#2"
                  code="MOCK-L3"
                  badgeText="FULL AUDIO"
                  titleEn="Kyunghee 3 Listening Full Audio Mock"
                  titleKr="경희 한국어 듣기 3 종합 모의고사"
                  subtitleVn="Đề thi chuẩn Nghe 3 · Sơ đồ kéo thả · Nhảy đoạn dẫn chứng MP3/TTS"
                  metaText="25 phút · 15 câu"
                  color="sapphire"
                  theme={theme}
                  isVipLocked={!hasElite}
                  bestScore={progressMap[mockListening.id]?.bestScore}
                  onStart={() =>
                    hasElite
                      ? onOpenUnit(mockListening)
                      : onRequestVipUnlock('Kyunghee 3 Listening Full Audio Mock (MOCK-L3)')
                  }
                />
              )}

              <Book3DCard
                id="flagship-book-grammar"
                rankLabel="#3"
                code="MOCK-G3"
                badgeText="NGỮ PHÁP SÂU"
                titleEn="Kyunghee 3 Grammar Intensive Mock"
                titleKr="경희 한국어 문법 3 심화 모의고사"
                subtitleVn="Đề chuyên sâu Ngữ pháp 3 · Hội thoại A–B · Tìm câu sai · Nối câu"
                metaText="25 phút · 25 câu"
                color="emerald"
                theme={theme}
                isVipLocked={!hasElite}
                bestScore={progressMap[GRAMMAR_MOCK_PACK.id]?.bestScore}
                onStart={() =>
                  hasElite
                    ? onOpenGrammarPack(GRAMMAR_MOCK_PACK)
                    : onRequestVipUnlock('Kyunghee 3 Grammar Intensive Mock (MOCK-G3)')
                }
              />
            </div>
          </section>

          {/* BENTO STUDY COMMAND HUB */}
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
            srsTotal={srsCards.length}
          />
        </>
      )}

      {/* SECTION 2: LUYỆN ĐỌC HIỂU TỪNG BÀI (읽기 3 — 10 BÀI) */}
      {(mode === 'library' || mode === 'reading') && (
        <section aria-labelledby="sec-reading-units">
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2.5">
                <h2
                  id="sec-reading-units"
                  className={`text-lg font-extrabold tracking-tight sm:text-xl ${
                    isSlate ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  Luyện Đọc hiểu từng bài (<span className="kr-text">읽기 3</span>)
                </h2>
                <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#15803D]">
                  {readingUnits.length} bài
                </span>
              </div>
              <p className="mt-1 text-sm text-[#64748B]">
                Thanh kéo 2 bên · Highlight 2 tầng trên cả bài đọc & đáp án · Quiz Từ vựng Chốt bài
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: '1-5', label: '1과–5과' },
                  { id: '6-10', label: '6과–10과' },
                  { id: 'unstarted', label: 'Chưa làm' },
                ] as { id: ReadingQuickFilter; label: string }[]
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setReadingFilter(f.id)}
                  className={`kr-text rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    readingFilter === f.id
                      ? 'bg-[#4F46E5] text-white'
                      : isSlate
                        ? 'border border-[#2E3340] bg-[#1E2128] text-slate-300 hover:text-white'
                        : 'border border-[#E5E7EB] bg-white text-[#64748B] hover:border-indigo-300 hover:text-[#0F172A]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredReading.map((unit) => renderStandardCard(unit))}
          </div>
        </section>
      )}

      {/* SECTION 3: LUYỆN NGHE HIỂU TỪNG BÀI (듣기 3 — 10 BÀI) */}
      {(mode === 'library' || mode === 'listening') && (
        <section aria-labelledby="sec-listening-units">
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2.5">
                <h2
                  id="sec-listening-units"
                  className={`text-lg font-extrabold tracking-tight sm:text-xl ${
                    isSlate ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  Luyện Nghe hiểu từng bài (<span className="kr-text">듣기 3</span>)
                </h2>
                <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#B45309]">
                  {listeningUnits.length} bài
                </span>
              </div>
              <p className="mt-1 text-sm text-[#64748B]">
                Phiếu ghi chú kéo thả · Transcript Shadowing & Highlight 2 tầng · Chấm xanh = có MP3 gốc
              </p>
            </div>

            <button
              id="btn-section-import-mp3"
              type="button"
              onClick={onOpenImportStudio}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                isSlate
                  ? 'border-[#2E3340] bg-[#1E2128] text-slate-200 hover:border-indigo-400'
                  : 'border-[#E5E7EB] bg-white text-[#334155] shadow-2xs hover:border-indigo-300 hover:text-[#4F46E5]'
              }`}
            >
              <FolderUp className="h-3.5 w-3.5 text-[#4F46E5]" />
              + Nạp thư mục MP3
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {listeningUnits.map((unit) => renderStandardCard(unit))}
          </div>
        </section>
      )}

      {/* SECTION 4: LUYỆN NGỮ PHÁP 3 TỪNG BÀI (문법 3 — 10 BÀI) on Library overview */}
      {mode === 'library' && (
        <section aria-labelledby="sec-grammar-units">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-2.5">
                <h2
                  id="sec-grammar-units"
                  className={`text-lg font-extrabold tracking-tight sm:text-xl ${
                    isSlate ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  Phòng Luyện Ngữ pháp 3 (<span className="kr-text">문법 3</span>)
                </h2>
                <span className="rounded-full bg-[#F3E8FF] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#7E22CE]">
                  {GRAMMAR_UNIT_PACKS.length} bài
                </span>
              </div>
              <p className="mt-1 text-sm text-[#64748B]">
                Phòng thi 2 cột kéo được · Kéo thả chỗ trống [ ㉠ ] [ ㉡ ] · Giải thích 4 lớp & Quiz từ vựng
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {GRAMMAR_UNIT_PACKS.map((gp) => {
              const isFreeUnit = gp.unitNumber <= 3;
              const isLocked = !isFreeUnit && !hasVip;
              const prog = progressMap[gp.id];

              return (
                <SpotlightCard
                  key={gp.id}
                  id={`unit-card-${gp.id}`}
                  className={`hover:-translate-y-0.5 ${cardSurface}`}
                >
                  <div className="flex h-full flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className="rounded-full bg-[#F3E8FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#7E22CE]">
                            문법 3
                          </span>
                          {isFreeUnit ? (
                            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 ring-1 ring-emerald-200/70">
                              MIỄN PHÍ
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800">
                              <Crown className="h-2.5 w-2.5 text-amber-600" />
                              VIP
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-xs font-medium text-[#64748B]">
                          {gp.code}
                        </span>
                      </div>

                      <h3
                        className={`kr-text mt-3 line-clamp-2 text-[16px] leading-snug font-bold ${
                          isSlate ? 'text-white' : 'text-[#0F172A]'
                        }`}
                      >
                        {gp.titleKr}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-[13px] text-[#64748B]">
                        {gp.titleVn}
                      </p>

                      <div className="mt-4 flex items-center justify-between text-xs text-[#64748B]">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 opacity-75" />
                          {gp.estimatedMinutes} phút · {gp.questions.length} câu
                        </span>
                        <span className="kr-text font-mono text-[11px]">
                          {gp.unitNumber}과 · {gp.patterns.length} cấu trúc
                        </span>
                      </div>
                    </div>

                    <div
                      className={`mt-4 flex items-center justify-between border-t pt-3 ${
                        isSlate ? 'border-[#2E3340]' : 'border-slate-100'
                      }`}
                    >
                      <span className="text-xs font-medium text-[#64748B]">
                        {prog?.bestScore !== undefined
                          ? `Cao nhất ${prog.bestScore}%`
                          : 'Kéo thả · Hội thoại'}
                      </span>

                      <motion.button
                        whileTap={{ scale: 0.96 }}
                        type="button"
                        onClick={() =>
                          isLocked
                            ? onRequestVipUnlock(`${gp.unitNumber}과 문법 · ${gp.titleKr}`)
                            : onOpenGrammarPack(gp)
                        }
                        className={`inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-semibold text-white transition-colors ${
                          isLocked
                            ? 'bg-amber-500 hover:bg-amber-600'
                            : 'bg-[#4F46E5] hover:bg-[#4338CA]'
                        }`}
                      >
                        {isLocked ? (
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
              );
            })}
          </div>
        </section>
      )}

      {/* Preview Structure Modal */}
      <UnitPreviewModal
        unit={previewTarget?.unit ?? null}
        code={previewTarget?.code ?? ''}
        progress={
          previewTarget ? progressMap[previewTarget.unit.id] : undefined
        }
        onClose={() => setPreviewTarget(null)}
        onStart={(u) => {
          const isLocked =
            !u.isMockExam && u.unitNumber > 3 && !hasVip;
          if (isLocked) {
            onRequestVipUnlock(`${u.unitNumber}과 · ${u.titleKr}`);
          } else {
            onOpenUnit(u);
          }
        }}
      />
    </div>
  );
};
