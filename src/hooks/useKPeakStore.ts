import { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  setDoc,
  type Unsubscribe,
} from 'firebase/firestore';
import { BONUS_READING_PLUS_UNITS } from '../data/bonusReadingPlus';
import { EXTRA_LISTENING_TESTS } from '../data/extraListeningTests';
import { EXTRA_READING_TESTS } from '../data/extraReadingTests';
import { LISTENING_UNITS } from '../data/listeningUnits';
import { READING_UNITS } from '../data/readingUnits';
import { TOPIK_READING_SETS } from '../data/topikReadingSets';
import {
  bulkImportTrackFiles,
  deleteAudioEntry,
  listAllAudioMeta,
  saveTrackAudio,
  saveUnitAudio,
  type StoredAudioMeta,
} from '../engines/audioIndexedDB';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutUser,
} from '../firebase';
import type {
  AttemptHistoryItem,
  ExamTheme,
  HighlightSpan,
  MistakeQuestionRecord,
  SrsCard,
  SrsStatus,
  UnitPack,
  UnitProgress,
  VipStatus,
  VipTier,
} from '../types';
import { useLocalStorage } from './useLocalStorage';

const INITIAL_UNITS: UnitPack[] = [
  ...READING_UNITS,
  ...BONUS_READING_PLUS_UNITS,
  ...TOPIK_READING_SETS,
  ...EXTRA_READING_TESTS,
  ...LISTENING_UNITS,
  ...EXTRA_LISTENING_TESTS,
];

const STORAGE_KEYS = {
  CUSTOM_UNITS: 'kpeak_custom_units_v2',
  PROGRESS: 'kpeak_progress_v2',
  HIGHLIGHTS: 'kpeak_highlights_v2',
  SRS: 'kpeak_srs_v2',
  HISTORY: 'kpeak_history_v2',
  THEME: 'kpeak_exam_theme_v2',
  BOOKMARKED_TRACKS: 'kpeak_bookmarked_tracks_v2',
  VIP_STATUS: 'kpeak_vip_status_v1',
  EXAM_GOAL: 'kpeak_exam_goal_v1',
  STUDIED_DAYS: 'kpeak_studied_days_v1',
  VOCAB_MASTERED: 'kpeak_vocab_mastered_v1',
  MISTAKE_BANK: 'kpeak_mistake_bank_v1',
};

function highlightDocId(unitId: string, sentenceId: string): string {
  return `${unitId}__${sentenceId}`.replace(/[^a-zA-Z0-9_-]/g, '_');
}

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function useKPeakStore() {
  const [customUnits, setCustomUnits] = useLocalStorage<UnitPack[]>(
    STORAGE_KEYS.CUSTOM_UNITS,
    [],
  );
  const [progressMap, setProgressMap] = useLocalStorage<
    Record<string, UnitProgress>
  >(STORAGE_KEYS.PROGRESS, {});
  const [highlightsMap, setHighlightsMap] = useLocalStorage<
    Record<string, HighlightSpan[]>
  >(STORAGE_KEYS.HIGHLIGHTS, {});
  const [srsCards, setSrsCards] = useLocalStorage<SrsCard[]>(
    STORAGE_KEYS.SRS,
    [],
  );
  const [history, setHistory] = useLocalStorage<AttemptHistoryItem[]>(
    STORAGE_KEYS.HISTORY,
    [],
  );
  const [examTheme, setExamThemeState] = useLocalStorage<ExamTheme>(
    STORAGE_KEYS.THEME,
    'paper',
  );
  const [bookmarkedTracks, setBookmarkedTracks] = useLocalStorage<number[]>(
    STORAGE_KEYS.BOOKMARKED_TRACKS,
    [],
  );
  const [vipStatus, setVipStatus] = useLocalStorage<VipStatus>(
    STORAGE_KEYS.VIP_STATUS,
    { tier: 'free' },
  );
  const [examGoal, setExamGoal] = useLocalStorage<{ date: string; label: string }>(
    STORAGE_KEYS.EXAM_GOAL,
    {
      date: '2027-01-05',
      label: 'Thi Học phần Kyunghee 3 (Nghe · Đọc · Ngữ pháp)',
    },
  );
  const [studiedDays, setStudiedDays] = useLocalStorage<string[]>(
    STORAGE_KEYS.STUDIED_DAYS,
    [getTodayIso()],
  );
  const [vocabMasteredMap, setVocabMasteredMap] = useLocalStorage<
    Record<string, number>
  >(STORAGE_KEYS.VOCAB_MASTERED, {});
  const [mistakeBank, setMistakeBank] = useLocalStorage<
    Record<string, MistakeQuestionRecord>
  >(STORAGE_KEYS.MISTAKE_BANK, {});

  // Firebase Auth & Cloud Sync state
  const [user, setUser] = useState<User | null>(null);
  const [syncState, setSyncState] = useState<'guest' | 'syncing' | 'synced'>(
    'guest',
  );
  const [authMessage, setAuthMessage] = useState<string | null>(null);
  const [standaloneSignInUrl, setStandaloneSignInUrl] = useState<string | null>(
    null,
  );

  const units: UnitPack[] = useMemo(() => {
    const map = new Map<string, UnitPack>();
    INITIAL_UNITS.forEach((u) => map.set(u.id, u));
    customUnits.forEach((u) => map.set(u.id, u));
    return Array.from(map.values());
  }, [customUnits]);

  const [audioMetaMap, setAudioMetaMap] = useState<
    Record<string, StoredAudioMeta>
  >({});

  const refreshAudioMeta = useCallback(async () => {
    const meta = await listAllAudioMeta();
    setAudioMetaMap(meta);
  }, []);

  useEffect(() => {
    refreshAudioMeta();
  }, [refreshAudioMeta]);

  // Gate all Firestore real-time listeners strictly inside onAuthStateChanged
  useEffect(() => {
    let unsubs: Unsubscribe[] = [];

    const stopListeners = () => {
      unsubs.forEach((u) => u());
      unsubs = [];
    };

    const unsubAuth = onAuthStateChanged(auth, (currentUser) => {
      stopListeners();
      setUser(currentUser);

      if (!currentUser) {
        setSyncState('guest');
        return;
      }

      setSyncState('syncing');
      const uid = currentUser.uid;
      const profileRef = doc(db, 'users', uid);

      setDoc(
        profileRef,
        {
          uid,
          displayName: (currentUser.displayName || 'K-Peak Learner').slice(0, 120),
          photoURL: (currentUser.photoURL || '').slice(0, 2048),
          examTheme,
          bookmarkedTracks: bookmarkedTracks.slice(0, 160),
          updatedAt: new Date().toISOString(),
        },
        { merge: true },
      ).catch((err) =>
        handleFirestoreError(err, OperationType.WRITE, `users/${uid}`),
      );

      unsubs.push(
        onSnapshot(
          profileRef,
          (snap) => {
            if (snap.exists()) {
              const data = snap.data();
              if (
                data.examTheme === 'paper' ||
                data.examTheme === 'sepia' ||
                data.examTheme === 'slate'
              ) {
                setExamThemeState(data.examTheme);
              }
              if (Array.isArray(data.bookmarkedTracks)) {
                setBookmarkedTracks(data.bookmarkedTracks as number[]);
              }
            }
            setSyncState('synced');
          },
          (err) => handleFirestoreError(err, OperationType.GET, `users/${uid}`),
        ),
      );

      unsubs.push(
        onSnapshot(
          collection(db, 'users', uid, 'unitProgress'),
          (snap) => {
            if (snap.empty) return;
            setProgressMap((prev) => {
              const next = { ...prev };
              snap.forEach((d) => {
                const data = d.data();
                next[d.id] = {
                  unitId: String(data.unitId || d.id),
                  status: data.status || 'in_progress',
                  answers: (data.answers as Record<string, string>) || {},
                  lockedCorrectIds: Array.isArray(data.lockedCorrectIds)
                    ? (data.lockedCorrectIds as string[])
                    : [],
                  submitted: Boolean(data.submitted),
                  bestScore:
                    typeof data.bestScore === 'number'
                      ? data.bestScore
                      : undefined,
                  lastScore:
                    typeof data.lastScore === 'number'
                      ? data.lastScore
                      : undefined,
                  scratchpadNote:
                    typeof data.scratchpadNote === 'string'
                      ? data.scratchpadNote
                      : undefined,
                  lastUpdatedAt: String(
                    data.lastUpdatedAt || new Date().toISOString(),
                  ),
                };
              });
              return next;
            });
          },
          (err) =>
            handleFirestoreError(
              err,
              OperationType.LIST,
              `users/${uid}/unitProgress`,
            ),
        ),
      );

      unsubs.push(
        onSnapshot(
          collection(db, 'users', uid, 'highlights'),
          (snap) => {
            if (snap.empty) return;
            setHighlightsMap((prev) => {
              const next = { ...prev };
              snap.forEach((d) => {
                const data = d.data();
                if (data.unitId && data.sentenceId && Array.isArray(data.spans)) {
                  next[`${data.unitId}::${data.sentenceId}`] =
                    data.spans as HighlightSpan[];
                }
              });
              return next;
            });
          },
          (err) =>
            handleFirestoreError(
              err,
              OperationType.LIST,
              `users/${uid}/highlights`,
            ),
        ),
      );

      unsubs.push(
        onSnapshot(
          collection(db, 'users', uid, 'srsCards'),
          (snap) => {
            const remoteCards: SrsCard[] = [];
            snap.forEach((d) => {
              const data = d.data();
              remoteCards.push({
                id: String(data.id || d.id),
                phrase: String(data.phrase || ''),
                contextSentence: String(data.contextSentence || ''),
                note: typeof data.note === 'string' ? data.note : undefined,
                unitId: String(data.unitId || ''),
                unitTitle: String(data.unitTitle || ''),
                status:
                  data.status === 'mastered' || data.status === 'hard'
                    ? data.status
                    : 'forgot',
                createdAt: String(data.createdAt || new Date().toISOString()),
                lastReviewedAt:
                  typeof data.lastReviewedAt === 'string'
                    ? data.lastReviewedAt
                    : undefined,
              });
            });
            remoteCards.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
            if (remoteCards.length > 0) setSrsCards(remoteCards);
          },
          (err) =>
            handleFirestoreError(
              err,
              OperationType.LIST,
              `users/${uid}/srsCards`,
            ),
        ),
      );

      unsubs.push(
        onSnapshot(
          collection(db, 'users', uid, 'history'),
          (snap) => {
            const remoteHistory: AttemptHistoryItem[] = [];
            snap.forEach((d) => {
              const data = d.data();
              remoteHistory.push({
                id: String(data.id || d.id),
                unitId: String(data.unitId || ''),
                unitTitle: String(data.unitTitle || ''),
                skill:
                  data.skill === 'listening' || data.skill === 'grammar'
                    ? data.skill
                    : 'reading',
                correct: Number(data.correct || 0),
                total: Number(data.total || 1),
                scorePercent: Number(data.scorePercent || 0),
                durationSec: Number(data.durationSec || 0),
                timestamp: String(data.timestamp || new Date().toISOString()),
              });
            });
            remoteHistory.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
            if (remoteHistory.length > 0) setHistory(remoteHistory.slice(0, 80));
          },
          (err) =>
            handleFirestoreError(
              err,
              OperationType.LIST,
              `users/${uid}/history`,
            ),
        ),
      );
    });

    return () => {
      stopListeners();
      unsubAuth();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activateVip = useCallback(
    (tier: VipTier, promoCode?: string) => {
      setVipStatus({
        tier,
        activatedAt: new Date().toISOString(),
        promoCode,
      });
    },
    [setVipStatus],
  );

  const updateExamGoal = useCallback(
    (date: string, label: string) => {
      setExamGoal({ date, label });
    },
    [setExamGoal],
  );

  const toggleStudiedDay = useCallback(
    (isoDate: string) => {
      setStudiedDays((prev) =>
        prev.includes(isoDate)
          ? prev.filter((d) => d !== isoDate)
          : [...prev, isoDate].sort(),
      );
    },
    [setStudiedDays],
  );

  const markTodayStudied = useCallback(() => {
    const today = getTodayIso();
    setStudiedDays((prev) => (prev.includes(today) ? prev : [...prev, today]));
  }, [setStudiedDays]);

  const streakCount = useMemo(() => {
    if (studiedDays.length === 0) return 0;
    const set = new Set(studiedDays);
    let count = 0;
    const cursor = new Date();
    for (let i = 0; i < 60; i++) {
      const iso = cursor.toISOString().slice(0, 10);
      if (set.has(iso)) {
        count += 1;
        cursor.setDate(cursor.getDate() - 1);
      } else if (i === 0) {
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    }
    return Math.max(count, studiedDays.length > 0 ? 1 : 0);
  }, [studiedDays]);

  const handleSignInGoogle = useCallback(async () => {
    setAuthMessage(null);
    setStandaloneSignInUrl(null);
    const res = await signInWithGoogle();
    if (res.needsExternalBrowser && res.standaloneUrl) {
      setStandaloneSignInUrl(res.standaloneUrl);
      setAuthMessage(res.errorMessage || null);
    } else if (res.errorMessage) {
      setAuthMessage(res.errorMessage);
    }
  }, []);

  const handleSignOut = useCallback(async () => {
    setAuthMessage(null);
    setStandaloneSignInUrl(null);
    await signOutUser();
  }, []);

  const syncProfilePatch = useCallback(
    (patch: { examTheme?: ExamTheme; bookmarkedTracks?: number[] }) => {
      const u = auth.currentUser;
      if (!u) return;
      const profileRef = doc(db, 'users', u.uid);
      setDoc(
        profileRef,
        {
          uid: u.uid,
          displayName: (u.displayName || 'K-Peak Learner').slice(0, 120),
          photoURL: (u.photoURL || '').slice(0, 2048),
          examTheme: patch.examTheme ?? examTheme,
          bookmarkedTracks: (patch.bookmarkedTracks ?? bookmarkedTracks).slice(
            0,
            160,
          ),
          updatedAt: new Date().toISOString(),
        },
        { merge: true },
      ).catch((err) =>
        handleFirestoreError(err, OperationType.WRITE, `users/${u.uid}`),
      );
    },
    [examTheme, bookmarkedTracks],
  );

  const setExamTheme = useCallback(
    (theme: ExamTheme) => {
      setExamThemeState(theme);
      syncProfilePatch({ examTheme: theme });
    },
    [setExamThemeState, syncProfilePatch],
  );

  const attachUnitAudio = useCallback(
    async (unitId: string, file: File) => {
      await saveUnitAudio(unitId, file);
      await refreshAudioMeta();
    },
    [refreshAudioMeta],
  );

  const attachTrackAudio = useCallback(
    async (trackNumber: number, file: File) => {
      await saveTrackAudio(trackNumber, file);
      await refreshAudioMeta();
    },
    [refreshAudioMeta],
  );

  const importTrackFolder = useCallback(
    async (
      files: FileList | File[],
      onProgress?: (done: number, total: number, matched: number) => void,
    ) => {
      const res = await bulkImportTrackFiles(files, onProgress);
      await refreshAudioMeta();
      return res;
    },
    [refreshAudioMeta],
  );

  const removeAudioKey = useCallback(
    async (key: string) => {
      await deleteAudioEntry(key);
      await refreshAudioMeta();
    },
    [refreshAudioMeta],
  );

  const toggleTrackBookmark = useCallback(
    (trackNumber: number) => {
      setBookmarkedTracks((prev) => {
        const next = prev.includes(trackNumber)
          ? prev.filter((n) => n !== trackNumber)
          : [...prev, trackNumber].sort((a, b) => a - b);
        syncProfilePatch({ bookmarkedTracks: next });
        return next;
      });
    },
    [setBookmarkedTracks, syncProfilePatch],
  );

  const saveUnitProgress = useCallback(
    (unitId: string, updater: (prev: UnitProgress) => UnitProgress) => {
      setProgressMap((prev) => {
        const existing: UnitProgress = prev[unitId] ?? {
          unitId,
          status: 'in_progress',
          answers: {},
          lockedCorrectIds: [],
          submitted: false,
          lastUpdatedAt: new Date().toISOString(),
        };
        const updated: UnitProgress = {
          ...updater(existing),
          lastUpdatedAt: new Date().toISOString(),
        };

        const u = auth.currentUser;
        if (u) {
          const payload: Record<string, unknown> = {
            ownerId: u.uid,
            unitId: updated.unitId.slice(0, 80),
            status: updated.status,
            answers: updated.answers,
            lockedCorrectIds: updated.lockedCorrectIds.slice(0, 100),
            submitted: updated.submitted,
            lastUpdatedAt: updated.lastUpdatedAt,
          };
          if (typeof updated.bestScore === 'number') {
            payload.bestScore = updated.bestScore;
          }
          if (typeof updated.lastScore === 'number') {
            payload.lastScore = updated.lastScore;
          }
          if (typeof updated.scratchpadNote === 'string') {
            payload.scratchpadNote = updated.scratchpadNote.slice(0, 4000);
          }

          setDoc(doc(db, 'users', u.uid, 'unitProgress', unitId), payload).catch(
            (err) =>
              handleFirestoreError(
                err,
                OperationType.WRITE,
                `users/${u.uid}/unitProgress/${unitId}`,
              ),
          );
        }

        return { ...prev, [unitId]: updated };
      });
    },
    [setProgressMap],
  );

  const setSentenceHighlights = useCallback(
    (
      unitId: string,
      sentenceId: string,
      updater: HighlightSpan[] | ((prev: HighlightSpan[]) => HighlightSpan[]),
    ) => {
      const key = `${unitId}::${sentenceId}`;
      setHighlightsMap((prev) => {
        const current = prev[key] ?? [];
        const next = updater instanceof Function ? updater(current) : updater;

        const u = auth.currentUser;
        if (u) {
          const docId = highlightDocId(unitId, sentenceId);
          setDoc(doc(db, 'users', u.uid, 'highlights', docId), {
            ownerId: u.uid,
            unitId: unitId.slice(0, 80),
            sentenceId: sentenceId.slice(0, 80),
            spans: next.slice(0, 100),
            updatedAt: new Date().toISOString(),
          }).catch((err) =>
            handleFirestoreError(
              err,
              OperationType.WRITE,
              `users/${u.uid}/highlights/${docId}`,
            ),
          );
        }

        return { ...prev, [key]: next };
      });
    },
    [setHighlightsMap],
  );

  const addSrsCard = useCallback(
    (card: Omit<SrsCard, 'id' | 'status' | 'createdAt'>) => {
      let created = true;
      setSrsCards((prev) => {
        const duplicate = prev.find(
          (c) =>
            c.phrase.trim() === card.phrase.trim() && c.unitId === card.unitId,
        );
        if (duplicate) {
          created = false;
          return prev;
        }
        const nextCard: SrsCard = {
          ...card,
          id: `srs-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          status: 'forgot',
          createdAt: new Date().toISOString(),
        };

        const u = auth.currentUser;
        if (u) {
          const payload: Record<string, unknown> = {
            ownerId: u.uid,
            id: nextCard.id,
            phrase: nextCard.phrase.slice(0, 200),
            contextSentence: nextCard.contextSentence.slice(0, 1000),
            unitId: nextCard.unitId.slice(0, 80),
            unitTitle: nextCard.unitTitle.slice(0, 160),
            status: nextCard.status,
            createdAt: nextCard.createdAt,
          };
          if (nextCard.note) payload.note = nextCard.note.slice(0, 500);
          setDoc(doc(db, 'users', u.uid, 'srsCards', nextCard.id), payload).catch(
            (err) =>
              handleFirestoreError(
                err,
                OperationType.CREATE,
                `users/${u.uid}/srsCards/${nextCard.id}`,
              ),
          );
        }

        return [nextCard, ...prev];
      });
      return created;
    },
    [setSrsCards],
  );

  const rateSrsCard = useCallback(
    (cardId: string, status: SrsStatus) => {
      setSrsCards((prev) =>
        prev.map((c) => {
          if (c.id !== cardId) return c;
          const updated: SrsCard = {
            ...c,
            status,
            lastReviewedAt: new Date().toISOString(),
          };
          const u = auth.currentUser;
          if (u) {
            const payload: Record<string, unknown> = {
              ownerId: u.uid,
              id: updated.id,
              phrase: updated.phrase.slice(0, 200),
              contextSentence: updated.contextSentence.slice(0, 1000),
              unitId: updated.unitId.slice(0, 80),
              unitTitle: updated.unitTitle.slice(0, 160),
              status: updated.status,
              createdAt: updated.createdAt,
              lastReviewedAt: updated.lastReviewedAt,
            };
            if (updated.note) payload.note = updated.note.slice(0, 500);
            setDoc(doc(db, 'users', u.uid, 'srsCards', cardId), payload).catch(
              (err) =>
                handleFirestoreError(
                  err,
                  OperationType.UPDATE,
                  `users/${u.uid}/srsCards/${cardId}`,
                ),
            );
          }
          return updated;
        }),
      );
    },
    [setSrsCards],
  );

  const deleteSrsCard = useCallback(
    (cardId: string) => {
      setSrsCards((prev) => prev.filter((c) => c.id !== cardId));
      const u = auth.currentUser;
      if (u) {
        deleteDoc(doc(db, 'users', u.uid, 'srsCards', cardId)).catch((err) =>
          handleFirestoreError(
            err,
            OperationType.DELETE,
            `users/${u.uid}/srsCards/${cardId}`,
          ),
        );
      }
    },
    [setSrsCards],
  );

  const recordHistory = useCallback(
    (item: Omit<AttemptHistoryItem, 'id' | 'timestamp'>) => {
      markTodayStudied();
      const full: AttemptHistoryItem = {
        ...item,
        id: `hist-${Date.now()}`,
        timestamp: new Date().toISOString(),
      };
      setHistory((prev) => [full, ...prev].slice(0, 80));

      const u = auth.currentUser;
      if (
        u &&
        (full.skill === 'reading' ||
          full.skill === 'listening' ||
          full.skill === 'grammar')
      ) {
        setDoc(doc(db, 'users', u.uid, 'history', full.id), {
          ownerId: u.uid,
          id: full.id,
          unitId: full.unitId.slice(0, 80),
          unitTitle: full.unitTitle.slice(0, 160),
          skill: full.skill,
          correct: full.correct,
          total: Math.max(1, full.total),
          scorePercent: Math.max(0, Math.min(100, full.scorePercent)),
          durationSec: Math.max(0, Math.min(86400, full.durationSec)),
          timestamp: full.timestamp,
        }).catch((err) =>
          handleFirestoreError(
            err,
            OperationType.CREATE,
            `users/${u.uid}/history/${full.id}`,
          ),
        );
      }
    },
    [setHistory, markTodayStudied],
  );

  const markVocabMastered = useCallback(
    (unitId: string, scorePercent: number) => {
      setVocabMasteredMap((prev) => ({
        ...prev,
        [unitId]: Math.max(prev[unitId] ?? 0, Math.round(scorePercent)),
      }));
    },
    [setVocabMasteredMap],
  );

  const recordMistakes = useCallback(
    (
      items: Omit<MistakeQuestionRecord, 'wrongCount' | 'lastWrongAt'>[],
    ) => {
      if (!Array.isArray(items) || items.length === 0) return;
      const nowIso = new Date().toISOString();
      setMistakeBank((prev) => {
        const next = { ...prev };
        for (const item of items) {
          if (!item.key || !Array.isArray(item.options) || item.options.length < 2) {
            continue;
          }
          const existing = next[item.key];
          next[item.key] = {
            ...item,
            wrongCount: (existing?.wrongCount ?? 0) + 1,
            lastWrongAt: nowIso,
          };
        }
        return next;
      });
    },
    [setMistakeBank],
  );

  const resolveMistakeQuestion = useCallback(
    (key: string, gotCorrect: boolean) => {
      setMistakeBank((prev) => {
        const existing = prev[key];
        if (!existing) return prev;
        const next = { ...prev };
        if (gotCorrect) {
          const updatedCount = existing.wrongCount - 1;
          if (updatedCount <= 0) {
            delete next[key];
          } else {
            next[key] = { ...existing, wrongCount: updatedCount };
          }
        } else {
          next[key] = {
            ...existing,
            wrongCount: existing.wrongCount + 1,
            lastWrongAt: new Date().toISOString(),
          };
        }
        return next;
      });
    },
    [setMistakeBank],
  );

  const upsertUnitPacks = useCallback(
    (incoming: UnitPack[]) => {
      const valid = incoming.filter(
        (u) =>
          u &&
          u.id &&
          u.titleKr &&
          (u.skill === 'reading' || u.skill === 'listening') &&
          Array.isArray(u.questions) &&
          u.questions.length > 0,
      );
      if (valid.length === 0) return 0;

      setCustomUnits((prev) => {
        const map = new Map(prev.map((u) => [u.id, u]));
        valid.forEach((u) => map.set(u.id, u));
        return Array.from(map.values());
      });

      return valid.length;
    },
    [setCustomUnits],
  );

  return {
    units,
    progressMap,
    highlightsMap,
    srsCards,
    history,
    examTheme,
    audioMetaMap,
    bookmarkedTracks,
    vipStatus,
    examGoal,
    studiedDays,
    streakCount,
    vocabMasteredMap,
    mistakeBank,
    user,
    syncState,
    authMessage,
    standaloneSignInUrl,
    activateVip,
    updateExamGoal,
    toggleStudiedDay,
    markVocabMastered,
    recordMistakes,
    resolveMistakeQuestion,
    handleSignInGoogle,
    handleSignOut,
    setExamTheme,
    saveUnitProgress,
    setSentenceHighlights,
    addSrsCard,
    rateSrsCard,
    deleteSrsCard,
    recordHistory,
    upsertUnitPacks,
    attachUnitAudio,
    attachTrackAudio,
    importTrackFolder,
    removeAudioKey,
    toggleTrackBookmark,
  };
}
