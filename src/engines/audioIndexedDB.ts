const DB_NAME = 'kpeak_audio_engine_v2';
const STORE_NAME = 'audio_blobs';
const DB_VERSION = 1;

export interface StoredAudioEntry {
  key: string; // e.g., "track:14" or "unit:kh3-listen-01"
  fileName: string;
  mimeType: string;
  blob: Blob;
  size: number;
  trackNumber?: number;
  updatedAt: string;
}

export interface StoredAudioMeta {
  key: string;
  fileName: string;
  size: number;
  trackNumber?: number;
  updatedAt: string;
}

/**
 * Extracts normalized track number from any variant such as:
 * "Track 1.mp3", "Track 01.mp3", "Track 001.mp3", "015_Track 15.mp3", "115.mp3"
 */
export function parseTrackNumberFromFileName(fileName: string): number | null {
  const trackMatch = fileName.match(/track\s*[-_]*\s*0*(\d+)/i);
  if (trackMatch) {
    const n = Number.parseInt(trackMatch[1], 10);
    if (n >= 1 && n <= 999) return n;
  }
  const bareMatch = fileName.match(/^0*(\d+)\.(mp3|m4a|wav|ogg)$/i);
  if (bareMatch) {
    const n = Number.parseInt(bareMatch[1], 10);
    if (n >= 1 && n <= 999) return n;
  }
  return null;
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB không khả dụng.'));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'key' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveAudioEntry(
  key: string,
  file: File,
  trackNumber?: number,
): Promise<StoredAudioMeta> {
  const db = await openDb();
  const entry: StoredAudioEntry = {
    key,
    fileName: file.name,
    mimeType: file.type || 'audio/mpeg',
    blob: file,
    size: file.size,
    trackNumber,
    updatedAt: new Date().toISOString(),
  };

  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(entry);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });

  return {
    key: entry.key,
    fileName: entry.fileName,
    size: entry.size,
    trackNumber: entry.trackNumber,
    updatedAt: entry.updatedAt,
  };
}

export async function saveUnitAudio(unitId: string, file: File) {
  const parsedTrack = parseTrackNumberFromFileName(file.name) ?? undefined;
  return saveAudioEntry(`unit:${unitId}`, file, parsedTrack);
}

export async function saveTrackAudio(trackNumber: number, file: File) {
  return saveAudioEntry(`track:${trackNumber}`, file, trackNumber);
}

/**
 * Bulk-imports a list of MP3 files (e.g. from webkitdirectory folder picker)
 * matching Track 1..160 automatically into IndexedDB with progress reporting.
 */
export async function bulkImportTrackFiles(
  files: FileList | File[],
  onProgress?: (done: number, total: number, matched: number) => void,
): Promise<{ imported: number; skipped: number; trackNumbers: number[] }> {
  const arr = Array.from(files).filter((f) =>
    /\.(mp3|m4a|wav|ogg)$/i.test(f.name),
  );
  let imported = 0;
  let skipped = 0;
  const trackNumbers: number[] = [];

  for (let i = 0; i < arr.length; i++) {
    const file = arr[i];
    const num = parseTrackNumberFromFileName(file.name);
    if (num !== null) {
      await saveTrackAudio(num, file);
      imported += 1;
      trackNumbers.push(num);
    } else {
      skipped += 1;
    }
    onProgress?.(i + 1, arr.length, imported);
  }

  return { imported, skipped, trackNumbers };
}

export async function getAudioEntry(
  key: string,
): Promise<StoredAudioEntry | null> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve((req.result as StoredAudioEntry) || null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

export async function deleteAudioEntry(key: string): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function listAllAudioMeta(): Promise<Record<string, StoredAudioMeta>> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => {
        const list = (req.result as StoredAudioEntry[]) || [];
        const map: Record<string, StoredAudioMeta> = {};
        for (const item of list) {
          map[item.key] = {
            key: item.key,
            fileName: item.fileName,
            size: item.size,
            trackNumber: item.trackNumber,
            updatedAt: item.updatedAt,
          };
        }
        resolve(map);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return {};
  }
}
