import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface ResizableSplitPaneProps {
  storageKey?: string;
  left: React.ReactNode;
  right: React.ReactNode;
  minLeftPercent?: number;
  maxLeftPercent?: number;
  defaultLeftPercent?: number;
  heightOffsetPx?: number;
}

/**
 * Calm Official Surface Resizable Split-Pane (22%–78%):
 * - Left pane: #F8FAFC (var(--exam-left-bg)), Right pane: #FFFFFF (var(--exam-bg))
 * - 1px #CBD5E1 divider with minimal ↔ drag handle
 * - Persists user ratio to localStorage, double-click resets to 50/50
 */
export const ResizableSplitPane: React.FC<ResizableSplitPaneProps> = ({
  storageKey = 'kpeak_split_ratio_v2',
  left,
  right,
  minLeftPercent = 22,
  maxLeftPercent = 78,
  defaultLeftPercent = 50,
  heightOffsetPx = 96,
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
      className="flex w-full flex-1 flex-col lg:flex-row"
    >
      {/* Left Pane */}
      <div
        className="real-exam-scroll w-full border-b lg:overflow-y-auto lg:border-b-0"
        style={{
          backgroundColor: 'var(--exam-left-bg, var(--exam-bg))',
          borderColor: 'var(--exam-border)',
          flexBasis: `${leftPct}%`,
          height: `calc(100vh - ${heightOffsetPx}px)`,
        }}
      >
        <div className="min-h-full px-5 py-4 sm:px-6 sm:py-5">{left}</div>
      </div>

      {/* Center 1px Divider with IELTS Real Exam Square ↔ Handle */}
      <div
        id="resizable-split-handle"
        role="separator"
        aria-orientation="vertical"
        aria-label="Kéo để chỉnh tỷ lệ hai cột (22%–78%, nhấp đúp để về 50/50)"
        title="Kéo để chỉnh tỷ lệ hai cột · Nhấp đúp để đặt lại 50/50"
        onMouseDown={() => setDragging(true)}
        onTouchStart={() => setDragging(true)}
        onDoubleClick={handleReset5050}
        className={`group relative hidden w-3 shrink-0 cursor-col-resize items-center justify-center transition-colors select-none lg:flex ${
          dragging ? 'bg-amber-500/10' : 'hover:bg-slate-100/70'
        }`}
      >
        <div
          className={`h-full w-px transition-colors ${
            dragging
              ? 'bg-[#D97706]'
              : 'bg-[#D1D5DB] group-hover:bg-[#D97706]'
          }`}
        />
        <div
          className={`absolute flex h-6 w-6 items-center justify-center rounded-[3px] border shadow-2xs transition-all ${
            dragging
              ? 'border-[#D97706] bg-[#D97706] text-white'
              : 'border-[#CBD5E1] bg-[var(--exam-bg)] text-slate-600 group-hover:border-[#D97706] group-hover:text-[#D97706]'
          }`}
        >
          <MoveHorizontal className="h-3.5 w-3.5" />
        </div>
      </div>

      {/* Right Pane */}
      <div
        className="real-exam-scroll w-full lg:overflow-y-auto"
        style={{
          backgroundColor: 'var(--exam-bg)',
          flexBasis: `${100 - leftPct}%`,
          height: `calc(100vh - ${heightOffsetPx}px)`,
        }}
      >
        <div className="min-h-full px-5 py-4 pb-20 sm:px-7 sm:py-5 sm:pb-20">{right}</div>
      </div>
    </div>
  );
};
