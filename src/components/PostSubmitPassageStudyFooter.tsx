import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookMarked,
  Check,
  ChevronDown,
  ChevronUp,
  Languages,
  Plus,
  Target,
  Volume2,
} from 'lucide-react';
import { getExpandedVocabForUnit } from '../data/unitVocabData';
import {
  findPronunciationTipsInText,
  getParagraphTranslationData,
} from '../engines/koreanLinguisticEngine';
import type { UnitPack, UnitVocabItem } from '../types';

type VocabPosFilter = 'all' | 'noun' | 'verb_adj' | 'phrase';

function matchesPosFilter(pos: string, filter: VocabPosFilter): boolean {
  if (filter === 'all') return true;
  const p = pos.toLowerCase();
  if (filter === 'noun') return p === 'danh từ';
  if (filter === 'verb_adj') return p.includes('động từ') && !p.includes('cụm') || p.includes('tính từ') && !p.includes('cụm') || p.includes('phó từ');
  return p.includes('cụm') || p.includes('thành ngữ') || p.includes('biểu hiện');
}

interface PostSubmitPassageStudyFooterProps {
  unit: UnitPack;
  onSaveVocabToSrs: (item: UnitVocabItem) => void;
  onSpeakText: (text: string, rate?: number, id?: string) => void;
  onLaunchVocabQuiz: () => void;
}

function renderHighlightedVn(fullVn: string, evidencePhrases: string[]) {
  const cleanPhrases = evidencePhrases.filter((p) => p && p.trim().length > 3);
  if (cleanPhrases.length === 0) return fullVn;

  let parts: { text: string; bold: boolean }[] = [{ text: fullVn, bold: false }];
  for (const phrase of cleanPhrases) {
    const next: { text: string; bold: boolean }[] = [];
    for (const seg of parts) {
      if (seg.bold || !seg.text.includes(phrase)) {
        next.push(seg);
        continue;
      }
      const splitArr = seg.text.split(phrase);
      splitArr.forEach((chunk, idx) => {
        if (chunk) next.push({ text: chunk, bold: false });
        if (idx < splitArr.length - 1) {
          next.push({ text: phrase, bold: true });
        }
      });
    }
    parts = next;
  }

  return parts.map((seg, i) =>
    seg.bold ? (
      <strong
        key={i}
        className="rounded bg-amber-200/70 px-1 font-extrabold text-[#1E1B4B] dark:bg-amber-400/25 dark:text-amber-200"
      >
        {seg.text}
      </strong>
    ) : (
      <React.Fragment key={i}>{seg.text}</React.Fragment>
    ),
  );
}

/**
 * Automatically displayed directly underneath each Reading passage (and Listening transcript)
 * immediately after submitting the exam:
 * 1. Full Passage Vietnamese Translation (section-by-section with bolded evidence phrases)
 * 2. Complete Exam Revision Vocabulary List (15–20 words with phonetic assimilation, POS filter, examples, ko-KR audio & 1-click SRS)
 */
export const PostSubmitPassageStudyFooter: React.FC<
  PostSubmitPassageStudyFooterProps
> = ({ unit, onSaveVocabToSrs, onSpeakText, onLaunchVocabQuiz }) => {
  const [translationExpanded, setTranslationExpanded] = useState(true);
  const [vocabExpanded, setVocabExpanded] = useState(true);
  const [posFilter, setPosFilter] = useState<VocabPosFilter>('all');
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [savedAll, setSavedAll] = useState(false);

  const paragraphTranslations = useMemo(() => {
    if (unit.skill !== 'reading' || !Array.isArray(unit.paragraphs)) return [];
    return unit.paragraphs
      .map((para, idx) => {
        const data = getParagraphTranslationData(unit.id, para, unit.questions);
        return {
          id: para.id,
          index: idx + 1,
          fullVn: data.fullVn,
          evidencePhrasesVn: data.evidenceSentencesVn,
        };
      })
      .filter((p) => Boolean(p.fullVn));
  }, [unit]);

  const vocabItems = useMemo(() => {
    const base = getExpandedVocabForUnit(unit.unitNumber, unit.id, unit.vocabList);

    return base.map((item) => {
      if (item.phonetic) return item;
      const tips = findPronunciationTipsInText(item.kr);
      return tips[0] ? { ...item, phonetic: tips[0].phonetic } : item;
    });
  }, [unit.vocabList, unit.unitNumber, unit.id]);

  const filteredVocabItems = useMemo(
    () => vocabItems.filter((item) => matchesPosFilter(item.pos, posFilter)),
    [vocabItems, posFilter],
  );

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

  return (
    <motion.section
      id="post-submit-passage-study-footer"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
      className="mt-7 space-y-5 border-t-2 border-dashed border-indigo-200/90 pt-6 pb-8 dark:border-indigo-500/35"
    >
      {/* 1. FULL PASSAGE VIETNAMESE TRANSLATION (Below Reading Article) */}
      {paragraphTranslations.length > 0 && (
        <div
          id="post-submit-full-translation-card"
          className="overflow-hidden rounded-2xl border border-indigo-200/90 bg-white shadow-xs dark:border-indigo-500/35 dark:bg-slate-900/90"
        >
          <button
            type="button"
            onClick={() => setTranslationExpanded((v) => !v)}
            className="flex w-full items-center justify-between gap-3 bg-gradient-to-r from-indigo-50/90 via-white to-amber-50/40 px-4 py-3 text-left dark:from-indigo-950/60 dark:via-slate-900 dark:to-slate-900"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#4F46E5] text-white">
                <Languages className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-[#1E1B4B] dark:text-white">
                  Bản dịch Tiếng Việt trọn bài đọc
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {paragraphTranslations.length} đoạn văn · Câu dẫn chứng đáp án được in đậm để đối chiếu nhanh
                </p>
              </div>
            </div>

            {translationExpanded ? (
              <ChevronUp className="h-4 w-4 text-slate-500" />
            ) : (
              <ChevronDown className="h-4 w-4 text-slate-500" />
            )}
          </button>

          {translationExpanded && (
            <div className="space-y-3 border-t border-indigo-100 p-4 text-[14px] leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-200">
              {paragraphTranslations.map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <div className="mb-1 font-mono text-[10.5px] font-extrabold tracking-wider text-[#4F46E5] uppercase dark:text-indigo-300">
                    Đoạn {p.index}
                  </div>
                  <p>{renderHighlightedVn(p.fullVn, p.evidencePhrasesVn)}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 2. EXAM REVISION VOCABULARY SECTION (Directly below passage & translation) */}
      <div
        id="post-submit-study-vocab-card"
        className="overflow-hidden rounded-2xl border border-amber-200/90 bg-white shadow-xs dark:border-amber-500/35 dark:bg-slate-900/90"
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5 bg-gradient-to-r from-amber-50/90 via-white to-indigo-50/40 px-4 py-3 dark:from-amber-950/35 dark:via-slate-900 dark:to-slate-900">
          <button
            type="button"
            onClick={() => setVocabExpanded((v) => !v)}
            className="flex items-center gap-2 text-left"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#F59E0B] to-[#D97706] text-white">
              <BookMarked className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-sm font-extrabold text-[#0F172A] dark:text-white">
                Từ vựng trọng tâm ôn thi ({vocabItems.length} từ)
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Kèm mẹo biến âm, câu ví dụ song ngữ &amp; lưu 1 chạm vào Sổ SRS
              </p>
            </div>
          </button>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              id="btn-footer-save-all-vocab"
              type="button"
              onClick={handleSaveAll}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-extrabold transition-colors ${
                savedAll
                  ? 'bg-emerald-600 text-white'
                  : 'bg-indigo-100 text-[#312E81] hover:bg-indigo-200 dark:bg-indigo-950 dark:text-indigo-200'
              }`}
            >
              {savedAll ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Đã lưu hết vào SRS</span>
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  <span>+ Lưu tất cả SRS</span>
                </>
              )}
            </button>

            <button
              id="btn-footer-launch-vocab-quiz"
              type="button"
              onClick={onLaunchVocabQuiz}
              className="inline-flex items-center gap-1 rounded-full bg-[#4F46E5] px-3 py-1.5 text-[11px] font-extrabold text-white hover:bg-[#4338CA]"
            >
              <Target className="h-3.5 w-3.5" />
              <span>Quiz Từ vựng</span>
            </button>

            <button
              type="button"
              onClick={() => setVocabExpanded((v) => !v)}
              aria-label="Thu gọn hoặc mở rộng phần từ vựng"
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
            >
              {vocabExpanded ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {vocabExpanded && (
          <div className="border-t border-amber-100 p-4 dark:border-slate-800">
            {/* Compact POS Filter Pills */}
            <div className="mb-3 flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: `Tất cả (${vocabItems.length})` },
                  { id: 'noun', label: 'Danh từ' },
                  { id: 'verb_adj', label: 'Động / Tính / Phó từ' },
                  { id: 'phrase', label: 'Cụm từ & Thành ngữ' },
                ] as { id: VocabPosFilter; label: string }[]
              ).map((pill) => {
                const active = posFilter === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setPosFilter(pill.id)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
                      active
                        ? 'bg-[#4F46E5] text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-[#4F46E5] dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-2.5">
            {filteredVocabItems.map((item) => {
              const isSaved = Boolean(savedIds[item.id]);
              return (
                <div
                  key={item.id}
                  data-testid="passage-study-vocab-item"
                  className="flex items-start justify-between gap-3 rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3 transition-colors hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="kr-text text-[15px] font-extrabold text-[#0F172A] dark:text-white">
                        {item.kr}
                      </span>
                      {item.phonetic && (
                        <span className="rounded bg-amber-100 px-1.5 py-0.2 font-mono text-[11px] font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-200">
                          {item.phonetic}
                        </span>
                      )}
                      <span className="rounded bg-slate-200/75 px-1.5 py-0.2 text-[10.5px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {item.pos}
                      </span>
                      <span className="text-[13px] font-bold text-[#4F46E5] dark:text-indigo-300">
                        — {item.vn}
                      </span>
                    </div>
                    <p className="kr-text mt-1 text-[13px] text-slate-700 dark:text-slate-300">
                      {item.exampleKr}
                    </p>
                    <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">
                      {item.exampleVn}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        onSpeakText(item.kr, 0.9, `pfooter-voc-${item.id}`)
                      }
                      title="Nghe phát âm tiếng Hàn (ko-KR)"
                      className="rounded-lg border border-slate-200 bg-white p-1.5 text-[#4F46E5] hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800"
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
          </div>
        )}
      </div>
    </motion.section>
  );
};
