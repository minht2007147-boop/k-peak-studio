import type { TrackItem } from '../types';

const UNIT_THEMES: { unit: number; themeKr: string; themeVn: string }[] = [
  { unit: 1, themeKr: '첫인상과 성격', themeVn: 'Ấn tượng đầu & Tính cách' },
  { unit: 2, themeKr: '생활 습관과 관리', themeVn: 'Thói quen & Quản lý' },
  { unit: 3, themeKr: '한국 문화와 예절', themeVn: 'Văn hóa & Phong tục' },
  { unit: 4, themeKr: '건강과 식습관', themeVn: 'Sức khỏe & Ăn uống' },
  { unit: 5, themeKr: '여행과 체험', themeVn: 'Du lịch & Trải nghiệm' },
  { unit: 6, themeKr: '직장과 협업', themeVn: 'Công việc & Cộng tác' },
  { unit: 7, themeKr: '합리적 소비', themeVn: 'Tiêu dùng thông minh' },
  { unit: 8, themeKr: '소통과 갈등 해결', themeVn: 'Giao tiếp & Hòa giải' },
  { unit: 9, themeKr: '기술과 디지털 일상', themeVn: 'Công nghệ & Đời sống' },
  { unit: 10, themeKr: '미래 설계와 꿈', themeVn: 'Tương lai & Ước mơ' },
];

const TRACK_SLOTS_PER_UNIT: { section: string; labelKr: string; labelVn: string }[] = [
  { section: '도입', labelKr: '도입 대화 듣기', labelVn: 'Hội thoại mở đầu' },
  { section: '어휘', labelKr: '핵심 어휘 발음 1', labelVn: 'Phát âm từ vựng cốt lõi 1' },
  { section: '어휘', labelKr: '핵심 어휘 발음 2', labelVn: 'Phát âm từ vựng cốt lõi 2' },
  { section: '듣기 1', labelKr: '듣기 1 · 1번 문제', labelVn: 'Luyện nghe 1 · Câu 1' },
  { section: '듣기 1', labelKr: '듣기 1 · 2번 문제', labelVn: 'Luyện nghe 1 · Câu 2' },
  { section: '듣기 1', labelKr: '듣기 1 · 3번 문제', labelVn: 'Luyện nghe 1 · Câu 3' },
  { section: '듣기 2', labelKr: '듣기 2 · 대화 이해 1', labelVn: 'Luyện nghe 2 · Hội thoại 1' },
  { section: '듣기 2', labelKr: '듣기 2 · 대화 이해 2', labelVn: 'Luyện nghe 2 · Hội thoại 2' },
  { section: '듣기 2', labelKr: '듣기 2 · 세부 정보 파악', labelVn: 'Luyện nghe 2 · Nắm chi tiết' },
  { section: '심화', labelKr: '심화 듣기 · 담화 1', labelVn: 'Nghe nâng cao · Đoạn thoại 1' },
  { section: '심화', labelKr: '심화 듣기 · 담화 2', labelVn: 'Nghe nâng cao · Đoạn thoại 2' },
  { section: '받아쓰기', labelKr: '핵심 표현 받아쓰기', labelVn: 'Chép chính tả biểu hiện chính' },
  { section: '발음', labelKr: '연음·경음화 발음 연습', labelVn: 'Luyện nối âm & biến âm' },
  { section: '실전', labelKr: '실전 평가 1 (대화 완성)', labelVn: 'Thực chiến 1 (Hội thoại)' },
  { section: '실전', labelKr: '실전 평가 2 (내용 일치)', labelVn: 'Thực chiến 2 (Khớp nội dung)' },
  { section: '종합', labelKr: '단원 마무리 종합 듣기', labelVn: 'Nghe tổng kết cuối bài' },
];

export const TRACK_CATALOG: TrackItem[] = UNIT_THEMES.flatMap((u, uIdx) =>
  TRACK_SLOTS_PER_UNIT.map((slot, sIdx) => {
    const trackNumber = uIdx * 16 + sIdx + 1;
    return {
      trackNumber,
      unitNumber: u.unit,
      section: slot.section,
      titleKr: `${u.unit}과 · ${slot.labelKr}`,
      titleVn: `${u.themeVn} — ${slot.labelVn}`,
    };
  }),
);
