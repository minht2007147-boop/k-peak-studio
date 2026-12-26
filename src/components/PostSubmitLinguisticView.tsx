import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Eye,
  Keyboard,
  Languages,
  Play,
  Plus,
  Scissors,
  SearchCode,
  Volume2,
  X,
} from 'lucide-react';
import {
  buildSlashChunkedKorean,
  findGrammarXRayMatches,
  findPronunciationTipsInText,
} from '../engines/koreanLinguisticEngine';
import type {
  GrammarXRayItem,
  PronunciationTip,
  TranscriptLine,
  UnitParagraphSentence,
} from '../types';

export type PostSubmitTranslationMode = 'paragraph' | 'sentence' | 'off';

interface PostSubmitSuperBarProps {
  skill: 'reading' | 'listening' | 'grammar';
  translationMode: PostSubmitTranslationMode;
  onChangeTranslationMode: (mode: PostSubmitTranslationMode) => void;
  grammarXRayOn: boolean;
  onToggleGrammarXRay: () => void;
  slashChunkOn: boolean;
  onToggleSlashChunk: () => void;
  pronunciationOn: boolean;
  onTogglePronunciation: () => void;
  dictationOn?: boolean;
  onToggleDictation?: () => void;
}

export const PostSubmitSuperBar: React.FC<PostSubmitSuperBarProps> = ({
  skill,
  translationMode,
  onChangeTranslationMode,
  grammarXRayOn,
  onToggleGrammarXRay,
  slashChunkOn,
  onToggleSlashChunk,
  pronunciationOn,
  onTogglePronunciation,
  dictationOn = false,
  onToggleDictation,
}) => {
  return (
    <motion.div
      id="post-submit-super-bar"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
      className="mb-4 space-y-2.5 rounded-2xl border border-indigo-300/60 bg-gradient-to-r from-indigo-50/90 via-white to-amber-50/50 p-3.5 text-slate-800 shadow-xs dark:border-indigo-500/40 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/50 dark:text-slate-100"
    >
      {/* Row 1: Bilingual Translation Switcher (Default ON = 'paragraph') */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#312E81] dark:text-indigo-300">
          <Languages className="h-4 w-4 text-[#4F46E5]" />
          <span>Bản dịch Song ngữ &amp; Phân tích sâu</span>
        </div>

        {skill !== 'listening' && (
          <div className="inline-flex rounded-xl border border-indigo-200/80 bg-white/90 p-0.5 text-[11px] font-bold dark:border-slate-700 dark:bg-slate-800">
            {(
              [
                { id: 'paragraph', label: 'Dịch dưới đoạn' },
                { id: 'sentence', label: 'Dịch từng câu' },
                { id: 'off', label: 'Ẩn dịch' },
              ] as { id: PostSubmitTranslationMode; label: string }[]
            ).map((m) => (
              <button
                key={m.id}
                id={`btn-trans-mode-${m.id}`}
                type="button"
                onClick={() => onChangeTranslationMode(m.id)}
                className={`rounded-lg px-2.5 py-1 transition-colors ${
                  translationMode === m.id
                    ? 'bg-[#4F46E5] text-white shadow-2xs'
                    : 'text-slate-600 hover:text-[#0F172A] dark:text-slate-300'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Row 2: Linguistic Superpower Switches */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          id="btn-toggle-grammar-xray"
          type="button"
          onClick={onToggleGrammarXRay}
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition-all ${
            grammarXRayOn
              ? 'border-violet-500 bg-violet-600 text-white shadow-2xs'
              : 'border-slate-200 bg-white text-slate-700 hover:border-violet-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          <SearchCode className="h-3.5 w-3.5" />
          <span>🔍 Soi Ngữ pháp</span>
        </button>

        <button
          id="btn-toggle-slash-chunk"
          type="button"
          onClick={onToggleSlashChunk}
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition-all ${
            slashChunkOn
              ? 'border-[#4F46E5] bg-[#4F46E5] text-white shadow-2xs'
              : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          <Scissors className="h-3.5 w-3.5" />
          <span>✂️ Ngắt nhịp câu dài</span>
        </button>

        <button
          id="btn-toggle-pronunciation-tips"
          type="button"
          onClick={onTogglePronunciation}
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition-all ${
            pronunciationOn
              ? 'border-amber-500 bg-amber-500 text-white shadow-2xs'
              : 'border-slate-200 bg-white text-slate-700 hover:border-amber-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          <Volume2 className="h-3.5 w-3.5" />
          <span>🔊 Mẹo Biến âm</span>
        </button>

        {skill === 'listening' && onToggleDictation && (
          <button
            id="btn-toggle-smart-dictation"
            type="button"
            onClick={onToggleDictation}
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition-all ${
              dictationOn
                ? 'border-emerald-600 bg-emerald-600 text-white shadow-2xs'
                : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <Keyboard className="h-3.5 w-3.5" />
            <span>✍️ Chép chính tả thông minh</span>
          </button>
        )}
      </div>
    </motion.div>
  );
};

/**
 * Renders paragraph-level Vietnamese translation box with bolded evidence phrases.
 */
export const ParagraphTranslationBox: React.FC<{
  fullVn: string;
  evidencePhrasesVn: string[];
}> = ({ fullVn, evidencePhrasesVn }) => {
  if (!fullVn) return null;

  const segments = useMemo(() => {
    const cleanPhrases = evidencePhrasesVn.filter((p) => p && p.trim().length > 3);
    if (cleanPhrases.length === 0) {
      return [{ text: fullVn, bold: false }];
    }

    let parts: { text: string; bold: boolean }[] = [{ text: fullVn, bold: false }];
    for (const phrase of cleanPhrases) {
      const nextParts: { text: string; bold: boolean }[] = [];
      for (const seg of parts) {
        if (seg.bold || !seg.text.includes(phrase)) {
          nextParts.push(seg);
          continue;
        }
        const splitArr = seg.text.split(phrase);
        splitArr.forEach((chunk, idx) => {
          if (chunk) nextParts.push({ text: chunk, bold: false });
          if (idx < splitArr.length - 1) {
            nextParts.push({ text: phrase, bold: true });
          }
        });
      }
      parts = nextParts;
    }
    return parts;
  }, [fullVn, evidencePhrasesVn]);

  return (
    <motion.div
      data-testid="paragraph-translation-box"
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
      className="mt-2 rounded-r-xl border-l-[3px] border-[#4F46E5] bg-indigo-50/65 px-3.5 py-2.5 text-[13.5px] leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-200"
    >
      <div className="mb-0.5 flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-wider text-[#4F46E5] uppercase dark:text-indigo-300">
        <span>Bản dịch đối chiếu</span>
        {evidencePhrasesVn.length > 0 && (
          <span className="rounded bg-indigo-100 px-1.5 py-0.2 text-[9.5px] text-[#312E81] dark:bg-indigo-900/70 dark:text-indigo-200">
            In đậm = Câu dẫn chứng đáp án
          </span>
        )}
      </div>
      <p>
        {segments.map((seg, i) =>
          seg.bold ? (
            <strong
              key={i}
              className="rounded bg-amber-200/60 px-1 font-extrabold text-[#1E1B4B] dark:bg-amber-400/25 dark:text-amber-200"
            >
              {seg.text}
            </strong>
          ) : (
            <React.Fragment key={i}>{seg.text}</React.Fragment>
          ),
        )}
      </p>
    </motion.div>
  );
};

/**
 * Interactive Linguistic Sentence Renderer when Grammar X-Ray, Slash Chunking, or Pronunciation Tips are toggled ON.
 */
export const LinguisticLensSentence: React.FC<{
  sentence: UnitParagraphSentence;
  unitGrammarXRay?: GrammarXRayItem[];
  unitPronunciationTips?: PronunciationTip[];
  grammarXRayOn: boolean;
  slashChunkOn: boolean;
  pronunciationOn: boolean;
  isSpotlight?: boolean;
  onSaveSrs: (phrase: string, context: string, note?: string) => void;
  sentenceRef?: (el: HTMLSpanElement | null) => void;
}> = ({
  sentence,
  unitGrammarXRay,
  unitPronunciationTips,
  grammarXRayOn,
  slashChunkOn,
  pronunciationOn,
  isSpotlight = false,
  onSaveSrs,
  sentenceRef,
}) => {
  const [activeGrammar, setActiveGrammar] = useState<GrammarXRayItem | null>(
    null,
  );

  const displayKr = useMemo(() => {
    return slashChunkOn
      ? buildSlashChunkedKorean(sentence.text, sentence.chunksKr)
      : sentence.text;
  }, [sentence.text, sentence.chunksKr, slashChunkOn]);

  const grammarMatches = useMemo(() => {
    if (!grammarXRayOn) return [];
    const combined = [
      ...(sentence.grammarXRay ?? []),
      ...(unitGrammarXRay ?? []),
    ];
    return findGrammarXRayMatches(displayKr, combined);
  }, [displayKr, grammarXRayOn, sentence.grammarXRay, unitGrammarXRay]);

  const pronTips = useMemo(() => {
    if (!pronunciationOn) return [];
    const combined = [
      ...(sentence.pronunciationTips ?? []),
      ...(unitPronunciationTips ?? []),
    ];
    return findPronunciationTipsInText(sentence.text, combined);
  }, [sentence.text, pronunciationOn, sentence.pronunciationTips, unitPronunciationTips]);

  // Split text into plain & grammar-underlined tokens, rendering `/` in crisp Indigo if slashChunkOn
  const renderChunkWithSlashes = (chunk: string, keyPrefix: string) => {
    if (!slashChunkOn || !chunk.includes(' / ')) {
      return <React.Fragment key={keyPrefix}>{chunk}</React.Fragment>;
    }
    const parts = chunk.split(' / ');
    return parts.map((p, idx) => (
      <React.Fragment key={`${keyPrefix}-${idx}`}>
        {p}
        {idx < parts.length - 1 && (
          <span
            aria-label="Ngắt nhịp câu"
            className="mx-1 font-mono font-black text-[#4F46E5] select-none dark:text-indigo-400"
          >
            /
          </span>
        )}
      </React.Fragment>
    ));
  };

  const tokens: React.ReactNode[] = [];
  if (grammarMatches.length === 0) {
    tokens.push(renderChunkWithSlashes(displayKr, 'full'));
  } else {
    let cursor = 0;
    grammarMatches.forEach((m, idx) => {
      if (m.start > cursor) {
        tokens.push(
          renderChunkWithSlashes(displayKr.slice(cursor, m.start), `pre-${idx}`),
        );
      }
      const surfaceText = displayKr.slice(m.start, m.end);
      tokens.push(
        <button
          key={`gx-${idx}`}
          type="button"
          data-testid="grammar-xray-span"
          onClick={(e) => {
            e.stopPropagation();
            setActiveGrammar((prev) =>
              prev?.pattern === m.item.pattern && prev?.surface === m.item.surface
                ? null
                : m.item,
            );
          }}
          className="kr-text inline cursor-pointer rounded-xs bg-violet-500/10 px-0.5 font-semibold underline decoration-violet-500 decoration-dashed decoration-2 underline-offset-4 transition-colors hover:bg-violet-500/20"
          title={`Bấm xem cấu trúc ${m.item.pattern}`}
        >
          {surfaceText}
        </button>,
      );
      cursor = m.end;
    });
    if (cursor < displayKr.length) {
      tokens.push(
        renderChunkWithSlashes(displayKr.slice(cursor), 'tail'),
      );
    }
  }

  return (
    <span
      ref={sentenceRef}
      className={`relative inline ${isSpotlight ? 'evidence-spotlight' : ''}`}
    >
      {tokens}{' '}
      {pronTips.length > 0 && (
        <span className="mr-1.5 inline-flex flex-wrap items-center gap-1 align-baseline">
          {pronTips.map((tip) => (
            <span
              key={tip.word}
              data-testid="pronunciation-tip-chip"
              title={tip.ruleVn || `${tip.word} → ${tip.phonetic}`}
              className="inline-flex items-center gap-0.5 rounded bg-slate-200/80 px-1.5 py-0.2 font-mono text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-amber-200"
            >
              <span>{tip.word}</span>
              <span className="text-[#4F46E5] dark:text-amber-300">
                {tip.phonetic}
              </span>
            </span>
          ))}
        </span>
      )}

      {/* Inline Grammar X-Ray Popover Card */}
      {activeGrammar && (
        <span className="my-2 block rounded-xl border border-violet-300 bg-white p-3.5 text-left text-xs font-normal text-slate-800 shadow-lg dark:border-violet-500/50 dark:bg-slate-900 dark:text-slate-100">
          <span className="flex items-start justify-between gap-2">
            <span className="flex flex-wrap items-center gap-1.5">
              <span className="rounded-md bg-violet-100 px-2 py-0.5 font-mono text-[11px] font-extrabold text-violet-800 dark:bg-violet-950 dark:text-violet-200">
                {activeGrammar.pattern}
              </span>
              <span className="font-bold text-slate-900 dark:text-white">
                {activeGrammar.meaningVn}
              </span>
            </span>
            <button
              type="button"
              onClick={() => setActiveGrammar(null)}
              className="rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </span>
          <span className="mt-1.5 block text-[11.5px] text-slate-600 dark:text-slate-300">
            <strong>Chia công thức:</strong> {activeGrammar.conjugation}
          </span>
          {activeGrammar.confuseNote && (
            <span className="mt-1 block rounded-lg bg-amber-50 px-2.5 py-1.5 text-[11px] text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
              <strong>Lưu ý dễ nhầm:</strong> {activeGrammar.confuseNote}
            </span>
          )}
          <span className="mt-2 flex justify-end">
            <button
              type="button"
              onClick={() => {
                onSaveSrs(
                  `${activeGrammar.pattern} (${activeGrammar.surface})`,
                  sentence.text,
                  `${activeGrammar.meaningVn} · ${activeGrammar.conjugation}`,
                );
                setActiveGrammar(null);
              }}
              className="inline-flex items-center gap-1 rounded-full bg-[#4F46E5] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#4338CA]"
            >
              <Plus className="h-3 w-3" />
              Lưu cấu trúc vào SRS
            </button>
          </span>
        </span>
      )}
    </span>
  );
};

/**
 * Sentence Sync Mode: Paired Korean (top) + Vietnamese (bottom) with synchronized hover highlight,
 * ko-KR audio button, and + Lưu SRS button.
 */
export const SentenceSyncRow: React.FC<{
  sentence: UnitParagraphSentence;
  vnText: string;
  isSpotlight: boolean;
  childrenKr: React.ReactNode;
  onSpeak: () => void;
  onSaveSrs: () => void;
  sentenceRef?: (el: HTMLSpanElement | null) => void;
}> = ({
  sentence,
  vnText,
  isSpotlight,
  childrenKr,
  onSpeak,
  onSaveSrs,
  sentenceRef,
}) => {
  return (
    <div
      data-testid="sentence-sync-row"
      className={`group rounded-xl border p-3 transition-all hover:border-indigo-400 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/30 ${
        isSpotlight
          ? 'border-[#4F46E5] bg-amber-50/70 ring-2 ring-indigo-400/30'
          : 'border-slate-200/80 bg-white/80 dark:border-slate-700/80 dark:bg-slate-900/60'
      }`}
    >
      <div className="flex items-start justify-between gap-2.5">
        <span
          ref={sentenceRef}
          className="kr-text flex-1 text-[15.5px] leading-relaxed font-semibold"
        >
          {childrenKr}
        </span>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={onSpeak}
            title="Nghe câu tiếng Hàn (ko-KR)"
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-[#4F46E5] transition-colors hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800"
          >
            <Volume2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onSaveSrs}
            title={`Lưu câu ${sentence.id} vào Sổ SRS`}
            className="inline-flex items-center gap-0.5 rounded-lg border border-indigo-200 bg-indigo-50 px-2 py-1 text-[10.5px] font-bold text-[#4F46E5] hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950 dark:text-indigo-200"
          >
            <Plus className="h-3 w-3" />
            SRS
          </button>
        </div>
      </div>

      {vnText && (
        <p className="mt-1.5 border-t border-dashed border-slate-200/80 pt-1.5 text-[13px] leading-relaxed text-slate-600 transition-colors group-hover:text-[#1E1B4B] dark:border-slate-700 dark:text-slate-300 dark:group-hover:text-indigo-200">
          {vnText}
        </p>
      )}
    </div>
  );
};

/**
 * Smart Cloze Dictation for Listening 3 Transcript (masks 15-20% keywords into inline inputs;
 * Tab key replays current sentence; live syllable/patchim check).
 */
function pickClozeTarget(line: TranscriptLine): string {
  if (line.clozeKeyword && line.kr.includes(line.clozeKeyword)) {
    return line.clozeKeyword;
  }
  const cleanTokens = line.kr
    .split(/\s+/)
    .map((tok) => tok.replace(/[.,?!~"']/g, ''))
    .filter((tok) => /^[가-힣]{2,6}$/.test(tok));
  if (cleanTokens.length === 0) return '';
  // Pick a meaningful middle token
  return cleanTokens[Math.floor(cleanTokens.length / 2)] ?? cleanTokens[0];
}

export const SmartClozeDictationTranscript: React.FC<{
  transcript: TranscriptLine[];
  showVnTranslation: boolean;
  onReplayLine: (line: TranscriptLine) => void;
}> = ({ transcript, showVnTranslation, onReplayLine }) => {
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const targets = useMemo(() => {
    const map: Record<string, string> = {};
    transcript.forEach((line) => {
      map[line.id] = pickClozeTarget(line);
    });
    return map;
  }, [transcript]);

  const totalTargets = Object.values(targets).filter(Boolean).length;
  const solvedCount = transcript.filter((l) => {
    const target = targets[l.id];
    if (!target) return false;
    return (inputs[l.id] ?? '').trim() === target;
  }).length;

  return (
    <div data-testid="smart-cloze-dictation" className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-300/70 bg-emerald-50/70 px-3.5 py-2.5 text-xs text-emerald-950 dark:border-emerald-700/50 dark:bg-emerald-950/30 dark:text-emerald-100">
        <div>
          <strong>✍️ Chép chính tả thông minh:</strong> Gõ từ tiếng Hàn còn khuyết (nhấn phím{' '}
          <kbd className="rounded bg-white px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-800 ring-1 ring-emerald-300">
            Tab
          </kbd>{' '}
          trong ô để nghe lại đúng câu đó!).
        </div>
        <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-white">
          Đúng {solvedCount}/{totalTargets}
        </span>
      </div>

      {transcript.map((line) => {
        const target = targets[line.id];
        const typed = (inputs[line.id] ?? '').trim();
        const isExact = Boolean(target) && typed === target;
        const isRevealed = Boolean(revealed[line.id]);

        // Syllable-level match count for instant patchim feedback
        let matchingSyllables = 0;
        if (target && typed) {
          for (let i = 0; i < Math.min(target.length, typed.length); i++) {
            if (target[i] === typed[i]) matchingSyllables += 1;
          }
        }

        const idx = target ? line.kr.indexOf(target) : -1;
        const before = idx >= 0 ? line.kr.slice(0, idx) : line.kr;
        const after = idx >= 0 ? line.kr.slice(idx + target.length) : '';

        return (
          <div
            key={line.id}
            className="rounded-2xl border p-4"
            style={{
              borderColor: isExact ? '#10B981' : 'var(--exam-border)',
              backgroundColor: 'var(--exam-surface)',
            }}
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="kr-text rounded-md bg-indigo-500/15 px-2 py-0.5 text-xs font-bold text-[#4F46E5]">
                {line.speaker}
              </span>
              <div className="flex items-center gap-2">
                {target && !isExact && (
                  <button
                    type="button"
                    onClick={() =>
                      setRevealed((prev) => ({
                        ...prev,
                        [line.id]: !prev[line.id],
                      }))
                    }
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-600 hover:underline"
                  >
                    <Eye className="h-3 w-3" />
                    {isRevealed ? target : `Gợi ý (${target.length} âm tiết)`}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onReplayLine(line)}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#4F46E5] px-2.5 py-1 font-mono text-[11px] font-bold text-white hover:bg-[#4338CA]"
                >
                  <Play className="h-3 w-3 fill-current" />
                  Nghe câu
                </button>
              </div>
            </div>

            <div className="kr-text text-[15px] leading-8 font-medium">
              {idx >= 0 ? (
                <>
                  <span>{before}</span>
                  <span className="mx-1 inline-flex items-center gap-1 align-baseline">
                    <input
                      type="text"
                      value={inputs[line.id] ?? ''}
                      onChange={(e) =>
                        setInputs((prev) => ({
                          ...prev,
                          [line.id]: e.target.value,
                        }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Tab') {
                          e.preventDefault();
                          onReplayLine(line);
                        }
                      }}
                      placeholder={`${'○'.repeat(target.length)}`}
                      className={`kr-text w-32 rounded-lg border-2 px-2.5 py-0.5 text-center text-sm font-bold focus:outline-none ${
                        isExact
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                          : typed.length > 0
                            ? 'border-amber-400 bg-amber-50/50 text-slate-900'
                            : 'border-indigo-300 bg-white text-slate-900 focus:border-[#4F46E5]'
                      }`}
                    />
                    {isExact && (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    )}
                  </span>
                  <span>{after}</span>
                </>
              ) : (
                <span>{line.kr}</span>
              )}
            </div>

            {target && typed.length > 0 && !isExact && (
              <div className="mt-1 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                Khớp {matchingSyllables}/{target.length} âm tiết — kiểm tra lại patchim hoặc bấm Tab để nghe lại!
              </div>
            )}

            {showVnTranslation && (
              <p
                className="mt-1.5 text-xs"
                style={{ color: 'var(--exam-muted)' }}
              >
                {line.vn}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
};
