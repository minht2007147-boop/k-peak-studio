import type { UnitPack } from '../types';

export const EXTRA_READING_TESTS: UnitPack[] = [
  // ===================== EXTRA READING 1 (KH3-R11) =====================
  {
    id: 'kh3-read-11',
    unitNumber: 11,
    titleKr: '한국의 카페 문화와 ‘카공족’',
    titleVn: 'Văn hóa quán cà phê Hàn Quốc & trào lưu học bài tại quán',
    skill: 'reading',
    level: 'Kyunghee 3 · Extra',
    estimatedMinutes: 15,
    questionTypes: ['Kéo thả Tiêu đề', 'Ma trận', 'Đúng/Sai (O/X)'],
    paragraphs: [
      {
        id: 'r11-p1',
        slotBefore: { slotId: 'r11-slot-1', label: '1' },
        sentences: [
          {
            id: 'r11-s1',
            text: '한국에서는 커피를 마시며 공부하거나 노트북으로 업무를 보는 사람들을 ‘카공족’이라고 부릅니다.',
          },
          {
            id: 'r11-s2',
            text: '도서관처럼 너무 조용해서 긴장되는 공간보다 적당한 배경 음악과 개방된 분위기가 집중력을 높여 준다는 의견이 많기 때문입니다.',
          },
          {
            id: 'r11-s3',
            text: '실제로 대학가 주변에는 넓은 책상과 콘센트를 넉넉하게 갖춘 스터디형 카페가 빠르게 늘어나고 있습니다.',
          },
        ],
      },
      {
        id: 'r11-p2',
        slotBefore: { slotId: 'r11-slot-2', label: '2' },
        sentences: [
          {
            id: 'r11-s4',
            text: '하지만 커피 한 잔만 시키고 반나절 이상 자리를 차지하는 일부 손님 때문에 카페 주인들의 고민도 커지고 있습니다.',
          },
          {
            id: 'r11-s5',
            text: '이로 인해 최근에는 이용 시간을 2시간으로 제한하거나 콘센트를 아예 없애는 매장도 등장했습니다.',
          },
          {
            id: 'r11-s6',
            text: '따라서 손님과 주인이 모두 만족하는 건강한 카페 문화를 만들기 위해서는 서로를 배려하는 기본적인 에티켓이 필요합니다.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 'r11-q1',
        number: 1,
        type: 'cross_pane_match',
        slotId: 'r11-slot-1',
        promptKr: '첫 번째 문단 [1]에 가장 알맞은 소제목을 연결하세요.',
        options: [
          { key: 'i', text: '카공족이 생겨난 이유와 대학가 카페의 변화' },
          { key: 'ii', text: '장시간 이용으로 인한 갈등과 카페 에티켓의 필요성' },
          { key: 'iii', text: '한국 전통 찻집의 역사와 커피 원두의 종류' },
          { key: 'iv', text: '도서관 열람실 좌석 예약 방법 안내' },
        ],
        correctKey: 'i',
        explanationVn:
          'Đoạn 1 giải thích khái niệm "카공족", lý do nhiều người thích học ở quán cà phê và sự gia tăng các quán study-cafe gần trường đại học -> (i).',
        evidenceSentenceId: 'r11-s2',
      },
      {
        id: 'r11-q2',
        number: 2,
        type: 'cross_pane_match',
        slotId: 'r11-slot-2',
        promptKr: '두 번째 문단 [2]에 가장 알맞은 소제목을 연결하세요.',
        options: [
          { key: 'i', text: '카공족이 생겨난 이유와 대학가 카페의 변화' },
          { key: 'ii', text: '장시간 이용으로 인한 갈등과 카페 에티켓의 필요성' },
          { key: 'iii', text: '한국 전통 찻집의 역사와 커피 원두의 종류' },
          { key: 'iv', text: '도서관 열람실 좌석 예약 방법 안내' },
        ],
        correctKey: 'ii',
        explanationVn:
          'Đoạn 2 nêu nỗi lo của chủ quán khi khách ngồi quá lâu chỉ gọi 1 ly, biện pháp giới hạn 2 giờ/bỏ ổ cắm và sự cần thiết của phép lịch sự đôi bên -> (ii).',
        evidenceSentenceId: 'r11-s6',
      },
      {
        id: 'r11-q3',
        number: 3,
        type: 'matrix',
        matrixColumns: ['A', 'B', 'C', 'D'],
        promptKr:
          '카페 주인들이 장시간 자리 점유 문제를 해결하기 위해 선택한 방식은? (A: 무료 음료 제공 / B: 이용 시간 제한·콘센트 제거 / C: 도서관 폐쇄 / D: 노트북 대여)',
        options: [
          { key: 'A', text: '무료 음료 제공' },
          { key: 'B', text: '이용 시간 제한·콘센트 제거' },
          { key: 'C', text: '도서관 폐쇄' },
          { key: 'D', text: '노트북 대여' },
        ],
        correctKey: 'B',
        explanationVn:
          'Câu r11-s5 nêu rõ gần đây xuất hiện quán giới hạn thời gian sử dụng 2 tiếng hoặc bỏ hẳn ổ cắm -> chọn B.',
        evidenceSentenceId: 'r11-s5',
      },
      {
        id: 'r11-q4',
        number: 4,
        type: 'ox',
        promptKr:
          '"모든 카공족은 아주 조용하고 폐쇄적인 도서관 환경을 가장 선호한다."',
        options: [
          { key: 'O', text: 'O (맞다 — Đúng)' },
          { key: 'X', text: 'X (틀리다 — Sai)' },
        ],
        correctKey: 'X',
        explanationVn:
          'Sai (X). Câu r11-s2 nói ngược lại: họ thích nhạc nền vừa phải và không gian thoáng mở hơn là thư viện quá yên tĩnh gây căng thẳng.',
        evidenceSentenceId: 'r11-s2',
      },
    ],
  },

  // ===================== EXTRA READING 2 (KH3-R12) =====================
  {
    id: 'kh3-read-12',
    unitNumber: 12,
    titleKr: '1인 가구 증가와 소비 트렌드 변화',
    titleVn: 'Sự gia tăng hộ gia đình 1 người & Xu hướng tiêu dùng mới',
    skill: 'reading',
    level: 'Kyunghee 3 · Extra',
    estimatedMinutes: 15,
    questionTypes: ['Sơ đồ / Bảng', 'Điền chỗ trống (㉠/㉡)', 'Đúng/Sai (O/X)'],
    paragraphs: [
      {
        id: 'r12-p1',
        sentences: [
          {
            id: 'r12-s1',
            text: '최근 한국 사회에서 혼자 사는 1인 가구의 비율이 전체 가구의 35%를 넘어서며 가장 흔한 가족 형태가 되었습니다.',
          },
          {
            id: 'r12-s2',
            text: '이에 따라 대형 마트나 편의점에서는 대용량 묶음 상품 대신 한 끼 분량으로 소포장된 ‘밀키트’와 소형 가전제품이 큰 인기를 끌고 있습니다.',
          },
          {
            id: 'r12-s3',
            text: '또한 혼자 식사하는 ‘혼밥’이나 혼자 여행하는 ‘혼행’을 자연스럽게 즐기는 문화가 정착되면서 1인 전용 식당도 쉽게 찾아볼 수 있습니다.',
          },
          {
            id: 'r12-s4',
            text: '전문가들은 앞으로도 시간 효율성과 개인의 취향을 중시하는 1인 중심 소비 시장이 더욱 확대될 것이라고 전망합니다.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 'r12-q1',
        number: 1,
        type: 'summary_drag',
        promptKr: '글의 핵심 요약을 완성하세요.',
        summaryBeforeKr: '1인 가구가 늘어나면서 대용량 상품 대신 한 끼 분량의',
        summaryAfterKr: '와 소형 가전제품의 인기가 높아지고 있다.',
        options: [
          { key: 'a', text: '소포장 밀키트' },
          { key: 'b', text: '대형 냉장고' },
          { key: 'c', text: '단체 여행 상품' },
          { key: 'd', text: '전통 혼수품' },
        ],
        correctKey: 'a',
        explanationVn:
          'Câu r12-s2 nêu rõ thay cho hàng số lượng lớn, "소포장된 밀키트" (meal-kit đóng gói nhỏ 1 bữa) và đồ gia dụng mini đang rất được ưa chuộng -> chọn (a).',
        evidenceSentenceId: 'r12-s2',
      },
      {
        id: 'r12-q2',
        number: 2,
        type: 'inline_input',
        promptKr: '본문에서 혼자 식사하는 문화를 줄여서 부르는 말(2글자)을 쓰세요.',
        inlinePrefixKr: '혼자 식사하는 문화를 줄여서',
        inlineSuffixKr: '(이)라고 부릅니다.',
        options: [],
        correctKey: '혼밥',
        acceptedAnswers: ['혼밥', "'혼밥'", '‘혼밥’'],
        explanationVn:
          'Câu r12-s3 ghi rõ: 혼자 식사하는 ‘혼밥’ (ăn một mình) -> đáp án: 혼밥.',
        evidenceSentenceId: 'r12-s3',
      },
      {
        id: 'r12-q3',
        number: 3,
        type: 'mcq',
        promptKr: '전문가들이 전망하는 앞으로의 소비 시장 특징으로 알맞은 것은?',
        options: [
          { key: '1', text: '시간 효율성과 개인의 취향을 중시하는 1인 소비 확대' },
          { key: '2', text: '대용량 묶음 할인 상품만 살아남는 구조로 변화' },
          { key: '3', text: '1인 전용 식당이 점차 사라지고 단체 식당이 증가' },
          { key: '4', text: '편의점 수가 급격히 줄어들고 전통 시장만 성장' },
        ],
        correctKey: '1',
        explanationVn:
          'Câu r12-s4 nêu chuyên gia dự báo thị trường tiêu dùng 1 người đề cao hiệu quả thời gian và sở thích cá nhân sẽ tiếp tục mở rộng -> (1).',
        evidenceSentenceId: 'r12-s4',
      },
      {
        id: 'r12-q4',
        number: 4,
        type: 'ox',
        promptKr: '"한국에서 1인 가구의 비율은 아직 전체 가구의 10% 미만이다."',
        options: [
          { key: 'O', text: 'O (맞다 — Đúng)' },
          { key: 'X', text: 'X (틀리다 — Sai)' },
        ],
        correctKey: 'X',
        explanationVn:
          'Sai (X). Câu r12-s1 nêu tỷ lệ hộ gia đình 1 người đã vượt 35% tổng số hộ gia đình.',
        evidenceSentenceId: 'r12-s1',
      },
    ],
  },

  // ===================== EXTRA READING 3 (KH3-R13) =====================
  {
    id: 'kh3-read-13',
    unitNumber: 13,
    titleKr: '재활용 분리배출과 제로 웨이스트 실천',
    titleVn: 'Phân loại rác tái chế & Thực hành lối sống Zero Waste',
    skill: 'reading',
    level: 'Kyunghee 3 · Extra',
    estimatedMinutes: 15,
    questionTypes: ['Điền chỗ trống (㉠/㉡)', 'Kéo thả Tiêu đề', 'Đúng/Sai (O/X)'],
    paragraphs: [
      {
        id: 'r13-p1',
        slotBefore: { slotId: 'r13-slot-1', label: '1' },
        sentences: [
          {
            id: 'r13-s1',
            text: '플라스틱 쓰레기가 환경에 미치는 심각한 피해가 알려지면서 올바른 분리배출 방법이 강조되고 있습니다.',
          },
          {
            id: 'r13-s2',
            text: '투명 페트병을 버릴 때는 먼저 내용물을 깨끗이 비우고 물로 헹군 뒤, 겉면에 붙은 비닐 라벨을 반드시 떼어 내야 합니다.',
          },
          {
            id: 'r13-s3',
            text: '그다음 페트병을 발로 밟아 부피를 줄이고 뚜껑을 닫아 투명 페트병 전용 수거함에 넣으면 고품질 재생 섬유로 다시 태어날 수 있습니다.',
          },
        ],
      },
      {
        id: 'r13-p2',
        slotBefore: { slotId: 'r13-slot-2', label: '2' },
        sentences: [
          {
            id: 'r13-s4',
            text: '분리배출보다 더 근본적인 해결책은 애초에 쓰레기를 줄이는 ‘제로 웨이스트’ 생활을 실천하는 것입니다.',
          },
          {
            id: 'r13-s5',
            text: '일회용 컵 대신 개인 텀블러를 들고 다니고, 장을 볼 때 장바구니를 챙기는 작은 습관이 지구를 지키는 큰 힘이 됩니다.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 'r13-q1',
        number: 1,
        type: 'cross_pane_match',
        slotId: 'r13-slot-1',
        promptKr: '첫 번째 문단 [1]에 알맞은 소제목을 연결하세요.',
        options: [
          { key: 'i', text: '투명 페트병의 올바른 4단계 분리배출 절차' },
          { key: 'ii', text: '쓰레기를 원천적으로 줄이는 제로 웨이스트 습관' },
          { key: 'iii', text: '텀블러 세척 방법과 위생 관리 요령' },
        ],
        correctKey: 'i',
        explanationVn:
          'Đoạn 1 hướng dẫn từng bước phân loại chai nhựa PET trong suốt (đổ sạch/tráng -> bóc nhãn -> ép gọn -> đóng nắp bỏ thùng chuyên dụng) -> (i).',
        evidenceSentenceId: 'r13-s2',
      },
      {
        id: 'r13-q2',
        number: 2,
        type: 'cross_pane_match',
        slotId: 'r13-slot-2',
        promptKr: '두 번째 문단 [2]에 알맞은 소제목을 연결하세요.',
        options: [
          { key: 'i', text: '투명 페트병의 올바른 4단계 분리배출 절차' },
          { key: 'ii', text: '쓰레기를 원천적으로 줄이는 제로 웨이스트 습관' },
          { key: 'iii', text: '텀블러 세척 방법과 위생 관리 요령' },
        ],
        correctKey: 'ii',
        explanationVn:
          'Đoạn 2 nhấn mạnh giải pháp gốc rễ là lối sống Zero Waste bằng cách mang bình cá nhân và túi vải -> (ii).',
        evidenceSentenceId: 'r13-s4',
      },
      {
        id: 'r13-q3',
        number: 3,
        type: 'flow_chart',
        promptKr: '투명 페트병 분리배출 순서도의 빈칸 [3]에 알맞은 단어(2글자)를 쓰세요.',
        flowSteps: [
          { labelKr: '1단계: 내용물 비우기 & 물로 헹구기' },
          { labelKr: '2단계: 겉면 비닐', blankIndex: 3 },
          { labelKr: '3단계: 페트병 압축 후 뚜껑 닫아 전용함 배출' },
        ],
        options: [],
        correctKey: '라벨',
        acceptedAnswers: ['라벨', '라벨 제거', '라벨 떼기'],
        explanationVn:
          'Câu r13-s2 nêu bước 2 là bóc nhãn nilon (비닐 라벨을 반드시 떼어 내야 합니다) -> 라벨.',
        evidenceSentenceId: 'r13-s2',
      },
      {
        id: 'r13-q4',
        number: 4,
        type: 'ox',
        promptKr: '"투명 페트병은 라벨을 붙인 채로 일반 플라스틱과 섞어 버려야 재생 섬유가 된다."',
        options: [
          { key: 'O', text: 'O (맞다 — Đúng)' },
          { key: 'X', text: 'X (틀리다 — Sai)' },
        ],
        correctKey: 'X',
        explanationVn:
          'Sai (X). Phải bóc nhãn và bỏ vào thùng chuyên dụng cho chai PET trong suốt (전용 수거함) mới tái chế thành sợi chất lượng cao.',
        evidenceSentenceId: 'r13-s3',
      },
    ],
  },

  // ===================== EXTRA READING 4 (KH3-R14) =====================
  {
    id: 'kh3-read-14',
    unitNumber: 14,
    titleKr: 'AI 번역기 시대의 외국어 학습법',
    titleVn: 'Phương pháp học ngoại ngữ trong kỷ nguyên AI dịch thuật',
    skill: 'reading',
    level: 'Kyunghee 3 · Extra',
    estimatedMinutes: 15,
    questionTypes: ['Ma trận', 'Sơ đồ / Bảng', 'Đúng/Sai (O/X)'],
    paragraphs: [
      {
        id: 'r14-p1',
        sentences: [
          {
            id: 'r14-s1',
            text: '인공지능(AI) 번역 기술이 눈부시게 발전하면서 “앞으로 굳이 외국어를 배울 필요가 있을까?”라고 묻는 사람들이 많아졌습니다.',
          },
          {
            id: 'r14-s2',
            text: '물론 단순한 길 묻기나 메뉴 번역 같은 실용적 상황에서는 번역기 앱이 큰 도움을 주는 것이 사실입니다.',
          },
          {
            id: 'r14-s3',
            text: '그러나 언어에는 단순한 사전적 의미뿐만 아니라 그 나라의 문화, 유머, 미묘한 감정과 예절이 깊이 담겨 있습니다.',
          },
          {
            id: 'r14-s4',
            text: '따라서 AI를 외국어 공부를 대신하는 도구가 아니라 발음 교정과 작문 피드백을 돕는 보조 학습 파트너로 활용할 때 가장 큰 효과를 얻을 수 있습니다.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 'r14-q1',
        number: 1,
        type: 'matrix',
        matrixColumns: ['A', 'B', 'C', 'D'],
        promptKr:
          '글쓴이가 제안하는 AI 번역기의 가장 바람직한 역할은? (A: 학습 완전 대체 / B: 보조 학습 파트너 / C: 사용 전면 금지 / D: 시험 부정 도구)',
        options: [
          { key: 'A', text: '학습 완전 대체' },
          { key: 'B', text: '보조 학습 파트너' },
          { key: 'C', text: '사용 전면 금지' },
          { key: 'D', text: '시험 부정 도구' },
        ],
        correctKey: 'B',
        explanationVn:
          'Câu r14-s4 kết luận: hiệu quả nhất khi dùng AI làm "보조 학습 파트너" (đối tác học tập hỗ trợ sửa phát âm & viết) chứ không thay thế hoàn toàn -> B.',
        evidenceSentenceId: 'r14-s4',
      },
      {
        id: 'r14-q2',
        number: 2,
        type: 'summary_drag',
        promptKr: '본문 내용에 맞게 요약문의 빈칸을 채우세요.',
        summaryBeforeKr: '언어에는 사전적 의미 외에 문화·유머·미묘한 감정과',
        summaryAfterKr: '이(가) 담겨 있어 직접 배우는 가치가 크다.',
        options: [
          { key: 'a', text: '예절' },
          { key: 'b', text: '가격표' },
          { key: 'c', text: '속도 제한' },
        ],
        correctKey: 'a',
        explanationVn:
          'Câu r14-s3 liệt kê: 문화, 유머, 미묘한 감정과 예절 (văn hóa, hài hước, cảm xúc tinh tế và lễ nghi) -> chọn (a).',
        evidenceSentenceId: 'r14-s3',
      },
      {
        id: 'r14-q3',
        number: 3,
        type: 'mcq',
        promptKr: '이 글의 중심 생각으로 가장 알맞은 것은?',
        options: [
          { key: '1', text: 'AI 번역기가 있어도 문화와 감정을 이해하려면 외국어 학습이 필요하며 AI는 보조 도구로 써야 한다.' },
          { key: '2', text: 'AI 번역기 성능이 완벽하므로 외국어 교육은 폐지해야 한다.' },
          { key: '3', text: '번역기 앱은 길 묻기나 메뉴 번역에 전혀 도움이 되지 않는다.' },
          { key: '4', text: '발음 교정은 오직 종이 사전으로만 가능하다.' },
        ],
        correctKey: '1',
        explanationVn:
          'Toàn bài lập luận cân bằng: công nhận ích lợi thực dụng của AI nhưng nhấn mạnh chiều sâu văn hóa của ngôn ngữ và vai trò đối tác hỗ trợ -> (1).',
        evidenceSentenceId: 'r14-s4',
      },
      {
        id: 'r14-q4',
        number: 4,
        type: 'ox',
        promptKr: '"글쓴이는 길 묻기 같은 단순한 상황에서도 번역기 사용을 반대한다."',
        options: [
          { key: 'O', text: 'O (맞다 — Đúng)' },
          { key: 'X', text: 'X (틀리다 — Sai)' },
        ],
        correctKey: 'X',
        explanationVn:
          'Sai (X). Câu r14-s2 thừa nhận trong tình huống thực dụng như hỏi đường hay dịch thực đơn, app dịch thuật giúp ích rất nhiều.',
        evidenceSentenceId: 'r14-s2',
      },
    ],
  },

  // ===================== EXTRA READING 5 (KH3-R15) =====================
  {
    id: 'kh3-read-15',
    unitNumber: 15,
    titleKr: '한국 대학생의 아르바이트와 시간 관리',
    titleVn: 'Việc làm thêm & Quản lý thời gian của sinh viên Hàn Quốc',
    skill: 'reading',
    level: 'Kyunghee 3 · Extra',
    estimatedMinutes: 15,
    questionTypes: ['Kéo thả Tiêu đề', 'Điền chỗ trống (㉠/㉡)', 'Đúng/Sai (O/X)'],
    paragraphs: [
      {
        id: 'r15-p1',
        slotBefore: { slotId: 'r15-slot-1', label: '1' },
        sentences: [
          {
            id: 'r15-s1',
            text: '많은 대학생들이 생활비를 마련하고 사회 경험을 쌓기 위해 학기 중에도 다양한 아르바이트를 병행하고 있습니다.',
          },
          {
            id: 'r15-s2',
            text: '아르바이트를 통해 스스로 돈을 벌어 보면 경제관념이 생기고 여러 연령대의 손님을 응대하며 의사소통 능력도 기를 수 있습니다.',
          },
        ],
      },
      {
        id: 'r15-p2',
        slotBefore: { slotId: 'r15-slot-2', label: '2' },
        sentences: [
          {
            id: 'r15-s3',
            text: '하지만 무리하게 야간 근무를 늘리다가 수면 부족으로 수업에 집중하지 못하는 경우도 적지 않습니다.',
          },
          {
            id: 'r15-s4',
            text: '따라서 학업과 일을 균형 있게 유지하려면 시험 기간 2주 전에는 근무 시간을 조정하고 주간 계획표를 작성하는 습관이 필수적입니다.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 'r15-q1',
        number: 1,
        type: 'cross_pane_match',
        slotId: 'r15-slot-1',
        promptKr: '첫 번째 문단 [1]에 알맞은 소제목을 고르세요.',
        options: [
          { key: 'i', text: '대학생 아르바이트의 긍정적 효과와 배울 점' },
          { key: 'ii', text: '학업과 아르바이트의 균형을 지키기 위한 시간 관리' },
          { key: 'iii', text: '최저임금 계산법과 근로계약서 양식' },
        ],
        correctKey: 'i',
        explanationVn:
          'Đoạn 1 nêu lợi ích tích cực của việc làm thêm: kiếm sinh hoạt phí, kinh nghiệm xã hội, tư duy tài chính và kỹ năng giao tiếp -> (i).',
        evidenceSentenceId: 'r15-s2',
      },
      {
        id: 'r15-q2',
        number: 2,
        type: 'cross_pane_match',
        slotId: 'r15-slot-2',
        promptKr: '두 번째 문단 [2]에 알맞은 소제목을 고르세요.',
        options: [
          { key: 'i', text: '대학생 아르바이트의 긍정적 효과와 배울 점' },
          { key: 'ii', text: '학업과 아르바이트의 균형을 지키기 위한 시간 관리' },
          { key: 'iii', text: '최저임금 계산법과 근로계약서 양식' },
        ],
        correctKey: 'ii',
        explanationVn:
          'Đoạn 2 cảnh báo làm ca đêm quá sức gây thiếu ngủ và khuyên điều chỉnh giờ làm trước kỳ thi 2 tuần + lập thời gian biểu tuần -> (ii).',
        evidenceSentenceId: 'r15-s4',
      },
      {
        id: 'r15-q3',
        number: 3,
        type: 'inline_input',
        promptKr: '학업과 일을 균형 있게 유지하기 위해 시험 기간 몇 주 전에 근무 시간을 조정해야 합니까? (숫자+주)',
        inlinePrefixKr: '시험 기간',
        inlineSuffixKr: '전에는 근무 시간을 조정하는 것이 좋습니다.',
        options: [],
        correctKey: '2주',
        acceptedAnswers: ['2주', '2', '이주'],
        explanationVn:
          'Câu r15-s4 ghi rõ: 시험 기간 2주 전에는 근무 시간을 조정하고 -> đáp án: 2주.',
        evidenceSentenceId: 'r15-s4',
      },
      {
        id: 'r15-q4',
        number: 4,
        type: 'ox',
        promptKr: '"무리한 야간 아르바이트는 수면 부족을 유발해 수업 집중도를 떨어뜨릴 수 있다."',
        options: [
          { key: 'O', text: 'O (맞다 — Đúng)' },
          { key: 'X', text: 'X (틀리다 — Sai)' },
        ],
        correctKey: 'O',
        explanationVn:
          'Đúng (O). Câu r15-s3 nói rõ nhiều trường hợp tăng ca đêm quá sức dẫn tới thiếu ngủ và không tập trung học trên lớp được.',
        evidenceSentenceId: 'r15-s3',
      },
    ],
  },
];
