import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  Headphones,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { getVocabForUnit } from '../data/unitVocabData';
import { launchConfetti } from '../engines/confetti';
import type { UnitVocabItem } from '../types';

interface VocabEndQuizProps {
  open: boolean;
  unitNumber: number;
  unitTitle: string;
  onClose: () => void;
  onAutoAddWrongToSrs: (item: UnitVocabItem) => void;
  onSpeakText: (text: string, rate?: number, id?: string) => void;
}

type QuizMode = 'reflex' | 'audio' | 'cloze';

export const VocabEndQuiz: React.FC<VocabEndQuizProps> = ({
  open,
  unitNumber,
  unitTitle,
  onClose,
  onAutoAddWrongToSrs,
  onSpeakText,
}) => {
  const vocabList = useMemo(() => getVocabForUnit(unitNumber), [unitNumber]);

  const [mode, setMode] = useState<QuizMode>('reflex');
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [wrongItems, setWrongItems] = useState<UnitVocabItem[]>([]);
  const [finished, setFinished] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(15);

  const current = vocabList[index] ?? vocabList[0];

  // Reset when opened or mode changes
  useEffect(() => {
    if (!open) return;
    setIndex(0);
    setSelected(null);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setWrongItems([]);
    setFinished(false);
    setSecondsLeft(15);
  }, [open, mode, unitNumber]);

  // Reflex countdown timer
  useEffect(() => {
    if (!open || finished || selected !== null || mode !== 'reflex') return;
    const t = window.setInterval(() => {
      setSecondsLeft((s) => (s > 1 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [open, finished, selected, mode, index]);

  // Auto-speak in Audio mode
  useEffect(() => {
    if (open && !finished && mode === 'audio' && current) {
      onSpeakText(current.kr, 0.9, `vq-${current.id}`);
    }
  }, [open, finished, mode, current, onSpeakText]);

  // Build 4 deterministic options for current word
  const options = useMemo(() => {
    if (!current) return [];
    const askKorean = mode === 'reflex' && index % 2 === 1;
    const pool = vocabList.filter((v) => v.id !== current.id);
    const distractors = pool
      .slice()
      .sort((a, b) => ((a.id.charCodeAt(3) + index) % 7) - ((b.id.charCodeAt(3) + index) % 7))
      .slice(0, 3);
    const items = [current, ...distractors];
    const shift = (index * 3 + 1) % items.length;
    const rotated = [...items.slice(shift), ...items.slice(0, shift)];

    return rotated.map((v) => ({
      id: v.id,
      label: mode === 'reflex' && !askKorean ? v.vn : v.kr,
      isCorrect: v.id === current.id,
      isKr: mode !== 'reflex' || askKorean,
    }));
  }, [current, vocabList, mode, index]);

  if (!open || !current) return null;

  const isVnToKr = mode === 'reflex' && index % 2 === 1;

  const handleChoose = (optId: string, isCorrect: boolean) => {
    if (selected !== null) return;
    setSelected(optId);

    if (isCorrect) {
      const nextCombo = combo + 1;
      setScore((s) => s + 1);
      setCombo(nextCombo);
      setMaxCombo((m) => Math.max(m, nextCombo));
      onSpeakText(current.kr, 0.95, `vq-ok-${current.id}`);
    } else {
      setCombo(0);
      setWrongItems((prev) =>
        prev.some((w) => w.id === current.id) ? prev : [...prev, current],
      );
      onAutoAddWrongToSrs(current);
    }
  };

  const handleNext = () => {
    if (index + 1 >= vocabList.length) {
      setFinished(true);
      const pct = Math.round((score / Math.max(vocabList.length, 1)) * 100);
      if (pct >= 80) {
        launchConfetti();
      }
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setSecondsLeft(15);
  };

  const maskedExample = current.exampleKr.includes(current.kr)
    ? current.exampleKr.replace(current.kr, ' [ ______ ] ')
    : `${current.exampleKr} → ( ______ )`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-[#4F46E5]">
              <Sparkles className="h-3 w-3" />
              Quiz Từ vựng Chốt bài ({vocabList.length} từ trọng tâm)
            </div>
            <h2 className="kr-text mt-1 text-base font-extrabold text-[#0F172A]">
              {unitTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 3 Practice Mode Pills */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-[#F8F9FC] px-6 py-3">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'reflex', label: '1. Trắc nghiệm phản xạ' },
                { id: 'audio', label: '2. Nghe phát âm chọn từ' },
                { id: 'cloze', label: '3. Điền câu ngữ cảnh' },
              ] as { id: QuizMode; label: string }[]
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  mode === m.id
                    ? 'bg-[#4F46E5] text-white'
                    : 'bg-white text-[#64748B] ring-1 ring-slate-200 hover:text-[#0F172A]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-1 text-[#B45309]">
              <Flame className="h-3.5 w-3.5" />
              Combo x{combo}
            </span>
            {mode === 'reflex' && !finished && (
              <span className="rounded-full bg-slate-100 px-2.5 py-1 font-mono text-slate-700">
                {secondsLeft}s
              </span>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {finished ? (
            <div className="space-y-5 py-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-[#4F46E5]">
                <Award className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-[#0F172A]">
                  Hoàn thành: {score} / {vocabList.length} từ (
                  {Math.round((score / Math.max(vocabList.length, 1)) * 100)}%)
                </h3>
                <p className="mt-1 text-xs text-[#64748B]">
                  Combo cao nhất: <strong>x{maxCombo}</strong>
                  {wrongItems.length > 0
                    ? ` · Đã tự động lưu ${wrongItems.length} từ làm sai vào Sổ SRS để bạn ôn lại!`
                    : ' · Tuyệt đối 100%! Bạn đã thuộc trọn bộ từ vựng bài này.'}
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIndex(0);
                    setSelected(null);
                    setScore(0);
                    setCombo(0);
                    setWrongItems([]);
                    setFinished(false);
                    setSecondsLeft(15);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#4F46E5] px-5 py-2 text-xs font-semibold text-white hover:bg-[#4338CA]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Luyện lại vòng mới
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-slate-200 px-5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Quay lại bài học
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Progress */}
              <div className="flex items-center justify-between text-xs text-[#64748B]">
                <span>
                  Câu <strong className="text-[#0F172A]">{index + 1}</strong> /{' '}
                  {vocabList.length}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-medium text-slate-600">
                  {current.pos}
                </span>
              </div>

              {/* Prompt Box */}
              <div className="rounded-2xl border border-slate-200/80 bg-[#F8F9FC] p-6 text-center">
                {mode === 'reflex' && (
                  <>
                    <div className="text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
                      {isVnToKr ? 'Chọn từ tiếng Hàn tương ứng' : 'Chọn nghĩa tiếng Việt đúng'}
                    </div>
                    <div className="kr-text mt-2 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                      {isVnToKr ? current.vn : current.kr}
                    </div>
                    {!isVnToKr && (
                      <button
                        type="button"
                        onClick={() => onSpeakText(current.kr, 0.9, `vq-p-${current.id}`)}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#4F46E5] ring-1 ring-slate-200 hover:bg-indigo-50"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        Nghe phát âm
                      </button>
                    )}
                  </>
                )}

                {mode === 'audio' && (
                  <div className="flex flex-col items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onSpeakText(current.kr, 0.88, `vq-a-${current.id}`)}
                      className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#4F46E5] text-white shadow-md transition-transform hover:scale-105 active:scale-95"
                    >
                      <Headphones className="h-7 w-7" />
                    </button>
                    <p className="text-xs font-medium text-[#64748B]">
                      Bấm nút tai nghe để nghe phát âm tiếng Hàn và chọn từ đúng bên dưới
                    </p>
                  </div>
                )}

                {mode === 'cloze' && (
                  <div className="space-y-2">
                    <div className="text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
                      Điền từ phù hợp vào câu ngữ cảnh
                    </div>
                    <p className="kr-text text-base leading-relaxed font-bold text-[#0F172A]">
                      {maskedExample}
                    </p>
                    <p className="text-xs text-[#64748B]">{current.exampleVn}</p>
                  </div>
                )}
              </div>

              {/* 4 Options */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {options.map((opt) => {
                  const chosen = selected === opt.id;
                  const showRight = selected !== null && opt.isCorrect;
                  const showWrong = selected !== null && chosen && !opt.isCorrect;

                  return (
                    <motion.button
                      key={opt.id}
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      disabled={selected !== null}
                      onClick={() => handleChoose(opt.id, opt.isCorrect)}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-3.5 text-left text-sm font-semibold transition-all ${
                        showRight
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                          : showWrong
                            ? 'border-rose-400 bg-rose-50 text-rose-900'
                            : 'border-slate-200 bg-white text-[#0F172A] hover:border-indigo-400 hover:bg-indigo-50/40'
                      }`}
                    >
                      <span className={opt.isKr ? 'kr-text' : ''}>{opt.label}</span>
                      {showRight && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                      {showWrong && <XCircle className="h-4 w-4 shrink-0 text-rose-600" />}
                    </motion.button>
                  );
                })}
              </div>

              {/* Feedback & Next */}
              {selected !== null && (
                <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8F9FC] p-4 sm:flex-row sm:items-center">
                  <div className="text-xs">
                    <div className="kr-text font-bold text-[#0F172A]">
                      {current.kr} — {current.vn}
                    </div>
                    <div className="kr-text mt-0.5 text-[#64748B]">
                      {current.exampleKr}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#4F46E5] px-5 py-2 text-xs font-semibold text-white hover:bg-[#4338CA]"
                  >
                    {index + 1 >= vocabList.length ? 'Xem tổng kết' : 'Từ tiếp theo'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
