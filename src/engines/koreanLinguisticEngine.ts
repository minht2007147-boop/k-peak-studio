import { GRAMMAR_PATTERNS } from '../data/grammarData';
import { READING_SENTENCE_VN_MAP } from '../data/readingTranslationsMap';
import type {
  GrammarXRayItem,
  PronunciationTip,
  UnitParagraph,
  UnitParagraphSentence,
  UnitQuestion,
} from '../types';

/**
 * Curated Korean Phonological Assimilation / Tensification / Palatalization / Aspiration Dictionary
 * covering Kyunghee 3 Reading, Listening, TOPIK II, and Bonus passages.
 */
const KOREAN_PRONUNCIATION_DICT: PronunciationTip[] = [
  { word: '첫인상', phonetic: '[처딘상]', ruleVn: 'Nối âm ㅅ/ㄷ qua nguyên âm: 첫인상 → [처딘상]' },
  { word: '심리학', phonetic: '[심니학]', ruleVn: 'Biến âm mũi hóa ㅁ + ㄹ → [ㅁ + ㄴ]' },
  { word: '독립', phonetic: '[동닙]', ruleVn: 'Biến âm mũi hóa ㄱ + ㄹ → [ㅇ + ㄴ]' },
  { word: '협력', phonetic: '[혐녁]', ruleVn: 'Biến âm mũi hóa ㅂ + ㄹ → [ㅁ + ㄴ]' },
  { word: '국물', phonetic: '[궁물]', ruleVn: 'Biến âm mũi hóa ㄱ + ㅁ → [ㅇ + ㅁ]' },
  { word: '학년', phonetic: '[항년]', ruleVn: 'Biến âm mũi hóa ㄱ + ㄴ → [ㅇ + ㄴ]' },
  { word: '법률', phonetic: '[범뉼]', ruleVn: 'Biến âm mũi hóa ㅂ + ㄹ → [ㅁ + ㄴ]' },
  { word: '합리적', phonetic: '[함니적]', ruleVn: 'Biến âm mũi hóa ㅂ + ㄹ → [ㅁ + ㄴ]' },
  { word: '숙면', phonetic: '[숭면]', ruleVn: 'Biến âm mũi hóa ㄱ + ㅁ → [ㅇ + ㅁ]' },
  { word: '면역력', phonetic: '[며녕녁]', ruleVn: 'Nối âm + Mũi hóa ㄱ + ㄹ → [며녕녁]' },
  { word: '집중력', phonetic: '[집쭝녁]', ruleVn: 'Căng âm + Mũi hóa ㄱ + ㄹ → [집쭝녁]' },
  { word: '생산성', phonetic: '[생산썽]', ruleVn: 'Căng âm hóa (경음화) → [생산썽]' },
  { word: '습관', phonetic: '[습꽌]', ruleVn: 'Căng âm hóa ㅂ + ㄱ → [습꽌]' },
  { word: '결정', phonetic: '[결쩡]', ruleVn: 'Căng âm hóa sau ㄹ → [결쩡]' },
  { word: '결심', phonetic: '[결씸]', ruleVn: 'Căng âm hóa sau ㄹ → [결씸]' },
  { word: '필수적', phonetic: '[필쑤적]', ruleVn: 'Căng âm hóa sau ㄹ → [필쑤적]' },
  { word: '효과', phonetic: '[효꽈]', ruleVn: 'Căng âm hóa danh từ Hán Hàn → [효꽈]' },
  { word: '적극적', phonetic: '[적끅쩍]', ruleVn: 'Căng âm hóa ㄱ + ㄱ/ㅈ → [적끅쩍]' },
  { word: '성격', phonetic: '[성껵]', ruleVn: 'Căng âm hóa → [성껵]' },
  { word: '식사', phonetic: '[식싸]', ruleVn: 'Căng âm hóa ㄱ + ㅅ → [식싸]' },
  { word: '숟가락', phonetic: '[숟까락]', ruleVn: 'Căng âm hóa ㄷ + ㄱ → [숟까락]' },
  { word: '밥그릇', phonetic: '[밥끄륻]', ruleVn: 'Căng âm hóa ㅂ + ㄱ → [밥끄륻]' },
  { word: '직장', phonetic: '[직짱]', ruleVn: 'Căng âm hóa ㄱ + ㅈ → [직짱]' },
  { word: '일석이조', phonetic: '[일써기조]', ruleVn: 'Căng âm + nối âm → [일써기조]' },
  { word: '갈등', phonetic: '[갈뜽]', ruleVn: 'Căng âm hóa sau ㄹ → [갈뜽]' },
  { word: '발전', phonetic: '[발쩐]', ruleVn: 'Căng âm hóa sau ㄹ → [발쩐]' },
  { word: '독서', phonetic: '[독써]', ruleVn: 'Căng âm hóa ㄱ + ㅅ → [독써]' },
  { word: '속도', phonetic: '[속또]', ruleVn: 'Căng âm hóa ㄱ + ㄷ → [속또]' },
  { word: '약속', phonetic: '[약쏙]', ruleVn: 'Căng âm hóa ㄱ + ㅅ → [약쏙]' },
  { word: '작성', phonetic: '[작썽]', ruleVn: 'Căng âm hóa ㄱ + ㅅ → [작썽]' },
  { word: '대학생', phonetic: '[대학쌩]', ruleVn: 'Căng âm hóa ㄱ + ㅅ → [대학쌩]' },
  { word: '분리배출', phonetic: '[불리배출]', ruleVn: 'Lưu âm hóa ㄴ + ㄹ → [ㄹ + ㄹ]' },
  { word: '연락', phonetic: '[열락]', ruleVn: 'Lưu âm hóa ㄴ + ㄹ → [ㄹ + ㄹ]' },
  { word: '천리', phonetic: '[철리]', ruleVn: 'Lưu âm hóa ㄴ + ㄹ → [ㄹ + ㄹ]' },
  { word: '같이', phonetic: '[가치]', ruleVn: 'Vòm hóa (구개음화) ㅌ + 이 → [치]' },
  { word: '굳이', phonetic: '[구지]', ruleVn: 'Vòm hóa (구개음화) ㄷ + 이 → [지]' },
  { word: '부딪혀', phonetic: '[부디쳐]', ruleVn: 'Bật hơi + Vòm hóa ㄷ+히 → [치]' },
  { word: '역할', phonetic: '[여칼]', ruleVn: 'Bật hơi hóa ㄱ + ㅎ → [ㅋ]' },
  { word: '입학', phonetic: '[이팍]', ruleVn: 'Bật hơi hóa ㅂ + ㅎ → [ㅍ]' },
  { word: '축하', phonetic: '[추카]', ruleVn: 'Bật hơi hóa ㄱ + ㅎ → [ㅋ]' },
  { word: '백화점', phonetic: '[배콰점]', ruleVn: 'Bật hơi hóa ㄱ + ㅎ → [ㅋ]' },
  { word: '익숙해', phonetic: '[익쑤캐]', ruleVn: 'Căng âm + Bật hơi ㄱ + ㅎ → [ㅋ]' },
  { word: '복잡하', phonetic: '[복짜파]', ruleVn: 'Căng âm + Bật hơi ㅂ + ㅎ → [ㅍ]' },
  { word: '솔직하', phonetic: '[솔찌카]', ruleVn: 'Căng âm + Bật hơi ㄱ + ㅎ → [ㅋ]' },
  { word: '못하', phonetic: '[모타]', ruleVn: 'Bật hơi hóa ㅅ(ㄷ) + ㅎ → [ㅌ]' },
  { word: '쌓여', phonetic: '[싸여]', ruleVn: 'Giản lược ㅎ trước nguyên âm → [싸여]' },
  { word: '좋아', phonetic: '[조아]', ruleVn: 'Giản lược ㅎ trước nguyên âm → [조아]' },
  { word: '많아', phonetic: '[마나]', ruleVn: 'Giản lược ㅎ + nối ㄴ → [마나]' },
  { word: '값진', phonetic: '[갑찐]', ruleVn: 'Giản lược phụ âm kép ㅄ → [ㅂ] + căng âm' },
];

interface GrammarMatcherRule {
  regex: RegExp;
  pattern: string;
  meaningVn: string;
  conjugation: string;
  confuseNote: string;
}

const GRAMMAR_XRAY_RULES: GrammarMatcherRule[] = [
  {
    regex: /[가-힣]+(?:은|ㄴ|는)\s*편이[가-힣]*/g,
    pattern: '-(으)ㄴ/는 편이다',
    meaningVn: 'Thuộc tuýp / thuộc diện / khá là...',
    conjugation: 'A-(으)ㄴ 편이다 · V-는 편이다',
    confuseNote: 'Tránh dùng chung với phó từ tuyệt đối như 너무 / 아주 / 전혀.',
  },
  {
    regex: /[가-힣]+기\s*마련이[가-힣]*/g,
    pattern: '-기 마련이다',
    meaningVn: 'Đương nhiên / tất yếu là (theo quy luật tự nhiên)',
    conjugation: 'V/A + -기 마련이다',
    confuseNote: 'Khác -(으)ㄹ 수밖에 없다 (không còn lựa chọn nào khác do hoàn cảnh ép buộc).',
  },
  {
    regex: /[가-힣]+느라고?/g,
    pattern: '-느라고',
    meaningVn: 'Vì mải làm gì nên... (dẫn tới hệ quả không mong muốn)',
    conjugation: 'V + -느라고 (2 vế cùng chủ ngữ)',
    confuseNote: 'Tuyệt đối không gắn với tính từ (예: 바쁘느라고 ✕ → 바빠서 ○).',
  },
  {
    regex: /[가-힣]+(?:은|ㄴ|는)\s*탓에/g,
    pattern: '-(으)ㄴ/는 탓에',
    meaningVn: 'Tại vì / do... (dẫn tới kết quả tiêu cực)',
    conjugation: 'N 탓에 · V-(으)ㄴ/는 탓에 · A-(으)ㄴ 탓에',
    confuseNote: 'Đối lập sắc thái hoàn toàn với 덕분에 (nhờ vào... kết quả tốt).',
  },
  {
    regex: /[가-힣]+\s*덕분에/g,
    pattern: 'N / -(으)ㄴ 덕분에',
    meaningVn: 'Nhờ có... (dẫn tới kết quả tích cực)',
    conjugation: 'N 덕분에 · V-(으)ㄴ 덕분에',
    confuseNote: 'Chỉ dùng khi vế sau mang kết quả tốt đẹp, biết ơn.',
  },
  {
    regex: /[가-힣]+(?:을|ㄹ)\s*뿐만\s*아니라/g,
    pattern: '-(으)ㄹ 뿐만 아니라',
    meaningVn: 'Không những... mà còn...',
    conjugation: 'V/A-(으)ㄹ 뿐만 아니라 · N(일) 뿐만 아니라',
    confuseNote: 'Vế sau thường đi kèm 보조사 도 để nhấn mạnh sự bổ sung.',
  },
  {
    regex: /[가-힣]+(?:은|ㄴ|는)\s*반면에?/g,
    pattern: '-(으)ㄴ/는 반면에',
    meaningVn: 'Ngược lại / trái lại (đối chiếu 2 mặt ưu – nhược)',
    conjugation: 'A-(으)ㄴ 반면에 · V-는 반면에',
    confuseNote: 'Mang tính khách quan, dùng rất nhiều trong văn viết học thuật TOPIK II.',
  },
  {
    regex: /[가-힣]+(?:아|어|여)도/g,
    pattern: '-아/어도',
    meaningVn: 'Dù có... thì vẫn...',
    conjugation: 'V/A + -아/어도 (thường đi với 아무리)',
    confuseNote: 'Nhấn mạnh kết quả vế sau không bị ảnh hưởng bởi điều kiện vế trước.',
  },
  {
    regex: /[가-힣]+더라도/g,
    pattern: '-더라도',
    meaningVn: 'Giả sử cho dù... đi chăng nữa',
    conjugation: 'V/A + -더라도',
    confuseNote: 'Giả định mạnh hơn -아/어도.',
  },
  {
    regex: /[가-힣]+(?:으)?려면/g,
    pattern: '-(으)려면',
    meaningVn: 'Nếu muốn / nếu có ý định làm gì thì...',
    conjugation: 'V + -(으)려면 (= -(으)려고 하면)',
    confuseNote: 'Vế sau thường đi cùng -아야/어야 하다 hoặc -(으)면 좋다.',
  },
  {
    regex: /[가-힣]+다\s*보면/g,
    pattern: '-다 보면',
    meaningVn: 'Cứ kiên trì làm gì rồi sẽ đến lúc...',
    conjugation: 'V + -다 보면',
    confuseNote: 'Diễn tả hành động lặp lại dẫn đến kết quả/phát hiện mới ở vế sau.',
  },
  {
    regex: /[가-힣]+더라고요/g,
    pattern: '-더라고요',
    meaningVn: 'Tôi trực tiếp thấy/trải nghiệm là...',
    conjugation: 'V/A + -더라고요',
    confuseNote: 'Hồi tưởng điều chính người nói chứng kiến (không dùng ngôi 1 làm chủ ngữ hành động có chủ ý).',
  },
  {
    regex: /[가-힣]+(?:을|ㄹ)\s*뻔했[가-힣]*/g,
    pattern: '-(으)ㄹ 뻔했다',
    meaningVn: 'Suýt chút nữa thì đã...',
    conjugation: 'V + -(으)ㄹ 뻔했다 (thường đi với 하마터면)',
    confuseNote: 'Luôn dùng ở quá khứ cho việc suýt xảy ra nhưng thực tế chưa xảy ra.',
  },
  {
    regex: /[가-힣]+기\s*때문에/g,
    pattern: '-기 때문에',
    meaningVn: 'Bởi vì... nên...',
    conjugation: 'V/A + -기 때문에 · N 때문에',
    confuseNote: 'Không dùng trước câu mệnh lệnh (-세요) hay rủ rê (-읍시다).',
  },
  {
    regex: /[가-힣]+기\s*위해(?:서)?/g,
    pattern: '-기 위해(서)',
    meaningVn: 'Để / nhằm mục đích...',
    conjugation: 'V + -기 위해(서) · N을/를 위해(서)',
    confuseNote: 'Dùng trang trọng trong cả văn viết và thuyết trình.',
  },
  {
    regex: /[가-힣]+(?:음|ㅁ)으로써/g,
    pattern: '-(으)ㅁ으로써',
    meaningVn: 'Thông qua việc / bằng cách...',
    conjugation: 'V + -(으)ㅁ으로써 · N(으)로써',
    confuseNote: 'Phân biệt -(으)로써 (phương tiện/cách thức) với -(으)로서 (tư cách/vai trò).',
  },
  {
    regex: /[가-힣]+거든요/g,
    pattern: '-거든요',
    meaningVn: 'Tại vì... đấy mà (giải thích lý do mới cho người nghe)',
    conjugation: 'V/A + -거든요',
    confuseNote: 'Khác -잖아요 (nhắc lý do mà cả người nói lẫn người nghe đều đã biết).',
  },
  {
    regex: /[가-힣]+잖아요/g,
    pattern: '-잖아요',
    meaningVn: 'Chẳng phải là... còn gì (lý do đôi bên cùng biết)',
    conjugation: 'V/A + -잖아요',
    confuseNote: 'Tránh dùng với người bề trên trong bối cảnh quá trang trọng vì dễ tạo cảm giác trách móc.',
  },
  {
    regex: /[가-힣]+곤\s*하[가-힣]*/g,
    pattern: '-곤 하다',
    meaningVn: 'Thường hay (lặp đi lặp lại thói quen)',
    conjugation: 'V + -곤 하다 / -곤 했다',
    confuseNote: 'Chỉ dùng cho hành động lặp lại nhiều lần, không dùng cho thói quen cố định liên tục.',
  },
];

export function getSentenceTranslationVn(
  unitId: string,
  sentence: UnitParagraphSentence,
): string {
  if (sentence.vn) return sentence.vn;
  return READING_SENTENCE_VN_MAP[unitId]?.[sentence.id] || '';
}

export function getParagraphTranslationData(
  unitId: string,
  para: UnitParagraph,
  questions: UnitQuestion[],
): { fullVn: string; evidenceSentencesVn: string[] } {
  const evidenceIds = new Set(
    questions.map((q) => q.evidenceSentenceId).filter(Boolean),
  );

  const sentenceTranslations: string[] = [];
  const evidenceSentencesVn: string[] = [];

  for (const s of para.sentences) {
    const vn = getSentenceTranslationVn(unitId, s);
    if (vn) {
      sentenceTranslations.push(vn);
      if (evidenceIds.has(s.id)) {
        evidenceSentencesVn.push(vn);
      }
    }
  }

  if (para.paragraphTranslationVn) {
    return {
      fullVn: para.paragraphTranslationVn,
      evidenceSentencesVn:
        para.evidencePhrasesVn && para.evidencePhrasesVn.length > 0
          ? para.evidencePhrasesVn
          : evidenceSentencesVn,
    };
  }

  return {
    fullVn: sentenceTranslations.join(' '),
    evidenceSentencesVn,
  };
}

/**
 * Splits a Korean sentence into clean syntactic reading chunks (" / ") for 끊어 읽기.
 */
export function buildSlashChunkedKorean(
  text: string,
  explicitChunks?: string,
): string {
  if (explicitChunks) return explicitChunks;
  // Insert subtle slash breaks after natural Korean clausal connectors and commas
  return text
    .replace(/,\s+/g, ', / ')
    .replace(
      /(\S+(?:지만|는데|은데|아서|어서|여서|니까|면서|려면|느라고|때문에|덕분에|탓에|반면에|위해|위해서|뿐만 아니라|으로써|더라도))\s+/g,
      '$1 / ',
    );
}

/**
 * Finds all Kyunghee 3 grammar occurrences inside a sentence for Grammar X-Ray.
 */
export function findGrammarXRayMatches(
  text: string,
  explicitItems?: GrammarXRayItem[],
): { start: number; end: number; item: GrammarXRayItem }[] {
  const raw: { start: number; end: number; item: GrammarXRayItem }[] = [];

  if (Array.isArray(explicitItems)) {
    for (const item of explicitItems) {
      if (!item.surface) continue;
      const idx = text.indexOf(item.surface);
      if (idx !== -1) {
        raw.push({ start: idx, end: idx + item.surface.length, item });
      }
    }
  }

  for (const rule of GRAMMAR_XRAY_RULES) {
    rule.regex.lastIndex = 0;
    let m = rule.regex.exec(text);
    while (m) {
      const s = m.index;
      const e = s + m[0].length;
      raw.push({
        start: s,
        end: e,
        item: {
          surface: m[0],
          pattern: rule.pattern,
          meaningVn: rule.meaningVn,
          conjugation: rule.conjugation,
          confuseNote: rule.confuseNote,
        },
      });
      m = rule.regex.exec(text);
    }
  }

  // Also check unit patterns from GRAMMAR_PATTERNS if surface appears
  void GRAMMAR_PATTERNS;

  // Sort and deduplicate overlapping spans
  raw.sort((a, b) => a.start - b.start || b.end - a.end);
  const clean: { start: number; end: number; item: GrammarXRayItem }[] = [];
  let cursor = 0;
  for (const cand of raw) {
    if (cand.start >= cursor) {
      clean.push(cand);
      cursor = cand.end;
    }
  }
  return clean;
}

/**
 * Finds Korean pronunciation assimilation tips appearing inside a sentence.
 */
export function findPronunciationTipsInText(
  text: string,
  explicitTips?: PronunciationTip[],
): PronunciationTip[] {
  const found = new Map<string, PronunciationTip>();
  if (Array.isArray(explicitTips)) {
    explicitTips.forEach((t) => {
      if (text.includes(t.word)) found.set(t.word, t);
    });
  }
  for (const entry of KOREAN_PRONUNCIATION_DICT) {
    if (text.includes(entry.word) && !found.has(entry.word)) {
      found.set(entry.word, entry);
    }
  }
  return Array.from(found.values());
}
