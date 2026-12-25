import React from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  FileText,
  X,
} from 'lucide-react';
import type { UnitPack, UnitProgress } from '../types';

interface UnitPreviewModalProps {
  unit: UnitPack | null;
  code: string;
  progress?: UnitProgress;
  onClose: () => void;
  onStart: (unit: UnitPack) => void;
}

export const UnitPreviewModal: React.FC<UnitPreviewModalProps> = ({
  unit,
  code,
  progress,
  onClose,
  onStart,
}) => {
  if (!unit) return null;

  const crossCount = unit.questions.filter(
    (q) => q.type === 'cross_pane_match',
  ).length;
  const mcqCount = unit.questions.filter((q) => q.type === 'mcq').length;
  const oxCount = unit.questions.filter((q) => q.type === 'ox').length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <span className="font-mono text-xs font-semibold text-slate-400">
              {code} · {unit.level}
            </span>
            <h3 className="kr-text mt-1 text-base font-bold text-slate-900">
              {unit.titleKr}
            </h3>
            <p className="text-xs text-slate-500">{unit.titleVn}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-slate-50 p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                <Clock className="h-3.5 w-3.5 text-indigo-500" />
                Thời lượng & Quy mô
              </div>
              <div className="mt-1 text-sm font-bold text-slate-900">
                {unit.estimatedMinutes} phút · {unit.questions.length} câu
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                <Award className="h-3.5 w-3.5 text-emerald-600" />
                Điểm cao nhất
              </div>
              <div className="mt-1 text-sm font-bold text-slate-900">
                {progress?.bestScore !== undefined
                  ? `${progress.bestScore}%`
                  : 'Chưa làm'}
              </div>
            </div>
          </div>

          <div className="space-y-2 rounded-xl border border-slate-100 bg-slate-50/60 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <FileText className="h-3.5 w-3.5 text-indigo-600" />
              Cấu trúc dạng câu hỏi trong bài
            </div>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {crossCount > 0 && (
                <li className="flex items-center justify-between">
                  <span>• Kéo thả xuyên cột / Chạm đặt</span>
                  <strong className="font-mono text-slate-900">{crossCount} câu</strong>
                </li>
              )}
              {mcqCount > 0 && (
                <li className="flex items-center justify-between">
                  <span>• Trắc nghiệm ý chính & chi tiết (MCQ)</span>
                  <strong className="font-mono text-slate-900">{mcqCount} câu</strong>
                </li>
              )}
              {oxCount > 0 && (
                <li className="flex items-center justify-between">
                  <span>• Phán đoán Đúng / Sai (O·X)</span>
                  <strong className="font-mono text-slate-900">{oxCount} câu</strong>
                </li>
              )}
              {unit.skill === 'listening' && unit.trackNumber && (
                <li className="flex items-center justify-between border-t border-slate-200/70 pt-1.5">
                  <span>• Audio mặc định</span>
                  <strong className="font-mono text-amber-700">
                    Track {unit.trackNumber}.mp3
                  </strong>
                </li>
              )}
            </ul>
          </div>

          {progress?.status === 'completed' && (
            <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              Bạn đã hoàn thành bài này · Có thể vào ôn lại bất cứ lúc nào.
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-slate-100 bg-slate-50/70 px-5 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-4 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-200/60"
          >
            Đóng
          </button>
          <button
            type="button"
            onClick={() => {
              onStart(unit);
              onClose();
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#4F46E5] px-5 py-2 text-xs font-semibold text-white hover:bg-[#4338CA]"
          >
            {unit.isMockExam ? 'Vào thi ngay' : 'Luyện tập ngay'}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
