import React, { useState } from 'react';
import { ArrowDown, Maximize2, Minimize2 } from 'lucide-react';
import type { HighlightSpan, UnitDiagram, UnitQuestion } from '../types';
import { HighlightableText } from './HighlightableText';

interface ExtendedQuestionProps {
  question: UnitQuestion;
  answer: string;
  submitted: boolean;
  isLockedCorrect: boolean;
  hideHighlights: boolean;
  highlightsMap: Record<string, HighlightSpan[]>;
  onUpdateHighlight: (
    scopeId: string,
    updater: (prev: HighlightSpan[]) => HighlightSpan[],
  ) => void;
  onSaveSrs: (phrase: string, contextSentence: string, note?: string) => void;
  onChangeAnswer: (val: string) => void;
  onFocusNextInput?: () => void;
}

/**
 * 1. Royal-Blue Header Radio Matrix (#1D63ED)
 */
export const RadioMatrixRenderer: React.FC<ExtendedQuestionProps> = ({
  question,
  answer,
  submitted,
  isLockedCorrect,
  hideHighlights,
  highlightsMap,
  onUpdateHighlight,
  onSaveSrs,
  onChangeAnswer,
}) => {
  const columns =
    question.matrixColumns && question.matrixColumns.length > 0
      ? question.matrixColumns
      : question.options.map((o) => o.key);

  const disabled = submitted || isLockedCorrect;

  return (
    <div className="overflow-x-auto rounded-lg border border-[#E2E8F0]">
      <table className="w-full border-collapse text-left text-xs">
        <thead>
          <tr className="bg-[#1D63ED] text-white">
            <th className="px-3.5 py-2.5 font-bold">
              Câu {question.number} · Chọn mục phù hợp
            </th>
            {columns.map((col) => (
              <th
                key={col}
                className="w-12 border-l border-white/20 px-2 py-2.5 text-center font-mono font-extrabold"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="border-t border-[#E2E8F0]">
            <td className="px-3.5 py-3 text-[14px] leading-relaxed">
              <HighlightableText
                sentenceId={`q-matrix-${question.id}`}
                text={question.promptKr}
                spans={highlightsMap[`q-matrix-${question.id}`] ?? []}
                hideHighlights={hideHighlights}
                isSpotlight={false}
                onChangeSpans={(u) =>
                  onUpdateHighlight(`q-matrix-${question.id}`, u)
                }
                onSaveSrs={onSaveSrs}
              />
            </td>
            {columns.map((col) => {
              const checked = answer === col;
              const isCorrectCol = submitted && col === question.correctKey;
              return (
                <td
                  key={col}
                  className={`border-l border-[#E2E8F0] px-2 py-3 text-center ${
                    isCorrectCol
                      ? 'bg-emerald-50'
                      : checked && submitted && !isCorrectCol
                        ? 'bg-rose-50'
                        : ''
                  }`}
                >
                  <input
                    type="radio"
                    name={`matrix-${question.id}`}
                    checked={checked}
                    disabled={disabled}
                    onChange={() => onChangeAnswer(col)}
                    aria-label={`Chọn ${col}`}
                    className="h-4 w-4 cursor-pointer accent-[#1D63ED]"
                  />
                </td>
              );
            })}
          </tr>
        </tbody>
      </table>
    </div>
  );
};

/**
 * 2. Inline Numbered Input (Note Completion / Table Completion / Grammar Fill)
 * Bold centered question number placeholder; Enter auto-advances to next input.
 */
export const InlineNumberedInputRenderer: React.FC<ExtendedQuestionProps> = ({
  question,
  answer,
  submitted,
  isLockedCorrect,
  onChangeAnswer,
  onFocusNextInput,
}) => {
  const disabled = submitted || isLockedCorrect;
  const isCorrect =
    submitted &&
    [question.correctKey, ...(question.acceptedAnswers ?? [])]
      .map((s) => s.trim().toLowerCase())
      .includes((answer || '').trim().toLowerCase());

  return (
    <div className="kr-text text-[15px] leading-[1.9]">
      <span>{question.inlinePrefixKr ?? question.promptKr} </span>
      <input
        data-exam-inline-input="true"
        type="text"
        value={answer || ''}
        disabled={disabled}
        onChange={(e) => onChangeAnswer(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            onFocusNextInput?.();
          }
        }}
        placeholder={String(question.number)}
        className={`mx-1 inline-block w-36 rounded-[3px] border px-2 py-0.5 text-center font-mono text-sm font-bold transition-colors placeholder:font-extrabold placeholder:text-slate-500 focus:border-[#1D63ED] focus:outline-none ${
          submitted
            ? isCorrect
              ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
              : 'border-rose-500 bg-rose-50 text-rose-800'
            : 'border-slate-400 bg-white text-slate-900'
        }`}
      />
      {question.inlineSuffixKr && <span> {question.inlineSuffixKr}</span>}
    </div>
  );
};

/**
 * 3. Vertical Flow-Chart Completion (centered boxes connected by ↓ arrows)
 */
export const FlowChartRenderer: React.FC<ExtendedQuestionProps> = ({
  question,
  answer,
  submitted,
  isLockedCorrect,
  onChangeAnswer,
  onFocusNextInput,
}) => {
  const steps =
    question.flowSteps && question.flowSteps.length > 0
      ? question.flowSteps
      : [
          { labelKr: question.inlinePrefixKr || '1단계 · 상황 파악' },
          { labelKr: '', blankIndex: question.number },
          { labelKr: question.inlineSuffixKr || '3단계 · 결과 정리' },
        ];

  const disabled = submitted || isLockedCorrect;

  return (
    <div className="mx-auto flex max-w-md flex-col items-center py-2">
      {steps.map((step, idx) => (
        <React.Fragment key={idx}>
          <div className="w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-center text-sm font-medium text-slate-800">
            {step.blankIndex !== undefined ? (
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {step.labelKr && <span className="kr-text">{step.labelKr}</span>}
                <input
                  data-exam-inline-input="true"
                  type="text"
                  value={answer || ''}
                  disabled={disabled}
                  onChange={(e) => onChangeAnswer(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      onFocusNextInput?.();
                    }
                  }}
                  placeholder={String(step.blankIndex)}
                  className="w-40 rounded-[3px] border border-slate-400 bg-white px-2 py-0.5 text-center font-mono text-sm font-bold text-slate-900 placeholder:font-extrabold placeholder:text-slate-500 focus:border-[#1D63ED] focus:outline-none"
                />
              </div>
            ) : (
              <span className="kr-text">{step.labelKr}</span>
            )}
          </div>
          {idx < steps.length - 1 && (
            <div className="my-1 flex justify-center text-slate-400">
              <ArrowDown className="h-4 w-4" />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

/**
 * 4. Summary & Dialogue Completion Drag-and-Drop + Click-to-Place
 * White option chips bank on top leaving dashed outline when placed.
 */
export const SummaryDragRenderer: React.FC<ExtendedQuestionProps> = ({
  question,
  answer,
  submitted,
  isLockedCorrect,
  onChangeAnswer,
}) => {
  const [slotArmed, setSlotArmed] = useState(false);
  const disabled = submitted || isLockedCorrect;
  const placedOption = question.options.find((o) => o.key === answer);

  return (
    <div className="space-y-3">
      {/* Option Chips Bank */}
      <div className="flex flex-wrap gap-2 rounded-lg border border-slate-200 bg-[#F8FAFC] p-3">
        {question.options.map((opt) => {
          const isUsed = answer === opt.key;
          if (isUsed) {
            return (
              <div
                key={opt.key}
                className="rounded-md border border-dashed border-slate-300 px-3 py-1 text-xs font-medium text-slate-300 select-none"
              >
                {opt.key}. {opt.text}
              </div>
            );
          }
          return (
            <button
              key={opt.key}
              type="button"
              draggable={!disabled}
              disabled={disabled}
              onDragStart={(e) => e.dataTransfer.setData('text/plain', opt.key)}
              onClick={() => {
                if (disabled) return;
                onChangeAnswer(opt.key);
                setSlotArmed(false);
              }}
              className="kr-text cursor-grab rounded-md border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:border-[#4F46E5] hover:text-[#4F46E5] active:cursor-grabbing"
            >
              <span className="mr-1 font-mono font-bold text-[#4F46E5]">
                {opt.key}.
              </span>
              {opt.text}
            </button>
          );
        })}
      </div>

      {/* Summary / Dialogue Passage with Inline Numbered Drop Zone */}
      <div className="kr-text rounded-lg border border-slate-200 bg-white p-3.5 text-[15px] leading-[1.9] text-slate-800">
        <span>{question.summaryBeforeKr ?? question.promptKr} </span>
        <span
          role="button"
          tabIndex={0}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (disabled) return;
            const droppedKey = e.dataTransfer.getData('text/plain');
            if (droppedKey) onChangeAnswer(droppedKey);
            setSlotArmed(false);
          }}
          onClick={() => {
            if (disabled) return;
            if (placedOption) {
              onChangeAnswer('');
            } else {
              setSlotArmed((prev) => !prev);
            }
          }}
          className={`mx-1 inline-flex min-w-[92px] cursor-pointer items-center justify-center rounded-[4px] border px-2.5 py-0.5 font-mono text-xs font-bold transition-all ${
            placedOption
              ? 'border-[#4F46E5] bg-indigo-50 text-[#4F46E5]'
              : slotArmed
                ? 'border-[#4F46E5] bg-indigo-50/50 text-[#4F46E5] ring-2 ring-indigo-200'
                : 'border-dashed border-slate-400 bg-slate-50 text-slate-500'
          }`}
        >
          {placedOption ? `${placedOption.key}. ${placedOption.text}` : `[ ${question.number} ]`}
        </span>
        {question.summaryAfterKr && <span> {question.summaryAfterKr}</span>}
      </div>
    </div>
  );
};

/**
 * 5. Zoomable Map / Plan / Diagram Viewer for Left Pane (synced with diagram_label)
 */
export const ZoomableDiagramPanel: React.FC<{ diagram: UnitDiagram }> = ({
  diagram,
}) => {
  const [zoomed, setZoomed] = useState(false);

  return (
    <div className="mb-5 rounded-xl border border-slate-200 bg-white p-4">
      <div className="mb-2.5 flex items-center justify-between">
        <div>
          <h4 className="kr-text text-sm font-bold text-slate-900">
            {diagram.titleKr}
          </h4>
          <p className="text-[11px] text-slate-500">{diagram.titleVn}</p>
        </div>
        <button
          type="button"
          onClick={() => setZoomed((z) => !z)}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:border-[#4F46E5] hover:text-[#4F46E5]"
        >
          {zoomed ? (
            <>
              <Minimize2 className="h-3.5 w-3.5" />
              Thu nhỏ
            </>
          ) : (
            <>
              <Maximize2 className="h-3.5 w-3.5" />
              Phóng to sơ đồ
            </>
          )}
        </button>
      </div>
      <div className="overflow-auto rounded-lg border border-slate-100 bg-[#F8FAFC] p-2">
        <svg
          viewBox="0 0 420 220"
          className={`mx-auto transition-all duration-200 ${
            zoomed ? 'w-[620px]' : 'w-full max-w-[420px]'
          }`}
          aria-label={diagram.titleVn}
        >
          <rect
            x="4"
            y="4"
            width="412"
            height="212"
            rx="10"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />
          {diagram.zones.map((z) => (
            <g key={z.id}>
              <rect
                x={z.x}
                y={z.y}
                width={z.w}
                height={z.h}
                rx="6"
                fill="#EEF2FF"
                stroke="#4F46E5"
                strokeWidth="1.5"
              />
              <text
                x={z.x + z.w / 2}
                y={z.y + z.h / 2 + 4}
                textAnchor="middle"
                className="fill-[#1E293B] font-mono text-[12px] font-bold"
              >
                {z.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};
