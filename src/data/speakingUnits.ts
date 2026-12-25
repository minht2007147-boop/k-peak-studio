import type { SpeakingUnitPack } from '../types';

export const SPEAKING_UNIT_PACKS: SpeakingUnitPack[] = [
  {
    id: 'kh3-speak-01',
    code: 'KH3-S01',
    unitNumber: 1,
    titleKr: '첫인상과 지인 소개하기',
    titleVn: 'Ấn tượng đầu tiên & Giới thiệu người quen',
    topicTag: '1과 · 말하기 3',
    estimatedMinutes: 15,
    isFree: true,
    part1: [
      {
        id: 's01-p1-q1',
        number: 1,
        questionKr: '처음 사람을 만났을 때 주로 무엇을 가장 먼저 보나요?',
        questionVn: 'Khi mới gặp một người lần đầu, bạn thường chú ý điều gì đầu tiên?',
        sampleOutlineVn: [
          'Nêu yếu tố gây ấn tượng đầu tiên (nụ cười, ánh mắt, cách nói chuyện)',
          'Giải thích ngắn gọn lý do dùng -(으)ㄴ/는 편이다 hoặc -아/어 보이다',
          'Đưa 1 ví dụ nhanh trong đời sống sinh viên',
        ],
        sampleAnswerKr:
          '저는 처음 사람을 만났을 때 표정과 말투를 가장 먼저 보는 편이에요. 밝게 웃으면서 따뜻하게 인사하는 사람은 친절해 보이고 금방 친해질 수 있을 것 같거든요.',
        vocabChips: [
          { kr: '첫인상', vn: 'ấn tượng đầu tiên' },
          { kr: '표정과 말투', vn: 'nét mặt và cách nói chuyện' },
          { kr: '친절해 보이다', vn: 'trông có vẻ thân thiện' },
          { kr: '금방 친해지다', vn: 'nhanh chóng trở nên thân thiết' },
        ],
      },
      {
        id: 's01-p1-q2',
        number: 2,
        questionKr: '주변 사람들은 여러분의 첫인상이 어떻다고 말하나요?',
        questionVn: 'Những người xung quanh thường nhận xét ấn tượng đầu tiên của bạn thế nào?',
        sampleOutlineVn: [
          'Dẫn lời nhận xét bằng -다고 하다 (ban đầu trông hơi trầm/ngại)',
          'Đối lập bằng -지만 / -(으)ㄴ/는데 (nhưng khi thân rồi lại rất vui vẻ)',
        ],
        sampleAnswerKr:
          '주변 친구들이 처음에는 제가 좀 조용하고 낯을 가리는 편이라고 해요. 그런데 친해지고 나면 이야기도 많이 하고 유머 감각이 있다고 말해요.',
        vocabChips: [
          { kr: '낯을 가리다', vn: 'ngại người lạ' },
          { kr: '조용한 편이다', vn: 'thuộc tuýp trầm tính' },
          { kr: '유머 감각이 있다', vn: 'có khiếu hài hước' },
        ],
      },
      {
        id: 's01-p1-q3',
        number: 3,
        questionKr: '좋은 첫인상을 남기기 위해 어떤 노력을 하면 좋을까요?',
        questionVn: 'Để để lại ấn tượng đầu tiên tốt đẹp, nên nỗ lực làm những gì?',
        sampleOutlineVn: [
          'Đưa 2 hành động cụ thể: đúng giờ (약속 시간을 지키다) và ăn mặc gọn gàng (단정하게 입다)',
          'Kết lại bằng -(으)면 좋다',
        ],
        sampleAnswerKr:
          '무엇보다 약속 시간을 잘 지키고 단정한 옷차림으로 가는 것이 중요해요. 그리고 상대방의 이야기를 경청하면서 눈을 맞추고 웃으면 좋은 첫인상을 줄 수 있어요.',
        vocabChips: [
          { kr: '단정한 옷차림', vn: 'trang phục gọn gàng' },
          { kr: '경청하다', vn: 'lắng nghe chăm chú' },
          { kr: '눈을 맞추다', vn: 'giao tiếp bằng ánh mắt' },
        ],
      },
    ],
    part2: {
      topicKr: '가장 친한 친구나 존경하는 선배 소개하기',
      topicVn: 'Giới thiệu người bạn thân nhất hoặc tiền bối bạn kính trọng',
      situationVn:
        'Hãy trình bày trong 2 phút để giới thiệu về một người quen thân thiết, nêu rõ ấn tượng lần đầu gặp gỡ, sự thay đổi sau khi quen biết và lý do bạn quý mến người đó.',
      bulletsKr: [
        '그 사람은 누구이고 언제, 어디서 처음 만났나요?',
        '처음 만났을 때의 첫인상은 어땠나요?',
        '친해진 후에 알게 된 진짜 성격과 장점은 무엇인가요?',
        '함께 겪었던 기억에 남는 에피소드가 있나요?',
      ],
      bulletsVn: [
        'Người đó là ai và hai bạn gặp nhau lần đầu khi nào, ở đâu?',
        'Ấn tượng đầu tiên khi mới gặp như thế nào?',
        'Tính cách thật sự và điểm mạnh bạn phát hiện sau khi thân thiết?',
        'Có kỷ niệm đáng nhớ nào hai người từng trải qua cùng nhau không?',
      ],
      prepSeconds: 60,
      speakSeconds: 120,
      modelAnswerKr:
        '오늘 제가 소개하고 싶은 사람은 대학교 1학년 때 한국어 동아리에서 처음 만난 지수 언니입니다. 처음 봤을 때는 키도 크고 말수가 적어서 조금 차가워 보였습니다. 그래서 솔직히 처음에는 먼저 말을 걸기가 조금 어려웠습니다. 하지만 조별 과제를 함께 하면서 언니의 진짜 성격을 알게 되었습니다. 언니는 겉으로 보기와 달리 굉장히 세심하고 책임감이 강한 편이었습니다. 제가 발표 준비 때문에 밤늦게까지 고민하고 있을 때, 언니가 직접 자료를 정리해 주고 따뜻한 커피까지 사다 주었습니다. 그 일을 계기로 저희는 정말 친해졌고, 지금도 고민이 생길 때마다 가장 먼저 연락하는 사이가 되었습니다. 언니를 통해 사람의 겉모습만 보고 판단하면 안 된다는 것을 배웠습니다.',
      modelAnswerVn:
        'Người tôi muốn giới thiệu hôm nay là chị Jisoo, người tôi gặp lần đầu ở câu lạc bộ tiếng Hàn năm nhất đại học. Lúc mới gặp, chị ấy cao và ít nói nên trông hơi lạnh lùng, thành thật mà nói ban đầu tôi hơi ngại bắt chuyện trước. Thế nhưng khi làm bài tập nhóm chung, tôi đã hiểu tính cách thật của chị. Khác với vẻ bề ngoài, chị ấy cực kỳ tinh tế và có tinh thần trách nhiệm cao. Khi tôi trăn trở đến khuya để chuẩn bị thuyết trình, chị đã tự tay sắp xếp tài liệu và mua cà phê nóng mang tới cho tôi. Nhờ dịp đó chúng tôi trở nên rất thân và đến giờ mỗi khi có chuyện buồn tôi đều liên lạc với chị đầu tiên. Qua chị, tôi học được rằng không nên đánh giá con người chỉ qua vẻ bề ngoài.',
      keyExpressions: [
        { kr: '겉으로 보기와 달리', vn: 'khác với vẻ bề ngoài' },
        { kr: '책임감이 강하다', vn: 'tinh thần trách nhiệm cao' },
        { kr: '그 일을 계기로', vn: 'lấy sự việc đó làm bước ngoặt' },
        { kr: '겉모습만 보고 판단하다', vn: 'đánh giá chỉ qua vẻ ngoài' },
      ],
    },
    part3: [
      {
        id: 's01-p3-q1',
        number: 1,
        questionKr: '첫인상은 나중에 쉽게 바뀔 수 있다고 생각하나요?',
        questionVn: 'Bạn có nghĩ ấn tượng đầu tiên có thể dễ dàng thay đổi về sau không?',
        structureHint: {
          reason1: 'Nêu quan điểm: Không dễ thay đổi ngay lập tức vì hiệu ứng tâm lý ban đầu (초두 효과).',
          example: 'Tuy nhiên nếu tiếp xúc lâu dài trong công việc/học tập, hành động chân thành sẽ dần thay đổi cách nhìn.',
          conclusion: 'Vì vậy cần coi trọng cả ấn tượng đầu lẫn sự chân thành lâu dài.',
        },
        modelAnswerKr:
          '저는 첫인상이 단기간에 쉽게 바뀌기는 어렵다고 생각합니다. 왜냐하면 사람들은 처음에 느낀 이미지를 오랫동안 기억하는 경향이 있기 때문입니다. 예를 들어 면접이나 첫 만남에서 지각을 하면, 나중에 성실하게 행동해도 처음의 부정적인 인상이 남을 수 있습니다. 물론 시간이 지나면서 진심 어린 태도를 보여 주면 바뀔 수도 있지만, 처음부터 좋은 인상을 주는 것이 훨씬 유리하다고 봅니다.',
        modelAnswerVn:
          'Tôi nghĩ ấn tượng đầu tiên khó có thể thay đổi dễ dàng trong thời gian ngắn. Bởi vì con người có xu hướng ghi nhớ hình ảnh cảm nhận ban đầu rất lâu. Ví dụ nếu đi muộn trong buổi phỏng vấn hay lần gặp đầu, dù sau này có hành xử chăm chỉ thì ấn tượng tiêu cực ban đầu vẫn có thể đọng lại. Tất nhiên theo thời gian nếu thể hiện thái độ chân thành thì vẫn thay đổi được, nhưng tạo ấn tượng tốt ngay từ đầu vẫn có lợi hơn nhiều.',
      },
      {
        id: 's01-p3-q2',
        number: 2,
        questionKr: 'SNS 프로필 사진이 그 사람의 인상에 큰 영향을 미친다고 보나요?',
        questionVn: 'Bạn có cho rằng ảnh đại diện SNS ảnh hưởng lớn đến ấn tượng về một người không?',
        structureHint: {
          reason1: 'Trong thời đại số, nhiều người xem SNS trước khi gặp mặt trực tiếp.',
          example: 'Ảnh quá chỉnh sửa hoặc bài đăng tiêu cực có thể tạo hiểu lầm trước khi trò chuyện.',
          conclusion: 'Nên giữ hình ảnh tự nhiên, lịch sự nhưng cũng đừng phán xét ai chỉ qua màn hình.',
        },
        modelAnswerKr:
          '네, 요즘은 직접 만나기 전에 SNS를 통해 서로를 먼저 알게 되는 경우가 많아서 영향이 크다고 생각합니다. 밝고 자연스러운 사진은 긍정적인 호감을 주지만, 지나치게 과장된 모습은 오히려 부담스럽게 느껴질 수 있습니다. 따라서 SNS가 하나의 명함 역할을 하는 만큼 신중하게 관리하되, 실제 성격은 직접 대화를 나누며 파악하는 태도가 필요합니다.',
        modelAnswerVn:
          'Vâng, ngày nay có rất nhiều trường hợp biết nhau qua SNS trước khi gặp trực tiếp nên tôi nghĩ ảnh hưởng khá lớn. Một bức ảnh sáng sủa, tự nhiên sẽ tạo thiện cảm tích cực, trong khi hình ảnh quá phô trương lại dễ gây cảm giác nặng nề. Vì vậy, dù nên quản lý SNS cẩn thận như một tấm danh thiếp, chúng ta vẫn cần tìm hiểu tính cách thực tế qua trò chuyện trực tiếp.',
      },
    ],
  },
  {
    id: 'kh3-speak-04',
    code: 'KH3-S04',
    unitNumber: 4,
    titleKr: '건강한 생활 습관과 스트레스 관리',
    titleVn: 'Thói quen sống lành mạnh & Quản lý căng thẳng',
    topicTag: '4과 · 말하기 3',
    estimatedMinutes: 15,
    isFree: true,
    part1: [
      {
        id: 's04-p1-q1',
        number: 1,
        questionKr: '평소에 건강을 유지하기 위해 꾸준히 하고 있는 습관이 있나요?',
        questionVn: 'Hằng ngày bạn có duy trì thói quen đều đặn nào để giữ gìn sức khỏe không?',
        sampleOutlineVn: [
          'Nêu 1–2 thói quen cụ thể (uống đủ nước, đi bộ 30 phút mỗi tối)',
          'Dùng cấu trúc -기 위해(서) và -(으)려고 노력하다',
        ],
        sampleAnswerKr:
          '저는 건강을 유지하기 위해 매일 아침 따뜻한 물을 한 잔 마시고, 저녁에는 30분 이상 빠르게 걸으려고 노력해요. 엘리베이터 대신 계단을 이용하는 습관도 들이고 있어요.',
        vocabChips: [
          { kr: '건강을 유지하다', vn: 'duy trì sức khỏe' },
          { kr: '빠르게 걷다', vn: 'đi bộ nhanh' },
          { kr: '습관을 들이다', vn: 'rèn luyện thói quen' },
        ],
      },
      {
        id: 's04-p1-q2',
        number: 2,
        questionKr: '시험 기간에 스트레스를 받으면 주로 어떻게 푸나요?',
        questionVn: 'Vào mùa thi khi bị căng thẳng, bạn thường giải tỏa như thế nào?',
        sampleOutlineVn: [
          'Nêu tình huống căng thẳng (thức khuya ôn bài, mệt mỏi)',
          'Nêu cách giải tỏa hiệu quả (nghe nhạc nhẹ, giãn cơ, đi dạo công viên)',
        ],
        sampleAnswerKr:
          '시험 기간에 스트레스가 쌓이면 잠시 책을 덮고 좋아하는 음악을 들으면서 스트레칭을 해요. 짧게라도 바깥 공기를 마시고 오면 머리가 맑아져서 집중이 더 잘 되거든요.',
        vocabChips: [
          { kr: '스트레스가 쌓이다', vn: 'căng thẳng tích tụ' },
          { kr: '머리가 맑아지다', vn: 'đầu óc tỉnh táo hơn' },
          { kr: '집중이 잘 되다', vn: 'tập trung tốt hơn' },
        ],
      },
    ],
    part2: {
      topicKr: '나쁜 생활 습관을 고치고 건강해진 경험 말하기',
      topicVn: 'Kể lại trải nghiệm sửa thói quen xấu và trở nên khỏe mạnh hơn',
      situationVn:
        'Hãy trình bày trong 2 phút về một thói quen chưa tốt trước đây của bạn (thức khuya, bỏ bữa sáng, ít vận động...), cách bạn đã thay đổi và kết quả tích cực nhận được.',
      bulletsKr: [
        '예전에 가지고 있던 안 좋은 습관은 무엇이었나요?',
        '그 습관 때문에 어떤 건강 문제나 불편함이 생겼나요?',
        '습관을 고치기 위해 구체적으로 어떤 방법을 실천했나요?',
        '바뀐 후에 몸과 마음에 어떤 좋은 변화가 있었나요?',
      ],
      bulletsVn: [
        'Thói quen không tốt trước đây của bạn là gì?',
        'Thói quen đó đã gây ra vấn đề sức khỏe hay bất tiện nào?',
        'Bạn đã thực hiện biện pháp cụ thể nào để sửa đổi?',
        'Sau khi thay đổi, cơ thể và tinh thần bạn có chuyển biến tích cực gì?',
      ],
      prepSeconds: 60,
      speakSeconds: 120,
      modelAnswerKr:
        '저는 작년까지 밤늦게까지 스마트폰을 보다가 새벽 2시가 넘어서 자는 안 좋은 습관이 있었습니다. 그러다 보니 아침에 일어나기가 너무 힘들었고, 아침 식사를 자주 거르게 되었습니다. 결국 수업 시간에 집중력이 떨어지고 소화 불량까지 생겼습니다. 이대로는 안 되겠다는 생각이 들어서 생활 습관을 바꾸기로 결심했습니다. 먼저 잠들기 1시간 전에는 스마트폰을 책상 위에 멀리 두고, 가벼운 독서를 하기로 했습니다. 그리고 아침에 15분 일찍 일어나서 간단한 과일이나 요거트를 꼭 챙겨 먹었습니다. 처음 일주일은 지키기가 쉽지 않았지만, 한 달 정도 꾸준히 실천하자 아침이 훨씬 가뿐해지고 피부도 좋아졌습니다. 작은 습관 하나가 하루의 컨디션을 완전히 바꿀 수 있다는 것을 몸소 느꼈습니다.',
      modelAnswerVn:
        'Cho đến năm ngoái, tôi có thói quen xấu là xem điện thoại đến khuya và quá 2 giờ sáng mới ngủ. Vì vậy buổi sáng tôi rất khó thức dậy và thường xuyên bỏ bữa sáng. Kết quả là trong giờ học tôi mất tập trung và còn bị khó tiêu. Nghĩ rằng không thể cứ thế này mãi, tôi quyết tâm thay đổi thói quen sinh hoạt. Trước tiên tôi đặt điện thoại xa trên bàn học 1 tiếng trước khi ngủ và chuyển sang đọc sách nhẹ nhàng. Ngoài ra tôi dậy sớm hơn 15 phút để ăn sáng đơn giản với trái cây hoặc sữa chua. Tuần đầu không dễ duy trì nhưng sau khoảng một tháng kiên trì, buổi sáng cơ thể nhẹ nhõm hẳn và da dẻ cũng đẹp lên. Tôi thực sự cảm nhận được một thói quen nhỏ có thể thay đổi hoàn toàn thể trạng cả ngày.',
      keyExpressions: [
        { kr: '아침 식사를 거르다', vn: 'bỏ bữa sáng' },
        { kr: '소화 불량', vn: 'chứng khó tiêu' },
        { kr: '꾸준히 실천하다', vn: 'thực hành đều đặn' },
        { kr: '몸이 가뿐해지다', vn: 'cơ thể trở nên nhẹ nhõm' },
      ],
    },
    part3: [
      {
        id: 's04-p3-q1',
        number: 1,
        questionKr: '현대인들에게 운동과 식단 관리 중 무엇이 더 중요하다고 생각하나요?',
        questionVn: 'Với người hiện đại, bạn nghĩ vận động hay quản lý chế độ ăn quan trọng hơn?',
        structureHint: {
          reason1: 'Cả hai đều cần thiết nhưng quản lý chế độ ăn tạo nền tảng năng lượng mỗi ngày.',
          example: 'Nếu tập thể dục chăm chỉ nhưng liên tục ăn đồ ăn nhanh nhiều muối/đường thì hiệu quả rất thấp.',
          conclusion: 'Tốt nhất là kết hợp 70% ăn uống cân bằng và 30% vận động đều đặn.',
        },
        modelAnswerKr:
          '둘 다 매우 중요하지만, 저는 균형 잡힌 식단 관리가 조금 더 기본이 된다고 생각합니다. 아무리 열심히 운동을 해도 인스턴트 음식이나 야식을 자주 먹으면 건강을 해치기 쉽기 때문입니다. 실제로 제 친구도 식습관을 바꾸지 않고 운동만 했을 때는 체중 변화가 거의 없었습니다. 따라서 규칙적인 식사를 바탕으로 가벼운 유산소 운동을 병행하는 것이 가장 이상적입니다.',
        modelAnswerVn:
          'Cả hai đều rất quan trọng nhưng tôi nghĩ quản lý chế độ ăn cân bằng là nền tảng hơn một chút. Vì dù có tập thể dục chăm chỉ đến đâu mà vẫn ăn đồ ăn liền hay ăn khuya thường xuyên thì sức khỏe vẫn dễ bị ảnh hưởng. Thực tế bạn tôi khi chỉ tập mà không đổi chế độ ăn thì cân nặng hầu như không thay đổi. Do đó, kết hợp tập cardio nhẹ nhàng trên nền tảng ăn uống điều độ là lý tưởng nhất.',
      },
    ],
  },
];
