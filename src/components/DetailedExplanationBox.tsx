import React, { useState } from 'react';
import {
  ArrowLeftRight,
  BookmarkPlus,
  Check,
  CheckCircle2,
  Languages,
  Lightbulb,
  Play,
  Radar,
  Target,
  XCircle,
} from 'lucide-react';
import type { DetailedExplanation, ParaphrasePair } from '../types';

interface DetailedExplanationBoxProps {
  correctKey: string;
  explanation: DetailedExplanation;
  paraphrasePairs?: ParaphrasePair[];
  onSaveSrs: (phrase: string, context: string, note?: string) => void;
  onJumpReadingEvidence?: () => void;
  onJumpListeningEvidence?: () => void;
  listeningRangeLabel?: string;
}

export const DetailedExplanationBox: React.FC<DetailedExplanationBoxProps> = ({
  correctKey,
  explanation,
  paraphrasePairs,
  onSaveSrs,
  onJumpReadingEvidence,
  onJumpListeningEvidence,
  listeningRangeLabel,
}) => {
  const [savedPairKeys, setSavedPairKeys] = useState<Record<string, boolean>>(
    {},
  );

  const pairs =
    paraphrasePairs && paraphrasePairs.length > 0
      ? paraphrasePairs
      : explanation.paraphrasePairs ?? [];

  return (
    <div
      className="mt-4 space-y-3 rounded-xl border p-4 text-xs"
      style={{
        borderColor: 'var(--exam-border)',
        backgroundColor: 'var(--exam-bg)',
      }}
    >
      {/* Layer 1: Why Correct + Evidence Jump */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 font-bold text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" />
            1. Tại sao đáp án ({correctKey}) ĐÚNG
          </div>

          <div className="flex flex-wrap gap-1.5">
            {onJumpReadingEvidence && (
              <button
                type="button"
                onClick={onJumpReadingEvidence}
                className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-[#4F46E5] transition-colors hover:bg-indigo-100"
              >
                <Target className="h-3 w-3" />
                Xem đoạn dẫn chứng
              </button>
            )}
            {onJumpListeningEvidence && (
              <button
                type="button"
                onClick={onJumpListeningEvidence}
                className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-[#4F46E5] transition-colors hover:bg-indigo-100"
              >
                <Play className="h-3 w-3 fill-current" />
                Nghe đoạn dẫn chứng {listeningRangeLabel || ''}
              </button>
            )}
          </div>
        </div>
        <p className="leading-relaxed opacity-90">{explanation.whyCorrect}</p>
      </div>

      {/* v6.1 Paraphrase Radar (유의어 / Radar Biểu hiện Tương đương) */}
      {pairs.length > 0 && (
        <div
          data-testid="paraphrase-radar-box"
          className="space-y-2 rounded-xl border border-indigo-200/80 bg-indigo-50/45 p-3 dark:border-indigo-500/35 dark:bg-indigo-950/30"
        >
          <div className="flex items-center gap-1.5 font-extrabold text-[#312E81] dark:text-indigo-300">
            <Radar className="h-3.5 w-3.5 text-[#4F46E5]" />
            <span>Radar Biểu hiện Tương đương (유의어 · Paraphrase)</span>
          </div>

          <div className="space-y-2">
            {pairs.map((pair, idx) => {
              const pairKey = `${pair.questionPhrase}-${idx}`;
              const isSaved = Boolean(savedPairKeys[pairKey]);
              return (
                <div
                  key={pairKey}
                  className="rounded-lg border border-indigo-100 bg-white/95 p-2.5 dark:border-slate-700 dark:bg-slate-900/90"
                >
                  <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[1fr_auto_1fr]">
                    <div className="rounded-lg bg-slate-50 px-2.5 py-1.5 dark:bg-slate-800">
                      <div className="text-[9.5px] font-bold tracking-wider text-slate-400 uppercase">
                        Trong câu hỏi
                      </div>
                      <div className="kr-text mt-0.5 font-bold text-[#0F172A] dark:text-white">
                        {pair.questionPhrase}
                      </div>
                    </div>

                    <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-[#4F46E5] dark:bg-indigo-950 dark:text-indigo-300">
                      <ArrowLeftRight className="h-3 w-3" />
                    </span>

                    <div className="rounded-lg bg-amber-50/80 px-2.5 py-1.5 dark:bg-amber-950/35">
                      <div className="text-[9.5px] font-bold tracking-wider text-amber-700 uppercase dark:text-amber-300">
                        Trong bài gốc
                      </div>
                      <div className="kr-text mt-0.5 font-bold text-[#451A03] dark:text-amber-100">
                        {pair.passagePhrase}
                      </div>
                    </div>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <p className="flex-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                      {pair.noteVn}
                    </p>
                    <button
                      type="button"
                      data-testid="btn-save-paraphrase-srs"
                      onClick={() => {
                        onSaveSrs(
                          `${pair.questionPhrase} ↔ ${pair.passagePhrase}`,
                          `${pair.questionPhrase} ↔ ${pair.passagePhrase}`,
                          pair.noteVn,
                        );
                        setSavedPairKeys((prev) => ({ ...prev, [pairKey]: true }));
                      }}
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-extrabold transition-colors ${
                        isSaved
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                          : 'bg-[#4F46E5] text-white hover:bg-[#4338CA]'
                      }`}
                    >
                      {isSaved ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>Đã lưu cặp từ</span>
                        </>
                      ) : (
                        <>
                          <BookmarkPlus className="h-3 w-3" />
                          <span>+ Lưu cặp từ SRS</span>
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

      {/* Layer 2: Distractor Elimination */}
      {explanation.distractorAnalysis.length > 0 && (
        <div
          className="space-y-1.5 border-t pt-2.5"
          style={{ borderColor: 'var(--exam-border)' }}
        >
          <div className="inline-flex items-center gap-1.5 font-bold text-rose-600 dark:text-rose-400">
            <XCircle className="h-3.5 w-3.5" />
            2. Phân tích loại trừ các đáp án SAI
          </div>
          <ul className="space-y-1 opacity-85">
            {explanation.distractorAnalysis.map((d) => (
              <li key={d.key} className="leading-relaxed">
                <span className="mr-1.5 inline-block rounded bg-rose-100 px-1.5 py-0.2 font-mono text-[10px] font-bold text-rose-700">
                  {d.key}
                </span>
                {d.reason}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Layer 3: Formula / Memory Tip */}
      <div
        className="space-y-1 border-t pt-2.5"
        style={{ borderColor: 'var(--exam-border)' }}
      >
        <div className="inline-flex items-center gap-1.5 font-bold text-amber-600 dark:text-amber-400">
          <Lightbulb className="h-3.5 w-3.5" />
          3. Công thức / Mẹo ghi nhớ nhanh
        </div>
        <p className="kr-text leading-relaxed opacity-90">
          {explanation.formulaTip}
        </p>
      </div>

      {/* Layer 4: Full Translation & Key Phrases (+ Lưu SRS) */}
      <div
        className="space-y-2 border-t pt-2.5"
        style={{ borderColor: 'var(--exam-border)' }}
      >
        <div className="inline-flex items-center gap-1.5 font-bold text-[#4F46E5] dark:text-indigo-400">
          <Languages className="h-3.5 w-3.5" />
          4. Dịch nghĩa &amp; Cụm từ ăn điểm
        </div>
        <p className="leading-relaxed opacity-85">
          {explanation.fullTranslation}
        </p>

        {explanation.keyPhrases.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {explanation.keyPhrases.map((kp) => (
              <button
                key={kp.kr}
                type="button"
                onClick={() => onSaveSrs(kp.kr, kp.context, kp.vn)}
                className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50/70 px-2.5 py-1 text-[11px] font-semibold text-indigo-800 transition-colors hover:bg-indigo-100"
                title={`Lưu "${kp.kr}" (${kp.vn}) vào Sổ SRS`}
              >
                <span className="kr-text font-bold">{kp.kr}</span>
                <span className="opacity-70">· {kp.vn}</span>
                <BookmarkPlus className="h-3 w-3 text-[#4F46E5]" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
