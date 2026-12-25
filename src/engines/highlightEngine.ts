import type { HighlightSpan } from '../types';

function uid(): string {
  return `hl-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function normalizeSpans(spans: HighlightSpan[]): HighlightSpan[] {
  const valid = spans
    .filter((s) => s.end > s.start)
    .sort((a, b) => a.start - b.start || a.end - b.end);

  const merged: HighlightSpan[] = [];
  for (const span of valid) {
    const prev = merged[merged.length - 1];
    if (
      prev &&
      prev.end === span.start &&
      prev.level === span.level &&
      (!prev.note || !span.note || prev.note === span.note)
    ) {
      merged[merged.length - 1] = {
        ...prev,
        end: span.end,
        note: prev.note || span.note,
      };
    } else {
      merged.push({ ...span });
    }
  }
  return merged;
}

export function applyHighlightInterval(
  existing: HighlightSpan[],
  start: number,
  end: number,
  forceLevel?: 1 | 2,
): HighlightSpan[] {
  if (end <= start) return existing;

  const sorted = normalizeSpans(existing);
  const result: HighlightSpan[] = [];
  let cursor = start;

  for (const span of sorted) {
    if (span.end <= start) {
      result.push(span);
      continue;
    }

    if (span.start >= end) {
      if (cursor < end) {
        result.push({
          id: uid(),
          start: cursor,
          end,
          level: forceLevel ?? 1,
        });
        cursor = end;
      }
      result.push(span);
      continue;
    }

    if (cursor < span.start) {
      result.push({
        id: uid(),
        start: cursor,
        end: span.start,
        level: forceLevel ?? 1,
      });
      cursor = span.start;
    }

    if (span.start < start) {
      result.push({
        ...span,
        id: span.id,
        end: start,
      });
    }

    const ovStart = Math.max(span.start, start);
    const ovEnd = Math.min(span.end, end);
    if (ovEnd > ovStart) {
      if (forceLevel !== undefined) {
        result.push({
          id: uid(),
          start: ovStart,
          end: ovEnd,
          level: forceLevel,
          note: span.note,
        });
      } else if (span.level === 1) {
        // Escalate Level 1 -> Level 2
        result.push({
          id: uid(),
          start: ovStart,
          end: ovEnd,
          level: 2,
          note: span.note,
        });
      }
      // If forceLevel is undefined and span.level === 2, omit it to cleanly clear Level 2!
      cursor = ovEnd;
    }

    if (span.end > end) {
      result.push({
        ...span,
        id: uid(),
        start: end,
      });
    }
  }

  if (cursor < end) {
    result.push({
      id: uid(),
      start: cursor,
      end,
      level: forceLevel ?? 1,
    });
  }

  return normalizeSpans(result);
}

export function removeHighlightInterval(
  existing: HighlightSpan[],
  start: number,
  end: number,
): HighlightSpan[] {
  if (end <= start) return existing;
  const result: HighlightSpan[] = [];
  for (const span of existing) {
    if (span.end <= start || span.start >= end) {
      result.push(span);
      continue;
    }
    if (span.start < start) {
      result.push({ ...span, end: start });
    }
    if (span.end > end) {
      result.push({ ...span, id: uid(), start: end });
    }
  }
  return normalizeSpans(result);
}

export function updateSpanNote(
  existing: HighlightSpan[],
  spanId: string,
  note: string,
): HighlightSpan[] {
  const trimmed = note.trim();
  return existing.map((s) =>
    s.id === spanId ? { ...s, note: trimmed || undefined } : s,
  );
}

export interface TextSegment {
  start: number;
  end: number;
  text: string;
  span?: HighlightSpan;
}

export function sliceTextBySpans(
  text: string,
  spans: HighlightSpan[],
): TextSegment[] {
  const sorted = normalizeSpans(spans);
  const segments: TextSegment[] = [];
  let cursor = 0;

  for (const span of sorted) {
    const s = Math.max(0, Math.min(text.length, span.start));
    const e = Math.max(0, Math.min(text.length, span.end));
    if (e <= s) continue;

    if (s > cursor) {
      segments.push({
        start: cursor,
        end: s,
        text: text.slice(cursor, s),
      });
    }
    segments.push({
      start: s,
      end: e,
      text: text.slice(s, e),
      span,
    });
    cursor = e;
  }

  if (cursor < text.length) {
    segments.push({
      start: cursor,
      end: text.length,
      text: text.slice(cursor),
    });
  }

  return segments;
}

export function getRangeOffsetsInContainer(
  container: HTMLElement,
  range: Range,
): { start: number; end: number } | null {
  if (
    !container.contains(range.startContainer) ||
    !container.contains(range.endContainer)
  ) {
    return null;
  }

  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (parent && parent.dataset.ignoreOffset === 'true') {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  let offset = 0;
  let start = -1;
  let end = -1;

  let current = walker.nextNode();
  while (current) {
    const len = current.textContent?.length ?? 0;
    if (current === range.startContainer) {
      start = offset + range.startOffset;
    }
    if (current === range.endContainer) {
      end = offset + range.endOffset;
    }
    offset += len;
    current = walker.nextNode();
  }

  if (start === -1 || end === -1 || end <= start) return null;
  return { start, end };
}

export function extractEnclosingSentence(
  text: string,
  start: number,
  end: number,
): string {
  const safeStart = Math.max(0, Math.min(text.length, start));
  const safeEnd = Math.max(safeStart, Math.min(text.length, end));
  let left = safeStart;
  while (left > 0 && !/[.!?。\n]/.test(text[left - 1])) {
    left--;
  }
  let right = safeEnd;
  while (right < text.length && !/[.!?。\n]/.test(text[right])) {
    right++;
  }
  if (right < text.length && /[.!?。]/.test(text[right])) {
    right++;
  }
  return text.slice(left, right).trim();
}
