import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  RotateCcw,
  Volume2,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import { CONFUSABLE_GRAMMAR_PACKS } from '../data/confusableGrammarPacks';
import { getVocabForUnit } from '../data/unitVocabData';
import { launchConfetti } from '../engines/confetti';
import type { SrsCard, SrsStatus } from '../types';

interface PocketSprintModalProps {
  open: boolean;
  onClose: () => void;
  srsCards: SrsCard[];
  onRateSrsCard: (cardId: string, status: SrsStatus) => void;
  onSpeakText: (text: string, rate?: number, id?: string) => void;
}

type SprintTrack = 'grammar10' | 'vocab15';

interface SprintVocabCard {
  id: string;
  srsId?: string;
  kr: string;
  vn: string;
  contextKr: string;
  badge: string;
}

export const PocketSprintModal: React.FC<PocketSprintModalProps> = ({
  open,
  onClose,
  srsCards,
  onRateSrsCard,
  onSpeakText,
}) => {
  const [track, setTrack] = useState<SprintTrack>('grammar10');
  const [secondsLeft, setSecondsLeft] = useState(300); // 5 minutes
  const [idx, setIdx] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [flipped, setFlipped] = useState(false);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [finished, setFinished] = useState(false);

  // 10 Curated Confusable Grammar Questions
  const grammarQuestions = useMemo(() => {
    const all = CONFUSABLE_GRAMMAR_PACKS.flatMap((p) =>
      p.questions.filter((q) => q.category !== 'cross_pane_match'),
    );
    return all.slice(0, 10);
  }, []);

  // 15 SRS + Core Kyunghee 3 Flashcards
  const vocabDeck: SprintVocabCard[] = useMemo(() => {
    const fromSrs: SprintVocabCard[] = srsCards
      .slice()
      .sort((a, b) => (a.status === 'forgot' ? -1 : b.status === 'forgot' ? 1 : 0))
      .slice(0, 10)
      .map((c) => ({
        id: c.id,
        srsId: c.id,
        kr: c.phrase,
        vn: c.note || 'Cụm từ đã lưu từ bài đọc / nghe',
        contextKr: c.contextSentence,
        badge: 'Thẻ SRS của bạn',
      }));

    const corePool = [1, 2, 3, 4, 5].flatMap((u) => getVocabForUnit(u));
    const needed = Math.max(0, 15 - fromSrs.length);
    const fromCore: SprintVocabCard[] = corePool.slice(0, needed).map((v) => ({
      id: `core-${v.id}`,
      kr: v.kr,
      vn: `${v.vn} (${v.pos})`,
      contextKr: v.exampleKr,
      badge: `${v.unitNumber}과 Trọng tâm`,
    }));

    return [...fromSrs, ...fromCore].slice(0, 15);
  }, [srsCards]);

  useEffect(() => {
    if (!open) return;
    setSecondsLeft(300);
    setIdx(0);
    setChosen(null);
    setFlipped(false);
    setScore(0);
    setCombo(0);
    setFinished(false);
  }, [open, track]);

  useEffect(() => {
    if (!open || finished) return;
    const t = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setFinished(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [open, finished]);

  if (!open) return null;

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const timePct = Math.round((secondsLeft / 300) * 100);

  const totalItems =
    track === 'grammar10' ? grammarQuestions.length : vocabDeck.length;

  const handleRateCard = (rating: SrsStatus) => {
    const card = vocabDeck[idx];
    if (card?.srsId) {
      onRateSrsCard(card.srsId, rating);
    }
    if (rating !== 'forgot') {
      setScore((s) => s + 1);
      setCombo((c) => c + 1);
    } else {
      setCombo(0);
    }

    if (idx + 1 >= vocabDeck.length) {
      setFinished(true);
      launchConfetti();
    } else {
      setIdx((i) => i + 1);
      setFlipped(false);
    }
  };

  const currentGrammar = grammarQuestions[idx];
  const currentCard = vocabDeck[idx];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <motion.div
        id="pocket-sprint-modal"
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#1E1B4B] via-[#312E81] to-[#1E3A8A] px-6 py-4 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-400 text-[#451A03]">
                <Zap className="h-4 w-4 fill-current" />
              </span>
              <div>
                <h2 className="text-base font-extrabold">
                  ⚡ Ôn nhanh 5 phút (Pocket Sprint)
                </h2>
                <p className="text-[11px] text-indigo-200">
                  Chế độ phản xạ tốc độ cao dành cho giờ giải lao &amp; trước giờ vào phòng thi
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 font-mono text-xs font-extrabold text-amber-300">
                <Clock className="h-3.5 w-3.5" />
                {mm}:{ss}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* 5-Minute Live Countdown Bar */}
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-300 to-emerald-400 transition-all duration-500"
              style={{ width: `${timePct}%` }}
            />
          </div>
        </div>

        {/* Track Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-[#F7F8FC] px-6 py-3">
          <div className="flex flex-wrap gap-1.5">
            <button
              id="sprint-tab-grammar10"
              type="button"
              onClick={() => setTrack('grammar10')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-colors ${
                track === 'grammar10'
                  ? 'bg-[#4F46E5] text-white'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:text-slate-900'
              }`}
            >
              📐 10 Câu Ngữ pháp Dễ Nhầm
            </button>
            <button
              id="sprint-tab-vocab15"
              type="button"
              onClick={() => setTrack('vocab15')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-colors ${
                track === 'vocab15'
                  ? 'bg-[#4F46E5] text-white'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:text-slate-900'
              }`}
            >
              🗂️ 15 Thẻ Từ vựng &amp; SRS
            </button>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-1 text-xs font-extrabold text-[#B45309]">
            <Flame className="h-3.5 w-3.5" />
            Combo x{combo}
          </span>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {finished ? (
            <div className="space-y-4 py-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-[#4F46E5]">
                <Award className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-black text-[#0F172A]">
                Hoàn thành Sprint: {score} / {totalItems} điểm!
              </h3>
              <p className="text-xs text-slate-500">
                Thời gian còn dư: <strong>{mm}:{ss}</strong> · Duy trì thói quen 5 phút mỗi ngày để phản xạ ngữ pháp Kyunghee 3 tức thì.
              </p>
              <div className="flex justify-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIdx(0);
                    setChosen(null);
                    setFlipped(false);
                    setScore(0);
                    setCombo(0);
                    setSecondsLeft(300);
                    setFinished(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#4F46E5] px-5 py-2 text-xs font-bold text-white hover:bg-[#4338CA]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Chạy lại 5 phút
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
          ) : track === 'grammar10' && currentGrammar ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>
                  Câu <strong className="text-slate-900">{idx + 1}</strong> /{' '}
                  {grammarQuestions.length}
                </span>
                <span className="rounded-full bg-violet-100 px-2.5 py-0.5 font-bold text-violet-800">
                  Cặp Ngữ pháp dễ nhầm
                </span>
              </div>

              {currentGrammar.dialogueA && (
                <div className="rounded-xl border border-indigo-200/70 bg-indigo-50/50 p-3 text-sm font-semibold">
                  <span className="mr-2 rounded bg-[#4F46E5] px-1.5 py-0.5 text-xs font-bold text-white">
                    A
                  </span>
                  <span className="kr-text">{currentGrammar.dialogueA}</span>
                </div>
              )}

              <p className="kr-text text-base leading-relaxed font-extrabold text-[#0F172A]">
                {currentGrammar.promptKr}
              </p>

              <div className="space-y-2">
                {currentGrammar.options.map((opt) => {
                  const isPicked = chosen === opt.key;
                  const isRight = opt.key === currentGrammar.correctKey;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      disabled={chosen !== null}
                      onClick={() => {
                        setChosen(opt.key);
                        if (isRight) {
                          setScore((s) => s + 1);
                          setCombo((c) => c + 1);
                        } else {
                          setCombo(0);
                        }
                      }}
                      className={`flex w-full items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all ${
                        chosen !== null && isRight
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                          : chosen !== null && isPicked && !isRight
                            ? 'border-rose-400 bg-rose-50 text-rose-900'
                            : 'border-slate-200 bg-white hover:border-indigo-400 hover:bg-indigo-50/40'
                      }`}
                    >
                      <span className="kr-text">
                        <strong className="mr-2 font-mono text-[#4F46E5]">
                          ({opt.key})
                        </strong>
                        {opt.text}
                      </span>
                      {chosen !== null && isRight && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      )}
                      {chosen !== null && isPicked && !isRight && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                      )}
                    </button>
                  );
                })}
              </div>

              {chosen !== null && (
                <div className="space-y-2 rounded-xl border border-indigo-200 bg-[#F7F8FC] p-4 text-xs">
                  <p className="leading-relaxed text-slate-700">
                    <strong>Giải thích:</strong> {currentGrammar.explanationVn}
                  </p>
                  {currentGrammar.formulaTip && (
                    <p className="rounded-lg bg-amber-50 px-3 py-1.5 font-semibold text-amber-900">
                      💡 {currentGrammar.formulaTip}
                    </p>
                  )}
                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        if (idx + 1 >= grammarQuestions.length) {
                          setFinished(true);
                          if (score >= 8) launchConfetti();
                        } else {
                          setIdx((i) => i + 1);
                          setChosen(null);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#4F46E5] px-5 py-2 text-xs font-extrabold text-white hover:bg-[#4338CA]"
                    >
                      <span>
                        {idx + 1 >= grammarQuestions.length
                          ? 'Hoàn thành Sprint'
                          : 'Câu tiếp theo'}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : currentCard ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>
                  Thẻ <strong className="text-slate-900">{idx + 1}</strong> /{' '}
                  {vocabDeck.length}
                </span>
                <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-bold text-[#4F46E5]">
                  {currentCard.badge}
                </span>
              </div>

              <div
                onClick={() => setFlipped((f) => !f)}
                role="button"
                tabIndex={0}
                className="flex min-h-[210px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-indigo-200/80 bg-gradient-to-br from-[#F7F8FC] to-white p-6 text-center shadow-xs transition-all hover:border-indigo-400"
              >
                <span className="inline-flex items-center gap-1 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                  <BookOpen className="h-3.5 w-3.5" />
                  {flipped ? 'Mặt sau · Nghĩa & Ngữ cảnh' : 'Chạm vào thẻ để lật xem nghĩa'}
                </span>

                <div className="kr-text mt-3 text-3xl font-black text-[#0F172A]">
                  {currentCard.kr}
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSpeakText(currentCard.kr, 0.9, `sprint-voc-${currentCard.id}`);
                  }}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#4F46E5] ring-1 ring-slate-200 hover:bg-indigo-50"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Nghe phát âm ko-KR
                </button>

                {flipped && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 space-y-1.5 border-t border-slate-200/80 pt-3"
                  >
                    <div className="text-base font-extrabold text-[#4F46E5]">
                      {currentCard.vn}
                    </div>
                    <p className="kr-text text-xs text-slate-600">
                      “{currentCard.contextKr}”
                    </p>
                  </motion.div>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleRateCard('forgot')}
                  className="rounded-xl border border-rose-200 bg-rose-50 py-2.5 text-xs font-extrabold text-rose-700 hover:bg-rose-100"
                >
                  1 · Chưa thuộc
                </button>
                <button
                  type="button"
                  onClick={() => handleRateCard('hard')}
                  className="rounded-xl border border-amber-200 bg-amber-50 py-2.5 text-xs font-extrabold text-amber-800 hover:bg-amber-100"
                >
                  2 · Hơi nhớ
                </button>
                <button
                  type="button"
                  onClick={() => handleRateCard('mastered')}
                  className="rounded-xl border border-emerald-200 bg-emerald-50 py-2.5 text-xs font-extrabold text-emerald-800 hover:bg-emerald-100"
                >
                  3 · Đã thuộc
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </motion.div>
    </div>
  );
};
