import React, { useCallback, useEffect, useRef, useState } from 'react';
import { GripVertical } from 'lucide-react';

interface ResizableSplitPaneProps {
  storageKey?: string;
  left: React.ReactNode;
  right: React.ReactNode;
  minLeftPercent?: number;
  maxLeftPercent?: number;
  defaultLeftPercent?: number;
}

/**
 * Resizable Split-Pane (30%–70%) for Reading 3, Listening 3, and Grammar 3 rooms.
 * - Drag handle with 6-dot vertical grip glowing Royal Indigo on hover/drag
 * - Persists user ratio to localStorage
 * - Double-click handle resets cleanly to 50/50
 * - Stacks gracefully on mobile (< lg)
 */
export const ResizableSplitPane: React.FC<ResizableSplitPaneProps> = ({
  storageKey = 'kpeak_split_ratio_v1',
  left,
  right,
  minLeftPercent = 30,
  maxLeftPercent = 70,
  defaultLeftPercent = 54,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [leftPct, setLeftPct] = useState<number>(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      const parsed = saved ? Number(saved) : NaN;
      if (
        Number.isFinite(parsed) &&
        parsed >= minLeftPercent &&
        parsed <= maxLeftPercent
      ) {
        return parsed;
      }
    } catch {
      // ignore
    }
    return defaultLeftPercent;
  });
  const [dragging, setDragging] = useState(false);

  const persistRatio = useCallback(
    (pct: number) => {
      try {
        window.localStorage.setItem(storageKey, String(Math.round(pct)));
      } catch {
        // ignore
      }
    },
    [storageKey],
  );

  useEffect(() => {
    if (!dragging) return;

    const handleMove = (clientX: number) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0) return;
      const rawPct = ((clientX - rect.left) / rect.width) * 100;
      const clamped = Math.max(
        minLeftPercent,
        Math.min(maxLeftPercent, rawPct),
      );
      setLeftPct(clamped);
    };

    const onMouseMove = (e: MouseEvent) => {
      e.preventDefault();
      handleMove(e.clientX);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) handleMove(e.touches[0].clientX);
    };
    const onEnd = () => {
      setDragging(false);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };

    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('mouseup', onEnd);
    window.addEventListener('touchend', onEnd);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('mouseup', onEnd);
      window.removeEventListener('touchend', onEnd);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [dragging, minLeftPercent, maxLeftPercent]);

  // Save ratio whenever drag finishes
  useEffect(() => {
    if (!dragging) {
      persistRatio(leftPct);
    }
  }, [dragging, leftPct, persistRatio]);

  const handleReset5050 = () => {
    setLeftPct(50);
    persistRatio(50);
  };

  return (
    <div
      ref={containerRef}
      className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col lg:flex-row"
    >
      {/* Left Pane */}
      <div
        className="w-full border-b lg:h-[calc(100vh-118px)] lg:overflow-y-auto lg:border-b-0"
        style={{
          borderColor: 'var(--exam-border)',
          flexBasis: `${leftPct}%`,
        }}
      >
        <div className="h-full p-5 sm:p-7">{left}</div>
      </div>

      {/* Desktop Central Resize Handle (6-dot grip) */}
      <div
        id="resizable-split-handle"
        role="separator"
        aria-orientation="vertical"
        aria-label="Kéo để chỉnh tỷ lệ hai cột (nhấp đúp để về 50/50)"
        title="Kéo để chỉnh tỷ lệ hai cột · Nhấp đúp để đặt lại 50/50"
        onMouseDown={() => setDragging(true)}
        onTouchStart={() => setDragging(true)}
        onDoubleClick={handleReset5050}
        className={`group relative hidden w-3 shrink-0 cursor-col-resize items-center justify-center transition-colors select-none lg:flex ${
          dragging
            ? 'bg-indigo-500/15'
            : 'hover:bg-indigo-500/10'
        }`}
      >
        <div
          className={`h-full w-px transition-colors ${
            dragging
              ? 'bg-[#4F46E5]'
              : 'bg-[var(--exam-border)] group-hover:bg-[#4F46E5]/70'
          }`}
        />
        <div
          className={`absolute flex h-10 w-5 items-center justify-center rounded-full border shadow-xs transition-all ${
            dragging
              ? 'scale-105 border-[#4F46E5] bg-[#4F46E5] text-white'
              : 'border-[var(--exam-border)] bg-[var(--exam-bg)] text-slate-400 group-hover:border-[#4F46E5] group-hover:text-[#4F46E5]'
          }`}
        >
          <GripVertical className="h-3.5 w-3.5" />
        </div>
      </div>

      {/* Right Pane */}
      <div
        className="w-full lg:h-[calc(100vh-118px)] lg:overflow-y-auto"
        style={{
          flexBasis: `${100 - leftPct}%`,
        }}
      >
        <div className="h-full p-5 sm:p-7">{right}</div>
      </div>
    </div>
  );
};
