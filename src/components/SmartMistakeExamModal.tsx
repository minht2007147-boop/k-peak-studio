import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Check,
  CheckCircle2,
  Flame,
  RotateCcw,
  Target,
  X,
  XCircle,
} from 'lucide-react';
import { CONFUSABLE_GRAMMAR_PACKS } from '../data/confusableGrammarPacks';
import { READING_UNITS } from '../data/readingUnits';
import { launchConfetti } from '../engines/confetti';
import type { MistakeQuestionRecord } from '../types';

interface SmartMistakeExamModalProps {
  open: boolean;
  onClose: () => void;
  mistakeBank: Record<string, MistakeQuestionRecord>;
  onResolveMistake: (key: string, gotCorrect: boolean) => void;
  onRecordMistakes: (
    items: Omit<MistakeQuestionRecord, 'wrongCount' | 'lastWrongAt'>[],
  ) => void;
}

interface PlayableMistakeItem extends MistakeQuestionRecord {
  isPersonalMistake: boolean;
}

export const SmartMistakeExamModal: React.FC<SmartMistakeExamModalProps> = ({
  open,
  onClose,
  mistakeBank,
  onResolveMistake,
  onRecordMistakes,
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  // Snapshot the 15-question exam deck when opened so resolving items doesn't reshuffle mid-review
  const [examItems, setExamItems] = useState<PlayableMistakeItem[]>([]);

  const curatedTrapPool: PlayableMistakeItem[] = useMemo(() => {
    const traps: PlayableMistakeItem[] = [];
    for (const gp of CONFUSABLE_GRAMMAR_PACKS) {
      for (const q of gp.questions) {
        if (q.category === 'cross_pane_match') continue;
        traps.push({
          key: `${gp.id}::${q.id}`,
          sourceId: gp.id,
          sourceTitle: `${gp.code} · Cặp dễ nhầm`,
          skill: 'grammar',
          wrongCount: 0,
          promptKr: q.promptKr,
          promptVn: q.promptVn,
          dialogueA: q.dialogueA,
          options: q.options,
          correctKey: q.correctKey,
          explanationVn: q.explanationVn,
          formulaTip: q.formulaTip,
          lastWrongAt: '',
          isPersonalMistake: false,
        });
      }
    }
    for (const ru of READING_UNITS.slice(0, 4)) {
      for (const q of ru.questions) {
        if (q.type !== 'mcq' && q.type !== 'ox') continue;
        traps.push({
          key: `${ru.id}::${q.id}`,
          sourceId: ru.id,
          sourceTitle: `${ru.unitNumber}과 읽기 · ${ru.titleKr}`,
          skill: 'reading',
          wrongCount: 0,
          promptKr: q.promptKr,
          promptVn: q.promptVn,
          options: q.options,
          correctKey: q.correctKey,
          explanationVn: q.explanationVn,
          lastWrongAt: '',
          isPersonalMistake: false,
        });
      }
    }
    return traps;
  }, []);

  const buildDeck = () => {
    const personal: PlayableMistakeItem[] = Object.values(mistakeBank)
      .sort(
        (a, b) =>
          b.wrongCount - a.wrongCount ||
          b.lastWrongAt.localeCompare(a.lastWrongAt),
      )
      .slice(0, 15)
      .map((m) => ({ ...m, isPersonalMistake: true }));

    const usedKeys = new Set(personal.map((p) => p.key));
    const needed = Math.max(0, 15 - personal.length);
    const topUps = curatedTrapPool
      .filter((t) => !usedKeys.has(t.key))
      .slice(0, needed);

    return [...personal, ...topUps].slice(0, 15);
  };

  useEffect(() => {
    if (!open) return;
    setExamItems(buildDeck());
    setAnswers({});
    setSubmitted(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  const personalCountInDeck = examItems.filter((i) => i.isPersonalMistake).length;
  const answeredCount = Object.keys(answers).length;
  const correctCount = examItems.filter(
    (item) => answers[item.key] === item.correctKey,
  ).length;
  const pct = Math.round((correctCount / Math.max(examItems.length, 1)) * 100);

  const handleSubmit = () => {
    setSubmitted(true);
    if (pct >= 80) launchConfetti();

    const newMistakesToSave: Omit<
      MistakeQuestionRecord,
      'wrongCount' | 'lastWrongAt'
    >[] = [];

    examItems.forEach((item) => {
      const gotRight = answers[item.key] === item.correctKey;
      if (item.isPersonalMistake) {
        onResolveMistake(item.key, gotRight);
      } else if (!gotRight) {
        newMistakesToSave.push({
          key: item.key,
          sourceId: item.sourceId,
          sourceTitle: item.sourceTitle,
          skill: item.skill,
          promptKr: item.promptKr,
          promptVn: item.promptVn,
          dialogueA: item.dialogueA,
          options: item.options,
          correctKey: item.correctKey,
          explanationVn: item.explanationVn,
          formulaTip: item.formulaTip,
        });
      }
    });

    if (newMistakesToSave.length > 0) {
      onRecordMistakes(newMistakesToSave);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <motion.div
        id="smart-mistake-exam-modal"
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-[#1E1B4B] via-[#312E81] to-[#881337] px-6 py-4 text-white">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-400/20 px-2.5 py-0.5 font-mono text-[10.5px] font-extrabold text-rose-200">
              <Target className="h-3.5 w-3.5 text-rose-300" />
              SMART MISTAKE EXAM · ĐỀ 15 CÂU HAY SAI NHẤT
            </div>
            <h2 className="mt-1 text-base font-extrabold">
              {personalCountInDeck > 0
                ? `Tổng hợp ${personalCountInDeck} câu bạn từng làm sai + ${examItems.length - personalCountInDeck} câu bẫy trọng tâm`
                : 'Bộ 15 câu bẫy hay sai nhất Kyunghee 3 (làm sai câu nào sẽ tự động lưu vào Kho câu sai của bạn)'}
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

        {/* Body */}
        <div className="flex-1 space-y-4 overflow-y-auto bg-[#F7F8FC] p-6">
          {submitted && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-white p-4 shadow-xs">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-[#4F46E5]">
                  <Award className="h-6 w-6" />
                </span>
                <div>
                  <div className="text-lg font-black text-[#0F172A]">
                    Kết quả: {correctCount} / {examItems.length} câu đúng ({pct}%)
                  </div>
                  <p className="text-xs text-slate-500">
                    Các câu trong Kho câu sai bạn trả lời đúng vừa được giảm bậc / xóa khỏi danh sách tồn đọng!
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setExamItems(buildDeck());
                  setAnswers({});
                  setSubmitted(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#4F46E5] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#4338CA]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Tạo đề 15 câu mới
              </button>
            </div>
          )}

          {examItems.map((item, idx) => {
            const chosen = answers[item.key];
            const isRight = chosen === item.correctKey;

            return (
              <div
                key={item.key}
                className={`rounded-2xl border bg-white p-4 shadow-2xs ${
                  submitted
                    ? isRight
                      ? 'border-emerald-400'
                      : 'border-rose-400'
                    : 'border-slate-200/90'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="flex h-6 min-w-6 items-center justify-center rounded-lg bg-[#312E81] px-2 font-mono text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <span className="kr-text rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                      {item.sourceTitle}
                    </span>
                    {item.isPersonalMistake ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 font-mono text-[10.5px] font-extrabold text-rose-800">
                        <Target className="h-3 w-3" />
                        Đã sai {item.wrongCount} lần
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10.5px] font-extrabold text-amber-900">
                        <Flame className="h-3 w-3 text-amber-600" />
                        Bẫy phổ biến Kyunghee 3
                      </span>
                    )}
                  </div>

                  {submitted &&
                    (isRight ? (
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-600">
                        <CheckCircle2 className="h-4 w-4" />
                        Đã gỡ bẫy!
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-rose-600">
                        <XCircle className="h-4 w-4" />
                        Cần ôn lại
                      </span>
                    ))}
                </div>

                {item.dialogueA && (
                  <div className="mt-2.5 rounded-xl bg-indigo-50/60 px-3 py-2 text-xs font-semibold text-slate-800">
                    <strong className="mr-1.5 text-[#4F46E5]">A:</strong>
                    <span className="kr-text">{item.dialogueA}</span>
                  </div>
                )}

                <p className="kr-text mt-2.5 text-sm leading-relaxed font-extrabold text-[#0F172A]">
                  {item.promptKr}
                </p>

                <div className="mt-3 space-y-1.5">
                  {item.options.map((opt) => {
                    const selected = chosen === opt.key;
                    const showRight = submitted && opt.key === item.correctKey;
                    const showWrong =
                      submitted && selected && opt.key !== item.correctKey;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        disabled={submitted}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [item.key]: opt.key }))
                        }
                        className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all sm:text-sm ${
                          showRight
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                            : showWrong
                              ? 'border-rose-400 bg-rose-50 text-rose-900'
                              : selected
                                ? 'border-[#4F46E5] bg-indigo-50/70 text-[#312E81]'
                                : 'border-slate-200 hover:border-indigo-300'
                        }`}
                      >
                        <span className="kr-text">
                          <strong className="mr-2 font-mono text-[#4F46E5]">
                            ({opt.key})
                          </strong>
                          {opt.text}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="mt-3 space-y-1 rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
                    <p>
                      <strong>Giải thích đáp án ({item.correctKey}):</strong>{' '}
                      {item.explanationVn}
                    </p>
                    {item.formulaTip && (
                      <p className="font-semibold text-[#4F46E5]">
                        💡 {item.formulaTip}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-200 bg-white px-6 py-3.5">
          <span className="font-mono text-xs font-bold text-slate-600">
            Đã chọn {answeredCount} / {examItems.length} câu
          </span>
          {!submitted ? (
            <button
              id="btn-submit-mistake-exam"
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#4F46E5] px-5 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-[#4338CA]"
            >
              <Check className="h-4 w-4" />
              <span>Chấm điểm &amp; Gỡ câu sai</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-slate-200 px-5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Hoàn tất
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};
