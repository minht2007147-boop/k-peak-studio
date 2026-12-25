import { GRAMMAR_PATTERNS } from '../data/grammarData';
import { getVocabForUnit } from '../data/unitVocabData';
import type {
  DetailedExplanation,
  GrammarQuestion,
  UnitQuestion,
} from '../types';

/**
 * Generates a structured 4-Layer Deep Vietnamese Explanation for any Reading,
 * Listening, or Grammar question so 100% of answers have:
 * 1. Why the correct answer is RIGHT
 * 2. Distractor elimination for EVERY wrong option
 * 3. Quick grammar formula / memory tip
 * 4. Full translation & high-value expressions with 1-click + Lưu SRS
 */
export function buildFourLayerExplanation(opts: {
  question: UnitQuestion | GrammarQuestion;
  unitNumber: number;
  evidenceKr?: string;
  evidenceVn?: string;
}): DetailedExplanation {
  const { question, unitNumber, evidenceKr, evidenceVn } = opts;

  if ('detailedExplanation' in question && question.detailedExplanation) {
    return question.detailedExplanation;
  }

  const wrongOptions = question.options.filter(
    (o) => o.key !== question.correctKey,
  );

  // Layer 2: Specific distractor elimination per wrong option
  const distractorAnalysis = wrongOptions.map((opt) => {
    const txt = opt.text;
    let reason = `Không khớp với ngữ cảnh/thông tin trực tiếp trong bài.`;

    if (txt.includes('느라고')) {
      reason = `Bẫy ngữ pháp "-느라고": chỉ dùng khi cùng chủ ngữ và không chia quá khứ (-했느라고 là sai), hoặc không hợp sắc thái tích cực.`;
    } else if (txt.includes('덕분에')) {
      reason = `Bẫy sắc thái "덕분에": chỉ dùng cho nguyên nhân mang lại kết quả TỐT, không dùng khi vế sau tiêu cực.`;
    } else if (txt.includes('탓에')) {
      reason = `Bẫy sắc thái "탓에": chỉ dùng cho nguyên nhân gây ra kết quả XẤU/bất lợi.`;
    } else if (txt.includes('바람에')) {
      reason = `Bẫy "-는 바람에": chỉ dùng cho sự cố đột ngột gây kết quả bất lợi đã xảy ra ở thì quá khứ.`;
    } else if (txt.includes('편이') || txt.includes('편에')) {
      reason = `Sai loại từ hoặc sắc thái mềm mại của "-(으)ㄴ/는 편이다" (không phù hợp với câu khẳng định nguyên nhân/sự kiện).`;
    } else if (txt.includes('채로')) {
      reason = `Bẫy "-(으)ㄴ 채로": diễn tả giữ nguyên trạng thái hành động trước, không mang nghĩa nguyên nhân hay tương phản.`;
    } else if (txt.includes('더라도')) {
      reason = `Bẫy "-더라도": mang nghĩa nhượng bộ ("dù cho..."), làm ngược logic nguyên nhân–kết quả của câu.`;
    } else if (txt.includes('ㄹ까 봐')) {
      reason = `Bẫy "-(으)ㄹ까 봐": diễn tả sự lo lắng điều xấu chưa xảy ra, không khớp logic câu này.`;
    } else if (txt.includes('O (') || txt.includes('X (')) {
      reason = `Ngược với thông tin xác thực trong câu dẫn chứng gốc của bài.`;
    } else if (opt.key === 'iii' || opt.key === 'iv' || opt.key === 'c' || opt.key === 'd') {
      reason = `Phương án nhiễu đưa chi tiết ngoài phạm vi đoạn văn hoặc đánh tráo trọng tâm chính.`;
    } else {
      reason = `Chưa phản ánh đúng chi tiết cốt lõi hoặc đảo ngược quan hệ ý nghĩa so với câu gốc.`;
    }

    return { key: opt.key, reason };
  });

  // Layer 3: Formula / Memory tip matched to unit grammar
  const matchingPattern =
    GRAMMAR_PATTERNS.find(
      (p) =>
        question.explanationVn.includes(p.pattern.split(' ')[0].replace(/A\/V|V|A|N/, '')) ||
        p.unitNumber === unitNumber,
    ) || GRAMMAR_PATTERNS[0];

  const formulaTip =
    ('formulaTip' in question && question.formulaTip) ||
    `${matchingPattern.pattern}: ${matchingPattern.meaning}. Lưu ý: ${matchingPattern.confusePair}`;

  // Layer 4: Full translation + 2 high-value SRS phrases from this unit
  const unitVocabs = getVocabForUnit(unitNumber);
  const keyPhrases = unitVocabs.slice(0, 2).map((v) => ({
    kr: v.kr,
    vn: v.vn,
    context: v.exampleKr,
  }));

  const fullTranslation =
    ('fullTranslation' in question && question.fullTranslation) ||
    evidenceVn ||
    (evidenceKr
      ? `Câu gốc trọng tâm: "${evidenceKr}" — ${question.explanationVn}`
      : `${question.promptVn || question.explanationVn}`);

  return {
    whyCorrect: question.explanationVn,
    distractorAnalysis,
    formulaTip,
    fullTranslation,
    keyPhrases,
  };
}
