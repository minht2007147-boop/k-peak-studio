import type { GrammarQuestion, QuestionTypeStat, UnitQuestion } from '../types';

export interface GradeConversionResult {
  score10: string;
  letterGrade: 'A+' | 'A' | 'B+' | 'B' | 'C+' | 'Cần ôn thêm';
  letterColorClass: string;
  topikEstimate: string;
  encouragementVn: string;
}

/**
 * Converts a percentage score (0–100) into Korean University 10-point & Letter Grade
 * and estimates equivalent TOPIK II proficiency for Kyunghee 3 level.
 */
export function convertScoreToUniversityAndTopik(
  scorePercent: number,
): GradeConversionResult {
  const clamped = Math.max(0, Math.min(100, scorePercent));
  const raw10 = Math.round(clamped) / 10;
  const score10 = raw10.toFixed(1);

  if (raw10 >= 9.0) {
    return {
      score10,
      letterGrade: 'A+',
      letterColorClass:
        'bg-gradient-to-r from-[#FDE68A] via-[#F59E0B] to-[#D97706] text-[#451A03]',
      topikEstimate: 'TOPIK II Cấp 4 vững',
      encouragementVn: 'Phong độ xuất sắc! Đạt chuẩn điểm A+ học phần Kyunghee 3.',
    };
  }
  if (raw10 >= 8.5) {
    return {
      score10,
      letterGrade: 'A',
      letterColorClass: 'bg-emerald-600 text-white',
      topikEstimate: 'TOPIK II Cấp 4 cận dưới',
      encouragementVn: 'Rất chắc tay! Chỉ cần tinh chỉnh thêm vài câu bẫy là chạm A+.',
    };
  }
  if (raw10 >= 8.0) {
    return {
      score10,
      letterGrade: 'B+',
      letterColorClass: 'bg-[#4F46E5] text-white',
      topikEstimate: 'TOPIK II Cấp 3 cận trên',
      encouragementVn: 'Nền tảng tốt! Ôn lại phần Radar Đồng nghĩa để bứt phá lên A.',
    };
  }
  if (raw10 >= 7.0) {
    return {
      score10,
      letterGrade: 'B',
      letterColorClass: 'bg-sky-600 text-white',
      topikEstimate: 'TOPIK II Cấp 3 ổn định',
      encouragementVn: 'Đạt chuẩn an toàn! Hãy dùng chế độ Làm lại câu sai để chốt điểm.',
    };
  }
  if (raw10 >= 6.5) {
    return {
      score10,
      letterGrade: 'C+',
      letterColorClass: 'bg-amber-500 text-white',
      topikEstimate: 'TOPIK II Cấp 3 cơ bản',
      encouragementVn: 'Cần củng cố từ vựng & cặp ngữ pháp dễ nhầm của bài này.',
    };
  }
  return {
    score10,
    letterGrade: 'Cần ôn thêm',
    letterColorClass: 'bg-rose-600 text-white',
    topikEstimate: 'TOPIK I–II chuyển tiếp',
    encouragementVn: 'Hãy xem kỹ Bản dịch song ngữ bên dưới và chạy Mini-Quiz từ vựng nhé!',
  };
}

export const ALL_AXIS3_QUESTION_TYPES = [
  'Kéo thả Tiêu đề',
  'Điền chỗ trống (㉠/㉡)',
  'Đúng/Sai (O/X)',
  'Hoàn thành hội thoại',
  'Ma trận',
  'Sơ đồ / Bảng',
  'Chọn ý chính',
  'Tìm lỗi sai Ngữ pháp',
] as const;

export function classifyUnitQuestionTag(
  q: UnitQuestion,
  skill: 'reading' | 'listening',
): string {
  if (q.type === 'cross_pane_match') {
    return skill === 'listening' ? 'Sơ đồ / Bảng' : 'Kéo thả Tiêu đề';
  }
  if (q.type === 'ox') return 'Đúng/Sai (O/X)';
  if (q.type === 'matrix') return 'Ma trận';
  if (q.type === 'inline_input' || q.type === 'flow_chart') {
    return 'Điền chỗ trống (㉠/㉡)';
  }
  if (q.type === 'diagram_label' || q.type === 'summary_drag') {
    return 'Sơ đồ / Bảng';
  }
  if (skill === 'listening') return 'Hoàn thành hội thoại';
  if (
    q.promptKr.includes('㉠') ||
    q.promptKr.includes('빈칸') ||
    q.promptKr.includes('(   )')
  ) {
    return 'Điền chỗ trống (㉠/㉡)';
  }
  return 'Chọn ý chính';
}

export function classifyGrammarQuestionTag(q: GrammarQuestion): string {
  if (q.category === 'error_spot') return 'Tìm lỗi sai Ngữ pháp';
  if (q.category === 'dialogue') return 'Hoàn thành hội thoại';
  if (q.category === 'cross_pane_match') return 'Điền chỗ trống (㉠/㉡)';
  if (q.category === 'combine') return 'Chọn ý chính';
  return 'Điền chỗ trống (㉠/㉡)';
}

export function isWeakQuestionType(
  stats: Record<string, QuestionTypeStat>,
  tag: string,
): boolean {
  const s = stats[tag];
  if (!s || s.total < 2) return false;
  const pct = (s.correct / s.total) * 100;
  return pct < 65;
}
