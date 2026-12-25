import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Crown,
  FileText,
  Lock,
  Sparkles,
  X,
} from 'lucide-react';
import type { GrammarUnitPack, UnitPack, UnitProgress } from '../types';

export type ExamStartTarget =
  | { kind: 'unit'; unit: UnitPack; code: string; isLocked: boolean }
  | { kind: 'grammar'; pack: GrammarUnitPack; code: string; isLocked: boolean };

interface ExamStartModalProps {
  target: ExamStartTarget | null;
  progress?: UnitProgress;
  onClose: () => void;
  onStartUnit: (unit: UnitPack) => void;
  onStartGrammar: (pack: GrammarUnitPack) => void;
  onRequestVipUnlock: (title: string) => void;
}

export const ExamStartModal: React.FC<ExamStartModalProps> = ({
  target,
  progress,
  onClose,
  onStartUnit,
  onStartGrammar,
  onRequestVipUnlock,
}) => {
  if (!target) return null;

  const isUnit = target.kind === 'unit';
  const unit = isUnit ? target.unit : null;
  const grammarPack = !isUnit ? target.pack : null;

  const titleKr =
    (isUnit ? unit?.titleKr : grammarPack?.titleKr) || 'Bài luyện Kyunghee 3';
  const titleVn =
    (isUnit ? unit?.titleVn : grammarPack?.titleVn) || 'Phòng luyện thực chiến';
  const level = (isUnit ? unit?.level : undefined) || 'Kyunghee 3';
  const estimatedMinutes =
    (isUnit ? unit?.estimatedMinutes : grammarPack?.estimatedMinutes) ?? 15;
  const isMockExam = Boolean(
    isUnit ? unit?.isMockExam : grammarPack?.isMockExam,
  );

  const unitQuestions = Array.isArray(unit?.questions) ? unit.questions : [];
  const grammarQuestions = Array.isArray(grammarPack?.questions)
    ? grammarPack.questions
    : [];
  const totalQuestions = isUnit ? unitQuestions.length : grammarQuestions.length;

  const crossCount = isUnit
    ? unitQuestions.filter((q) => q?.type === 'cross_pane_match').length
    : Array.isArray(grammarPack?.contextBlanks)
      ? grammarPack.contextBlanks.length
      : 0;
  const mcqCount = isUnit
    ? unitQuestions.filter((q) => q?.type === 'mcq').length
    : grammarQuestions.length;
  const oxCount = isUnit
    ? unitQuestions.filter((q) => q?.type === 'ox').length
    : 0;

  const handleConfirm = () => {
    if (target.isLocked) {
      onClose();
      onRequestVipUnlock(`${titleKr} (${target.code})`);
      return;
    }
    if (isUnit && unit) {
      onClose();
      onStartUnit(unit);
    } else if (!isUnit && grammarPack) {
      onClose();
      onStartGrammar(grammarPack);
    }
  };

  return (
    <div
      id="exam-start-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-slate-100 bg-gradient-to-r from-[#F8F9FC] via-white to-indigo-50/40 px-5 py-4">
          <div className="min-w-0 pr-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-xs font-bold text-[#4F46E5]">
                {target.code || 'KH3'}
              </span>
              <span className="text-slate-300">·</span>
              <span className="text-xs font-medium text-slate-500">{level}</span>
              {target.isLocked ? (
                <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800">
                  <Crown className="h-2.5 w-2.5 text-amber-600" />
                  VIP
                </span>
              ) : (
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                  SẴN SÀNG
                </span>
              )}
            </div>
            <h3 className="kr-text mt-1 text-base font-extrabold text-slate-900">
              {titleKr}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">{titleVn}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#F8F9FC] p-3 ring-1 ring-slate-100">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                <Clock className="h-3.5 w-3.5 text-[#4F46E5]" />
                Thời lượng & Quy mô
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-slate-900">
                {estimatedMinutes} phút · {totalQuestions} câu
              </div>
            </div>

            <div className="rounded-xl bg-[#F8F9FC] p-3 ring-1 ring-slate-100">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                <Award className="h-3.5 w-3.5 text-emerald-600" />
                Điểm cao nhất
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-slate-900">
                {progress?.bestScore !== undefined
                  ? `${progress.bestScore}%`
                  : 'Chưa làm'}
              </div>
            </div>
          </div>

          <div className="space-y-2 rounded-xl border border-slate-100 bg-slate-50/60 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <FileText className="h-3.5 w-3.5 text-[#4F46E5]" />
              Cấu trúc phòng thi thực chiến
            </div>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {crossCount > 0 && (
                <li className="flex items-center justify-between">
                  <span>
                    • {isUnit ? 'Kéo thả xuyên cột / Chạm đặt' : 'Ô trống tương tác [ ㉠ ] [ ㉡ ]'}
                  </span>
                  <strong className="font-mono text-slate-900">{crossCount} mục</strong>
                </li>
              )}
              {mcqCount > 0 && (
                <li className="flex items-center justify-between">
                  <span>
                    • {isUnit ? 'Trắc nghiệm ý chính & chi tiết (MCQ)' : 'Câu hỏi Ngữ pháp & Hội thoại'}
                  </span>
                  <strong className="font-mono text-slate-900">{mcqCount} câu</strong>
                </li>
              )}
              {oxCount > 0 && (
                <li className="flex items-center justify-between">
                  <span>• Phán đoán Đúng / Sai (O·X)</span>
                  <strong className="font-mono text-slate-900">{oxCount} câu</strong>
                </li>
              )}
              {isUnit && unit?.skill === 'listening' && unit?.trackNumber && (
                <li className="flex items-center justify-between border-t border-slate-200/70 pt-1.5">
                  <span>• Audio mặc định</span>
                  <strong className="font-mono text-amber-700">
                    Track {unit.trackNumber}.mp3
                  </strong>
                </li>
              )}
              {!isUnit && Array.isArray(grammarPack?.patterns) && grammarPack.patterns.length > 0 && (
                <li className="flex items-center justify-between border-t border-slate-200/70 pt-1.5">
                  <span>• Cấu trúc trọng tâm</span>
                  <strong className="font-mono text-purple-700">
                    {grammarPack.patterns.length} mẫu câu
                  </strong>
                </li>
              )}
            </ul>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-indigo-50/70 px-3 py-2 text-[11px] font-medium text-indigo-800">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#4F46E5]" />
            <span>
              Tích hợp thanh kéo 2 cột · Highlight 2 tầng 0px giật chữ · Giải thích 4 lớp & Quiz Từ vựng cuối bài.
            </span>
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
          <motion.button
            whileTap={{ scale: 0.97 }}
            id="btn-confirm-start-exam"
            type="button"
            onClick={handleConfirm}
            className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold text-white shadow-xs transition-colors ${
              target.isLocked
                ? 'bg-amber-500 hover:bg-amber-600'
                : 'bg-[#4F46E5] hover:bg-[#4338CA]'
            }`}
          >
            {target.isLocked ? (
              <>
                <Lock className="h-3.5 w-3.5" />
                <span>Mở khóa VIP ngay</span>
              </>
            ) : (
              <>
                <span>{isMockExam ? 'Vào Phòng Thi ngay' : 'Bắt đầu luyện tập'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </>
            )}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};
