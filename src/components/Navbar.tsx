import React from 'react';
import { motion } from 'framer-motion';
import {
  Crown,
  Moon,
  Search,
  Sun,
  Target,
  Zap,
} from 'lucide-react';
import type { ExamTheme, VipStatus } from '../types';
import { KPeakKoreanLogo } from './KPeakKoreanLogo';

export type MainNavTab =
  | 'library'
  | 'reading'
  | 'listening'
  | 'grammar'
  | 'speaking'
  | 'tracks'
  | 'srs'
  | 'pricing';

interface NavbarProps {
  activeTab: MainNavTab;
  onSelectTab: (tab: MainNavTab) => void;
  theme: ExamTheme;
  onToggleLightDark: () => void;
  srsCount: number;
  mistakeCount: number;
  vipStatus: VipStatus;
  onOpenSearch: () => void;
  onOpenPocketSprint: () => void;
  onOpenMistakeExam: () => void;
}

const NAV_TABS: { id: MainNavTab; label: string }[] = [
  { id: 'library', label: 'Kho đề' },
  { id: 'reading', label: 'Đọc 3+' },
  { id: 'listening', label: 'Nghe 3' },
  { id: 'grammar', label: 'Ngữ pháp 3+' },
  { id: 'speaking', label: 'Nói 3' },
  { id: 'tracks', label: 'Kho MP3' },
  { id: 'srs', label: 'SRS' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  theme,
  onToggleLightDark,
  srsCount,
  mistakeCount,
  vipStatus,
  onOpenSearch,
  onOpenPocketSprint,
  onOpenMistakeExam,
}) => {
  const isSlate = theme === 'slate';
  const isVip = vipStatus.tier !== 'free';

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-colors duration-200 ${
        isSlate
          ? 'border-[#252F48] bg-[#0B0E17]/90'
          : theme === 'sepia'
            ? 'border-[#DFD6C3] bg-[#FCFAF4]/92'
            : 'border-slate-200/80 bg-white/90 shadow-[0_2px_16px_-6px_rgba(30,27,75,0.06)]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        {/* Left: Exclusive K-Peak Korean Crest Logo */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectTab('library')}
            className="text-left focus:outline-none"
          >
            <KPeakKoreanLogo isDark={isSlate} />
          </button>

          {isVip && (
            <span
              id="navbar-vip-badge"
              className="hidden items-center gap-1 whitespace-nowrap rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 px-2 py-0.5 font-mono text-[9.5px] font-black text-white shadow-xs xl:inline-flex"
            >
              <Crown className="h-2.5 w-2.5 shrink-0" />
              {vipStatus.tier === 'vip_elite' ? 'VIP ELITE' : 'VIP'}
            </span>
          )}
        </div>

        {/* Center: 7 Tabs with smooth framer-motion layoutId sliding pill */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {NAV_TABS.map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                id={`nav-tab-${t.id}`}
                type="button"
                onClick={() => onSelectTab(t.id)}
                className={`relative inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-semibold transition-colors xl:px-3 ${
                  active
                    ? isSlate
                      ? 'text-white'
                      : 'text-[#312E81]'
                    : isSlate
                      ? 'text-slate-400 hover:text-white'
                      : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className={`absolute inset-0 rounded-full ${
                      isSlate
                        ? 'bg-[#1B2234] ring-1 ring-indigo-400/30'
                        : 'bg-indigo-50/90 ring-1 ring-indigo-200/70'
                    }`}
                  />
                )}
                <span className="relative z-10">{t.label}</span>
                {t.id === 'srs' && srsCount > 0 && (
                  <span className="relative z-10 rounded-full bg-indigo-600 px-1.5 py-0.2 font-mono text-[10px] font-bold text-white">
                    {srsCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Quick Search · Pocket Sprint · Mistake Exam · VIP · Ivory/Obsidian Toggle */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            id="btn-quick-search"
            type="button"
            onClick={onOpenSearch}
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-xs font-medium transition-colors ${
              isSlate
                ? 'border-[#252F48] bg-[#131826] text-slate-300 hover:border-indigo-400/60'
                : 'border-slate-200/90 bg-[#F7F8FC] text-[#64748B] hover:border-indigo-300 hover:text-[#0F172A]'
            }`}
            title="Tìm nhanh (Ctrl+K)"
          >
            <Search className="h-3.5 w-3.5 shrink-0" />
            <kbd
              className={`hidden rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold 2xl:inline ${
                isSlate
                  ? 'bg-[#1B2234] text-slate-400'
                  : 'bg-white text-slate-500 ring-1 ring-slate-200'
              }`}
            >
              Ctrl K
            </kbd>
          </button>

          {/* Pocket Sprint 5-Minute Trigger */}
          <motion.button
            whileTap={{ scale: 0.96 }}
            id="btn-nav-pocket-sprint"
            type="button"
            onClick={onOpenPocketSprint}
            title="Ôn nhanh 5 phút (Pocket Sprint)"
            className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-xs font-bold transition-colors ${
              isSlate
                ? 'border-indigo-500/40 bg-indigo-500/15 text-indigo-200 hover:bg-indigo-500/25'
                : 'border-indigo-200 bg-indigo-50/80 text-[#4F46E5] hover:bg-indigo-100'
            }`}
          >
            <Zap className="h-3.5 w-3.5 shrink-0 text-amber-500 fill-amber-500" />
            <span className="hidden sm:inline">Ôn 5p</span>
          </motion.button>

          {/* Smart Mistake Exam Trigger */}
          <motion.button
            whileTap={{ scale: 0.96 }}
            id="btn-nav-mistake-exam"
            type="button"
            onClick={onOpenMistakeExam}
            title="Tạo đề 15 câu hay sai nhất"
            className={`hidden shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-xs font-bold transition-colors md:inline-flex ${
              isSlate
                ? 'border-rose-500/35 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25'
                : 'border-rose-200 bg-rose-50/75 text-rose-700 hover:bg-rose-100'
            }`}
          >
            <Target className="h-3.5 w-3.5 shrink-0 text-rose-500" />
            <span className="hidden xl:inline">Câu sai</span>
            {mistakeCount > 0 && (
              <span className="rounded-full bg-rose-600 px-1.5 font-mono text-[10px] text-white">
                {mistakeCount}
              </span>
            )}
          </motion.button>

          {/* VIP Pricing Button */}
          <button
            id="nav-tab-pricing"
            type="button"
            onClick={() => onSelectTab('pricing')}
            className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2 py-1.5 text-xs font-bold transition-all sm:px-2.5 ${
              activeTab === 'pricing'
                ? 'border-amber-400 bg-amber-100 text-amber-900'
                : isVip
                  ? 'border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100'
                  : 'border-amber-300/80 bg-gradient-to-r from-[#FEF3C7] to-amber-100 text-[#92400E] hover:brightness-98'
            }`}
          >
            <Crown className="h-3.5 w-3.5 shrink-0 text-amber-600" />
            <span className="hidden sm:inline">{isVip ? 'VIP' : 'Gói VIP'}</span>
            <span className="sm:hidden">VIP</span>
          </button>

          {/* Smooth Ivory Light <-> Obsidian Dark Toggle */}
          <button
            id="btn-cycle-theme"
            type="button"
            onClick={onToggleLightDark}
            className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              isSlate
                ? 'border-[#252F48] bg-[#131826] text-amber-200 hover:border-amber-400/50'
                : 'border-slate-200/90 bg-white text-[#334155] hover:bg-slate-50'
            }`}
            title="Chuyển nhanh Ivory Light ↔ Obsidian Dark"
          >
            {isSlate ? (
              <Moon className="h-3.5 w-3.5 shrink-0 text-amber-300" />
            ) : (
              <Sun className="h-3.5 w-3.5 shrink-0 text-amber-500" />
            )}
            <span className="hidden xl:inline">
              {isSlate ? 'Obsidian' : 'Ivory'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Tab Strip */}
      <div
        className={`flex items-center gap-1 overflow-x-auto border-t px-4 py-2 lg:hidden ${
          isSlate ? 'border-[#252F48]' : 'border-slate-100'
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
      </div>
    </header>
  );
};
