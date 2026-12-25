import React, { useState } from 'react';
import type { User } from 'firebase/auth';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  BookMarked,
  CheckCircle2,
  Clock,
  Cloud,
  CloudOff,
  ExternalLink,
  LogIn,
  LogOut,
  RotateCcw,
  Star,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import type {
  AttemptHistoryItem,
  SrsCard,
  SrsStatus,
  UnitPack,
  UnitProgress,
} from '../types';

interface ProfileSrsDrawerProps {
  open: boolean;
  onClose: () => void;
  user: User | null;
  syncState: 'guest' | 'syncing' | 'synced';
  authMessage: string | null;
  standaloneSignInUrl: string | null;
  onSignInGoogle: () => void;
  onSignOut: () => void;
  units: UnitPack[];
  progressMap: Record<string, UnitProgress>;
  srsCards: SrsCard[];
  bookmarkedTracks: number[];
  history: AttemptHistoryItem[];
  onRateSrs: (cardId: string, status: SrsStatus) => void;
  onDeleteSrs: (cardId: string) => void;
  onSpeakText: (text: string, rate?: number, id?: string) => void;
  speakingId: string | null;
}

export const ProfileSrsDrawer: React.FC<ProfileSrsDrawerProps> = ({
  open,
  onClose,
  user,
  syncState,
  authMessage,
  standaloneSignInUrl,
  onSignInGoogle,
  onSignOut,
  units,
  progressMap,
  srsCards,
  bookmarkedTracks,
  history,
  onRateSrs,
  onDeleteSrs,
  onSpeakText,
  speakingId,
}) => {
  const [tab, setTab] = useState<'srs' | 'profile'>('srs');
  const [reviewMode, setReviewMode] = useState(false);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const completedUnits = units.filter(
    (u) => progressMap[u.id]?.status === 'completed',
  ).length;
  const avgScore =
    history.length > 0
      ? Math.round(
          history.reduce((acc, h) => acc + h.scorePercent, 0) / history.length,
        )
      : null;

  const activeCard = srsCards[reviewIdx % Math.max(srsCards.length, 1)] || null;

  const handleRateInReview = (status: SrsStatus) => {
    if (!activeCard) return;
    onRateSrs(activeCard.id, status);
    setFlipped(false);
    setReviewIdx((i) => (i + 1) % Math.max(srsCards.length, 1));
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-lg flex-col border-l border-white/10 bg-[#0D0F14] text-zinc-100 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <BookMarked className="h-4 w-4 text-rose-400" />
                <h2 className="text-sm font-bold tracking-tight text-white">
                  Hồ sơ học tập & Sổ SRS
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Cloud Sync & Google Sign-In Card */}
            <div className="border-b border-white/10 bg-white/[0.02] px-6 py-4">
              {user ? (
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {user.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt={user.displayName || 'Avatar'}
                        className="h-9 w-9 rounded-full border border-white/15"
                      />
                    ) : (
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/20 text-xs font-bold text-emerald-300">
                        {(user.displayName || 'K')[0]}
                      </div>
                    )}
                    <div>
                      <div className="text-xs font-bold text-white">
                        {user.displayName || 'Người học K-Peak'}
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] text-emerald-400">
                        <Cloud className="h-3 w-3" />
                        {syncState === 'syncing'
                          ? 'Đang đồng bộ Cloud Firestore...'
                          : 'Đã đồng bộ Cloud Firestore'}
                      </div>
                    </div>
                  </div>
                  <button
                    id="btn-sign-out"
                    type="button"
                    onClick={onSignOut}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-300 hover:bg-white/10"
                  >
                    <LogOut className="h-3 w-3" />
                    Đăng xuất
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs text-zinc-300">
                      <CloudOff className="h-4 w-4 text-zinc-500" />
                      <span>
                        Đang ở <strong className="text-white">Chế độ Khách</strong> (lưu cục bộ)
                      </span>
                    </div>
                    <button
                      id="btn-google-signin"
                      type="button"
                      onClick={onSignInGoogle}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-zinc-950 transition-colors hover:bg-zinc-200"
                    >
                      <LogIn className="h-3.5 w-3.5" />
                      Đăng nhập Google
                    </button>
                  </div>
                  <p className="text-[11px] text-zinc-500">
                    Đăng nhập Google để đồng bộ tiến độ, Highlight 2 tầng, Note và Sổ SRS lên Cloud Firestore giữa nhiều thiết bị.
                  </p>
                  {authMessage && (
                    <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-2.5 text-[11px] text-amber-200">
                      <p>{authMessage}</p>
                      {standaloneSignInUrl && (
                        <a
                          href={standaloneSignInUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1.5 inline-flex items-center gap-1 font-bold text-white underline"
                        >
                          Open in Browser to Sign In
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex gap-2 border-b border-white/10 px-6 py-3">
              <button
                type="button"
                onClick={() => setTab('srs')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  tab === 'srs'
                    ? 'bg-white text-zinc-950'
                    : 'bg-white/5 text-zinc-400 hover:text-white'
                }`}
              >
                <BookMarked className="h-3.5 w-3.5" />
                Sổ SRS ({srsCards.length})
              </button>
              <button
                type="button"
                onClick={() => setTab('profile')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  tab === 'profile'
                    ? 'bg-white text-zinc-950'
                    : 'bg-white/5 text-zinc-400 hover:text-white'
                }`}
              >
                <BarChart3 className="h-3.5 w-3.5" />
                Tiến độ & Lịch sử ({history.length})
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {tab === 'srs' ? (
                srsCards.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-8 text-center">
                    <BookMarked className="mx-auto h-8 w-8 text-zinc-500" />
                    <p className="mt-3 text-sm font-semibold text-zinc-200">
                      Sổ SRS đang trống
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                      Bôi đen bất kỳ cụm tiếng Hàn nào trong bài Đọc 3 hoặc Transcript Nghe 3 rồi bấm{' '}
                      <strong className="text-rose-400">+ Lưu SRS</strong> để trích cụm từ + câu ngữ cảnh vào đây.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-zinc-400">
                        {srsCards.filter((c) => c.status === 'mastered').length}/
                        {srsCards.length} thẻ thành thạo
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setReviewMode((v) => !v);
                          setFlipped(false);
                        }}
                        className="rounded-full bg-rose-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-500"
                      >
                        {reviewMode ? 'Xem danh sách' : 'Lật thẻ ôn nhanh'}
                      </button>
                    </div>

                    {reviewMode && activeCard ? (
                      <div className="space-y-4">
                        <div
                          onClick={() => setFlipped((f) => !f)}
                          role="button"
                          tabIndex={0}
                          className="cursor-pointer rounded-2xl border border-white/15 bg-white/[0.04] p-6 text-center transition-colors hover:border-white/25"
                        >
                          <div className="flex items-center justify-between text-[11px] text-zinc-400">
                            <span>
                              Thẻ {(reviewIdx % srsCards.length) + 1} /{' '}
                              {srsCards.length}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onSpeakText(activeCard.phrase, 0.9, activeCard.id);
                              }}
                              className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-white hover:bg-rose-600"
                            >
                              <Volume2 className="h-3.5 w-3.5" />
                              Nghe ko-KR
                            </button>
                          </div>

                          <div className="kr-text my-8 text-2xl font-bold text-white">
                            {activeCard.phrase}
                          </div>

                          {flipped ? (
                            <div className="space-y-3 border-t border-white/10 pt-4 text-left">
                              <div className="text-[11px] font-semibold text-zinc-400 uppercase">
                                Câu ngữ cảnh gốc ({activeCard.unitTitle})
                              </div>
                              <p className="kr-text text-sm leading-7 text-zinc-200">
                                {activeCard.contextSentence}
                              </p>
                              {activeCard.note && (
                                <p className="rounded-lg bg-amber-500/15 px-3 py-2 text-xs text-amber-200">
                                  Ghi chú: {activeCard.note}
                                </p>
                              )}
                            </div>
                          ) : (
                            <p className="text-xs text-zinc-500">
                              Chạm vào thẻ để xem câu ngữ cảnh gốc
                            </p>
                          )}
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          <button
                            type="button"
                            onClick={() => handleRateInReview('forgot')}
                            className="rounded-xl border border-rose-500/30 bg-rose-500/10 py-2.5 text-xs font-bold text-rose-300 hover:bg-rose-500/20"
                          >
                            Quên
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRateInReview('hard')}
                            className="rounded-xl border border-amber-500/30 bg-amber-500/10 py-2.5 text-xs font-bold text-amber-300 hover:bg-amber-500/20"
                          >
                            Khó
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRateInReview('mastered')}
                            className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 py-2.5 text-xs font-bold text-emerald-300 hover:bg-emerald-500/20"
                          >
                            Thành thạo
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {srsCards.map((card) => (
                          <div
                            key={card.id}
                            className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className="kr-text text-base font-bold text-white">
                                  {card.phrase}
                                </div>
                                <div className="mt-0.5 text-[11px] text-zinc-500">
                                  {card.unitTitle}
                                </div>
                              </div>
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() =>
                                    onSpeakText(card.phrase, 0.9, card.id)
                                  }
                                  className={`rounded-lg p-1.5 ${
                                    speakingId === card.id
                                      ? 'bg-rose-600 text-white'
                                      : 'bg-white/5 text-zinc-300 hover:bg-white/15'
                                  }`}
                                >
                                  <Volume2 className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onDeleteSrs(card.id)}
                                  className="rounded-lg p-1.5 text-zinc-500 hover:bg-white/10 hover:text-rose-400"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>

                            <p className="kr-text mt-2.5 rounded-xl bg-black/30 p-3 text-xs leading-6 text-zinc-300">
                              {card.contextSentence}
                            </p>

                            {card.note && (
                              <p className="mt-2 text-xs text-amber-300">
                                Ghi chú: {card.note}
                              </p>
                            )}

                            <div className="mt-3 flex items-center gap-1.5">
                              {(
                                [
                                  { id: 'forgot', label: 'Quên' },
                                  { id: 'hard', label: 'Khó' },
                                  { id: 'mastered', label: 'Thành thạo' },
                                ] as { id: SrsStatus; label: string }[]
                              ).map((st) => (
                                <button
                                  key={st.id}
                                  type="button"
                                  onClick={() => onRateSrs(card.id, st.id)}
                                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                                    card.status === st.id
                                      ? st.id === 'mastered'
                                        ? 'bg-emerald-500 text-zinc-950'
                                        : st.id === 'hard'
                                          ? 'bg-amber-500 text-zinc-950'
                                          : 'bg-rose-600 text-white'
                                      : 'bg-white/5 text-zinc-400 hover:text-white'
                                  }`}
                                >
                                  {st.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center">
                      <div className="text-xl font-bold text-white">
                        {completedUnits}/{units.length}
                      </div>
                      <div className="mt-1 text-[11px] text-zinc-400">
                        Bài hoàn thành
                      </div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center">
                      <div className="text-xl font-bold text-rose-400">
                        {avgScore !== null ? `${avgScore}%` : '—'}
                      </div>
                      <div className="mt-1 text-[11px] text-zinc-400">
                        Điểm TB
                      </div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center">
                      <div className="text-xl font-bold text-amber-400">
                        {bookmarkedTracks.length}
                      </div>
                      <div className="mt-1 text-[11px] text-zinc-400">
                        Track ★
                      </div>
                    </div>
                  </div>

                  {bookmarkedTracks.length > 0 && (
                    <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                        <Star className="h-3.5 w-3.5 fill-current" />
                        Track khó đã đánh dấu
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {bookmarkedTracks.map((n) => (
                          <span
                            key={n}
                            className="rounded-lg bg-amber-500/15 px-2.5 py-1 font-mono text-[11px] font-bold text-amber-200"
                          >
                            Track {n}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <h3 className="mb-3 text-xs font-bold tracking-wider text-zinc-400 uppercase">
                      Lịch sử làm bài gần đây
                    </h3>
                    {history.length === 0 ? (
                      <div className="rounded-2xl border border-dashed border-white/10 p-6 text-center text-xs text-zinc-500">
                        Chưa có lượt nộp bài nào. Hãy chọn 1 bài học để bắt đầu!
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        {history.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3"
                          >
                            <div>
                              <div className="kr-text text-xs font-bold text-white">
                                {item.unitTitle}
                              </div>
                              <div className="mt-0.5 flex items-center gap-2 text-[11px] text-zinc-500">
                                <span>
                                  {item.skill === 'reading'
                                    ? '읽기 3'
                                    : item.skill === 'listening'
                                      ? '듣기 3'
                                      : '문법 3'}
                                </span>
                                <span>·</span>
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {Math.floor(item.durationSec / 60)}p
                                  {item.durationSec % 60}s
                                </span>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                {item.scorePercent}%
                              </div>
                              <div className="text-[11px] text-zinc-500">
                                {item.correct}/{item.total} câu
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {reviewMode && tab === 'srs' && srsCards.length > 0 && (
              <div className="border-t border-white/10 px-6 py-3 text-center text-[11px] text-zinc-500">
                <RotateCcw className="mr-1 inline h-3 w-3" />
                {user
                  ? 'Tự động đồng bộ thời gian thực với Cloud Firestore'
                  : 'Đang lưu cục bộ — đăng nhập Google để đồng bộ Cloud'}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
