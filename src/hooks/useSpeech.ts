import { useCallback, useEffect, useRef, useState } from 'react';
import type { TranscriptLine } from '../types';

export function useSpeech() {
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [koVoice, setKoVoice] = useState<SpeechSynthesisVoice | null>(null);
  const sequenceRef = useRef<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const loadVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      const found =
        voices.find(
          (v) =>
            v.lang.toLowerCase() === 'ko-kr' &&
            v.name.toLowerCase().includes('google'),
        ) ||
        voices.find((v) => v.lang.toLowerCase() === 'ko-kr') ||
        voices.find((v) => v.lang.toLowerCase().startsWith('ko'));
      if (found) setKoVoice(found);
    };

    loadVoice();
    window.speechSynthesis.onvoiceschanged = loadVoice;

    return () => {
      sequenceRef.current = false;
      window.speechSynthesis.cancel();
    };
  }, []);

  const stop = useCallback(() => {
    sequenceRef.current = false;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  }, []);

  const speakText = useCallback(
    (text: string, rate = 1.0, id = text, onEnd?: () => void) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      sequenceRef.current = false;
      window.speechSynthesis.cancel();

      const utt = new SpeechSynthesisUtterance(text);
      utt.lang = 'ko-KR';
      utt.rate = rate;
      if (koVoice) utt.voice = koVoice;

      utt.onstart = () => setSpeakingId(id);
      utt.onend = () => {
        setSpeakingId(null);
        onEnd?.();
      };
      utt.onerror = () => setSpeakingId(null);

      window.speechSynthesis.speak(utt);
    },
    [koVoice],
  );

  const speakTranscriptSequence = useCallback(
    (
      lines: TranscriptLine[],
      rate = 1.0,
      startIndex = 0,
      onLineStart?: (line: TranscriptLine) => void,
      onComplete?: () => void,
    ) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      if (!lines.length || startIndex >= lines.length) return;

      window.speechSynthesis.cancel();
      sequenceRef.current = true;

      const playIdx = (idx: number) => {
        if (!sequenceRef.current || idx >= lines.length) {
          sequenceRef.current = false;
          setSpeakingId(null);
          onComplete?.();
          return;
        }
        const line = lines[idx];
        const utt = new SpeechSynthesisUtterance(line.kr);
        utt.lang = 'ko-KR';
        utt.rate = rate;
        if (koVoice) utt.voice = koVoice;

        utt.onstart = () => {
          setSpeakingId(line.id);
          onLineStart?.(line);
        };
        utt.onend = () => {
          if (sequenceRef.current) {
            playIdx(idx + 1);
          }
        };
        utt.onerror = () => {
          sequenceRef.current = false;
          setSpeakingId(null);
        };

        window.speechSynthesis.speak(utt);
      };

      playIdx(startIndex);
    },
    [koVoice],
  );

  return {
    speakingId,
    speakText,
    speakTranscriptSequence,
    stop,
  };
}
