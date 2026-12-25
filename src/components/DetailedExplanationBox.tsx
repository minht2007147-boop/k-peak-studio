import React from 'react';
import {
  BookmarkPlus,
  CheckCircle2,
  Languages,
  Lightbulb,
  Play,
  Target,
  XCircle,
} from 'lucide-react';
import type { DetailedExplanation } from '../types';

interface DetailedExplanationBoxProps {
  correctKey: string;
  explanation: DetailedExplanation;
  onSaveSrs: (phrase: string, context: string, note?: string) => void;
  onJumpReadingEvidence?: () => void;
  onJumpListeningEvidence?: () => void;
  listeningRangeLabel?: string;
}

export const DetailedExplanationBox: React.FC<DetailedExplanationBoxProps> = ({
  correctKey,
  explanation,
  onSaveSrs,
  onJumpReadingEvidence,
  onJumpListeningEvidence,
  listeningRangeLabel,
}) => {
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
          4. Dịch nghĩa & Cụm từ ăn điểm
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
