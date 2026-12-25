import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookmarkPlus,
  Highlighter,
  Sparkles,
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
            <span
              key={span.id + '-' + idx}
              onClick={(e) => handleSpanClick(e, span)}
              title={
                span.note
                  ? `Ghi chú: ${span.note}`
                  : 'Bấm để nâng cấp, ghi chú hoặc lưu SRS'
              }
              className={`hl-span ${levelClass}`}
            >
              {seg.text}
              {!hideHighlights && span.note && (
                <span
                  data-ignore-offset="true"
                  className="hl-note-dot"
                  aria-label="Có ghi chú"
                />
              )}
            </span>
          );
        })}
      </span>{' '}
      {menu && (
        <div
          ref={menuRef}
          style={{
            position: 'fixed',
            left: Math.max(16, Math.min(window.innerWidth - 320, menu.x - 155)),
            top: Math.max(12, menu.y - (editingNote ? 124 : 52)),
            zIndex: 60,
          }}
          className="rounded-xl border border-zinc-700/80 bg-zinc-950/95 p-1.5 text-xs text-zinc-100 shadow-2xl backdrop-blur-md"
        >
          {!editingNote ? (
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => doHighlight()}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-medium text-amber-300 transition-colors hover:bg-white/10"
              >
                <Highlighter className="h-3.5 w-3.5" />
                Highlight
              </button>
              <button
                type="button"
                onClick={() => doHighlight(2)}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-medium text-rose-300 transition-colors hover:bg-white/10"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Nâng cấp
              </button>
              <button
                type="button"
                onClick={doOpenNote}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-medium text-sky-300 transition-colors hover:bg-white/10"
              >
                <StickyNote className="h-3.5 w-3.5" />
                Note
              </button>
              <button
                type="button"
                onClick={doSaveSrs}
                className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-2.5 py-1.5 font-semibold text-white transition-colors hover:bg-rose-500"
              >
                <BookmarkPlus className="h-3.5 w-3.5" />
                + Lưu SRS
              </button>
              <button
                type="button"
                onClick={doRemove}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-rose-400"
                title="Xóa highlight"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <form onSubmit={doSaveNote} className="w-72 space-y-2 p-1.5">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-zinc-300">
                  Ghi chú cho "{menu.selectedText.slice(0, 18)}
                  {menu.selectedText.length > 18 ? '…' : ''}"
                </span>
                <button
                  type="button"
                  onClick={() => setEditingNote(false)}
                  className="text-zinc-400 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <input
                type="text"
                autoFocus
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="Nhập nghĩa hoặc lưu ý ngữ pháp..."
                className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-xs text-white focus:border-rose-500 focus:outline-none"
              />
              <div className="flex justify-end gap-1.5">
                <button
                  type="button"
                  onClick={() => setEditingNote(false)}
                  className="rounded-lg px-2.5 py-1 text-zinc-400 hover:text-white"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-rose-600 px-3 py-1 font-semibold text-white hover:bg-rose-500"
                >
                  Lưu ghi chú
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </>
  );
};
