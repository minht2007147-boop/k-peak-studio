import type { UnitPack } from '../types';

/**
 * 6 Bonus Extended Reading Passages (1과+ to 6과+)
 * Fresh genres (interview, lifestyle blog, economic column, medical column, travel report, MZ workplace essay)
 * reusing Kyunghee 3 core vocabulary & grammar so students build real exam adaptability.
 */
export const BONUS_READING_PLUS_UNITS: UnitPack[] = [
  // ===================== 1과+ (KH3-R01+) =====================
  {
    id: 'kh3-read-plus-01',
    codeOverride: 'KH3-R01+',
    unitNumber: 1,
    isBonusPlus: true,
    isFreeOverride: true,
    unitRange: 'bonus',
    titleKr: '[인터뷰] 면접관이 말하는 ‘후광 효과’와 진짜 소통',
    titleVn: '[1과+ Mở rộng] Phỏng vấn nhà tuyển dụng: Hiệu ứng hào quang & Giao tiếp thật',
    skill: 'reading',
    level: 'Kyunghee 3+ · Bonus',
    estimatedMinutes: 14,
    questionTypes: ['Kéo thả Tiêu đề', 'Trắc nghiệm', 'Đúng/Sai (O/X)'],
    vocabList: [
      { id: 'bp1-1', unitNumber: 1, kr: '후광 효과', phonetic: '[후광 효꽈]', vn: 'Hiệu ứng hào quang (Halo Effect)', pos: 'Cụm danh từ', exampleKr: '밝은 인상이 전체 평가에 영향을 주는 후광 효과가 나타납니다.', exampleVn: 'Xuất hiện hiệu ứng hào quang khi ấn tượng sáng sủa ảnh hưởng tới toàn bộ đánh giá.' },
      { id: 'bp1-2', unitNumber: 1, kr: '경청하다', phonetic: '[경청하다]', vn: 'Lắng nghe chăm chú', pos: 'Động từ', exampleKr: '질문의 의도를 끝까지 경청하는 지원자가 돋보입니다.', exampleVn: 'Ứng viên lắng nghe chăm chú ý đồ câu hỏi đến cùng luôn nổi bật.' },
      { id: 'bp1-3', unitNumber: 1, kr: '일관되다', phonetic: '[일관되다]', vn: 'Nhất quán, trước sau như một', pos: 'Tính từ', exampleKr: '일관된 태도와 솔직한 답변이 신뢰를 만듭니다.', exampleVn: 'Thái độ nhất quán và câu trả lời chân thật tạo nên niềm tin.' },
      { id: 'bp1-4', unitNumber: 1, kr: '꾸미다', phonetic: '[꾸미다]', vn: 'Tô vẽ, trau chuốt bề ngoài', pos: 'Động từ', exampleKr: '과장되게 자신을 꾸미기보다 진심을 보여 주세요.', exampleVn: 'Hãy thể hiện sự chân thành thay vì tô vẽ bản thân quá mức.' },
    ],
    paragraphs: [
      {
        id: 'bp1-p1',
        slotBefore: { slotId: 'bp1-s1', label: '1' },
        paragraphTranslationVn:
          '15 năm làm công tác nhân sự, tôi nhận ra rằng một đặc điểm nổi bật ban đầu thường kéo theo đánh giá tích cực cho các phẩm chất khác — tâm lý học gọi đây là “hiệu ứng hào quang”. Ứng viên bước vào phòng với ánh mắt tự tin và lời chào rõ ràng thường tạo thiện cảm ngay từ phút đầu tiên.',
        evidencePhrasesVn: [
          'một đặc điểm nổi bật ban đầu thường kéo theo đánh giá tích cực cho các phẩm chất khác — tâm lý học gọi đây là “hiệu ứng hào quang”',
        ],
        sentences: [
          {
            id: 'bp1-1',
            text: '15년 동안 인사 담당자로 일하면서 저는 처음의 긍정적인 특징 하나가 그 사람의 다른 자질까지 좋게 보이게 만드는 ‘후광 효과’를 자주 목격했습니다.',
            vn: '15 năm làm công tác nhân sự, tôi thường chứng kiến “hiệu ứng hào quang” — khi một đặc điểm tích cực ban đầu khiến các phẩm chất khác của người đó cũng trông tốt đẹp theo.',
          },
          {
            id: 'bp1-2',
            text: '면접장에 들어설 때 안정된 시선과 또렷한 목소리로 인사하는 지원자는 시작부터 호감을 얻는 편입니다.',
            vn: 'Ứng viên bước vào phòng phỏng vấn với ánh mắt điềm tĩnh và giọng chào rõ ràng thường thuộc diện chiếm được thiện cảm ngay từ đầu.',
          },
        ],
      },
      {
        id: 'bp1-p2',
        slotBefore: { slotId: 'bp1-s2', label: '2' },
        paragraphTranslationVn:
          'Tuy nhiên, các nhà tuyển dụng giàu kinh nghiệm không chỉ dừng lại ở vẻ ngoài. Những ứng viên cuối cùng trúng tuyển không phải người tô vẽ câu trả lời hoa mỹ, mà là người lắng nghe chăm chú câu hỏi và trả lời nhất quán bằng trải nghiệm thực tế của chính mình.',
        evidencePhrasesVn: [
          'không phải người tô vẽ câu trả lời hoa mỹ, mà là người lắng nghe chăm chú câu hỏi và trả lời nhất quán bằng trải nghiệm thực tế',
        ],
        sentences: [
          {
            id: 'bp1-3',
            text: '하지만 경험 많은 면접관들은 결코 첫인상이라는 겉모습에만 머무르지 않습니다.',
            vn: 'Tuy nhiên những giám khảo giàu kinh nghiệm tuyệt đối không chỉ dừng lại ở vẻ bề ngoài mang tên ấn tượng đầu tiên.',
          },
          {
            id: 'bp1-4',
            text: '최종 합격하는 사람들은 답변을 화려하게 꾸미기보다 질문의 의도를 끝까지 경청하고 자신의 실제 경험을 일관되게 말하는 지원자들입니다.',
            vn: 'Những người đỗ cuối cùng là các ứng viên lắng nghe ý đồ câu hỏi đến cùng và kể lại nhất quán trải nghiệm thật thay vì tô vẽ câu trả lời hoa mỹ.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 'bp1-q1',
        number: 1,
        type: 'cross_pane_match',
        slotId: 'bp1-s1',
        promptKr: '첫 번째 문단 [1]에 알맞은 소제목을 연결하세요.',
        options: [
          { key: 'i', text: '면접 초반 호감을 좌우하는 후광 효과' },
          { key: 'ii', text: '최종 합격을 결정짓는 경청과 진정성' },
          { key: 'iii', text: '이력서 사진 촬영 시 주의할 복장 규정' },
        ],
        correctKey: 'i',
        explanationVn: 'Đoạn 1 giải thích “후광 효과” (hiệu ứng hào quang) giúp ứng viên chiếm thiện cảm đầu buổi phỏng vấn -> (i).',
        evidenceSentenceId: 'bp1-1',
      },
      {
        id: 'bp1-q2',
        number: 2,
        type: 'cross_pane_match',
        slotId: 'bp1-s2',
        promptKr: '두 번째 문단 [2]에 알맞은 소제목을 연결하세요.',
        options: [
          { key: 'i', text: '면접 초반 호감을 좌우하는 후광 효과' },
          { key: 'ii', text: '최종 합격을 결정짓는 경청과 진정성' },
          { key: 'iii', text: '이력서 사진 촬영 시 주의할 복장 규정' },
        ],
        correctKey: 'ii',
        explanationVn: 'Đoạn 2 khẳng định yếu tố quyết định đỗ cuối cùng là sự lắng nghe và trải nghiệm chân thật nhất quán -> (ii).',
        evidenceSentenceId: 'bp1-4',
      },
      {
        id: 'bp1-q3',
        number: 3,
        type: 'mcq',
        promptKr: '이 글에서 설명하는 ‘후광 효과’의 의미로 가장 알맞은 것은?',
        options: [
          { key: '1', text: '한 가지 두드러진 긍정적 특징이 다른 평가에도 좋은 영향을 주는 현상' },
          { key: '2', text: '면접 시간이 길어질수록 지원자의 집중력이 떨어지는 현상' },
          { key: '3', text: '화려한 어휘를 쓸수록 점수가 낮아지는 평가 방식' },
          { key: '4', text: '실제 경험보다 학점을 우선시하는 채용 기준' },
        ],
        correctKey: '1',
        explanationVn: 'Câu bp1-1 định nghĩa 후광 효과 là hiện tượng một đặc điểm tích cực ban đầu khiến các phẩm chất khác cũng được đánh giá tốt theo -> (1).',
        evidenceSentenceId: 'bp1-1',
      },
      {
        id: 'bp1-q4',
        number: 4,
        type: 'ox',
        promptKr: '"경험 많은 면접관들은 답변의 진실성보다 첫인상만으로 최종 합격자를 선발한다."',
        options: [
          { key: 'O', text: 'O (맞다 — Đúng)' },
          { key: 'X', text: 'X (틀리다 — Sai)' },
        ],
        correctKey: 'X',
        explanationVn: 'Sai (X). Câu bp1-3–bp1-4 nêu rõ giám khảo không dừng ở vẻ ngoài mà chọn người lắng nghe và chia sẻ trải nghiệm thực tế nhất quán.',
        evidenceSentenceId: 'bp1-4',
      },
    ],
  },

  // ===================== 2과+ (KH3-R02+) =====================
  {
    id: 'kh3-read-plus-02',
    codeOverride: 'KH3-R02+',
    unitNumber: 2,
    isBonusPlus: true,
    isFreeOverride: true,
    unitRange: 'bonus',
    titleKr: '[블로그] 미루는 습관을 이기는 ‘2분 법칙’ 실험기',
    titleVn: '[2과+ Mở rộng] Blog trải nghiệm: Chiến thắng bệnh trì hoãn bằng Quy tắc 2 phút',
    skill: 'reading',
    level: 'Kyunghee 3+ · Bonus',
    estimatedMinutes: 14,
    questionTypes: ['Điền chỗ trống (㉠/㉡)', 'Trắc nghiệm', 'Đúng/Sai (O/X)'],
    vocabList: [
      { id: 'bp2-1', unitNumber: 2, kr: '미루다', phonetic: '[미루다]', vn: 'Trì hoãn, khất lại', pos: 'Động từ', exampleKr: '귀찮은 일을 내일로 미루는 습관을 고치고 싶었어요.', exampleVn: 'Tôi muốn sửa thói quen trì hoãn việc ngại làm sang ngày mai.' },
      { id: 'bp2-2', unitNumber: 2, kr: '진입 장벽', phonetic: '[지닙 짱벽]', vn: 'Rào cản bắt đầu', pos: 'Cụm danh từ', exampleKr: '시작하는 진입 장벽을 낮추면 행동하기 쉬워집니다.', exampleVn: 'Hạ thấp rào cản bắt đầu sẽ giúp hành động dễ dàng hơn.' },
      { id: 'bp2-3', unitNumber: 2, kr: '관성', phonetic: '[관성]', vn: 'Quán tính', pos: 'Danh từ', exampleKr: '일단 시작하면 계속하게 되는 행동의 관성이 생깁니다.', exampleVn: 'Một khi đã bắt đầu sẽ tạo ra quán tính hành động tiếp tục làm.' },
      { id: 'bp2-4', unitNumber: 2, kr: '성취감', phonetic: '[성취감]', vn: 'Cảm giác thành tựu', pos: 'Danh từ', exampleKr: '작은 성공이 매일 성취감을 선물해 줍니다.', exampleVn: 'Thành công nhỏ mang lại cảm giác thành tựu mỗi ngày.' },
    ],
    paragraphs: [
      {
        id: 'bp2-p1',
        paragraphTranslationVn:
          'Trước đây cứ mỗi lần định viết báo cáo hay dọn phòng, tôi lại trì hoãn đến tận phút chót vì thấy quá nặng nề. Tháng trước, tôi bắt đầu thử nghiệm “Quy tắc 2 phút”: bất kỳ việc gì nếu chỉ mất dưới 2 phút thì làm ngay lập tức, còn việc lớn thì thu nhỏ bước khởi đầu xuống chỉ còn 2 phút.',
        evidencePhrasesVn: [
          'bất kỳ việc gì nếu chỉ mất dưới 2 phút thì làm ngay lập tức, còn việc lớn thì thu nhỏ bước khởi đầu xuống chỉ còn 2 phút',
        ],
        sentences: [
          {
            id: 'bp2-1',
            text: '예전의 저는 보고서를 쓰거나 방을 치우려고 할 때마다 부담감이 커서 마감 직전까지 일을 미루곤 했습니다.',
            vn: 'Tôi của trước đây mỗi khi định viết báo cáo hay dọn phòng đều thấy áp lực lớn nên thường trì hoãn đến sát hạn chót.',
          },
          {
            id: 'bp2-2',
            text: '그러던 지난달부터 2분 안에 끝나는 일은 즉시 처리하고, 큰 과제는 시작 단계를 2분짜리 행동으로 줄이는 ‘2분 법칙’을 실천해 보았습니다.',
            vn: 'Từ tháng trước, tôi đã thử thực hành “Quy tắc 2 phút”: việc xong trong 2 phút thì xử lý ngay, còn bài tập lớn thì rút gọn bước mở đầu thành hành động 2 phút.',
          },
        ],
      },
      {
        id: 'bp2-p2',
        paragraphTranslationVn:
          'Thay vì đặt mục tiêu “Học tiếng Hàn 2 tiếng”, tôi chỉ đặt mục tiêu “Mở giáo trình và đọc to 1 câu”. Điều kỳ diệu là một khi đã ngồi vào bàn và vượt qua rào cản bắt đầu, nhờ quán tính tôi thường tự nhiên học tiếp suốt 40–50 phút.',
        evidencePhrasesVn: [
          'một khi đã ngồi vào bàn và vượt qua rào cản bắt đầu, nhờ quán tính tôi thường tự nhiên học tiếp suốt 40–50 phút',
        ],
        sentences: [
          {
            id: 'bp2-3',
            text: '‘한국어 2시간 공부하기’ 대신 ‘교재를 펼치고 한 문장만 소리 내어 읽기’를 목표로 삼은 것입니다.',
            vn: 'Thay vì “Học tiếng Hàn 2 tiếng”, tôi lấy “Mở giáo trình và đọc to đúng một câu” làm mục tiêu.',
          },
          {
            id: 'bp2-4',
            text: '신기하게도 일단 책상에 앉아 시작의 진입 장벽을 넘어서자, 관성 덕분에 자연스럽게 40~50분씩 공부를 이어 가게 되더라고요.',
            vn: 'Kỳ diệu thay, một khi đã ngồi vào bàn vượt qua rào cản bắt đầu, nhờ quán tính mà tôi tự nhiên học tiếp 40–50 phút liền.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 'bp2-q1',
        number: 1,
        type: 'inline_input',
        promptKr: '큰 과제의 시작 단계를 짧게 줄여 즉시 실행하게 돕는 이 글의 핵심 법칙 이름은? (숫자+분 법칙)',
        inlinePrefixKr: '미루는 습관을 고치기 위해 글쓴이가 실천한 방법은',
        inlineSuffixKr: '입니다.',
        options: [],
        correctKey: '2분 법칙',
        acceptedAnswers: ['2분 법칙', '2분', '이분 법칙'],
        explanationVn: 'Câu bp2-2 nêu rõ phương pháp được tác giả áp dụng là “2분 법칙” (Quy tắc 2 phút).',
        evidenceSentenceId: 'bp2-2',
      },
      {
        id: 'bp2-q2',
        number: 2,
        type: 'mcq',
        promptKr: '글쓴이가 ‘교재를 펼치고 한 문장만 읽기’로 목표를 바꾼 뒤 나타난 변화는?',
        options: [
          { key: '1', text: '딱 한 문장만 읽고 바로 잠자리에 들었다.' },
          { key: '2', text: '시작의 장벽을 넘자 관성 덕분에 40~50분씩 공부를 이어 갔다.' },
          { key: '3', text: '부담감이 더 커져서 공부를 아예 포기했다.' },
          { key: '4', text: '교재 대신 스마트폰 게임만 하게 되었다.' },
        ],
        correctKey: '2',
        explanationVn: 'Câu bp2-4 kể lại nhờ vượt qua rào cản bắt đầu, theo quán tính tác giả đã tự nhiên học tiếp 40–50 phút -> (2).',
        evidenceSentenceId: 'bp2-4',
      },
      {
        id: 'bp2-q3',
        number: 3,
        type: 'ox',
        promptKr: '"2분 법칙은 큰 과제를 처음부터 2시간 이상 쉬지 않고 끝내야 한다는 규칙이다."',
        options: [
          { key: 'O', text: 'O (맞다 — Đúng)' },
          { key: 'X', text: 'X (틀리다 — Sai)' },
        ],
        correctKey: 'X',
        explanationVn: 'Sai (X). Quy tắc 2 phút là thu nhỏ bước khởi đầu của việc lớn xuống hành động chỉ mất 2 phút để dễ bắt đầu.',
        evidenceSentenceId: 'bp2-2',
      },
    ],
  },

  // ===================== 3과+ (KH3-R03+) =====================
  {
    id: 'kh3-read-plus-03',
    codeOverride: 'KH3-R03+',
    unitNumber: 3,
    isBonusPlus: true,
    isFreeOverride: true,
    unitRange: 'bonus',
    titleKr: '[문화 칼럼] 모바일 쿠폰 선물과 현대 한국인의 정(情)',
    titleVn: '[3과+ Mở rộng] Quà tặng phiếu điện tử & Văn hóa chữ Tình thời số hóa',
    skill: 'reading',
    level: 'Kyunghee 3+ · Bonus',
    estimatedMinutes: 14,
    questionTypes: ['Sơ đồ / Bảng', 'Trắc nghiệm', 'Đúng/Sai (O/X)'],
    vocabList: [
      { id: 'bp3-1', unitNumber: 3, kr: '모바일 상품권', phonetic: '[모바일 상품꿘]', vn: 'Phiếu quà tặng điện tử', pos: 'Cụm danh từ', exampleKr: '생일에 메신저로 모바일 상품권을 보내는 문화가 흔합니다.', exampleVn: 'Văn hóa gửi phiếu quà tặng điện tử qua ứng dụng nhắn tin dịp sinh nhật rất phổ biến.' },
      { id: 'bp3-2', unitNumber: 3, kr: '안부를 묻다', phonetic: '[안부를 묻따]', vn: 'Hỏi thăm sức khỏe / tình hình', pos: 'Cụm động từ', exampleKr: '커피 쿠폰 한 장으로 가볍게 안부를 묻곤 합니다.', exampleVn: 'Người ta thường hỏi thăm nhau nhẹ nhàng bằng một phiếu cà phê.' },
      { id: 'bp3-3', unitNumber: 3, kr: '취향을 존중하다', phonetic: '[취향을 존중하다]', vn: 'Tôn trọng sở thích cá nhân', pos: 'Cụm động từ', exampleKr: '받는 사람이 직접 색상을 고를 수 있어 취향을 존중합니다.', exampleVn: 'Người nhận tự chọn màu sắc nên rất tôn trọng sở thích cá nhân.' },
      { id: 'bp3-4', unitNumber: 3, kr: '성의가 없다', phonetic: '[성의가 업따]', vn: 'Thiếu thành ý', pos: 'Cụm tính từ', exampleKr: '짧은 손 편지 메시지를 덧붙이면 성의가 없다는 오해를 막아요.', exampleVn: 'Đính kèm lời nhắn viết tay ngắn giúp tránh hiểu lầm là thiếu thành ý.' },
    ],
    paragraphs: [
      {
        id: 'bp3-p1',
        paragraphTranslationVn:
          'Ngày nay ở Hàn Quốc, hình ảnh gửi tặng phiếu cà phê hay bánh kem qua ứng dụng nhắn tin để chúc mừng sinh nhật hoặc hỏi thăm nhau đã trở nên vô cùng quen thuộc. Nhiều tính năng còn cho phép người nhận tự nhập địa chỉ và chọn màu sắc/mùi hương ưa thích, giúp giảm gánh nặng cho cả người tặng lẫn người nhận.',
        evidencePhrasesVn: [
          'cho phép người nhận tự nhập địa chỉ và chọn màu sắc/mùi hương ưa thích',
        ],
        sentences: [
          {
            id: 'bp3-1',
            text: '오늘날 한국에서는 멀리 떨어져 있는 친구의 생일을 축하하거나 고마운 마음을 전할 때 메신저로 모바일 상품권을 보내는 모습이 일상화되었습니다.',
            vn: 'Ngày nay ở Hàn Quốc, việc gửi phiếu quà tặng điện tử qua tin nhắn để mừng sinh nhật bạn ở xa hay bày tỏ lòng biết ơn đã trở thành chuyện thường ngày.',
          },
          {
            id: 'bp3-2',
            text: '특히 받는 사람이 직접 배송지와 색상·향기를 고를 수 있는 기능 덕분에 서로의 취향을 존중하면서도 부담 없이 정을 나눌 수 있습니다.',
            vn: 'Đặc biệt nhờ tính năng để người nhận tự chọn địa chỉ giao hàng và màu sắc/mùi hương, đôi bên vừa tôn trọng sở thích nhau vừa sẻ chia tình cảm không áp lực.',
          },
        ],
      },
      {
        id: 'bp3-p2',
        paragraphTranslationVn:
          'Tất nhiên cũng có ý kiến tiếc nuối rằng quà tặng điện tử đôi khi hơi thiếu hơi ấm so với quà trao tận tay. Tuy nhiên nếu gửi kèm một tấm thiệp điện tử có vài dòng nhắn chân thành gọi đúng tên người nhận, công nghệ số vẫn trở thành chiếc cầu nối ấm áp gắn kết tình cảm.',
        evidencePhrasesVn: [
          'gửi kèm một tấm thiệp điện tử có vài dòng nhắn chân thành',
        ],
        sentences: [
          {
            id: 'bp3-3',
            text: '물론 클릭 몇 번으로 끝나는 선물이 직접 만나 건네는 선물보다 성의가 부족해 보인다는 아쉬움의 목소리도 있습니다.',
            vn: 'Tất nhiên cũng có ý kiến tiếc nuối rằng món quà chỉ mất vài cú nhấp chuột trông hơi thiếu thành ý so với quà gặp mặt trao tận tay.',
          },
          {
            id: 'bp3-4',
            text: '하지만 쿠폰만 덜렁 보내기보다 상대방을 생각하는 진심 어린 메시지 카드를 함께 덧붙인다면 디지털 선물도 충분히 따뜻한 정을 전하는 매개체가 됩니다.',
            vn: 'Nhưng thay vì chỉ gửi trơ trọi mã phiếu, nếu đính kèm thiệp nhắn gửi chân thành nghĩ tới đối phương thì quà số vẫn đủ sức làm cầu nối truyền tải tình cảm ấm áp.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 'bp3-q1',
        number: 1,
        type: 'summary_drag',
        promptKr: '글의 핵심 요약을 완성하세요.',
        summaryBeforeKr: '모바일 선물에 진심 어린',
        summaryAfterKr: '을(를) 함께 덧붙이면 디지털 기술로도 따뜻한 정을 전할 수 있다.',
        options: [
          { key: 'a', text: '메시지 카드' },
          { key: 'b', text: '영수증 사본' },
          { key: 'c', text: '환불 규정서' },
        ],
        correctKey: 'a',
        explanationVn: 'Câu bp3-4 nhấn mạnh đính kèm thiệp nhắn chân thành (진심 어린 메시지 카드) giúp truyền tải tình cảm ấm áp -> (a).',
        evidenceSentenceId: 'bp3-4',
      },
      {
        id: 'bp3-q2',
        number: 2,
        type: 'mcq',
        promptKr: '모바일 선물하기 서비스의 장점으로 본문에 언급된 것은?',
        options: [
          { key: '1', text: '받는 사람이 직접 배송지와 색상·향기를 고를 수 있어 취향을 존중한다.' },
          { key: '2', text: '직접 포장지를 사서 손으로 포장하는 시간을 늘려 준다.' },
          { key: '3', text: '메시지 없이 보내야 더 예의 바르게 여겨진다.' },
          { key: '4', text: '같은 도시에 사는 사람에게만 보낼 수 있다.' },
        ],
        correctKey: '1',
        explanationVn: 'Câu bp3-2 nêu rõ ưu điểm người nhận tự chọn địa chỉ và màu/mùi hương giúp tôn trọng sở thích -> (1).',
        evidenceSentenceId: 'bp3-2',
      },
      {
        id: 'bp3-q3',
        number: 3,
        type: 'ox',
        promptKr: '"글쓴이는 모바일 상품권이 정을 해치므로 사용을 중단해야 한다고 주장한다."',
        options: [
          { key: 'O', text: 'O (맞다 — Đúng)' },
          { key: 'X', text: 'X (틀리다 — Sai)' },
        ],
        correctKey: 'X',
        explanationVn: 'Sai (X). Tác giả ủng hộ việc dùng kèm lời nhắn chân thành để biến quà điện tử thành cầu nối tình cảm ấm áp.',
        evidenceSentenceId: 'bp3-4',
      },
    ],
  },

  // ===================== 4과+ (KH3-R04+) =====================
  {
    id: 'kh3-read-plus-04',
    codeOverride: 'KH3-R04+',
    unitNumber: 4,
    isBonusPlus: true,
    isFreeOverride: false,
    unitRange: 'bonus',
    titleKr: '[건강 리포트] 디지털 눈 피로와 ‘20-20-20’ 눈 휴식법',
    titleVn: '[4과+ Mở rộng] Báo cáo sức khỏe: Mỏi mắt kỹ thuật số & Quy tắc nghỉ mắt 20-20-20',
    skill: 'reading',
    level: 'Kyunghee 3+ · Bonus',
    estimatedMinutes: 14,
    questionTypes: ['Điền chỗ trống (㉠/㉡)', 'Ma trận', 'Đúng/Sai (O/X)'],
    paragraphs: [
      {
        id: 'bp4-p1',
        paragraphTranslationVn:
          'Khi nhìn chằm chằm vào màn hình máy tính hoặc điện thoại thông minh trong thời gian dài, số lần chớp mắt tự nhiên giảm xuống chưa đầy một phần ba bình thường, gây khô mắt và nhức mỏi. Để bảo vệ thị lực, các bác sĩ nhãn khoa khuyên áp dụng quy tắc “20-20-20”: cứ mỗi 20 phút làm việc với màn hình, hãy nhìn ra vật ở xa 20 feet (khoảng 6 mét) trong 20 giây.',
        evidencePhrasesVn: [
          'số lần chớp mắt tự nhiên giảm xuống chưa đầy một phần ba bình thường',
          'cứ mỗi 20 phút làm việc với màn hình, hãy nhìn ra vật ở xa 20 feet (khoảng 6 mét) trong 20 giây',
        ],
        sentences: [
          {
            id: 'bp4-1',
            text: '컴퓨터나 스마트폰 화면을 오랫동안 집중해서 바라보면 눈을 깜빡이는 횟수가 평소의 3분의 1 이하로 줄어들어 안구 건조증과 두통이 생기기 쉽습니다.',
            vn: 'Khi tập trung nhìn màn hình máy tính hay điện thoại lâu, số lần chớp mắt giảm xuống dưới 1/3 bình thường nên rất dễ gây khô mắt và đau đầu.',
          },
          {
            id: 'bp4-2',
            text: '안과 전문의들은 시력을 보호하기 위해 화면을 20분 본 뒤에는 약 6미터 떨어진 먼 곳을 20초 동안 바라보는 ‘20-20-20 법칙’을 권장합니다.',
            vn: 'Các bác sĩ chuyên khoa mắt khuyên áp dụng “quy tắc 20-20-20”: sau 20 phút nhìn màn hình, hãy nhìn ra xa khoảng 6 mét trong vòng 20 giây để bảo vệ thị lực.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 'bp4-q1',
        number: 1,
        type: 'flow_chart',
        promptKr: '20-20-20 눈 휴식법 순서도의 빈칸 [1]에 알맞은 시간(숫자+초)을 쓰세요.',
        flowSteps: [
          { labelKr: '1단계: 모니터·스마트폰 20분 작업' },
          { labelKr: '2단계: 약 6미터 먼 곳을', blankIndex: 1 },
          { labelKr: '3단계: 눈 근육 긴장 완화 및 건조 예방' },
        ],
        options: [],
        correctKey: '20초',
        acceptedAnswers: ['20초', '20', '이십 초'],
        explanationVn: 'Câu bp4-2 nêu rõ nhìn vật ở xa khoảng 6 mét trong vòng 20 giây (20초 동안) -> 20초.',
        evidenceSentenceId: 'bp4-2',
      },
      {
        id: 'bp4-q2',
        number: 2,
        type: 'matrix',
        matrixColumns: ['A', 'B', 'C'],
        promptKr:
          '화면을 오래 볼 때 안구 건조증이 생기는 직접적인 원인은? (A: 눈 깜빡임 횟수 감소 / B: 안경 무게 증가 / C: 실내 온도 상승)',
        options: [
          { key: 'A', text: '눈 깜빡임 횟수 감소' },
          { key: 'B', text: '안경 무게 증가' },
          { key: 'C', text: '실내 온도 상승' },
        ],
        correctKey: 'A',
        explanationVn: 'Câu bp4-1 giải thích do số lần chớp mắt giảm xuống dưới 1/3 bình thường (눈을 깜빡이는 횟수가 줄어들어) -> A.',
        evidenceSentenceId: 'bp4-1',
      },
      {
        id: 'bp4-q3',
        number: 3,
        type: 'ox',
        promptKr: '"화면에 집중할수록 평소보다 눈을 세 배 이상 더 자주 깜빡이게 된다."',
        options: [
          { key: 'O', text: 'O (맞다 — Đúng)' },
          { key: 'X', text: 'X (틀리다 — Sai)' },
        ],
        correctKey: 'X',
        explanationVn: 'Sai (X). Số lần chớp mắt GIẢM xuống dưới 1/3 bình thường chứ không phải tăng gấp 3.',
        evidenceSentenceId: 'bp4-1',
      },
    ],
  },

  // ===================== 5과+ (KH3-R05+) =====================
  {
    id: 'kh3-read-plus-05',
    codeOverride: 'KH3-R05+',
    unitNumber: 5,
    isBonusPlus: true,
    isFreeOverride: false,
    unitRange: 'bonus',
    titleKr: '[트렌드] 일과 휴가를 동시에, 제주도 ‘워케이션’ 열풍',
    titleVn: '[5과+ Mở rộng] Xu hướng Workation tại đảo Jeju: Vừa làm việc từ xa vừa nghỉ dưỡng',
    skill: 'reading',
    level: 'Kyunghee 3+ · Bonus',
    estimatedMinutes: 14,
    questionTypes: ['Kéo thả Tiêu đề', 'Trắc nghiệm', 'Đúng/Sai (O/X)'],
    paragraphs: [
      {
        id: 'bp5-p1',
        slotBefore: { slotId: 'bp5-s1', label: '1' },
        paragraphTranslationVn:
          '“Workation” — ghép từ Work (làm việc) và Vacation (kỳ nghỉ) — là hình thức mang laptop đến vùng biển hay núi yên bình để ban ngày làm việc từ xa, buổi tối tận hưởng thiên nhiên. Gần đây đảo Jeju và tỉnh Gangwon đang thu hút đông đảo nhân viên trẻ nhờ xây dựng nhiều không gian làm việc chung nhìn ra biển.',
        evidencePhrasesVn: [
          'ban ngày làm việc từ xa, buổi tối tận hưởng thiên nhiên',
        ],
        sentences: [
          {
            id: 'bp5-1',
            text: '일(Work)과 휴가(Vacation)를 합친 ‘워케이션’은 휴양지에 머물며 낮에는 원격으로 본사 업무를 처리하고 퇴근 후에는 자연 속에서 휴식을 즐기는 새로운 근무 방식입니다.',
            vn: '“Workation” kết hợp giữa làm việc và kỳ nghỉ là phương thức làm việc mới: lưu trú tại điểm nghỉ dưỡng, ban ngày xử lý việc công ty từ xa và sau giờ tan làm thì tận hưởng nghỉ ngơi giữa thiên nhiên.',
          },
          {
            id: 'bp5-2',
            text: '최근 제주도와 강원도는 바다가 보이는 공유 오피스를 확충하면서 젊은 직장인들에게 큰 호응을 얻고 있습니다.',
            vn: 'Gần đây đảo Jeju và Gangwon mở rộng các văn phòng chia sẻ nhìn ra biển nên nhận được sự hưởng ứng lớn từ giới nhân viên trẻ.',
          },
        ],
      },
      {
        id: 'bp5-p2',
        slotBefore: { slotId: 'bp5-s2', label: '2' },
        paragraphTranslationVn:
          'Workation không chỉ giúp người lao động tái tạo năng lượng và giảm hội chứng kiệt sức (burnout) mà còn giúp các địa phương thu hút du khách lưu trú dài ngày vào mùa thấp điểm. Nhờ vậy, đây được đánh giá là mô hình cùng có lợi cho cả doanh nghiệp, nhân viên lẫn kinh tế vùng.',
        evidencePhrasesVn: [
          'mô hình cùng có lợi cho cả doanh nghiệp, nhân viên lẫn kinh tế vùng',
        ],
        sentences: [
          {
            id: 'bp5-3',
            text: '워케이션은 직장인의 번아웃을 예방해 업무 창의성을 높여 줄 뿐만 아니라, 비수기에도 장기 체류 관광객을 유치해 지역 상권에 활력을 불어넣습니다.',
            vn: 'Workation không những ngăn ngừa kiệt sức giúp tăng sự sáng tạo của nhân viên, mà còn thu hút khách lưu trú dài ngày cả mùa thấp điểm, thổi sức sống cho thương mại địa phương.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 'bp5-q1',
        number: 1,
        type: 'cross_pane_match',
        slotId: 'bp5-s1',
        promptKr: '문단 [1]의 소제목을 고르세요.',
        options: [
          { key: 'i', text: '워케이션의 개념과 휴양지 공유 오피스의 인기' },
          { key: 'ii', text: '직장인과 지역 경제가 모두 상생하는 일석이조 효과' },
          { key: 'iii', text: '제주도 항공권을 가장 싸게 예매하는 요일' },
        ],
        correctKey: 'i',
        explanationVn: 'Đoạn 1 định nghĩa Workation và sự hưởng ứng đối với văn phòng chia sẻ ở Jeju/Gangwon -> (i).',
        evidenceSentenceId: 'bp5-1',
      },
      {
        id: 'bp5-q2',
        number: 2,
        type: 'cross_pane_match',
        slotId: 'bp5-s2',
        promptKr: '문단 [2]의 소제목을 고르세요.',
        options: [
          { key: 'i', text: '워케이션의 개념과 휴양지 공유 오피스의 인기' },
          { key: 'ii', text: '직장인과 지역 경제가 모두 상생하는 일석이조 효과' },
          { key: 'iii', text: '제주도 항공권을 가장 싸게 예매하는 요일' },
        ],
        correctKey: 'ii',
        explanationVn: 'Đoạn 2 nêu lợi ích kép cho cả nhân viên (chống burnout) lẫn thương mại vùng mùa thấp điểm -> (ii).',
        evidenceSentenceId: 'bp5-3',
      },
      {
        id: 'bp5-q3',
        number: 3,
        type: 'ox',
        promptKr: '"워케이션에 참여하는 동안에는 회사 업무를 전혀 하지 않고 휴가만 보낸다."',
        options: [
          { key: 'O', text: 'O (맞다 — Đúng)' },
          { key: 'X', text: 'X (틀리다 — Sai)' },
        ],
        correctKey: 'X',
        explanationVn: 'Sai (X). Ban ngày vẫn làm việc từ xa bình thường, sau giờ tan làm mới nghỉ dưỡng.',
        evidenceSentenceId: 'bp5-1',
      },
    ],
  },

  // ===================== 6과+ (KH3-R06+) =====================
  {
    id: 'kh3-read-plus-06',
    codeOverride: 'KH3-R06+',
    unitNumber: 6,
    isBonusPlus: true,
    isFreeOverride: false,
    unitRange: 'bonus',
    titleKr: '[직장 에세이] 상처 주지 않고 현명하게 거절하는 대화법',
    titleVn: '[6과+ Mở rộng] Nghệ thuật từ chối khéo léo nơi công sở mà không làm mất lòng',
    skill: 'reading',
    level: 'Kyunghee 3+ · Bonus',
    estimatedMinutes: 14,
    questionTypes: ['Sơ đồ / Bảng', 'Trắc nghiệm', 'Đúng/Sai (O/X)'],
    paragraphs: [
      {
        id: 'bp6-p1',
        paragraphTranslationVn:
          'Nhiều nhân viên mới vì sợ làm xấu mối quan hệ với đồng nghiệp nên dù đang quá tải vẫn miễn cưỡng nhận lời nhờ vả, cuối cùng làm trễ cả công việc chính của mình. Kỹ năng từ chối khéo léo bắt đầu bằng công thức “Cảm ơn / Đồng cảm → Lý do khách quan → Đề xuất phương án thay thế”: ví dụ “Cảm ơn anh đã tin tưởng giao việc, nhưng chiều nay em phải nộp báo cáo gấp nên sáng mai 10 giờ em hỗ trợ anh có được không ạ?”.',
        evidencePhrasesVn: [
          'Cảm ơn / Đồng cảm → Lý do khách quan → Đề xuất phương án thay thế',
        ],
        sentences: [
          {
            id: 'bp6-1',
            text: '많은 신입 사원들이 동료와의 관계가 나빠질까 봐 업무가 밀려 있는데도 부탁을 무리하게 수락했다가 정작 자신의 마감 기한을 놓치곤 합니다.',
            vn: 'Nhiều nhân viên mới vì sợ quan hệ với đồng nghiệp xấu đi nên dù việc đang tồn đọng vẫn miễn cưỡng nhận lời nhờ vả, rồi lại lỡ mất hạn chót của chính mình.',
          },
          {
            id: 'bp6-2',
            text: '현명하게 거절하려면 무조건 “안 돼요”라고 말하기보다 먼저 상대의 상황에 공감한 뒤, 현재 일정을 솔직히 설명하고 가능한 대안 시간을 제안하는 ‘쿠션 화법’이 효과적입니다.',
            vn: 'Muốn từ chối khéo léo, thay vì nói thẳng “Không được”, cách nói đệm hiệu quả là đồng cảm với tình huống của đối phương trước, giải thích thật lịch trình hiện tại rồi đề xuất khung giờ thay thế khả thi.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 'bp6-q1',
        number: 1,
        type: 'summary_drag',
        promptKr: '현명한 거절 대화법 요약을 완성하세요.',
        summaryBeforeKr: '상대의 상황에 먼저 공감한 뒤 일정을 설명하고 대안을 제시하는',
        summaryAfterKr: '을(를) 쓰면 관계를 해치지 않고 거절할 수 있다.',
        options: [
          { key: 'a', text: '쿠션 화법' },
          { key: 'b', text: '명령 화법' },
          { key: 'c', text: '침묵 대응' },
        ],
        correctKey: 'a',
        explanationVn: 'Câu bp6-2 gọi kỹ thuật nói giảm/đệm khi từ chối là “쿠션 화법” -> (a).',
        evidenceSentenceId: 'bp6-2',
      },
      {
        id: 'bp6-q2',
        number: 2,
        type: 'mcq',
        promptKr: '쿠션 화법을 적용한 거절 표현으로 가장 자연스러운 것은?',
        options: [
          { key: '1', text: '저도 지금 바쁘니까 다른 사람한테 알아서 부탁하세요.' },
          { key: '2', text: '도와드리고 싶은데 오늘 오후 마감 보고서가 있어서 내일 오전에 도와드려도 될까요?' },
          { key: '3', text: '일단 알겠다고 한 뒤 마감일까지 연락을 받지 않는다.' },
          { key: '4', text: '왜 매번 저한테만 일을 시키시는지 이해가 안 됩니다.' },
        ],
        correctKey: '2',
        explanationVn: 'Câu (2) thể hiện thiện chí + nêu lý do lịch trình rõ ràng + đề xuất thời gian thay thế vào sáng mai -> chuẩn 쿠션 화법.',
        evidenceSentenceId: 'bp6-2',
      },
      {
        id: 'bp6-q3',
        number: 3,
        type: 'ox',
        promptKr: '"동료와의 관계를 지키려면 내 마감 기한을 놓치더라도 모든 부탁을 수락해야 한다."',
        options: [
          { key: 'O', text: 'O (맞다 — Đúng)' },
          { key: 'X', text: 'X (틀리다 — Sai)' },
        ],
        correctKey: 'X',
        explanationVn: 'Sai (X). Nhận lời quá sức làm trễ hạn công việc chính là thói quen cần khắc phục bằng cách từ chối khéo léo.',
        evidenceSentenceId: 'bp6-1',
      },
    ],
  },
];
