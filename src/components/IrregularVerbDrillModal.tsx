import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Flame,
  HelpCircle,
  Keyboard,
  RotateCcw,
  Volume2,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  IRREGULAR_DRILL_ITEMS,
  type IrregularDrillItem,
} from '../data/confusableGrammarPacks';
import { launchConfetti } from '../engines/confetti';

interface IrregularVerbDrillModalProps {
  open: boolean;
  onClose: () => void;
  onSpeakText: (text: string, rate?: number, id?: string) => void;
}

const RULE_GROUPS = [
  'Tất cả',
  'ㅂ 불규칙',
  'ㄷ 불규칙',
  'ㄹ 탈락',
  '르 불규칙',
  'ㅎ 불규칙',
  'ㅅ 불규칙',
] as const;

export const IrregularVerbDrillModal: React.FC<IrregularVerbDrillModalProps> = ({
  open,
  onClose,
  onSpeakText,
}) => {
  const [groupFilter, setGroupFilter] = useState<string>('Tất cả');
  const [drillMode, setDrillMode] = useState<'choice' | 'typing'>('choice');
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [typedInput, setTypedInput] = useState('');
  const [hintShown, setHintShown] = useState(false);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [finished, setFinished] = useState(false);

  const items: IrregularDrillItem[] = useMemo(() => {
    if (groupFilter === 'Tất cả') return IRREGULAR_DRILL_ITEMS;
    return IRREGULAR_DRILL_ITEMS.filter((i) => i.ruleGroup === groupFilter);
  }, [groupFilter]);

  const current = items[index] ?? items[0];

  useEffect(() => {
    if (!open) return;
    setIndex(0);
    setChosen(null);
    setTypedInput('');
    setHintShown(false);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setElapsedSec(0);
    setFinished(false);
  }, [open, groupFilter, drillMode]);

  useEffect(() => {
    if (!open || finished) return;
    const t = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [open, finished]);

  if (!open || !current) return null;

  const isAnswerCorrect = (val: string) => {
    const clean = val.trim();
    return (
      clean === current.correctConjugated ||
      current.acceptedInputs.some((a) => a.trim() === clean)
    );
  };

  const handleCommitAnswer = (val: string) => {
    if (chosen !== null) return;
    setChosen(val);
    const right = isAnswerCorrect(val);
    if (right) {
      const nextCombo = combo + 1;
      setScore((s) => s + 1);
      setCombo(nextCombo);
      setMaxCombo((m) => Math.max(m, nextCombo));
      onSpeakText(current.correctConjugated, 0.92, `irr-${current.id}`);
    } else {
      setCombo(0);
    }
  };

  const handleNext = () => {
    if (index + 1 >= items.length) {
      setFinished(true);
      const pct = Math.round((score / Math.max(items.length, 1)) * 100);
      if (pct >= 80) launchConfetti();
      return;
    }
    setIndex((i) => i + 1);
    setChosen(null);
    setTypedInput('');
    setHintShown(false);
  };

  const rotatedChoices = (() => {
    const shift = index % current.choices.length;
    return [
      ...current.choices.slice(shift),
      ...current.choices.slice(0, shift),
    ];
  })();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-[#1E1B4B] to-[#312E81] px-6 py-4 text-white">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-2.5 py-0.5 font-mono text-[10.5px] font-extrabold text-amber-200">
              <Zap className="h-3 w-3 text-amber-300" />
              MINI-MODE · PHẢN XẠ CHIA BẤT QUY TẮC TIẾNG HÀN
            </div>
            <h2 className="kr-text mt-1 text-base font-extrabold">
              불규칙 활용 스피드 훈련 (ㅂ · ㄷ · ㄹ · 르 · ㅎ · ㅅ)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Rule Filter + Mode Bar */}
        <div className="space-y-2.5 border-b border-slate-100 bg-[#F7F8FC] px-6 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-0.5 text-xs font-bold">
              <button
                type="button"
                onClick={() => setDrillMode('choice')}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1 transition-colors ${
                  drillMode === 'choice'
                    ? 'bg-[#4F46E5] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Zap className="h-3.5 w-3.5" />
                Chọn nhanh
              </button>
              <button
                type="button"
                onClick={() => setDrillMode('typing')}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1 transition-colors ${
                  drillMode === 'typing'
                    ? 'bg-[#4F46E5] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Keyboard className="h-3.5 w-3.5" />
                Gõ tiếng Hàn
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-1 text-[#B45309]">
                <Flame className="h-3.5 w-3.5" />
                Combo x{combo}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 font-mono text-slate-700 ring-1 ring-slate-200">
                <Clock className="h-3 w-3" />
                {elapsedSec}s
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {RULE_GROUPS.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroupFilter(g)}
                className={`kr-text rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
                  groupFilter === g
                    ? 'bg-[#312E81] text-white'
                    : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:border-indigo-300'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {finished ? (
            <div className="space-y-4 py-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-[#4F46E5]">
                <Award className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-black text-[#0F172A]">
                Đúng {score} / {items.length} dạng chia (
                {Math.round((score / Math.max(items.length, 1)) * 100)}%)
              </h3>
              <p className="text-xs text-slate-500">
                Thời gian phản xạ: <strong>{elapsedSec} giây</strong> · Combo tối đa:{' '}
                <strong>x{maxCombo}</strong>
              </p>
              <div className="flex justify-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIndex(0);
                    setChosen(null);
                    setTypedInput('');
                    setScore(0);
                    setCombo(0);
                    setElapsedSec(0);
                    setFinished(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#4F46E5] px-5 py-2 text-xs font-bold text-white hover:bg-[#4338CA]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Luyện lại tốc độ
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-slate-200 px-5 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  Đóng
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>
                  Câu <strong className="text-slate-900">{index + 1}</strong> /{' '}
                  {items.length}
                </span>
                <span className="kr-text rounded-full bg-violet-100 px-2.5 py-0.5 font-bold text-violet-800">
                  {current.ruleGroup}
                </span>
              </div>

              {/* Stem + Target Ending Card */}
              <div className="rounded-2xl border border-slate-200/90 bg-[#F7F8FC] p-6 text-center">
                <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                  Chia động/tính từ sau theo đuôi câu yêu cầu
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-center gap-2.5">
                  <span className="kr-text text-3xl font-black text-[#0F172A]">
                    {current.dictionaryForm}
                  </span>
                  <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
                    {current.meaningVn}
                  </span>
                </div>
                <div className="kr-text mt-3 inline-block rounded-xl bg-indigo-50 px-4 py-1.5 text-sm font-extrabold text-[#4F46E5] ring-1 ring-indigo-200/70">
                  {current.targetEnding}
                </div>
              </div>

              {drillMode === 'choice' ? (
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {rotatedChoices.map((opt) => {
                    const isPicked = chosen === opt;
                    const isRight = opt === current.correctConjugated;
                    return (
                      <motion.button
                        whileTap={{ scale: 0.98 }}
                        key={opt}
                        type="button"
                        disabled={chosen !== null}
                        onClick={() => handleCommitAnswer(opt)}
                        className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-base font-bold transition-all ${
                          chosen !== null && isRight
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                            : chosen !== null && isPicked && !isRight
                              ? 'border-rose-400 bg-rose-50 text-rose-900'
                              : 'border-slate-200 bg-white text-slate-900 hover:border-indigo-400 hover:bg-indigo-50/40'
                        }`}
                      >
                        <span className="kr-text">{opt}</span>
                        {chosen !== null && isRight && (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        )}
                        {chosen !== null && isPicked && !isRight && (
                          <XCircle className="h-4 w-4 text-rose-600" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (typedInput.trim()) handleCommitAnswer(typedInput);
                  }}
                  className="space-y-2.5"
                >
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={typedInput}
                      disabled={chosen !== null}
                      onChange={(e) => setTypedInput(e.target.value)}
                      placeholder="Gõ dạng đã chia bằng tiếng Hàn..."
                      className="kr-text flex-1 rounded-xl border border-slate-300 px-4 py-3 text-base font-bold focus:border-[#4F46E5] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={chosen !== null || !typedInput.trim()}
                      className="rounded-xl bg-[#4F46E5] px-5 py-3 text-xs font-extrabold text-white hover:bg-[#4338CA] disabled:opacity-40"
                    >
                      Kiểm tra
                    </button>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => setHintShown(true)}
                      className="inline-flex items-center gap-1 font-semibold text-[#4F46E5] hover:underline"
                    >
                      <HelpCircle className="h-3.5 w-3.5" />
                      {hintShown
                        ? `Gợi ý âm đầu: "${current.correctConjugated.slice(0, 1)}..."`
                        : 'Gợi ý chữ cái đầu'}
                    </button>
                  </div>
                </form>
              )}

              {/* Patchim Rule Explanation Box */}
              {chosen !== null && (
                <div className="space-y-3 rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {isAnswerCorrect(chosen) ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                      ) : (
                        <XCircle className="h-5 w-5 text-rose-600" />
                      )}
                      <span className="kr-text text-base font-black text-[#0F172A]">
                        Đáp án chuẩn: {current.correctConjugated}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onSpeakText(
                          current.correctConjugated,
                          0.9,
                          `irr-sp-${current.id}`,
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#4F46E5] ring-1 ring-indigo-200"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      Nghe
                    </button>
                  </div>

                  <p className="text-xs leading-relaxed text-slate-700">
                    <strong>Quy tắc biến đổi Patchim:</strong>{' '}
                    {current.ruleExplanationVn}
                  </p>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#4F46E5] px-5 py-2 text-xs font-extrabold text-white hover:bg-[#4338CA]"
                    >
                      <span>
                        {index + 1 >= items.length ? 'Xem tổng kết' : 'Câu tiếp theo'}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
