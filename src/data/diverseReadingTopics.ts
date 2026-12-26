import type { UnitPack } from '../types';

/**
 * 6 Brand-New Diverse Reading Topic Packs (KH3-R16 to KH3-R21)
 * Covering K-Food Fermentation, Mental Health & Burnout, Hanok Architecture,
 * Pet Culture (Petiquette), Webtoon/K-Content, and Seoul Climate Smart Transit.
 * Each unit includes full bilingual paragraph/sentence translations, paraphrase radar pairs,
 * and 15 curated intermediate Korean exam vocabulary items.
 */
export const DIVERSE_READING_TOPICS: UnitPack[] = [
  // ===================== KH3-R16: K-FOOD & FERMENTATION SCIENCE =====================
  {
    id: 'kh3-read-16',
    codeOverride: 'KH3-R16',
    unitNumber: 16,
    isBonusPlus: true,
    isFreeOverride: true,
    unitRange: 'bonus',
    titleKr: '[식문화·과학] 발효 음식의 과학과 한식의 세계화',
    titleVn: '[Chủ đề K-Food] Khoa học thực phẩm lên men & Toàn cầu hóa ẩm thực Hàn Quốc',
    skill: 'reading',
    level: 'Kyunghee 3+ · Chủ đề đa dạng',
    estimatedMinutes: 15,
    questionTypes: ['Kéo thả Tiêu đề', 'Chọn ý chính', 'Đúng/Sai (O/X)'],
    vocabList: [
      { id: 'dr16-v1', unitNumber: 16, kr: '발효', phonetic: '[발효]', vn: 'Sự lên men', pos: 'Danh từ', exampleKr: '김치와 된장은 대표적인 한국 발효 음식입니다.', exampleVn: 'Kimchi và tương đậu là những món ăn lên men tiêu biểu của Hàn Quốc.' },
      { id: 'dr16-v2', unitNumber: 16, kr: '유산균', phonetic: '[유산균]', vn: 'Vi khuẩn axit lactic (lợi khuẩn)', pos: 'Danh từ', exampleKr: '잘 익은 김치에는 장 건강에 좋은 유산균이 풍부합니다.', exampleVn: 'Trong kimchi chín ngấu có rất nhiều lợi khuẩn tốt cho đường ruột.' },
      { id: 'dr16-v3', unitNumber: 16, kr: '숙성되다', phonetic: '[숙썽되다]', vn: 'Được ủ chín, lên men ngấu', pos: 'Động từ', exampleKr: '항아리 속에서 천천히 숙성될수록 맛이 깊어집니다.', exampleVn: 'Càng được ủ chín từ từ trong chum thì hương vị càng đậm đà.' },
      { id: 'dr16-v4', unitNumber: 16, kr: '저장성', phonetic: '[저장썽]', vn: 'Khả năng bảo quản lâu dài', pos: 'Danh từ', exampleKr: '옛날에는 겨울을 나기 위해 저장성이 뛰어난 음식을 만들었습니다.', exampleVn: 'Ngày xưa người ta làm món ăn bảo quản lâu để vượt qua mùa đông.' },
      { id: 'dr16-v5', unitNumber: 16, kr: '감칠맛', phonetic: '[감칠맏]', vn: 'Vị ngọt đậm đà (umami)', pos: 'Danh từ', exampleKr: '된장찌개의 깊은 감칠맛은 외국인들도 좋아합니다.', exampleVn: 'Vị ngọt đậm đà sâu lắng của canh tương đậu người nước ngoài cũng thích.' },
      { id: 'dr16-v6', unitNumber: 16, kr: '영양소', phonetic: '[영양소]', vn: 'Chất dinh dưỡng', pos: 'Danh từ', exampleKr: '발효 과정을 거치면 몸에 흡수되기 쉬운 영양소가 늘어납니다.', exampleVn: 'Qua quá trình lên men, các dưỡng chất dễ hấp thụ vào cơ thể tăng lên.' },
      { id: 'dr16-v7', unitNumber: 16, kr: '소화 흡수', phonetic: '[소화 흡쑤]', vn: 'Tiêu hóa và hấp thụ', pos: 'Cụm danh từ', exampleKr: '발효 식품은 소화 흡수를 도와 속을 편안하게 합니다.', exampleVn: 'Thực phẩm lên men hỗ trợ tiêu hóa hấp thụ giúp bụng dễ chịu.' },
      { id: 'dr16-v8', unitNumber: 16, kr: '미생물', phonetic: '[미생물]', vn: 'Vi sinh vật', pos: 'Danh từ', exampleKr: '눈에 보이지 않는 미생물이 음식의 풍미를 바꿉니다.', exampleVn: 'Các vi sinh vật mắt thường không thấy làm biến đổi hương vị món ăn.' },
      { id: 'dr16-v9', unitNumber: 16, kr: '현지화하다', phonetic: '[현지화하다]', vn: 'Bản địa hóa', pos: 'Động từ', exampleKr: '해외 식당들은 매운맛을 줄여 한식을 현지화하고 있습니다.', exampleVn: 'Các nhà hàng nước ngoài đang bản địa hóa món Hàn bằng cách giảm cay.' },
      { id: 'dr16-v10', unitNumber: 16, kr: '채식주의자', phonetic: '[채식쭈의자]', vn: 'Người ăn chay', pos: 'Danh từ', exampleKr: '나물 위주의 한식은 해외 채식주의자들에게 큰 인기입니다.', exampleVn: 'Món Hàn thiên về rau trộn rất được người ăn chay nước ngoài ưa chuộng.' },
      { id: 'dr16-v11', unitNumber: 16, kr: '각광받다', phonetic: '[각꽝받따]', vn: 'Được chú ý, săn đón nồng nhiệt', pos: 'Động từ', exampleKr: '건강식으로 알려진 한식이 전 세계에서 각광받고 있습니다.', exampleVn: 'Ẩm thực Hàn được biết đến như món ăn lành mạnh đang rất được săn đón toàn cầu.' },
      { id: 'dr16-v12', unitNumber: 16, kr: '고유하다', phonetic: '[고유하다]', vn: 'Đặc trưng, vốn có riêng', pos: 'Tính từ', exampleKr: '한식 고유의 깊은 맛을 지키면서 다양하게 발전하고 있습니다.', exampleVn: 'Ẩm thực Hàn đang phát triển đa dạng đồng thời giữ trọn vị đậm đặc trưng.' },
      { id: 'dr16-v13', unitNumber: 16, kr: '식재료', phonetic: '[식째료]', vn: 'Nguyên liệu nấu ăn', pos: 'Danh từ', exampleKr: '제철 식재료를 사용하면 영양과 맛이 훨씬 뛰어납니다.', exampleVn: 'Nếu dùng nguyên liệu theo mùa thì dinh dưỡng và hương vị vượt trội hơn.' },
      { id: 'dr16-v14', unitNumber: 16, kr: '균형 잡히다', phonetic: '[균형 자피다]', vn: 'Cân bằng, hài hòa', pos: 'Cụm tính từ', exampleKr: '밥과 국, 반찬으로 이루어진 한식은 균형 잡힌 식단입니다.', exampleVn: 'Bữa cơm Hàn gồm cơm, canh và món phụ là thực đơn rất cân bằng.' },
      { id: 'dr16-v15', unitNumber: 16, kr: '재조명되다', phonetic: '[재조명되다]', vn: 'Được nhìn nhận, đánh giá lại giá trị', pos: 'Động từ', exampleKr: '면역력이 중요해지면서 전통 발효 음식의 가치가 재조명되고 있습니다.', exampleVn: 'Khi miễn dịch trở nên quan trọng, giá trị món lên men truyền thống đang được nhìn nhận lại.' },
    ],
    paragraphs: [
      {
        id: 'r16-p1',
        slotBefore: { slotId: 'r16-s1', label: '1' },
        paragraphTranslationVn:
          'Kimchi, tương đậu (doenjang) và nước tương (ganjang) là những thực phẩm lên men tiêu biểu của Hàn Quốc, ra đời từ trí tuệ bảo quản rau củ qua mùa đông khắc nghiệt. Trong quá trình ủ chín chậm rãi, các vi sinh vật có lợi như lợi khuẩn axit lactic phát triển mạnh, không chỉ tăng cường khả năng tiêu hóa hấp thụ mà còn tạo nên vị ngọt đậm đà (umami) sâu lắng khó món ăn nào sánh kịp.',
        evidencePhrasesVn: [
          'vi sinh vật có lợi như lợi khuẩn axit lactic phát triển mạnh, không chỉ tăng cường khả năng tiêu hóa hấp thụ mà còn tạo nên vị ngọt đậm đà (umami)',
        ],
        sentences: [
          {
            id: 'r16-1',
            text: '김치, 된장, 간장으로 대표되는 한국의 발효 음식은 원래 추운 겨울 동안 식재료를 오래 보관하려는 저장성의 지혜에서 비롯되었습니다.',
            vn: 'Ẩm thực lên men Hàn Quốc tiêu biểu như kimchi, tương đậu, nước tương vốn bắt nguồn từ trí tuệ bảo quản lâu dài nguyên liệu suốt mùa đông lạnh giá.',
          },
          {
            id: 'r16-2',
            text: '재료가 천천히 숙성되는 과정에서 유산균 같은 유익한 미생물이 풍부해져 소화 흡수를 돕고 깊은 감칠맛을 만들어 냅니다.',
            vn: 'Trong quá trình nguyên liệu được ủ chín từ từ, vi sinh vật có lợi như lợi khuẩn dồi dào lên giúp tiêu hóa hấp thụ và tạo vị ngọt đậm đà.',
          },
        ],
      },
      {
        id: 'r16-p2',
        slotBefore: { slotId: 'r16-s2', label: '2' },
        paragraphTranslationVn:
          'Gần đây, khi xu hướng ăn uống lành mạnh và ăn chay lan rộng toàn cầu, giá trị khoa học của thực phẩm lên men Hàn Quốc đang được đánh giá lại đầy tích cực. Nhiều đầu bếp quốc tế kết hợp nguyên liệu địa phương với sốt lên men Hàn Quốc để bản địa hóa hương vị mà vẫn giữ trọn nét đặc trưng, đưa ẩm thực Hàn trở thành thực đơn cân bằng được yêu thích rộng rãi.',
        evidencePhrasesVn: [
          'kết hợp nguyên liệu địa phương với sốt lên men Hàn Quốc để bản địa hóa hương vị mà vẫn giữ trọn nét đặc trưng',
        ],
        sentences: [
          {
            id: 'r16-3',
            text: '최근 전 세계적으로 건강식과 채식 문화가 확산되면서 한국 발효 음식의 과학적 가치가 새롭게 재조명되고 있습니다.',
            vn: 'Gần đây khi văn hóa ăn lành mạnh và ăn chay lan rộng toàn cầu, giá trị khoa học của món lên men Hàn Quốc đang được nhìn nhận lại.',
          },
          {
            id: 'r16-4',
            text: '해외 요리사들은 한식 고유의 발효 소스를 현지 식재료와 조화롭게 결합해 현지화함으로써 세계인의 입맛을 사로잡고 있습니다.',
            vn: 'Các đầu bếp nước ngoài đang chinh phục khẩu vị thế giới bằng cách kết hợp hài hòa sốt lên men đặc trưng của món Hàn với nguyên liệu bản địa.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 'r16-q1',
        number: 1,
        type: 'cross_pane_match',
        slotId: 'r16-s1',
        promptKr: '첫 번째 문단 [1]에 알맞은 소제목을 연결하세요.',
        options: [
          { key: 'i', text: '발효 음식의 탄생 배경과 유산균의 과학적 효과' },
          { key: 'ii', text: '현지화 전략으로 세계에서 각광받는 K-발효 음식' },
          { key: 'iii', text: '겨울철 채소 가격 상승과 유통 구조의 문제점' },
        ],
        correctKey: 'i',
        explanationVn: 'Đoạn 1 nêu nguồn gốc bảo quản mùa đông và tác dụng khoa học của lợi khuẩn (유산균) trong quá trình lên men -> (i).',
        evidenceSentenceId: 'r16-2',
        paraphrasePairs: [
          { questionPhrase: '탄생 배경', passagePhrase: '지혜에서 비롯되었습니다', noteVn: 'Bối cảnh ra đời ↔ bắt nguồn từ trí tuệ.' },
          { questionPhrase: '과학적 효과', passagePhrase: '소화 흡수를 돕고 깊은 감칠맛을 만들어 냅니다', noteVn: 'Hiệu quả khoa học ↔ hỗ trợ tiêu hóa hấp thụ & tạo vị umami.' },
        ],
      },
      {
        id: 'r16-q2',
        number: 2,
        type: 'cross_pane_match',
        slotId: 'r16-s2',
        promptKr: '두 번째 문단 [2]에 알맞은 소제목을 연결하세요.',
        options: [
          { key: 'i', text: '발효 음식의 탄생 배경과 유산균의 과학적 효과' },
          { key: 'ii', text: '현지화 전략으로 세계에서 각광받는 K-발효 음식' },
          { key: 'iii', text: '겨울철 채소 가격 상승과 유통 구조의 문제점' },
        ],
        correctKey: 'ii',
        explanationVn: 'Đoạn 2 nói về việc K-Food lên men được nhìn nhận lại trên toàn cầu và chiến lược bản địa hóa (현지화) -> (ii).',
        evidenceSentenceId: 'r16-4',
      },
      {
        id: 'r16-q3',
        number: 3,
        type: 'mcq',
        promptKr: '이 글의 내용과 일치하는 것을 고르세요.',
        options: [
          { key: 'A', text: '발효 음식은 원래 여름철 더위를 이기기 위해 개발되었다.' },
          { key: 'B', text: '숙성 과정을 거치면 유익한 미생물이 늘어나 소화에 도움이 된다.' },
          { key: 'C', text: '해외에서는 한식 소스를 전혀 바꾸지 않고 그대로만 사용한다.' },
          { key: 'D', text: '채식주의자들은 발효 음식을 거의 찾지 않는 편이다.' },
        ],
        correctKey: 'B',
        explanationVn: 'Câu 2 khẳng định rõ quá trình ủ chín (숙성) làm giàu vi sinh vật có lợi (유산균) và hỗ trợ tiêu hóa hấp thụ -> B đúng.',
        evidenceSentenceId: 'r16-2',
      },
      {
        id: 'r16-q4',
        number: 4,
        type: 'ox',
        options: [
          { key: 'O', text: '맞다 (O)' },
          { key: 'X', text: '틀리다 (X)' },
        ],
        promptKr: '해외 요리사들은 한식 고유의 발효 소스를 현지 식재료와 결합해 활용하고 있다.',
        correctKey: 'O',
        explanationVn: 'Câu 4 xác nhận trực tiếp các đầu bếp nước ngoài kết hợp hài hòa sốt lên men đặc trưng của món Hàn với nguyên liệu địa phương -> O (Đúng).',
        evidenceSentenceId: 'r16-4',
      },
    ],
  },

  // ===================== KH3-R17: MENTAL HEALTH & BURNOUT =====================
  {
    id: 'kh3-read-17',
    codeOverride: 'KH3-R17',
    unitNumber: 17,
    isBonusPlus: true,
    isFreeOverride: true,
    unitRange: 'bonus',
    titleKr: '[심리·건강] 현대인의 번아웃과 마음 챙김(명상) 열풍',
    titleVn: '[Chủ đề Tâm lý] Hội chứng kiệt sức Burnout & Trào lưu Chánh niệm chữa lành',
    skill: 'reading',
    level: 'Kyunghee 3+ · Chủ đề đa dạng',
    estimatedMinutes: 15,
    questionTypes: ['Kéo thả Tiêu đề', 'Chọn ý chính', 'Đúng/Sai (O/X)'],
    vocabList: [
      { id: 'dr17-v1', unitNumber: 17, kr: '번아웃 증후군', phonetic: '[번아웃 쯩후군]', vn: 'Hội chứng kiệt sức (Burnout)', pos: 'Cụm danh từ', exampleKr: '과도한 업무가 이어지면 번아웃 증후군을 겪기 쉽습니다.', exampleVn: 'Nếu công việc quá tải kéo dài thì rất dễ gặp hội chứng kiệt sức.' },
      { id: 'dr17-v2', unitNumber: 17, kr: '무기력감', phonetic: '[무기력깜]', vn: 'Cảm giác uể oải, mất hết năng lượng', pos: 'Danh từ', exampleKr: '아무것도 하기 싫은 무기력감이 몇 주째 계속되고 있어요.', exampleVn: 'Cảm giác uể oải không muốn làm gì cứ kéo dài mấy tuần liền.' },
      { id: 'dr17-v3', unitNumber: 17, kr: '마음 챙김', phonetic: '[마음 챙김]', vn: 'Chánh niệm (Mindfulness)', pos: 'Cụm danh từ', exampleKr: '하루 10분 마음 챙김 명상으로 불안을 다스리는 사람이 많아요.', exampleVn: 'Nhiều người kiểm soát lo âu bằng 10 phút thiền chánh niệm mỗi ngày.' },
      { id: 'dr17-v4', unitNumber: 17, kr: '탈진하다', phonetic: '[탈찐하다]', vn: 'Kiệt quệ, cạn kiệt sức lực', pos: 'Động từ', exampleKr: '쉬지 않고 달리기만 하면 몸과 마음이 금세 탈진합니다.', exampleVn: 'Nếu chỉ chạy mãi không nghỉ thì thân và tâm sẽ sớm kiệt quệ.' },
      { id: 'dr17-v5', unitNumber: 17, kr: '완벽주의', phonetic: '[완벽쭈의]', vn: 'Chủ nghĩa hoàn hảo', pos: 'Danh từ', exampleKr: '지나친 완벽주의는 스스로에게 큰 심리적 압박을 줍니다.', exampleVn: 'Chủ nghĩa hoàn hảo quá mức tạo áp lực tâm lý lớn cho bản thân.' },
      { id: 'dr17-v6', unitNumber: 17, kr: '심리적 압박', phonetic: '[심니적 압빡]', vn: 'Áp lực tâm lý', pos: 'Cụm danh từ', exampleKr: '시험 기간에는 누구나 어느 정도 심리적 압박을 느낍니다.', exampleVn: 'Mùa thi ai cũng cảm thấy phần nào áp lực tâm lý.' },
      { id: 'dr17-v7', unitNumber: 17, kr: '회복탄력성', phonetic: '[회복탈력썽]', vn: 'Khả năng phục hồi tâm lý (Resilience)', pos: 'Danh từ', exampleKr: '충분한 휴식은 실패를 이겨 내는 회복탄력성을 키워 줍니다.', exampleVn: 'Nghỉ ngơi đầy đủ giúp nuôi dưỡng khả năng phục hồi sau thất bại.' },
      { id: 'dr17-v8', unitNumber: 17, kr: '호흡에 집중하다', phonetic: '[호흐베 집중하다]', vn: 'Tập trung vào hơi thở', pos: 'Cụm động từ', exampleKr: '눈을 감고 천천히 호흡에 집중하면 잡념이 사라집니다.', exampleVn: 'Nhắm mắt và chậm rãi tập trung vào hơi thở thì tạp niệm tan biến.' },
      { id: 'dr17-v9', unitNumber: 17, kr: '감정 일기', phonetic: '[감정 일기]', vn: 'Nhật ký cảm xúc', pos: 'Cụm danh từ', exampleKr: '잠들기 전 감정 일기를 쓰면 마음을 객관적으로 볼 수 있어요.', exampleVn: 'Viết nhật ký cảm xúc trước khi ngủ giúp nhìn nhận lòng mình khách quan hơn.' },
      { id: 'dr17-v10', unitNumber: 17, kr: '경계선', phonetic: '[경계선]', vn: 'Ranh giới', pos: 'Danh từ', exampleKr: '일과 휴식 사이에 분명한 경계선을 긋는 것이 중요합니다.', exampleVn: 'Vạch ra ranh giới rõ ràng giữa công việc và nghỉ ngơi rất quan trọng.' },
      { id: 'dr17-v11', unitNumber: 17, kr: '자책하다', phonetic: '[자채카다]', vn: 'Tự trách bản thân', pos: 'Động từ', exampleKr: '작은 실수로 지나치게 자책하지 말고 잠시 숨을 고르세요.', exampleVn: 'Đừng tự trách quá mức vì lỗi nhỏ mà hãy tạm lấy lại hơi thở.' },
      { id: 'dr17-v12', unitNumber: 17, kr: '치유하다', phonetic: '[치유하다]', vn: 'Chữa lành', pos: 'Động từ', exampleKr: '자연 속을 걸으며 지친 마음을 치유하는 시간이 필요합니다.', exampleVn: 'Cần có thời gian đi bộ giữa thiên nhiên để chữa lành tâm hồn mệt mỏi.' },
      { id: 'dr17-v13', unitNumber: 17, kr: '과로', phonetic: '[과로]', vn: 'Làm việc quá sức', pos: 'Danh từ', exampleKr: '만성 과로는 집중력 저하와 수면 장애로 이어집니다.', exampleVn: 'Làm việc quá sức mạn tính dẫn đến giảm tập trung và rối loạn giấc ngủ.' },
      { id: 'dr17-v14', unitNumber: 17, kr: '여백을 두다', phonetic: '[여배글 두다]', vn: 'Để lại khoảng trống / khoảng thở', pos: 'Cụm động từ', exampleKr: '빡빡한 일정 속에도 하루 30분쯤은 여백을 두어야 합니다.', exampleVn: 'Giữa lịch trình dày đặc cũng nên chừa khoảng trống 30 phút mỗi ngày.' },
      { id: 'dr17-v15', unitNumber: 17, kr: '객관화하다', phonetic: '[객꽌화하다]', vn: 'Khách quan hóa', pos: 'Động từ', exampleKr: '불안한 생각을 글로 적어 객관화하면 스트레스가 줄어듭니다.', exampleVn: 'Viết nỗi lo ra giấy để khách quan hóa sẽ giúp giảm căng thẳng.' },
    ],
    paragraphs: [
      {
        id: 'r17-p1',
        slotBefore: { slotId: 'r17-s1', label: '1' },
        paragraphTranslationVn:
          'Gần đây ngày càng nhiều sinh viên và nhân viên văn phòng than phiền về “hội chứng kiệt sức (burnout)” — trạng thái cảm thấy uể oải, cạn kiệt năng lượng dù đã nỗ lực hết mình. Các chuyên gia tâm lý chỉ ra rằng chủ nghĩa hoàn hảo quá mức và thói quen bỏ qua nghỉ ngơi vì áp lực cạnh tranh chính là nguyên nhân sâu xa gây kiệt quệ tinh thần.',
        evidencePhrasesVn: [
          'chủ nghĩa hoàn hảo quá mức và thói quen bỏ qua nghỉ ngơi vì áp lực cạnh tranh chính là nguyên nhân sâu xa',
        ],
        sentences: [
          {
            id: 'r17-1',
            text: '최근 열심히 살아왔는데도 갑작스러운 무기력감과 탈진을 호소하는 ‘번아웃 증후군’ 경험자가 빠르게 늘고 있습니다.',
            vn: 'Gần đây số người gặp “hội chứng burnout” than phiền cảm giác uể oải và kiệt quệ đột ngột dù đã sống rất chăm chỉ đang tăng nhanh.',
          },
          {
            id: 'r17-2',
            text: '심리 전문가들은 지나친 완벽주의와 경쟁에 쫓겨 휴식을 미루는 습관이 마음의 에너지를 고갈시키는 핵심 원인이라고 지적합니다.',
            vn: 'Các chuyên gia tâm lý chỉ ra rằng chủ nghĩa hoàn hảo quá mức và thói quen trì hoãn nghỉ ngơi vì chạy đua cạnh tranh là nguyên nhân cốt lõi làm cạn năng lượng tinh thần.',
          },
        ],
      },
      {
        id: 'r17-p2',
        slotBefore: { slotId: 'r17-s2', label: '2' },
        paragraphTranslationVn:
          'Để vượt qua burnout, việc vạch rõ ranh giới giữa làm việc và nghỉ ngơi, đồng thời thực hành “chánh niệm” (mindfulness) đang trở thành xu hướng. Chỉ cần dành 10 phút mỗi ngày tập trung vào hơi thở hoặc viết nhật ký cảm xúc để khách quan hóa nỗi lo cũng giúp tăng mạnh khả năng phục hồi tâm lý.',
        evidencePhrasesVn: [
          'dành 10 phút mỗi ngày tập trung vào hơi thở hoặc viết nhật ký cảm xúc để khách quan hóa nỗi lo cũng giúp tăng mạnh khả năng phục hồi tâm lý',
        ],
        sentences: [
          {
            id: 'r17-3',
            text: '번아웃을 극복하기 위해서는 일과 휴식의 경계선을 분명히 긋고 현재 순간에 머무르는 ‘마음 챙김’을 실천하는 것이 효과적입니다.',
            vn: 'Để vượt qua burnout, việc vạch rõ ranh giới công việc–nghỉ ngơi và thực hành “chánh niệm” an trú ở hiện tại rất hiệu quả.',
          },
          {
            id: 'r17-4',
            text: '하루 10분 호흡에 집중하거나 감정 일기를 써서 자신의 스트레스를 객관화하는 작은 습관이 회복탄력성을 크게 높여 줍니다.',
            vn: 'Thói quen nhỏ tập trung hơi thở 10 phút mỗi ngày hoặc viết nhật ký cảm xúc để khách quan hóa căng thẳng giúp tăng mạnh khả năng phục hồi tâm lý.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 'r17-q1',
        number: 1,
        type: 'cross_pane_match',
        slotId: 'r17-s1',
        promptKr: '첫 번째 문단 [1]에 알맞은 소제목을 연결하세요.',
        options: [
          { key: 'i', text: '현대인에게 번아웃이 찾아오는 심리적 원인' },
          { key: 'ii', text: '마음 챙김과 감정 일기를 통한 회복탄력성 키우기' },
          { key: 'iii', text: '신입 사원의 업무 속도를 높이는 시간 관리법' },
        ],
        correctKey: 'i',
        explanationVn: 'Đoạn 1 giải thích hiện tượng burnout gia tăng và nguyên nhân tâm lý (완벽주의, trì hoãn nghỉ ngơi) -> (i).',
        evidenceSentenceId: 'r17-2',
        paraphrasePairs: [
          { questionPhrase: '심리적 원인', passagePhrase: '지나친 완벽주의와 휴식을 미루는 습관', noteVn: 'Nguyên nhân tâm lý ↔ chủ nghĩa hoàn hảo quá mức & thói quen trì hoãn nghỉ ngơi.' },
        ],
      },
      {
        id: 'r17-q2',
        number: 2,
        type: 'cross_pane_match',
        slotId: 'r17-s2',
        promptKr: '두 번째 문단 [2]에 알맞은 소제목을 연결하세요.',
        options: [
          { key: 'i', text: '현대인에게 번아웃이 찾아오는 심리적 원인' },
          { key: 'ii', text: '마음 챙김과 감정 일기를 통한 회복탄력성 키우기' },
          { key: 'iii', text: '신입 사원의 업무 속도를 높이는 시간 관리법' },
        ],
        correctKey: 'ii',
        explanationVn: 'Đoạn 2 giới thiệu cách vượt qua burnout bằng chánh niệm (마음 챙김) và nhật ký cảm xúc (감정 일기) để tăng 회복탄력성 -> (ii).',
        evidenceSentenceId: 'r17-4',
      },
      {
        id: 'r17-q3',
        number: 3,
        type: 'mcq',
        promptKr: '글쓴이가 번아웃 극복 방법으로 제시하지 않은 것은 무엇입니까?',
        options: [
          { key: 'A', text: '일과 휴식 사이에 뚜렷한 경계선을 정한다.' },
          { key: 'B', text: '하루 10분 정도 호흡에 집중하며 명상한다.' },
          { key: 'C', text: '감정 일기를 쓰며 스트레스를 객관적으로 바라본다.' },
          { key: 'D', text: '더 높은 목표를 세워 휴식 없이 일에 몰두한다.' },
        ],
        correctKey: 'D',
        explanationVn: 'Trái với D, bài đọc cảnh báo việc trì hoãn nghỉ ngơi vì hoàn hảo/cạnh tranh chính là nguyên nhân gây burnout -> D là đáp án không được đề xuất.',
        evidenceSentenceId: 'r17-2',
      },
      {
        id: 'r17-q4',
        number: 4,
        type: 'ox',
        options: [
          { key: 'O', text: '맞다 (O)' },
          { key: 'X', text: '틀리다 (X)' },
        ],
        promptKr: '감정 일기를 통해 자신의 스트레스를 객관화하면 회복탄력성을 높이는 데 도움이 된다.',
        correctKey: 'O',
        explanationVn: 'Câu 4 khẳng định rõ viết nhật ký cảm xúc giúp khách quan hóa căng thẳng và nâng cao 회복탄력성 -> O (Đúng).',
        evidenceSentenceId: 'r17-4',
      },
    ],
  },

  // ===================== KH3-R18: HANOK ARCHITECTURE & MODERN LIVING =====================
  {
    id: 'kh3-read-18',
    codeOverride: 'KH3-R18',
    unitNumber: 18,
    isBonusPlus: true,
    isFreeOverride: true,
    unitRange: 'bonus',
    titleKr: '[건축·전통] 전통 한옥의 지혜와 현대 주거 공간의 진화',
    titleVn: '[Chủ đề Kiến trúc] Trí tuệ nhà truyền thống Hanok & Không gian sống hiện đại',
    skill: 'reading',
    level: 'Kyunghee 3+ · Chủ đề đa dạng',
    estimatedMinutes: 15,
    questionTypes: ['Kéo thả Tiêu đề', 'Chọn ý chính', 'Đúng/Sai (O/X)'],
    vocabList: [
      { id: 'dr18-v1', unitNumber: 18, kr: '한옥', phonetic: '[하녹]', vn: 'Nhà truyền thống Hàn Quốc (Hanok)', pos: 'Danh từ', exampleKr: '북촌 한옥 마을에는 오래된 전통 한옥이 잘 보존되어 있어요.', exampleVn: 'Ở làng Hanok Bukchon nhiều ngôi nhà Hanok cổ được bảo tồn tốt.' },
      { id: 'dr18-v2', unitNumber: 18, kr: '온돌', phonetic: '[온돌]', vn: 'Hệ thống sưởi dưới sàn Ondol', pos: 'Danh từ', exampleKr: '한국 아파트에도 전통 온돌의 원리가 그대로 적용됩니다.', exampleVn: 'Nguyên lý sưởi sàn Ondol truyền thống vẫn áp dụng ngay cả trong chung cư Hàn Quốc.' },
      { id: 'dr18-v3', unitNumber: 18, kr: '대청마루', phonetic: '[대청마루]', vn: 'Sàn gỗ thông gió trung tâm (Daecheongmaru)', pos: 'Danh từ', exampleKr: '여름철 대청마루에 앉아 있으면 시원한 바람이 통합니다.', exampleVn: 'Mùa hè ngồi trên sàn gỗ trung tâm gió mát thổi xuyên qua.' },
      { id: 'dr18-v4', unitNumber: 18, kr: '배산임수', phonetic: '[배사님수]', vn: 'Lưng tựa núi, mặt hướng sông (Bối sơn lâm thủy)', pos: 'Thành ngữ Hán-Hàn', exampleKr: '선조들은 뒤에는 산, 앞에는 강이 있는 배산임수 지형을 선호했어요.', exampleVn: 'Tổ tiên xưa ưa chuộng địa thế lưng tựa núi mặt hướng sông.' },
      { id: 'dr18-v5', unitNumber: 18, kr: '처마', phonetic: '[처마]', vn: 'Mái hiên nhà Hanok', pos: 'Danh từ', exampleKr: '한옥의 처마는 여름 햇볕은 막고 겨울 햇살은 집 안으로 들입니다.', exampleVn: 'Mái hiên Hanok chắn nắng gắt mùa hè và đón nắng ấm mùa đông vào nhà.' },
      { id: 'dr18-v6', unitNumber: 18, kr: '통풍', phonetic: '[통풍]', vn: 'Sự thông gió', pos: 'Danh từ', exampleKr: '대청마루는 집 안의 통풍을 원활하게 해 습기를 막아 줍니다.', exampleVn: 'Sàn gỗ trung tâm giúp thông gió thuận lợi và ngăn ẩm mốc trong nhà.' },
      { id: 'dr18-v7', unitNumber: 18, kr: '단열', phonetic: '[다녈]', vn: 'Cách nhiệt', pos: 'Danh từ', exampleKr: '최근에는 전통미를 살리면서도 단열 성능을 높인 신한옥이 인기입니다.', exampleVn: 'Gần đây nhà Hanok hiện đại giữ nét truyền thống nhưng tăng khả năng cách nhiệt rất được chuộng.' },
      { id: 'dr18-v8', unitNumber: 18, kr: '친환경 자재', phonetic: '[치놘경 자재]', vn: 'Vật liệu thân thiện môi trường', pos: 'Cụm danh từ', exampleKr: '나무와 흙, 한지 같은 친환경 자재로 지어 공기가 쾌적합니다.', exampleVn: 'Được xây bằng vật liệu xanh như gỗ, đất, giấy Hanji nên không khí rất dễ chịu.' },
      { id: 'dr18-v9', unitNumber: 18, kr: '한지', phonetic: '[한지]', vn: 'Giấy truyền thống Hanji', pos: 'Danh từ', exampleKr: '창문에 바른 한지는 실내 습도를 스스로 조절하는 기능이 있습니다.', exampleVn: 'Giấy Hanji dán cửa sổ có khả năng tự điều chỉnh độ ẩm trong phòng.' },
      { id: 'dr18-v10', unitNumber: 18, kr: '사계절', phonetic: '[사계절]', vn: 'Bốn mùa', pos: 'Danh từ', exampleKr: '한옥은 사계절의 기후 변화에 맞춰 설계된 과학적 건축물입니다.', exampleVn: 'Hanok là công trình khoa học thiết kế phù hợp biến đổi khí hậu bốn mùa.' },
      { id: 'dr18-v11', unitNumber: 18, kr: '조화를 이루다', phonetic: '[조화를 이루다]', vn: 'Hài hòa, hòa hợp', pos: 'Cụm động từ', exampleKr: '주변 자연환경과 조화를 이루는 것이 한옥의 가장 큰 매력입니다.', exampleVn: 'Hòa hợp cùng thiên nhiên xung quanh là sức hút lớn nhất của Hanok.' },
      { id: 'dr18-v12', unitNumber: 18, kr: '쾌적하다', phonetic: '[쾌저카다]', vn: 'Thoáng đãng, dễ chịu', pos: 'Tính từ', exampleKr: '바람이 잘 통하는 공간이라 한여름에도 실내가 쾌적합니다.', exampleVn: 'Là không gian gió lùa tốt nên giữa mùa hè trong nhà vẫn thoáng mát.' },
      { id: 'dr18-v13', unitNumber: 18, kr: '리모델링', phonetic: '[리모델링]', vn: 'Cải tạo, tân trang nội thất', pos: 'Danh từ', exampleKr: '오래된 한옥을 카페나 북스테이로 리모델링하는 사례가 많아요.', exampleVn: 'Có nhiều trường hợp cải tạo Hanok cổ thành quán cà phê hay homestay sách.' },
      { id: 'dr18-v14', unitNumber: 18, kr: '실용성', phonetic: '[시룡썽]', vn: 'Tính thực tiễn, tiện dụng', pos: 'Danh từ', exampleKr: '전통의 아름다움에 현대의 실용성을 더한 공간이 각광받습니다.', exampleVn: 'Không gian kết hợp vẻ đẹp truyền thống với tính tiện dụng hiện đại rất được ưa chuộng.' },
      { id: 'dr18-v15', unitNumber: 18, kr: '계승하다', phonetic: '[계승하다]', vn: 'Kế thừa, tiếp nối', pos: 'Động từ', exampleKr: '전통 건축의 지혜를 현대적으로 계승하려는 노력이 이어지고 있어요.', exampleVn: 'Những nỗ lực kế thừa trí tuệ kiến trúc truyền thống theo lối hiện đại đang tiếp diễn.' },
    ],
    paragraphs: [
      {
        id: 'r18-p1',
        slotBefore: { slotId: 'r18-s1', label: '1' },
        paragraphTranslationVn:
          'Nhà truyền thống Hanok của Hàn Quốc là kiến trúc khoa học tối ưu cho khí hậu bốn mùa rõ rệt. Mùa đông giá lạnh, hệ thống sưởi sàn Ondol làm ấm cả căn phòng từ bên dưới; còn mùa hè oi bức, sàn gỗ trung tâm (Daecheongmaru) rộng mở giúp thông gió tự nhiên. Đặc biệt, độ cong tinh tế của mái hiên (처마) có thể chắn ánh nắng gắt chiếu thẳng đứng mùa hè nhưng lại đón trọn ánh nắng ấm áp chiếu xiên mùa đông.',
        evidencePhrasesVn: [
          'độ cong tinh tế của mái hiên (처마) có thể chắn ánh nắng gắt chiếu thẳng đứng mùa hè nhưng lại đón trọn ánh nắng ấm áp chiếu xiên mùa đông',
        ],
        sentences: [
          {
            id: 'r18-1',
            text: '한옥은 겨울에는 바닥을 데우는 온돌로 따뜻하게 지내고 여름에는 통풍이 뛰어난 대청마루로 더위를 식히는 사계절 맞춤형 건축입니다.',
            vn: 'Hanok là kiến trúc thích nghi bốn mùa: mùa đông ấm áp nhờ sưởi sàn Ondol, mùa hè giải nhiệt nhờ sàn gỗ trung tâm thông gió vượt trội.',
          },
          {
            id: 'r18-2',
            text: '특히 지붕의 처마 각도는 여름철 뜨거운 햇볕은 가려 주고 겨울철 낮은 햇살은 방 안 깊숙이 들여보내는 과학적 원리를 담고 있습니다.',
            vn: 'Đặc biệt góc mái hiên chứa đựng nguyên lý khoa học giúp che nắng gắt mùa hè và đón ánh nắng thấp mùa đông vào sâu trong phòng.',
          },
        ],
      },
      {
        id: 'r18-p2',
        slotBefore: { slotId: 'r18-s2', label: '2' },
        paragraphTranslationVn:
          'Ngày nay, nhiều ngôi nhà “Tân Hanok (신한옥)” khắc phục nhược điểm cách nhiệt của nhà xưa bằng công nghệ hiện đại trong khi vẫn giữ gỗ, đất và giấy Hanji thân thiện môi trường đang được thế hệ trẻ yêu thích. Không chỉ làm nơi ở, Hanok còn được cải tạo thành quán cà phê văn hóa, thư viện và không gian lưu trú mang lại trải nghiệm hòa hợp với thiên nhiên.',
        evidencePhrasesVn: [
          'khắc phục nhược điểm cách nhiệt của nhà xưa bằng công nghệ hiện đại trong khi vẫn giữ gỗ, đất và giấy Hanji thân thiện môi trường',
        ],
        sentences: [
          {
            id: 'r18-3',
            text: '오늘날에는 나무와 흙, 한지 같은 친환경 자재를 유지하면서도 현대 기술로 단열과 실용성을 보완한 ‘신한옥’이 주목받고 있습니다.',
            vn: 'Ngày nay “Tân Hanok” vừa giữ vật liệu xanh như gỗ, đất, giấy Hanji vừa cải thiện cách nhiệt và tính tiện dụng bằng công nghệ hiện đại đang được chú ý.',
          },
          {
            id: 'r18-4',
            text: '또한 오래된 한옥을 북카페나 문화 공간으로 리모델링해 전통의 지혜를 일상 속에서 자연스럽게 계승하는 흐름이 확산되고 있습니다.',
            vn: 'Ngoài ra xu hướng cải tạo Hanok cổ thành book-café hay không gian văn hóa để kế thừa trí tuệ truyền thống ngay trong đời sống thường nhật cũng đang lan rộng.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 'r18-q1',
        number: 1,
        type: 'cross_pane_match',
        slotId: 'r18-s1',
        promptKr: '첫 번째 문단 [1]에 알맞은 소제목을 연결하세요.',
        options: [
          { key: 'i', text: '사계절 기후에 최적화된 한옥의 과학적 설계' },
          { key: 'ii', text: '단열과 실용성을 더해 진화하는 현대의 신한옥' },
          { key: 'iii', text: '고층 아파트 건설 비용을 줄이는 건축 기술' },
        ],
        correctKey: 'i',
        explanationVn: 'Đoạn 1 phân tích thiết kế khoa học thích nghi bốn mùa (온돌, 대청마루, 처마) của Hanok -> (i).',
        evidenceSentenceId: 'r18-2',
        paraphrasePairs: [
          { questionPhrase: '사계절 기후에 최적화', passagePhrase: '사계절 맞춤형 건축', noteVn: 'Tối ưu cho khí hậu bốn mùa ↔ kiến trúc thiết kế riêng theo bốn mùa.' },
        ],
      },
      {
        id: 'r18-q2',
        number: 2,
        type: 'cross_pane_match',
        slotId: 'r18-s2',
        promptKr: '두 번째 문단 [2]에 알맞은 소제목을 연결하세요.',
        options: [
          { key: 'i', text: '사계절 기후에 최적화된 한옥의 과학적 설계' },
          { key: 'ii', text: '단열과 실용성을 더해 진화하는 현대의 신한옥' },
          { key: 'iii', text: '고층 아파트 건설 비용을 줄이는 건축 기술' },
        ],
        correctKey: 'ii',
        explanationVn: 'Đoạn 2 nói về Tân Hanok (신한옥) bổ sung cách nhiệt, tính thực tiễn và cải tạo thành không gian văn hóa -> (ii).',
        evidenceSentenceId: 'r18-3',
      },
      {
        id: 'r18-q3',
        number: 3,
        type: 'mcq',
        promptKr: '한옥의 ‘처마’가 하는 역할로 가장 알맞은 것은 무엇입니까?',
        options: [
          { key: 'A', text: '겨울철에 바닥 아래로 뜨거운 열기를 전달한다.' },
          { key: 'B', text: '여름 햇볕은 막아 주고 겨울 햇살은 실내로 들인다.' },
          { key: 'C', text: '창문의 습도를 조절하고 소음을 완전히 차단한다.' },
          { key: 'D', text: '집 뒤편의 산바람을 실내로 끌어들이는 역할을 한다.' },
        ],
        correctKey: 'B',
        explanationVn: 'Câu 2 nêu rõ mái hiên (처마) che nắng gắt mùa hè và đón ánh nắng thấp mùa đông vào phòng -> B đúng.',
        evidenceSentenceId: 'r18-2',
      },
      {
        id: 'r18-q4',
        number: 4,
        type: 'ox',
        options: [
          { key: 'O', text: '맞다 (O)' },
          { key: 'X', text: '틀리다 (X)' },
        ],
        promptKr: '신한옥은 단열 성능을 높이기 위해 나무와 한지 같은 전통 친환경 자재를 모두 없앴다.',
        correctKey: 'X',
        explanationVn: 'Câu 3 ghi rõ Tân Hanok VẪN GIỮ (유지하면서도) gỗ, đất, giấy Hanji thân thiện môi trường và bổ sung công nghệ hiện đại -> X (Sai).',
        evidenceSentenceId: 'r18-3',
      },
    ],
  },

  // ===================== KH3-R19: PET CULTURE & PETIQUETTE =====================
  {
    id: 'kh3-read-19',
    codeOverride: 'KH3-R19',
    unitNumber: 19,
    isBonusPlus: true,
    isFreeOverride: true,
    unitRange: 'bonus',
    titleKr: '[사회·문화] 반려동물 천만 시대와 성숙한 펫티켓 문화',
    titleVn: '[Chủ đề Xã hội] Kỷ nguyên 10 triệu thú cưng đồng hành & Văn hóa Petiquette',
    skill: 'reading',
    level: 'Kyunghee 3+ · Chủ đề đa dạng',
    estimatedMinutes: 14,
    questionTypes: ['Kéo thả Tiêu đề', 'Chọn ý chính', 'Đúng/Sai (O/X)'],
    vocabList: [
      { id: 'dr19-v1', unitNumber: 19, kr: '반려동물', phonetic: '[발려동물]', vn: 'Động vật đồng hành / thú cưng', pos: 'Danh từ', exampleKr: '한국에서는 반려동물을 가족의 일원으로 여기는 가구가 많습니다.', exampleVn: 'Ở Hàn Quốc nhiều gia đình coi thú cưng như một thành viên trong nhà.' },
      { id: 'dr19-v2', unitNumber: 19, kr: '펫티켓', phonetic: '[페티켇]', vn: 'Phép lịch sự khi nuôi thú cưng (Pet + Etiquette)', pos: 'Danh từ', exampleKr: '공공장소에서는 서로를 배려하는 펫티켓을 반드시 지켜야 해요.', exampleVn: 'Ở nơi công cộng nhất định phải giữ phép lịch sự nuôi thú cưng vì mọi người.' },
      { id: 'dr19-v3', unitNumber: 19, kr: '목줄', phonetic: '[목쭐]', vn: 'Dây dắt cổ thú cưng', pos: 'Danh từ', exampleKr: '산책할 때는 안전을 위해 2미터 이내의 목줄을 착용해야 합니다.', exampleVn: 'Khi dắt đi dạo phải đeo dây dắt trong phạm vi 2m vì an toàn.' },
      { id: 'dr19-v4', unitNumber: 19, kr: '배변 봉투', phonetic: '[배변 봉투]', vn: 'Túi thu gom chất thải thú cưng', pos: 'Cụm danh từ', exampleKr: '반려견과 외출할 때 배변 봉투를 챙기는 것은 기본 예절입니다.', exampleVn: 'Mang theo túi dọn chất thải khi ra ngoài cùng cún là phép lịch sự cơ bản.' },
      { id: 'dr19-v5', unitNumber: 19, kr: '공존하다', phonetic: '[공존하다]', vn: 'Cùng chung sống, cộng tồn', pos: 'Động từ', exampleKr: '반려인과 비반려인이 갈등 없이 공존하는 사회를 만들어야 합니다.', exampleVn: 'Cần xây dựng xã hội nơi người nuôi và không nuôi thú cưng chung sống không mâu thuẫn.' },
      { id: 'dr19-v6', unitNumber: 19, kr: '책임감', phonetic: '[채김감]', vn: 'Tinh thần trách nhiệm', pos: 'Danh từ', exampleKr: '귀엽다는 이유만으로 입양하지 말고 끝까지 돌볼 책임감이 필요해요.', exampleVn: 'Đừng nhận nuôi chỉ vì dễ thương mà cần trách nhiệm chăm sóc đến cùng.' },
      { id: 'dr19-v7', unitNumber: 19, kr: '유기 동물', phonetic: '[유기 동물]', vn: 'Động vật bị bỏ rơi', pos: 'Cụm danh từ', exampleKr: '사지 말고 보호소의 유기 동물을 입양하자는 캠페인이 늘고 있어요.', exampleVn: 'Chiến dịch nhận nuôi động vật bị bỏ rơi ở trạm cứu hộ thay vì mua đang tăng.' },
      { id: 'dr19-v8', unitNumber: 19, kr: '정서적 안정', phonetic: '[정서적 안정]', vn: 'Sự ổn định cảm xúc / tinh thần', pos: 'Cụm danh từ', exampleKr: '반려동물과 교감하면 외로움이 줄고 정서적 안정을 얻습니다.', exampleVn: 'Tương tác với thú cưng giúp giảm cô đơn và có được sự bình ổn tinh thần.' },
      { id: 'dr19-v9', unitNumber: 19, kr: '성숙하다', phonetic: '[성수카다]', vn: 'Chín chắn, văn minh, trưởng thành', pos: 'Tính từ', exampleKr: '반려 인구 증가에 맞춰 성숙한 시민 의식이 요구됩니다.', exampleVn: 'Song hành với số người nuôi tăng lên, ý thức công dân văn minh rất được đòi hỏi.' },
      { id: 'dr19-v10', unitNumber: 19, kr: '비반려인', phonetic: '[비발려인]', vn: 'Người không nuôi thú cưng', pos: 'Danh từ', exampleKr: '동물을 무서워하는 비반려인의 입장도 존중해야 합니다.', exampleVn: 'Cũng cần tôn trọng lập trường của những người không nuôi và sợ động vật.' },
      { id: 'dr19-v11', unitNumber: 19, kr: '인식 변화', phonetic: '[인식 뼈놔]', vn: 'Sự thay đổi nhận thức', pos: 'Cụm danh từ', exampleKr: '‘애완동물’에서 ‘반려동물’로 부르게 된 것은 큰 인식 변화입니다.', exampleVn: 'Chuyển cách gọi từ “thú tiêu khiển” sang “động vật đồng hành” là thay đổi nhận thức lớn.' },
      { id: 'dr19-v12', unitNumber: 19, kr: '동물 등록제', phonetic: '[동물 등녹쩨]', vn: 'Chế độ đăng ký định danh vật nuôi', pos: 'Danh từ', exampleKr: '분실을 막기 위해 동물 등록제에 참여하는 보호자가 많습니다.', exampleVn: 'Nhiều chủ nuôi tham gia đăng ký định danh vật nuôi để tránh thất lạc.' },
      { id: 'dr19-v13', unitNumber: 19, kr: '전용 놀이터', phonetic: '[저뇽 노리터]', vn: 'Sân chơi chuyên dụng', pos: 'Cụm danh từ', exampleKr: '지자체마다 반려견이 자유롭게 뛰놀 수 있는 전용 놀이터를 늘리고 있어요.', exampleVn: 'Các địa phương đang mở rộng sân chơi riêng cho cún chạy nhảy tự do.' },
      { id: 'dr19-v14', unitNumber: 19, kr: '갈등을 예방하다', phonetic: '[갈뜽을 예방하다]', vn: 'Phòng ngừa mâu thuẫn', pos: 'Cụm động từ', exampleKr: '작은 에티켓을 지키는 것만으로도 이웃 간 갈등을 예방할 수 있어요.', exampleVn: 'Chỉ cần giữ phép lịch sự nhỏ thôi cũng phòng ngừa được mâu thuẫn hàng xóm.' },
      { id: 'dr19-v15', unitNumber: 19, kr: '생명 존중', phonetic: '[생명 존중]', vn: 'Tôn trọng sinh mệnh', pos: 'Cụm danh từ', exampleKr: '반려 문화의 출발점은 모든 생명을 소중히 여기는 생명 존중입니다.', exampleVn: 'Điểm xuất phát của văn hóa thú cưng là lòng tôn trọng mọi sinh mệnh.' },
    ],
    paragraphs: [
      {
        id: 'r19-p1',
        slotBefore: { slotId: 'r19-s1', label: '1' },
        paragraphTranslationVn:
          'Tại Hàn Quốc, số hộ gia đình nuôi thú cưng đã vượt mốc hàng chục triệu người; cách gọi cũng chuyển từ “애완동물 (thú tiêu khiển)” sang “반려동물 (động vật đồng hành trọn đời)”. Sự thay đổi nhận thức này cho thấy thú cưng không còn là vật sở hữu mà đã trở thành thành viên gia đình mang lại sự bình ổn tinh thần và vơi bớt cô đơn.',
        evidencePhrasesVn: [
          'cách gọi cũng chuyển từ “애완동물 (thú tiêu khiển)” sang “반려동물 (động vật đồng hành trọn đời)”',
        ],
        sentences: [
          {
            id: 'r19-1',
            text: '한국 사회에서 반려동물을 키우는 인구가 천만 명을 넘어서면서, 과거의 ‘애완동물’ 대신 삶을 함께하는 ‘반려동물’이라는 표현이 자리 잡았습니다.',
            vn: 'Khi số người nuôi thú cưng ở xã hội Hàn Quốc vượt mốc 10 triệu, cách gọi “động vật đồng hành” đã thay thế cho từ “thú tiêu khiển” trước đây.',
          },
          {
            id: 'r19-2',
            text: '이러한 인식 변화는 동물이 단순한 소유물이 아니라 정서적 안정을 주고받는 소중한 가족 구성원임을 보여 줍니다.',
            vn: 'Sự thay đổi nhận thức này cho thấy động vật không phải vật sở hữu đơn thuần mà là thành viên gia đình quý giá cùng sẻ chia sự bình ổn tinh thần.',
          },
        ],
      },
      {
        id: 'r19-p2',
        slotBefore: { slotId: 'r19-s2', label: '2' },
        paragraphTranslationVn:
          'Tuy nhiên, đi kèm với sự mở rộng nhanh chóng là những mâu thuẫn không đáng có giữa người nuôi và người không nuôi thú cưng tại không gian công cộng. Để cả hai phía cùng chung sống hài hòa, người nuôi cần tuân thủ nghiêm túc “Petiquette” như đeo dây dắt, mang túi vệ sinh và tôn trọng những người sợ động vật, đồng thời địa phương cũng đang mở rộng các sân chơi chuyên dụng.',
        evidencePhrasesVn: [
          'người nuôi cần tuân thủ nghiêm túc “Petiquette” như đeo dây dắt, mang túi vệ sinh và tôn trọng những người sợ động vật',
        ],
        sentences: [
          {
            id: 'r19-3',
            text: '하지만 반려 인구가 급증함에 따라 공원이나 아파트 등 공공장소에서 비반려인과의 크고 작은 갈등도 늘어나고 있습니다.',
            vn: 'Tuy nhiên khi số người nuôi tăng vọt, các mâu thuẫn lớn nhỏ với người không nuôi thú cưng ở công viên hay chung cư cũng tăng lên.',
          },
          {
            id: 'r19-4',
            text: '모두가 즐겁게 공존하기 위해서는 산책 시 목줄 착용과 배변 처리 같은 기본 펫티켓을 철저히 지키고, 비반려인을 배려하는 성숙한 태도가 필수적입니다.',
            vn: 'Để tất cả cùng chung sống vui vẻ, việc tuân thủ nghiêm túc phép lịch sự cơ bản như đeo dây dắt, dọn vệ sinh và thái độ văn minh quan tâm người không nuôi là điều tất yếu.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 'r19-q1',
        number: 1,
        type: 'cross_pane_match',
        slotId: 'r19-s1',
        promptKr: '첫 번째 문단 [1]에 알맞은 소제목을 연결하세요.',
        options: [
          { key: 'i', text: '가족으로 자리 잡은 반려동물과 인식의 변화' },
          { key: 'ii', text: '갈등을 줄이고 공존하기 위한 성숙한 펫티켓' },
          { key: 'iii', text: '반려동물 사료 수입 규제와 가격 변동 추이' },
        ],
        correctKey: 'i',
        explanationVn: 'Đoạn 1 nêu sự thay đổi nhận thức từ 애완동물 sang 반려동물 như thành viên gia đình -> (i).',
        evidenceSentenceId: 'r19-2',
        paraphrasePairs: [
          { questionPhrase: '가족으로 자리 잡은', passagePhrase: '소중한 가족 구성원임을 보여 줍니다', noteVn: 'Trở thành thành viên gia đình ↔ cho thấy là thành viên gia đình quý giá.' },
        ],
      },
      {
        id: 'r19-q2',
        number: 2,
        type: 'cross_pane_match',
        slotId: 'r19-s2',
        promptKr: '두 번째 문단 [2]에 알맞은 소제목을 연결하세요.',
        options: [
          { key: 'i', text: '가족으로 자리 잡은 반려동물과 인식의 변화' },
          { key: 'ii', text: '갈등을 줄이고 공존하기 위한 성숙한 펫티켓' },
          { key: 'iii', text: '반려동물 사료 수입 규제와 가격 변동 추이' },
        ],
        correctKey: 'ii',
        explanationVn: 'Đoạn 2 nhấn mạnh giải pháp giảm mâu thuẫn và chung sống hài hòa qua Petiquette văn minh -> (ii).',
        evidenceSentenceId: 'r19-4',
      },
      {
        id: 'r19-q3',
        number: 3,
        type: 'mcq',
        promptKr: '이 글에서 말하는 성숙한 펫티켓 실천과 거리가 먼 것은 무엇입니까?',
        options: [
          { key: 'A', text: '산책할 때 반려동물에게 목줄을 채운다.' },
          { key: 'B', text: '외출 시 배변 봉투를 챙겨 뒤처리를 깔끔히 한다.' },
          { key: 'C', text: '동물을 무서워하는 비반려인의 입장을 배려한다.' },
          { key: 'D', text: '공원에서는 동물이 자유롭도록 목줄을 항상 풀어 둔다.' },
        ],
        correctKey: 'D',
        explanationVn: 'Câu 4 nhấn mạnh phải đeo dây dắt (목줄 착용) khi đi dạo ở nơi công cộng, nên D là sai hoàn toàn.',
        evidenceSentenceId: 'r19-4',
      },
      {
        id: 'r19-q4',
        number: 4,
        type: 'ox',
        options: [
          { key: 'O', text: '맞다 (O)' },
          { key: 'X', text: '틀리다 (X)' },
        ],
        promptKr: '한국에서는 ‘애완동물’보다 삶을 함께한다는 의미의 ‘반려동물’이라는 표현이 보편화되었다.',
        correctKey: 'O',
        explanationVn: 'Câu 1 nêu rõ cách gọi 반려동물 đã định hình thay cho 애완동물 trước đây -> O (Đúng).',
        evidenceSentenceId: 'r19-1',
      },
    ],
  },

  // ===================== KH3-R20: WEBTOON & K-CONTENT GLOBAL WAVE =====================
  {
    id: 'kh3-read-20',
    codeOverride: 'KH3-R20',
    unitNumber: 20,
    isBonusPlus: true,
    isFreeOverride: true,
    unitRange: 'bonus',
    titleKr: '[대중문화] 웹툰 원작 드라마와 K-콘텐츠의 글로벌 성공 비결',
    titleVn: '[Chủ đề Văn hóa Đại chúng] Phim chuyển thể Webtoon & Bí quyết thành công của K-Content',
    skill: 'reading',
    level: 'Kyunghee 3+ · Chủ đề đa dạng',
    estimatedMinutes: 15,
    questionTypes: ['Kéo thả Tiêu đề', 'Chọn ý chính', 'Đúng/Sai (O/X)'],
    vocabList: [
      { id: 'dr20-v1', unitNumber: 20, kr: '웹툰', phonetic: '[웹툰]', vn: 'Truyện tranh mạng cuộn dọc (Webtoon)', pos: 'Danh từ', exampleKr: '한국에서 시작된 세로 스크롤 웹툰이 전 세계로 수출되고 있어요.', exampleVn: 'Webtoon cuộn dọc khởi nguồn từ Hàn Quốc đang được xuất khẩu ra toàn thế giới.' },
      { id: 'dr20-v2', unitNumber: 20, kr: '원작', phonetic: '[원작]', vn: 'Tác phẩm gốc / nguyên tác', pos: 'Danh từ', exampleKr: '인기 웹툰을 원작으로 만든 드라마가 큰 화제를 모았습니다.', exampleVn: 'Bộ phim làm từ nguyên tác webtoon ăn khách đã gây tiếng vang lớn.' },
      { id: 'dr20-v3', unitNumber: 20, kr: '영상화하다', phonetic: '[영상화하다]', vn: 'Chuyển thể thành phim / video', pos: 'Động từ', exampleKr: '탄탄한 줄거리를 갖춘 웹툰을 영상화하는 사례가 늘고 있어요.', exampleVn: 'Số tác phẩm webtoon có cốt truyện chắc tay được chuyển thể thành phim đang tăng.' },
      { id: 'dr20-v4', unitNumber: 20, kr: '서사', phonetic: '[서사]', vn: 'Mạch truyện, cốt truyện tự sự', pos: 'Danh từ', exampleKr: '인간의 감정을 섬세하게 그린 서사가 해외 시청자를 울렸습니다.', exampleVn: 'Mạch truyện khắc họa tinh tế cảm xúc con người đã làm khán giả nước ngoài xúc động.' },
      { id: 'dr20-v5', unitNumber: 20, kr: '보편적 공감', phonetic: '[보편적 공감]', vn: 'Sự đồng cảm phổ quát', pos: 'Cụm danh từ', exampleKr: '가족애와 정의 같은 주제는 국경을 넘어 보편적 공감을 이끌어 냅니다.', exampleVn: 'Chủ đề như tình cảm gia đình và công lý tạo sự đồng cảm phổ quát vượt biên giới.' },
      { id: 'dr20-v6', unitNumber: 20, kr: '팬덤', phonetic: '[팬덤]', vn: 'Cộng đồng người hâm mộ (Fandom)', pos: 'Danh từ', exampleKr: '이미 검증된 원작 팬덤 덕분에 드라마 초반 홍보가 수월합니다.', exampleVn: 'Nhờ cộng đồng fan nguyên tác đã được kiểm chứng nên khâu quảng bá phim ban đầu rất thuận lợi.' },
      { id: 'dr20-v7', unitNumber: 20, kr: '각색하다', phonetic: '[각쌔카다]', vn: 'Chuyển thể, biên kịch cải biên', pos: 'Động từ', exampleKr: '원작의 매력을 살리면서도 드라마 특성에 맞게 자연스럽게 각색했어요.', exampleVn: 'Phim cải biên tự nhiên hợp đặc thù truyền hình mà vẫn giữ sức hút nguyên tác.' },
      { id: 'dr20-v8', unitNumber: 20, kr: '몰입감', phonetic: '[모립깜]', vn: 'Cảm giác đắm chìm, cuốn hút', pos: 'Danh từ', exampleKr: '빠른 전개와 세련된 연출이 시청자의 몰입감을 높여 줍니다.', exampleVn: 'Diễn biến nhanh và đạo diễn tinh tế giúp tăng mạnh độ cuốn hút cho người xem.' },
      { id: 'dr20-v9', unitNumber: 20, kr: '실시간 소통', phonetic: '[실씨간 소통]', vn: 'Tương tác thời gian thực', pos: 'Cụm danh từ', exampleKr: '댓글을 통한 독자와의 실시간 소통이 웹툰 완성도를 높입니다.', exampleVn: 'Tương tác trực tiếp qua bình luận với độc giả giúp nâng cao chất lượng webtoon.' },
      { id: 'dr20-v10', unitNumber: 20, kr: '선순환', phonetic: '[선순환]', vn: 'Vòng tuần hoàn tích cực', pos: 'Danh từ', exampleKr: '드라마가 흥행하면 원작 웹툰 독자도 다시 늘어나는 선순환이 생깁니다.', exampleVn: 'Khi phim ăn khách thì độc giả webtoon gốc cũng tăng trở lại tạo vòng tuần hoàn tích cực.' },
      { id: 'dr20-v11', unitNumber: 20, kr: '검증되다', phonetic: '[검증되다]', vn: 'Được kiểm chứng', pos: 'Động từ', exampleKr: '대중성이 이미 검증된 이야기를 활용하면 제작 위험을 줄일 수 있어요.', exampleVn: 'Dùng câu chuyện đã kiểm chứng sức hút đại chúng giúp giảm rủi ro sản xuất.' },
      { id: 'dr20-v12', unitNumber: 20, kr: '독창적이다', phonetic: '[독창쩌기다]', vn: 'Độc đáo, sáng tạo riêng', pos: 'Tính từ', exampleKr: '독창적인 세계관과 캐릭터가 글로벌 시장에서 큰 강점입니다.', exampleVn: 'Thế giới quan và nhân vật độc đáo là thế mạnh lớn trên thị trường toàn cầu.' },
      { id: 'dr20-v13', unitNumber: 20, kr: '국경을 넘다', phonetic: '[국경을 넘따]', vn: 'Vượt qua biên giới', pos: 'Cụm động từ', exampleKr: 'OTT 플랫폼 덕분에 한국 콘텐츠가 국경을 넘어 사랑받고 있습니다.', exampleVn: 'Nhờ nền tảng OTT, nội dung Hàn Quốc được yêu mến vượt qua mọi biên giới.' },
      { id: 'dr20-v14', unitNumber: 20, kr: '시너지 효과', phonetic: '[시너지 효꽈]', vn: 'Hiệu ứng cộng hưởng (Synergy)', pos: 'Cụm danh từ', exampleKr: '웹툰과 드라마, 게임이 결합해 강력한 시너지 효과를 냅니다.', exampleVn: 'Webtoon, phim truyền hình và game kết hợp tạo hiệu ứng cộng hưởng mạnh mẽ.' },
      { id: 'dr20-v15', unitNumber: 20, kr: '지식 재산권', phonetic: '[지식 째산꿘]', vn: 'Quyền sở hữu trí tuệ (IP)', pos: 'Danh từ', exampleKr: '우수한 웹툰 지식 재산권을 발굴하려는 경쟁이 치열합니다.', exampleVn: 'Cuộc cạnh tranh săn tìm bản quyền sở hữu trí tuệ webtoon xuất sắc đang rất gay gắt.' },
    ],
    paragraphs: [
      {
        id: 'r20-p1',
        slotBefore: { slotId: 'r20-s1', label: '1' },
        paragraphTranslationVn:
          'Những năm gần đây, hàng loạt bộ phim truyền hình Hàn Quốc gây sốt toàn cầu trên nền tảng OTT đều có điểm chung là được chuyển thể từ nguyên tác Webtoon. Nhờ môi trường tương tác thời gian thực qua bình luận với độc giả, các bộ webtoon nổi tiếng vốn đã được kiểm chứng về độ hấp dẫn cốt truyện và sở hữu sẵn cộng đồng người hâm mộ trung thành, giúp nhà sản xuất giảm đáng kể rủi ro khi chuyển thể thành phim.',
        evidencePhrasesVn: [
          'đã được kiểm chứng về độ hấp dẫn cốt truyện và sở hữu sẵn cộng đồng người hâm mộ trung thành, giúp nhà sản xuất giảm đáng kể rủi ro',
        ],
        sentences: [
          {
            id: 'r20-1',
            text: '최근 글로벌 OTT 플랫폼에서 흥행하는 한국 드라마 가운데 상당수는 인기 웹툰을 원작으로 영상화한 작품들입니다.',
            vn: 'Gần đây phần lớn phim truyền hình Hàn Quốc ăn khách trên nền tảng OTT toàn cầu là các tác phẩm chuyển thể từ nguyên tác webtoon nổi tiếng.',
          },
          {
            id: 'r20-2',
            text: '웹툰은 독자와의 실시간 소통을 거쳐 이미 재미와 대중성이 검증된 데다 탄탄한 팬덤까지 확보하고 있어 드라마 제작 위험을 크게 줄여 줍니다.',
            vn: 'Webtoon trải qua tương tác trực tiếp với độc giả nên đã được kiểm chứng sức hút đại chúng lại có sẵn fandom vững chắc, giúp giảm đáng kể rủi ro làm phim.',
          },
        ],
      },
      {
        id: 'r20-p2',
        slotBefore: { slotId: 'r20-s2', label: '2' },
        paragraphTranslationVn:
          'Hơn nữa, khi phim chuyển thể thành công rực rỡ, khán giả quốc tế lại tìm đọc ngược về webtoon gốc, tạo nên vòng tuần hoàn tích cực nhân đôi giá trị bản quyền IP. Chính sự kết hợp giữa thế giới quan độc đáo của Hàn Quốc với mạch cảm xúc mang tính đồng cảm phổ quát về tình người và công lý đã giúp K-Content chinh phục khán giả vượt biên giới.',
        evidencePhrasesVn: [
          'khán giả quốc tế lại tìm đọc ngược về webtoon gốc, tạo nên vòng tuần hoàn tích cực',
        ],
        sentences: [
          {
            id: 'r20-3',
            text: '더 나아가 드라마가 성공하면 해외 시청자들이 다시 원작 웹툰을 찾아 읽는 선순환이 일어나 강력한 시너지 효과를 만들어 냅니다.',
            vn: 'Hơn thế nữa, khi phim thành công thì khán giả nước ngoài lại tìm đọc lại webtoon gốc, tạo vòng tuần hoàn tích cực sinh hiệu ứng cộng hưởng mạnh mẽ.',
          },
          {
            id: 'r20-4',
            text: '한국 특유의 독창적인 세계관에 인간관계와 정의 같은 보편적 공감을 담아낸 것이 K-콘텐츠가 국경을 넘어 사랑받는 핵심 비결입니다.',
            vn: 'Gửi gắm sự đồng cảm phổ quát như tình người và công lý vào thế giới quan độc đáo đặc trưng Hàn Quốc là bí quyết cốt lõi giúp K-Content được yêu mến toàn cầu.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 'r20-q1',
        number: 1,
        type: 'cross_pane_match',
        slotId: 'r20-s1',
        promptKr: '첫 번째 문단 [1]에 알맞은 소제목을 연결하세요.',
        options: [
          { key: 'i', text: '웹툰 원작이 드라마 제작에 각광받는 이유' },
          { key: 'ii', text: '웹툰과 드라마의 선순환 구조 및 글로벌 흥행 비결' },
          { key: 'iii', text: '종이 만화책 출판사의 해외 배송비 절감 방안' },
        ],
        correctKey: 'i',
        explanationVn: 'Đoạn 1 giải thích lý do các nhà làm phim ưa chuộng chuyển thể từ webtoon (đã kiểm chứng sức hút + có sẵn fandom) -> (i).',
        evidenceSentenceId: 'r20-2',
        paraphrasePairs: [
          { questionPhrase: '각광받는 이유', passagePhrase: '대중성이 검증된 데다 제작 위험을 크게 줄여 줍니다', noteVn: 'Lý do được săn đón ↔ đã kiểm chứng sức hút & giảm lớn rủi ro sản xuất.' },
        ],
      },
      {
        id: 'r20-q2',
        number: 2,
        type: 'cross_pane_match',
        slotId: 'r20-s2',
        promptKr: '두 번째 문단 [2]에 알맞은 소제목을 연결하세요.',
        options: [
          { key: 'i', text: '웹툰 원작이 드라마 제작에 각광받는 이유' },
          { key: 'ii', text: '웹툰과 드라마의 선순환 구조 및 글로벌 흥행 비결' },
          { key: 'iii', text: '종이 만화책 출판사의 해외 배송비 절감 방안' },
        ],
        correctKey: 'ii',
        explanationVn: 'Đoạn 2 nói về vòng tuần hoàn tích cực (선순환) giữa phim và webtoon cùng bí quyết chinh phục toàn cầu -> (ii).',
        evidenceSentenceId: 'r20-3',
      },
      {
        id: 'r20-q3',
        number: 3,
        type: 'mcq',
        promptKr: '글쓴이가 꼽은 K-콘텐츠 글로벌 인기의 핵심 비결은 무엇입니까?',
        options: [
          { key: 'A', text: '제작 기간을 최대한 짧게 줄여 매주 새 작품을 내놓는 것' },
          { key: 'B', text: '독창적인 세계관 속에 보편적 공감을 얻을 주제를 담아낸 것' },
          { key: 'C', text: '한국적 요소를 완전히 배제하고 서구식 이야기만 다루는 것' },
          { key: 'D', text: '원작 웹툰의 결말을 무조건 비극적으로 각색하는 것' },
        ],
        correctKey: 'B',
        explanationVn: 'Câu 4 chỉ rõ bí quyết cốt lõi là lồng ghép chủ đề đồng cảm phổ quát (보편적 공감) vào thế giới quan độc đáo (독창적인 세계관) -> B đúng.',
        evidenceSentenceId: 'r20-4',
      },
      {
        id: 'r20-q4',
        number: 4,
        type: 'ox',
        options: [
          { key: 'O', text: '맞다 (O)' },
          { key: 'X', text: '틀리다 (X)' },
        ],
        promptKr: '웹툰 원작 드라마가 인기를 얻으면 오히려 원작 웹툰을 읽는 독자가 줄어든다.',
        correctKey: 'X',
        explanationVn: 'Câu 3 khẳng định khi phim thành công, khán giả nước ngoài lại tìm đọc lại webtoon gốc tạo vòng tuần hoàn tích cực (선순환) -> X (Sai).',
        evidenceSentenceId: 'r20-3',
      },
    ],
  },

  // ===================== KH3-R21: SEOUL SMART TRANSIT & CLIMATE CARD =====================
  {
    id: 'kh3-read-21',
    codeOverride: 'KH3-R21',
    unitNumber: 21,
    isBonusPlus: true,
    isFreeOverride: true,
    unitRange: 'bonus',
    titleKr: '[도시·환경] 서울의 대중교통 혁신과 기후동행카드',
    titleVn: '[Chủ đề Đô thị & Môi trường] Đổi mới giao thông công cộng Seoul & Thẻ đồng hành khí hậu',
    skill: 'reading',
    level: 'Kyunghee 3+ · Chủ đề đa dạng',
    estimatedMinutes: 14,
    questionTypes: ['Kéo thả Tiêu đề', 'Chọn ý chính', 'Đúng/Sai (O/X)'],
    vocabList: [
      { id: 'dr21-v1', unitNumber: 21, kr: '환승 할인', phonetic: '[환승 하린]', vn: 'Giảm giá chuyển tuyến (xe buýt ↔ tàu điện)', pos: 'Cụm danh từ', exampleKr: '서울에서는 지하철과 버스를 갈아탈 때 환승 할인 혜택을 받습니다.', exampleVn: 'Ở Seoul khi đổi giữa tàu điện ngầm và xe buýt được hưởng ưu đãi chuyển tuyến.' },
      { id: 'dr21-v2', unitNumber: 21, kr: '정기권', phonetic: '[정기꿘]', vn: 'Vé tháng / vé định kỳ', pos: 'Danh từ', exampleKr: '출퇴근 거리가 먼 직장인들은 무제한 대중교통 정기권을 선호해요.', exampleVn: 'Dân văn phòng đi làm xa ưa chuộng vé tháng giao thông công cộng không giới hạn.' },
      { id: 'dr21-v3', unitNumber: 21, kr: '온실가스', phonetic: '[온실까쓰]', vn: 'Khí thải nhà kính', pos: 'Danh từ', exampleKr: '승용차 대신 지하철을 타면 온실가스 배출을 크게 줄일 수 있어요.', exampleVn: 'Đi tàu điện thay ô tô cá nhân giúp giảm mạnh lượng khí thải nhà kính.' },
      { id: 'dr21-v4', unitNumber: 21, kr: '공공 자전거', phonetic: '[공공 자전거]', vn: 'Xe đạp công cộng (Ttareungi)', pos: 'Cụm danh từ', exampleKr: '지하철역에서 집까지 공공 자전거 따릉이를 타고 이동합니다.', exampleVn: 'Tôi đi xe đạp công cộng Ttareungi từ ga tàu điện ngầm về nhà.' },
      { id: 'dr21-v5', unitNumber: 21, kr: '교통비 부담', phonetic: '[교통비 부담]', vn: 'Gánh nặng chi phí đi lại', pos: 'Cụm danh từ', exampleKr: '청년 할인 정책 덕분에 대학생들의 교통비 부담이 한결 가벼워졌어요.', exampleVn: 'Nhờ chính sách giảm giá thanh niên, gánh nặng tiền đi lại của sinh viên nhẹ hẳn.' },
      { id: 'dr21-v6', unitNumber: 21, kr: '실시간 도착 정보', phonetic: '[실씨간 도착 쩡보]', vn: 'Thông tin giờ đến thời gian thực', pos: 'Cụm danh từ', exampleKr: '정류장 전광판에서 버스 실시간 도착 정보를 바로 확인할 수 있어요.', exampleVn: 'Có thể xem ngay thông tin giờ xe buýt đến theo thời gian thực trên bảng điện tử.' },
      { id: 'dr21-v7', unitNumber: 21, kr: '친환경 정책', phonetic: '[치놘경 정책]', vn: 'Chính sách thân thiện môi trường', pos: 'Cụm danh từ', exampleKr: '기후동행카드는 시민 참여를 이끄는 대표적인 친환경 정책입니다.', exampleVn: 'Thẻ đồng hành khí hậu là chính sách xanh tiêu biểu thu hút người dân tham gia.' },
      { id: 'dr21-v8', unitNumber: 21, kr: '무제한', phonetic: '[무제한]', vn: 'Không giới hạn', pos: 'Danh từ', exampleKr: '월정액으로 한 달 동안 시내버스와 지하철을 무제한 이용할 수 있어요.', exampleVn: 'Với mức phí cố định tháng có thể đi xe buýt và tàu điện không giới hạn cả tháng.' },
      { id: 'dr21-v9', unitNumber: 21, kr: '이동권', phonetic: '[이동꿘]', vn: 'Quyền di chuyển thuận tiện', pos: 'Danh từ', exampleKr: '저상 버스 확대는 교통 약자의 이동권을 보장하기 위한 노력입니다.', exampleVn: 'Mở rộng xe buýt sàn thấp là nỗ lực bảo đảm quyền di chuyển cho người yếu thế.' },
      { id: 'dr21-v10', unitNumber: 21, kr: '탄소 중립', phonetic: '[탄소 중닙]', vn: 'Trung hòa carbon', pos: 'Cụm danh từ', exampleKr: '일상 속 작은 실천이 도시의 탄소 중립 목표 달성에 기여합니다.', exampleVn: 'Hành động nhỏ thường ngày góp phần đạt mục tiêu trung hòa carbon của đô thị.' },
      { id: 'dr21-v11', unitNumber: 21, kr: '전환하다', phonetic: '[저놘하다]', vn: 'Chuyển đổi sang', pos: 'Động từ', exampleKr: '자가용 이용자를 대중교통으로 전환하도록 유도하는 것이 핵심입니다.', exampleVn: 'Cốt lõi là khuyến khích người đi xe cá nhân chuyển sang giao thông công cộng.' },
      { id: 'dr21-v12', unitNumber: 21, kr: '편의성', phonetic: '[펴늬썽]', vn: 'Tính tiện lợi', pos: 'Danh từ', exampleKr: '모바일 카드 연동으로 대중교통 이용 편의성이 한층 높아졌습니다.', exampleVn: 'Nhờ tích hợp thẻ trên điện thoại, độ tiện lợi của giao thông công cộng tăng rõ rệt.' },
      { id: 'dr21-v13', unitNumber: 21, kr: '정시성', phonetic: '[정시썽]', vn: 'Tính đúng giờ', pos: 'Danh từ', exampleKr: '버스 중앙차로제 도입 이후 버스의 정시성이 크게 개선되었습니다.', exampleVn: 'Sau khi áp dụng làn đường xe buýt trung tâm, độ đúng giờ của xe buýt cải thiện lớn.' },
      { id: 'dr21-v14', unitNumber: 21, kr: '도입하다', phonetic: '[도이파다]', vn: 'Đưa vào áp dụng, triển khai', pos: 'Động từ', exampleKr: '서울시는 기후 위기 대응을 위해 새로운 교통 제도를 도입했습니다.', exampleVn: 'Thành phố Seoul đã triển khai chế độ giao thông mới nhằm ứng phó khủng hoảng khí hậu.' },
      { id: 'dr21-v15', unitNumber: 21, kr: '호평을 받다', phonetic: '[호평을 받따]', vn: 'Nhận được đánh giá cao, lời khen', pos: 'Cụm động từ', exampleKr: '경제적 혜택과 환경 보호를 동시에 잡았다는 호평을 받고 있습니다.', exampleVn: 'Đang nhận được đánh giá cao vì vừa mang lợi ích kinh tế vừa bảo vệ môi trường.' },
    ],
    paragraphs: [
      {
        id: 'r21-p1',
        slotBefore: { slotId: 'r21-s1', label: '1' },
        paragraphTranslationVn:
          'Hệ thống giao thông công cộng của Seoul được đánh giá hàng đầu thế giới nhờ tính đúng giờ, độ tiện lợi và chính sách giảm giá chuyển tuyến linh hoạt giữa tàu điện ngầm, xe buýt cùng hệ thống hiển thị giờ đến theo thời gian thực. Đặc biệt, mạng lưới xe đạp công cộng “Ttareungi” kết nối chặt chẽ các nhà ga giúp người dân giải quyết gọn nhẹ quãng đường ngắn từ bến xe về nhà.',
        evidencePhrasesVn: [
          'mạng lưới xe đạp công cộng “Ttareungi” kết nối chặt chẽ các nhà ga giúp người dân giải quyết gọn nhẹ quãng đường ngắn từ bến xe về nhà',
        ],
        sentences: [
          {
            id: 'r21-1',
            text: '서울의 대중교통은 지하철과 버스 간 편리한 환승 할인 제도와 실시간 도착 정보 안내 시스템 덕분에 세계 최고 수준의 편의성을 자랑합니다.',
            vn: 'Giao thông công cộng Seoul tự hào đạt độ tiện lợi hàng đầu thế giới nhờ chế độ giảm giá chuyển tuyến tàu điện–xe buýt và hệ thống báo giờ đến thời gian thực.',
          },
          {
            id: 'r21-2',
            text: '여기에 역 주변마다 배치된 공공 자전거 ‘따릉이’가 짧은 거리의 이동까지 촘촘하게 연결해 주어 시민들의 발이 되고 있습니다.',
            vn: 'Cùng với đó, xe đạp công cộng “Ttareungi” bố trí quanh mọi nhà ga kết nối dày đặc cả những chặng ngắn, trở thành phương tiện thân thuộc của người dân.',
          },
        ],
      },
      {
        id: 'r21-p2',
        slotBefore: { slotId: 'r21-s2', label: '2' },
        paragraphTranslationVn:
          'Gần đây, Seoul tiếp tục triển khai “Thẻ đồng hành khí hậu (기후동행카드)” — loại vé tháng không giới hạn sử dụng chung cho tàu điện ngầm, xe buýt và xe đạp công cộng. Chính sách này nhận được đánh giá rất cao vì vừa giảm rõ rệt gánh nặng chi phí đi lại cho sinh viên và người đi làm, vừa khuyến khích người đi xe cá nhân chuyển sang giao thông công cộng nhằm cắt giảm khí thải nhà kính.',
        evidencePhrasesVn: [
          'vừa giảm rõ rệt gánh nặng chi phí đi lại cho sinh viên và người đi làm, vừa khuyến khích người đi xe cá nhân chuyển sang giao thông công cộng nhằm cắt giảm khí thải nhà kính',
        ],
        sentences: [
          {
            id: 'r21-3',
            text: '최근에는 월정액으로 지하철, 버스, 공공 자전거를 무제한 이용할 수 있는 ‘기후동행카드’가 도입되어 큰 호응을 얻고 있습니다.',
            vn: 'Gần đây “Thẻ đồng hành khí hậu” cho phép dùng không giới hạn tàu điện, xe buýt và xe đạp công cộng với mức phí tháng cố định đã được triển khai và hưởng ứng lớn.',
          },
          {
            id: 'r21-4',
            text: '이 정책은 시민의 교통비 부담을 덜어 줄 뿐만 아니라 자가용 이용을 대중교통으로 전환해 온실가스를 줄이는 친환경 효과를 동시에 거두고 있습니다.',
            vn: 'Chính sách này không chỉ giảm gánh nặng tiền đi lại cho người dân mà còn chuyển người dùng xe cá nhân sang giao thông công cộng để giảm khí thải nhà kính.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 'r21-q1',
        number: 1,
        type: 'cross_pane_match',
        slotId: 'r21-s1',
        promptKr: '첫 번째 문단 [1]에 알맞은 소제목을 연결하세요.',
        options: [
          { key: 'i', text: '환승 제도와 따릉이로 완성된 서울 대중교통의 편의성' },
          { key: 'ii', text: '교통비 절감과 환경 보호를 동시에 잡는 기후동행카드' },
          { key: 'iii', text: '해외 관광객을 위한 택시 요금 인상 배경' },
        ],
        correctKey: 'i',
        explanationVn: 'Đoạn 1 giới thiệu sự tiện lợi của giao thông Seoul qua giảm giá chuyển tuyến, giờ đến thực tế và xe đạp công cộng Ttareungi -> (i).',
        evidenceSentenceId: 'r21-1',
        paraphrasePairs: [
          { questionPhrase: '교통비 절감', passagePhrase: '교통비 부담을 덜어 줄 뿐만 아니라', noteVn: 'Tiết kiệm chi phí đi lại ↔ làm nhẹ gánh nặng chi phí đi lại.' },
        ],
      },
      {
        id: 'r21-q2',
        number: 2,
        type: 'cross_pane_match',
        slotId: 'r21-s2',
        promptKr: '두 번째 문단 [2]에 알맞은 소제목을 연결하세요.',
        options: [
          { key: 'i', text: '환승 제도와 따릉이로 완성된 서울 대중교통의 편의성' },
          { key: 'ii', text: '교통비 절감과 환경 보호를 동시에 잡는 기후동행카드' },
          { key: 'iii', text: '해외 관광객을 위한 택시 요금 인상 배경' },
        ],
        correctKey: 'ii',
        explanationVn: 'Đoạn 2 nói về Thẻ đồng hành khí hậu vừa giảm chi phí đi lại vừa giảm khí thải nhà kính -> (ii).',
        evidenceSentenceId: 'r21-4',
      },
      {
        id: 'r21-q3',
        number: 3,
        type: 'mcq',
        promptKr: '‘기후동행카드’에 대한 설명으로 알맞은 것은 무엇입니까?',
        options: [
          { key: 'A', text: '주말에만 사용할 수 있고 평일 출퇴근 시간에는 제한된다.' },
          { key: 'B', text: '월정액으로 지하철, 버스, 공공 자전거를 무제한 이용할 수 있다.' },
          { key: 'C', text: '자가용 운전자의 주차 요금을 할인해 주는 카드이다.' },
          { key: 'D', text: '외국인 관광객은 절대 발급받을 수 없는 전용 카드이다.' },
        ],
        correctKey: 'B',
        explanationVn: 'Câu 3 nêu rõ Thẻ đồng hành khí hậu dùng mức phí tháng cố định để đi không giới hạn tàu điện, xe buýt và xe đạp công cộng -> B đúng.',
        evidenceSentenceId: 'r21-3',
      },
      {
        id: 'r21-q4',
        number: 4,
        type: 'ox',
        options: [
          { key: 'O', text: '맞다 (O)' },
          { key: 'X', text: '틀리다 (X)' },
        ],
        promptKr: '기후동행카드는 경제적 부담 완화와 온실가스 감축이라는 두 가지 효과를 함께 노린 정책이다.',
        correctKey: 'O',
        explanationVn: 'Câu 4 khẳng định rõ chính sách vừa giảm gánh nặng chi phí đi lại vừa giảm khí thải nhà kính (온실가스) -> O (Đúng).',
        evidenceSentenceId: 'r21-4',
      },
    ],
  },
];
