import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Headphones,
  Volume2,
} from 'lucide-react';
import type { StoredAudioMeta } from '../engines/audioIndexedDB';
import type { UnitPack, UnitProgress } from '../types';
import { GrammarView } from './GrammarView';
import { TrackLibraryView } from './TrackLibraryView';

export type LibraryFilter =
  | 'all'
  | 'reading'
  | 'listening'
  | 'mock'
  | 'grammar'
  | 'tracks';

interface UnitLibraryProps {
  filter: LibraryFilter;
  onChangeFilter: (f: LibraryFilter) => void;
  units: UnitPack[];
  progressMap: Record<string, UnitProgress>;
  audioMetaMap: Record<string, StoredAudioMeta>;
  bookmarkedTracks: number[];
  onToggleBookmark: (trackNumber: number) => void;
  onImportTrackFolder: (
    files: FileList | File[],
    onProgress?: (done: number, total: number, matched: number) => void,
  ) => Promise<{ imported: number; skipped: number; trackNumbers: number[] }>;
  onOpenUnit: (unit: UnitPack) => void;
  onSpeakText: (text: string, rate?: number, id?: string, onEnd?: () => void) => void;
  onStopSpeech: () => void;
  speakingId: string | null;
  onRecordGrammarHistory: (item: {
    unitId: string;
    unitTitle: string;
    skill: 'grammar';
    correct: number;
    total: number;
    scorePercent: number;
    durationSec: number;
  }) => void;
}

const FILTER_TABS: { id: LibraryFilter; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'reading', label: '읽기 3 (10 Bài Đọc)' },
  { id: 'listening', label: '듣기 3 (10 Bài Nghe)' },
  { id: 'mock', label: 'Đề thi Tổng hợp' },
  { id: 'grammar', label: 'Ngữ pháp 3' },
  { id: 'tracks', label: 'Full Audio Track' },
];

export const UnitLibrary: React.FC<UnitLibraryProps> = ({
  filter,
  onChangeFilter,
  units,
  progressMap,
  audioMetaMap,
  bookmarkedTracks,
  onToggleBookmark,
  onImportTrackFolder,
  onOpenUnit,
  onSpeakText,
  onStopSpeech,
  speakingId,
  onRecordGrammarHistory,
}) => {
  const filteredUnits = useMemo(() => {
    return units.filter((u) => {
      if (filter === 'reading') return u.skill === 'reading' && !u.isMockExam;
      if (filter === 'listening') return u.skill === 'listening' && !u.isMockExam;
      if (filter === 'mock') return Boolean(u.isMockExam);
      return true;
    });
  }, [units, filter]);

  return (
    <section
      id="unit-library"
      className="mx-auto max-w-6xl px-5 pt-8 pb-32 sm:px-8"
    >
      <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-zinc-400 uppercase">
            Kho đề & Luyện tập Kyunghee 3
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Trọn bộ Đọc 3 · Nghe 3 (160 Tracks) · Ngữ pháp 3
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              id={`library-filter-${tab.id}`}
              type="button"
              onClick={() => onChangeFilter(tab.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                filter === tab.id
                  ? 'bg-white text-zinc-950'
                  : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {filter === 'grammar' ? (
        <GrammarView
          onSpeakText={onSpeakText}
          speakingId={speakingId}
          onRecordHistory={onRecordGrammarHistory}
        />
      ) : filter === 'tracks' ? (
        <TrackLibraryView
          audioMetaMap={audioMetaMap}
          bookmarkedTracks={bookmarkedTracks}
          onToggleBookmark={onToggleBookmark}
          onImportTrackFolder={onImportTrackFolder}
          onSpeakText={onSpeakText}
          onStopSpeech={onStopSpeech}
        />
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredUnits.map((unit) => {
            const prog = progressMap[unit.id];
            const isCompleted = prog?.status === 'completed';
            const isInProgress = prog?.status === 'in_progress';
            const hasMp3 = Boolean(
              audioMetaMap[`unit:${unit.id}`] ||
                (unit.trackNumber && audioMetaMap[`track:${unit.trackNumber}`]),
            );

            return (
              <motion.button
                key={unit.id}
                id={`unit-card-${unit.id}`}
                type="button"
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                onClick={() => onOpenUnit(unit)}
                className={`group relative flex flex-col justify-between rounded-3xl border p-6 text-left transition-colors ${
                  unit.isMockExam
                    ? 'border-rose-500/35 bg-gradient-to-b from-rose-500/12 to-white/[0.02] hover:border-rose-400/60'
                    : 'border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.02] hover:border-white/25 hover:from-white/[0.08]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {unit.isMockExam ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-3 py-1 text-xs font-bold text-white">
                          <Award className="h-3.5 w-3.5" />
                          Đề thi Tổng hợp
                        </span>
                      ) : (
                        <span className="kr-text rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-bold text-white">
                          {unit.unitNumber}과
                        </span>
                      )}
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                          unit.skill === 'reading'
                            ? 'bg-sky-500/15 text-sky-300'
                            : 'bg-rose-500/15 text-rose-300'
                        }`}
                      >
                        {unit.skill === 'reading' ? (
                          <BookOpen className="h-3.5 w-3.5" />
                        ) : (
                          <Headphones className="h-3.5 w-3.5" />
                        )}
                        {unit.skill === 'reading' ? '읽기 3 · Đọc' : '듣기 3 · Nghe'}
                      </span>
                    </div>

                    <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </div>

                  <h3 className="kr-text mt-5 text-xl font-bold tracking-tight text-white">
                    {unit.titleKr}
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-400">{unit.titleVn}</p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4 text-xs">
                  <div className="flex items-center gap-3 text-zinc-400">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {unit.estimatedMinutes} phút · {unit.questions.length} câu
                    </span>
                    {unit.skill === 'listening' && (
                      <span
                        className={`inline-flex items-center gap-1 ${
                          hasMp3 ? 'text-emerald-400' : 'text-zinc-500'
                        }`}
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        {hasMp3
                          ? `MP3 gốc (Track ${unit.trackNumber ?? ''})`
                          : `Track ${unit.trackNumber ?? ''} · TTS`}
                      </span>
                    )}
                  </div>

                  <div>
                    {isCompleted ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 font-semibold text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Cao nhất: {prog.bestScore ?? 0}%
                      </span>
                    ) : isInProgress ? (
                      <span className="rounded-full bg-amber-500/15 px-3 py-1 font-semibold text-amber-300">
                        Đang làm dở
                      </span>
                    ) : (
                      <span className="text-zinc-500">Chưa làm</span>
                    )}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      )}
    </section>
  );
};
