import type { UnitVocabItem } from '../types';

/**
 * Expanded Kyunghee 3 Exam Vocabulary Bank (Units 1–10: 16 rich words per unit = 160 words)
 * Covering both Reading (읽기 3) and Listening (듣기 3) core expressions, collocations & idioms.
 */
export const UNIT_VOCAB_BANK: UnitVocabItem[] = [
  // ===================== 1과: 첫인상과 인간관계 (16 words) =====================
  { id: 'uv-1-1', unitNumber: 1, kr: '첫인상', phonetic: '[처딘상]', vn: 'Ấn tượng đầu tiên', pos: 'Danh từ', exampleKr: '면접에서는 밝은 미소가 좋은 첫인상을 줍니다.', exampleVn: 'Trong buổi phỏng vấn, nụ cười rạng rỡ mang lại ấn tượng đầu tiên tốt.' },
  { id: 'uv-1-2', unitNumber: 1, kr: '비언어적 신호', phonetic: '[비어너적 신호]', vn: 'Tín hiệu phi ngôn ngữ', pos: 'Cụm danh từ', exampleKr: '표정과 목소리 톤 같은 비언어적 신호가 중요합니다.', exampleVn: 'Những tín hiệu phi ngôn ngữ như biểu cảm và tông giọng rất quan trọng.' },
  { id: 'uv-1-3', unitNumber: 1, kr: '꼼꼼하다', phonetic: '[꼼꼼하다]', vn: 'Tỉ mỉ, cẩn thận chi tiết', pos: 'Tính từ', exampleKr: '지연 씨는 작은 약속도 꼼꼼하게 지키는 편입니다.', exampleVn: 'Jiyeon thuộc tuýp giữ gìn tỉ mỉ cả những lời hứa nhỏ.' },
  { id: 'uv-1-4', unitNumber: 1, kr: '배려하다', phonetic: '[배려하다]', vn: 'Quan tâm, suy nghĩ cho người khác', pos: 'Động từ', exampleKr: '상대방을 배려하면 신뢰가 깊어집니다.', exampleVn: 'Nếu biết quan tâm đối phương thì sự tin tưởng sẽ sâu sắc hơn.' },
  { id: 'uv-1-5', unitNumber: 1, kr: '내성적이다', phonetic: '[내성쩌기다]', vn: 'Hướng nội', pos: 'Tính từ', exampleKr: '처음에는 말이 없어서 내성적인 편인 줄 알았어요.', exampleVn: 'Ban đầu ít nói nên tôi tưởng cậu ấy thuộc tuýp hướng nội.' },
  { id: 'uv-1-6', unitNumber: 1, kr: '적극적이다', phonetic: '[적끅쩌기다]', vn: 'Tích cực, chủ động', pos: 'Tính từ', exampleKr: '막상 같이 일해 보니 아주 적극적이더라고요.', exampleVn: 'Khi cùng làm việc mới thấy cậu ấy rất chủ động.' },
  { id: 'uv-1-7', unitNumber: 1, kr: '공감하다', phonetic: '[공감하다]', vn: 'Đồng cảm', pos: 'Động từ', exampleKr: '상대의 이야기를 끝까지 듣고 공감해 주세요.', exampleVn: 'Hãy lắng nghe đến cùng và đồng cảm với câu chuyện của đối phương.' },
  { id: 'uv-1-8', unitNumber: 1, kr: '신뢰하다', phonetic: '[실뢰하다]', vn: 'Tin tưởng, tín nhiệm', pos: 'Động từ', exampleKr: '진심을 담아 소통하면 깊은 신뢰가 쌓입니다.', exampleVn: 'Giao tiếp chân thành sẽ tích lũy niềm tin sâu sắc.' },
  { id: 'uv-1-9', unitNumber: 1, kr: '호감을 얻다', phonetic: '[호감을 얻따]', vn: 'Chiếm được thiện cảm', pos: 'Cụm động từ', exampleKr: '따뜻한 인사말 한마디로 상대의 호감을 얻을 수 있어요.', exampleVn: 'Chỉ một lời chào ấm áp cũng có thể chiếm được thiện cảm đối phương.' },
  { id: 'uv-1-10', unitNumber: 1, kr: '차분하다', phonetic: '[차분하다]', vn: 'Điềm tĩnh, trầm ổn', pos: 'Tính từ', exampleKr: '당황스러운 상황에서도 차분하게 대처하는 모습이 멋졌어요.', exampleVn: 'Dáng vẻ xử lý điềm tĩnh ngay cả trong tình huống bối rối thật đáng nể.' },
  { id: 'uv-1-11', unitNumber: 1, kr: '편견을 깨다', phonetic: '[편겨늘 깨다]', vn: 'Phá vỡ định kiến', pos: 'Cụm động từ', exampleKr: '직접 대화를 나누어 보니 그 사람에 대한 편견이 깨졌어요.', exampleVn: 'Trực tiếp trò chuyện mới thấy định kiến về người đó hoàn toàn tan biến.' },
  { id: 'uv-1-12', unitNumber: 1, kr: '겉모습', phonetic: '[건모습]', vn: 'Vẻ bề ngoài', pos: 'Danh từ', exampleKr: '사람은 겉모습만으로 성격을 섣불리 판단하면 안 됩니다.', exampleVn: 'Không nên vội đánh giá tính cách con người chỉ qua vẻ bề ngoài.' },
  { id: 'uv-1-13', unitNumber: 1, kr: '사교적이다', phonetic: '[사교쩌기다]', vn: 'Hòa đồng, giỏi giao tiếp xã hội', pos: 'Tính từ', exampleKr: '민수 씨는 성격이 사교적이라 어디서나 친구를 빨리 사귀어요.', exampleVn: 'Minsu có tính cách hòa đồng nên ở đâu cũng kết bạn rất nhanh.' },
  { id: 'uv-1-14', unitNumber: 1, kr: '진정성', phonetic: '[진정썽]', vn: 'Sự chân thành, tính chân thật', pos: 'Danh từ', exampleKr: '화려한 말보다 진정성 있는 태도가 오래 기억에 남습니다.', exampleVn: 'Thái độ chân thành đọng lại lâu hơn những lời nói hoa mỹ.' },
  { id: 'uv-1-15', unitNumber: 1, kr: '시선을 맞추다', phonetic: '[시서늘 마추다]', vn: 'Giao tiếp bằng ánh mắt', pos: 'Cụm động từ', exampleKr: '대화할 때 자연스럽게 시선을 맞추면 집중한다는 인상을 줍니다.', exampleVn: 'Khi trò chuyện nhìn vào mắt đối phương tự nhiên sẽ tạo cảm giác lắng nghe.' },
  { id: 'uv-1-16', unitNumber: 1, kr: '대인 관계', phonetic: '[대인 관계]', vn: 'Quan hệ giao tiếp giữa người với người', pos: 'Cụm danh từ', exampleKr: '서로의 다름을 인정하는 것이 원만한 대인 관계의 기본입니다.', exampleVn: 'Thừa nhận sự khác biệt là nền tảng của quan hệ giao tiếp hài hòa.' },

  // ===================== 2과: 생활 습관과 시간 관리 (16 words) =====================
  { id: 'uv-2-1', unitNumber: 2, kr: '거창하다', phonetic: '[거창하다]', vn: 'To tát, hoành tráng quá mức', pos: 'Tính từ', exampleKr: '새해마다 거창한 계획을 세웠다가 쉽게 포기해요.', exampleVn: 'Mỗi năm mới lập kế hoạch quá to tát rồi dễ bỏ cuộc.' },
  { id: 'uv-2-2', unitNumber: 2, kr: '의지력', phonetic: '[의지력]', vn: 'Ý chí, nghị lực', pos: 'Danh từ', exampleKr: '의지력에만 의존하기보다 작은 습관을 만드세요.', exampleVn: 'Thay vì chỉ dựa vào ý chí, hãy tạo thói quen nhỏ.' },
  { id: 'uv-2-3', unitNumber: 2, kr: '사소하다', phonetic: '[사소하다]', vn: 'Nhỏ nhặt, vụn vặt', pos: 'Tính từ', exampleKr: '사소한 행동이라도 매일 반복하면 습관이 됩니다.', exampleVn: 'Dù là hành động nhỏ nhặt, lặp lại mỗi ngày sẽ thành thói quen.' },
  { id: 'uv-2-4', unitNumber: 2, kr: '꾸준히', phonetic: '[꾸준히]', vn: 'Đều đặn, kiên trì', pos: 'Phó từ', exampleKr: '작은 습관을 꾸준히 이어 가는 것이 핵심입니다.', exampleVn: 'Duy trì thói quen nhỏ một cách đều đặn là cốt lõi.' },
  { id: 'uv-2-5', unitNumber: 2, kr: '규칙적이다', phonetic: '[규칙쩌기다]', vn: 'Điều độ, có quy củ', pos: 'Tính từ', exampleKr: '규칙적으로 생활하니 오전 수업에 졸리지 않아요.', exampleVn: 'Sinh hoạt điều độ nên giờ học sáng không bị buồn ngủ.' },
  { id: 'uv-2-6', unitNumber: 2, kr: '여유롭다', phonetic: '[여유롭따]', vn: 'Thong thả, dư dả thời gian', pos: 'Tính từ', exampleKr: '30분 일찍 일어나면 하루가 훨씬 여유로워요.', exampleVn: 'Dậy sớm 30 phút thì một ngày thong thả hơn hẳn.' },
  { id: 'uv-2-7', unitNumber: 2, kr: '누적되다', phonetic: '[누적뙤다]', vn: 'Tích lũy, chồng chất', pos: 'Động từ', exampleKr: '작은 변화의 누적에서 큰 성장이 나옵니다.', exampleVn: 'Sự trưởng thành lớn đến từ tích lũy các thay đổi nhỏ.' },
  { id: 'uv-2-8', unitNumber: 2, kr: '비결', phonetic: '[비결]', vn: 'Bí quyết', pos: 'Danh từ', exampleKr: '지각하지 않는 현우 씨만의 비결이 뭐예요?', exampleVn: 'Bí quyết riêng không bao giờ đi muộn của Hyunwoo là gì thế?' },
  { id: 'uv-2-9', unitNumber: 2, kr: '작심삼일', phonetic: '[작씸사밀]', vn: 'Quyết tâm được ba ngày (cả thèm chóng chán)', pos: 'Thành ngữ', exampleKr: '목표를 너무 높게 잡으면 작심삼일로 끝나기 쉬워요.', exampleVn: 'Đặt mục tiêu quá cao rất dễ kết thúc bằng cảnh quyết tâm 3 ngày.' },
  { id: 'uv-2-10', unitNumber: 2, kr: '우선순위', phonetic: '[우선수뉘]', vn: 'Thứ tự ưu tiên', pos: 'Danh từ', exampleKr: '아침에 해야 할 일의 우선순위를 먼저 정해 두세요.', exampleVn: 'Buổi sáng hãy sắp xếp thứ tự ưu tiên các việc cần làm trước.' },
  { id: 'uv-2-11', unitNumber: 2, kr: '미루다', phonetic: '[미루다]', vn: 'Trì hoãn, khất lần', pos: 'Động từ', exampleKr: '과제를 마감 직전까지 미루다가 밤을 새웠어요.', exampleVn: 'Trì hoãn bài tập đến sát hạn chót nên tôi phải thức trắng đêm.' },
  { id: 'uv-2-12', unitNumber: 2, kr: '성취감', phonetic: '[성취감]', vn: 'Cảm giác thành tựu', pos: 'Danh từ', exampleKr: '작은 목표를 달성할 때마다 뿌듯한 성취감을 느낍니다.', exampleVn: 'Mỗi khi hoàn thành mục tiêu nhỏ tôi lại thấy cảm giác thành tựu rạng rỡ.' },
  { id: 'uv-2-13', unitNumber: 2, kr: '자투리 시간', phonetic: '[자투리 시간]', vn: 'Thời gian rảnh vụn vặt (trên xe buýt, chờ đợi)', pos: 'Cụm danh từ', exampleKr: '지하철을 타는 자투리 시간에 단어를 10개씩 외워요.', exampleVn: 'Tôi tận dụng thời gian vụn đi tàu điện ngầm để thuộc 10 từ vựng.' },
  { id: 'uv-2-14', unitNumber: 2, kr: '몸에 배다', phonetic: '[모메 배다]', vn: 'Ngấm vào người, thành thói quen tự nhiên', pos: 'Cụm động từ', exampleKr: '일찍 일어나는 습관이 몸에 배어 이제는 알람 없이도 깨요.', exampleVn: 'Thói quen dậy sớm đã ngấm vào người nên giờ không cần báo thức tôi vẫn tỉnh.' },
  { id: 'uv-2-15', unitNumber: 2, kr: '체계적이다', phonetic: '[체계쩌기다]', vn: 'Có hệ thống, bài bản', pos: 'Tính từ', exampleKr: '주간 계획표를 쓰면 시간을 훨씬 체계적으로 관리할 수 있어요.', exampleVn: 'Dùng lịch tuần giúp quản lý thời gian bài bản hơn nhiều.' },
  { id: 'uv-2-16', unitNumber: 2, kr: '효율적이다', phonetic: '[효율쩌기다]', vn: 'Hiệu quả, tối ưu năng suất', pos: 'Tính từ', exampleKr: '집중이 잘되는 시간대에 어려운 공부를 하는 게 효율적입니다.', exampleVn: 'Học phần khó vào khung giờ tập trung tốt sẽ rất hiệu quả.' },

  // ===================== 3과: 한국 문화와 예절 (16 words) =====================
  { id: 'uv-3-1', unitNumber: 3, kr: '정을 나누다', phonetic: '[정을 나누다]', vn: 'Chia sẻ tình cảm gắn bó', pos: 'Cụm động từ', exampleKr: '식사는 가족이나 동료와 정을 나누는 시간입니다.', exampleVn: 'Bữa ăn là thời gian sẻ chia tình cảm với gia đình và đồng nghiệp.' },
  { id: 'uv-3-2', unitNumber: 3, kr: '공동체 정신', phonetic: '[공동체 정신]', vn: 'Tinh thần cộng đồng', pos: 'Cụm danh từ', exampleKr: '반찬을 함께 먹는 모습은 공동체 정신을 보여 줍니다.', exampleVn: 'Cảnh cùng ăn các món phụ thể hiện tinh thần cộng đồng.' },
  { id: 'uv-3-3', unitNumber: 3, kr: '식사 예절', phonetic: '[식싸 예절]', vn: 'Phép lịch sự trên bàn ăn', pos: 'Cụm danh từ', exampleKr: '어른과 식사할 때는 기본 식사 예절을 지켜야 해요.', exampleVn: 'Khi ăn cùng người lớn cần giữ phép lịch sự cơ bản.' },
  { id: 'uv-3-4', unitNumber: 3, kr: '확산되다', phonetic: '[확싼되다]', vn: 'Lan rộng, phổ biến rộng rãi', pos: 'Động từ', exampleKr: '최근 개인 접시를 쓰는 문화가 확산되고 있습니다.', exampleVn: 'Gần đây văn hóa dùng đĩa cá nhân đang lan rộng.' },
  { id: 'uv-3-5', unitNumber: 3, kr: '집들이', phonetic: '[집뜨리]', vn: 'Tiệc tân gia', pos: 'Danh từ', exampleKr: '주말에 선배 집들이에 초대받았어요.', exampleVn: 'Cuối tuần tôi được mời dự tiệc tân gia nhà tiền bối.' },
  { id: 'uv-3-6', unitNumber: 3, kr: '실용적이다', phonetic: '[시룡쩌기다]', vn: 'Thực dụng, hữu ích', pos: 'Tính từ', exampleKr: '휴지와 세제는 실용적인 집들이 선물입니다.', exampleVn: 'Giấy vệ sinh và bột giặt là quà tân gia thực dụng.' },
  { id: 'uv-3-7', unitNumber: 3, kr: '술술 풀리다', phonetic: '[술술 풀리다]', vn: 'Suôn sẻ, trôi chảy mọi việc', pos: 'Cụm động từ', exampleKr: '휴지처럼 새집에서 일이 술술 풀리길 바라요.', exampleVn: 'Chúc mọi việc ở nhà mới trôi chảy suôn sẻ như cuộn giấy.' },
  { id: 'uv-3-8', unitNumber: 3, kr: '풍성하다', phonetic: '[풍성하다]', vn: 'Phong phú, dồi dào', pos: 'Tính từ', exampleKr: '세제 거품처럼 행운이 풍성하게 일어나길 빌어요.', exampleVn: 'Chúc may mắn nở rộ dồi dào như bọt xà phòng.' },
  { id: 'uv-3-9', unitNumber: 3, kr: '상징하다', phonetic: '[상징하다]', vn: 'Tượng trưng cho', pos: 'Động từ', exampleKr: '집들이 선물인 휴지는 막힘없는 행운을 상징합니다.', exampleVn: 'Quà tân gia là giấy vệ sinh tượng trưng cho may mắn hanh thông.' },
  { id: 'uv-3-10', unitNumber: 3, kr: '위생적이다', phonetic: '[위생쩌기다]', vn: 'Hợp vệ sinh', pos: 'Tính từ', exampleKr: '각자 앞접시에 음식을 덜어 먹는 것이 훨씬 위생적입니다.', exampleVn: 'Mỗi người gắp thức ăn ra đĩa riêng sẽ hợp vệ sinh hơn nhiều.' },
  { id: 'uv-3-11', unitNumber: 3, kr: '어른을 공경하다', phonetic: '[어르늘 공경하다]', vn: 'Kính trọng người lớn tuổi', pos: 'Cụm động từ', exampleKr: '한국에서는 어른이 먼저 수저를 드신 뒤 식사를 시작합니다.', exampleVn: 'Ở Hàn Quốc người lớn cầm thìa đũa trước rồi mới bắt đầu ăn.' },
  { id: 'uv-3-12', unitNumber: 3, kr: '명절', phonetic: '[명절]', vn: 'Ngày lễ truyền thống (Tết, Trung thu)', pos: 'Danh từ', exampleKr: '설날과 추석 같은 명절에는 온 가족이 모여 차례를 지냅니다.', exampleVn: 'Vào lễ lớn như Tết và Trung thu cả nhà quây quần cúng tổ tiên.' },
  { id: 'uv-3-13', unitNumber: 3, kr: '예의를 갖추다', phonetic: '[예의를 가추다]', vn: 'Giữ phép lịch sự, lễ nghĩa đầy đủ', pos: 'Cụm động từ', exampleKr: '처음 만나는 분께는 두 손으로 명함을 건네며 예의를 갖춥니다.', exampleVn: 'Với người mới gặp cần đưa danh thiếp bằng hai tay để giữ lễ phép.' },
  { id: 'uv-3-14', unitNumber: 3, kr: '상부상조', phonetic: '[상부상조]', vn: 'Tương trợ lẫn nhau (tối lửa tắt đèn có nhau)', pos: 'Thành ngữ Hán-Hàn', exampleKr: '이웃끼리 어려운 일을 돕는 상부상조 정신이 전해 내려옵니다.', exampleVn: 'Tinh thần tương trợ giúp đỡ hàng xóm khi khó khăn được truyền lại.' },
  { id: 'uv-3-15', unitNumber: 3, kr: '고유 풍습', phonetic: '[고유 풍습]', vn: 'Phong tục tập quán riêng có', pos: 'Cụm danh từ', exampleKr: '각 나라의 고유 풍습을 이해하면 문화 충격이 줄어듭니다.', exampleVn: 'Hiểu phong tục riêng của từng nước sẽ giảm sốc văn hóa.' },
  { id: 'uv-3-16', unitNumber: 3, kr: '속도를 맞추다', phonetic: '[속또를 마추다]', vn: 'Điều chỉnh nhịp độ cho đều nhau', pos: 'Cụm động từ', exampleKr: '함께 식사할 때는 옆 사람과 먹는 속도를 맞추는 것이 예의예요.', exampleVn: 'Khi ăn chung, điều chỉnh tốc độ ăn đồng đều với người bên cạnh là phép lịch sự.' },

  // ===================== 4과: 건강과 수면 (16 words) =====================
  { id: 'uv-4-1', unitNumber: 4, kr: '만성적이다', phonetic: '[만성쩌기다]', vn: 'Mạn tính, kéo dài', pos: 'Tính từ', exampleKr: '만성적인 수면 부족을 호소하는 사람이 늘고 있어요.', exampleVn: 'Người than phiền thiếu ngủ mạn tính đang tăng lên.' },
  { id: 'uv-4-2', unitNumber: 4, kr: '면역력', phonetic: '[며녕녁]', vn: 'Sức đề kháng, miễn dịch', pos: 'Danh từ', exampleKr: '잠이 부족하면 면역력이 떨어져 감기에 걸리기 쉬워요.', exampleVn: 'Thiếu ngủ làm giảm miễn dịch và dễ bị cảm cúm.' },
  { id: 'uv-4-3', unitNumber: 4, kr: '숙면', phonetic: '[숭면]', vn: 'Giấc ngủ sâu', pos: 'Danh từ', exampleKr: '자기 전 따뜻한 차는 숙면에 큰 도움이 됩니다.', exampleVn: 'Uống trà ấm trước khi ngủ giúp ích lớn cho giấc ngủ sâu.' },
  { id: 'uv-4-4', unitNumber: 4, kr: '회복되다', phonetic: '[회복뙤다]', vn: 'Được hồi phục', pos: 'Động từ', exampleKr: '피로가 풀리고 컨디션이 자연스럽게 회복됩니다.', exampleVn: 'Mệt mỏi tan biến và thể trạng tự nhiên hồi phục.' },
  { id: 'uv-4-5', unitNumber: 4, kr: '건강검진', phonetic: '[건강검진]', vn: 'Khám sức khỏe định kỳ', pos: 'Danh từ', exampleKr: '정기적으로 건강검진을 받아 병을 예방하세요.', exampleVn: 'Hãy khám sức khỏe định kỳ để phòng ngừa bệnh.' },
  { id: 'uv-4-6', unitNumber: 4, kr: '야식', phonetic: '[야식]', vn: 'Ăn đêm', pos: 'Danh từ', exampleKr: '밤늦게 야식을 먹고 바로 자면 위에 부담이 가요.', exampleVn: 'Ăn đêm muộn rồi đi ngủ ngay sẽ gây áp lực cho dạ dày.' },
  { id: 'uv-4-7', unitNumber: 4, kr: '부담이 가다', phonetic: '[부다미 가다]', vn: 'Gây áp lực, quá tải', pos: 'Cụm động từ', exampleKr: '불규칙한 식습관 탓에 위에 부담이 많이 갔어요.', exampleVn: 'Do ăn uống thất thường nên dạ dày chịu áp lực lớn.' },
  { id: 'uv-4-8', unitNumber: 4, kr: '증상', phonetic: '[증상]', vn: 'Triệu chứng', pos: 'Danh từ', exampleKr: '가벼운 위염 증상이 보이니 식습관을 조절하세요.', exampleVn: 'Có triệu chứng viêm dạ dày nhẹ nên hãy điều chỉnh ăn uống.' },
  { id: 'uv-4-9', unitNumber: 4, kr: '불면증', phonetic: '[불면쯩]', vn: 'Chứng mất ngủ', pos: 'Danh từ', exampleKr: '카페인 섭취를 줄였더니 심했던 불면증이 많이 나아졌어요.', exampleVn: 'Giảm nạp caffeine xong chứng mất ngủ nặng đã đỡ hơn nhiều.' },
  { id: 'uv-4-10', unitNumber: 4, kr: '생체 리듬', phonetic: '[생체 리듬]', vn: 'Nhịp sinh học', pos: 'Cụm danh từ', exampleKr: '주말에 몰아서 자면 평소 생체 리듬이 깨지기 쉽습니다.', exampleVn: 'Ngủ bù dồn cuối tuần rất dễ làm vỡ nhịp sinh học thường ngày.' },
  { id: 'uv-4-11', unitNumber: 4, kr: '스트레칭', phonetic: '[스트레칭]', vn: 'Động tác giãn cơ', pos: 'Danh từ', exampleKr: '잠들기 전 10분 가벼운 스트레칭으로 근육의 긴장을 풀어 주세요.', exampleVn: 'Thả lỏng cơ bắp bằng 10 phút giãn cơ nhẹ trước khi ngủ.' },
  { id: 'uv-4-12', unitNumber: 4, kr: '혈액 순환', phonetic: '[혀랙 쑤놘]', vn: 'Tuần hoàn máu', pos: 'Cụm danh từ', exampleKr: '반신욕은 혈액 순환을 도와 피로를 빠르게 풀어 줍니다.', exampleVn: 'Ngâm bồn nửa người giúp tuần hoàn máu và xua tan mệt mỏi nhanh.' },
  { id: 'uv-4-13', unitNumber: 4, kr: '예방하다', phonetic: '[예방하다]', vn: 'Phòng ngừa', pos: 'Động từ', exampleKr: '질병은 치료하는 것보다 미리 예방하는 것이 훨씬 중요합니다.', exampleVn: 'Phòng ngừa bệnh từ sớm quan trọng hơn nhiều so với chữa trị.' },
  { id: 'uv-4-14', unitNumber: 4, kr: '소화 불량', phonetic: '[소화 불량]', vn: 'Khó tiêu, rối loạn tiêu hóa', pos: 'Cụm danh từ', exampleKr: '급하게 먹는 습관 때문에 자주 소화 불량을 겪어요.', exampleVn: 'Vì thói quen ăn vội nên tôi hay bị khó tiêu.' },
  { id: 'uv-4-15', unitNumber: 4, kr: '유산소 운동', phonetic: '[유산소 운동]', vn: 'Thể dục nhịp điệu / cardio', pos: 'Cụm danh từ', exampleKr: '하루 30분 빠르게 걷기 같은 유산소 운동이 심폐 기능을 높입니다.', exampleVn: 'Vận động cardio như đi bộ nhanh 30 phút mỗi ngày giúp tăng chức năng tim phổi.' },
  { id: 'uv-4-16', unitNumber: 4, kr: '체력을 기르다', phonetic: '[체려글 기르다]', vn: 'Rèn luyện thể lực', pos: 'Cụm động từ', exampleKr: '시험 기간을 버티려면 평소 꾸준히 체력을 길러야 합니다.', exampleVn: 'Muốn trụ vững mùa thi cần rèn luyện thể lực đều đặn hằng ngày.' },

  // ===================== 5과: 공정 여행과 체험 (16 words) =====================
  { id: 'uv-5-1', unitNumber: 5, kr: '공정 여행', phonetic: '[공정 여행]', vn: 'Du lịch công bằng / bền vững', pos: 'Cụm danh từ', exampleKr: '지역 주민과 상생하는 공정 여행이 주목받고 있어요.', exampleVn: 'Du lịch công bằng cùng phát triển với dân địa phương đang được chú ý.' },
  { id: 'uv-5-2', unitNumber: 5, kr: '현지 주민', phonetic: '[현지 주민]', vn: 'Cư dân địa phương', pos: 'Cụm danh từ', exampleKr: '현지 주민이 운영하는 민박집에서 묵었습니다.', exampleVn: 'Tôi nghỉ tại nhà dân do cư dân địa phương vận hành.' },
  { id: 'uv-5-3', unitNumber: 5, kr: '지역 경제', phonetic: '[지역 경제]', vn: 'Kinh tế địa phương', pos: 'Cụm danh từ', exampleKr: '전통 시장을 이용하면 지역 경제에 도움이 됩니다.', exampleVn: 'Đi chợ truyền thống sẽ giúp ích cho kinh tế địa phương.' },
  { id: 'uv-5-4', unitNumber: 5, kr: '일회용품', phonetic: '[이뢰용품]', vn: 'Đồ dùng một lần', pos: 'Danh từ', exampleKr: '여행지 환경을 위해 일회용품 사용을 줄여요.', exampleVn: 'Giảm dùng đồ một lần vì môi trường điểm du lịch.' },
  { id: 'uv-5-5', unitNumber: 5, kr: '대중교통', phonetic: '[대중교통]', vn: 'Giao thông công cộng', pos: 'Danh từ', exampleKr: '대중교통을 이용함으로써 환경을 보호할 수 있어요.', exampleVn: 'Bằng việc dùng giao thông công cộng ta bảo vệ được môi trường.' },
  { id: 'uv-5-6', unitNumber: 5, kr: '색다르다', phonetic: '[색따르다]', vn: 'Mới lạ, khác biệt thú vị', pos: 'Tính từ', exampleKr: '올레길을 걸어 보니 아주 색다른 경험이었어요.', exampleVn: 'Đi bộ đường Olle là một trải nghiệm vô cùng mới lạ.' },
  { id: 'uv-5-7', unitNumber: 5, kr: '기억에 남다', phonetic: '[기에게 남따]', vn: 'Đọng lại trong ký ức', pos: 'Cụm động từ', exampleKr: '주민들과 나눈 이야기가 가장 기억에 남아요.', exampleVn: 'Câu chuyện trò cùng người dân đọng lại trong ký ức nhất.' },
  { id: 'uv-5-8', unitNumber: 5, kr: '추억', phonetic: '[추억]', vn: 'Kỷ niệm, hồi ức', pos: 'Danh từ', exampleKr: '느린 여행은 깊은 감동과 소중한 추억을 남깁니다.', exampleVn: 'Du lịch chậm để lại cảm xúc sâu sắc và kỷ niệm quý.' },
  { id: 'uv-5-9', unitNumber: 5, kr: '상생하다', phonetic: '[상생하다]', vn: 'Cùng phát triển, cộng sinh đôi bên có lợi', pos: 'Động từ', exampleKr: '관광객과 지역 사회가 함께 상생하는 여행 문화가 필요합니다.', exampleVn: 'Cần văn hóa du lịch nơi du khách và cộng đồng địa phương cùng phát triển.' },
  { id: 'uv-5-10', unitNumber: 5, kr: '명소', phonetic: '[명소]', vn: 'Danh lam thắng cảnh, điểm nổi tiếng', pos: 'Danh từ', exampleKr: '유명 명소만 급히 찍고 지나가기보다 골목길을 천천히 걸어 보세요.', exampleVn: 'Thay vì chỉ chụp vội điểm nổi tiếng hãy chậm rãi dạo qua các con hẻm.' },
  { id: 'uv-5-11', unitNumber: 5, kr: '생태계를 보호하다', phonetic: '[생태계를 보호하다]', vn: 'Bảo vệ hệ sinh thái', pos: 'Cụm động từ', exampleKr: '쓰레기를 되가져오는 작은 실천이 여행지 생태계를 보호합니다.', exampleVn: 'Hành động nhỏ mang rác về giúp bảo vệ hệ sinh thái điểm đến.' },
  { id: 'uv-5-12', unitNumber: 5, kr: '여유를 찾다', phonetic: '[여유를 찯따]', vn: 'Tìm lại sự thư thái', pos: 'Cụm động từ', exampleKr: '복잡한 도심을 벗어나 한적한 시골에서 마음의 여유를 찾았어요.', exampleVn: 'Rời phố thị ồn ào tôi tìm lại sự thư thái tâm hồn nơi làng quê yên tĩnh.' },
  { id: 'uv-5-13', unitNumber: 5, kr: '전통 시장', phonetic: '[전통 시장]', vn: 'Chợ truyền thống', pos: 'Cụm danh từ', exampleKr: '지역 전통 시장에 가면 그 고장만의 특산물을 맛볼 수 있습니다.', exampleVn: 'Đến chợ truyền thống địa phương có thể nếm đặc sản riêng vùng đó.' },
  { id: 'uv-5-14', unitNumber: 5, kr: '특산물', phonetic: '[특싼물]', vn: 'Đặc sản địa phương', pos: 'Danh từ', exampleKr: '제주도의 대표 특산물인 감귤로 만든 차를 선물로 샀어요.', exampleVn: 'Tôi mua trà làm từ quýt đặc sản tiêu biểu của Jeju làm quà.' },
  { id: 'uv-5-15', unitNumber: 5, kr: '일정을 짜다', phonetic: '[일쩡을 짜다]', vn: 'Lên lịch trình', pos: 'Cụm động từ', exampleKr: '무리하지 않고 여유 있게 여행 일정을 짜는 것이 좋습니다.', exampleVn: 'Nên lên lịch trình du lịch thong thả không quá sức.' },
  { id: 'uv-5-16', unitNumber: 5, kr: '재충전하다', phonetic: '[재충전하다]', vn: 'Nạp lại năng lượng', pos: 'Động từ', exampleKr: '짧은 주말여행만으로도 지친 일상을 재충전할 수 있었어요.', exampleVn: 'Chỉ chuyến đi cuối tuần ngắn cũng đủ nạp lại năng lượng cho ngày thường mệt mỏi.' },

  // ===================== 6과: 직장과 협업 (16 words) =====================
  { id: 'uv-6-1', unitNumber: 6, kr: '획일적이다', phonetic: '[회길쩌기다]', vn: 'Đồng loạt, rập khuôn', pos: 'Tính từ', exampleKr: '과거에는 9시 출근이라는 획일적인 근무가 당연했어요.', exampleVn: 'Trước đây chế độ làm việc rập khuôn 9 giờ sáng là hiển nhiên.' },
  { id: 'uv-6-2', unitNumber: 6, kr: '유연근무제', phonetic: '[유연근무제]', vn: 'Chế độ làm việc linh hoạt', pos: 'Danh từ', exampleKr: '유연근무제를 도입해 업무 효율을 높이는 기업이 늘었어요.', exampleVn: 'Ngày càng nhiều công ty áp dụng làm việc linh hoạt để tăng hiệu suất.' },
  { id: 'uv-6-3', unitNumber: 6, kr: '생산성', phonetic: '[생산썽]', vn: 'Năng suất', pos: 'Danh từ', exampleKr: '집중도가 높은 시간에 일하면 생산성이 올라갑니다.', exampleVn: 'Làm việc vào khung giờ tập trung cao giúp tăng năng suất.' },
  { id: 'uv-6-4', unitNumber: 6, kr: '재택근무', phonetic: '[재택끈무]', vn: 'Làm việc từ xa / tại nhà', pos: 'Danh từ', exampleKr: '재택근무가 늘어남에 따라 온라인 협업이 중요해졌어요.', exampleVn: 'Cùng với làm việc tại nhà tăng lên, cộng tác online trở nên quan trọng.' },
  { id: 'uv-6-5', unitNumber: 6, kr: '우려', phonetic: '[우려]', vn: 'Lo ngại, quan ngại', pos: 'Danh từ', exampleKr: '팀원 간 소통이 줄어들 수 있다는 우려도 있습니다.', exampleVn: 'Cũng có lo ngại rằng giao tiếp trong nhóm có thể giảm đi.' },
  { id: 'uv-6-6', unitNumber: 6, kr: '정착시키다', phonetic: '[정착씨키다]', vn: 'Thiết lập ổn định, đưa vào nề nếp', pos: 'Động từ', exampleKr: '유연근무제를 정착시키려면 투명한 소통이 필요합니다.', exampleVn: 'Để ổn định chế độ làm việc linh hoạt cần giao tiếp minh bạch.' },
  { id: 'uv-6-7', unitNumber: 6, kr: '업무 용어', phonetic: '[엄무 용어]', vn: 'Thuật ngữ công việc', pos: 'Cụm danh từ', exampleKr: '인턴 첫 주라 아직 업무 용어가 조금 낯설어요.', exampleVn: 'Tuần đầu thực tập nên thuật ngữ công việc còn hơi lạ.' },
  { id: 'uv-6-8', unitNumber: 6, kr: '진행 상황', phonetic: '[진행 상황]', vn: 'Tình hình tiến độ', pos: 'Cụm danh từ', exampleKr: '중간에 진행 상황을 공유하면 실수를 줄일 수 있어요.', exampleVn: 'Chia sẻ tiến độ giữa chừng giúp giảm sai sót.' },
  { id: 'uv-6-9', unitNumber: 6, kr: '수평적 조직', phonetic: '[수평적 조직]', vn: 'Tổ chức bình đẳng / phẳng', pos: 'Cụm danh từ', exampleKr: '자유롭게 의견을 나누는 수평적 조직 문화가 확산되고 있습니다.', exampleVn: 'Văn hóa tổ chức phẳng nơi mọi người tự do nêu ý kiến đang lan rộng.' },
  { id: 'uv-6-10', unitNumber: 6, kr: '협업 도구', phonetic: '[혀법 도구]', vn: 'Công cụ làm việc nhóm / cộng tác', pos: 'Cụm danh từ', exampleKr: '온라인 협업 도구를 활용하면 원격으로도 빠르게 업무를 처리합니다.', exampleVn: 'Tận dụng công cụ cộng tác online giúp xử lý việc từ xa rất nhanh.' },
  { id: 'uv-6-11', unitNumber: 6, kr: '업무 분담', phonetic: '[엄무 분담]', vn: 'Phân chia công việc', pos: 'Cụm danh từ', exampleKr: '프로젝트 시작 전 명확한 업무 분담이 갈등을 막아 줍니다.', exampleVn: 'Phân công rõ ràng trước khi bắt đầu dự án giúp tránh mâu thuẫn.' },
  { id: 'uv-6-12', unitNumber: 6, kr: '마감 기한', phonetic: '[마감 기한]', vn: 'Hạn chót (deadline)', pos: 'Cụm danh từ', exampleKr: '보고서 마감 기한을 지키기 위해 일정을 꼼꼼히 점검했어요.', exampleVn: 'Tôi rà soát kỹ lịch trình để kịp hạn chót nộp báo cáo.' },
  { id: 'uv-6-13', unitNumber: 6, kr: '피드백', phonetic: '[피드백]', vn: 'Phản hồi, góp ý', pos: 'Danh từ', exampleKr: '선배의 구체적인 피드백 덕분에 기획안 완성도가 높아졌어요.', exampleVn: 'Nhờ góp ý cụ thể của tiền bối mà bản kế hoạch hoàn thiện hơn hẳn.' },
  { id: 'uv-6-14', unitNumber: 6, kr: '워라밸', phonetic: '[워라밸]', vn: 'Cân bằng công việc & cuộc sống (Work-Life Balance)', pos: 'Danh từ', exampleKr: '요즘 구직자들은 연봉만큼이나 워라밸을 중요하게 생각합니다.', exampleVn: 'Người tìm việc ngày nay coi trọng cân bằng sống–làm không kém lương.' },
  { id: 'uv-6-15', unitNumber: 6, kr: '책임 소재', phonetic: '[채김 소재]', vn: 'Phạm vi chịu trách nhiệm', pos: 'Cụm danh từ', exampleKr: '역할이 모호하면 문제가 생겼을 때 책임 소재가 불분명해집니다.', exampleVn: 'Nếu vai trò mơ hồ thì khi có sự cố sẽ không rõ ai chịu trách nhiệm.' },
  { id: 'uv-6-16', unitNumber: 6, kr: '적응하다', phonetic: '[저긍하다]', vn: 'Thích nghi', pos: 'Động từ', exampleKr: '동료들의 따뜻한 도움 덕분에 새 직장에 금방 적응했습니다.', exampleVn: 'Nhờ đồng nghiệp giúp đỡ ấm áp tôi nhanh chóng thích nghi chỗ làm mới.' },

  // ===================== 7과: 가치 소비와 지출 (16 words) =====================
  { id: 'uv-7-1', unitNumber: 7, kr: '가치 소비', phonetic: '[가치 소비]', vn: 'Tiêu dùng giá trị / có ý thức', pos: 'Cụm danh từ', exampleKr: '친환경 제품을 고르는 가치 소비가 확산되고 있어요.', exampleVn: 'Tiêu dùng giá trị chọn sản phẩm thân thiện môi trường đang lan rộng.' },
  { id: 'uv-7-2', unitNumber: 7, kr: '친환경', phonetic: '[치놘경]', vn: 'Thân thiện với môi trường', pos: 'Danh từ', exampleKr: '친환경 포장재를 쓰는 기업의 제품을 선호합니다.', exampleVn: 'Tôi ưu tiên sản phẩm của công ty dùng bao bì thân thiện môi trường.' },
  { id: 'uv-7-3', unitNumber: 7, kr: '윤리적이다', phonetic: '[율리쩌기다]', vn: 'Có đạo đức, chuẩn mực', pos: 'Tính từ', exampleKr: '윤리적 생산 과정을 따지는 소비자가 많아졌어요.', exampleVn: 'Ngày càng nhiều người tiêu dùng quan tâm quy trình sản xuất có đạo đức.' },
  { id: 'uv-7-4', unitNumber: 7, kr: '충동구매', phonetic: '[충동구매]', vn: 'Mua sắm bốc đồng', pos: 'Danh từ', exampleKr: '하루 이상 고민한 뒤 결제하면 충동구매를 막을 수 있어요.', exampleVn: 'Suy nghĩ hơn một ngày trước khi thanh toán giúp tránh mua bốc đồng.' },
  { id: 'uv-7-5', unitNumber: 7, kr: '가계부', phonetic: '[가계부]', vn: 'Sổ ghi chi tiêu', pos: 'Danh từ', exampleKr: '가계부를 꾸준히 쓰면 불필요한 지출이 보입니다.', exampleVn: 'Ghi sổ chi tiêu đều đặn sẽ thấy rõ các khoản chi không cần thiết.' },
  { id: 'uv-7-6', unitNumber: 7, kr: '지출', phonetic: '[지출]', vn: 'Chi tiêu, khoản chi', pos: 'Danh từ', exampleKr: '합리적인 지출 습관을 기르는 것이 중요합니다.', exampleVn: 'Rèn luyện thói quen chi tiêu hợp lý rất quan trọng.' },
  { id: 'uv-7-7', unitNumber: 7, kr: '중고 거래', phonetic: '[중고 거래]', vn: 'Mua bán đồ cũ', pos: 'Cụm danh từ', exampleKr: '학교 중고 거래 앱에서 전공 책을 반값에 샀어요.', exampleVn: 'Tôi mua giáo trình nửa giá trên app đồ cũ của trường.' },
  { id: 'uv-7-8', unitNumber: 7, kr: '일석이조', phonetic: '[일써기조]', vn: 'Một công đôi việc (nhất cử lưỡng tiện)', pos: 'Thành ngữ', exampleKr: '자원도 아끼고 용돈도 절약되니 일석이조예요.', exampleVn: 'Vừa tiết kiệm tài nguyên vừa đỡ tiền tiêu vặt, đúng là một công đôi việc.' },
  { id: 'uv-7-9', unitNumber: 7, kr: '합리적이다', phonetic: '[함니쩌기다]', vn: 'Hợp lý, có cân nhắc', pos: 'Tính từ', exampleKr: '가격과 품질을 꼼꼼히 비교하는 합리적 소비자가 늘고 있습니다.', exampleVn: 'Người tiêu dùng hợp lý biết so kỹ giá và chất lượng đang tăng.' },
  { id: 'uv-7-10', unitNumber: 7, kr: '가성비', phonetic: '[가성비]', vn: 'Tỷ lệ chất lượng trên giá thành (ngon-bổ-rẻ)', pos: 'Danh từ', exampleKr: '대학생들은 가격 대비 성능이 뛰어난 가성비 제품을 즐겨 찾아요.', exampleVn: 'Sinh viên rất chuộng sản phẩm có tỷ lệ giá trên hiệu năng tốt.' },
  { id: 'uv-7-11', unitNumber: 7, kr: '과소비', phonetic: '[과소비]', vn: 'Tiêu xài quá độ, vung tay quá trán', pos: 'Danh từ', exampleKr: '할인 행사에 현혹되어 과소비를 하지 않도록 주의해야 합니다.', exampleVn: 'Cần cẩn thận để không bị chương trình giảm giá dụ dỗ tiêu xài quá đà.' },
  { id: 'uv-7-12', unitNumber: 7, kr: '신념을 드러내다', phonetic: '[신녀믈 드러내다]', vn: 'Thể hiện niềm tin, giá trị sống', pos: 'Cụm động từ', exampleKr: '소비 행위를 통해 자신의 환경 신념을 드러내는 세대입니다.', exampleVn: 'Đây là thế hệ thể hiện niềm tin môi trường thông qua hành vi tiêu dùng.' },
  { id: 'uv-7-13', unitNumber: 7, kr: '불매 운동', phonetic: '[불매 운동]', vn: 'Phong trào tẩy chay', pos: 'Cụm danh từ', exampleKr: '비윤리적인 경영을 한 기업에 대해 소비자들이 불매 운동을 벌였습니다.', exampleVn: 'Người tiêu dùng đã tẩy chay doanh nghiệp kinh doanh phi đạo đức.' },
  { id: 'uv-7-14', unitNumber: 7, kr: '예산을 세우다', phonetic: '[예사늘 세우다]', vn: 'Lập ngân sách', pos: 'Cụm động từ', exampleKr: '매달 초 식비와 교통비 예산을 미리 세워 두면 절약이 쉬워요.', exampleVn: 'Đầu tháng lập sẵn ngân sách ăn uống và đi lại sẽ rất dễ tiết kiệm.' },
  { id: 'uv-7-15', unitNumber: 7, kr: '자원 순환', phonetic: '[자원 수놘]', vn: 'Tuần hoàn tài nguyên', pos: 'Cụm danh từ', exampleKr: '안 쓰는 물건을 나누어 쓰는 중고 거래는 자원 순환에 기여합니다.', exampleVn: 'Mua bán đồ cũ không dùng tới góp phần vào tuần hoàn tài nguyên.' },
  { id: 'uv-7-16', unitNumber: 7, kr: '고정 지출', phonetic: '[고정 지출]', vn: 'Chi tiêu cố định (tiền nhà, điện thoại...)', pos: 'Cụm danh từ', exampleKr: '매달 빠져나가는 구독료 같은 고정 지출을 먼저 점검해 보세요.', exampleVn: 'Hãy rà soát trước các khoản chi cố định như phí gói đăng ký hàng tháng.' },

  // ===================== 8과: 소통과 갈등 해결 (16 words) =====================
  { id: 'uv-8-1', unitNumber: 8, kr: '갈등', phonetic: '[갈뜽]', vn: 'Mâu thuẫn, xung đột', pos: 'Danh từ', exampleKr: '사소한 말 한마디로 큰 갈등이 생길 수 있어요.', exampleVn: 'Chỉ một lời nói nhỏ cũng có thể gây ra mâu thuẫn lớn.' },
  { id: 'uv-8-2', unitNumber: 8, kr: '서운하다', phonetic: '[서운하다]', vn: 'Chạnh lòng, tủi thân', pos: 'Tính từ', exampleKr: '연락이 안 돼서 처음엔 조금 서운했어요.', exampleVn: 'Không liên lạc được nên ban đầu tôi hơi chạnh lòng.' },
  { id: 'uv-8-3', unitNumber: 8, kr: '비난하다', phonetic: '[비난하다]', vn: 'Chỉ trích, đổ lỗi', pos: 'Động từ', exampleKr: '상대를 비난하는 말투는 갈등을 더 키웁니다.', exampleVn: 'Giọng điệu chỉ trích đối phương càng làm mâu thuẫn lớn hơn.' },
  { id: 'uv-8-4', unitNumber: 8, kr: '방어적이다', phonetic: '[방어쩌기다]', vn: 'Phòng thủ, khép kín bảo vệ mình', pos: 'Tính từ', exampleKr: '공격받는 느낌이 들면 사람은 방어적인 태도를 보여요.', exampleVn: 'Khi thấy bị công kích, con người sẽ có thái độ phòng thủ.' },
  { id: 'uv-8-5', unitNumber: 8, kr: '나 전달법', phonetic: '[나 전달뻡]', vn: 'Phương pháp thông điệp Tôi (I-message)', pos: 'Danh từ', exampleKr: '나 전달법으로 자신의 감정을 솔직히 표현해 보세요.', exampleVn: 'Hãy thử diễn đạt thẳng cảm xúc bản thân bằng thông điệp Tôi.' },
  { id: 'uv-8-6', unitNumber: 8, kr: '솔직하다', phonetic: '[솔찌카다]', vn: 'Thẳng thắn, thành thật', pos: 'Tính từ', exampleKr: '솔직하게 마음을 전하면 오해가 빨리 풀려요.', exampleVn: 'Bày tỏ lòng mình thẳng thắn thì hiểu lầm nhanh chóng tan biến.' },
  { id: 'uv-8-7', unitNumber: 8, kr: '당황하다', phonetic: '[당황하다]', vn: 'Bối rối, lúng túng', pos: 'Động từ', exampleKr: '자료가 늦어서 팀원들이 많이 당황했어요.', exampleVn: 'Tài liệu nộp muộn khiến các thành viên nhóm rất bối rối.' },
  { id: 'uv-8-8', unitNumber: 8, kr: '오해를 풀다', phonetic: '[오해를 풀다]', vn: 'Hóa giải hiểu lầm', pos: 'Cụm động từ', exampleKr: '대화를 통해 서로의 오해를 깔끔하게 풀었습니다.', exampleVn: 'Nhờ trò chuyện hai bên đã hóa giải sạch hiểu lầm.' },
  { id: 'uv-8-9', unitNumber: 8, kr: '역지사지', phonetic: '[역찌사지]', vn: 'Đặt mình vào vị trí người khác (dịch địa nhi xử)', pos: 'Thành ngữ Hán-Hàn', exampleKr: '역지사지의 마음으로 상대 입장을 생각해 보면 화가 누그러집니다.', exampleVn: 'Thử đặt mình vào vị trí đối phương thì cơn giận sẽ dịu xuống.' },
  { id: 'uv-8-10', unitNumber: 8, kr: '말투', phonetic: '[말투]', vn: 'Giọng điệu, cách nói chuyện', pos: 'Danh từ', exampleKr: '같은 내용이라도 부드러운 말투로 전하면 기분이 상하지 않아요.', exampleVn: 'Cùng nội dung nhưng nói bằng giọng mềm mại sẽ không làm phật lòng.' },
  { id: 'uv-8-11', unitNumber: 8, kr: '타협점을 찾다', phonetic: '[타협쩌믈 찯따]', vn: 'Tìm điểm thỏa hiệp chung', pos: 'Cụm động từ', exampleKr: '양측이 조금씩 양보해 만족스러운 타협점을 찾았습니다.', exampleVn: 'Hai bên nhượng bộ một chút và tìm được điểm thỏa hiệp hài lòng.' },
  { id: 'uv-8-12', unitNumber: 8, kr: '감정을 억누르다', phonetic: '[감정을 엉누르다]', vn: 'Kìm nén cảm xúc', pos: 'Cụm động từ', exampleKr: '속상한 감정을 무조건 억누르기만 하면 나중에 크게 터집니다.', exampleVn: 'Cứ kìm nén cảm xúc buồn bực mãi sau này sẽ bùng nổ lớn.' },
  { id: 'uv-8-13', unitNumber: 8, kr: '단정 짓다', phonetic: '[단정 짇따]', vn: 'Kết luận vội vàng, quy chụp', pos: 'Cụm động từ', exampleKr: '상대의 사정을 듣기 전에 먼저 단정 짓지 마세요.', exampleVn: 'Đừng vội quy chụp trước khi lắng nghe hoàn cảnh của đối phương.' },
  { id: 'uv-8-14', unitNumber: 8, kr: '경청', phonetic: '[경청]', vn: 'Sự lắng nghe chân thành', pos: 'Danh từ', exampleKr: '갈등 해결의 절반은 상대의 말을 끝까지 듣는 경청에서 시작됩니다.', exampleVn: 'Một nửa việc giải quyết mâu thuẫn bắt đầu từ lắng nghe đến cùng.' },
  { id: 'uv-8-15', unitNumber: 8, kr: '양보하다', phonetic: '[양보하다]', vn: 'Nhượng bộ', pos: 'Động từ', exampleKr: '서로 한 걸음씩 양보하면 불가능해 보이던 합의도 이루어집니다.', exampleVn: 'Mỗi bên nhường một bước thì thỏa thuận tưởng chừng bất khả thi cũng đạt được.' },
  { id: 'uv-8-16', unitNumber: 8, kr: '신뢰를 회복하다', phonetic: '[실뢰를 회보카다]', vn: 'Khôi phục lòng tin', pos: 'Cụm động từ', exampleKr: '진심 어린 사과와 행동 변화로 무너졌던 신뢰를 회복했습니다.', exampleVn: 'Nhờ lời xin lỗi chân thành và thay đổi hành động, lòng tin đã được khôi phục.' },

  // ===================== 9과: 기술과 디지털 디톡스 (16 words) =====================
  { id: 'uv-9-1', unitNumber: 9, kr: '인공지능', phonetic: '[인공지능]', vn: 'Trí tuệ nhân tạo (AI)', pos: 'Danh từ', exampleKr: '인공지능 덕분에 외국어를 즉시 번역할 수 있어요.', exampleVn: 'Nhờ trí tuệ nhân tạo mà ta có thể dịch ngoại ngữ tức thì.' },
  { id: 'uv-9-2', unitNumber: 9, kr: '즉시', phonetic: '[즉씨]', vn: 'Ngay lập tức, tức thì', pos: 'Phó từ', exampleKr: '필요한 정보를 몇 초 만에 즉시 찾을 수 있습니다.', exampleVn: 'Có thể tìm ngay lập tức thông tin cần thiết trong vài giây.' },
  { id: 'uv-9-3', unitNumber: 9, kr: '알림', phonetic: '[알림]', vn: 'Thông báo (notification)', pos: 'Danh từ', exampleKr: '주말 오후에는 휴대폰 알림을 꺼 두는 편이에요.', exampleVn: 'Chiều cuối tuần tôi thường tắt thông báo điện thoại.' },
  { id: 'uv-9-4', unitNumber: 9, kr: '집중력 저하', phonetic: '[집쭝녁 저하]', vn: 'Suy giảm khả năng tập trung', pos: 'Cụm danh từ', exampleKr: '넘쳐나는 정보 속에서 집중력 저하를 겪고 있습니다.', exampleVn: 'Giữa biển thông tin tràn ngập, nhiều người bị giảm tập trung.' },
  { id: 'uv-9-5', unitNumber: 9, kr: '디지털 디톡스', phonetic: '[디지털 디톡쓰]', vn: 'Thanh lọc số (Digital Detox)', pos: 'Danh từ', exampleKr: '전자 기기를 잠시 멀리하는 디지털 디톡스가 인기예요.', exampleVn: 'Digital Detox tạm rời xa thiết bị điện tử đang rất phổ biến.' },
  { id: 'uv-9-6', unitNumber: 9, kr: '균형 잡힌 일상', phonetic: '[균형 자핀 일쌍]', vn: 'Cuộc sống thường ngày cân bằng', pos: 'Cụm danh từ', exampleKr: '기술의 주인이 되어 균형 잡힌 일상을 누립시다.', exampleVn: 'Hãy làm chủ công nghệ để tận hưởng cuộc sống cân bằng.' },
  { id: 'uv-9-7', unitNumber: 9, kr: '습관적으로', phonetic: '[습꽌쩌그로]', vn: 'Theo thói quen, vô thức', pos: 'Phó từ', exampleKr: '처음엔 습관적으로 주머니의 휴대폰을 만졌어요.', exampleVn: 'Lúc đầu tôi cứ theo thói quen sờ điện thoại trong túi.' },
  { id: 'uv-9-8', unitNumber: 9, kr: '어색하다', phonetic: '[어새카다]', vn: 'Gượng gạo, lạ lẫm', pos: 'Tính từ', exampleKr: '스마트폰 없는 첫 두 시간은 조금 어색하더라고요.', exampleVn: 'Hai tiếng đầu không có smartphone thấy hơi lạ lẫm.' },
  { id: 'uv-9-9', unitNumber: 9, kr: '정보 과부하', phonetic: '[정보 과부하]', vn: 'Quá tải thông tin', pos: 'Cụm danh từ', exampleKr: '하루 종일 SNS를 보면 정보 과부하로 머리가 쉽게 피곤해집니다.', exampleVn: 'Lướt mạng xã hội cả ngày dễ khiến đầu óc mệt mỏi vì quá tải thông tin.' },
  { id: 'uv-9-10', unitNumber: 9, kr: '의존도', phonetic: '[의존도]', vn: 'Mức độ phụ thuộc', pos: 'Danh từ', exampleKr: '스마트폰 의존도를 낮추기 위해 잠자기 전 거실에 폰을 둡니다.', exampleVn: 'Để giảm phụ thuộc điện thoại, tôi để máy ngoài phòng khách trước khi ngủ.' },
  { id: 'uv-9-11', unitNumber: 9, kr: '비대면', phonetic: '[비대면]', vn: 'Không tiếp xúc trực tiếp / trực tuyến', pos: 'Danh từ', exampleKr: '비대면 수업과 원격 회의가 일상적인 풍경이 되었습니다.', exampleVn: 'Lớp học trực tuyến và họp từ xa đã trở thành khung cảnh thường nhật.' },
  { id: 'uv-9-12', unitNumber: 9, kr: '개인 정보 보호', phonetic: '[개인 정보 보호]', vn: 'Bảo vệ thông tin cá nhân', pos: 'Cụm danh từ', exampleKr: '디지털 서비스가 편리해질수록 개인 정보 보호가 더 중요해집니다.', exampleVn: 'Dịch vụ số càng tiện lợi thì bảo vệ thông tin cá nhân càng quan trọng.' },
  { id: 'uv-9-13', unitNumber: 9, kr: '양날의 검', phonetic: '[양나릐 검]', vn: 'Con dao hai lưỡi', pos: 'Thành ngữ', exampleKr: '편리함과 중독성을 함께 지닌 스마트폰은 양날의 검과 같습니다.', exampleVn: 'Smartphone mang cả sự tiện lợi lẫn tính gây nghiện như con dao hai lưỡi.' },
  { id: 'uv-9-14', unitNumber: 9, kr: '알고리즘', phonetic: '[알고리즘]', vn: 'Thuật toán gợi ý', pos: 'Danh từ', exampleKr: '추천 알고리즘에 이끌려 몇 시간씩 영상을 보곤 합니다.', exampleVn: 'Tôi hay bị thuật toán đề xuất cuốn đi xem video hàng tiếng đồng hồ.' },
  { id: 'uv-9-15', unitNumber: 9, kr: '단절되다', phonetic: '[단절되다]', vn: 'Bị cắt đứt, tách biệt', pos: 'Động từ', exampleKr: '잠시 온라인과 단절되어 책 읽기에 몰두하니 마음이 차분해졌어요.', exampleVn: 'Tạm ngắt kết nối mạng để đắm chìm đọc sách khiến lòng tôi lắng dịu hẳn.' },
  { id: 'uv-9-16', unitNumber: 9, kr: '주체적으로', phonetic: '[주체쩌그로]', vn: 'Một cách chủ động, làm chủ', pos: 'Phó từ', exampleKr: '기술에 끌려다니지 말고 주체적으로 활용하는 태도가 필요합니다.', exampleVn: 'Cần thái độ làm chủ công nghệ thay vì bị công nghệ dẫn dắt.' },

  // ===================== 10과: 도전과 미래 설계 (16 words) =====================
  { id: 'uv-10-1', unitNumber: 10, kr: '진로', phonetic: '[질로]', vn: 'Định hướng nghề nghiệp / tương lai', pos: 'Danh từ', exampleKr: '졸업 후 진로를 미리 구체적으로 설계하고 있어요.', exampleVn: 'Tôi đang lên kế hoạch cụ thể cho định hướng sau tốt nghiệp.' },
  { id: 'uv-10-2', unitNumber: 10, kr: '경향이 있다', phonetic: '[경향이읻따]', vn: 'Có khuynh hướng, xu hướng', pos: 'Cụm biểu hiện', exampleKr: '실패할까 봐 안전한 길만 고르는 경향이 있습니다.', exampleVn: 'Có xu hướng chỉ chọn đường an toàn vì sợ thất bại.' },
  { id: 'uv-10-3', unitNumber: 10, kr: '직접 부딪히다', phonetic: '[직쩝 부디치다]', vn: 'Trực tiếp va chạm / trải nghiệm', pos: 'Cụm động từ', exampleKr: '작은 프로젝트라도 직접 부딪혀 경험해 보세요.', exampleVn: 'Dù là dự án nhỏ hãy trực tiếp bắt tay trải nghiệm.' },
  { id: 'uv-10-4', unitNumber: 10, kr: '시행착오', phonetic: '[시행착오]', vn: 'Thử và sai (trial and error)', pos: 'Danh từ', exampleKr: '도전 과정의 시행착오는 가장 값진 자산이 됩니다.', exampleVn: 'Những lần thử sai trong quá trình thử thách sẽ thành tài sản quý nhất.' },
  { id: 'uv-10-5', unitNumber: 10, kr: '값진 자산', phonetic: '[갑찐 자산]', vn: 'Tài sản quý giá', pos: 'Cụm danh từ', exampleKr: '실패 경험은 다음 단계를 위한 값진 자산이에요.', exampleVn: 'Kinh nghiệm thất bại là tài sản quý cho bước tiếp theo.' },
  { id: 'uv-10-6', unitNumber: 10, kr: '단기 목표', phonetic: '[단기 목표]', vn: 'Mục tiêu ngắn hạn', pos: 'Cụm danh từ', exampleKr: '장기적인 꿈을 구체적인 단기 목표로 나누어 보세요.', exampleVn: 'Hãy chia ước mơ dài hạn thành các mục tiêu ngắn hạn cụ thể.' },
  { id: 'uv-10-7', unitNumber: 10, kr: '교환학생', phonetic: '[교화낙쌩]', vn: 'Sinh viên trao đổi', pos: 'Danh từ', exampleKr: '다음 학기에 한국 교환학생 프로그램에 지원할 거예요.', exampleVn: 'Kỳ tới tôi sẽ đăng ký chương trình sinh viên trao đổi Hàn Quốc.' },
  { id: 'uv-10-8', unitNumber: 10, kr: '취득하다', phonetic: '[취드카다]', vn: 'Đạt được, lấy được (bằng cấp/chứng chỉ)', pos: 'Động từ', exampleKr: '올해 안에 토픽 5급을 꼭 취득하고 싶습니다.', exampleVn: 'Tôi nhất định muốn lấy bằng TOPIK cấp 5 trong năm nay.' },
  { id: 'uv-10-9', unitNumber: 10, kr: '적성', phonetic: '[적썽]', vn: 'Năng khiếu, sở trường phù hợp', pos: 'Danh từ', exampleKr: '다양한 대외 활동을 통해 자신의 적성에 맞는 분야를 찾았습니다.', exampleVn: 'Nhờ nhiều hoạt động ngoại khóa tôi đã tìm thấy lĩnh vực hợp năng khiếu.' },
  { id: 'uv-10-10', unitNumber: 10, kr: '도전 정신', phonetic: '[도전 정신]', vn: 'Tinh thần dám thử thách', pos: 'Cụm danh từ', exampleKr: '새로운 분야에 망설이지 않고 뛰어드는 도전 정신이 돋보입니다.', exampleVn: 'Tinh thần dám thử thách không ngần ngại bước vào lĩnh vực mới thật nổi bật.' },
  { id: 'uv-10-11', unitNumber: 10, kr: '발판으로 삼다', phonetic: '[발파느로 삼따]', vn: 'Lấy làm bàn đạp', pos: 'Cụm động từ', exampleKr: '어려운 시기를 더 크게 성장하는 발판으로 삼으세요.', exampleVn: 'Hãy lấy giai đoạn khó khăn làm bàn đạp để trưởng thành vượt bậc.' },
  { id: 'uv-10-12', unitNumber: 10, kr: '역량을 키우다', phonetic: '[영냥을 키우다]', vn: 'Nâng cao năng lực chuyên môn', pos: 'Cụm động từ', exampleKr: '인턴십에 참여해 실무 역량을 체계적으로 키우고 싶어요.', exampleVn: 'Tôi muốn tham gia thực tập để rèn luyện bài bản năng lực thực chiến.' },
  { id: 'uv-10-13', unitNumber: 10, kr: '막연하다', phonetic: '[마견하다]', vn: 'Mơ hồ, mông lung', pos: 'Tính từ', exampleKr: '막연한 불안감을 줄이려면 오늘 할 일부터 구체화해야 합니다.', exampleVn: 'Để giảm nỗi lo mơ hồ cần cụ thể hóa từ việc làm hôm nay.' },
  { id: 'uv-10-14', unitNumber: 10, kr: '실현하다', phonetic: '[시련하다]', vn: 'Hiện thực hóa', pos: 'Động từ', exampleKr: '꾸준히 준비한 덕분에 오랫동안 꿈꿔 온 계획을 실현했습니다.', exampleVn: 'Nhờ chuẩn bị bền bỉ tôi đã hiện thực hóa kế hoạch ấp ủ bấy lâu.' },
  { id: 'uv-10-15', unitNumber: 10, kr: '포트폴리오', phonetic: '[포트폴리오]', vn: 'Hồ sơ năng lực (Portfolio)', pos: 'Danh từ', exampleKr: '지원 분야에 맞춰 그동안의 프로젝트를 포트폴리오로 정리했어요.', exampleVn: 'Tôi đã tổng hợp các dự án thành hồ sơ năng lực đúng ngành ứng tuyển.' },
  { id: 'uv-10-16', unitNumber: 10, kr: '전환점', phonetic: '[저놘쩜]', vn: 'Bước ngoặt', pos: 'Danh từ', exampleKr: '한국 유학 경험은 제 인생의 가장 큰 전환점이 되었습니다.', exampleVn: 'Trải nghiệm du học Hàn Quốc đã trở thành bước ngoặt lớn nhất đời tôi.' },
];

/**
 * Topic-matched vocabulary sets (14 words each) for Extra Reading (11–15) & Extra Listening (11–15)
 */
const EXTRA_UNIT_VOCAB_BY_ID: Record<string, UnitVocabItem[]> = {
  'kh3-read-11': [
    { id: 'er11-1', unitNumber: 11, kr: '카공족', phonetic: '[카공족]', vn: 'Nhóm người hay học/làm việc ở quán cà phê', pos: 'Danh từ', exampleKr: '시험 기간이 되면 대학가 카페는 카공족으로 가득 찹니다.', exampleVn: 'Đến mùa thi, quán cà phê khu đại học chật kín người học bài.' },
    { id: 'er11-2', unitNumber: 11, kr: '백색 소음', phonetic: '[백쌕 소음]', vn: 'Tiếng ồn trắng (White Noise)', pos: 'Cụm danh từ', exampleKr: '적당한 백색 소음이 오히려 집중력을 높여 주기도 합니다.', exampleVn: 'Tiếng ồn trắng vừa phải đôi khi lại giúp tăng sự tập trung.' },
    { id: 'er11-3', unitNumber: 11, kr: '회전율', phonetic: '[회전뉼]', vn: 'Tốc độ quay vòng bàn/khách', pos: 'Danh từ', exampleKr: '손님이 오래 머물면 카페의 좌석 회전율이 떨어집니다.', exampleVn: 'Khách ngồi quá lâu khiến tốc độ quay vòng bàn của quán giảm.' },
    { id: 'er11-4', unitNumber: 11, kr: '콘센트', phonetic: '[콘센트]', vn: 'Ổ cắm điện', pos: 'Danh từ', exampleKr: '노트북을 쓰려는 손님들이 콘센트 옆자리를 선호합니다.', exampleVn: 'Khách dùng laptop thường ưu tiên chỗ ngồi cạnh ổ cắm điện.' },
    { id: 'er11-5', unitNumber: 11, kr: '배려 문화', phonetic: '[배려 문화]', vn: 'Văn hóa tôn trọng, nghĩ cho nhau', pos: 'Cụm danh từ', exampleKr: '카페 주인과 손님 모두가 만족하는 배려 문화가 필요합니다.', exampleVn: 'Cần văn hóa tôn trọng lẫn nhau để cả chủ quán và khách đều hài lòng.' },
    { id: 'er11-6', unitNumber: 11, kr: '추가 주문', phonetic: '[추가 주문]', vn: 'Gọi thêm món/nước', pos: 'Cụm danh từ', exampleKr: '세 시간 이상 공부할 때는 음료나 디저트를 추가 주문하는 편이에요.', exampleVn: 'Khi ngồi học trên 3 tiếng tôi thường gọi thêm nước hoặc bánh.' },
    { id: 'er11-7', unitNumber: 11, kr: '스터디 카페', phonetic: '[스터디 카페]', vn: 'Quán cà phê học tập chuyên dụng', pos: 'Danh từ', exampleKr: '눈치 보지 않고 오래 공부하려고 스터디 카페를 이용합니다.', exampleVn: 'Tôi đi study café để ngồi học lâu mà không phải ngại ánh nhìn.' },
    { id: 'er11-8', unitNumber: 11, kr: '몰입하다', phonetic: '[모리파다]', vn: 'Đắm chìm, tập trung cao độ', pos: 'Động từ', exampleKr: '적당한 배경 음악이 흐르면 과제에 더 잘 몰입할 수 있어요.', exampleVn: 'Khi có nhạc nền nhẹ nhàng tôi tập trung làm bài tập tốt hơn.' },
    { id: 'er11-9', unitNumber: 11, kr: '갈등을 빚다', phonetic: '[갈뜽을 빋따]', vn: 'Nảy sinh mâu thuẫn', pos: 'Cụm động từ', exampleKr: '장시간 자리 점유 문제로 업주와 갈등을 빚는 사례도 있습니다.', exampleVn: 'Cũng có trường hợp nảy sinh mâu thuẫn với chủ quán vì chiếm chỗ quá lâu.' },
    { id: 'er11-10', unitNumber: 11, kr: '이용 시간 제한', phonetic: '[이용 시간 제한]', vn: 'Giới hạn thời gian sử dụng', pos: 'Cụm danh từ', exampleKr: '혼잡한 시간대에는 이용 시간 제한 안내문을 붙여 두기도 합니다.', exampleVn: 'Vào giờ cao điểm một số quán dán bảng giới hạn thời gian ngồi.' },
    { id: 'er11-11', unitNumber: 11, kr: '개방감', phonetic: '[개방감]', vn: 'Cảm giác thoáng mở, rộng rãi', pos: 'Danh từ', exampleKr: '독서실보다 탁 트인 카페의 개방감을 좋아하는 학생이 많아요.', exampleVn: 'Nhiều sinh viên thích sự thoáng mở của quán cà phê hơn phòng đọc kín.' },
    { id: 'er11-12', unitNumber: 11, kr: '상호 존중', phonetic: '[상호 존중]', vn: 'Tôn trọng lẫn nhau', pos: 'Cụm danh từ', exampleKr: '공용 공간일수록 상호 존중의 태도가 중요합니다.', exampleVn: 'Càng là không gian chung thì thái độ tôn trọng lẫn nhau càng quan trọng.' },
  ],
  'kh3-read-12': [
    { id: 'er12-1', unitNumber: 12, kr: '1인 가구', phonetic: '[이린 가구]', vn: 'Hộ gia đình 1 người', pos: 'Cụm danh từ', exampleKr: '한국 전체 가구 중 1인 가구가 차지하는 비중이 꾸준히 늘고 있어요.', exampleVn: 'Tỷ trọng hộ 1 người trong tổng số hộ gia đình Hàn Quốc tăng đều.' },
    { id: 'er12-2', unitNumber: 12, kr: '소포장', phonetic: '[소포장]', vn: 'Đóng gói khẩu phần nhỏ', pos: 'Danh từ', exampleKr: '음식물 쓰레기를 줄이려고 소포장 채소를 자주 구입합니다.', exampleVn: 'Tôi hay mua rau đóng gói nhỏ để giảm rác thải thực phẩm.' },
    { id: 'er12-3', unitNumber: 12, kr: '간편식', phonetic: '[간편식]', vn: 'Thực phẩm chế biến sẵn tiện lợi (HMR)', pos: 'Danh từ', exampleKr: '전자레인지로 3분 만에 데워 먹는 간편식 종류가 다양해졌어요.', exampleVn: 'Các loại đồ ăn tiện lợi hâm nóng 3 phút bằng lò vi sóng ngày càng đa dạng.' },
    { id: 'er12-4', unitNumber: 12, kr: '혼밥', phonetic: '[혼빱]', vn: 'Ăn một mình', pos: 'Danh từ', exampleKr: '요즘은 1인용 좌석이 갖춰진 혼밥 전문 식당이 흔합니다.', exampleVn: 'Ngày nay quán ăn chuyên cho khách ăn một mình rất phổ biến.' },
    { id: 'er12-5', unitNumber: 12, kr: '소형 가전', phonetic: '[소형 가전]', vn: 'Đồ gia dụng cỡ nhỏ', pos: 'Cụm danh từ', exampleKr: '원룸 공간에 딱 맞는 미니 세탁기 같은 소형 가전이 인기입니다.', exampleVn: 'Đồ gia dụng mini như máy giặt nhỏ gọn hợp phòng studio rất đắt hàng.' },
    { id: 'er12-6', unitNumber: 12, kr: '소비 트렌드', phonetic: '[소비 트렌드]', vn: 'Xu hướng tiêu dùng', pos: 'Cụm danh từ', exampleKr: '인구 구조 변화에 따라 유통 업계의 소비 트렌드도 바뀝니다.', exampleVn: 'Theo sự thay đổi cơ cấu dân số, xu hướng tiêu dùng ngành bán lẻ cũng đổi theo.' },
    { id: 'er12-7', unitNumber: 12, kr: '맞춤형 서비스', phonetic: '[마춤형 써비쓰]', vn: 'Dịch vụ thiết kế riêng / cá nhân hóa', pos: 'Cụm danh từ', exampleKr: '1인 가구를 겨냥한 맞춤형 구독 서비스가 빠르게 성장하고 있어요.', exampleVn: 'Dịch vụ gói đăng ký cá nhân hóa nhắm vào hộ 1 người đang tăng nhanh.' },
    { id: 'er12-8', unitNumber: 12, kr: '비중이 커지다', phonetic: '[비중이 커지다]', vn: 'Tỷ trọng ngày càng lớn', pos: 'Cụm động từ', exampleKr: '온라인 장보기가 전체 소비에서 차지하는 비중이 커졌습니다.', exampleVn: 'Tỷ trọng đi chợ online trong tổng tiêu dùng ngày càng lớn.' },
    { id: 'er12-9', unitNumber: 12, kr: '실속형', phonetic: '[실쏙켕]', vn: 'Kiểu thực chất, chú trọng hiệu quả sử dụng', pos: 'Danh từ', exampleKr: '불필요한 기능을 뺀 실속형 제품이 젊은 층에게 호응을 얻습니다.', exampleVn: 'Sản phẩm thực chất lược bỏ tính năng thừa được giới trẻ hưởng ứng.' },
    { id: 'er12-10', unitNumber: 12, kr: '주거 형태', phonetic: '[주거 형태]', vn: 'Loại hình nhà ở', pos: 'Cụm danh từ', exampleKr: '오피스텔과 셰어하우스 등 청년층의 주거 형태가 다양해졌습니다.', exampleVn: 'Loại hình nhà ở giới trẻ như officetel và sharehouse ngày càng phong phú.' },
  ],
  'kh3-read-13': [
    { id: 'er13-1', unitNumber: 13, kr: '분리배출', phonetic: '[불리배출]', vn: 'Phân loại rác thải đúng quy định', pos: 'Danh từ', exampleKr: '페트병은 라벨을 떼고 헹군 뒤 투명 페트병함에 분리배출해야 해요.', exampleVn: 'Chai nhựa cần bóc nhãn, tráng sạch rồi phân loại vào thùng nhựa trong.' },
    { id: 'er13-2', unitNumber: 13, kr: '제로 웨이스트', phonetic: '[제로 웨이스트]', vn: 'Lối sống không rác thải (Zero Waste)', pos: 'Danh từ', exampleKr: '일상에서 쓰레기를 최소화하는 제로 웨이스트 운동이 확산 중입니다.', exampleVn: 'Phong trào Zero Waste giảm tối đa rác sinh hoạt đang lan rộng.' },
    { id: 'er13-3', unitNumber: 13, kr: '다회용기', phonetic: '[다회용기]', vn: 'Hộp đựng tái sử dụng nhiều lần', pos: 'Danh từ', exampleKr: '카페에서 텀블러나 다회용기를 쓰면 할인 혜택을 줍니다.', exampleVn: 'Dùng bình cá nhân hay hộp tái sử dụng tại quán được giảm giá.' },
    { id: 'er13-4', unitNumber: 13, kr: '재활용률', phonetic: '[재화룡뉼]', vn: 'Tỷ lệ tái chế', pos: 'Danh từ', exampleKr: '이물질을 깨끗이 비워야 플라스틱 재활용률이 높아집니다.', exampleVn: 'Làm sạch tạp chất mới giúp nâng cao tỷ lệ tái chế nhựa.' },
    { id: 'er13-5', unitNumber: 13, kr: '리필 스테이션', phonetic: '[리필 스테이션]', vn: 'Trạm chiết nạp lại (Refill Station)', pos: 'Danh từ', exampleKr: '빈 용기를 가져가 세제를 필요한 만큼 사는 리필 스테이션이 인기예요.', exampleVn: 'Trạm chiết nạp mang chai rỗng đi mua đúng lượng nước giặt cần dùng rất được chuộng.' },
    { id: 'er13-6', unitNumber: 13, kr: '과대포장', phonetic: '[과대포장]', vn: 'Đóng gói quá mức gây lãng phí', pos: 'Danh từ', exampleKr: '소비자들이 불필요한 과대포장을 줄여 달라고 요구하고 있습니다.', exampleVn: 'Người tiêu dùng đang yêu cầu giảm bớt tình trạng đóng gói quá mức.' },
    { id: 'er13-7', unitNumber: 13, kr: '이물질', phonetic: '[이물찔]', vn: 'Tạp chất, cặn bẩn', pos: 'Danh từ', exampleKr: '이물질이 묻은 용기는 재활용이 어려워 일반 쓰레기로 버립니다.', exampleVn: 'Hộp dính tạp chất khó tái chế nên phải bỏ vào rác thường.' },
    { id: 'er13-8', unitNumber: 13, kr: '지속 가능하다', phonetic: '[지속 까능하다]', vn: 'Bền vững', pos: 'Tính từ', exampleKr: '미래 세대를 위해 지속 가능한 소비 습관을 실천해야 합니다.', exampleVn: 'Vì thế hệ tương lai cần thực hành thói quen tiêu dùng bền vững.' },
    { id: 'er13-9', unitNumber: 13, kr: '탄소 발자국', phonetic: '[탄소 발짜국]', vn: 'Dấu chân carbon', pos: 'Cụm danh từ', exampleKr: '장바구니를 들고 다니면 일상 속 탄소 발자국을 줄일 수 있어요.', exampleVn: 'Mang túi vải đi chợ giúp giảm dấu chân carbon trong đời sống.' },
    { id: 'er13-10', unitNumber: 13, kr: '실천에 옮기다', phonetic: '[실처네 옴기다]', vn: 'Đưa vào hành động thực tế', pos: 'Cụm động từ', exampleKr: '환경 보호는 거창한 구호보다 작은 습관을 실천에 옮기는 것이 중요해요.', exampleVn: 'Bảo vệ môi trường quan trọng là biến thói quen nhỏ thành hành động thực tế.' },
  ],
  'kh3-read-14': [
    { id: 'er14-1', unitNumber: 14, kr: '번역기', phonetic: '[버녁끼]', vn: 'Máy/ứng dụng dịch thuật', pos: 'Danh từ', exampleKr: 'AI 번역기 성능이 좋아져 여행 중 의사소통이 훨씬 편해졌어요.', exampleVn: 'Hiệu năng app dịch AI cải thiện giúp giao tiếp khi du lịch dễ hẳn.' },
    { id: 'er14-2', unitNumber: 14, kr: '문맥', phonetic: '[문맥]', vn: 'Ngữ cảnh, mạch văn', pos: 'Danh từ', exampleKr: '기계 번역은 미묘한 문맥과 농담을 놓치는 경우가 있습니다.', exampleVn: 'Dịch máy đôi khi bỏ sót ngữ cảnh tinh tế và lời nói đùa.' },
    { id: 'er14-3', unitNumber: 14, kr: '뉘앙스', phonetic: '[뉘앙쓰]', vn: 'Sắc thái nghĩa (Nuance)', pos: 'Danh từ', exampleKr: '같은 뜻의 단어도 상황에 따라 전달되는 뉘앙스가 다릅니다.', exampleVn: 'Cùng từ đồng nghĩa nhưng sắc thái truyền đạt khác nhau tùy tình huống.' },
    { id: 'er14-4', unitNumber: 14, kr: '보조 도구', phonetic: '[보조 도구]', vn: 'Công cụ hỗ trợ', pos: 'Cụm danh từ', exampleKr: '번역기를 정답지 대신 학습 보조 도구로 활용하면 실력이 늡니다.', exampleVn: 'Dùng app dịch làm công cụ hỗ trợ học thay vì chép đáp án sẽ lên trình.' },
    { id: 'er14-5', unitNumber: 14, kr: '문화적 배경', phonetic: '[문화적 배경]', vn: 'Bối cảnh văn hóa', pos: 'Cụm danh từ', exampleKr: '언어를 깊이 배우면 그 나라의 문화적 배경까지 이해하게 됩니다.', exampleVn: 'Học sâu một ngôn ngữ sẽ hiểu được cả bối cảnh văn hóa nước đó.' },
    { id: 'er14-6', unitNumber: 14, kr: '의사소통 능력', phonetic: '[의사소통 능력]', vn: 'Năng lực giao tiếp', pos: 'Cụm danh từ', exampleKr: '상대의 감정에 공감하는 진짜 의사소통 능력은 기계가 대체하기 어렵습니다.', exampleVn: 'Năng lực giao tiếp thật biết đồng cảm rất khó để máy móc thay thế.' },
    { id: 'er14-7', unitNumber: 14, kr: '비교 분석하다', phonetic: '[비교 분서카다]', vn: 'So sánh và phân tích', pos: 'Động từ', exampleKr: '자신이 쓴 문장과 AI가 제안한 표현을 비교 분석해 보세요.', exampleVn: 'Hãy so sánh phân tích câu mình viết với cách diễn đạt AI gợi ý.' },
    { id: 'er14-8', unitNumber: 14, kr: '대체하다', phonetic: '[대체하다]', vn: 'Thay thế', pos: 'Động từ', exampleKr: '인공지능이 단순 번역은 돕지만 깊은 인간적 교감을 대체할 수는 없어요.', exampleVn: 'AI hỗ trợ dịch đơn thuần nhưng không thể thay thế sự giao cảm sâu sắc.' },
    { id: 'er14-9', unitNumber: 14, kr: '어휘력', phonetic: '[어휘력]', vn: 'Vốn từ vựng', pos: 'Danh từ', exampleKr: '매일 기사 한 편씩 읽고 모르는 단어를 정리하면 어휘력이 크게 늡니다.', exampleVn: 'Mỗi ngày đọc một bài báo và ghi chú từ mới sẽ tăng mạnh vốn từ.' },
    { id: 'er14-10', unitNumber: 14, kr: '표현의 자연스러움', phonetic: '[표혀늬 자연쓰러움]', vn: 'Độ tự nhiên của cách diễn đạt', pos: 'Cụm danh từ', exampleKr: '원어민 표현을 자주 접해야 말과 글의 자연스러움이 살아납니다.', exampleVn: 'Tiếp xúc thường xuyên với cách nói bản xứ giúp câu chữ tự nhiên hơn.' },
  ],
  'kh3-read-15': [
    { id: 'er15-1', unitNumber: 15, kr: '아르바이트', phonetic: '[아르바이트]', vn: 'Việc làm thêm bán thời gian', pos: 'Danh từ', exampleKr: '방학 동안 카페 아르바이트를 하며 생활비를 직접 벌었어요.', exampleVn: 'Kỳ nghỉ tôi làm thêm ở quán cà phê để tự kiếm tiền sinh hoạt.' },
    { id: 'er15-2', unitNumber: 15, kr: '학업과 병행하다', phonetic: '[하겁꽈 병행하다]', vn: 'Làm song song cùng việc học', pos: 'Cụm động từ', exampleKr: '학업과 아르바이트를 병행하려면 철저한 시간 관리가 필수입니다.', exampleVn: 'Muốn làm thêm song song việc học thì quản lý thời gian chặt chẽ là bắt buộc.' },
    { id: 'er15-3', unitNumber: 15, kr: '시급', phonetic: '[시급]', vn: 'Lương theo giờ', pos: 'Danh từ', exampleKr: '근로계약서를 쓸 때 최저 시급과 근무 시간을 꼭 확인하세요.', exampleVn: 'Khi ký hợp đồng lao động nhớ kiểm tra lương tối thiểu theo giờ và ca làm.' },
    { id: 'er15-4', unitNumber: 15, kr: '사회 경험', phonetic: '[사회 경험]', vn: 'Kinh nghiệm xã hội / thực tế', pos: 'Cụm danh từ', exampleKr: '아르바이트는 용돈을 버는 동시에 값진 사회 경험을 쌓는 기회예요.', exampleVn: 'Làm thêm là cơ hội vừa kiếm thu nhập vừa tích lũy kinh nghiệm xã hội quý.' },
    { id: 'er15-5', unitNumber: 15, kr: '근로계약서', phonetic: '[글로계약써]', vn: 'Hợp đồng lao động', pos: 'Danh từ', exampleKr: '단기 근무라도 시작 전에 반드시 근로계약서를 작성해야 합니다.', exampleVn: 'Dù làm ngắn hạn cũng nhất định phải ký hợp đồng lao động trước khi bắt đầu.' },
    { id: 'er15-6', unitNumber: 15, kr: '체력 분배', phonetic: '[체력 뿐배]', vn: 'Phân bổ thể lực', pos: 'Cụm danh từ', exampleKr: '무리하게 야간 근무를 늘리지 말고 적절히 체력 분배를 하세요.', exampleVn: 'Đừng tăng ca đêm quá sức mà hãy phân bổ thể lực hợp lý.' },
    { id: 'er15-7', unitNumber: 15, kr: '책임감을 기르다', phonetic: '[채김가믈 기르다]', vn: 'Rèn luyện tinh thần trách nhiệm', pos: 'Cụm động từ', exampleKr: '정해진 출근 시간을 지키면서 자연스럽게 책임감을 길렀습니다.', exampleVn: 'Giữ đúng giờ đi làm giúp tôi rèn luyện tinh thần trách nhiệm tự nhiên.' },
    { id: 'er15-8', unitNumber: 15, kr: '경제적 자립', phonetic: '[경제적 자립]', vn: 'Tự lập tài chính', pos: 'Cụm danh từ', exampleKr: '용돈을 스스로 관리하며 경제적 자립의 첫걸음을 떼었습니다.', exampleVn: 'Tự quản lý tiền tiêu vặt giúp tôi bước những bước đầu tự lập tài chính.' },
    { id: 'er15-9', unitNumber: 15, kr: '주휴 수당', phonetic: '[주휴 수당]', vn: 'Phụ cấp ngày nghỉ tuần (khi làm ≥ 15h/tuần)', pos: 'Cụm danh từ', exampleKr: '일주일에 15시간 이상 개근하면 주휴 수당을 받을 수 있습니다.', exampleVn: 'Làm đều từ 15 tiếng/tuần trở lên sẽ được nhận phụ cấp nghỉ tuần.' },
    { id: 'er15-10', unitNumber: 15, kr: '균형을 유지하다', phonetic: '[균형을 유지하다]', vn: 'Duy trì sự cân bằng', pos: 'Cụm động từ', exampleKr: '시험 2주 전에는 근무 시간을 줄여 학업과의 균형을 유지합니다.', exampleVn: 'Trước kỳ thi 2 tuần tôi giảm giờ làm để giữ cân bằng với việc học.' },
  ],
  'kh3-listen-11': [
    { id: 'el11-1', unitNumber: 11, kr: '열람실', phonetic: '[열람실]', vn: 'Phòng đọc sách', pos: 'Danh từ', exampleKr: '2층 정숙 열람실에서는 휴대폰을 무음으로 설정해 주세요.', exampleVn: 'Ở phòng đọc yên tĩnh tầng 2 vui lòng để điện thoại chế độ im lặng.' },
    { id: 'el11-2', unitNumber: 11, kr: '배치도', phonetic: '[배치도]', vn: 'Sơ đồ bố trí mặt bằng', pos: 'Danh từ', exampleKr: '입구 오른쪽 벽면에서 도서관 층별 배치도를 확인할 수 있습니다.', exampleVn: 'Có thể xem sơ đồ bố trí các tầng thư viện ở tường bên phải lối vào.' },
    { id: 'el11-3', unitNumber: 11, kr: '대출·반납', phonetic: '[대출 반납]', vn: 'Mượn và trả sách', pos: 'Danh từ', exampleKr: '학생증을 스캔하면 무인 기기에서 간편하게 도서를 대출·반납할 수 있어요.', exampleVn: 'Quét thẻ sinh viên là có thể mượn và trả sách tiện lợi ở máy tự động.' },
    { id: 'el11-4', unitNumber: 11, kr: '좌석 예약', phonetic: '[좌석 예약]', vn: 'Đặt trước chỗ ngồi', pos: 'Cụm danh từ', exampleKr: '도서관 앱에서 미리 좌석 예약을 해야 열람실에 입장할 수 있습니다.', exampleVn: 'Phải đặt chỗ trước trên ứng dụng thư viện mới vào được phòng đọc.' },
    { id: 'el11-5', unitNumber: 11, kr: '연체료', phonetic: '[연체료]', vn: 'Phí phạt trả sách quá hạn', pos: 'Danh từ', exampleKr: '반납 기한을 넘기면 하루마다 연체료가 부과되니 주의하세요.', exampleVn: 'Chú ý quá hạn trả sách sẽ bị tính phí phạt theo từng ngày.' },
    { id: 'el11-6', unitNumber: 11, kr: '스터디룸', phonetic: '[스터디룸]', vn: 'Phòng thảo luận nhóm', pos: 'Danh từ', exampleKr: '조별 과제 회의를 위해 4인용 스터디룸을 2시간 예약했습니다.', exampleVn: 'Tôi đã đặt phòng thảo luận nhóm 4 người trong 2 tiếng để họp bài tập.' },
    { id: 'el11-7', unitNumber: 11, kr: '휴게 라운지', phonetic: '[휴게 라운지]', vn: 'Khu vực nghỉ ngơi / lounge', pos: 'Cụm danh từ', exampleKr: '간단한 음료나 간식은 휴게 라운지에서만 드실 수 있습니다.', exampleVn: 'Đồ uống hoặc đồ ăn nhẹ chỉ được dùng tại khu nghỉ ngơi.' },
    { id: 'el11-8', unitNumber: 11, kr: '연장 신청', phonetic: '[연장 신청]', vn: 'Đăng ký gia hạn', pos: 'Cụm danh từ', exampleKr: '예약자가 없는 책은 온라인으로 한 번 더 대출 연장 신청이 가능해요.', exampleVn: 'Sách chưa có người đặt trước có thể gia hạn mượn thêm một lần online.' },
    { id: 'el11-9', unitNumber: 11, kr: '정숙', phonetic: '[정숙]', vn: 'Giữ trật tự yên tĩnh tuyệt đối', pos: 'Danh từ', exampleKr: '시험 기간에는 모든 열람실 구역에서 정숙을 유지해 주시기 바랍니다.', exampleVn: 'Mùa thi vui lòng giữ yên tĩnh tuyệt đối ở mọi khu vực phòng đọc.' },
    { id: 'el11-10', unitNumber: 11, kr: '사물함', phonetic: '[사물함]', vn: 'Tủ đồ cá nhân (Locker)', pos: 'Danh từ', exampleKr: '무거운 전공 책은 도서관 복도 사물함에 보관해 두고 다닙니다.', exampleVn: 'Sách chuyên ngành nặng tôi cất trong tủ đồ hành lang thư viện.' },
  ],
  'kh3-listen-12': [
    { id: 'el12-1', unitNumber: 12, kr: '오리엔테이션', phonetic: '[오리엔테이션]', vn: 'Buổi định hướng đầu khóa (Orientation)', pos: 'Danh từ', exampleKr: '신입 교환학생 오리엔테이션은 금요일 오후 2시에 대강당에서 열립니다.', exampleVn: 'Buổi định hướng sinh viên trao đổi mới diễn ra lúc 2 giờ chiều thứ Sáu ở hội trường lớn.' },
    { id: 'el12-2', unitNumber: 12, kr: '기숙사 입사', phonetic: '[기숙싸 입싸]', vn: 'Nhập phòng ký túc xá', pos: 'Cụm danh từ', exampleKr: '기숙사 입사 당일에는 여권과 건강진단서를 반드시 지참해야 해요.', exampleVn: 'Ngày nhận phòng ký túc xá nhất định phải mang hộ chiếu và giấy khám sức khỏe.' },
    { id: 'el12-3', unitNumber: 12, kr: '수강 신청', phonetic: '[수강 신청]', vn: 'Đăng ký môn học / tín chỉ', pos: 'Cụm danh từ', exampleKr: '인기 교양 과목은 수강 신청 시작 1분 만에 마감되기도 합니다.', exampleVn: 'Môn đại cương hot đôi khi kín chỗ chỉ sau 1 phút mở đăng ký tín chỉ.' },
    { id: 'el12-4', unitNumber: 12, kr: '외국인 등록증', phonetic: '[외구긴 등녹쯩]', vn: 'Thẻ cư trú người nước ngoài (ARC)', pos: 'Cụm danh từ', exampleKr: '입국 후 90일 이내에 출입국사무소에서 외국인 등록증을 발급받아야 합니다.', exampleVn: 'Trong 90 ngày sau nhập cảnh phải làm thẻ người nước ngoài tại cục xuất nhập cảnh.' },
    { id: 'el12-5', unitNumber: 12, kr: '버디 프로그램', phonetic: '[버디 프로그램]', vn: 'Chương trình bạn đồng hành (Buddy)', pos: 'Cụm danh từ', exampleKr: '한국인 학생과 짝을 이루는 버디 프로그램 덕분에 적응이 쉬웠어요.', exampleVn: 'Nhờ chương trình Buddy ghép cặp với sinh viên Hàn tôi thích nghi rất dễ.' },
    { id: 'el12-6', unitNumber: 12, kr: '통금 시간', phonetic: '[통금 시간]', vn: 'Giờ giới nghiêm ký túc xá', pos: 'Cụm danh từ', exampleKr: '기숙사 출입 카드와 야간 통금 시간 규정을 미리 숙지하세요.', exampleVn: 'Hãy nắm trước quy định thẻ ra vào và giờ giới nghiêm ban đêm của ký túc xá.' },
    { id: 'el12-7', unitNumber: 12, kr: '구비 서류', phonetic: '[구비 서류]', vn: 'Hồ sơ giấy tờ cần chuẩn bị', pos: 'Cụm danh từ', exampleKr: '신청 마감일 전까지 모든 구비 서류를 국제교류처에 제출해 주세요.', exampleVn: 'Vui lòng nộp đủ giấy tờ cần thiết cho phòng hợp tác quốc tế trước hạn chót.' },
    { id: 'el12-8', unitNumber: 12, kr: '학사 일정', phonetic: '[학싸 일쩡]', vn: 'Lịch năm học / lịch học vụ', pos: 'Cụm danh từ', exampleKr: '중간고사 기간과 공휴일은 학교 홈페이지 학사 일정에서 확인하세요.', exampleVn: 'Kiểm tra kỳ thi giữa kỳ và ngày nghỉ lễ trên lịch học vụ website trường.' },
    { id: 'el12-9', unitNumber: 12, kr: '보증금', phonetic: '[보증금]', vn: 'Tiền đặt cọc', pos: 'Danh từ', exampleKr: '퇴사 시 시설에 이상이 없으면 기숙사 보증금은 전액 환불됩니다.', exampleVn: 'Khi trả phòng nếu cơ sở vật chất nguyên vẹn, tiền cọc ký túc xá được hoàn 100%.' },
    { id: 'el12-10', unitNumber: 12, kr: '국제교류처', phonetic: '[국쩨교류처]', vn: 'Phòng Hợp tác / Giao lưu Quốc tế', pos: 'Danh từ', exampleKr: '비자 연장 관련 문의는 국제교류처 상담 창구를 이용해 주세요.', exampleVn: 'Thắc mắc về gia hạn visa vui lòng liên hệ quầy tư vấn Phòng Giao lưu Quốc tế.' },
  ],
  'kh3-listen-13': [
    { id: 'el13-1', unitNumber: 13, kr: '예약 변경', phonetic: '[예약 뼌경]', vn: 'Thay đổi lịch hẹn', pos: 'Cụm danh từ', exampleKr: '갑작스러운 출장이 생겨 건강검진 예약 변경을 요청했습니다.', exampleVn: 'Vì có chuyến công tác đột xuất nên tôi xin đổi lịch hẹn khám sức khỏe.' },
    { id: 'el13-2', unitNumber: 13, kr: '금식하다', phonetic: '[금시카다]', vn: 'Nhịn ăn (trước khi xét nghiệm)', pos: 'Động từ', exampleKr: '정확한 혈액 검사를 위해 전날 밤 9시부터 금식하셔야 합니다.', exampleVn: 'Để xét nghiệm máu chính xác cần nhịn ăn từ 9 giờ tối hôm trước.' },
    { id: 'el13-3', unitNumber: 13, kr: '문진표', phonetic: '[문진표]', vn: 'Phiếu khai báo tiền sử sức khỏe', pos: 'Danh từ', exampleKr: '모바일로 미리 문진표를 작성해 오시면 대기 시간이 줄어듭니다.', exampleVn: 'Điền sẵn phiếu khai báo sức khỏe trên điện thoại sẽ giảm thời gian chờ.' },
    { id: 'el13-4', unitNumber: 13, kr: '신분증 지참', phonetic: '[신분쯩 지참]', vn: 'Mang theo giấy tờ tùy thân', pos: 'Cụm danh từ', exampleKr: '병원 접수 시 본인 확인을 위해 신분증 지참이 필수입니다.', exampleVn: 'Khi làm thủ tục bệnh viện bắt buộc mang giấy tờ tùy thân để xác minh.' },
    { id: 'el13-5', unitNumber: 13, kr: '위내시경', phonetic: '[위내시경]', vn: 'Nội soi dạ dày', pos: 'Danh từ', exampleKr: '수면 위내시경 후에는 당일 직접 운전하시면 안 됩니다.', exampleVn: 'Sau nội soi dạ dày gây mê tuyệt đối không tự lái xe trong ngày.' },
    { id: 'el13-6', unitNumber: 13, kr: '결과 통보서', phonetic: '[결과 통보서]', vn: 'Phiếu thông báo kết quả khám', pos: 'Cụm danh từ', exampleKr: '검진 결과 통보서는 약 2주 뒤에 우편이나 이메일로 발송됩니다.', exampleVn: 'Kết quả khám sẽ gửi qua bưu điện hoặc email sau khoảng 2 tuần.' },
    { id: 'el13-7', unitNumber: 13, kr: '공복 상태', phonetic: '[공복 쌍태]', vn: 'Trạng thái bụng rỗng / đói', pos: 'Cụm danh từ', exampleKr: '검진 당일 아침에는 물과 껌도 피하고 공복 상태를 유지하세요.', exampleVn: 'Sáng ngày khám tránh cả nước và kẹo cao su để giữ bụng rỗng.' },
    { id: 'el13-8', unitNumber: 13, kr: '복용 중인 약', phonetic: '[보굥 중인 약]', vn: 'Thuốc đang uống điều trị', pos: 'Cụm danh từ', exampleKr: '평소 복용 중인 약이 있다면 예약할 때 반드시 알려 주셔야 합니다.', exampleVn: 'Nếu đang uống thuốc thường xuyên nhất định phải báo khi đặt lịch.' },
    { id: 'el13-9', unitNumber: 13, kr: '추가 검진', phonetic: '[추가 검진]', vn: 'Khám bổ sung chuyên sâu', pos: 'Cụm danh từ', exampleKr: '기본 항목 외에 초음파 추가 검진을 선택할 수도 있습니다.', exampleVn: 'Ngoài hạng mục cơ bản có thể chọn khám bổ sung siêu âm.' },
    { id: 'el13-10', unitNumber: 13, kr: '접수 창구', phonetic: '[접쑤 창구]', vn: 'Quầy tiếp nhận hồ sơ', pos: 'Cụm danh từ', exampleKr: '예약 시간 15분 전까지 3층 검진센터 접수 창구로 오세요.', exampleVn: 'Vui lòng đến quầy tiếp nhận tầng 3 trước giờ hẹn 15 phút.' },
  ],
  'kh3-listen-14': [
    { id: 'el14-1', unitNumber: 14, kr: '자원봉사자', phonetic: '[자원봉사자]', vn: 'Tình nguyện viên', pos: 'Danh từ', exampleKr: '가을 지역 문화 축제를 함께 이끌어 갈 자원봉사자를 모집합니다.', exampleVn: 'Tuyển tình nguyện viên đồng hành tổ chức lễ hội văn hóa mùa thu.' },
    { id: 'el14-2', unitNumber: 14, kr: '모집 분야', phonetic: '[모집 뿌냐]', vn: 'Lĩnh vực / ban tuyển dụng', pos: 'Cụm danh từ', exampleKr: '모집 분야는 행사장 안내, 외국어 통역, 환경 정화 세 가지입니다.', exampleVn: 'Có 3 ban tuyển: hướng dẫn sự kiện, phiên dịch ngoại ngữ và bảo vệ môi trường.' },
    { id: 'el14-3', unitNumber: 14, kr: '통역 지원', phonetic: '[통역 찌원]', vn: 'Hỗ trợ phiên dịch', pos: 'Cụm danh từ', exampleKr: '외국인 관광객을 위한 영어·베트남어 통역 지원 봉사자를 우대합니다.', exampleVn: 'Ưu tiên tình nguyện viên hỗ trợ phiên dịch tiếng Anh/Việt cho du khách.' },
    { id: 'el14-4', unitNumber: 14, kr: '활동 인증서', phonetic: '[활똥 인증서]', vn: 'Giấy chứng nhận tham gia hoạt động', pos: 'Cụm danh từ', exampleKr: '축제가 끝나면 봉사 시간 인정과 함께 공식 활동 인증서를 발급합니다.', exampleVn: 'Sau lễ hội sẽ cấp giấy chứng nhận chính thức và cộng giờ tình nguyện.' },
    { id: 'el14-5', unitNumber: 14, kr: '사전 교육', phonetic: '[사전 교육]', vn: 'Tập huấn trước sự kiện', pos: 'Cụm danh từ', exampleKr: '최종 선발된 봉사자는 행사 일주일 전 사전 교육에 참석해야 해요.', exampleVn: 'Tình nguyện viên trúng tuyển cần dự tập huấn trước sự kiện 1 tuần.' },
    { id: 'el14-6', unitNumber: 14, kr: '지원 자격', phonetic: '[지원 자격]', vn: 'Điều kiện đăng ký', pos: 'Cụm danh từ', exampleKr: '만 18세 이상이라면 국적과 상관없이 누구나 지원 자격이 있습니다.', exampleVn: 'Từ đủ 18 tuổi trở lên không phân biệt quốc tịch đều đủ điều kiện đăng ký.' },
    { id: 'el14-7', unitNumber: 14, kr: '식비 및 교통비', phonetic: '[식삐 및 교통비]', vn: 'Hỗ trợ tiền ăn và đi lại', pos: 'Cụm danh từ', exampleKr: '활동 당일에는 단체 티셔츠와 소정의 식비 및 교통비를 지원합니다.', exampleVn: 'Ngày sự kiện được phát áo đồng phục và hỗ trợ tiền ăn, đi lại.' },
    { id: 'el14-8', unitNumber: 14, kr: '우대 사항', phonetic: '[우대 사항]', vn: 'Điểm cộng ưu tiên', pos: 'Cụm danh từ', exampleKr: '관련 행사 경험이 있거나 외국어 가능자는 우대 사항에 해당합니다.', exampleVn: 'Người có kinh nghiệm sự kiện hoặc biết ngoại ngữ thuộc diện ưu tiên.' },
    { id: 'el14-9', unitNumber: 14, kr: '안전 수칙', phonetic: '[안전 수칙]', vn: 'Quy tắc an toàn', pos: 'Cụm danh từ', exampleKr: '관람객이 많이 몰릴 때를 대비해 비상 안전 수칙을 숙지해야 합니다.', exampleVn: 'Cần nắm rõ quy tắc an toàn khẩn cấp khi khách tham quan đông đúc.' },
    { id: 'el14-10', unitNumber: 14, kr: '보람을 느끼다', phonetic: '[보라믈 느끼다]', vn: 'Cảm thấy ý nghĩa, tự hào', pos: 'Cụm động từ', exampleKr: '방문객들이 환하게 웃는 모습을 보며 큰 보람을 느꼈습니다.', exampleVn: 'Thấy du khách cười rạng rỡ tôi cảm thấy công việc thật ý nghĩa.' },
  ],
  'kh3-listen-15': [
    { id: 'el15-1', unitNumber: 15, kr: '직거래', phonetic: '[직꺼래]', vn: 'Giao dịch trực tiếp mặt đối mặt', pos: 'Danh từ', exampleKr: '전자 기기는 물건 상태를 직접 확인하는 직거래가 훨씬 안전합니다.', exampleVn: 'Thiết bị điện tử giao dịch trực tiếp kiểm tra tình trạng máy sẽ an toàn hơn.' },
    { id: 'el15-2', unitNumber: 15, kr: '택배 거래', phonetic: '[택빼 거래]', vn: 'Giao dịch gửi chuyển phát nhanh', pos: 'Cụm danh từ', exampleKr: '멀리 사는 판매자와 택배 거래를 할 때는 안전 결제를 이용하세요.', exampleVn: 'Khi giao dịch chuyển phát với người bán ở xa hãy dùng thanh toán an toàn.' },
    { id: 'el15-3', unitNumber: 15, kr: '안전 결제', phonetic: '[안전 결쩨]', vn: 'Thanh toán bảo đảm trung gian (Escrow)', pos: 'Cụm danh từ', exampleKr: '물건을 정상적으로 받은 뒤 입금되는 안전 결제 기능이 편리합니다.', exampleVn: 'Tính năng thanh toán an toàn chỉ giải ngân sau khi nhận đúng hàng rất tiện.' },
    { id: 'el15-4', unitNumber: 15, kr: '사기 피해', phonetic: '[사기 피해]', vn: 'Thiệt hại do lừa đảo', pos: 'Cụm danh từ', exampleKr: '시세보다 지나치게 싼 매물은 사기 피해 위험이 크니 조심하세요.', exampleVn: 'Món hàng rẻ bất thường so với giá thị trường dễ có nguy cơ lừa đảo.' },
    { id: 'el15-5', unitNumber: 15, kr: '매너 온도', phonetic: '[매너 온도]', vn: 'Điểm uy tín người dùng (nhiệt độ lịch sự)', pos: 'Cụm danh từ', exampleKr: '거래 전에 상대방의 후기와 매너 온도를 꼼꼼히 확인하는 편이에요.', exampleVn: 'Trước khi giao dịch tôi thường xem kỹ đánh giá và điểm uy tín đối phương.' },
    { id: 'el15-6', unitNumber: 15, kr: '하자 여부', phonetic: '[하자 여부]', vn: 'Tình trạng lỗi / trầy xước hay không', pos: 'Cụm danh từ', exampleKr: '만나서 전원 작동과 외관 하자 여부를 먼저 점검했습니다.', exampleVn: 'Khi gặp mặt tôi kiểm tra trước nguồn máy và xem có vết trầy lỗi nào không.' },
    { id: 'el15-7', unitNumber: 15, kr: '가격 흥정', phonetic: '[가격 흥정]', vn: 'Mặc cả, thương lượng giá', pos: 'Cụm danh từ', exampleKr: '예의 있게 가격 흥정을 제안하면 기분 좋게 거래할 수 있어요.', exampleVn: 'Thương lượng giá lịch sự giúp hai bên giao dịch vui vẻ.' },
    { id: 'el15-8', unitNumber: 15, kr: '거래 내역', phonetic: '[거래 내역]', vn: 'Lịch sử giao dịch', pos: 'Cụm danh từ', exampleKr: '입금 증빙과 대화 내용을 포함한 거래 내역을 캡처해 두세요.', exampleVn: 'Hãy chụp lưu lại lịch sử giao dịch gồm biên lai chuyển khoản và tin nhắn.' },
    { id: 'el15-9', unitNumber: 15, kr: '유동 인구가 많은 곳', phonetic: '[유동 인구가 마는 곧]', vn: 'Nơi đông người qua lại', pos: 'Cụm danh từ', exampleKr: '직거래 약속은 지하철역 출구처럼 유동 인구가 많은 곳이 안전합니다.', exampleVn: 'Hẹn giao dịch trực tiếp ở nơi đông người như cửa ga tàu điện sẽ an toàn.' },
    { id: 'el15-10', unitNumber: 15, kr: '알뜰 소비', phonetic: '[알뜰 소비]', vn: 'Tiêu dùng tiết kiệm, khôn ngoan', pos: 'Cụm danh từ', exampleKr: '상태 좋은 중고 가구를 구해 알뜰 소비를 실천했습니다.', exampleVn: 'Mua được nội thất cũ còn mới đẹp là cách tiêu dùng tiết kiệm khôn ngoan.' },
  ],
};

export function getVocabForUnit(unitNumber: number, unitId?: string): UnitVocabItem[] {
  if (unitId && EXTRA_UNIT_VOCAB_BY_ID[unitId]) {
    // Pair the 10-12 extra topic words with 4 complementary core Kyunghee 3 words => 14-16 words
    const topicWords = EXTRA_UNIT_VOCAB_BY_ID[unitId];
    const mappedCoreUnit = ((unitNumber - 1) % 10) + 1;
    const coreSupplement = UNIT_VOCAB_BANK.filter(
      (v) => v.unitNumber === mappedCoreUnit,
    ).slice(0, Math.max(0, 15 - topicWords.length));
    return deduplicateVocab([...topicWords, ...coreSupplement]);
  }

  if (unitNumber >= 1 && unitNumber <= 10) {
    return UNIT_VOCAB_BANK.filter((v) => v.unitNumber === unitNumber);
  }

  // For Mock Exams (unitNumber === 0) or custom units: 20 high-frequency cross-unit words (2 per unit)
  return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].flatMap((u) =>
    UNIT_VOCAB_BANK.filter((v) => v.unitNumber === u).slice(0, 2),
  );
}

function deduplicateVocab(items: UnitVocabItem[]): UnitVocabItem[] {
  const seen = new Set<string>();
  const result: UnitVocabItem[] = [];
  for (const item of items) {
    const key = item.kr.trim();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(item);
    }
  }
  return result;
}

/**
 * Guarantees every Reading & Listening unit presents a rich 15–20 item exam vocabulary list
 * after submission by combining any unit-specific `vocabList` with deduplicated unit/topic bank entries.
 */
export function getExpandedVocabForUnit(
  unitNumber: number,
  unitId?: string,
  customVocabList?: UnitVocabItem[],
): UnitVocabItem[] {
  const custom = Array.isArray(customVocabList) ? customVocabList : [];
  if (custom.length >= 14) {
    return deduplicateVocab(custom);
  }
  const supplement = getVocabForUnit(unitNumber, unitId);
  return deduplicateVocab([...custom, ...supplement]).slice(0, 18);
}
