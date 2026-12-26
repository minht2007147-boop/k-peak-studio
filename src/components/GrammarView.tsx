import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Clock,
  Crown,
  Lock,
  Search,
  Volume2,
} from 'lucide-react';
import { GRAMMAR_PATTERNS } from '../data/grammarData';
import { GRAMMAR_MOCK_PACK, GRAMMAR_UNIT_PACKS } from '../data/grammarUnits';
import type {
  ExamTheme,
  GrammarUnitPack,
  UnitProgress,
  VipStatus,
} from '../types';
import { SpotlightCard } from './SpotlightCard';

interface GrammarViewProps {
  theme: ExamTheme;
  vipStatus: VipStatus;
  progressMap: Record<string, UnitProgress>;
  vocabMasteredMap?: Record<string, number>;
  onOpenGrammarPack: (pack: GrammarUnitPack) => void;
  onOpenIrregularDrill: () => void;
  onRequestVipUnlock: (title: string) => void;
  onSpeakText: (text: string, rate?: number, id?: string) => void;
  speakingId: string | null;
}

export const GrammarView: React.FC<GrammarViewProps> = ({
  theme,
  vipStatus,
  progressMap,
  vocabMasteredMap = {},
  onOpenGrammarPack,
  onOpenIrregularDrill,
  onRequestVipUnlock,
  onSpeakText,
  speakingId,
}) => {
  const [subTab, setSubTab] = useState<'rooms' | 'guide'>('rooms');
  const [search, setSearch] = useState('');
  const [selectedUnit, setSelectedUnit] = useState<number>(0);

  const isSlate = theme === 'slate';
  const hasVip = vipStatus.tier !== 'free';
  const hasElite = vipStatus.tier === 'vip_elite';

  const cardSurface = isSlate
    ? 'border border-[#252F48] bg-[#131826]'
    : 'border border-slate-200/85 bg-white shadow-[0_12px_32px_-12px_rgba(30,27,75,0.08)]';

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

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex rounded-full bg-[#F3E8FF] px-2.5 py-0.5 text-xs font-semibold text-[#7E22CE]">
            문법 3+ · Kyunghee 3 &amp; TOPIK II
          </span>
          <h1
            className={`mt-2 text-2xl font-extrabold tracking-tight ${
              isSlate ? 'text-white' : 'text-[#0F172A]'
            }`}
          >
            Ngữ pháp 3+ · Trị Cặp Dễ Nhầm, Chia Bất Quy Tắc &amp; Sổ tay 28 Cấu trúc
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Phòng thi 2 cột kéo được, điền chỗ trống [ ㉠ ] [ ㉡ ], Soi Ngữ pháp X-Ray và Vòng lặp Chốt Từ vựng 3 bước.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            id="btn-open-irregular-drill"
            type="button"
            onClick={onOpenIrregularDrill}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FDE68A] via-[#F59E0B] to-[#D97706] px-4 py-2 text-xs font-black text-[#451A03] shadow-sm hover:brightness-105"
          >
            <span>⚡ Phản xạ Bất quy tắc (ㅂ·ㄷ·ㄹ·르·ㅎ·ㅅ)</span>
          </button>
          <button
            id="grammar-tab-rooms"
            type="button"
            onClick={() => setSubTab('rooms')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              subTab === 'rooms'
                ? 'bg-[#4F46E5] text-white'
                : isSlate
                  ? 'border border-[#252F48] bg-[#131826] text-slate-300'
                  : 'border border-slate-200 bg-white text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            Phòng Luyện Đề ({GRAMMAR_UNIT_PACKS.length} bài + Mock)
          </button>
          <button
            id="grammar-tab-guide"
            type="button"
            onClick={() => setSubTab('guide')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              subTab === 'guide'
                ? 'bg-[#4F46E5] text-white'
                : isSlate
                  ? 'border border-[#252F48] bg-[#131826] text-slate-300'
                  : 'border border-slate-200 bg-white text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Sổ tay Ngữ pháp ({GRAMMAR_PATTERNS.length})
          </button>
        </div>
      </div>

      {subTab === 'rooms' ? (
        <div className="space-y-6">
          {/* Flagship Grammar Mock Banner */}
          <SpotlightCard
            borderGlowColor="rgba(4, 120, 87, 0.55)"
            className={`border-emerald-200 ${cardSurface}`}
          >
            <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-bold text-[#15803D]">
                    FLAGSHIP MOCK · MOCK-G3
                  </span>
                  {!hasElite && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800">
                      <Crown className="h-3 w-3 text-amber-600" />
                      VIP ELITE
                    </span>
                  )}
                </div>
                <h2
                  className={`kr-text mt-2 text-lg font-extrabold ${
                    isSlate ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  {GRAMMAR_MOCK_PACK.titleKr}
                </h2>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  {GRAMMAR_MOCK_PACK.titleVn} · Có thanh kéo 2 bên &amp; Bảng công thức tham chiếu
                </p>
              </div>
              <motion.button
                whileTap={{ scale: 0.96 }}
                id="btn-launch-grammar-mock"
                type="button"
                onClick={() =>
                  hasElite
                    ? onOpenGrammarPack(GRAMMAR_MOCK_PACK)
                    : onRequestVipUnlock('Đề thi Tổng hợp Ngữ pháp 3 (MOCK-G3)')
                }
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#4F46E5] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#4338CA]"
              >
                {hasElite ? (
                  <>
                    <span>Vào phòng thi 25 câu</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    <Lock className="h-3.5 w-3.5" />
                    <span>Mở khóa VIP ELITE</span>
                  </>
                )}
              </motion.button>
            </div>
          </SpotlightCard>

          {/* Grammar Practice Units Grid (including Confusable Pairs Mastery Packs) */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {GRAMMAR_UNIT_PACKS.map((gp) => {
              const isFreeUnit =
                Boolean(gp.isFreeOverride) ||
                gp.unitNumber <= 3 ||
                gp.unitNumber >= 11;
              const isLocked = !isFreeUnit && !hasVip;
              const prog = progressMap[gp.id];
              const isMastered = (vocabMasteredMap[gp.id] ?? 0) >= 80;

              return (
                <SpotlightCard
                  key={gp.id}
                  id={`grammar-room-card-${gp.id}`}
                  className={`hover:-translate-y-0.5 ${cardSurface}`}
                >
                  <div className="flex h-full flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              gp.isConfusablePack
                                ? 'bg-rose-100 text-rose-800'
                                : 'bg-[#F3E8FF] text-[#7E22CE]'
                            }`}
                          >
                            {gp.isConfusablePack ? 'CẶP DỄ NHẦM' : '문법 3+'}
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
                          {isMastered && (
                            <span className="rounded-full bg-gradient-to-r from-[#FDE68A] to-[#F59E0B] px-2 py-0.5 font-mono text-[10px] font-black text-[#451A03]">
                              ✓ MASTERED
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-xs text-[#64748B]">
                          {gp.code}
                        </span>
                      </div>

                      <h3
                        className={`kr-text mt-3 text-[16px] font-bold ${
                          isSlate ? 'text-white' : 'text-[#0F172A]'
                        }`}
                      >
                        {gp.titleKr}
                      </h3>
                      <p className="mt-1.5 text-[13px] text-[#64748B]">
                        {gp.titleVn}
                      </p>

                      <div className="mt-4 flex items-center justify-between text-xs text-[#64748B]">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5" />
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
                          : 'Kéo thả · Hội thoại A–B'}
                      </span>
                      <motion.button
                        whileTap={{ scale: 0.96 }}
                        type="button"
                        onClick={() =>
                          isLocked
                            ? onRequestVipUnlock(`${gp.unitNumber}과 문법 · ${gp.titleKr}`)
                            : onOpenGrammarPack(gp)
                        }
                        className={`inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-semibold text-white ${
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
        </div>
      ) : (
        /* SỔ TAY NGỮ PHÁP 28 CẤU TRÚC */
        <div className="space-y-5">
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
                    ? 'border-[#2E3340] bg-[#16181D] text-white'
                    : 'border-slate-200 bg-[#F8F9FC] text-slate-900'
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
                      : 'bg-slate-100 text-slate-600'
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
                        : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {u}과
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {filteredPatterns.map((g) => (
              <SpotlightCard key={g.id} className={cardSurface}>
                <article className="flex h-full flex-col justify-between p-5">
                  <div>
                    <span className="kr-text rounded-full bg-[#F3E8FF] px-2.5 py-0.5 text-xs font-semibold text-[#7E22CE]">
                      {g.unitNumber}과 · 문법 3
                    </span>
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
                                  : 'bg-white text-[#4F46E5] ring-1 ring-slate-200 hover:bg-indigo-50'
                              }`}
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
              </SpotlightCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
