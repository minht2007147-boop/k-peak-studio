import React, { useState } from 'react';
import type { User } from 'firebase/auth';
import {
  AlertTriangle,
  BarChart3,
  BookMarked,
  CheckCircle2,
  Clock,
  Cloud,
  CloudOff,
  ExternalLink,
  FolderUp,
  LogIn,
  LogOut,
  Star,
  Trash2,
  Volume2,
} from 'lucide-react';
import {
  ALL_AXIS3_QUESTION_TYPES,
  isWeakQuestionType,
} from '../engines/gradeConverter';
import type {
  AttemptHistoryItem,
  ExamTheme,
  QuestionTypeStat,
  SrsCard,
  SrsStatus,
  UnitPack,
  UnitProgress,
} from '../types';

interface SrsProfileViewProps {
  theme: ExamTheme;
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
  questionTypeStats: Record<string, QuestionTypeStat>;
  onRateSrs: (cardId: string, status: SrsStatus) => void;
  onDeleteSrs: (cardId: string) => void;
  onSpeakText: (text: string, rate?: number, id?: string) => void;
  speakingId: string | null;
  onOpenImportStudio: () => void;
}

export const SrsProfileView: React.FC<SrsProfileViewProps> = ({
  theme,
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
  questionTypeStats,
  onRateSrs,
  onDeleteSrs,
  onSpeakText,
  speakingId,
  onOpenImportStudio,
}) => {
  const [reviewMode, setReviewMode] = useState(false);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const isSlate = theme === 'slate';
  const cardSurface = isSlate
    ? 'border-[#2E3340] bg-[#1E2128]'
    : 'border-[#E5E7EB] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)]';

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
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Account & Cloud Sync Banner */}
      <div className={`flex flex-col justify-between gap-4 rounded-2xl border p-6 sm:flex-row sm:items-center ${cardSurface}`}>
        {user ? (
          <>
            <div className="flex items-center gap-3.5">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName || 'Avatar'}
                  className="h-11 w-11 rounded-full border border-slate-200"
                />
              ) : (
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-[#4F46E5]">
                  {(user.displayName || 'K')[0]}
                </div>
              )}
              <div>
                <div
                  className={`text-base font-bold ${
                    isSlate ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  {user.displayName || 'Người học K-Peak'}
                </div>
                <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                  <Cloud className="h-3.5 w-3.5" />
                  {syncState === 'syncing'
                    ? 'Đang đồng bộ Cloud Firestore...'
                    : 'Đã đồng bộ Cloud Firestore thời gian thực'}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenImportStudio}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <FolderUp className="h-3.5 w-3.5 text-[#4F46E5]" />
                Nạp JSON / MP3
              </button>
              <button
                id="btn-sign-out"
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                <LogOut className="h-3.5 w-3.5" />
                Đăng xuất
              </button>
            </div>
          </>
        ) : (
          <div className="flex w-full flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 text-sm font-bold">
                <CloudOff className="h-4 w-4 text-slate-400" />
                <span className={isSlate ? 'text-white' : 'text-[#0F172A]'}>
                  Đang ở Chế độ Khách (Lưu cục bộ)
                </span>
              </div>
              <p className="mt-1 text-xs text-[#64748B]">
                Đăng nhập Google để đồng bộ tiến độ, Highlight 2 tầng, Note và Sổ SRS lên Cloud Firestore giữa nhiều thiết bị.
              </p>
              {authMessage && (
                <div className="mt-2 rounded-xl border border-amber-200 bg-amber-50 p-2.5 text-xs text-amber-900">
                  <p>{authMessage}</p>
                  {standaloneSignInUrl && (
                    <a
                      href={standaloneSignInUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 font-bold text-[#4F46E5] underline"
                    >
                      Open in Browser to Sign In
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              )}
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onOpenImportStudio}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <FolderUp className="h-3.5 w-3.5 text-[#4F46E5]" />
                Nạp JSON / MP3
              </button>
              <button
                id="btn-google-signin"
                type="button"
                onClick={onSignInGoogle}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#4F46E5] px-5 py-2 text-xs font-semibold text-white hover:bg-[#4338CA]"
              >
                <LogIn className="h-3.5 w-3.5" />
                Đăng nhập Google
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Main 2-column layout: SRS Flashcards + Progress & History */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: SRS Flashcards */}
        <section className="space-y-4 lg:col-span-7">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookMarked className="h-5 w-5 text-[#4F46E5]" />
              <h2
                className={`text-lg font-extrabold ${
                  isSlate ? 'text-white' : 'text-[#0F172A]'
                }`}
              >
                Sổ Từ vựng SRS ({srsCards.length})
              </h2>
            </div>
            {srsCards.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setReviewMode((v) => !v);
                  setFlipped(false);
                }}
                className="rounded-full bg-[#4F46E5] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#4338CA]"
              >
                {reviewMode ? 'Xem danh sách thẻ' : 'Lật thẻ ôn nhanh'}
              </button>
            )}
          </div>

          {srsCards.length === 0 ? (
            <div className={`rounded-2xl border border-dashed p-10 text-center ${cardSurface}`}>
              <BookMarked className="mx-auto h-8 w-8 text-slate-300" />
              <p
                className={`mt-3 text-sm font-bold ${
                  isSlate ? 'text-white' : 'text-[#0F172A]'
                }`}
              >
                Sổ SRS chưa có từ vựng nào
              </p>
              <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-[#64748B]">
                Trong phòng Đọc 3 hoặc Transcript Nghe 3, hãy bôi đen bất kỳ cụm tiếng Hàn nào rồi bấm{' '}
                <strong className="text-[#4F46E5]">+ Lưu SRS</strong> để trích cụm từ cùng câu ngữ cảnh vào đây.
              </p>
            </div>
          ) : reviewMode && activeCard ? (
            <div className="space-y-4">
              <div
                onClick={() => setFlipped((f) => !f)}
                role="button"
                tabIndex={0}
                className={`cursor-pointer rounded-2xl border p-8 text-center transition-all hover:border-indigo-300 ${cardSurface}`}
              >
                <div className="flex items-center justify-between text-xs text-[#64748B]">
                  <span className="font-mono">
                    Thẻ {(reviewIdx % srsCards.length) + 1} / {srsCards.length}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSpeakText(activeCard.phrase, 0.9, activeCard.id);
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#4F46E5] hover:bg-indigo-100"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Nghe ko-KR
                  </button>
                </div>

                <div
                  className={`kr-text my-10 text-3xl font-extrabold ${
                    isSlate ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  {activeCard.phrase}
                </div>

                {flipped ? (
                  <div className="space-y-2 border-t border-slate-100 pt-5 text-left">
                    <div className="text-[11px] font-semibold text-[#64748B] uppercase">
                      Câu ngữ cảnh gốc ({activeCard.unitTitle})
                    </div>
                    <p
                      className={`kr-text text-sm leading-7 ${
                        isSlate ? 'text-slate-200' : 'text-slate-800'
                      }`}
                    >
                      {activeCard.contextSentence}
                    </p>
                    {activeCard.note && (
                      <p className="rounded-xl bg-[#FEF3C7] px-3 py-2 text-xs text-[#92400E]">
                        Ghi chú: {activeCard.note}
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-[#64748B]">
                    Chạm vào thẻ để xem câu ngữ cảnh gốc
                  </p>
                )}
              </div>

              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => handleRateInReview('forgot')}
                  className="rounded-xl border border-rose-200 bg-rose-50 py-2.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                >
                  Quên
                </button>
                <button
                  type="button"
                  onClick={() => handleRateInReview('hard')}
                  className="rounded-xl border border-amber-200 bg-amber-50 py-2.5 text-xs font-bold text-amber-700 hover:bg-amber-100"
                >
                  Khó
                </button>
                <button
                  type="button"
                  onClick={() => handleRateInReview('mastered')}
                  className="rounded-xl border border-emerald-200 bg-emerald-50 py-2.5 text-xs font-bold text-emerald-700 hover:bg-emerald-100"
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
                  className={`rounded-2xl border p-4 ${cardSurface}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div
                        className={`kr-text text-base font-bold ${
                          isSlate ? 'text-white' : 'text-[#0F172A]'
                        }`}
                      >
                        {card.phrase}
                      </div>
                      <div className="text-[11px] text-[#64748B]">
                        {card.unitTitle}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onSpeakText(card.phrase, 0.9, card.id)}
                        className={`rounded-lg p-1.5 ${
                          speakingId === card.id
                            ? 'bg-[#4F46E5] text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-[#4F46E5]'
                        }`}
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteSrs(card.id)}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <p
                    className={`kr-text mt-2.5 rounded-xl p-3 text-xs leading-6 ${
                      isSlate
                        ? 'bg-[#16181D] text-slate-300'
                        : 'bg-[#F8F9FC] text-slate-700'
                    }`}
                  >
                    {card.contextSentence}
                  </p>

                  {card.note && (
                    <p className="mt-2 text-xs font-medium text-[#B45309]">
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
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                          card.status === st.id
                            ? st.id === 'mastered'
                              ? 'bg-[#DCFCE7] text-[#15803D]'
                              : st.id === 'hard'
                                ? 'bg-[#FEF3C7] text-[#B45309]'
                                : 'bg-rose-100 text-rose-700'
                            : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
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
        </section>

        {/* Right: Stats, Bookmarked Tracks & Attempt History */}
        <section className="space-y-5 lg:col-span-5">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-[#4F46E5]" />
            <h2
              className={`text-lg font-extrabold ${
                isSlate ? 'text-white' : 'text-[#0F172A]'
              }`}
            >
              Tiến độ & Lịch sử thi
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className={`rounded-2xl border p-4 text-center ${cardSurface}`}>
              <div
                className={`text-xl font-extrabold ${
                  isSlate ? 'text-white' : 'text-[#0F172A]'
                }`}
              >
                {completedUnits}/{units.length}
              </div>
              <div className="mt-1 text-[11px] text-[#64748B]">Hoàn thành</div>
            </div>
            <div className={`rounded-2xl border p-4 text-center ${cardSurface}`}>
              <div className="text-xl font-extrabold text-[#4F46E5]">
                {avgScore !== null ? `${avgScore}%` : '—'}
              </div>
              <div className="mt-1 text-[11px] text-[#64748B]">Điểm TB</div>
            </div>
            <div className={`rounded-2xl border p-4 text-center ${cardSurface}`}>
              <div className="text-xl font-extrabold text-amber-600">
                {bookmarkedTracks.length}
              </div>
              <div className="mt-1 text-[11px] text-[#64748B]">Track ★</div>
            </div>
          </div>

          {bookmarkedTracks.length > 0 && (
            <div className={`rounded-2xl border p-4 ${cardSurface}`}>
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#B45309]">
                <Star className="h-3.5 w-3.5 fill-current text-amber-500" />
                Track MP3 đã đánh dấu ôn lại
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {bookmarkedTracks.map((n) => (
                  <span
                    key={n}
                    className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#B45309]"
                  >
                    Track {n}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Weakness Tracker by Question Type */}
          <div
            data-testid="weakness-tracker-card"
            className={`rounded-2xl border p-5 ${cardSurface}`}
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-xs font-bold tracking-wider text-[#64748B] uppercase">
                Điểm mạnh &amp; Điểm yếu theo Dạng bài
              </h3>
              <span className="text-[10px] font-semibold text-orange-600">
                &lt; 65% = Nên luyện thêm
              </span>
            </div>
            <div className="space-y-2.5">
              {ALL_AXIS3_QUESTION_TYPES.map((qType) => {
                const stat = questionTypeStats?.[qType];
                const total = stat?.total ?? 0;
                const pct =
                  total > 0 ? Math.round(((stat?.correct ?? 0) / total) * 100) : null;
                const weak = isWeakQuestionType(questionTypeStats, qType);
                return (
                  <div key={qType} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span
                        className={`flex items-center gap-1.5 font-semibold ${
                          isSlate ? 'text-slate-200' : 'text-slate-700'
                        }`}
                      >
                        {weak && (
                          <span className="inline-block h-2 w-2 rounded-full bg-orange-500" />
                        )}
                        {qType}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {weak && (
                          <span className="inline-flex items-center gap-0.5 rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-bold text-orange-700">
                            <AlertTriangle className="h-2.5 w-2.5" />
                            Nên luyện thêm
                          </span>
                        )}
                        <span className="font-mono text-[11px] font-bold text-[#64748B]">
                          {pct !== null ? `${pct}% (${stat.correct}/${total})` : 'Chưa có dữ liệu'}
                        </span>
                      </div>
                    </div>
                    <div
                      className={`h-1.5 w-full overflow-hidden rounded-full ${
                        isSlate ? 'bg-[#16181D]' : 'bg-slate-100'
                      }`}
                    >
                      <div
                        className={`h-full rounded-full transition-all ${
                          pct === null
                            ? 'bg-slate-300'
                            : weak
                              ? 'bg-orange-500'
                              : pct >= 85
                                ? 'bg-emerald-500'
                                : 'bg-[#4F46E5]'
                        }`}
                        style={{ width: `${pct ?? 0}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={`rounded-2xl border p-5 ${cardSurface}`}>
            <h3 className="mb-3 text-xs font-bold tracking-wider text-[#64748B] uppercase">
              Lịch sử nộp bài gần đây
            </h3>
            {history.length === 0 ? (
              <p className="py-6 text-center text-xs text-[#64748B]">
                Chưa có lượt nộp bài nào. Hãy vào thi thử 1 đề trong Kho đề!
              </p>
            ) : (
              <div className="space-y-2.5">
                {history.slice(0, 12).map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 ${
                      isSlate
                        ? 'border-[#2E3340] bg-[#16181D]'
                        : 'border-slate-100 bg-[#F8F9FC]'
                    }`}
                  >
                    <div>
                      <div
                        className={`kr-text text-xs font-bold ${
                          isSlate ? 'text-white' : 'text-[#0F172A]'
                        }`}
                      >
                        {item.unitTitle}
                      </div>
                      <div className="mt-0.5 flex items-center gap-2 text-[11px] text-[#64748B]">
                        <span>
                          {item.skill === 'reading'
                            ? '읽기 3'
                            : item.skill === 'listening'
                              ? '듣기 3'
                              : '문법 3'}
                        </span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1 font-mono">
                          <Clock className="h-3 w-3" />
                          {Math.floor(item.durationSec / 60)}p
                          {item.durationSec % 60}s
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {item.scorePercent}%
                      </div>
                      <div className="font-mono text-[11px] text-[#64748B]">
                        {item.correct}/{item.total} câu
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
