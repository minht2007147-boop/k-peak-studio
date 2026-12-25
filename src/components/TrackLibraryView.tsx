import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  FolderOpen,
  Headphones,
  Pause,
  Play,
  Repeat,
  Search,
  SkipForward,
  Star,
  Volume2,
} from 'lucide-react';
import { TRACK_CATALOG } from '../data/trackCatalog';
import type { StoredAudioMeta } from '../engines/audioIndexedDB';
import {
  resolveAudioSource,
  type ResolvedAudioSource,
} from '../engines/audioResolver';
import type { ExamTheme } from '../types';

interface TrackLibraryViewProps {
  theme: ExamTheme;
  audioMetaMap: Record<string, StoredAudioMeta>;
  bookmarkedTracks: number[];
  onToggleBookmark: (trackNumber: number) => void;
  onImportTrackFolder: (
    files: FileList | File[],
    onProgress?: (done: number, total: number, matched: number) => void,
  ) => Promise<{ imported: number; skipped: number; trackNumbers: number[] }>;
  onSpeakText: (text: string, rate?: number, id?: string, onEnd?: () => void) => void;
  onStopSpeech: () => void;
}

const SPEEDS = [0.75, 0.85, 1.0, 1.15, 1.25];

export const TrackLibraryView: React.FC<TrackLibraryViewProps> = ({
  theme,
  audioMetaMap,
  bookmarkedTracks,
  onToggleBookmark,
  onImportTrackFolder,
  onSpeakText,
  onStopSpeech,
}) => {
  const folderInputRef = useRef<HTMLInputElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [unitFilter, setUnitFilter] = useState<number | 'starred'>(0);
  const [search, setSearch] = useState('');
  const [autoNext, setAutoNext] = useState(true);
  const [speed, setSpeed] = useState(1.0);

  const [activeTrackNum, setActiveTrackNum] = useState<number | null>(null);
  const [resolved, setResolved] = useState<ResolvedAudioSource | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const [importProgress, setImportProgress] = useState<{
    done: number;
    total: number;
    matched: number;
  } | null>(null);
  const [importBanner, setImportBanner] = useState<string | null>(null);

  const isSlate = theme === 'slate';
  const cardSurface = isSlate
    ? 'border-[#2E3340] bg-[#1E2128]'
    : 'border-[#E5E7EB] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)]';

  const loadedTrackCount = useMemo(
    () =>
      Object.keys(audioMetaMap).filter((k) => k.startsWith('track:')).length,
    [audioMetaMap],
  );

  const filteredTracks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TRACK_CATALOG.filter((t) => {
      if (unitFilter === 'starred') {
        if (!bookmarkedTracks.includes(t.trackNumber)) return false;
      } else if (unitFilter !== 0 && t.unitNumber !== unitFilter) {
        return false;
      }
      if (!q) return true;
      return (
        String(t.trackNumber).includes(q) ||
        `track ${t.trackNumber}`.includes(q) ||
        t.titleKr.toLowerCase().includes(q) ||
        t.titleVn.toLowerCase().includes(q)
      );
    });
  }, [unitFilter, search, bookmarkedTracks]);

  const playTrack = useCallback(
    async (trackNumber: number) => {
      onStopSpeech();
      setActiveTrackNum(trackNumber);
      const src = await resolveAudioSource({
        trackNumber,
        fallbackFileName: `Track ${trackNumber}.mp3`,
      });
      setResolved((prev) => {
        prev?.revoke();
        return src;
      });

      if (src.url) {
        setIsPlaying(true);
        window.setTimeout(() => {
          if (audioRef.current) {
            audioRef.current.playbackRate = speed;
            audioRef.current.play().catch(() => {});
          }
        }, 40);
      } else {
        setIsPlaying(false);
        const item = TRACK_CATALOG.find((t) => t.trackNumber === trackNumber);
        if (item) {
          onSpeakText(
            `트랙 ${trackNumber}. ${item.titleKr}`,
            speed,
            `track-${trackNumber}`,
          );
        }
      }
    },
    [onStopSpeech, speed, onSpeakText],
  );

  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = speed;
  }, [speed]);

  useEffect(() => {
    return () => {
      resolved?.revoke();
    };
  }, [resolved]);

  const handleEnded = () => {
    setIsPlaying(false);
    if (autoNext && activeTrackNum !== null) {
      const idx = filteredTracks.findIndex(
        (t) => t.trackNumber === activeTrackNum,
      );
      if (idx >= 0 && idx + 1 < filteredTracks.length) {
        playTrack(filteredTracks[idx + 1].trackNumber);
      }
    }
  };

  const handleFolderPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setImportBanner(null);
    setImportProgress({ done: 0, total: files.length, matched: 0 });
    const res = await onImportTrackFolder(files, (done, total, matched) => {
      setImportProgress({ done, total, matched });
    });
    setImportProgress(null);
    setImportBanner(
      `Đã nạp thành công ${res.imported} file Track *.mp3 vào IndexedDB (bỏ qua ${res.skipped} file).`,
    );
    e.target.value = '';
  };

  const activeItem =
    activeTrackNum !== null
      ? TRACK_CATALOG.find((t) => t.trackNumber === activeTrackNum)
      : null;

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <input
        ref={folderInputRef}
        type="file"
        multiple
        webkitdirectory=""
        onChange={handleFolderPick}
        className="hidden"
      />

      {/* Header */}
      <div className={`flex flex-col justify-between gap-4 rounded-2xl border p-6 sm:flex-row sm:items-center ${cardSurface}`}>
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-semibold text-[#B45309]">
              <Headphones className="h-3.5 w-3.5" />
              FULL AUDIO · 160 TRACKS
            </span>
            <span className="font-mono text-xs text-[#64748B]">
              IndexedDB: {loadedTrackCount}/160
            </span>
          </div>
          <h1
            className={`mt-2 text-xl font-extrabold tracking-tight sm:text-2xl ${
              isSlate ? 'text-white' : 'text-[#0F172A]'
            }`}
          >
            Kho Audio Kyunghee Listening 3
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Chọn cả thư mục chứa <code>Track 1.mp3</code> – <code>Track 160.mp3</code> để lưu offline vĩnh viễn trên trình duyệt.
          </p>
        </div>

        <button
          id="btn-pick-track-folder"
          type="button"
          onClick={() => folderInputRef.current?.click()}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#4F46E5] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#4338CA]"
        >
          <FolderOpen className="h-4 w-4" />
          Chọn thư mục Track *.mp3
        </button>
      </div>

      {importProgress && (
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-4 text-xs text-indigo-900">
          <div className="flex justify-between font-semibold">
            <span>Đang nạp hàng loạt vào IndexedDB...</span>
            <span>
              {importProgress.done}/{importProgress.total} (Khớp {importProgress.matched} Track)
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-indigo-200">
            <div
              className="h-full bg-[#4F46E5] transition-all"
              style={{
                width: `${Math.round(
                  (importProgress.done / Math.max(importProgress.total, 1)) * 100,
                )}%`,
              }}
            />
          </div>
        </div>
      )}

      {importBanner && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {importBanner}
        </div>
      )}

      {/* Active Player Bar */}
      {activeItem && (
        <div
          className={`sticky top-[68px] z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200 p-4 shadow-lg backdrop-blur-md ${
            isSlate ? 'bg-[#1E2128]/95' : 'bg-white/95'
          }`}
        >
          {resolved?.url && (
            <audio
              ref={audioRef}
              src={resolved.url}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={handleEnded}
            />
          )}

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (resolved?.url && audioRef.current) {
                  if (isPlaying) audioRef.current.pause();
                  else audioRef.current.play().catch(() => {});
                } else {
                  playTrack(activeItem.trackNumber);
                }
              }}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4F46E5] text-white hover:bg-[#4338CA]"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 fill-current" />
              ) : (
                <Play className="h-4 w-4 fill-current" />
              )}
            </button>
            <div>
              <div
                className={`kr-text text-sm font-bold ${
                  isSlate ? 'text-white' : 'text-[#0F172A]'
                }`}
              >
                Track {activeItem.trackNumber} · {activeItem.titleKr}
              </div>
              <div className="text-[11px] text-[#64748B]">
                {resolved?.tier === 'indexeddb'
                  ? `Đang phát MP3 IndexedDB (${resolved.fileName})`
                  : resolved?.tier === 'static'
                    ? `Đang phát /audio/${resolved.fileName}`
                    : 'Chưa có file MP3 — đang dùng giọng TTS ko-KR dự phòng'}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-[11px]">
              {SPEEDS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSpeed(s)}
                  className={`rounded-md px-2 py-1 font-semibold ${
                    speed === s ? 'bg-[#4F46E5] text-white' : 'text-slate-600'
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setAutoNext((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold ${
                autoNext
                  ? 'border-indigo-300 bg-indigo-50 text-[#4F46E5]'
                  : 'border-slate-200 text-slate-500'
              }`}
            >
              <Repeat className="h-3 w-3" />
              Phát liên tục
            </button>

            <button
              type="button"
              onClick={() => {
                const idx = filteredTracks.findIndex(
                  (t) => t.trackNumber === activeItem.trackNumber,
                );
                if (idx >= 0 && idx + 1 < filteredTracks.length) {
                  playTrack(filteredTracks[idx + 1].trackNumber);
                }
              }}
              className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
              title="Track tiếp theo"
            >
              <SkipForward className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className={`flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between ${cardSurface}`}>
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm số Track (VD: 15, 115)..."
            className={`w-full rounded-xl border py-2 pr-4 pl-10 text-xs focus:border-[#4F46E5] focus:outline-none ${
              isSlate
                ? 'border-[#2E3340] bg-[#16181D] text-white'
                : 'border-slate-200 bg-[#F8F9FC] text-slate-900'
            }`}
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setUnitFilter(0)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
              unitFilter === 0
                ? 'bg-[#4F46E5] text-white'
                : isSlate
                  ? 'bg-[#262A33] text-slate-300'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            160 Tracks
          </button>
          <button
            type="button"
            onClick={() => setUnitFilter('starred')}
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold ${
              unitFilter === 'starred'
                ? 'bg-amber-500 text-white'
                : 'bg-[#FEF3C7] text-[#B45309]'
            }`}
          >
            <Star className="h-3 w-3 fill-current" />
            Đánh dấu ({bookmarkedTracks.length})
          </button>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => setUnitFilter(u)}
              className={`kr-text rounded-full px-2.5 py-1.5 text-xs font-semibold ${
                unitFilter === u
                  ? 'bg-[#4F46E5] text-white'
                  : isSlate
                    ? 'bg-[#262A33] text-slate-300'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {u}과
            </button>
          ))}
        </div>
      </div>

      {/* Track Grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filteredTracks.map((track) => {
          const isStored = Boolean(audioMetaMap[`track:${track.trackNumber}`]);
          const isStarred = bookmarkedTracks.includes(track.trackNumber);
          const isCurrent = activeTrackNum === track.trackNumber;

          return (
            <div
              key={track.trackNumber}
              className={`flex items-center justify-between gap-2 rounded-2xl border px-4 py-3 transition-all ${
                isCurrent
                  ? 'border-[#4F46E5] bg-indigo-50/70 dark:bg-indigo-500/15'
                  : cardSurface
              }`}
            >
              <button
                type="button"
                onClick={() => playTrack(track.trackNumber)}
                className="flex min-w-0 flex-1 items-center gap-3 text-left"
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold ${
                    isCurrent
                      ? 'bg-[#4F46E5] text-white'
                      : isStored
                        ? 'bg-[#DCFCE7] text-[#15803D]'
                        : isSlate
                          ? 'bg-[#262A33] text-slate-300'
                          : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {isCurrent && isPlaying ? (
                    <Volume2 className="h-4 w-4" />
                  ) : (
                    track.trackNumber
                  )}
                </span>
                <div className="min-w-0">
                  <div
                    className={`kr-text truncate text-xs font-bold ${
                      isSlate ? 'text-white' : 'text-[#0F172A]'
                    }`}
                  >
                    Track {track.trackNumber} · {track.section}
                  </div>
                  <div className="truncate text-[11px] text-[#64748B]">
                    {track.titleVn}
                  </div>
                </div>
              </button>

              <div className="flex shrink-0 items-center gap-1">
                {isStored && (
                  <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-bold text-[#15803D]">
                    MP3
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onToggleBookmark(track.trackNumber)}
                  className={`rounded-lg p-1.5 transition-colors ${
                    isStarred
                      ? 'text-amber-500'
                      : 'text-slate-300 hover:text-slate-500'
                  }`}
                  title="Đánh dấu Track khó"
                >
                  <Star
                    className={`h-3.5 w-3.5 ${isStarred ? 'fill-current' : ''}`}
                  />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
