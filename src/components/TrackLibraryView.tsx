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

interface TrackLibraryViewProps {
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
  audioMetaMap,
  bookmarkedTracks,
  onToggleBookmark,
  onImportTrackFolder,
  onSpeakText,
  onStopSpeech,
}) => {
  const folderInputRef = useRef<HTMLInputElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [unitFilter, setUnitFilter] = useState<number | 'starred'>(0); // 0 = all
  const [search, setSearch] = useState('');
  const [autoNext, setAutoNext] = useState(true);
  const [speed, setSpeed] = useState(1.0);

  // Active playback state
  const [activeTrackNum, setActiveTrackNum] = useState<number | null>(null);
  const [resolved, setResolved] = useState<ResolvedAudioSource | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Bulk import progress
  const [importProgress, setImportProgress] = useState<{
    done: number;
    total: number;
    matched: number;
  } | null>(null);
  const [importBanner, setImportBanner] = useState<string | null>(null);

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
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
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
      `Đã nạp thành công ${res.imported} file Track *.mp3 vào IndexedDB (bỏ qua ${res.skipped} file không phải Track).`,
    );
    e.target.value = '';
  };

  const activeItem =
    activeTrackNum !== null
      ? TRACK_CATALOG.find((t) => t.trackNumber === activeTrackNum)
      : null;

  return (
    <div className="mt-8 space-y-5">
      {/* Hidden folder picker (webkitdirectory) */}
      <input
        ref={folderInputRef}
        type="file"
        multiple
        webkitdirectory=""
        onChange={handleFolderPick}
        className="hidden"
      />

      {/* Top Master Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <Headphones className="h-4 w-4 text-sky-400" />
            <h3 className="text-base font-bold text-white">
              Kho Full Audio Kyunghee Listening 3 (Track 1 – Track 160)
            </h3>
          </div>
          <p className="mt-1 text-xs text-zinc-400">
            Đã lưu offline trong IndexedDB:{' '}
            <strong className="text-sky-300">{loadedTrackCount} / 160</strong>{' '}
            tracks · Hỗ trợ phát tự động từ IndexedDB → <code>/audio/Track N.mp3</code> → TTS dự phòng.
          </p>
        </div>

        <button
          id="btn-pick-track-folder"
          type="button"
          onClick={() => folderInputRef.current?.click()}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-zinc-950 transition-colors hover:bg-zinc-200"
        >
          <FolderOpen className="h-4 w-4" />
          Chọn thư mục chứa file Track *.mp3
        </button>
      </div>

      {/* Bulk import progress */}
      {importProgress && (
        <div className="rounded-2xl border border-sky-500/30 bg-sky-500/10 p-4 text-xs text-sky-200">
          <div className="flex justify-between font-semibold">
            <span>Đang nạp hàng loạt vào IndexedDB...</span>
            <span>
              {importProgress.done}/{importProgress.total} (Khớp {importProgress.matched} Track)
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-sky-400 transition-all"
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
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs font-semibold text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {importBanner}
        </div>
      )}

      {/* Active Track Player Bar */}
      {activeItem && (
        <div className="sticky top-20 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-500/35 bg-[#12151C]/95 p-4 shadow-2xl backdrop-blur-xl">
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
              className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-600 text-white hover:bg-rose-500"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 fill-current" />
              ) : (
                <Play className="h-4 w-4 fill-current" />
              )}
            </button>
            <div>
              <div className="kr-text text-sm font-bold text-white">
                Track {activeItem.trackNumber} · {activeItem.titleKr}
              </div>
              <div className="text-[11px] text-zinc-400">
                {resolved?.tier === 'indexeddb'
                  ? `Đang phát MP3 IndexedDB (${resolved.fileName})`
                  : resolved?.tier === 'static'
                    ? `Đang phát /audio/${resolved.fileName}`
                    : 'Chưa có file MP3 — đang dùng giọng TTS ko-KR dự phòng'}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-white/10 bg-white/5 p-0.5 text-[11px]">
              {SPEEDS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSpeed(s)}
                  className={`rounded-md px-2 py-1 font-semibold ${
                    speed === s ? 'bg-rose-600 text-white' : 'text-zinc-400'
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
                  ? 'border-sky-500/50 bg-sky-500/15 text-sky-300'
                  : 'border-white/10 text-zinc-400'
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
              className="rounded-lg border border-white/10 p-1.5 text-zinc-300 hover:bg-white/10"
              title="Track tiếp theo"
            >
              <SkipForward className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm số Track (VD: 15, 115)..."
            className="w-full rounded-xl border border-white/10 bg-white/[0.03] py-2 pr-4 pl-10 text-xs text-white placeholder:text-zinc-500 focus:border-rose-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setUnitFilter(0)}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
              unitFilter === 0
                ? 'bg-white text-zinc-950'
                : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white'
            }`}
          >
            160 Tracks
          </button>
          <button
            type="button"
            onClick={() => setUnitFilter('starred')}
            className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold ${
              unitFilter === 'starred'
                ? 'bg-amber-500 text-zinc-950'
                : 'border border-white/10 bg-white/[0.03] text-amber-300 hover:bg-amber-500/10'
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
              className={`kr-text rounded-xl px-2.5 py-1.5 text-xs font-semibold ${
                unitFilter === u
                  ? 'bg-rose-600 text-white'
                  : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white'
              }`}
            >
              {u}과
            </button>
          ))}
        </div>
      </div>

      {/* Track List Grid */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredTracks.map((track) => {
          const isStored = Boolean(audioMetaMap[`track:${track.trackNumber}`]);
          const isStarred = bookmarkedTracks.includes(track.trackNumber);
          const isCurrent = activeTrackNum === track.trackNumber;

          return (
            <div
              key={track.trackNumber}
              className={`flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-3 transition-colors ${
                isCurrent
                  ? 'border-rose-500/60 bg-rose-500/10'
                  : 'border-white/8 bg-white/[0.025] hover:border-white/20'
              }`}
            >
              <button
                type="button"
                onClick={() => playTrack(track.trackNumber)}
                className="flex min-w-0 flex-1 items-center gap-3 text-left"
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                    isCurrent
                      ? 'bg-rose-600 text-white'
                      : isStored
                        ? 'bg-sky-500/20 text-sky-300'
                        : 'bg-white/6 text-zinc-400'
                  }`}
                >
                  {isCurrent && isPlaying ? (
                    <Volume2 className="h-3.5 w-3.5" />
                  ) : (
                    track.trackNumber
                  )}
                </span>
                <div className="min-w-0">
                  <div className="kr-text truncate text-xs font-bold text-white">
                    Track {track.trackNumber} · {track.section}
                  </div>
                  <div className="truncate text-[11px] text-zinc-400">
                    {track.titleVn}
                  </div>
                </div>
              </button>

              <div className="flex shrink-0 items-center gap-1">
                {isStored && (
                  <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[9px] font-bold text-emerald-400">
                    MP3
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onToggleBookmark(track.trackNumber)}
                  className={`rounded-lg p-1.5 transition-colors ${
                    isStarred
                      ? 'text-amber-400'
                      : 'text-zinc-600 hover:text-zinc-300'
                  }`}
                  title="Đánh dấu Track khó để ôn lại"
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
