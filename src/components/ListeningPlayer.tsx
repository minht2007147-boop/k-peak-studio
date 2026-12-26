import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  FileAudio,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  RotateCw,
  Upload,
  Volume2,
} from 'lucide-react';
import {
  resolveAudioSource,
  type ResolvedAudioSource,
} from '../engines/audioResolver';
import type { TranscriptLine } from '../types';

export interface ListeningPlayerHandle {
  playEvidenceSegment: (startSec: number, endSec: number, transcriptId: string) => void;
}

interface ListeningPlayerProps {
  unitId: string;
  trackNumber?: number;
  audioFileName?: string;
  transcript: TranscriptLine[];
  onAttachAudio: (unitId: string, file: File) => Promise<void>;
  activeTranscriptId: string | null;
  onActiveTranscriptChange: (id: string | null) => void;
  onSpeakText: (text: string, rate?: number, id?: string, onEnd?: () => void) => void;
  onSpeakSequence: (
    lines: TranscriptLine[],
    rate?: number,
    startIndex?: number,
    onLineStart?: (line: TranscriptLine) => void,
    onComplete?: () => void,
  ) => void;
  onStopSpeech: () => void;
  speakingId: string | null;
  onPlayingChange?: (playing: boolean) => void;
  playerHandleRef: React.MutableRefObject<ListeningPlayerHandle | null>;
}

const SPEEDS = [0.75, 0.85, 1.0, 1.15, 1.25];
const WAVE_BARS = [
  32, 56, 78, 44, 90, 62, 38, 86, 70, 50, 84, 58, 42, 76, 66, 36, 72, 54, 88, 48,
  40, 68, 80, 46, 60, 74, 52, 82, 44, 64, 58, 38,
];

function fmtTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const ListeningPlayer: React.FC<ListeningPlayerProps> = ({
  unitId,
  trackNumber,
  audioFileName,
  transcript,
  onAttachAudio,
  onActiveTranscriptChange,
  onSpeakText,
  onSpeakSequence,
  onStopSpeech,
  speakingId,
  onPlayingChange,
  playerHandleRef,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const evidenceEndRef = useRef<number | null>(null);

  const [resolved, setResolved] = useState<ResolvedAudioSource | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1.0);
  const [loopA, setLoopA] = useState<number | null>(null);
  const [loopB, setLoopB] = useState<number | null>(null);

  useEffect(() => {
    onPlayingChange?.(isPlaying || Boolean(speakingId));
  }, [isPlaying, speakingId, onPlayingChange]);

  const loadResolved = useCallback(async () => {
    const src = await resolveAudioSource({
      unitId,
      trackNumber,
      fallbackFileName: audioFileName,
    });
    setResolved((prev) => {
      prev?.revoke();
      return src;
    });
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setLoopA(null);
    setLoopB(null);
  }, [unitId, trackNumber, audioFileName]);

  useEffect(() => {
    loadResolved();
    return () => {
      onStopSpeech();
    };
  }, [loadResolved, onStopSpeech]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  }, [speed]);

  const togglePlay = useCallback(() => {
    if (resolved?.url && audioRef.current) {
      evidenceEndRef.current = null;
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().catch(() => {});
        setIsPlaying(true);
      }
    } else {
      if (speakingId) {
        onStopSpeech();
      } else {
        onSpeakSequence(
          transcript,
          speed,
          0,
          (line) => onActiveTranscriptChange(line.id),
          () => onActiveTranscriptChange(null),
        );
      }
    }
  }, [
    resolved,
    isPlaying,
    speakingId,
    onStopSpeech,
    onSpeakSequence,
    transcript,
    speed,
    onActiveTranscriptChange,
  ]);

  const seekBy = useCallback(
    (delta: number) => {
      const el = audioRef.current;
      if (!el || !resolved?.url) return;
      el.currentTime = Math.max(0, Math.min(duration || 0, el.currentTime + delta));
      setCurrentTime(el.currentTime);
    },
    [resolved, duration],
  );

  // Keyboard shortcuts: Space (Play/Pause), Left/Right (±5s)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        seekBy(-5);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        seekBy(5);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [togglePlay, seekBy]);

  // Expose Evidence Jump
  useEffect(() => {
    playerHandleRef.current = {
      playEvidenceSegment: (startSec, endSec, transcriptId) => {
        onActiveTranscriptChange(transcriptId);
        if (audioRef.current && resolved?.url) {
          onStopSpeech();
          evidenceEndRef.current = endSec;
          audioRef.current.currentTime = startSec;
          audioRef.current.playbackRate = speed;
          audioRef.current.play().catch(() => {});
          setIsPlaying(true);
        } else {
          const targetLine = transcript.find((t) => t.id === transcriptId);
          if (targetLine) {
            onSpeakText(targetLine.kr, speed, targetLine.id);
          }
        }
      },
    };
  }, [
    resolved,
    speed,
    transcript,
    onActiveTranscriptChange,
    onSpeakText,
    onStopSpeech,
    playerHandleRef,
  ]);

  const handleTimeUpdate = () => {
    const el = audioRef.current;
    if (!el) return;
    const t = el.currentTime;
    setCurrentTime(t);

    const matching = transcript.find((l) => t >= l.startSec && t <= l.endSec);
    if (matching) {
      onActiveTranscriptChange(matching.id);
    }

    if (evidenceEndRef.current !== null && t >= evidenceEndRef.current) {
      el.pause();
      setIsPlaying(false);
      evidenceEndRef.current = null;
      return;
    }

    if (loopA !== null && loopB !== null && t >= loopB) {
      el.currentTime = loopA;
    }
  };

  const handleAbLoopClick = () => {
    if (!resolved?.url) return;
    if (loopA === null) {
      setLoopA(currentTime);
    } else if (loopB === null) {
      if (currentTime > loopA + 0.5) {
        setLoopB(currentTime);
        if (audioRef.current) audioRef.current.currentTime = loopA;
      } else {
        setLoopA(null);
      }
    } else {
      setLoopA(null);
      setLoopB(null);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await onAttachAudio(unitId, file);
    await loadResolved();
    e.target.value = '';
  };

  const audioUrl = resolved?.url ?? null;
  const progressRatio = duration > 0 ? currentTime / duration : 0;

  return (
    <div
      className="sticky top-[61px] z-20 border-b px-4 py-3 backdrop-blur-md sm:px-6"
      style={{
        backgroundColor: 'var(--exam-surface)',
        borderColor: 'var(--exam-border)',
      }}
    >
      {audioUrl && (
        <audio
          ref={audioRef}
          src={audioUrl}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onTimeUpdate={handleTimeUpdate}
          onEnded={() => setIsPlaying(false)}
        />
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="audio/mpeg,audio/mp3,audio/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
        {/* Left: Playback controls */}
        <div className="flex items-center gap-2">
          {audioUrl ? (
            <>
              <button
                type="button"
                onClick={togglePlay}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-white shadow-xs transition-transform hover:bg-indigo-500 active:scale-95"
                title="Phát / Dừng (Space)"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4 fill-current" />
                ) : (
                  <Play className="h-4 w-4 fill-current" />
                )}
              </button>
              <button
                type="button"
                onClick={() => seekBy(-5)}
                className="rounded-lg border px-2 py-1.5 text-xs font-semibold opacity-80 hover:opacity-100"
                style={{ borderColor: 'var(--exam-border)' }}
                title="Tua lùi 5s (←)"
              >
                <RotateCcw className="inline h-3.5 w-3.5" /> 5s
              </button>
              <button
                type="button"
                onClick={() => seekBy(5)}
                className="rounded-lg border px-2 py-1.5 text-xs font-semibold opacity-80 hover:opacity-100"
                style={{ borderColor: 'var(--exam-border)' }}
                title="Tua tới 5s (→)"
              >
                5s <RotateCw className="inline h-3.5 w-3.5" />
              </button>
              <span className="hidden rounded-md bg-emerald-500/15 px-2 py-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 xl:inline">
                {resolved?.tier === 'indexeddb' ? 'IndexedDB MP3' : 'Static MP3'} ·{' '}
                {resolved?.fileName}
              </span>
            </>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <button
                id="btn-tts-fallback-play"
                type="button"
                onClick={togglePlay}
                className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-500"
              >
                <Volume2 className="h-3.5 w-3.5" />
                {speakingId ? 'Dừng đọc TTS (Space)' : 'Nghe TTS ko-KR (Space)'}
              </button>
              <button
                id="btn-quick-attach-mp3"
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-opacity hover:opacity-100"
                style={{ borderColor: 'var(--exam-border)' }}
              >
                <Upload className="h-3.5 w-3.5 text-indigo-500" />
                Gắn {audioFileName || `Track ${trackNumber ?? ''}.mp3`}
              </button>
            </div>
          )}
        </div>

        {/* Center: Waveform Seek Bar */}
        {audioUrl && (
          <div className="flex min-w-[180px] flex-1 items-center gap-3">
            <span className="font-mono text-[11px] opacity-70">
              {fmtTime(currentTime)}
            </span>
            <div
              role="slider"
              aria-label="Thanh tiến trình âm thanh"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(currentTime)}
              tabIndex={0}
              onClick={(e) => {
                if (!audioRef.current || !duration) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = Math.max(
                  0,
                  Math.min(1, (e.clientX - rect.left) / rect.width),
                );
                audioRef.current.currentTime = ratio * duration;
                setCurrentTime(ratio * duration);
              }}
              className="flex h-8 flex-1 cursor-pointer items-center gap-1"
            >
              {WAVE_BARS.map((h, i) => {
                const barPos = i / WAVE_BARS.length;
                const played = barPos <= progressRatio;
                const inLoop =
                  loopA !== null &&
                  loopB !== null &&
                  duration > 0 &&
                  barPos >= loopA / duration &&
                  barPos <= loopB / duration;
                return (
                  <span
                    key={i}
                    className={`flex-1 rounded-full transition-colors ${
                      inLoop
                        ? 'bg-amber-500'
                        : played
                          ? 'bg-indigo-600'
                          : 'bg-zinc-400/40'
                    }`}
                    style={{ height: `${Math.max(5, Math.round(h * 0.28))}px` }}
                  />
                );
              })}
            </div>
            <span className="font-mono text-[11px] opacity-70">
              {fmtTime(duration)}
            </span>
          </div>
        )}

        {/* Right: Speeds (0.75x..1.25x), A-B Loop, MP3 swap */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            className="inline-flex items-center rounded-lg border p-0.5 text-[11px]"
            style={{ borderColor: 'var(--exam-border)' }}
          >
            {SPEEDS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSpeed(s)}
                className={`rounded-md px-1.5 py-1 font-semibold transition-colors ${
                  speed === s
                    ? 'bg-indigo-600 text-white'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>

          {audioUrl && (
            <>
              <button
                type="button"
                onClick={handleAbLoopClick}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                  loopA !== null
                    ? 'border-amber-500 bg-amber-500/15 text-amber-600'
                    : 'opacity-80 hover:opacity-100'
                }`}
                style={loopA === null ? { borderColor: 'var(--exam-border)' } : undefined}
              >
                <Repeat className="h-3 w-3" />
                {loopA === null
                  ? 'A–B Loop'
                  : loopB === null
                    ? `A: ${fmtTime(loopA)} → B?`
                    : `${fmtTime(loopA)}–${fmtTime(loopB)}`}
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] opacity-75 hover:opacity-100"
                style={{ borderColor: 'var(--exam-border)' }}
              >
                <FileAudio className="h-3.5 w-3.5 text-emerald-500" />
                Đổi MP3
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
