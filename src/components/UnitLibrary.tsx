import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Eye,
  FolderUp,
} from 'lucide-react';
import type { StoredAudioMeta } from '../engines/audioIndexedDB';
import type { ExamTheme, UnitPack, UnitProgress } from '../types';
import { UnitPreviewModal } from './UnitPreviewModal';

interface UnitLibraryProps {
  mode: 'library' | 'reading' | 'listening';
  theme: ExamTheme;
  units: UnitPack[];
  progressMap: Record<string, UnitProgress>;
  audioMetaMap: Record<string, StoredAudioMeta>;
  onOpenUnit: (unit: UnitPack) => void;
  onOpenGrammarExam: () => void;
  onOpenImportStudio: () => void;
}

type ReadingQuickFilter = 'all' | '1-5' | '6-10' | 'unstarted';

function getUnitCode(unit: UnitPack): string {
  if (unit.isMockExam) {
    return unit.skill === 'reading' ? 'MOCK-R3' : 'MOCK-L3';
  }
  const prefix = unit.skill === 'reading' ? 'KH3-R' : 'KH3-L';
  return `${prefix}${String(unit.unitNumber).padStart(2, '0')}`;
}

function getCardDescription(unit: UnitPack): string {
  const types: string[] = [];
  if (unit.questions.some((q) => q.type === 'cross_pane_match')) {
    types.push('Kéo thả xuyên cột');
  }
  if (unit.questions.some((q) => q.type === 'mcq')) {
    types.push('Trắc nghiệm');
  }
  if (unit.questions.some((q) => q.type === 'ox')) {
    types.push('Đúng/Sai O·X');
  }
  return `${unit.titleVn} · ${types.join(' · ')}`;
}

export const UnitLibrary: React.FC<UnitLibraryProps> = ({
  mode,
  theme,
  units,
  progressMap,
  audioMetaMap,
  onOpenUnit,
  onOpenGrammarExam,
  onOpenImportStudio,
}) => {
  const [readingFilter, setReadingFilter] = useState<ReadingQuickFilter>('all');
  const [previewTarget, setPreviewTarget] = useState<{
    unit: UnitPack;
    code: string;
  } | null>(null);

  const isSlate = theme === 'slate';

  const mockReading = units.find((u) => u.isMockExam && u.skill === 'reading');
  const mockListening = units.find((u) => u.isMockExam && u.skill === 'listening');

  const readingUnits = useMemo(
    () =>
      units
        .filter((u) => u.skill === 'reading' && !u.isMockExam)
        .sort((a, b) => a.unitNumber - b.unitNumber),
    [units],
  );

  const listeningUnits = useMemo(
    () =>
      units
        .filter((u) => u.skill === 'listening' && !u.isMockExam)
        .sort((a, b) => a.unitNumber - b.unitNumber),
    [units],
  );

  const filteredReading = useMemo(() => {
    return readingUnits.filter((u) => {
      if (readingFilter === '1-5') return u.unitNumber >= 1 && u.unitNumber <= 5;
      if (readingFilter === '6-10') return u.unitNumber >= 6 && u.unitNumber <= 10;
      if (readingFilter === 'unstarted') {
        const p = progressMap[u.id];
        return !p || p.status === 'not_started';
      }
      return true;
    });
  }, [readingUnits, readingFilter, progressMap]);

  const cardBase = isSlate
    ? 'border-[#2E3340] bg-[#1E2128] hover:border-indigo-400/60'
    : 'border-[#E5E7EB] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:border-indigo-300 hover:shadow-[0_8px_24px_rgba(79,70,229,0.08)]';

  const renderStandardCard = (
    unit: UnitPack,
    options?: {
      badgeText: string;
      badgeStyle: string;
      flagshipBorder?: boolean;
      ctaLabel?: string;
    },
  ) => {
    const code = getUnitCode(unit);
    const prog = progressMap[unit.id];
    const hasMp3 =
      unit.skill === 'listening' &&
      Boolean(
        audioMetaMap[`unit:${unit.id}`] ||
          (unit.trackNumber && audioMetaMap[`track:${unit.trackNumber}`]),
      );

    const badgeText =
      options?.badgeText ??
      (unit.skill === 'reading' ? 'ĐỌC 3 · 읽기' : 'NGHE 3 · 듣기');
    const badgeStyle =
      options?.badgeStyle ??
      (unit.skill === 'reading'
        ? 'bg-[#DCFCE7] text-[#15803D]'
        : 'bg-[#FEF3C7] text-[#B45309]');

    return (
      <div
        key={unit.id}
        id={`unit-card-${unit.id}`}
        className={`flex flex-col justify-between rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 ${
          options?.flagshipBorder
            ? isSlate
              ? 'border-indigo-500/60 bg-[#1E2128] ring-1 ring-indigo-500/30'
              : 'border-sky-300/90 bg-white shadow-[0_4px_16px_rgba(79,70,229,0.07)] ring-1 ring-indigo-100 hover:border-indigo-400'
            : cardBase
        }`}
      >
        <div>
          {/* Row 1: Pastel Badge | Monospace Code */}
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${badgeStyle}`}
            >
              {badgeText}
              {hasMp3 && (
                <span
                  className="h-2 w-2 rounded-full bg-emerald-500"
                  title="Đã gắn file MP3 gốc"
                />
              )}
            </span>
            <span className="font-mono text-xs font-medium text-[#64748B]">
              {code}
            </span>
          </div>

          {/* Row 2: Bold Title */}
          <h3
            className={`kr-text mt-3 line-clamp-2 text-[16px] leading-snug font-bold ${
              isSlate ? 'text-white' : 'text-[#0F172A]'
            }`}
          >
            {unit.titleKr}
          </h3>

          {/* Row 3: Short Description */}
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#64748B]">
            {getCardDescription(unit)}
          </p>

          {/* Row 4: Meta */}
          <div className="mt-4 flex items-center justify-between gap-2 text-xs text-[#64748B]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 opacity-75" />
              {unit.estimatedMinutes} phút · {unit.questions.length} câu
            </span>
            <span className="kr-text font-mono text-[11px] text-[#64748B]">
              {unit.isMockExam
                ? 'Kyunghee 3'
                : `${unit.unitNumber}과 · Kyunghee 3`}
            </span>
          </div>
        </div>

        {/* Hairline Divider & Row 5 Footer */}
        <div
          className={`mt-4 flex items-center justify-between border-t pt-3 ${
            isSlate ? 'border-[#2E3340]' : 'border-slate-100'
          }`}
        >
          <button
            type="button"
            onClick={() => setPreviewTarget({ unit, code })}
            className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors ${
              isSlate
                ? 'text-slate-400 hover:text-white'
                : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>
              {prog?.bestScore !== undefined
                ? `Cao nhất ${prog.bestScore}%`
                : 'Xem cấu trúc'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenUnit(unit)}
            className="inline-flex items-center gap-1 rounded-full bg-[#4F46E5] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#4338CA]"
          >
            <span>{options?.ctaLabel ?? (unit.isMockExam ? 'Vào thi' : 'Luyện tập')}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* SECTION 1: ĐỀ THI TỔNG HỢP KYUNGHEE 3 (Only in 'library' overview) */}
      {mode === 'library' && (
        <section aria-labelledby="sec-mock-exams">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1
                id="sec-mock-exams"
                className={`text-xl font-extrabold tracking-tight sm:text-2xl ${
                  isSlate ? 'text-white' : 'text-[#0F172A]'
                }`}
              >
                Đề thi Tổng hợp Kyunghee 3
              </h1>
              <p className="mt-1 text-sm text-[#64748B]">
                Mô phỏng kỳ thi học phần chuẩn bấm giờ · Chấm điểm & nhảy dẫn chứng tức thì
              </p>
            </div>
            <span className="font-mono text-xs font-semibold text-[#64748B]">
              3 đề thi chuẩn
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {mockReading &&
              renderStandardCard(mockReading, {
                badgeText: 'ĐỀ THI CHUẨN',
                badgeStyle: 'bg-[#E0F2FE] text-[#0284C7]',
                flagshipBorder: true,
                ctaLabel: 'Vào thi',
              })}

            {mockListening &&
              renderStandardCard(mockListening, {
                badgeText: 'FULL AUDIO',
                badgeStyle: 'bg-[#FEF3C7] text-[#B45309]',
                ctaLabel: 'Vào thi',
              })}

            {/* Grammar 3 Mock Card (MOCK-G3) */}
            <div
              id="unit-card-mock-grammar"
              className={`flex flex-col justify-between rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 ${cardBase}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#F3E8FF] px-2.5 py-0.5 text-xs font-semibold text-[#7E22CE]">
                    TRỌNG TÂM
                  </span>
                  <span className="font-mono text-xs font-medium text-[#64748B]">
                    MOCK-G3
                  </span>
                </div>

                <h3
                  className={`kr-text mt-3 line-clamp-2 text-[16px] leading-snug font-bold ${
                    isSlate ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  경희 한국어 문법 3 종합 모의고사
                </h3>

                <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#64748B]">
                  Đề thi Tổng hợp Ngữ pháp 3 · Ngữ cảnh · Hội thoại A–B · Tìm câu sai · Nối câu
                </p>

                <div className="mt-4 flex items-center justify-between gap-2 text-xs text-[#64748B]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 opacity-75" />
                    25 phút · 25 câu
                  </span>
                  <span className="font-mono text-[11px] text-[#64748B]">
                    1과–10과 · Kyunghee 3
                  </span>
                </div>
              </div>

              <div
                className={`mt-4 flex items-center justify-between border-t pt-3 ${
                  isSlate ? 'border-[#2E3340]' : 'border-slate-100'
                }`}
              >
                <span className="text-xs font-medium text-[#64748B]">
                  28 cấu trúc cốt lõi
                </span>
                <button
                  type="button"
                  onClick={onOpenGrammarExam}
                  className="inline-flex items-center gap-1 rounded-full bg-[#4F46E5] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#4338CA]"
                >
                  <span>Vào thi</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 2: LUYỆN ĐỌC HIỂU TỪNG BÀI (읽기 3 — 10 BÀI) */}
      {(mode === 'library' || mode === 'reading') && (
        <section aria-labelledby="sec-reading-units">
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2.5">
                <h2
                  id="sec-reading-units"
                  className={`text-lg font-extrabold tracking-tight sm:text-xl ${
                    isSlate ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  Luyện Đọc hiểu từng bài (<span className="kr-text">읽기 3</span>)
                </h2>
                <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#15803D]">
                  {readingUnits.length} bài
                </span>
              </div>
              <p className="mt-1 text-sm text-[#64748B]">
                Highlight 2 tầng 0px giật chữ · Kéo thả tiêu đề xuyên cột · Nhảy dẫn chứng Spotlight
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: '1-5', label: '1과–5과' },
                  { id: '6-10', label: '6과–10과' },
                  { id: 'unstarted', label: 'Chưa làm' },
                ] as { id: ReadingQuickFilter; label: string }[]
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setReadingFilter(f.id)}
                  className={`kr-text rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    readingFilter === f.id
                      ? 'bg-[#4F46E5] text-white'
                      : isSlate
                        ? 'border border-[#2E3340] bg-[#1E2128] text-slate-300 hover:text-white'
                        : 'border border-[#E5E7EB] bg-white text-[#64748B] hover:border-indigo-300 hover:text-[#0F172A]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredReading.map((unit) => renderStandardCard(unit))}
          </div>
        </section>
      )}

      {/* SECTION 3: LUYỆN NGHE HIỂU TỪNG BÀI (듣기 3 — 10 BÀI) */}
      {(mode === 'library' || mode === 'listening') && (
        <section aria-labelledby="sec-listening-units">
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2.5">
                <h2
                  id="sec-listening-units"
                  className={`text-lg font-extrabold tracking-tight sm:text-xl ${
                    isSlate ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  Luyện Nghe hiểu từng bài (<span className="kr-text">듣기 3</span>)
                </h2>
                <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#B45309]">
                  {listeningUnits.length} bài
                </span>
              </div>
              <p className="mt-1 text-sm text-[#64748B]">
                Phiếu ghi chú & sơ đồ kéo thả · Lời thoại song ngữ Shadowing · Chấm xanh = đã có MP3 gốc
              </p>
            </div>

            <button
              id="btn-section-import-mp3"
              type="button"
              onClick={onOpenImportStudio}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                isSlate
                  ? 'border-[#2E3340] bg-[#1E2128] text-slate-200 hover:border-indigo-400'
                  : 'border-[#E5E7EB] bg-white text-[#334155] shadow-2xs hover:border-indigo-300 hover:text-[#4F46E5]'
              }`}
            >
              <FolderUp className="h-3.5 w-3.5 text-[#4F46E5]" />
              + Nạp thư mục MP3
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {listeningUnits.map((unit) => renderStandardCard(unit))}
          </div>
        </section>
      )}

      {/* Preview Structure Modal */}
      <UnitPreviewModal
        unit={previewTarget?.unit ?? null}
        code={previewTarget?.code ?? ''}
        progress={
          previewTarget ? progressMap[previewTarget.unit.id] : undefined
        }
        onClose={() => setPreviewTarget(null)}
        onStart={onOpenUnit}
      />
    </div>
  );
};
