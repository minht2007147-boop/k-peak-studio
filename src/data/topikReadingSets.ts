import type { UnitPack } from '../types';

/**
 * 2 Authentic TOPIK II Intermediate Reading Simulation Sets (TOPIK-R01 & TOPIK-R02)
 * Featuring Newspaper Headline Interpretation (Q25-27), Sentence Ordering (가)-(나)-(다)-(라) (Q13-15),
 * and Blank Clause Insertion ( ㉠ ) (Q16-18 / Q28-31).
 */
export const TOPIK_READING_SETS: UnitPack[] = [
  // ===================== TOPIK-R01 =====================
  {
    id: 'topik2-sim-01',
    codeOverride: 'TOPIK-R01',
    unitNumber: 9,
    isTopikSim: true,
    isFreeOverride: true,
    unitRange: 'topik',
    titleKr: 'TOPIK II 중급 실전 모의 1회 (신문 제목 · 배열 · 빈칸 ㉠)',
    titleVn: 'Bộ Đọc Mô phỏng TOPIK II Trung cấp #1 (Tiêu đề báo · Sắp xếp (가)-(라) · Điền ㉠)',
    skill: 'reading',
    level: 'TOPIK II · 3~4급',
    estimatedMinutes: 18,
    questionTypes: ['Thứ tự (가)-(나)-(다)', 'Điền chỗ trống (㉠/㉡)', 'Trắc nghiệm'],
    vocabList: [
      { id: 'tp1-1', unitNumber: 9, kr: '급증하다', phonetic: '[급쯩하다]', vn: 'Tăng vọt, tăng mạnh', pos: 'Động từ', exampleKr: '친환경 전기버스 이용객이 지난해보다 급증했습니다.', exampleVn: 'Lượng khách đi xe buýt điện xanh đã tăng vọt so với năm ngoái.' },
      { id: 'tp1-2', unitNumber: 9, kr: '문턱을 낮추다', phonetic: '[문터글 낟추다]', vn: 'Hạ thấp rào cản tiếp cận', pos: 'Thành ngữ báo chí', exampleKr: '심야 도서관이 직장인의 독서 문턱을 낮추었습니다.', exampleVn: 'Thư viện mở đêm đã hạ thấp rào cản đọc sách cho dân văn phòng.' },
      { id: 'tp1-3', unitNumber: 9, kr: '호응을 얻다', phonetic: '[호응을 얻따]', vn: 'Nhận được sự hưởng ứng tích cực', pos: 'Cụm động từ', exampleKr: '청년 문화 패스가 대학생들에게 큰 호응을 얻고 있습니다.', exampleVn: 'Thẻ văn hóa thanh niên đang nhận được sự hưởng ứng lớn từ sinh viên.' },
      { id: 'tp1-4', unitNumber: 9, kr: '뒤따르다', phonetic: '[뒤따르다]', vn: 'Đi kèm theo sau', pos: 'Động từ', exampleKr: '자유에는 반드시 그에 맞는 책임이 뒤따릅니다.', exampleVn: 'Đi kèm với tự do luôn là trách nhiệm tương xứng.' },
    ],
    paragraphs: [
      {
        id: 'tp1-p1',
        paragraphTranslationVn:
          '[Mục 1 · Tiêu đề báo chí] “Thư viện khu phố mở cửa ban đêm hạ thấp rào cản đọc sách cho người đi làm” — Có nghĩa là nhờ kéo dài giờ mở cửa thư viện đến tận tối muộn, nhân viên văn phòng vốn khó ghé ban ngày nay có thể sử dụng thư viện dễ dàng hơn.\n[Mục 2 · Sắp xếp thứ tự câu] (가) Nhiều người nghĩ uống cà phê ngay khi vừa ngủ dậy sẽ giúp tỉnh táo nhất. (다) Tuy nhiên ngay sau khi thức giấc, cơ thể tự tiết ra nhiều hormone giúp tỉnh táo nên uống cà phê lúc này hiệu quả không cao. (나) Thậm chí hấp thụ caffeine khi bụng rỗng còn dễ kích thích niêm mạc dạ dày gây ợ nóng. (라) Vì vậy thời điểm uống cà phê tốt nhất là khoảng 1–2 tiếng sau khi thức dậy và đã ăn nhẹ.',
        evidencePhrasesVn: [
          'nhờ kéo dài giờ mở cửa thư viện đến tận tối muộn, nhân viên văn phòng vốn khó ghé ban ngày nay có thể sử dụng thư viện dễ dàng hơn',
          '(가) → (다) → (나) → (라)',
        ],
        sentences: [
          {
            id: 'tp1-s1',
            text: '[지문 1 · 신문 기사 제목] “퇴근길 불 밝힌 동네 도서관, 직장인 독서 문턱 낮췄다”',
            vn: '[Đoạn 1 · Tiêu đề báo] “Thư viện khu phố thắp đèn giờ tan tầm, hạ thấp ngưỡng cửa đọc sách cho dân văn phòng”',
          },
          {
            id: 'tp1-s2',
            text: '[지문 2 · 문장 배열] (가) 많은 사람들이 아침에 눈을 뜨자마자 커피를 마셔야 잠이 가장 잘 깬다고 생각한다. (나) 게다가 빈속에 카페인을 섭취하면 위벽을 자극해 속 쓰림을 유발하기 쉽다. (다) 그러나 기상 직후에는 우리 몸에서 각성 호르몬이 자연스럽게 분비되므로 이때 마시는 커피는 효과가 크지 않다. (라) 따라서 커피는 일어난 지 1~2시간이 지나 가볍게 식사한 뒤에 마시는 것이 가장 바람직하다.',
            vn: '[Đoạn 2 · Sắp xếp câu] (가) Nhiều người nghĩ vừa mở mắt buổi sáng phải uống cà phê mới tỉnh ngủ nhất. (나) Hơn nữa nạp caffeine lúc bụng đói dễ kích thích thành dạ dày gây xót ruột. (다) Tuy nhiên ngay sau khi dậy cơ thể tự tiết hormone tỉnh táo nên cà phê lúc này không hiệu quả mấy. (라) Vì vậy uống cà phê sau khi dậy 1–2 tiếng và đã ăn nhẹ là hợp lý nhất.',
          },
        ],
      },
      {
        id: 'tp1-p2',
        paragraphTranslationVn:
          '[Mục 3 · Điền mệnh đề vào ( ㉠ )] Khi đọc sách giấy, vị trí trang sách hay cảm giác lật giấy bằng đầu ngón tay cùng được lưu vào não giúp việc ghi nhớ nội dung kéo dài lâu hơn. Ngược lại, khi đọc lướt màn hình cuộn dọc trên điện thoại, mắt thường chỉ quét nhanh từ khóa nên ( ㉠: dễ nắm thông tin ngắn nhưng khó suy ngẫm sâu ).',
        evidencePhrasesVn: [
          'dễ nắm thông tin ngắn nhưng khó suy ngẫm sâu',
        ],
        sentences: [
          {
            id: 'tp1-s3',
            text: '[지문 3 · 빈칸 추론] 종이책을 읽을 때는 페이지의 위치와 종이를 넘기는 손끝의 감각이 뇌에 함께 저장되어 내용을 오래 기억하는 데 도움이 된다.',
            vn: '[Đoạn 3 · Điền khuyết] Khi đọc sách giấy, vị trí trang và cảm giác đầu ngón tay lật giấy được lưu cùng vào não giúp nhớ nội dung lâu hơn.',
          },
          {
            id: 'tp1-s4',
            text: '반면에 스마트폰 화면으로 글을 스크롤하며 읽을 때는 시선이 핵심 단어만 빠르게 훑고 지나가기 때문에 (    ㉠    ).',
            vn: 'Ngược lại, khi cuộn đọc chữ trên màn hình điện thoại, ánh mắt chỉ lướt nhanh qua các từ khóa nên (    ㉠    ).',
          },
        ],
      },
    ],
    questions: [
      {
        id: 'tp1-q1',
        number: 1,
        type: 'mcq',
        promptKr: '[유형 25~27] 지문 1의 신문 기사 제목을 가장 바르게 설명한 것을 고르십시오.',
        options: [
          { key: '1', text: '도서관 야간 운영 덕분에 직장인들이 도서관을 이용하기 쉬워졌다.' },
          { key: '2', text: '직장인들의 도서관 이용률이 줄어들어 야간 운영을 중단했다.' },
          { key: '3', text: '동네 도서관의 출입문 높이를 낮추는 공사가 완료되었다.' },
          { key: '4', text: '퇴근 시간 교통 혼잡 때문에 도서관 조명을 어둡게 줄였다.' },
        ],
        correctKey: '1',
        explanationVn: 'Trong báo chí Hàn, “문턱을 낮추다” (hạ thấp bậc cửa) nghĩa bóng là giúp tiếp cận/sử dụng dễ dàng hơn, kết hợp “퇴근길 불 밝힌” (mở đèn tối giờ tan tầm) -> (1).',
        evidenceSentenceId: 'tp1-s1',
      },
      {
        id: 'tp1-q2',
        number: 2,
        type: 'mcq',
        promptKr: '[유형 13~15] 지문 2의 (가)~(라)를 순서대로 가장 자연스럽게 배열한 것을 고르십시오.',
        options: [
          { key: '1', text: '(가) - (다) - (나) - (라)' },
          { key: '2', text: '(가) - (나) - (라) - (다)' },
          { key: '3', text: '(다) - (가) - (나) - (라)' },
          { key: '4', text: '(라) - (다) - (나) - (가)' },
        ],
        correctKey: '1',
        explanationVn: 'Mở đầu quan niệm phổ biến (가) -> Phản biện bằng 그러나 (다: hiệu quả không cao) -> Bổ sung tác hại bằng 게다가 (나: hại dạ dày khi đói) -> Kết luận lời khuyên 따라서 (라) -> (1).',
        evidenceSentenceId: 'tp1-s2',
      },
      {
        id: 'tp1-q3',
        number: 3,
        type: 'mcq',
        promptKr: '[유형 28~31] 지문 3의 빈칸 ( ㉠ )에 들어갈 가장 알맞은 것을 고르십시오.',
        options: [
          { key: '1', text: '짧은 정보 파악에는 유리하지만 깊이 있는 사고로 이어지기 어렵다' },
          { key: '2', text: '종이책을 읽을 때보다 손끝의 감각이 훨씬 선명하게 기억된다' },
          { key: '3', text: '한 문장씩 천천히 정독하게 되어 독서 속도가 지나치게 느려진다' },
          { key: '4', text: '스마트폰 배터리 소모가 줄어들어 시력 보호에 큰 도움이 된다' },
        ],
        correctKey: '1',
        explanationVn: 'Đầu câu có “반면에” (Ngược lại với sách giấy nhớ sâu lâu dài) + “시선이 핵심 단어만 빠르게 훑고 지나가기 때문에” (mắt chỉ lướt nhanh từ khóa) -> dễ nắm thông tin ngắn nhưng khó dẫn tới tư duy sâu -> (1).',
        evidenceSentenceId: 'tp1-s4',
      },
    ],
  },

  // ===================== TOPIK-R02 =====================
  {
    id: 'topik2-sim-02',
    codeOverride: 'TOPIK-R02',
    unitNumber: 10,
    isTopikSim: true,
    isFreeOverride: true,
    unitRange: 'topik',
    titleKr: 'TOPIK II 중급 실전 모의 2회 (신문 제목 · 배열 · 빈칸 ㉠)',
    titleVn: 'Bộ Đọc Mô phỏng TOPIK II Trung cấp #2 (Tiêu đề báo · Sắp xếp (가)-(라) · Điền ㉠)',
    skill: 'reading',
    level: 'TOPIK II · 3~4급',
    estimatedMinutes: 18,
    questionTypes: ['Thứ tự (가)-(나)-(다)', 'Điền chỗ trống (㉠/㉡)', 'Trắc nghiệm'],
    vocabList: [
      { id: 'tp2-1', unitNumber: 10, kr: '기지개를 켜다', phonetic: '[기지개를 켜다]', vn: 'Vươn vai khởi sắc / phục hồi trở lại', pos: 'Thành ngữ báo chí', exampleKr: '침체되었던 지역 전통 시장이 다시 기지개를 켜고 있습니다.', exampleVn: 'Chợ truyền thống địa phương từng trầm lắng nay đang khởi sắc trở lại.' },
      { id: 'tp2-2', unitNumber: 10, kr: '발길을 돌리다', phonetic: '[발끼를 돌리다]', vn: 'Quay bước / chuyển hướng tìm đến', pos: 'Cụm động từ', exampleKr: '청년 상인들이 합류하자 젊은 손님들이 시장으로 발길을 돌렸습니다.', exampleVn: 'Khi tiểu thương trẻ gia nhập, khách hàng trẻ đã chuyển hướng tìm đến chợ.' },
      { id: 'tp2-3', unitNumber: 10, kr: '역설적이다', phonetic: '[역썰쩌기다]', vn: 'Nghịch lý', pos: 'Tính từ', exampleKr: '선택지가 너무 많으면 오히려 결정을 못 하는 역설적인 현상이 생깁니다.', exampleVn: 'Khi có quá nhiều lựa chọn lại nảy sinh hiện tượng nghịch lý là không thể quyết định.' },
    ],
    paragraphs: [
      {
        id: 'tp2-p1',
        paragraphTranslationVn:
          '[Mục 1 · Tiêu đề báo chí] “Nhờ các gian hàng khởi nghiệp trẻ, chợ truyền thống trầm lắng vươn vai khởi sắc” — Trong báo chí, “기지개를 켜다” (vươn vai) mang nghĩa nền kinh tế/khu chợ đang hồi phục, sôi động trở lại.\n[Mục 2 · Sắp xếp thứ tự câu] (가) Ai cũng nghĩ hàng hóa càng đa dạng lựa chọn thì người tiêu dùng càng hài lòng. (라) Nhưng trong thí nghiệm mứt trái cây tại siêu thị, quầy trưng bày 6 vị lại có tỷ lệ mua thực tế cao gấp nhiều lần quầy trưng bày 24 vị. (나) Lý do là khi đứng trước quá nhiều lựa chọn, người mua lo sợ chọn nhầm nên rơi vào mệt mỏi quyết định. (다) Vì vậy đôi khi thu gọn các phương án cốt lõi lại giúp khách hàng ra quyết định dễ dàng và hài lòng hơn.',
        evidencePhrasesVn: [
          'nền kinh tế/khu chợ đang hồi phục, sôi động trở lại',
          '(가) → (라) → (나) → (다)',
        ],
        sentences: [
          {
            id: 'tp2-s1',
            text: '[지문 1 · 신문 기사 제목] “청년 창업 점포 합류에 침체된 전통 시장 다시 기지개”',
            vn: '[Đoạn 1 · Tiêu đề báo] “Nhờ các gian hàng khởi nghiệp trẻ gia nhập, chợ truyền thống trầm lắng vươn vai khởi sắc trở lại”',
          },
          {
            id: 'tp2-s2',
            text: '[지문 2 · 문장 배열] (가) 흔히 상품의 선택지가 다양할수록 소비자의 만족도가 높아질 것이라고 생각하기 쉽다. (나) 선택지가 지나치게 많으면 더 좋은 것을 놓칠까 봐 불안해져서 결국 결정을 포기하게 되기 때문이다. (다) 이처럼 핵심적인 몇 가지 대안으로 선택의 폭을 좁혀 주는 것이 오히려 구매 만족도를 높이는 방법이 될 수 있다. (라) 그러나 한 마트의 잼 시식 실험에서는 24가지 맛을 진열했을 때보다 6가지 맛만 놓았을 때 실제 구매율이 훨씬 높게 나타났다.',
            vn: '[Đoạn 2 · Sắp xếp câu] (가) Người ta dễ nghĩ lựa chọn càng đa dạng khách càng hài lòng. (나) Bởi khi quá nhiều lựa chọn, khách lo bỏ lỡ món tốt hơn nên cuối cùng bỏ cuộc không mua. (다) Như vậy thu hẹp phạm vi vào vài phương án cốt lõi lại giúp nâng cao sự hài lòng. (라) Tuy nhiên ở thí nghiệm nếm mứt tại siêu thị, bày 6 vị lại có tỷ lệ mua cao hơn hẳn bày 24 vị.',
          },
        ],
      },
      {
        id: 'tp2-p2',
        paragraphTranslationVn:
          '[Mục 3 · Điền mệnh đề vào ( ㉠ )] Khi khen ngợi trẻ em hay đồng nghiệp, thay vì chỉ khen chung chung về năng khiếu bẩm sinh như “Cậu thông minh thật”, việc khen cụ thể vào quá trình nỗ lực như ( ㉠: “Nhờ cậu chuẩn bị số liệu tỉ mỉ nên buổi thuyết trình rất dễ hiểu” ) sẽ tạo động lực bền vững hơn nhiều.',
        evidencePhrasesVn: [
          'khen cụ thể vào quá trình nỗ lực',
        ],
        sentences: [
          {
            id: 'tp2-s3',
            text: '[지문 3 · 빈칸 추론] 누군가를 칭찬할 때 “머리가 정말 좋네요”처럼 타고난 재능만 막연하게 칭찬하면 나중에 어려운 과제를 만났을 때 실패가 두려워 도전을 피하게 될 수 있다.',
            vn: '[Đoạn 3 · Điền khuyết] Khi khen ai đó, nếu chỉ khen mơ hồ tài năng bẩm sinh như “Bạn thông minh quá”, sau này gặp việc khó họ dễ né tránh thử thách vì sợ thất bại.',
          },
          {
            id: 'tp2-s4',
            text: '따라서 지속적인 동기를 부여하려면 결과보다 (    ㉠    ) 구체적인 노력과 과정을 짚어 칭찬하는 것이 효과적이다.',
            vn: 'Vì vậy để tạo động lực bền vững, việc chỉ rõ và khen ngợi quá trình cùng nỗ lực cụ thể (    ㉠    ) hơn là chỉ nhìn kết quả sẽ hiệu quả hơn.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 'tp2-q1',
        number: 1,
        type: 'mcq',
        promptKr: '[유형 25~27] 지문 1의 신문 기사 제목과 같은 의미의 문장을 고르십시오.',
        options: [
          { key: '1', text: '청년 상인들이 들어오면서 활기를 잃었던 전통 시장이 다시 활발해지고 있다.' },
          { key: '2', text: '전통 시장 상인들이 아침마다 건강 체조를 함께 시작하기로 했다.' },
          { key: '3', text: '청년 점포가 늘어나면서 기존 전통 시장이 문을 닫게 되었다.' },
          { key: '4', text: '전통 시장의 물건값이 크게 올라 손님들의 발길이 끊겼다.' },
        ],
        correctKey: '1',
        explanationVn: '“기지개를 켜다” nghĩa bóng trên báo là hồi sinh/sôi động trở lại sau giai đoạn trầm lắng (침체된) nhờ tiểu thương trẻ -> (1).',
        evidenceSentenceId: 'tp2-s1',
      },
      {
        id: 'tp2-q2',
        number: 2,
        type: 'mcq',
        promptKr: '[유형 13~15] 지문 2의 (가)~(라)를 순서대로 바르게 배열한 것을 고르십시오.',
        options: [
          { key: '1', text: '(가) - (라) - (나) - (다)' },
          { key: '2', text: '(가) - (나) - (다) - (라)' },
          { key: '3', text: '(라) - (가) - (다) - (나)' },
          { key: '4', text: '(다) - (라) - (나) - (가)' },
        ],
        correctKey: '1',
        explanationVn: 'Nêu suy nghĩ thông thường (가) -> Đưa thí nghiệm phản bác 그러나 (라: 6 vị bán chạy hơn 24 vị) -> Giải thích lý do ~기 때문이다 (나) -> Khái quát bài học 이처럼 (다) -> (1).',
        evidenceSentenceId: 'tp2-s2',
      },
      {
        id: 'tp2-q3',
        number: 3,
        type: 'mcq',
        promptKr: '[유형 28~31] 지문 3의 빈칸 ( ㉠ )에 들어갈 말로 가장 알맞은 것을 고르십시오.',
        options: [
          { key: '1', text: '그 결과를 만들기 위해 기울인' },
          { key: '2', text: '타고난 지능과 운에 의존한' },
          { key: '3', text: '다른 사람과 점수를 비교하는' },
          { key: '4', text: '실수를 엄격하게 지적하고 꾸짖는' },
        ],
        correctKey: '1',
        explanationVn: 'Bổ nghĩa cho “구체적인 노력과 과정” (nỗ lực và quá trình cụ thể đã bỏ ra để tạo nên kết quả đó = 그 결과를 만들기 위해 기울인) -> (1).',
        evidenceSentenceId: 'tp2-s4',
      },
    ],
  },
];
