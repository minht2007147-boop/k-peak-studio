import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Moon,
  Search,
  Sun,
  Sunset,
} from 'lucide-react';
import type { ExamTheme } from '../types';

export type MainNavTab =
  | 'library'
  | 'reading'
  | 'listening'
  | 'grammar'
  | 'tracks'
  | 'srs';

interface NavbarProps {
  activeTab: MainNavTab;
  onSelectTab: (tab: MainNavTab) => void;
  theme: ExamTheme;
  onCycleTheme: () => void;
  srsCount: number;
  onOpenSearch: () => void;
  onOpenMockPicker: () => void;
}

const NAV_TABS: { id: MainNavTab; label: string }[] = [
  { id: 'library', label: 'Kho đề' },
  { id: 'reading', label: 'Đọc 3' },
  { id: 'listening', label: 'Nghe 3' },
  { id: 'grammar', label: 'Ngữ pháp 3' },
  { id: 'tracks', label: 'Kho MP3' },
  { id: 'srs', label: 'Từ vựng SRS' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  theme,
  onCycleTheme,
  srsCount,
  onOpenSearch,
  onOpenMockPicker,
}) => {
  const isSlate = theme === 'slate';

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
        isSlate
          ? 'border-[#2E3340] bg-[#16181D]/90'
          : theme === 'sepia'
            ? 'border-[#DFD6C3] bg-[#FCFAF4]/90'
            : 'border-[#E5E7EB] bg-white/90'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Royal Indigo KP Logo */}
        <button
          type="button"
          onClick={() => onSelectTab('library')}
          className="flex shrink-0 items-center gap-2.5 text-left"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#4F46E5] text-xs font-extrabold tracking-tight text-white shadow-xs">
            KP
          </span>
          <span
            className={`text-base font-extrabold tracking-tight ${
              isSlate ? 'text-white' : 'text-[#0F172A]'
            }`}
          >
            K-Peak
          </span>
        </button>

        {/* Center: 6 clean tabs */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_TABS.map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                id={`nav-tab-${t.id}`}
                type="button"
                onClick={() => onSelectTab(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
                  active
                    ? isSlate
                      ? 'bg-[#262A33] text-white'
                      : 'bg-[#F1F5F9] text-[#4F46E5]'
                    : isSlate
                      ? 'text-slate-400 hover:bg-white/5 hover:text-white'
                      : 'text-[#64748B] hover:bg-slate-100/70 hover:text-[#0F172A]'
                }`}
              >
                {t.label}
                {t.id === 'srs' && srsCount > 0 && (
                  <span className="rounded-full bg-indigo-100 px-1.5 py-0.2 text-[10px] font-bold text-[#4F46E5]">
                    {srsCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Quick Search Ctrl K · Theme Pill · Primary Indigo CTA */}
        <div className="flex items-center gap-2">
          <button
            id="btn-quick-search"
            type="button"
            onClick={onOpenSearch}
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              isSlate
                ? 'border-[#2E3340] bg-[#1E2128] text-slate-300 hover:border-indigo-400/60'
                : 'border-[#E5E7EB] bg-[#F8F9FC] text-[#64748B] hover:border-indigo-300 hover:text-[#0F172A]'
            }`}
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Tìm nhanh</span>
            <kbd
              className={`hidden rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold md:inline ${
                isSlate
                  ? 'bg-[#262A33] text-slate-400'
                  : 'bg-white text-slate-500 ring-1 ring-slate-200'
              }`}
            >
              Ctrl K
            </kbd>
          </button>

          <button
            id="btn-cycle-theme"
            type="button"
            onClick={onCycleTheme}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
              isSlate
                ? 'border-[#2E3340] bg-[#1E2128] text-slate-200 hover:border-slate-600'
                : 'border-[#E5E7EB] bg-white text-[#334155] hover:bg-slate-50'
            }`}
            title="Chuyển nhanh chế độ Ivory / Sepia / Slate"
          >
            {theme === 'paper' ? (
              <Sun className="h-3.5 w-3.5 text-amber-500" />
            ) : theme === 'sepia' ? (
              <Sunset className="h-3.5 w-3.5 text-amber-600" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-indigo-400" />
            )}
            <span className="hidden sm:inline">
              {theme === 'paper' ? 'Ivory' : theme === 'sepia' ? 'Sepia' : 'Slate'}
            </span>
          </button>

          <button
            id="btn-mock-exam-cta"
            type="button"
            onClick={onOpenMockPicker}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#4F46E5] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#4338CA]"
          >
            <span>Thi thử ngay</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Mobile horizontal scrollable tab strip */}
      <div
        className={`flex items-center gap-1 overflow-x-auto border-t px-4 py-2 lg:hidden ${
          isSlate ? 'border-[#2E3340]' : 'border-slate-100'
        }`}
      >
        {NAV_TABS.map((t) => {
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onSelectTab(t.id)}
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                active
                  ? 'bg-[#4F46E5] text-white'
                  : isSlate
                    ? 'text-slate-400'
                    : 'text-[#64748B]'
              }`}
            >
              {t.label}
            </button>
          );
        })}
        <span className="sr-only">
          <BookOpen className="h-3 w-3" />
        </span>
      </div>
    </header>
  );
};
