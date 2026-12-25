import type { UnitPack } from '../types';

export const SAMPLE_UNIT_PACK: UnitPack = {
  id: 'kh3-read-03',
  unitNumber: 3,
  titleKr: '기억에 남는 여행과 문화 체험',
  titleVn: 'Chuyến du lịch đáng nhớ và trải nghiệm văn hóa',
  skill: 'reading',
  level: 'Kyunghee 3',
  estimatedMinutes: 10,
  paragraphs: [
    {
      id: 'p1',
      slotBefore: { slotId: 'slot-14', label: '14' },
      sentences: [
        {
          id: 's1',
          text: '낯선 도시를 여행하다 보면 책에서는 배울 수 없는 생생한 문화를 직접 경험하게 됩니다.',
        },
        {
          id: 's2',
          text: '특히 전통 시장을 걸으며 현지 음식을 맛보고 상인들과 인사를 나누는 순간은 오랫동안 소중한 추억으로 기억에 남습니다.',
        },
      ],
    },
  ],
  questions: [
    {
      id: 'r3-q14',
      number: 14,
      type: 'cross_pane_match',
      slotId: 'slot-14',
      promptKr: '문단 [14]에 가장 알맞은 소제목을 연결하세요.',
      promptVn: 'Chọn tiêu đề phụ phù hợp nhất cho đoạn [14].',
      options: [
        { key: 'i', text: '전통 시장 체험이 남기는 생생한 여행의 추억' },
        { key: 'ii', text: '해외여행 경비를 절약하는 항공권 예약 방법' },
      ],
      correctKey: 'i',
      explanationVn:
        'Đoạn văn nhấn mạnh trải nghiệm văn hóa sống động tại chợ truyền thống sẽ trở thành kỷ niệm quý giá đọng lại lâu dài -> chọn (i).',
      evidenceSentenceId: 's2',
    },
  ],
};

export const SAMPLE_UNIT_JSON_STRING = JSON.stringify(SAMPLE_UNIT_PACK, null, 2);
