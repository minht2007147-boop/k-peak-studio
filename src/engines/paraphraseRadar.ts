import type { ParaphrasePair } from '../types';

/**
 * Curated Korean Synonym & Paraphrase Radar (유의어 / 표현 변환) bank
 * tailored to Kyunghee 3 Reading, Listening, Bonus Extended, TOPIK II, and Mock Exams.
 */
const UNIT_PARAPHRASE_BANK: Record<number, ParaphrasePair[]> = {
  1: [
    {
      questionPhrase: '말수가 적다 / 조용하다',
      passagePhrase: '내성적인 편이다 · 차분하다',
      noteVn: 'Biến đổi miêu tả tính cách: "ít nói" → "thuộc tuýp hướng nội, điềm đạm".',
    },
    {
      questionPhrase: '말보다 태도가 중요하다',
      passagePhrase: '비언어적 신호(표정·목소리 톤)가 좌우한다',
      noteVn: 'Đề thi thường thay từ khóa cụ thể (biểu cảm, giọng nói) bằng cụm khái quát "thái độ/tín hiệu phi ngôn ngữ".',
    },
    {
      questionPhrase: '신뢰를 얻는 비결',
      passagePhrase: '작은 약속을 꼼꼼하게 지키고 배려하다',
      noteVn: 'Chuyển từ danh từ hóa (신뢰를 얻다) sang hành động cụ thể trong đoạn văn.',
    },
  ],
  2: [
    {
      questionPhrase: '지나치게 큰 목표',
      passagePhrase: '거창한 계획',
      noteVn: 'Đồng nghĩa trực tiếp trong bài Đọc 2과: 지나치게 크다 = 거창하다 (quá to tát).',
    },
    {
      questionPhrase: '부담 없는 작은 실천',
      passagePhrase: '사소한 행동이라도 매일 반복하다',
      noteVn: 'Cụm "thực hành nhỏ không áp lực" tương đương với "lặp lại hành động nhỏ nhặt mỗi ngày".',
    },
  ],
  3: [
    {
      questionPhrase: '함께 정을 나누는 문화',
      passagePhrase: '반찬과 찌개를 가운데 두고 같이 먹다',
      noteVn: 'Cụ thể hóa nét văn hóa cộng đồng (공동체 정신) qua hành động chia sẻ món ăn.',
    },
    {
      questionPhrase: '위생과 배려를 함께 고려하다',
      passagePhrase: '개인 접시를 쓰는 문화가 확산되다',
      noteVn: 'Paraphrase xu hướng hiện đại: dùng đĩa riêng = đảm bảo vệ sinh và chu đáo.',
    },
  ],
  4: [
    {
      questionPhrase: '건강이 나빠지기 쉽다',
      passagePhrase: '면역력이 떨어져 각종 질병에 걸리기 쉽다',
      noteVn: 'Thay thế cụm phổ thông "sức khỏe yếu đi" bằng thuật ngữ "suy giảm miễn dịch".',
    },
    {
      questionPhrase: '깊은 잠을 자는 방법',
      passagePhrase: '숙면에 큰 도움이 되다 (스마트폰 멀리하기)',
      noteVn: '깊은 잠 (giấc ngủ sâu) = 숙면 (Hán Hàn, rất hay gặp ở câu hỏi trắc nghiệm).',
    },
  ],
  5: [
    {
      questionPhrase: '지역 사회에 보탬이 되다',
      passagePhrase: '현지 주민의 민박집·전통 시장을 이용해 지역 경제에 기여하다',
      noteVn: '보탬이 되다 (giúp ích) ↔ 기여하다 / 도움이 되다 (đóng góp).',
    },
    {
      questionPhrase: '환경을 지키는 여행',
      passagePhrase: '일회용품을 줄이고 대중교통을 이용하다',
      noteVn: 'Paraphrase du lịch xanh qua 2 hành động giảm đồ 1 lần và đi phương tiện công cộng.',
    },
  ],
  6: [
    {
      questionPhrase: '정해진 시간에 똑같이 출퇴근하다',
      passagePhrase: '9시 출근 6시 퇴근이라는 획일적인 근무 형태',
      noteVn: '똑같다 (giống hệt nhau) ↔ 획일적이다 (rập khuôn, đồng loạt).',
    },
    {
      questionPhrase: '업무 효율을 높이다',
      passagePhrase: '집중도가 높은 시간에 일해 생산성을 높이다',
      noteVn: '업무 효율 (hiệu suất công việc) ↔ 생산성 (năng suất).',
    },
  ],
  7: [
    {
      questionPhrase: '가격 외의 의미를 보고 구매하다',
      passagePhrase: '친환경·윤리적 생산을 따지는 가치 소비',
      noteVn: 'Giải nghĩa thuật ngữ "tiêu dùng giá trị" (가치 소비) bằng mệnh đề mô tả.',
    },
    {
      questionPhrase: '충동구매를 줄이는 습관',
      passagePhrase: '장바구니에 담은 뒤 하루 이상 고민하고 결제하다',
      noteVn: 'Hành vi "suy nghĩ hơn 1 ngày" tương ứng mục đích "ngăn mua sắm bốc đồng".',
    },
  ],
  8: [
    {
      questionPhrase: '상대를 탓하는 말투',
      passagePhrase: '비난하는 듯한 너-전달법',
      noteVn: '탓하다 (đổ lỗi) ↔ 비난하다 (chỉ trích) — cặp từ trọng tâm 8과.',
    },
    {
      questionPhrase: '자신의 감정을 솔직히 전하다',
      passagePhrase: '내 마음을 주어로 표현하는 나-전달법',
      noteVn: 'Mô tả cơ chế của "Thông điệp Tôi" (나-전달법) trong giao tiếp giải quyết hiểu lầm.',
    },
  ],
  9: [
    {
      questionPhrase: '디지털 기기에서 잠시 벗어나다',
      passagePhrase: '하루 일정 시간 전자 기기를 멀리하는 디지털 디톡스',
      noteVn: '벗어나다 (thoát khỏi) ↔ 멀리하다 (tránh xa).',
    },
    {
      questionPhrase: '정보 과잉으로 인한 피로',
      passagePhrase: '끊임없는 알림과 넘쳐나는 정보 속 뇌의 피로감',
      noteVn: 'Danh từ hóa cụm miêu tả trong bài gốc thành cụm Hán Hàn "정보 과잉".',
    },
  ],
  10: [
    {
      questionPhrase: '실패를 두려워하지 않는 도전',
      passagePhrase: '시행착오는 시간 낭비가 아니라 값진 자산이다',
      noteVn: '실패 (thất bại) được diễn đạt tích cực thành 시행착오 (thử và sai) & 값진 자산 (tài sản quý).',
    },
    {
      questionPhrase: '단계적으로 꿈을 이루다',
      passagePhrase: '장기적인 꿈을 구체적인 단기 목표로 나누어 실천하다',
      noteVn: '단계적으로 (theo từng bước) ↔ 단기 목표로 나누어 (chia thành mục tiêu ngắn hạn).',
    },
  ],
};

/**
 * Returns relevant Korean Synonym / Paraphrase Radar pairs for a given question.
 */
export function getParaphrasePairsForQuestion(params: {
  unitNumber: number;
  questionNumber: number;
  explicitPairs?: ParaphrasePair[];
  evidenceKr?: string;
}): ParaphrasePair[] {
  if (Array.isArray(params.explicitPairs) && params.explicitPairs.length > 0) {
    return params.explicitPairs;
  }

  const normalizedUnit =
    params.unitNumber >= 1 && params.unitNumber <= 10
      ? params.unitNumber
      : ((params.questionNumber - 1) % 10) + 1;

  const unitPool = UNIT_PARAPHRASE_BANK[normalizedUnit] ?? UNIT_PARAPHRASE_BANK[1];
  if (!unitPool || unitPool.length === 0) return [];

  // Pick 1–2 most relevant pairs deterministically by question number
  const primary = unitPool[(params.questionNumber - 1) % unitPool.length];
  const secondary =
    unitPool.length > 1
      ? unitPool[params.questionNumber % unitPool.length]
      : null;

  return secondary && secondary !== primary ? [primary, secondary] : [primary];
}
