import { getAudioEntry } from './audioIndexedDB';

export type ResolvedAudioSource =
  | {
      tier: 'indexeddb';
      url: string;
      fileName: string;
      revoke: () => void;
    }
  | {
      tier: 'static';
      url: string;
      fileName: string;
      revoke: () => void;
    }
  | {
      tier: 'tts';
      url: null;
      fileName: string;
      revoke: () => void;
    };

async function checkStaticAudioExists(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, { method: 'HEAD' });
    if (!res.ok) return false;
    const ct = res.headers.get('content-type') || '';
    // Vite dev server returns text/html for missing paths (SPA fallback)
    if (ct.includes('text/html')) return false;
    return true;
  } catch {
    return false;
  }
}

/**
 * 3-Tier Audio Resolver:
 * 1. IndexedDB (unit-bound override -> trackNumber-bound Track N.mp3)
 * 2. Static public folder (/audio/Track {n}.mp3, /audio/Track 0{n}.mp3)
 * 3. TTS Fallback (ko-KR Web Speech API reading transcript lines)
 */
export async function resolveAudioSource(opts: {
  unitId?: string;
  trackNumber?: number;
  fallbackFileName?: string;
}): Promise<ResolvedAudioSource> {
  // Tier 1a: Explicit unit-attached file in IndexedDB
  if (opts.unitId) {
    const unitEntry = await getAudioEntry(`unit:${opts.unitId}`);
    if (unitEntry) {
      const url = URL.createObjectURL(unitEntry.blob);
      return {
        tier: 'indexeddb',
        url,
        fileName: unitEntry.fileName,
        revoke: () => URL.revokeObjectURL(url),
      };
    }
  }

  // Tier 1b: Normalized trackNumber in IndexedDB (matches Track 1 / Track 01 / Track 001)
  if (opts.trackNumber !== undefined) {
    const trackEntry = await getAudioEntry(`track:${opts.trackNumber}`);
    if (trackEntry) {
      const url = URL.createObjectURL(trackEntry.blob);
      return {
        tier: 'indexeddb',
        url,
        fileName: trackEntry.fileName,
        revoke: () => URL.revokeObjectURL(url),
      };
    }
  }

  // Tier 2: Static /audio/Track {n}.mp3 (supports unpadded and zero-padded names)
  if (opts.trackNumber !== undefined) {
    const n = opts.trackNumber;
    const candidates = [
      `/audio/Track ${n}.mp3`,
      `/audio/Track ${String(n).padStart(2, '0')}.mp3`,
      `/audio/Track ${String(n).padStart(3, '0')}.mp3`,
    ];
    for (const candidate of candidates) {
      const exists = await checkStaticAudioExists(candidate);
      if (exists) {
        return {
          tier: 'static',
          url: candidate,
          fileName: candidate.split('/').pop() || `Track ${n}.mp3`,
          revoke: () => {},
        };
      }
    }
  }

  // Tier 3: Automatic TTS ko-KR fallback
  return {
    tier: 'tts',
    url: null,
    fileName:
      opts.fallbackFileName ||
      (opts.trackNumber ? `Track ${opts.trackNumber}.mp3` : 'TTS ko-KR'),
    revoke: () => {},
  };
}
