import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookmarkPlus,
  Eraser,
  Highlighter,
  StickyNote,
  Trash2,
  X,
} from 'lucide-react';
import {
  applyHighlightInterval,
  extractEnclosingSentence,
  getRangeOffsetsInContainer,
  removeHighlightInterval,
  sliceTextBySpans,
  updateSpanNote,
} from '../engines/highlightEngine';
import type { HighlightSpan } from '../types';

interface HighlightableTextProps {
  sentenceId: string;
  text: string;
  spans: HighlightSpan[];
  hideHighlights: boolean;
  isSpotlight: boolean;
  onChangeSpans: (updater: (prev: HighlightSpan[]) => HighlightSpan[]) => void;
  onSaveSrs: (phrase: string, contextSentence: string, note?: string) => void;
  onClearAllHighlights?: () => void;
  sentenceRef?: (el: HTMLSpanElement | null) => void;
}

interface FloatingMenuState {
  start: number;
  end: number;
  selectedText: string;
  existingSpanId?: string;
  existingNote?: string;
  x: number;
  y: number;
}

export const HighlightableText: React.FC<HighlightableTextProps> = ({
  sentenceId,
  text,
  spans,
  hideHighlights,
  isSpotlight,
  onChangeSpans,
  onSaveSrs,
  onClearAllHighlights,
  sentenceRef,
}) => {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [menu, setMenu] = useState<FloatingMenuState | null>(null);
  const [editingNote, setEditingNote] = useState(false);
  const [noteDraft, setNoteDraft] = useState('');

  const segments = useMemo(() => sliceTextBySpans(text, spans), [text, spans]);

  useEffect(() => {
    if (!menu) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setMenu(null);
        setEditingNote(false);
      }
    };
    window.addEventListener('mousedown', onPointerDown);
    return () => window.removeEventListener('mousedown', onPointerDown);
  }, [menu]);

  const handleMouseUp = () => {
    const container = containerRef.current;
    if (!container) return;
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) return;

    const range = sel.getRangeAt(0);
    const offsets = getRangeOffsetsInContainer(container, range);
    if (!offsets) return;

    const rect = range.getBoundingClientRect();
    const selectedText = text.slice(offsets.start, offsets.end).trim();
    if (!selectedText) return;

    setEditingNote(false);
    setMenu({
      start: offsets.start,
      end: offsets.end,
      selectedText,
      x: rect.left + rect.width / 2,
      y: rect.top,
    });
  };

  const handleSpanClick = (e: React.MouseEvent, span: HighlightSpan) => {
    e.stopPropagation();
    const sel = window.getSelection();
    if (sel && !sel.isCollapsed) return;

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setEditingNote(false);
    setNoteDraft(span.note ?? '');
    setMenu({
      start: span.start,
      end: span.end,
      selectedText: text.slice(span.start, span.end),
      existingSpanId: span.id,
      existingNote: span.note,
      x: rect.left + rect.width / 2,
      y: rect.top,
    });
  };

  const clearSelection = () => {
    window.getSelection()?.removeAllRanges();
  };

  const doHighlight = (forceLevel?: 1 | 2) => {
    if (!menu) return;
    onChangeSpans((prev) =>
      applyHighlightInterval(prev, menu.start, menu.end, forceLevel),
    );
    clearSelection();
    setMenu(null);
  };

  const doRemove = () => {
    if (!menu) return;
    onChangeSpans((prev) => removeHighlightInterval(prev, menu.start, menu.end));
    clearSelection();
    setMenu(null);
  };

  const doOpenNote = () => {
    if (!menu) return;
    setNoteDraft(menu.existingNote ?? '');
    setEditingNote(true);
  };

  const doSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!menu) return;

    if (menu.existingSpanId) {
      onChangeSpans((prev) =>
        updateSpanNote(prev, menu.existingSpanId!, noteDraft),
      );
    } else {
      onChangeSpans((prev) => {
        const next = applyHighlightInterval(prev, menu.start, menu.end, 1);
        const target = next.find(
          (s) => s.start <= menu.start && s.end >= menu.end,
        );
        return target ? updateSpanNote(next, target.id, noteDraft) : next;
      });
    }

    clearSelection();
    setEditingNote(false);
    setMenu(null);
  };

  const doSaveSrs = () => {
    if (!menu) return;
    const context = extractEnclosingSentence(text, menu.start, menu.end);
    onSaveSrs(menu.selectedText, context, menu.existingNote);
    clearSelection();
    setMenu(null);
  };

  return (
    <>
      <span
        ref={(el) => {
          containerRef.current = el;
          sentenceRef?.(el);
        }}
        data-sentence-id={sentenceId}
        onMouseUp={handleMouseUp}
        className={`kr-text inline ${isSpotlight ? 'evidence-spotlight' : ''}`}
      >
        {segments.map((seg, idx) => {
          if (!seg.span) {
            return <React.Fragment key={idx}>{seg.text}</React.Fragment>;
          }

          const span = seg.span;
          const levelClass = hideHighlights
            ? 'hl-hidden'
            : span.level === 2
              ? 'hl-level-2'
              : 'hl-level-1';

          return (
            <mark
              key={span.id + '-' + idx}
              onClick={(e) => handleSpanClick(e, span)}
              title={
                span.note
                  ? `Ghi chú: ${span.note}`
                  : 'Bấm để nâng cấp, ghi chú hoặc lưu SRS'
              }
              className={`hl-span ${levelClass} ${
                !hideHighlights && span.note ? 'hl-has-note' : ''
              }`}
            >
              {seg.text}
            </mark>
          );
        })}
      </span>{' '}
      {menu && (
        <div
          ref={menuRef}
          style={{
            position: 'fixed',
            left: Math.max(12, Math.min(window.innerWidth - 188, menu.x - 84)),
            top: Math.max(12, menu.y - (editingNote ? 128 : 136)),
            zIndex: 60,
          }}
          className="w-44 rounded-xl border border-slate-200 bg-white p-1.5 text-xs text-slate-800 shadow-xl ring-1 ring-slate-900/5"
        >
          {!editingNote ? (
            <div className="flex flex-col gap-0.5">
              <button
                type="button"
                onClick={() => doHighlight()}
                className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left font-semibold text-amber-700 transition-colors hover:bg-amber-50"
              >
                <Highlighter className="h-3.5 w-3.5 text-amber-600" />
                <span>Highlight (Tầng 1/2)</span>
              </button>
              <button
                type="button"
                onClick={doOpenNote}
                className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left font-semibold text-slate-700 transition-colors hover:bg-slate-100"
              >
                <StickyNote className="h-3.5 w-3.5 text-[#4F46E5]" />
                <span>Note</span>
              </button>
              <button
                type="button"
                onClick={doSaveSrs}
                className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left font-bold text-[#BE185D] transition-colors hover:bg-rose-50"
              >
                <BookmarkPlus className="h-3.5 w-3.5" />
                <span>+ Lưu SRS</span>
              </button>
              <div className="my-0.5 border-t border-slate-100" />
              <button
                type="button"
                onClick={doRemove}
                className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left font-medium text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Xóa highlight</span>
              </button>
              {menu.existingSpanId && onClearAllHighlights && (
                <button
                  type="button"
                  onClick={() => {
                    onClearAllHighlights();
                    clearSelection();
                    setMenu(null);
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left font-semibold text-rose-600 transition-colors hover:bg-rose-50"
                >
                  <Eraser className="h-3.5 w-3.5" />
                  <span>Xóa tất cả</span>
                </button>
              )}
            </div>
          ) : (
            <form onSubmit={doSaveNote} className="w-60 space-y-2 p-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-700">
                  Ghi chú "{menu.selectedText.slice(0, 14)}
                  {menu.selectedText.length > 14 ? '…' : ''}"
                </span>
                <button
                  type="button"
                  onClick={() => setEditingNote(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <input
                type="text"
                autoFocus
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="Nhập nghĩa / lưu ý..."
                className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#4F46E5] focus:outline-none"
              />
              <div className="flex justify-end gap-1.5">
                <button
                  type="button"
                  onClick={() => setEditingNote(false)}
                  className="rounded-lg px-2.5 py-1 text-slate-500 hover:bg-slate-100"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#4F46E5] px-3 py-1 font-semibold text-white hover:bg-[#4338CA]"
                >
                  Lưu
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </>
  );
};
