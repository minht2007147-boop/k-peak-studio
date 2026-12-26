import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookMarked,
  Camera,
  Check,
  CheckCircle2,
  Plus,
  RotateCcw,
  Sparkles,
  Target,
  Volume2,
} from 'lucide-react';
import { getVocabForUnit } from '../data/unitVocabData';
import { convertScoreToUniversityAndTopik } from '../engines/gradeConverter';
import { findPronunciationTipsInText } from '../engines/koreanLinguisticEngine';
import type { UnitVocabItem } from '../types';

export type MasteryStep = 1 | 2 | 3;

interface UnitMasteryLoopPanelProps {
  unitNumber: number;
  customVocabList?: UnitVocabItem[];
  correctCount: number;
  totalQuestions: number;
  wrongCount: number;
  masteredScore?: number;
  onRetryWrong: () => void;
  onSaveVocabToSrs: (item: UnitVocabItem) => void;
  onSpeakText: (text: string, rate?: number, id?: string) => void;
  onLaunchVocabQuiz: () => void;
  onOpenStoryCard?: () => void;
}

export const UnitMasteryLoopPanel: React.FC<UnitMasteryLoopPanelProps> = ({
  unitNumber,
  customVocabList,
  correctCount,
  totalQuestions,
  wrongCount,
  masteredScore = 0,
  onRetryWrong,
  onSaveVocabToSrs,
  onSpeakText,
  onLaunchVocabQuiz,
  onOpenStoryCard,
}) => {
  const [step, setStep] = useState<MasteryStep>(1);
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [savedAll, setSavedAll] = useState(false);

  const vocabItems = useMemo(() => {
    const base =
      Array.isArray(customVocabList) && customVocabList.length > 0
        ? customVocabList
        : getVocabForUnit(unitNumber);

    return base.map((item) => {
      if (item.phonetic) return item;
      const tips = findPronunciationTipsInText(item.kr);
      return tips[0] ? { ...item, phonetic: tips[0].phonetic } : item;
    });
  }, [customVocabList, unitNumber]);

  const examPct = Math.round(
    (correctCount / Math.max(totalQuestions, 1)) * 100,
  );
  const grade = convertScoreToUniversityAndTopik(examPct);
  const isMastered = masteredScore >= 80;

  const handleSaveOne = (item: UnitVocabItem) => {
    onSaveVocabToSrs(item);
    setSavedIds((prev) => ({ ...prev, [item.id]: true }));
  };

  const handleSaveAll = () => {
    const nextMap: Record<string, boolean> = { ...savedIds };
    vocabItems.forEach((item) => {
      onSaveVocabToSrs(item);
      nextMap[item.id] = true;
    });
    setSavedIds(nextMap);
    setSavedAll(true);
  };

  const ringRadius = 26;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset =
    ringCircumference - (Math.max(examPct, 2) / 100) * ringCircumference;

  return (
    <div
      id="unit-mastery-loop-panel"
      className="space-y-3.5 rounded-2xl border border-indigo-200/90 bg-gradient-to-br from-white via-indigo-50/35 to-amber-50/30 p-4 shadow-xs dark:border-indigo-500/40 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/40"
    >
      {/* Top 3-Step Navigation Pills */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-100 pb-3 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            id="mastery-step-1"
            type="button"
            onClick={() => setStep(1)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold transition-all ${
              step === 1
                ? 'bg-[#4F46E5] text-white shadow-xs'
                : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:text-[#0F172A] dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>1. Kết quả &amp; Xếp loại</span>
          </button>

          <button
            id="mastery-step-2"
            type="button"
            onClick={() => setStep(2)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold transition-all ${
              step === 2
                ? 'bg-[#4F46E5] text-white shadow-xs'
                : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:text-[#0F172A] dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700'
            }`}
          >
            <BookMarked className="h-3.5 w-3.5" />
            <span>2. Sổ Từ vựng bài ({vocabItems.length})</span>
          </button>

          <button
            id="mastery-step-3"
            type="button"
            onClick={() => {
              setStep(3);
              onLaunchVocabQuiz();
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold transition-all ${
              isMastered
                ? 'bg-gradient-to-r from-[#FDE68A] via-[#F59E0B] to-[#D97706] text-[#451A03] shadow-xs'
                : step === 3
                  ? 'bg-[#4F46E5] text-white'
                  : 'bg-white text-[#4F46E5] ring-1 ring-indigo-200 hover:bg-indigo-50 dark:bg-slate-800 dark:text-indigo-300 dark:ring-indigo-500/40'
            }`}
          >
            <Target className="h-3.5 w-3.5" />
            <span>
              {isMastered
                ? `3. ✓ MASTERED (${masteredScore}%)`
                : '3. Mini-Quiz Chốt bài (2p)'}
            </span>
          </button>
        </div>

        {isMastered && (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-[10px] font-black text-amber-900 ring-1 ring-amber-300">
            <Sparkles className="h-3 w-3 text-amber-600" />
            MASTERED
          </span>
        )}
      </div>

      {/* STEP 1: Donut Score + University A+/TOPIK Classification Card + Story 9:16 CTA */}
      {step === 1 && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              {/* Donut Progress Ring */}
              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
                <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
                  <circle
                    cx="32"
                    cy="32"
                    r={ringRadius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6"
                    className="text-indigo-100 dark:text-slate-800"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r={ringRadius}
                    fill="none"
                    stroke="#4F46E5"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                  />
                </svg>
                <span className="absolute font-mono text-xs font-black text-[#1E1B4B] dark:text-white">
                  {examPct}%
                </span>
              </div>

              {/* University Grade + TOPIK Estimate Card */}
              <div data-testid="university-grade-card">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-xs font-black shadow-2xs ${grade.letterColorClass}`}
                  >
                    <Award className="h-3.5 w-3.5" />
                    {grade.letterGrade} ({grade.score10}/10)
                  </span>
                  <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-extrabold text-[#312E81] dark:bg-indigo-950 dark:text-indigo-200">
                    {grade.topikEstimate}
                  </span>
                </div>

                <div className="mt-1 text-base font-black">
                  {correctCount} / {totalQuestions} câu đúng
                </div>
                <p className="text-[11.5px] text-slate-600 dark:text-slate-300">
                  {grade.encouragementVn}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {onOpenStoryCard && (
                <button
                  id="btn-open-story-card"
                  type="button"
                  onClick={onOpenStoryCard}
                  className="inline-flex items-center gap-1.5 rounded-full border border-indigo-300 bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#312E81] shadow-2xs transition-colors hover:bg-indigo-50 dark:border-indigo-500/40 dark:bg-slate-800 dark:text-indigo-200"
                >
                  <Camera className="h-3.5 w-3.5 text-[#4F46E5]" />
                  <span>📸 Tải thẻ kết quả (Story 9:16)</span>
                </button>
              )}
              {wrongCount > 0 && (
                <button
                  type="button"
                  onClick={onRetryWrong}
                  className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-amber-600"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Làm lại {wrongCount} câu sai
                </button>
              )}
              <button
                id="btn-goto-step-2"
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#4F46E5] px-4 py-1.5 text-xs font-extrabold text-white hover:bg-[#4338CA]"
              >
                <span>Chốt {vocabItems.length} từ vựng</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: Unit-Specific Vocabulary & Collocations List */}
      {step === 2 && (
        <div data-testid="mastery-step-2-vocab-list" className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="font-mono text-[11px] font-bold tracking-wider text-[#4F46E5] uppercase dark:text-indigo-300">
                Bước 2 / 3 · Sổ Từ vựng &amp; Cụm từ ăn điểm của bài
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Nghe phát âm chuẩn <code className="font-mono">ko-KR</code> và nạp vào Sổ SRS trước khi bước vào Mini-Quiz 2 phút.
              </p>
            </div>

            <button
              id="btn-save-all-unit-vocab"
              type="button"
              onClick={handleSaveAll}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-extrabold transition-colors ${
                savedAll
                  ? 'bg-emerald-600 text-white'
                  : 'bg-indigo-100 text-[#312E81] hover:bg-indigo-200 dark:bg-indigo-950 dark:text-indigo-200'
              }`}
            >
              {savedAll ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Đã lưu toàn bộ vào SRS</span>
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  <span>+ Lưu tất cả vào SRS</span>
                </>
              )}
            </button>
          </div>

          <div className="grid max-h-[340px] grid-cols-1 gap-2 overflow-y-auto pr-1">
            {vocabItems.map((item) => {
              const isSaved = Boolean(savedIds[item.id]);
              return (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-700 dark:bg-slate-800/90"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="kr-text text-sm font-extrabold text-[#0F172A] dark:text-white">
                        {item.kr}
                      </span>
                      {item.phonetic && (
                        <span className="rounded bg-amber-100/80 px-1.5 py-0.2 font-mono text-[10.5px] font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-200">
                          {item.phonetic}
                        </span>
                      )}
                      <span className="rounded bg-slate-100 px-1.5 py-0.2 text-[10px] font-semibold text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                        {item.pos}
                      </span>
                      <span className="text-xs font-bold text-[#4F46E5] dark:text-indigo-300">
                        — {item.vn}
                      </span>
                    </div>
                    <p className="kr-text mt-1 text-xs text-slate-600 dark:text-slate-300">
                      {item.exampleKr}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {item.exampleVn}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        onSpeakText(item.kr, 0.9, `step2-voc-${item.id}`)
                      }
                      title="Nghe phát âm từ"
                      className="rounded-lg border border-slate-200 p-1.5 text-[#4F46E5] hover:bg-indigo-50 dark:border-slate-600"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSaveOne(item)}
                      className={`inline-flex items-center gap-0.5 rounded-lg px-2 py-1 text-[11px] font-bold transition-colors ${
                        isSaved
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                          : 'bg-indigo-50 text-[#4F46E5] hover:bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-200'
                      }`}
                    >
                      {isSaved ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>SRS</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3 w-3" />
                          <span>SRS</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end pt-1">
            <button
              id="btn-goto-step-3-quiz"
              type="button"
              onClick={() => {
                setStep(3);
                onLaunchVocabQuiz();
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#312E81] px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:brightness-105"
            >
              <Target className="h-3.5 w-3.5" />
              <span>Bước 3: Vào Mini-Quiz Chốt bài (Mở khóa ✓ MASTERED)</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3 Summary Strip when Modal is closed */}
      {step === 3 && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-mono text-[11px] font-bold tracking-wider text-[#4F46E5] uppercase dark:text-indigo-300">
              Bước 3 / 3 · Mini-Quiz Từ vựng Chốt bài (2 phút)
            </div>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
              {isMastered
                ? `Xuất sắc! Bạn đã đạt ${masteredScore}% và mở khóa con dấu ánh kim ✓ MASTERED cho bài học này.`
                : 'Hoàn thành ≥ 80% số câu trong Mini-Quiz xoay vòng 3 chế độ để gắn huy hiệu ✓ MASTERED lên bìa bài học.'}
            </p>
          </div>
          <button
            id="btn-open-vocab-quiz"
            type="button"
            onClick={onLaunchVocabQuiz}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#4F46E5] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#4338CA]"
          >
            <Target className="h-3.5 w-3.5" />
            <span>{isMastered ? 'Luyện lại Mini-Quiz' : 'Mở Mini-Quiz ngay →'}</span>
          </button>
        </div>
      )}
    </div>
  );
};
