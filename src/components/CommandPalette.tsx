import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  FileText,
  Headphones,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { GRAMMAR_PATTERNS } from '../data/grammarData';
import { TRACK_CATALOG } from '../data/trackCatalog';
import type { UnitPack } from '../types';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  units: UnitPack[];
  onSelectUnit: (unit: UnitPack) => void;
  onJumpGrammar: () => void;
  onJumpTrack: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  units,
  onSelectUnit,
  onJumpGrammar,
  onJumpTrack,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedUnits = units
      .filter((u) => {
        if (!q) return true;
        return (
          u.titleKr.toLowerCase().includes(q) ||
          u.titleVn.toLowerCase().includes(q) ||
          u.id.toLowerCase().includes(q) ||
          `${u.unitNumber}과`.includes(q)
        );
      })
      .slice(0, 6);

    const matchedGrammars = GRAMMAR_PATTERNS.filter((g) => {
      if (!q) return false;
      return (
        g.pattern.toLowerCase().includes(q) ||
        g.meaning.toLowerCase().includes(q)
      );
    }).slice(0, 4);

    const matchedTracks = TRACK_CATALOG.filter((t) => {
      if (!q) return false;
      return (
        `track ${t.trackNumber}`.includes(q) ||
        String(t.trackNumber) === q ||
        t.titleKr.toLowerCase().includes(q)
      );
    }).slice(0, 4);

    return { matchedUnits, matchedGrammars, matchedTracks };
  }, [query, units]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/40 p-4 pt-20 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            id="command-palette-input"
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm bài Đọc 3, Nghe 3, ngữ pháp (-거든요, -느라고...) hoặc số Track (1..160)..."
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] space-y-4 overflow-y-auto p-3">
          {results.matchedUnits.length > 0 && (
            <div>
              <div className="px-2.5 py-1 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                Bài học & Đề thi
              </div>
              <div className="space-y-1">
                {results.matchedUnits.map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => {
                      onSelectUnit(u);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-slate-50"
                  >
                    <div className="flex items-center gap-2.5">
                      {u.skill === 'reading' ? (
                        <BookOpen className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <Headphones className="h-4 w-4 text-amber-600" />
                      )}
                      <div>
                        <div className="kr-text text-sm font-semibold text-slate-900">
                          {u.titleKr}
                        </div>
                        <div className="text-xs text-slate-500">{u.titleVn}</div>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-slate-400">
                      {u.isMockExam ? 'MOCK' : `${u.unitNumber}과`}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.matchedGrammars.length > 0 && (
            <div>
              <div className="px-2.5 py-1 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                Ngữ pháp 3
              </div>
              <div className="space-y-1">
                {results.matchedGrammars.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => {
                      onJumpGrammar();
                      onClose();
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-slate-50"
                  >
                    <div className="flex items-center gap-2.5">
                      <Sparkles className="h-4 w-4 text-purple-600" />
                      <div>
                        <div className="kr-text text-sm font-semibold text-slate-900">
                          {g.pattern}
                        </div>
                        <div className="text-xs text-slate-500">{g.meaning}</div>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-slate-400">
                      {g.unitNumber}과
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.matchedTracks.length > 0 && (
            <div>
              <div className="px-2.5 py-1 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                Kho Track MP3
              </div>
              <div className="space-y-1">
                {results.matchedTracks.map((t) => (
                  <button
                    key={t.trackNumber}
                    type="button"
                    onClick={() => {
                      onJumpTrack();
                      onClose();
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-slate-50"
                  >
                    <div className="flex items-center gap-2.5">
                      <FileText className="h-4 w-4 text-indigo-600" />
                      <div>
                        <div className="kr-text text-sm font-semibold text-slate-900">
                          Track {t.trackNumber} · {t.titleKr}
                        </div>
                        <div className="text-xs text-slate-500">{t.titleVn}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.matchedUnits.length === 0 &&
            results.matchedGrammars.length === 0 &&
            results.matchedTracks.length === 0 && (
              <div className="py-8 text-center text-xs text-slate-400">
                Không tìm thấy kết quả phù hợp cho "{query}".
              </div>
            )}
        </div>
      </div>
    </div>
  );
};
