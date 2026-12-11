window.ENGLISH_DATA = window.ENGLISH_DATA || {};

window.ENGLISH_DATA[8] = {
  global: {
    units: [
      {
        id: "unit1",
        title: "Unit 1: Leisure Time",
        description: "Hoạt động thời gian rảnh (DIY, origami, messaging friends) và động từ chỉ sự thích/ghét + V-ing / to-V.",
        vocab: [
          {
            word: "DIY",
            pos: "danh từ viết tắt",
            ipa: "/ˌdiː aɪ ˈwaɪ/",
            meaning: "tự tay làm đồ (Do It Yourself)",
            example: "I love doing DIY in my free time.",
            exampleVi: "Tớ thích tự tay làm đồ thủ công vào thời gian rảnh."
          },
          {
            word: "origami",
            pos: "danh từ",
            ipa: "/ˌɒrɪˈɡɑːmi/",
            meaning: "nghệ thuật gấp giấy Nhật Bản",
            example: "She is keen on making origami.",
            exampleVi: "Cô ấy rất thích gấp giấy origami."
          },
          {
            word: "knitting",
            pos: "danh từ",
            ipa: "/ˈnɪtɪŋ/",
            meaning: "việc đan len",
            example: "My grandma teaches me knitting.",
            exampleVi: "Bà tớ dạy tớ đan len."
          },
          {
            word: "message",
            pos: "động từ",
            ipa: "/ˈmesɪdʒ/",
            meaning: "nhắn tin",
            example: "I often message my friends after dinner.",
            exampleVi: "Tớ thường nhắn tin cho bạn bè sau bữa tối."
          },
          {
            word: "detest",
            pos: "động từ",
            ipa: "/dɪˈtest/",
            meaning: "căm ghét, cực kỳ không thích",
            example: "I detest waiting in long lines.",
            exampleVi: "Tớ cực kỳ ghét phải xếp hàng dài chờ đợi."
          },
          {
            word: "fancy",
            pos: "động từ",
            ipa: "/ˈfænsi/",
            meaning: "thích, muốn làm gì",
            example: "Do you fancy going to the cinema tonight?",
            exampleVi: "Tối nay bạn có muốn đi xem phim không?"
          }
        ],
        grammar: [
          {
            title: "Nhóm động từ CHỈ đi với V-ing vs. Nhóm đi được cả V-ing và to-V",
            explanation: "1. Nhóm CHỈ đi với V-ing: adore, fancy, detest, dislike, enjoy, mind.\n2. Nhóm đi được CẢ V-ing và to-V (nghĩa gần như nhau): like, love, hate, prefer.",
            formula: "fancy / detest / enjoy / adore / dislike + V-ing\nlike / love / hate / prefer + V-ing hoặc to-V",
            examples: [
              "He fancies playing badminton. (CHỈ dùng playing)",
              "I love reading / to read comics."
            ],
            mistakeWarning: "Bẫy thi Lớp 8 rất hay kiểm tra 3 từ: 'fancy', 'detest', 'adore'. Cả 3 từ này KHÔNG BAO GIỜ đi với 'to-V', luôn phải là V-ing!"
          },
          {
            title: "Cách phát âm 'knitting' (âm k câm)",
            explanation: "Trong tiếng Anh, chữ 'kn' đứng đầu từ (knit, knife, know, knee) thì chữ 'k' bị câm, chỉ đọc âm /n/.",
            formula: "kn- -> /n/ (knitting /ˈnɪtɪŋ/, know /nəʊ/)",
            examples: [
              "knitting (/ˈnɪtɪŋ/) - không đọc âm /k/"
            ],
            mistakeWarning: "Đừng đọc 'k-nit-ting'! Hãy bấm nút nghe ở Tab 1 để kiểm tra lại phát âm chuẩn nhé."
          }
        ],
        practice: [
          {
            id: "g8_gs_u1_q1",
            type: "mcq",
            prompt: "Chọn đáp án đúng: Do you fancy _____ a DIY project with me this weekend?",
            options: ["do", "to do", "doing", "did"],
            answer: "doing",
            explanation: "Động từ 'fancy' chỉ đi với danh động từ V-ing -> 'fancy doing'."
          },
          {
            id: "g8_gs_u1_q2",
            type: "mcq",
            prompt: "Chọn đáp án đúng: Mai detests _____ early on cold winter mornings.",
            options: ["get up", "getting up", "to get up", "gets up"],
            answer: "getting up",
            explanation: "Động từ 'detest' (cực kỳ ghét) bắt buộc đi với V-ing -> 'detests getting up'."
          },
          {
            id: "g8_gs_u1_q3",
            type: "fill",
            prompt: "Điền 1 từ viết tắt có nghĩa là 'tự tay làm đồ': ___ (viết hoa 3 chữ cái)",
            answer: "DIY",
            acceptableAnswers: ["DIY", "diy"],
            explanation: "'DIY' viết tắt của 'Do It Yourself'."
          },
          {
            id: "g8_gs_u1_q4",
            type: "mcq",
            prompt: "Từ nào có nghĩa là 'nghệ thuật gấp giấy Nhật Bản'?",
            options: ["knitting", "origami", "messaging", "puzzles"],
            answer: "origami",
            explanation: "'origami' (/ˌɒrɪˈɡɑːmi/) là nghệ thuật gấp giấy truyền thống của Nhật Bản."
          },
          {
            id: "g8_gs_u1_q5",
            type: "fill",
            prompt: "Chia động từ trong ngoặc: My brother adores (collect) _____ old comic books.",
            answer: "collecting",
            explanation: "Sau 'adore' (yêu thích, mê) ta dùng V-ing -> 'collecting'."
          }
        ]
      }
    ]
  },
  advanced: {
    units: [
      {
        id: "unit1",
        title: "Unit 1 (Nâng cao): PET - Phát âm /ʊ/ vs /uː/ & Cấu trúc 'prefer ... to ...'",
        description: "Phân biệt âm /ʊ/ và /uː/, cấu trúc so sánh sở thích với 'prefer' / 'would rather' và bài tập chuẩn Cambridge PET.",
        vocab: [
          {
            word: "leisurely",
            pos: "tính từ / trạng từ",
            ipa: "/ˈleʒəli/",
            meaning: "thong thả, nhàn nhã",
            example: "They went for a leisurely walk in the park.",
            exampleVi: "Họ đi dạo thong thả trong công viên."
          },
          {
            word: "be hooked on",
            pos: "cụm tính từ",
            ipa: "/bi hʊkt ɒn/",
            meaning: "nghiện, mê mẩn cái gì",
            example: "Many teenagers are hooked on social media.",
            exampleVi: "Nhiều bạn tuổi teen bị nghiện mạng xã hội."
          },
          {
            word: "hang out",
            pos: "cụm động từ",
            ipa: "/hæŋ aʊt/",
            meaning: "đi chơi, tụ tập bạn bè",
            example: "We usually hang out at the mall on Sundays.",
            exampleVi: "Chúng tớ hay tụ tập ở trung tâm thương mại vào Chủ nhật."
          },
          {
            word: "muscle",
            pos: "danh từ",
            ipa: "/ˈmʌsl/",
            meaning: "cơ bắp",
            example: "Swimming helps build strong muscles.",
            exampleVi: "Bơi lội giúp phát triển cơ bắp khỏe mạnh."
          },
          {
            word: "socialise",
            pos: "động từ",
            ipa: "/ˈsəʊʃəlaɪz/",
            meaning: "giao lưu, hòa nhập xã hội",
            example: "Joining a club helps you socialise with peers.",
            exampleVi: "Tham gia câu lạc bộ giúp bạn giao lưu với bạn đồng trang lứa."
          },
          {
            word: "balance",
            pos: "danh từ / động từ",
            ipa: "/ˈbæləns/",
            meaning: "sự cân bằng / cân bằng",
            example: "Try to keep a balance between study and leisure.",
            exampleVi: "Hãy cố gắng giữ cân bằng giữa việc học và giải trí."
          }
        ],
        grammar: [
          {
            title: "Cấu trúc 'prefer ... to ...' (Thích cái gì hơn cái gì)",
            explanation: "Khi so sánh 2 sở thích, ta dùng 'prefer + V-ing + TO + V-ing' (KHÔNG dùng 'than'!). Nếu dùng với 'would prefer', ta dùng 'would prefer + to-V + rather than + V'.",
            formula: "S + prefer + V-ing(1) + to + V-ing(2)\nS + would rather + V(1) + than + V(2)",
            examples: [
              "I prefer reading books to playing video games.",
              "I would rather read books than play video games."
            ],
            mistakeWarning: "Lỗi sai phổ biến nhất ở lớp 8-9: Dùng 'than' sau 'prefer V-ing' (VD: 'prefer swimming than jogging' -> SAI!). Nhớ: 'prefer' đi với 'to', chỉ có 'would rather' mới đi với 'than'!"
          },
          {
            title: "Phân biệt âm /ʊ/ (u ngắn) và /uː/ (u dài)",
            explanation: "Âm /ʊ/ đọc ngắn, thả lỏng môi (book, cook, good, put, wolf). Âm /uː/ chu môi, kéo dài (pool, school, cartoon, June, move).",
            formula: "/ʊ/: cook, look, wood, push, sugar  |  /uː/: school, cartoon, tool, group, June",
            examples: [
              "cook (/kʊk/) vs. school (/skuːl/)"
            ],
            mistakeWarning: "Chú ý từ 'food' đọc là /fuːd/ (u dài) nhưng 'good', 'wood', 'foot' lại đọc là /ʊ/ (u ngắn) dù đều viết bằng 'oo'!"
          }
        ],
        practice: [
          {
            id: "g8_adv_u1_q1",
            type: "mcq",
            prompt: "[Phát âm] Chọn từ có phần gạch chân phát âm khác với các từ còn lại:",
            options: ["c[oo]k", "g[oo]d", "f[oo]d", "w[oo]d"],
            answer: "f[oo]d",
            explanation: "cook, good, wood phát âm là /ʊ/ (u ngắn); còn 'food' phát âm là /uː/ (u dài)."
          },
          {
            id: "g8_adv_u1_q2",
            type: "mcq",
            prompt: "[PET] Many teenagers today are _____ on playing online games.",
            options: ["keen", "fond", "hooked", "interested"],
            answer: "hooked",
            explanation: "Cụm từ đúng là 'be hooked on' (nghiện/mê mẩn). Lưu ý: 'fond' đi với 'of', 'interested' đi với 'in', 'keen' đi với 'on' nhưng 'be hooked on' diễn tả mức độ nghiện game."
          },
          {
            id: "g8_adv_u1_q3",
            type: "mcq",
            prompt: "[Tìm lỗi sai] Chọn phần sai: 'Lan prefers doing origami than surfing the net in her free time.'",
            options: ["prefers", "doing", "than", "in her free time"],
            answer: "than",
            explanation: "Cấu trúc chuẩn là 'prefer V-ing TO V-ing', không dùng 'than'. Sửa 'than' -> 'to'."
          },
          {
            id: "g8_adv_u1_q4",
            type: "fill",
            prompt: "[Viết lại câu] I like hanging out with friends more than staying at home. -> I prefer hanging out with friends _____ at home.",
            answer: "to staying",
            explanation: "Cấu trúc 'prefer V-ing to V-ing' -> 'prefer hanging out ... to staying at home'."
          },
          {
            id: "g8_adv_u1_q5",
            type: "fill",
            prompt: "Điền 1 cụm động từ (2 từ) có nghĩa là 'đi chơi, tụ tập bạn bè': _____ out",
            answer: "hang",
            acceptableAnswers: ["hang", "hang out"],
            explanation: "'hang out' nghĩa là đi chơi, tụ tập cùng bạn bè."
          }
        ]
      }
    ]
  }
};

// === ĐỢT 1: LỚP 8 - UNIT 2 ĐẾN UNIT 6 ===
window.ENGLISH_DATA[8].global.units.push(
  {
    id: "unit2",
    title: "Unit 2: Life in the Countryside",
    description: "Cuộc sống nông thôn (harvest, herd, combine harvester) và So sánh hơn của Trạng từ (Comparative adverbs).",
    vocab: [
      { word: "harvest", pos: "động từ / danh từ", ipa: "/ˈhɑːvɪst/", meaning: "thu hoạch / vụ mùa", example: "Farmers are harvesting rice in the field.", exampleVi: "Nông dân đang thu hoạch lúa trên đồng." },
      { word: "herd", pos: "động từ", ipa: "/hɜːd/", meaning: "chăn (trâu, bò, cừu)", example: "Boys often herd buffaloes in the countryside.", exampleVi: "Các cậu bé thường chăn trâu ở nông thôn." },
      { word: "combine harvester", pos: "cụm danh từ", ipa: "/ˈkɒmbaɪn ˈhɑːvɪstə(r)/", meaning: "máy gặt đập liên hợp", example: "A combine harvester works faster than people.", exampleVi: "Máy gặt đập liên hợp làm việc nhanh hơn con người." },
      { word: "paddy field", pos: "cụm danh từ", ipa: "/ˈpædi fiːld/", meaning: "cánh đồng lúa", example: "The paddy fields look golden at harvest time.", exampleVi: "Cánh đồng lúa trông vàng óng vào mùa gặt." },
      { word: "hospitable", pos: "tính từ", ipa: "/hɒˈspɪtəbl/", meaning: "hiếu khách", example: "Country people are very hospitable.", exampleVi: "Người dân quê rất hiếu khách." },
      { word: "picturesque", pos: "tính từ", ipa: "/ˌpɪktʃəˈresk/", meaning: "đẹp như tranh vẽ", example: "The village has picturesque scenery.", exampleVi: "Ngôi làng có phong cảnh đẹp như tranh vẽ." }
    ],
    grammar: [
      {
        title: "So sánh hơn của Trạng từ (Comparative Adverbs)",
        explanation: "Dùng để so sánh cách thức hành động (đi với động từ thường).\n- Trạng từ ngắn (1 âm tiết: fast, hard, late, early): adv-er + than (faster than, harder than, earlier than).\n- Trạng từ dài (đuôi -ly: carefully, slowly, heavily): more + adv + than (more carefully than).\n- Bất quy tắc: well -> better, badly -> worse.",
        formula: "S1 + V + [adv-er / more + adv] + than + S2.",
        examples: ["Farmers work harder than office workers.", "He drives more carefully than his brother."],
        mistakeWarning: "Lỗi hay sai nhất: 'early' (2 âm tiết nhưng tận cùng -ly) -> so sánh hơn là 'earlier than' (KHÔNG viết 'more early'!). Ngược lại, 'slowly, quickly, carefully' phải dùng 'more ... than' (KHÔNG viết 'quicklier'!)."
      },
      {
        title: "Phân biệt 'load' (chất hàng lên xe) và 'unload' (dỡ hàng xuống)",
        explanation: "load rice onto the truck (chất lúa lên xe) <-> unload rice from the truck.",
        formula: "load ... onto | unload ... from",
        examples: ["They are loading the rice onto the truck."],
        mistakeWarning: "Chú ý giới từ 'onto' đi với 'load'."
      }
    ],
    practice: [
      { id: "g8_gs_u2_q1", type: "mcq", prompt: "Chọn đáp án đúng: My uncle drives _____ than my father.", options: ["careful", "more careful", "more carefully", "carefullier"], answer: "more carefully", explanation: "Bổ nghĩa cho động từ 'drives' là trạng từ dài 'carefully' -> so sánh hơn là 'more carefully'." },
      { id: "g8_gs_u2_q2", type: "mcq", prompt: "In the countryside, people usually get up _____ than in the city.", options: ["more early", "earlier", "earlyer", "earliest"], answer: "earlier", explanation: "So sánh hơn của trạng từ 'early' là 'earlier'." },
      { id: "g8_gs_u2_q3", type: "fill", prompt: "Điền tính từ có nghĩa là 'hiếu khách': h_sp_table (gõ cả từ)", answer: "hospitable", explanation: "'hospitable' là hiếu khách." },
      { id: "g8_gs_u2_q4", type: "mcq", prompt: "Cụm từ 'herd buffaloes' có nghĩa là gì?", options: ["cưỡi trâu", "chăn trâu", "thu hoạch lúa", "cày ruộng"], answer: "chăn trâu", explanation: "'herd' (động từ) là chăn dắt gia súc." },
      { id: "g8_gs_u2_q5", type: "fill", prompt: "Điền dạng so sánh hơn của 'well': She sings _____ than her sister.", answer: "better", explanation: "So sánh hơn của trạng từ 'well' là 'better'." }
    ]
  },
  {
    id: "unit3",
    title: "Unit 3: Teenagers",
    description: "Áp lực học tập, mạng xã hội tuổi teen (peer pressure, forum, bully) và Câu đơn vs Câu ghép (Simple & Compound sentences).",
    vocab: [
      { word: "pressure", pos: "danh từ", ipa: "/ˈpreʃə(r)/", meaning: "áp lực", example: "Many teens face peer pressure at school.", exampleVi: "Nhiều bạn tuổi teen đối mặt với áp lực đồng trang lứa." },
      { word: "forum", pos: "danh từ", ipa: "/ˈfɔːrəm/", meaning: "diễn đàn (trực tuyến)", example: "I asked for advice on a school forum.", exampleVi: "Tớ đã xin lời khuyên trên diễn đàn trường." },
      { word: "bully", pos: "động từ / danh từ", ipa: "/ˈbʊli/", meaning: "bắt nạt / kẻ bắt nạt", example: "Say no to school bullies!", exampleVi: "Hãy nói không với bạo lực học đường!" },
      { word: "concentrate", pos: "động từ", ipa: "/ˈkɒnsntreɪt/", meaning: "tập trung", example: "Turn off notifications to concentrate on studying.", exampleVi: "Tắt thông báo để tập trung học bài." },
      { word: "browse", pos: "động từ", ipa: "/braʊz/", meaning: "duyệt, lướt (web)", example: "He browses websites for his project.", exampleVi: "Cậu ấy lướt các trang web để làm dự án." },
      { word: "expectation", pos: "danh từ", ipa: "/ˌekspekˈteɪʃn/", meaning: "sự kỳ vọng", example: "High expectations from parents can cause stress.", exampleVi: "Kỳ vọng cao từ bố mẹ có thể gây căng thẳng." }
    ],
    grammar: [
      {
        title: "Câu ghép (Compound Sentences) với Liên từ kết hợp & Trạng từ liên kết",
        explanation: "1. Liên từ kết hợp (FANBOYS: for, and, nor, but, or, yet, so): đứng giữa 2 mệnh đề, có dấu phẩy phía trước: 'Mệnh đề 1, so/but/and Mệnh đề 2.'\n2. Trạng từ liên kết (however, therefore, otherwise): đứng sau dấu chấm phẩy (;) hoặc dấu chấm (.) và PHẢI có dấu phẩy (,) ngay sau nó: 'Mệnh đề 1; therefore, Mệnh đề 2.'",
        formula: "S1 + V1, so / but / and + S2 + V2.\nS1 + V1; therefore / however / otherwise, + S2 + V2.",
        examples: ["He studied hard; therefore, he passed the exam.", "Join a club, or you will feel bored."],
        mistakeWarning: "Lỗi dấu câu cực hay gặp: Viết ', therefore ' (dùng dấu phẩy trước therefore) -> SAI! Trước 'therefore / however / otherwise' phải là dấu chấm phẩy (;) hoặc dấu chấm (.)!"
      },
      {
        title: "Cụm động từ 'concentrate on' (tập trung vào)",
        explanation: "concentrate on + V-ing / Danh từ (= focus on).",
        formula: "concentrate on + N / V-ing",
        examples: ["You need to concentrate on your lessons."],
        mistakeWarning: "Không dùng 'concentrate in' hay 'concentrate at'!"
      }
    ],
    practice: [
      { id: "g8_gs_u3_q1", type: "mcq", prompt: "She wants to join the arts club; _____, she has to finish her homework first.", options: ["but", "so", "however", "and"], answer: "however", explanation: "Đứng sau dấu chấm phẩy (;) và trước dấu phẩy (,) -> dùng trạng từ liên kết 'however'." },
      { id: "g8_gs_u3_q2", type: "mcq", prompt: "Turn off your phone notifications to concentrate _____ your studies.", options: ["in", "on", "at", "with"], answer: "on", explanation: "Cụm động từ chuẩn là 'concentrate on' (tập trung vào)." },
      { id: "g8_gs_u3_q3", type: "fill", prompt: "Điền từ có nghĩa là 'áp lực': pr_ss_re (gõ cả từ)", answer: "pressure", explanation: "'pressure' là áp lực." },
      { id: "g8_gs_u3_q4", type: "mcq", prompt: "Work harder, _____ you may fail the midterm test.", options: ["therefore", "however", "otherwise", "so"], answer: "otherwise", explanation: "'otherwise' nghĩa là 'nếu không thì' (câu cảnh báo)." },
      { id: "g8_gs_u3_q5", type: "fill", prompt: "Hoàn thành câu: Students can discuss school topics on the online _____. (diễn đàn)", answer: "forum", explanation: "'forum' là diễn đàn." }
    ]
  },
  {
    id: "unit4",
    title: "Unit 4: Ethnic Groups of Viet Nam",
    description: "Các dân tộc Việt Nam (communal house, terraced fields, bamboo flute), Câu hỏi Wh-/Yes-No và Danh từ đếm được/không đếm được.",
    vocab: [
      { word: "communal house", pos: "cụm danh từ", ipa: "/kəˈmjuːnl haʊs/", meaning: "nhà rông / đình làng", example: "The communal house is the heart of the village.", exampleVi: "Nhà rông là trái tim của ngôi làng." },
      { word: "terraced fields", pos: "cụm danh từ", ipa: "/ˈterəst fiːldz/", meaning: "ruộng bậc thang", example: "Sapa is famous for its terraced fields.", exampleVi: "Sa Pa nổi tiếng với ruộng bậc thang." },
      { word: "minority", pos: "danh từ", ipa: "/maɪˈnɒrəti/", meaning: "thiểu số (dân tộc thiểu số)", example: "Vietnam has 54 ethnic groups, including 53 ethnic minorities.", exampleVi: "Việt Nam có 54 dân tộc, gồm 53 dân tộc thiểu số." },
      { word: "bamboo flute", pos: "cụm danh từ", ipa: "/ˌbæmˈbuː fluːt/", meaning: "sáo trúc", example: "He plays the bamboo flute very well.", exampleVi: "Cậu ấy thổi sáo trúc rất hay." },
      { word: "weave", pos: "động từ", ipa: "/wiːv/", meaning: "dệt (vải, thổ cẩm)", example: "Women weave colourful clothing.", exampleVi: "Phụ nữ dệt những bộ trang phục sặc sỡ." },
      { word: "overlook", pos: "động từ", ipa: "/ˌəʊvəˈlʊk/", meaning: "nhìn ra (cảnh đẹp)", example: "The stilt house overlooks the terraced fields.", exampleVi: "Ngôi nhà sàn nhìn ra những thửa ruộng bậc thang." }
    ],
    grammar: [
      {
        title: "Ôn tập Câu hỏi Yes/No & Wh-questions (Lưu ý câu hỏi chủ ngữ với Who/What)",
        explanation: "Nếu 'Who / What' đóng vai trò CHỦ NGỮ, không cần mượn 'do/does/did': 'Who lives in that stilt house?' (Ai sống trong ngôi nhà sàn đó?).",
        formula: "Wh- (làm chủ ngữ) + V(chia theo ngôi 3 số ít)?",
        examples: ["Which ethnic group has the largest population? - The Kinh."],
        mistakeWarning: "Không viết 'Who does lives...'! Khi hỏi chủ ngữ, chia động từ trực tiếp ở ngôi thứ 3 số ít."
      },
      {
        title: "Danh từ đếm được & không đếm được với 'much / many / a little / a few'",
        explanation: "music, clothing, information, sticky rice -> không đếm được (dùng much, a little).\nethnic groups, stilt houses, costumes -> đếm được (dùng many, a few).",
        formula: "much + [sticky rice / clothing]  |  many + [stilt houses / gongs]",
        examples: ["How much sticky rice do we need for the festival?"],
        mistakeWarning: "Chú ý: 'clothing' (quần áo nói chung) KHÔNG đếm được, còn 'clothes' luôn ở dạng số nhiều!"
      }
    ],
    practice: [
      { id: "g8_gs_u4_q1", type: "mcq", prompt: "Chọn câu hỏi ĐÚNG:", options: ["Who do live in the communal house?", "Who lives in the communal house?", "Who does live in the communal house?", "Who living in the communal house?"], answer: "Who lives in the communal house?", explanation: "'Who' làm chủ ngữ trong câu hỏi nên chia động từ trực tiếp ở số ít 'lives' (không mượn do/does)." },
      { id: "g8_gs_u4_q2", type: "mcq", prompt: "Ruộng bậc thang ở vùng núi phía Bắc tiếng Anh là:", options: ["paddy fields", "terraced fields", "communal houses", "stilt houses"], answer: "terraced fields", explanation: "'terraced fields' là ruộng bậc thang." },
      { id: "g8_gs_u4_q3", type: "fill", prompt: "Điền động từ có nghĩa là 'dệt (vải)': w_ave (gõ cả từ)", answer: "weave", explanation: "'weave' là dệt." },
      { id: "g8_gs_u4_q4", type: "mcq", prompt: "How _____ ethnic groups are there in Viet Nam? — 54.", options: ["much", "many", "long", "often"], answer: "many", explanation: "'ethnic groups' đếm được số nhiều -> dùng 'How many'." },
      { id: "g8_gs_u4_q5", type: "fill", prompt: "Hoàn thành câu: Our stilt house _____ a green valley. (nhìn ra)", answer: "overlooks", explanation: "'Our stilt house' số ít -> 'overlooks'." }
    ]
  },
  {
    id: "unit5",
    title: "Unit 5: Our Customs and Traditions",
    description: "Phong tục tập quán (worship, offering, decorative items, longevity) và Quy tắc Không dùng mạo từ (Zero Article).",
    vocab: [
      { word: "worship", pos: "động từ / danh từ", ipa: "/ˈwɜːʃɪp/", meaning: "thờ cúng", example: "Vietnamese people worship their ancestors.", exampleVi: "Người Việt thờ cúng tổ tiên." },
      { word: "offering", pos: "danh từ", ipa: "/ˈɒfərɪŋ/", meaning: "lễ vật cúng", example: "They prepare food offerings for the altar.", exampleVi: "Họ chuẩn bị đồ cúng lên bàn thờ." },
      { word: "ancestor", pos: "danh từ", ipa: "/ˈænsestə(r)/", meaning: "tổ tiên, ông bà", example: "We remember our ancestors on special occasions.", exampleVi: "Chúng ta tưởng nhớ tổ tiên vào những dịp đặc biệt." },
      { word: "longevity", pos: "danh từ", ipa: "/lɒnˈdʒevəti/", meaning: "sự trường thọ, sống lâu", example: "We wish our grandparents longevity.", exampleVi: "Chúng tớ chúc ông bà trường thọ." },
      { word: "decorative", pos: "tính từ", ipa: "/ˈdekərətɪv/", meaning: "để trang trí", example: "Kumquat trees are popular decorative items.", exampleVi: "Cây quất là vật trang trí phổ biến." },
      { word: "custom", pos: "danh từ", ipa: "/ˈkʌstəm/", meaning: "phong tục", example: "It's a custom to take off shoes before entering.", exampleVi: "Cởi giày trước khi vào nhà là một phong tục." }
    ],
    grammar: [
      {
        title: "Không dùng mạo từ (Zero Article: Ø)",
        explanation: "Không dùng a/an/the trong các trường hợp:\n1. Danh từ số nhiều hoặc không đếm được nói chung (I like flowers; Rice is important).\n2. Bữa ăn (have breakfast/lunch/dinner).\n3. Phương tiện sau 'by' (by bus, by train).\n4. Ngôn ngữ, môn học, môn thể thao, năm/tháng/ngày trong tuần.",
        formula: "Ø + [N số nhiều nói chung / Bữa ăn / Môn học / Phương tiện sau 'by']",
        examples: ["We had dinner together on New Year's Eve.", "People buy ornamental trees at Tet."],
        mistakeWarning: "Bẫy hay gặp: Dùng 'the' trước bữa ăn ('have the lunch' -> SAI!) hoặc trước danh từ nói chung ('The dogs are loyal' -> SAI! Nói chung phải là 'Dogs are loyal')."
      },
      {
        title: "Cụm từ 'It's the custom for someone to V' / 'break with tradition'",
        explanation: "break with tradition = phá vỡ truyền thống. follow a tradition = theo truyền thống.",
        formula: "follow a tradition | break with tradition",
        examples: ["It's a good custom to respect the elderly."],
        mistakeWarning: "Phát âm 'longevity' nhấn âm 2: /lɒnˈdʒevəti/."
      }
    ],
    practice: [
      { id: "g8_gs_u5_q1", type: "mcq", prompt: "Chọn đáp án đúng: My family always has _____ dinner together at 7 p.m.", options: ["a", "an", "the", "Ø (không dùng mạo từ)"], answer: "Ø (không dùng mạo từ)", explanation: "Trước tên các bữa ăn nói chung (breakfast, lunch, dinner) không dùng mạo từ." },
      { id: "g8_gs_u5_q2", type: "mcq", prompt: "Từ nào có nghĩa là 'tổ tiên'?", options: ["offering", "ancestor", "custom", "longevity"], answer: "ancestor", explanation: "'ancestor' là tổ tiên." },
      { id: "g8_gs_u5_q3", type: "fill", prompt: "Điền từ có nghĩa là 'thờ cúng': w_rsh_p (gõ cả từ)", answer: "worship", explanation: "'worship' là thờ cúng." },
      { id: "g8_gs_u5_q4", type: "mcq", prompt: "Chọn câu ĐÚNG về mạo từ:", options: ["The children love lucky money.", "Children love lucky money.", "A children love lucky money.", "Children love the lucky money."], answer: "Children love lucky money.", explanation: "Danh từ số nhiều ('Children') và không đếm được ('lucky money') nói chung không dùng 'the'." },
      { id: "g8_gs_u5_q5", type: "fill", prompt: "Hoàn thành câu: We wish our grandparents good health and _____. (sự trường thọ)", answer: "longevity", explanation: "'longevity' là sự trường thọ." }
    ]
  },
  {
    id: "unit6",
    title: "Unit 6: Lifestyles",
    description: "Lối sống đa dạng trên thế giới (dogsled, igloo, greeting, tribal) và Thì Tương lai đơn vs Câu điều kiện loại 1.",
    vocab: [
      { word: "dogsled", pos: "danh từ", ipa: "/ˈdɒɡsled/", meaning: "xe trượt tuyết do chó kéo", example: "People in Alaska travel by dogsled.", exampleVi: "Người dân ở Alaska đi lại bằng xe chó kéo." },
      { word: "igloo", pos: "danh từ", ipa: "/ˈɪɡluː/", meaning: "lều tuyết", example: "Inuit people used to build igloos.", exampleVi: "Người Inuit từng xây lều tuyết." },
      { word: "native art", pos: "cụm danh từ", ipa: "/ˈneɪtɪv ɑːt/", meaning: "nghệ thuật bản địa", example: "Tourists admire the local native art.", exampleVi: "Du khách ngưỡng mộ nghệ thuật bản địa." },
      { word: "greeting", pos: "danh từ", ipa: "/ˈɡriːtɪŋ/", meaning: "lời chào, cách chào hỏi", example: "Bowing is a common greeting in Japan.", exampleVi: "Cúi đầu là cách chào hỏi phổ biến ở Nhật." },
      { word: "nomadic", pos: "tính từ", ipa: "/nəʊˈmædɪk/", meaning: "du mục (nay đây mai đó)", example: "Mongolian people have a nomadic lifestyle.", exampleVi: "Người Mông Cổ có lối sống du mục." },
      { word: "in the habit of", pos: "cụm từ", ipa: "/ɪn ðə ˈhæbɪt əv/", meaning: "có thói quen làm gì", example: "We are in the habit of having breakfast at home.", exampleVi: "Chúng tớ có thói quen ăn sáng ở nhà." }
    ],
    grammar: [
      {
        title: "Ôn & Phân biệt Thì Tương lai đơn (will) và Câu điều kiện loại 1 (If + HTĐ, will)",
        explanation: "Chú ý: Không chỉ có 'will', trong mệnh đề chính của Câu điều kiện loại 1 còn có thể dùng 'can / may / should / must + V' hoặc câu mệnh lệnh!",
        formula: "If + S + V(hiện tại đơn), S + will / can / should + V(nguyên mẫu).",
        examples: ["If you visit Japan, you should bow when greeting people.", "If it snows heavily, we will travel by dogsled."],
        mistakeWarning: "Không bao giờ chia 'will' trong mệnh đề chứa 'If'!"
      },
      {
        title: "Cụm từ 'be in the habit of + V-ing' (= usually + V)",
        explanation: "Sau giới từ 'of' luôn dùng V-ing.",
        formula: "be in the habit of + V-ing",
        examples: ["She is in the habit of drinking tea every morning."],
        mistakeWarning: "Không viết 'in the habit to drink'!"
      }
    ],
    practice: [
      { id: "g8_gs_u6_q1", type: "mcq", prompt: "If you _____ to Thailand, you should greet people with a 'wai'.", options: ["will go", "go", "went", "going"], answer: "go", explanation: "Mệnh đề 'If' trong câu điều kiện loại 1 luôn chia thì Hiện tại đơn -> 'go'." },
      { id: "g8_gs_u6_q2", type: "mcq", prompt: "They are in the habit of _____ a nap after lunch.", options: ["take", "to take", "taking", "took"], answer: "taking", explanation: "Sau giới từ 'of' dùng V-ing -> 'taking'." },
      { id: "g8_gs_u6_q3", type: "fill", prompt: "Điền từ có nghĩa là 'lều tuyết': _gl_o (gõ cả từ)", answer: "igloo", explanation: "'igloo' là lều tuyết." },
      { id: "g8_gs_u6_q4", type: "mcq", prompt: "Lối sống di chuyển từ nơi này sang nơi khác theo đàn gia súc gọi là:", options: ["native", "nomadic", "modern", "online"], answer: "nomadic", explanation: "'nomadic' là lối sống du mục." },
      { id: "g8_gs_u6_q5", type: "fill", prompt: "Hoàn thành câu: Shaking hands is a common _____ in Western countries. (cách chào hỏi)", answer: "greeting", explanation: "'greeting' là lời chào / cách chào hỏi." }
    ]
  }
);

window.ENGLISH_DATA[8].advanced.units.push(
  {
    id: "unit2",
    title: "Unit 2 (Nâng cao): PET - Phát âm /ə/ vs /ɪ/ & So sánh kép / Trạng từ",
    description: "Phân biệt âm /ə/ và /ɪ/, cấu trúc viết lại câu So sánh hơn giữa tính từ và trạng từ chuẩn PET.",
    vocab: [
      { word: "tranquil", pos: "tính từ", ipa: "/ˈtræŋkwɪl/", meaning: "yên tĩnh, thanh bình (= peaceful)", example: "The village is tranquil at dawn.", exampleVi: "Ngôi làng thật yên bình lúc bình minh." },
      { word: "vast", pos: "tính từ", ipa: "/vɑːst/", meaning: "rộng lớn, bao la", example: "Mongolia is famous for its vast grasslands.", exampleVi: "Mông Cổ nổi tiếng với những thảo nguyên bao la." },
      { word: "cultivate", pos: "động từ", ipa: "/ˈkʌltɪveɪt/", meaning: "canh tác, trồng trọt", example: "Local farmers cultivate rice and vegetables.", exampleVi: "Nông dân địa phương trồng lúa và rau." },
      { word: "livestock", pos: "danh từ không đếm được", ipa: "/ˈlaɪvstɒk/", meaning: "gia súc, vật nuôi", example: "They raise livestock for a living.", exampleVi: "Họ chăn nuôi gia súc để kiếm sống." },
      { word: "generosity", pos: "danh từ", ipa: "/ˌdʒenəˈrɒsəti/", meaning: "sự hào phóng", example: "I was touched by their generosity.", exampleVi: "Tớ rất xúc động trước sự hào phóng của họ." },
      { word: "be accustomed to", pos: "cụm tính từ", ipa: "/bi əˈkʌstəmd tuː/", meaning: "quen với (+ V-ing / N)", example: "Country kids are accustomed to working hard.", exampleVi: "Trẻ em nông thôn quen với việc làm việc chăm chỉ." }
    ],
    grammar: [
      {
        title: "Phân biệt 'used to + V' (đã từng) và 'be used to / be accustomed to + V-ing' (quen với)",
        explanation: "- used to + V(nguyên mẫu): thói quen trong quá khứ.\n- be used to / be accustomed to + V-ing / N: quen với việc gì ở hiện tại.",
        formula: "used to + V  |  be used to / be accustomed to + V-ing",
        examples: ["Farmers are accustomed to getting up at 5 a.m."],
        mistakeWarning: "Thấy 'is / am / are / get' đứng trước 'used to' -> sau 'to' BẮT BUỘC là V-ing!"
      },
      {
        title: "Phát âm /ə/ và /ɪ/ ở âm tiết không nhấn trọng âm",
        explanation: "- /ə/: village (âm 2 đọc /ɪ/! chú ý!), harvest (/ˈhɑːvɪst/ -> /ɪ/), hospitable (/hɒˈspɪtəbl/ -> /ə/).\n- /ɪ/: village (/ˈvɪlɪdʒ/), cottage (/ˈkɒtɪdʒ/), harvest (/ˈhɑːvɪst/).",
        formula: "Đuôi -age (village, cottage) -> /ɪdʒ/ | Đuôi -able (hospitable) -> /əbl/",
        examples: ["village (/ˈvɪlɪdʒ/) vs. buffalo (/ˈbʌfələʊ/)"],
        mistakeWarning: "Không đọc 'village' là 'vi-lết', đuôi '-age' đọc là /ɪdʒ/!"
      }
    ],
    practice: [
      { id: "g8_adv_u2_q1", type: "mcq", prompt: "[PET] Farmers in the highlands are accustomed to _____ on terraced fields.", options: ["work", "working", "worked", "to work"], answer: "working", explanation: "Cấu trúc 'be accustomed to + V-ing' (quen với việc gì)." },
      { id: "g8_adv_u2_q2", type: "mcq", prompt: "[Viết lại câu] Nam runs faster than Minh. -> Minh doesn't run _____.", options: ["as fast as Nam", "so fastly as Nam", "faster than Nam", "as faster as Nam"], answer: "as fast as Nam", explanation: "Đổi sang so sánh không bằng: 'not as + trạng từ nguyên mẫu + as' -> 'as fast as Nam'." },
      { id: "g8_adv_u2_q3", type: "fill", prompt: "Điền từ có nghĩa là 'gia súc' (không đếm được): l_vest_ck (gõ cả từ)", answer: "livestock", explanation: "'livestock' là gia súc." },
      { id: "g8_adv_u2_q4", type: "mcq", prompt: "Tính từ nào đồng nghĩa với 'peaceful and quiet'?", options: ["vast", "tranquil", "picturesque", "hospitable"], answer: "tranquil", explanation: "'tranquil' nghĩa là yên bình, tĩnh lặng." },
      { id: "g8_adv_u2_q5", type: "fill", prompt: "Hoàn thành câu: Rice is the main crop that farmers _____ in this delta. (canh tác)", answer: "cultivate", explanation: "'cultivate' là canh tác, trồng trọt." }
    ]
  },
  {
    id: "unit3",
    title: "Unit 3 (Nâng cao): PET - Phát âm /ʊə/ vs /ɔɪ/ & Compound Sentences nâng cao",
    description: "Phân biệt âm /ʊə/ (tour, ensure) và /ɔɪ/ (choice, avoid), chuyển đổi giữa câu phức và câu ghép chuẩn PET.",
    vocab: [
      { word: "cyberbullying", pos: "danh từ", ipa: "/ˈsaɪbəbʊliɪŋ/", meaning: "bắt nạt qua mạng", example: "Cyberbullying is a serious problem among teens.", exampleVi: "Bắt nạt qua mạng là vấn đề nghiêm trọng ở tuổi teen." },
      { word: "notification", pos: "danh từ", ipa: "/ˌnəʊtɪfɪˈkeɪʃn/", meaning: "thông báo (trên điện thoại/ứng dụng)", example: "Constant notifications distract students.", exampleVi: "Thông báo liên tục làm học sinh mất tập trung." },
      { word: "distract", pos: "động từ", ipa: "/dɪˈstrækt/", meaning: "làm xao nhãng, mất tập trung", example: "Social media can distract you from homework.", exampleVi: "Mạng xã hội có thể làm bạn xao nhãng bài tập." },
      { word: "overcome", pos: "động từ", ipa: "/ˌəʊvəˈkʌm/", meaning: "vượt qua (khó khăn, áp lực)", example: "Friends helped her overcome stress.", exampleVi: "Bạn bè đã giúp cô ấy vượt qua căng thẳng." },
      { word: "mature", pos: "tính từ", ipa: "/məˈtʃʊə(r)/", meaning: "trưởng thành, chín chắn", example: "He is very mature for his age.", exampleVi: "Cậu ấy rất chín chắn so với tuổi." },
      { word: "ensure", pos: "động từ", ipa: "/ɪnˈʃʊə(r)/", meaning: "đảm bảo", example: "Parents ensure their children stay safe online.", exampleVi: "Bố mẹ đảm bảo con cái an toàn trên mạng." }
    ],
    grammar: [
      {
        title: "Phát âm /ʊə/ và /ɔɪ/",
        explanation: "- /ʊə/: tour, tourist, ensure (/ɪnˈʃʊə/), mature (/məˈtʃʊə/), cure.\n- /ɔɪ/: choice, avoid, enjoy, noisy, destroy, join.",
        formula: "/ʊə/: tour, ensure, mature | /ɔɪ/: choice, avoid, enjoy",
        examples: ["ensure (/ɪnˈʃʊə/) vs. enjoy (/ɪnˈdʒɔɪ/)"],
        mistakeWarning: "Chú ý từ 'tour' đọc là /tʊə(r)/ (không đọc là 'tua' bẹt)."
      },
      {
        title: "Cấu trúc 'distract someone from + N/V-ing' (làm ai xao nhãng khỏi việc gì)",
        explanation: "Dùng giới từ 'from' sau 'distract'.",
        formula: "distract + O + from + N / V-ing",
        examples: ["Noise distracts me from reading."],
        mistakeWarning: "Không dùng 'distract out of' hay 'distract of'!"
      }
    ],
    practice: [
      { id: "g8_adv_u3_q1", type: "mcq", prompt: "[Phát âm] Chọn từ có phần gạch chân phát âm là /ʊə/:", options: ["ch[oi]ce", "av[oi]d", "ens[u]re", "destr[oy]"], answer: "ens[u]re", explanation: "choice, avoid, destroy phát âm là /ɔɪ/; còn 'ensure' phát âm là /ɪnˈʃʊə(r)/ (/ʊə/)." },
      { id: "g8_adv_u3_q2", type: "mcq", prompt: "[PET] Loud music can distract you _____ your schoolwork.", options: ["out", "from", "of", "away"], answer: "from", explanation: "Cụm động từ đúng là 'distract someone from something'." },
      { id: "g8_adv_u3_q3", type: "fill", prompt: "Điền từ có nghĩa là 'vượt qua': ov_rc_me (gõ cả từ)", answer: "overcome", explanation: "'overcome' là vượt qua." },
      { id: "g8_adv_u3_q4", type: "mcq", prompt: "[Tìm lỗi sai] 'He didn't revise the lessons, therefore, he got a low mark.'", options: ["didn't revise", ", therefore,", "got", "low"], answer: ", therefore,", explanation: "Trước trạng từ liên kết 'therefore' phải dùng dấu chấm phẩy (;) hoặc dấu chấm (.), không dùng dấu phẩy." },
      { id: "g8_adv_u3_q5", type: "fill", prompt: "Hoàn thành câu: Teasing or threatening someone online is called _____. (bắt nạt qua mạng)", answer: "cyberbullying", explanation: "'cyberbullying' là bắt nạt qua mạng." }
    ]
  },
  {
    id: "unit4",
    title: "Unit 4 (Nâng cao): PET - Phát âm /k/ vs /g/ & Quantifiers nâng cao",
    description: "Phân biệt âm /k/ (culture, communal) và /g/ (gong, gather), cách dùng 'a great deal of' / 'a large number of' và từ vựng văn hóa.",
    vocab: [
      { word: "heritage", pos: "danh từ", ipa: "/ˈherɪtɪdʒ/", meaning: "di sản", example: "Gong culture is an intangible cultural heritage.", exampleVi: "Văn hóa cồng chiêng là di sản văn hóa phi vật thể." },
      { word: "diversity", pos: "danh từ", ipa: "/daɪˈvɜːsəti/", meaning: "sự đa dạng", example: "We should respect cultural diversity.", exampleVi: "Chúng ta nên tôn trọng sự đa dạng văn hóa." },
      { word: "preserve", pos: "động từ", ipa: "/prɪˈzɜːv/", meaning: "bảo tồn, gìn giữ", example: "It's important to preserve ethnic languages.", exampleVi: "Việc bảo tồn ngôn ngữ các dân tộc rất quan trọng." },
      { word: "unique", pos: "tính từ", ipa: "/juːˈniːk/", meaning: "độc đáo, có một không hai", example: "Each ethnic group has its own unique costume.", exampleVi: "Mỗi dân tộc có trang phục độc đáo riêng." },
      { word: "ornament", pos: "danh từ", ipa: "/ˈɔːnəmənt/", meaning: "đồ trang sức / vật trang trí", example: "They wear silver ornaments.", exampleVi: "Họ đeo đồ trang sức bằng bạc." },
      { word: "feature", pos: "danh từ", ipa: "/ˈfiːtʃə(r)/", meaning: "nét đặc trưng", example: "Stilt houses are a typical feature of Thai people.", exampleVi: "Nhà sàn là nét đặc trưng của người Thái." }
    ],
    grammar: [
      {
        title: "Mạo từ với 'unique' (/juːˈniːk/): dùng 'A unique', KHÔNG dùng 'an unique'",
        explanation: "'unique' bắt đầu bằng chữ 'u' nhưng phát âm là /juː/ (âm phụ âm /j/) nên phải dùng 'a unique'! (Tương tự: a university, a uniform).",
        formula: "a unique costume / a university (âm /j/)",
        examples: ["The Hmong have a unique musical instrument."],
        mistakeWarning: "Bẫy kinh điển thi chuyển cấp & PET: thấy chữ 'u' đầu từ là chọn 'an' -> SAI với 'unique, uniform, university'!"
      },
      {
        title: "Phân biệt 'a large number of + N(số nhiều)' và 'a great deal of + N(không đếm được)'",
        explanation: "a large number of tourists (số nhiều) | a great deal of information (không đếm được).",
        formula: "a number of + N(số nhiều) + V(số nhiều) | a great deal of + N(không đếm được) + V(số ít)",
        examples: ["A large number of tourists visit Sapa every year."],
        mistakeWarning: "Chú ý: 'A number of + N(số nhiều)' chia động từ SỐ NHIỀU, nhưng 'The number of + N(số nhiều)' chia động từ SỐ ÍT!"
      }
    ],
    practice: [
      { id: "g8_adv_u4_q1", type: "mcq", prompt: "[PET - Bẫy mạo từ] Each ethnic group in Viet Nam has _____ unique culture.", options: ["a", "an", "the", "no article"], answer: "a", explanation: "'unique' phát âm bắt đầu bằng âm phụ âm /j/ (/juːˈniːk/) nên dùng 'a'." },
      { id: "g8_adv_u4_q2", type: "mcq", prompt: "[Tìm lỗi sai] 'A large number of sticky rice are used to make five-colour rice.'", options: ["A large number of", "sticky rice", "are", "make"], answer: "A large number of", explanation: "'sticky rice' là danh từ không đếm được -> phải dùng 'A great deal of / A large amount of' và động từ 'is'." },
      { id: "g8_adv_u4_q3", type: "fill", prompt: "Điền từ có nghĩa là 'sự đa dạng': d_vers_ty (gõ cả từ)", answer: "diversity", explanation: "'diversity' là sự đa dạng." },
      { id: "g8_adv_u4_q4", type: "mcq", prompt: "[Phát âm] Chọn từ có chữ cái đầu phát âm khác với các từ còn lại:", options: ["[c]ulture", "[c]ommunal", "[c]eremony", "[c]ostume"], answer: "[c]eremony", explanation: "culture, communal, costume phát âm là /k/; 'ceremony' phát âm là /s/." },
      { id: "g8_adv_u4_q5", type: "fill", prompt: "Hoàn thành câu: We must _____ our traditional festivals for future generations. (bảo tồn)", answer: "preserve", explanation: "'preserve' là bảo tồn." }
    ]
  },
  {
    id: "unit5",
    title: "Unit 5 (Nâng cao): PET - Phát âm /n/ vs /ŋ/ & Articles nâng cao",
    description: "Phân biệt âm /n/ (lantern, reunion) và /ŋ/ (offering, longevity, thank), cấu trúc 'It is customary for someone to V'.",
    vocab: [
      { word: "reunion", pos: "danh từ", ipa: "/ˌriːˈjuːniən/", meaning: "sự đoàn tụ, sum họp", example: "Tet is a time for family reunion.", exampleVi: "Tết là dịp để gia đình đoàn tụ." },
      { word: "respect", pos: "động từ / danh từ", ipa: "/rɪˈspekt/", meaning: "tôn trọng / sự kính trọng", example: "We show respect for our elders.", exampleVi: "Chúng ta thể hiện sự kính trọng với người lớn tuổi." },
      { word: "hospitality", pos: "danh từ", ipa: "/ˌhɒspɪˈtæləti/", meaning: "lòng hiếu khách", example: "Vietnamese people are known for their hospitality.", exampleVi: "Người Việt nổi tiếng với lòng hiếu khách." },
      { word: "ritual", pos: "danh từ", ipa: "/ˈrɪtʃuəl/", meaning: "nghi thức, lễ nghi", example: "The whale worship ritual is held every year.", exampleVi: "Nghi lễ thờ cá Ông được tổ chức hàng năm." },
      { word: "bamboo pole", pos: "cụm danh từ", ipa: "/ˌbæmˈbuː pəʊl/", meaning: "cây nêu (ngày Tết)", example: "People put up a bamboo pole to chase away bad luck.", exampleVi: "Người ta dựng cây nêu để xua đuổi vận xui." },
      { word: "maintain", pos: "động từ", ipa: "/meɪnˈteɪn/", meaning: "duy trì, giữ gìn", example: "Young people help maintain local traditions.", exampleVi: "Giới trẻ góp phần duy trì các truyền thống địa phương." }
    ],
    grammar: [
      {
        title: "Phát âm /n/ và /ŋ/ (âm 'ngờ' mũi)",
        explanation: "- /n/: lantern, reunion, tradition, festival, nation.\n- /ŋ/: offering, longevity, think (/θɪŋk/), thank (/θæŋk/), single (/ˈsɪŋɡl/).",
        formula: "n trước k/g (think, thank, single) và đuôi -ing -> /ŋ/",
        examples: ["reunion (/n/) vs. offering (/ŋ/)"],
        mistakeWarning: "Chữ 'n' đứng trước 'k' hoặc 'g' (thank, bank, pink, longevity) thường đọc là /ŋ/!"
      },
      {
        title: "Mạo từ 'the' với nhạc cụ, phát minh & tầng lớp xã hội",
        explanation: "the elderly (người cao tuổi), the poor (người nghèo), play the gong (đánh cồng chiêng).",
        formula: "the + [tính từ chỉ nhóm người] -> động từ chia SỐ NHIỀU",
        examples: ["The young should respect the elderly."],
        mistakeWarning: "Không thêm 's' vào 'the elderly'!"
      }
    ],
    practice: [
      { id: "g8_adv_u5_q1", type: "mcq", prompt: "[Phát âm] Chọn từ có chữ 'n' phát âm là /ŋ/:", options: ["la[n]tern", "reunio[n]", "tha[n]k", "traditio[n]"], answer: "tha[n]k", explanation: "Trong 'thank' (/θæŋk/), chữ 'n' đứng trước 'k' nên phát âm là /ŋ/." },
      { id: "g8_adv_u5_q2", type: "mcq", prompt: "[PET] Tet is an occasion for family _____.", options: ["reunion", "ritual", "offering", "custom"], answer: "reunion", explanation: "'family reunion' là sự sum họp/đoàn tụ gia đình." },
      { id: "g8_adv_u5_q3", type: "fill", prompt: "Điền từ có nghĩa là 'duy trì': m_int_in (gõ cả từ)", answer: "maintain", explanation: "'maintain' là duy trì." },
      { id: "g8_adv_u5_q4", type: "mcq", prompt: "Chọn mạo từ đúng: _____ elderly should be treated with great respect.", options: ["A", "An", "The", "No article"], answer: "The", explanation: "'The + tính từ' (The elderly) chỉ một nhóm người trong xã hội." },
      { id: "g8_adv_u5_q5", type: "fill", prompt: "Hoàn thành câu: It's a custom to put up a bamboo _____ before Tet. (cây cột / cây nêu)", answer: "pole", explanation: "'bamboo pole' là cây nêu." }
    ]
  },
  {
    id: "unit6",
    title: "Unit 6 (Nâng cao): PET - Phát âm /br/ vs /pr/ & 'Unless / Provided that'",
    description: "Phân biệt cụm phụ âm /br/ và /pr/, mở rộng Câu điều kiện loại 1 với 'Unless / As long as' và từ vựng lối sống.",
    vocab: [
      { word: "interaction", pos: "danh từ", ipa: "/ˌɪntərˈækʃn/", meaning: "sự tương tác", example: "Face-to-face interaction is very important.", exampleVi: "Sự tương tác trực tiếp rất quan trọng." },
      { word: "independent", pos: "tính từ", ipa: "/ˌɪndɪˈpendənt/", meaning: "độc lập, tự lập", example: "Studying abroad makes students more independent.", exampleVi: "Du học giúp học sinh tự lập hơn." },
      { word: "cuisine", pos: "danh từ", ipa: "/kwɪˈziːn/", meaning: "ẩm thực", example: "Street food is part of our local cuisine.", exampleVi: "Đồ ăn đường phố là một phần ẩm thực địa phương." },
      { word: "revive", pos: "động từ", ipa: "/rɪˈvaɪv/", meaning: "hồi sinh, làm sống lại", example: "Villagers are trying to revive old folk games.", exampleVi: "Người dân làng đang cố gắng hồi sinh các trò chơi dân gian." },
      { word: "staple", pos: "tính từ / danh từ", ipa: "/ˈsteɪpl/", meaning: "chủ yếu, thiết yếu (lương thực)", example: "Rice is the staple food in Vietnam.", exampleVi: "Gạo là lương thực chính ở Việt Nam." },
      { word: "as long as", pos: "liên từ", ipa: "/æz lɒŋ æz/", meaning: "miễn là", example: "Online learning is effective as long as you focus.", exampleVi: "Học trực tuyến hiệu quả miễn là bạn tập trung." }
    ],
    grammar: [
      {
        title: "Mở rộng Câu điều kiện loại 1: 'As long as / Provided that' (Miễn là) & 'Unless' (Trừ khi)",
        explanation: "Tất cả các liên từ điều kiện (If, Unless, As long as, Provided that) đều chia Hiện tại đơn ở mệnh đề điều kiện!",
        formula: "As long as + S + V(HTĐ), S + will/can + V.",
        examples: ["You will pass the exam as long as you study hard."],
        mistakeWarning: "Không chia 'will' sau 'as long as' hay 'unless'!"
      },
      {
        title: "Phân biệt 'online learning' và 'face-to-face learning'",
        explanation: "online (trực tuyến) <-> offline / face-to-face (trực tiếp).",
        formula: "face-to-face interaction (tương tác trực tiếp)",
        examples: ["Online lessons save travel time, but lack face-to-face interaction."],
        mistakeWarning: "Tính từ 'independent' đi với giới từ 'of' ('independent of parents': tự lập khỏi bố mẹ)."
      }
    ],
    practice: [
      { id: "g8_adv_u6_q1", type: "mcq", prompt: "[PET] Online learning works well _____ students concentrate on the lessons.", options: ["unless", "as long as", "however", "despite"], answer: "as long as", explanation: "'as long as' nghĩa là 'miễn là'." },
      { id: "g8_adv_u6_q2", type: "mcq", prompt: "[Phát âm] Chọn từ có cụm phụ âm đầu khác với các từ còn lại:", options: ["[pr]actice", "[pr]esent", "[br]ead", "[pr]ogramme"], answer: "[br]ead", explanation: "'bread' bắt đầu bằng /br/, các từ còn lại bắt đầu bằng /pr/." },
      { id: "g8_adv_u6_q3", type: "fill", prompt: "Điền từ có nghĩa là 'tự lập, độc lập': ind_p_ndent (gõ cả từ)", answer: "independent", explanation: "'independent' là độc lập, tự lập." },
      { id: "g8_adv_u6_q4", type: "mcq", prompt: "Lương thực chính hàng ngày của một quốc gia gọi là:", options: ["staple food", "native art", "cuisine", "greeting"], answer: "staple food", explanation: "'staple food' là lương thực chính." },
      { id: "g8_adv_u6_q5", type: "fill", prompt: "Hoàn thành câu: We should _____ traditional folk games so they won't disappear. (hồi sinh)", answer: "revive", explanation: "'revive' là hồi sinh, khôi phục lại." }
    ]
  }
);

// === ĐỢT 2: LỚP 8 - UNIT 7 ĐẾN UNIT 12 ===
window.ENGLISH_DATA[8].global.units.push(
  {
    id: "unit7",
    title: "Unit 7: Environmental Protection",
    description: "Bảo vệ môi trường (carbon footprint, endangered species, ecosystem) và Câu phức với mệnh đề trạng ngữ chỉ thời gian.",
    vocab: [
      { word: "carbon footprint", pos: "cụm danh từ", ipa: "/ˌkɑːbən ˈfʊtprɪnt/", meaning: "dấu chân các-bon (lượng khí thải CO2)", example: "Cycling helps reduce our carbon footprint.", exampleVi: "Đạp xe giúp giảm lượng khí thải các-bon." },
      { word: "endangered species", pos: "cụm danh từ", ipa: "/ɪnˈdeɪndʒəd ˈspiːʃiːz/", meaning: "các loài có nguy cơ tuyệt chủng", example: "Pandas are an endangered species.", exampleVi: "Gấu trúc là loài có nguy cơ tuyệt chủng." },
      { word: "ecosystem", pos: "danh từ", ipa: "/ˈiːkəʊsɪstəm/", meaning: "hệ sinh thái", example: "Pollution harms the marine ecosystem.", exampleVi: "Ô nhiễm gây hại cho hệ sinh thái biển." },
      { word: "single-use", pos: "tính từ", ipa: "/ˌsɪŋɡl ˈjuːs/", meaning: "dùng một lần", example: "Avoid single-use plastic products.", exampleVi: "Hãy tránh các sản phẩm nhựa dùng một lần." },
      { word: "habitat", pos: "danh từ", ipa: "/ˈhæbɪtæt/", meaning: "môi trường sống (của động thực vật)", example: "Deforestation destroys animal habitats.", exampleVi: "Nạn phá rừng phá hủy môi trường sống của động vật." },
      { word: "extinction", pos: "danh từ", ipa: "/ɪkˈstɪŋkʃn/", meaning: "sự tuyệt chủng", example: "Many species are facing extinction.", exampleVi: "Nhiều loài đang đối mặt với sự tuyệt chủng." }
    ],
    grammar: [
      {
        title: "Câu phức với Mệnh đề trạng ngữ chỉ thời gian (before, after, when, while, until, as soon as)",
        explanation: "Dùng để nối 2 hành động xảy ra theo trình tự thời gian:\n- when / as soon as (khi / ngay khi)\n- before (trước khi) / after (sau khi)\n- until / till (cho đến khi)\n- while (trong khi)",
        formula: "[Before / After / When / As soon as / Until] + S + V(HTĐ), S + will + V(nguyên mẫu).",
        examples: ["As soon as I get home, I will turn off the lights.", "Don't throw rubbish until you find a bin."],
        mistakeWarning: "Lỗi sai kinh điển: Dùng 'will' trong mệnh đề thời gian ('When I will arrive...' -> SAI! Mệnh đề sau when/before/after/as soon as/until LUÔN chia Hiện tại đơn, KHÔNG dùng 'will'!)."
      },
      {
        title: "Từ 'species' (loài) có dạng số ít và số nhiều GIỐNG NHAU",
        explanation: "1 loài: a species | nhiều loài: many species (KHÔNG thêm 'es' hay bỏ 's').",
        formula: "an endangered species | many endangered species",
        examples: ["Saola is a rare species in Viet Nam."],
        mistakeWarning: "Không viết 'a specie' (thiếu s)!"
      }
    ],
    practice: [
      { id: "g8_gs_u7_q1", type: "mcq", prompt: "Chọn đáp án đúng: As soon as the rain _____, we will plant trees in the schoolyard.", options: ["will stop", "stops", "stopped", "is stopping"], answer: "stops", explanation: "Trong mệnh đề trạng ngữ chỉ thời gian ('As soon as...'), động từ chia thì Hiện tại đơn -> 'stops'." },
      { id: "g8_gs_u7_q2", type: "mcq", prompt: "Cụm từ 'single-use plastic' có nghĩa là gì?", options: ["nhựa tái chế", "nhựa dùng một lần", "nhựa cao cấp", "nhựa thân thiện"], answer: "nhựa dùng một lần", explanation: "'single-use' nghĩa là chỉ dùng một lần." },
      { id: "g8_gs_u7_q3", type: "fill", prompt: "Điền từ có nghĩa là 'hệ sinh thái': ec_s_stem (gõ cả từ)", answer: "ecosystem", explanation: "'ecosystem' là hệ sinh thái." },
      { id: "g8_gs_u7_q4", type: "mcq", prompt: "Don't leave the room _____ you turn off all the fans.", options: ["while", "until", "as soon as", "after"], answer: "until", explanation: "'until' nghĩa là 'cho đến khi': Đừng rời phòng cho đến khi bạn tắt hết quạt." },
      { id: "g8_gs_u7_q5", type: "fill", prompt: "Hoàn thành câu: Cutting down forests destroys the natural _____ of wild animals. (môi trường sống)", answer: "habitat", acceptableAnswers: ["habitat", "habitats"], explanation: "'habitat' là môi trường sống tự nhiên." }
    ]
  },
  {
    id: "unit8",
    title: "Unit 8: Shopping",
    description: "Mua sắm (open-air market, discount, price tag, bargain), Trạng từ tần suất và Thì Hiện tại đơn mang nghĩa tương lai.",
    vocab: [
      { word: "open-air market", pos: "cụm danh từ", ipa: "/ˌəʊpən ˈeə ˈmɑːkɪt/", meaning: "chợ ngoài trời", example: "We bought fresh fruit at an open-air market.", exampleVi: "Chúng tớ đã mua trái cây tươi ở chợ ngoài trời." },
      { word: "discount", pos: "danh từ", ipa: "/ˈdɪskaʊnt/", meaning: "giảm giá, chiết khấu", example: "There is a 20% discount on all shoes.", exampleVi: "Có giảm giá 20% cho tất cả giày." },
      { word: "price tag", pos: "cụm danh từ", ipa: "/ˈpraɪs tæɡ/", meaning: "nhãn giá (gắn trên sản phẩm)", example: "Look at the price tag before buying.", exampleVi: "Hãy nhìn nhãn giá trước khi mua." },
      { word: "bargain", pos: "động từ / danh từ", ipa: "/ˈbɑːɡən/", meaning: "mặc cả / món hời", example: "You can't bargain at a supermarket.", exampleVi: "Bạn không thể mặc cả ở siêu thị." },
      { word: "home-grown", pos: "tính từ", ipa: "/ˌhəʊm ˈɡrəʊn/", meaning: "tự trồng tại nhà", example: "These vegetables are home-grown.", exampleVi: "Những loại rau này là rau tự trồng ở nhà." },
      { word: "browse", pos: "động từ", ipa: "/braʊz/", meaning: "xem qua (hàng hóa)", example: "She spent an hour browsing in the mall.", exampleVi: "Cô ấy dành một tiếng đi xem đồ ở trung tâm thương mại." }
    ],
    grammar: [
      {
        title: "Thì Hiện tại đơn mang nghĩa tương lai (Thời gian biểu / Lịch trình cố định)",
        explanation: "Dùng cho giờ mở cửa/đóng cửa cửa hàng, lịch tàu xe, lịch phát sóng trong tương lai.",
        formula: "The shopping mall / The train / The sale + V-s/es + [giờ / ngày].",
        examples: ["The supermarket opens at 8 a.m. tomorrow.", "The sale ends next Sunday."],
        mistakeWarning: "Dù có 'tomorrow' hay 'next Sunday', nếu là lịch trình cố định của cửa hàng/tàu xe thì chia Hiện tại đơn ('opens', 'ends'), KHÔNG dùng 'will'!"
      },
      {
        title: "Phân biệt 'on sale' (đang giảm giá) và 'for sale' (để bán)",
        explanation: "- on sale: đang được bán giảm giá (This jacket is on sale - 50% off).\n- for sale: để bán (This house is for sale).",
        formula: "on sale (giảm giá) | for sale (để bán)",
        examples: ["These sneakers are on sale today."],
        mistakeWarning: "Không nhầm 'bargain' (mặc cả - động từ) với 'fixed price' (giá niêm yết cố định)."
      }
    ],
    practice: [
      { id: "g8_gs_u8_q1", type: "mcq", prompt: "The summer sale at this shopping centre _____ at 9 a.m. tomorrow.", options: ["will start", "starts", "starting", "started"], answer: "starts", explanation: "Lịch trình cố định (giờ mở bán) dùng thì Hiện tại đơn mang nghĩa tương lai -> 'starts'." },
      { id: "g8_gs_u8_q2", type: "mcq", prompt: "At a supermarket, all items have a fixed price, so you cannot _____.", options: ["browse", "bargain", "discount", "sell"], answer: "bargain", explanation: "'bargain' nghĩa là mặc cả/trả giá." },
      { id: "g8_gs_u8_q3", type: "fill", prompt: "Điền từ có nghĩa là 'giảm giá': d_sc_unt (gõ cả từ)", answer: "discount", explanation: "'discount' là sự giảm giá." },
      { id: "g8_gs_u8_q4", type: "mcq", prompt: "Cụm từ 'price tag' có nghĩa là gì?", options: ["hóa đơn", "nhãn giá", "túi mua sắm", "phiếu giảm giá"], answer: "nhãn giá", explanation: "'price tag' là nhãn ghi giá tiền." },
      { id: "g8_gs_u8_q5", type: "fill", prompt: "Hoàn thành câu: My grandma sells _____ vegetables at the local market. (tự trồng ở nhà)", answer: "home-grown", explanation: "'home-grown' là tự trồng tại nhà." }
    ]
  },
  {
    id: "unit9",
    title: "Unit 9: Natural Disasters",
    description: "Thảm họa thiên nhiên (earthquake, volcanic eruption, tornado, landslide) và Thì Quá khứ tiếp diễn (Past Continuous).",
    vocab: [
      { word: "earthquake", pos: "danh từ", ipa: "/ˈɜːθkweɪk/", meaning: "trận động đất", example: "The earthquake shook the whole city.", exampleVi: "Trận động đất làm rung chuyển cả thành phố." },
      { word: "volcanic eruption", pos: "cụm danh từ", ipa: "/vɒlˈkænɪk ɪˈrʌpʃn/", meaning: "vụ phun trào núi lửa", example: "The volcanic eruption sent ash into the sky.", exampleVi: "Vụ phun trào núi lửa bắn tro bụi lên bầu trời." },
      { word: "tornado", pos: "danh từ", ipa: "/tɔːˈneɪdəʊ/", meaning: "lốc xoáy", example: "A tornado destroyed several houses.", exampleVi: "Một cơn lốc xoáy đã phá hủy nhiều ngôi nhà." },
      { word: "landslide", pos: "danh từ", ipa: "/ˈlændslaɪd/", meaning: "sạt lở đất", example: "Heavy rain caused a landslide in the mountains.", exampleVi: "Mưa lớn gây ra sạt lở đất ở vùng núi." },
      { word: "rescue worker", pos: "cụm danh từ", ipa: "/ˈreskjuː ˈwɜːkə(r)/", meaning: "nhân viên cứu hộ", example: "Rescue workers helped the victims.", exampleVi: "Nhân viên cứu hộ đã giúp đỡ các nạn nhân." },
      { word: "emergency kit", pos: "cụm danh từ", ipa: "/ɪˈmɜːdʒənsi kɪt/", meaning: "bộ đồ dùng khẩn cấp", example: "Prepare an emergency kit before a storm.", exampleVi: "Hãy chuẩn bị bộ đồ khẩn cấp trước bão." }
    ],
    grammar: [
      {
        title: "Thì Quá khứ tiếp diễn (Past Continuous): S + was/were + V-ing",
        explanation: "1. Hành động đang xảy ra tại một thời điểm xác định trong quá khứ (at 8 p.m. yesterday).\n2. Hành động đang xảy ra (Past Continuous) thì hành động khác xen vào (Past Simple) với 'when' hoặc 'while'.",
        formula: "S + was/were + V-ing + when + S + V-ed/V2.\nWhile + S + was/were + V-ing, S + V-ed/V2.",
        examples: ["We were watching TV when the earthquake started.", "What were you doing at 7 p.m. last night?"],
        mistakeWarning: "Nhớ: Hành động ĐANG diễn ra (dài) chia 'was/were + V-ing'; hành động XEN VÀO (ngắn) chia Quá khứ đơn 'V-ed/V2'!"
      },
      {
        title: "Phân biệt 'damage' (làm hư hại) và 'destroy' (phá hủy hoàn toàn)",
        explanation: "Both are regular verbs: damaged / destroyed.",
        formula: "cause damage to + N | destroy + N",
        examples: ["The storm damaged the roof of our house."],
        mistakeWarning: "Không thêm 's' vào danh từ 'damage' (thiệt hại)!"
      }
    ],
    practice: [
      { id: "g8_gs_u9_q1", type: "mcq", prompt: "When the landslide happened, the villagers _____ in their houses.", options: ["sleep", "slept", "were sleeping", "are sleeping"], answer: "were sleeping", explanation: "Hành động đang diễn ra ('đang ngủ') khi sự việc khác xen vào ('happened') -> dùng Quá khứ tiếp diễn 'were sleeping'." },
      { id: "g8_gs_u9_q2", type: "mcq", prompt: "While my mum _____ dinner, the lights suddenly went out.", options: ["cooked", "was cooking", "is cooking", "cooks"], answer: "was cooking", explanation: "Sau 'While' diễn tả hành động đang kéo dài trong quá khứ -> 'was cooking'." },
      { id: "g8_gs_u9_q3", type: "fill", prompt: "Điền từ có nghĩa là 'trận động đất': e_rthqu_ke (gõ cả từ)", answer: "earthquake", explanation: "'earthquake' là trận động đất." },
      { id: "g8_gs_u9_q4", type: "mcq", prompt: "Thảm họa nào xảy ra khi đất đá trên sườn đồi bị sụt xuống sau mưa lớn?", options: ["tornado", "earthquake", "landslide", "volcanic eruption"], answer: "landslide", explanation: "'landslide' là sạt lở đất." },
      { id: "g8_gs_u9_q5", type: "fill", prompt: "Hoàn thành câu: Every family should prepare an _____ kit for storms. (khẩn cấp)", answer: "emergency", explanation: "'emergency kit' là bộ đồ dùng khẩn cấp." }
    ]
  },
  {
    id: "unit10",
    title: "Unit 10: Communication in the Future",
    description: "Giao tiếp tương lai (telepathy, hologram, video conference), Giới từ chỉ thời gian & nơi chốn (in/on/at/by/for) và Đại từ sở hữu.",
    vocab: [
      { word: "telepathy", pos: "danh từ", ipa: "/təˈlepəθi/", meaning: "thần giao cách cảm", example: "People might communicate by telepathy.", exampleVi: "Con người có thể giao tiếp bằng thần giao cách cảm." },
      { word: "holography", pos: "danh từ", ipa: "/hɒˈlɒɡrəfi/", meaning: "công nghệ hình ảnh 3D nổi (hologram)", example: "Holography allows us to see 3D images.", exampleVi: "Công nghệ holography cho phép chúng ta thấy ảnh 3D." },
      { word: "video conference", pos: "cụm danh từ", ipa: "/ˈvɪdiəʊ ˈkɒnfərəns/", meaning: "hội nghị truyền hình trực tuyến", example: "We had a video conference with partners.", exampleVi: "Chúng tôi đã họp trực tuyến với đối tác." },
      { word: "voice message", pos: "cụm danh từ", ipa: "/ˈvɔɪs mesɪdʒ/", meaning: "tin nhắn thoại", example: "She sent me a voice message.", exampleVi: "Cô ấy gửi cho tớ một tin nhắn thoại." },
      { word: "language barrier", pos: "cụm danh từ", ipa: "/ˈlæŋɡwɪdʒ ˈbæriə(r)/", meaning: "rào cản ngôn ngữ", example: "Translation apps remove language barriers.", exampleVi: "Ứng dụng dịch thuật xóa bỏ rào cản ngôn ngữ." },
      { word: "social network", pos: "cụm danh từ", ipa: "/ˌsəʊʃl ˈnetwɜːk/", meaning: "mạng xã hội", example: "Teenagers use social networks every day.", exampleVi: "Tuổi teen dùng mạng xã hội mỗi ngày." }
    ],
    grammar: [
      {
        title: "Giới từ chỉ thời gian: 'in' (trong bao lâu nữa), 'for' (trong khoảng), 'by' (trước mốc)",
        explanation: "- 'in + [khoảng thời gian]': trong ... nữa (in 10 years, in 5 minutes).\n- 'for + [khoảng thời gian]': kéo dài bao lâu (for 2 hours).\n- 'by + [mốc thời gian]': trước/tính đến lúc (by 2050, by Monday).",
        formula: "in 20 years (20 năm nữa) | for 2 hours (suốt 2 tiếng) | by 2050 (trước năm 2050)",
        examples: ["We will have a meeting for 30 minutes.", "In 10 years, people will use holography."],
        mistakeWarning: "Phân biệt: 'in 2 hours' (2 tiếng nữa mới bắt đầu) >< 'for 2 hours' (kéo dài suốt 2 tiếng)!"
      },
      {
        title: "Đại từ sở hữu đứng sau 'of': 'a friend of mine'",
        explanation: "Thay vì nói 'one of my friends', tiếng Anh hay dùng 'a friend of mine / yours / hers'.",
        formula: "a + [danh từ] + of + [mine / yours / his / hers / ours / theirs]",
        examples: ["He is a classmate of mine."],
        mistakeWarning: "Không viết 'a friend of me' hay 'a friend of my' -> SAI! Phải là 'a friend of mine'."
      }
    ],
    practice: [
      { id: "g8_gs_u10_q1", type: "mcq", prompt: "Chọn đáp án đúng: Lan is a close friend of _____.", options: ["I", "my", "me", "mine"], answer: "mine", explanation: "Cấu trúc sở hữu kép là 'a friend of mine' (một người bạn của tôi)." },
      { id: "g8_gs_u10_q2", type: "mcq", prompt: "We waited at the video conference room _____ 20 minutes before it started.", options: ["in", "for", "by", "at"], answer: "for", explanation: "Chỉ khoảng thời gian kéo dài của hành động ('suốt 20 phút') -> dùng 'for'." },
      { id: "g8_gs_u10_q3", type: "fill", prompt: "Điền từ có nghĩa là 'thần giao cách cảm': t_l_p_thy (gõ cả từ)", answer: "telepathy", explanation: "'telepathy' là thần giao cách cảm." },
      { id: "g8_gs_u10_q4", type: "mcq", prompt: "_____ 2050, translation machines will completely remove language barriers.", options: ["For", "On", "By", "At"], answer: "By", explanation: "'By 2050' nghĩa là trước/tính đến năm 2050." },
      { id: "g8_gs_u10_q5", type: "fill", prompt: "Hoàn thành câu: Translation apps help us overcome _____ barriers. (ngôn ngữ)", answer: "language", explanation: "'language barriers' là rào cản ngôn ngữ." }
    ]
  },
  {
    id: "unit11",
    title: "Unit 11: Science and Technology",
    description: "Khoa học công nghệ (face recognition, eye-tracking, robot teacher) và Câu tường thuật (Reported speech: statements).",
    vocab: [
      { word: "face recognition", pos: "cụm danh từ", ipa: "/feɪs ˌrekəɡˈnɪʃn/", meaning: "nhận diện khuôn mặt", example: "Our school uses face recognition to check attendance.", exampleVi: "Trường tớ dùng nhận diện khuôn mặt để điểm danh." },
      { word: "eye-tracking", pos: "danh từ", ipa: "/ˈaɪ trækɪŋ/", meaning: "theo dõi ánh mắt", example: "Eye-tracking technology checks if students are focused.", exampleVi: "Công nghệ theo dõi mắt kiểm tra xem học sinh có tập trung không." },
      { word: "attendance", pos: "danh từ", ipa: "/əˈtendəns/", meaning: "sự có mặt, điểm danh", example: "The teacher checks attendance every morning.", exampleVi: "Cô giáo điểm danh mỗi sáng." },
      { word: "breakout room", pos: "cụm danh từ", ipa: "/ˈbreɪkaʊt ruːm/", meaning: "phòng học nhóm nhỏ (trực tuyến)", example: "We discussed in breakout rooms on Zoom.", exampleVi: "Chúng tớ thảo luận trong các phòng chia nhóm." },
      { word: "invent", pos: "động từ", ipa: "/ɪnˈvent/", meaning: "phát minh", example: "Alexander Graham Bell invented the telephone.", exampleVi: "Alexander Graham Bell đã phát minh ra điện thoại." },
      { word: "experiment", pos: "danh từ", ipa: "/ɪkˈsperɪmənt/", meaning: "thí nghiệm", example: "Scientists carry out experiments in the lab.", exampleVi: "Các nhà khoa học tiến hành thí nghiệm trong phòng lab." }
    ],
    grammar: [
      {
        title: "Câu tường thuật câu trần thuật (Reported Speech: Statements)",
        explanation: "Khi thuật lại lời nói ở quá khứ ('He said (that)...' / 'She told me (that)...'), ta phải:\n1. Lùi thì động từ: Hiện tại đơn -> Quá khứ đơn (am/is -> was, are -> were, V -> V-ed/V2, can -> could, will -> would).\n2. Đổi đại từ (I -> he/she, we -> they, my -> his/her).\n3. Đổi trạng từ thời gian/nơi chốn (now -> then, today -> that day, here -> there, tomorrow -> the next day).",
        formula: "S + said (that) / told + O + (that) + S + V(lùi thì).",
        examples: ["'I like robots.' -> Nam said (that) he liked robots.", "'We will invent a new app tomorrow.' -> They said they would invent a new app the next day."],
        mistakeWarning: "Phân biệt 'said' và 'told': 'said' KHÔNG có tân ngữ trực tiếp (said that...), còn 'told' BẮT BUỘC có người nghe (told me that...)!"
      },
      {
        title: "Phân biệt 'invent' (phát minh cái chưa từng có) và 'discover' (khám phá cái có sẵn)",
        explanation: "invent the telephone / computer | discover a new planet / cure.",
        formula: "invent (tạo ra cái mới) | discover (tìm ra cái có sẵn)",
        examples: ["Scientists discovered a new species."],
        mistakeWarning: "Không nhầm lẫn hai động từ này trong bài đọc hiểu!"
      }
    ],
    practice: [
      { id: "g8_gs_u11_q1", type: "mcq", prompt: "Chuyển sang câu tường thuật: 'I am doing a science experiment now,' Lan said.", options: ["Lan said she is doing a science experiment now.", "Lan said she was doing a science experiment then.", "Lan told she was doing a science experiment then.", "Lan said me she was doing a science experiment then."], answer: "Lan said she was doing a science experiment then.", explanation: "Lùi thì 'am doing' -> 'was doing', đổi 'I' -> 'she', 'now' -> 'then', và 'said' không có tân ngữ." },
      { id: "g8_gs_u11_q2", type: "mcq", prompt: "Chọn đáp án đúng: My teacher _____ us that we would have a lab test the next day.", options: ["said", "told", "spoke", "talked"], answer: "told", explanation: "Phía sau có tân ngữ chỉ người nghe ('us') -> dùng 'told'." },
      { id: "g8_gs_u11_q3", type: "fill", prompt: "Điền từ có nghĩa là 'sự điểm danh / có mặt': att_nd_nce (gõ cả từ)", answer: "attendance", explanation: "'attendance' là sự có mặt / điểm danh." },
      { id: "g8_gs_u11_q4", type: "mcq", prompt: "Who _____ the light bulb? — Thomas Edison.", options: ["discovered", "invented", "explored", "found"], answer: "invented", explanation: "Bóng đèn là vật do con người tạo ra -> dùng 'invented' (phát minh)." },
      { id: "g8_gs_u11_q5", type: "fill", prompt: "Chuyển từ trong ngoặc: 'We will visit the museum tomorrow,' they said. -> They said they _____ visit the museum the next day.", answer: "would", explanation: "Trong câu tường thuật, 'will' lùi thì thành 'would'." }
    ]
  },
  {
    id: "unit12",
    title: "Unit 12: Life on Other Planets",
    description: "Vũ trụ và sự sống ngoài hành tinh (alien, galaxy, gravity, crater) và Câu tường thuật câu hỏi (Reported speech: questions).",
    vocab: [
      { word: "galaxy", pos: "danh từ", ipa: "/ˈɡæləksi/", meaning: "thiên hà", example: "Our solar system is in the Milky Way galaxy.", exampleVi: "Hệ Mặt Trời của chúng ta nằm trong thiên hà Ngân Hà." },
      { word: "gravity", pos: "danh từ", ipa: "/ˈɡrævəti/", meaning: "trọng lực", example: "There is zero gravity in space.", exampleVi: "Trong vũ trụ không có trọng lực." },
      { word: "crater", pos: "danh từ", ipa: "/ˈkreɪtə(r)/", meaning: "miệng hố (trên Mặt Trăng/sao Hỏa)", example: "The Moon's surface has many craters.", exampleVi: "Bề mặt Mặt Trăng có nhiều hố thiên thạch." },
      { word: "alien", pos: "danh từ", ipa: "/ˈeɪliən/", meaning: "người ngoài hành tinh", example: "Do you believe aliens exist?", exampleVi: "Bạn có tin người ngoài hành tinh tồn tại không?" },
      { word: "telescope", pos: "danh từ", ipa: "/ˈtelɪskəʊp/", meaning: "kính thiên văn", example: "We look at the stars through a telescope.", exampleVi: "Chúng tớ ngắm các vì sao qua kính thiên văn." },
      { word: "habitable", pos: "tính từ", ipa: "/ˈhæbɪtəbl/", meaning: "có thể sinh sống được", example: "Scientists are looking for habitable planets.", exampleVi: "Các nhà khoa học đang tìm các hành tinh có thể sống được." }
    ],
    grammar: [
      {
        title: "Câu tường thuật câu hỏi (Reported Speech: Questions)",
        explanation: "1. Câu hỏi Wh- (What, Where, When...): S + asked (+ O) + Wh-word + S + V(lùi thì).\n2. Câu hỏi Yes/No: S + asked (+ O) + if / whether + S + V(lùi thì).\nLưu ý QUAN TRỌNG: Đưa câu hỏi về trật tự câu trần thuật (Chủ ngữ đứng trước Động từ), bỏ trợ động từ do/does/did và bỏ dấu chấm hỏi (?)!",
        formula: "S + asked (O) + [Wh- / if / whether] + S + V(lùi thì).",
        examples: ["'Where do aliens live?' -> He asked me where aliens lived.", "'Is there water on Mars?' -> She asked if there was water on Mars."],
        mistakeWarning: "Lỗi sai hay gặp nhất: Vẫn đảo ngữ trong câu tường thuật ('He asked me where did aliens live?' -> SAI! Phải là '...where aliens lived.')."
      },
      {
        title: "Tên các hành tinh viết hoa và KHÔNG có 'the': Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune",
        explanation: "Riêng 'the Earth' (khi chỉ Trái Đất nói chung) có thể dùng 'the', còn các hành tinh khác như Mars, Venus, Jupiter không dùng 'the'.",
        formula: "on Mars | on Venus | on the Moon",
        examples: ["Could humans live on Mars?"],
        mistakeWarning: "Dùng giới từ 'on' cho bề mặt hành tinh ('on Mars', 'on Earth')."
      }
    ],
    practice: [
      { id: "g8_gs_u12_q1", type: "mcq", prompt: "Chuyển sang câu tường thuật: 'Can humans live on Mars?' Mai asked.", options: ["Mai asked if could humans live on Mars.", "Mai asked if humans could live on Mars.", "Mai asked whether humans can live on Mars.", "Mai asked that humans could live on Mars."], answer: "Mai asked if humans could live on Mars.", explanation: "Câu hỏi Yes/No dùng 'if/whether', không đảo ngữ ('humans could live'), và lùi 'can' -> 'could'." },
      { id: "g8_gs_u12_q2", type: "mcq", prompt: "He asked me what _____ through the telescope.", options: ["did I see", "I saw", "was I see", "do I see"], answer: "I saw", explanation: "Câu tường thuật câu hỏi Wh- không đảo ngữ và bỏ 'did', lùi 'see' -> 'saw'." },
      { id: "g8_gs_u12_q3", type: "fill", prompt: "Điền từ có nghĩa là 'trọng lực': gr_v_ty (gõ cả từ)", answer: "gravity", explanation: "'gravity' là trọng lực." },
      { id: "g8_gs_u12_q4", type: "mcq", prompt: "Dụng cụ nào giúp các nhà thiên văn học quan sát các ngôi sao ở xa?", options: ["crater", "galaxy", "telescope", "alien"], answer: "telescope", explanation: "'telescope' là kính thiên văn." },
      { id: "g8_gs_u12_q5", type: "fill", prompt: "Hoàn thành câu: Earth is the only _____ planet we know so far. (có thể sinh sống được)", answer: "habitable", explanation: "'habitable' là có thể sinh sống được." }
    ]
  }
);

window.ENGLISH_DATA[8].advanced.units.push(
  {
    id: "unit7",
    title: "Unit 7 (Nâng cao): PET - Phát âm /bl/ vs /kl/ & Mệnh đề thời gian nâng cao",
    description: "Phân biệt cụm âm /bl/ và /kl/, phối hợp thì với 'since / by the time / while' và từ vựng môi trường chuẩn PET.",
    vocab: [
      { word: "biodiversity", pos: "danh từ", ipa: "/ˌbaɪəʊdaɪˈvɜːsəti/", meaning: "đa dạng sinh học", example: "Forests are crucial for biodiversity.", exampleVi: "Rừng rất quan trọng cho đa dạng sinh học." },
      { word: "contaminate", pos: "động từ", ipa: "/kənˈtæmɪneɪt/", meaning: "làm ô nhiễm, làm nhiễm độc", example: "Factory waste contaminates the river.", exampleVi: "Chất thải nhà máy làm ô nhiễm dòng sông." },
      { word: "conservation", pos: "danh từ", ipa: "/ˌkɒnsəˈveɪʃn/", meaning: "sự bảo tồn (thiên nhiên)", example: "Wildlife conservation needs everyone's effort.", exampleVi: "Bảo tồn động vật hoang dã cần nỗ lực của mọi người." },
      { word: "toxic", pos: "tính từ", ipa: "/ˈtɒksɪk/", meaning: "độc hại", example: "Toxic chemicals kill fish in the lake.", exampleVi: "Hóa chất độc hại giết chết cá trong hồ." },
      { word: "recycle", pos: "động từ", ipa: "/ˌriːˈsaɪkl/", meaning: "tái chế", example: "Recycling reduces landfill waste.", exampleVi: "Tái chế làm giảm rác thải bãi chôn lấp." },
      { word: "harmful", pos: "tính từ", ipa: "/ˈhɑːmfl/", meaning: "có hại", example: "Plastic bags are harmful to sea turtles.", exampleVi: "Túi ni-lông có hại cho rùa biển." }
    ],
    grammar: [
      {
        title: "Cụm tính từ 'be harmful to' (có hại cho) và 'be aware of' (nhận thức về)",
        explanation: "Air pollution is harmful to our health. People are aware of protecting nature.",
        formula: "be harmful to + N | be aware of + N / V-ing",
        examples: ["Smoking is harmful to your lungs."],
        mistakeWarning: "Không dùng 'harmful for'!"
      },
      {
        title: "Phối hợp thì với 'since' (kể từ khi): Hiện tại hoàn thành + since + Quá khứ đơn",
        explanation: "Hành động kéo dài từ quá khứ đến hiện tại dùng Hiện tại hoàn thành (have/has + V3/ed), mệnh đề sau 'since' chia Quá khứ đơn.",
        formula: "S + have/has + V3/ed + since + S + V-ed/V2.",
        examples: ["Many species have disappeared since the forest was cut down."],
        mistakeWarning: "Sau 'since' là mốc thời gian quá khứ hoặc mệnh đề Quá khứ đơn!"
      }
    ],
    practice: [
      { id: "g8_adv_u7_q1", type: "mcq", prompt: "[PET] Plastic waste is extremely harmful _____ marine life.", options: ["for", "with", "to", "at"], answer: "to", explanation: "Cụm tính từ chuẩn là 'be harmful to' (có hại cho)." },
      { id: "g8_adv_u7_q2", type: "mcq", prompt: "[Phát âm] Chọn từ có cụm phụ âm đầu khác với các từ còn lại:", options: ["[bl]anket", "[bl]ossom", "[cl]ean", "[bl]ue"], answer: "[cl]ean", explanation: "'clean' bắt đầu bằng /kl/, các từ còn lại bắt đầu bằng /bl/." },
      { id: "g8_adv_u7_q3", type: "fill", prompt: "Điền từ có nghĩa là 'làm ô nhiễm, nhiễm độc': c_nt_minate (gõ cả từ)", answer: "contaminate", explanation: "'contaminate' là làm ô nhiễm/nhiễm độc." },
      { id: "g8_adv_u7_q4", type: "mcq", prompt: "The local environment _____ much cleaner since they banned single-use plastic.", options: ["became", "becomes", "has become", "will become"], answer: "has become", explanation: "Có 'since + Quá khứ đơn' -> mệnh đề chính chia Hiện tại hoàn thành 'has become'." },
      { id: "g8_adv_u7_q5", type: "fill", prompt: "Hoàn thành câu: Protecting forests helps maintain _____. (đa dạng sinh học)", answer: "biodiversity", explanation: "'biodiversity' là đa dạng sinh học." }
    ]
  },
  {
    id: "unit8",
    title: "Unit 8 (Nâng cao): PET - Phát âm /sp/ vs /st/ & Shopaholic / Consumer Vocabulary",
    description: "Phân biệt cụm âm /sp/ và /st/, phân biệt 'cost / spend / pay' và bài tập chuẩn PET.",
    vocab: [
      { word: "shopaholic", pos: "danh từ", ipa: "/ˌʃɒpəˈhɒlɪk/", meaning: "người nghiện mua sắm", example: "She is a shopaholic who buys clothes every day.", exampleVi: "Cô ấy là người nghiện mua sắm, ngày nào cũng mua quần áo." },
      { word: "consumer", pos: "danh từ", ipa: "/kənˈsjuːmə(r)/", meaning: "người tiêu dùng", example: "Consumers often compare prices online.", exampleVi: "Người tiêu dùng thường so sánh giá trên mạng." },
      { word: "receipt", pos: "danh từ", ipa: "/rɪˈsiːt/", meaning: "hóa đơn / biên lai", example: "Keep the receipt in case you want to return it.", exampleVi: "Hãy giữ hóa đơn phòng khi bạn muốn đổi trả." },
      { word: "refund", pos: "danh từ / động từ", ipa: "/ˈriːfʌnd/", meaning: "tiền hoàn lại / hoàn tiền", example: "Can I get a refund for this broken watch?", exampleVi: "Tôi có thể được hoàn tiền cho chiếc đồng hồ hỏng này không?" },
      { word: "affordable", pos: "tính từ", ipa: "/əˈfɔːdəbl/", meaning: "giá cả phải chăng", example: "This shop sells goods at affordable prices.", exampleVi: "Cửa hàng này bán đồ với giá cả phải chăng." },
      { word: "browse", pos: "động từ", ipa: "/braʊz/", meaning: "dạo xem hàng", example: "I'm just browsing, thank you.", exampleVi: "Tôi chỉ xem qua thôi, cảm ơn." }
    ],
    grammar: [
      {
        title: "Phát âm âm 'p' câm trong 'receipt' (/rɪˈsiːt/)",
        explanation: "Từ 'receipt' (biên lai) có chữ 'p' bị câm hoàn toàn, đọc là /rɪˈsiːt/!",
        formula: "receipt -> /rɪˈsiːt/ (chữ p câm)",
        examples: ["Here is your receipt."],
        mistakeWarning: "Không đọc là 'ri-xíp-tờ' và cũng không nhầm với 'recipe' (/ˈresəpi/ - công thức nấu ăn)!"
      },
      {
        title: "Phân biệt 'spend' (người tiêu tiền) vs 'cost' (vật tốn bao nhiêu)",
        explanation: "- S(người) + spend + tiền + on + N / V-ing.\n- S(vật) + cost + (người) + tiền.",
        formula: "spend money on sth | sth costs (sb) money",
        examples: ["I spent 200,000 dong on this shirt. = This shirt cost me 200,000 dong."],
        mistakeWarning: "Đừng quên giới từ 'on' sau 'spend money'!"
      }
    ],
    practice: [
      { id: "g8_adv_u8_q1", type: "mcq", prompt: "[PET] She spent too much money _____ designer clothes last month.", options: ["in", "for", "on", "at"], answer: "on", explanation: "Cấu trúc chuẩn là 'spend money on something'." },
      { id: "g8_adv_u8_q2", type: "mcq", prompt: "[Phát âm] Từ nào có chữ 'p' bị câm?", options: ["[p]rice", "sh[op]", "recei[p]t", "s[p]ecial"], answer: "recei[p]t", explanation: "'receipt' đọc là /rɪˈsiːt/, chữ 'p' bị câm." },
      { id: "g8_adv_u8_q3", type: "fill", prompt: "Điền từ có nghĩa là 'người nghiện mua sắm': sh_p_holic (gõ cả từ)", answer: "shopaholic", explanation: "'shopaholic' là người nghiện mua sắm." },
      { id: "g8_adv_u8_q4", type: "mcq", prompt: "Tính từ 'affordable' có nghĩa là gì?", options: ["quá đắt đỏ", "giá cả phải chăng", "hàng giả", "hết hàng"], answer: "giá cả phải chăng", explanation: "'affordable' nghĩa là đủ khả năng chi trả, giá phải chăng." },
      { id: "g8_adv_u8_q5", type: "fill", prompt: "Hoàn thành câu: If the product is faulty, you can ask for a full _____. (tiền hoàn lại)", answer: "refund", explanation: "'refund' là tiền hoàn lại." }
    ]
  },
  {
    id: "unit9",
    title: "Unit 9 (Nâng cao): PET - Trọng âm đuôi '-al' & '-ous' + Past Continuous vs Past Simple",
    description: "Quy tắc trọng âm từ tận cùng '-al' và '-ous' (natural, disastrous, dangerous), cấu trúc bị động quá khứ đơn và từ vựng thiên tai.",
    vocab: [
      { word: "evacuate", pos: "động từ", ipa: "/ɪˈvækjueɪt/", meaning: "sơ tán", example: "Residents were evacuated before the typhoon.", exampleVi: "Người dân đã được sơ tán trước cơn bão." },
      { word: "victim", pos: "danh từ", ipa: "/ˈvɪktɪm/", meaning: "nạn nhân", example: "Volunteers sent food to flood victims.", exampleVi: "Tình nguyện viên gửi đồ ăn cho nạn nhân lũ lụt." },
      { word: "property", pos: "danh từ không đếm được", ipa: "/ˈprɒpəti/", meaning: "tài sản, của cải", example: "The tornado caused severe damage to property.", exampleVi: "Lốc xoáy gây thiệt hại nặng nề về tài sản." },
      { word: "predict", pos: "động từ", ipa: "/prɪˈdɪkt/", meaning: "dự đoán, dự báo", example: "It is hard to predict earthquakes.", exampleVi: "Rất khó để dự báo động đất." },
      { word: "disastrous", pos: "tính từ", ipa: "/dɪˈzɑːstrəs/", meaning: "thảm khốc", example: "The typhoon had disastrous effects.", exampleVi: "Cơn bão đã gây ra những hậu quả thảm khốc." },
      { word: "erupt", pos: "động từ", ipa: "/ɪˈrʌpt/", meaning: "phun trào (núi lửa)", example: "The volcano erupted suddenly.", exampleVi: "Ngọn núi lửa đột ngột phun trào." }
    ],
    grammar: [
      {
        title: "Quy tắc trọng âm từ tận cùng bằng '-al' và '-ous' (Unit 9)",
        explanation: "Từ có 3 âm tiết trở lên tận cùng bằng '-al' hoặc '-ous' thường có trọng âm rơi vào ÂM THỨ 3 TỪ CUỐI LÊN:\n- 'na-tu-ral (âm 1), 'mu-si-cal (âm 1), 'dan-ger-ous (âm 1), 'mar-vel-lous (âm 1).\n- Ngoại lệ hay gặp: di-'sas-trous (âm 2), e-'nor-mous (âm 2).",
        formula: "-al / -ous -> âm 3 từ cuối (ngoại lệ: di'sastrous)",
        examples: ["'natural (âm 1) vs. di'sastrous (âm 2)"],
        mistakeWarning: "Chú ý từ 'disastrous' có 3 âm tiết nhấn âm 2!"
      },
      {
        title: "Thì Quá khứ tiếp diễn cho 2 hành động song song: 'While S1 + was/were V-ing, S2 + was/were V-ing'",
        explanation: "Hai hành động cùng đang diễn ra song song trong quá khứ.",
        formula: "While + Past Continuous, Past Continuous",
        examples: ["While rescue workers were helping victims, volunteers were cooking food."],
        mistakeWarning: "Phân biệt: 2 hành động song song -> cùng dùng Quá khứ tiếp diễn; 1 hành động đang diễn ra bị hành động khác cắt ngang -> dài (V-ing) + ngắn (V-ed/V2)."
      }
    ],
    practice: [
      { id: "g8_adv_u9_q1", type: "mcq", prompt: "[Trọng âm] Chọn từ có trọng âm rơi vào âm tiết thứ 2:", options: ["natural", "dangerous", "property", "disastrous"], answer: "disastrous", explanation: "natural, dangerous, property nhấn âm 1; 'disastrous' nhấn âm 2 (/dɪˈzɑːstrəs/)." },
      { id: "g8_adv_u9_q2", type: "mcq", prompt: "[PET] Before the hurricane hit, thousands of people had to _____ the coastal town.", options: ["erupt", "evacuate", "predict", "damage"], answer: "evacuate", explanation: "'evacuate' nghĩa là sơ tán." },
      { id: "g8_adv_u9_q3", type: "fill", prompt: "Điền từ có nghĩa là 'tài sản, của cải': pr_p_rty (gõ cả từ)", answer: "property", explanation: "'property' là tài sản." },
      { id: "g8_adv_u9_q4", type: "mcq", prompt: "While the storm _____, we _____ inside our house.", options: ["raged / stayed", "was raging / were staying", "raged / were staying", "was raging / stay"], answer: "was raging / were staying", explanation: "Hai hành động kéo dài song song trong quá khứ -> đều chia Quá khứ tiếp diễn." },
      { id: "g8_adv_u9_q5", type: "fill", prompt: "Hoàn thành câu: Scientists still cannot accurately _____ when an earthquake will happen. (dự đoán)", answer: "predict", explanation: "'predict' là dự đoán." }
    ]
  },
  {
    id: "unit10",
    title: "Unit 10 (Nâng cao): PET - Trọng âm đuôi '-ese' & '-ee' + Communication Idioms",
    description: "Quy tắc trọng âm từ tận cùng '-ese' và '-ee' (Vietnamese, trainee, interviewee), và từ vựng giao tiếp chuẩn PET.",
    vocab: [
      { word: "trainee", pos: "danh từ", ipa: "/ˌtreɪˈniː/", meaning: "thực tập sinh, người được đào tạo", example: "The trainee learned how to use the system.", exampleVi: "Thực tập sinh đã học cách sử dụng hệ thống." },
      { word: "interviewee", pos: "danh từ", ipa: "/ˌɪntəvjuːˈiː/", meaning: "người được phỏng vấn", example: "The interviewee answered all questions clearly.", exampleVi: "Người được phỏng vấn trả lời rõ ràng mọi câu hỏi." },
      { word: "non-verbal", pos: "tính từ", ipa: "/ˌnɒn ˈvɜːbl/", meaning: "phi ngôn ngữ (cử chỉ, ánh mắt)", example: "Body language is a form of non-verbal communication.", exampleVi: "Ngôn ngữ cơ thể là một dạng giao tiếp phi ngôn ngữ." },
      { word: "instant", pos: "tính từ", ipa: "/ˈɪnstənt/", meaning: "tức thì, ngay lập tức", example: "Smartphones allow instant messaging.", exampleVi: "Điện thoại thông minh cho phép nhắn tin tức thì." },
      { word: "transmit", pos: "động từ", ipa: "/trænzˈmɪt/", meaning: "truyền tải (tín hiệu, thông tin)", example: "Satellites transmit signals around the world.", exampleVi: "Vệ tinh truyền tải tín hiệu khắp thế giới." },
      { word: "keep in touch", pos: "cụm động từ", ipa: "/kiːp ɪn tʌtʃ/", meaning: "giữ liên lạc", example: "We still keep in touch via email.", exampleVi: "Chúng tớ vẫn giữ liên lạc qua email." }
    ],
    grammar: [
      {
        title: "Quy tắc trọng âm đặc biệt: Đuôi '-ese' và '-ee' NHẬN TRỌNG ÂM Ở CHÍNH NÓ!",
        explanation: "Mọi từ kết thúc bằng '-ese' (Vietnamese, Japanese, Chinese) và '-ee' (trainee, employee, interviewee, agree, degree) đều có trọng âm rơi vào CHÍNH âm tiết cuối đó!",
        formula: "...-ese / ...-ee -> trọng âm rơi vào ÂM CUỐI (ngoại lệ: 'coffee, com'mittee)",
        examples: ["Vietna'mese, trai'nee, inter'viewee"],
        mistakeWarning: "Chú ý 2 ngoại lệ kinh điển của đuôi '-ee' KHÔNG nhấn âm cuối: 'coffee' (/ˈkɒfi/ - âm 1) và 'committee' (/kəˈmɪti/ - âm 2)!"
      },
      {
        title: "Cụm từ 'keep in touch with' (giữ liên lạc với) >< 'lose touch with' (mất liên lạc)",
        explanation: "Sau 'with' là người hoặc phương tiện (via email).",
        formula: "keep in touch with + [someone]",
        examples: ["I keep in touch with my foreign friends."],
        mistakeWarning: "Không viết 'keep touch with' (thiếu 'in')."
      }
    ],
    practice: [
      { id: "g8_adv_u10_q1", type: "mcq", prompt: "[Trọng âm] Chọn từ có trọng âm KHÁC với các từ còn lại:", options: ["trainee", "Japanese", "coffee", "interviewee"], answer: "coffee", explanation: "trainee, Japanese, interviewee nhấn âm cuối (-ee/-ese); riêng 'coffee' là ngoại lệ nhấn âm 1." },
      { id: "g8_adv_u10_q2", type: "mcq", prompt: "[PET] Body language and facial expressions are forms of _____ communication.", options: ["instant", "non-verbal", "social", "holographic"], answer: "non-verbal", explanation: "'non-verbal communication' là giao tiếp phi ngôn ngữ." },
      { id: "g8_adv_u10_q3", type: "fill", prompt: "Điền từ có nghĩa là 'truyền tải': tr_nsm_t (gõ cả từ)", answer: "transmit", explanation: "'transmit' là truyền tải." },
      { id: "g8_adv_u10_q4", type: "mcq", prompt: "Cụm từ 'keep in touch with' có nghĩa là gì?", options: ["mất liên lạc với", "giữ liên lạc với", "gặp mặt trực tiếp", "từ chối nói chuyện"], answer: "giữ liên lạc với", explanation: "'keep in touch with' là giữ liên lạc với ai." },
      { id: "g8_adv_u10_q5", type: "fill", prompt: "Hoàn thành câu: A person who is being interviewed is called an _____. (người được phỏng vấn)", answer: "interviewee", explanation: "'interviewee' là người được phỏng vấn (người phỏng vấn là 'interviewer')." }
    ]
  },
  {
    id: "unit11",
    title: "Unit 11 (Nâng cao): PET - Reported Speech (Modals & Special Cases)",
    description: "Câu tường thuật nâng cao (must -> had to, may -> might, câu có sự thật hiển nhiên không lùi thì) và từ vựng công nghệ.",
    vocab: [
      { word: "biometric", pos: "tính từ", ipa: "/ˌbaɪəʊˈmetrɪk/", meaning: "thuộc sinh trắc học", example: "Face recognition is a biometric technology.", exampleVi: "Nhận diện khuôn mặt là công nghệ sinh trắc học." },
      { word: "artificial intelligence", pos: "cụm danh từ", ipa: "/ˌɑːtɪˈfɪʃl ɪnˈtelɪdʒəns/", meaning: "trí tuệ nhân tạo (AI)", example: "Artificial intelligence is changing education.", exampleVi: "Trí tuệ nhân tạo đang thay đổi giáo dục." },
      { word: "fingerprint", pos: "danh từ", ipa: "/ˈfɪŋɡəprɪnt/", meaning: "dấu vân tay", example: "This phone uses a fingerprint scanner.", exampleVi: "Điện thoại này dùng máy quét dấu vân tay." },
      { word: "feedback", pos: "danh từ không đếm được", ipa: "/ˈfiːdbæk/", meaning: "phản hồi, nhận xét", example: "Robot teachers can give instant feedback.", exampleVi: "Giáo viên rô-bốt có thể đưa ra phản hồi tức thì." },
      { word: "convenience", pos: "danh từ", ipa: "/kənˈviːniəns/", meaning: "sự tiện lợi", example: "Online apps bring great convenience.", exampleVi: "Các ứng dụng trực tuyến mang lại sự tiện lợi lớn." },
      { word: "patent", pos: "danh từ", ipa: "/ˈpætnt/", meaning: "bằng sáng chế", example: "The inventor received a patent for his device.", exampleVi: "Nhà phát minh đã nhận được bằng sáng chế cho thiết bị." }
    ],
    grammar: [
      {
        title: "2 trường hợp đặc biệt trong Câu tường thuật (Reported Speech)",
        explanation: "1. KHÔNG lùi thì khi tường thuật một SỰ THẬT HIỂN NHIÊN / chân lý khoa học (The teacher said the Earth revolves around the Sun).\n2. Động từ khuyết thiếu: must -> had to; may -> might; can -> could; will -> would. (Riêng should, could, would, might GIỮ NGUYÊN).",
        formula: "Sự thật hiển nhiên -> KHÔNG lùi thì | must -> had to | should/could -> giữ nguyên",
        examples: ["The teacher told us that water boils at 100°C.", "He said he had to finish the report that day."],
        mistakeWarning: "Đề PET & thi vào 10 hay bẫy câu chân lý khoa học ('water boils at 100°C') — đừng lùi thành 'boiled' nhé!"
      },
      {
        title: "'feedback' là danh từ không đếm được",
        explanation: "give feedback (KHÔNG viết 'feedbacks' hay 'a feedback').",
        formula: "some feedback / instant feedback",
        examples: ["Students received helpful feedback."],
        mistakeWarning: "Không thêm 's' vào 'feedback'!"
      }
    ],
    practice: [
      { id: "g8_adv_u11_q1", type: "mcq", prompt: "[PET] Our science teacher told us that the Earth _____ around the Sun.", options: ["revolved", "revolves", "had revolved", "would revolve"], answer: "revolves", explanation: "Đây là chân lý khoa học hiển nhiên nên trong câu tường thuật KHÔNG lùi thì -> giữ nguyên 'revolves'." },
      { id: "g8_adv_u11_q2", type: "mcq", prompt: "[Viết lại câu] 'You must submit your project today,' the teacher said to me. -> The teacher told me I _____ submit my project that day.", options: ["must", "had to", "have to", "would"], answer: "had to", explanation: "Trong câu tường thuật, 'must' (bắt buộc) lùi thành 'had to'." },
      { id: "g8_adv_u11_q3", type: "fill", prompt: "Điền từ có nghĩa là 'dấu vân tay': f_ng_rpr_nt (gõ cả từ)", answer: "fingerprint", explanation: "'fingerprint' là dấu vân tay." },
      { id: "g8_adv_u11_q4", type: "mcq", prompt: "[Tìm lỗi sai] 'AI tools can provide students with useful feedbacks immediately.'", options: ["provide", "with", "feedbacks", "immediately"], answer: "feedbacks", explanation: "'feedback' là danh từ không đếm được nên không thêm 's'." },
      { id: "g8_adv_u11_q5", type: "fill", prompt: "Hoàn thành câu: The scientist got a _____ for her new invention. (bằng sáng chế)", answer: "patent", explanation: "'patent' là bằng sáng chế." }
    ]
  },
  {
    id: "unit12",
    title: "Unit 12 (Nâng cao): PET - Reported Questions & Astronomy Vocabulary",
    description: "Luyện chuyên sâu Câu tường thuật câu hỏi (ask/wonder/want to know), từ vựng vũ trụ và tổng ôn Lớp 8.",
    vocab: [
      { word: "astronomer", pos: "danh từ", ipa: "/əˈstrɒnəmə(r)/", meaning: "nhà thiên văn học", example: "Astronomers discovered a new exoplanet.", exampleVi: "Các nhà thiên văn học đã phát hiện một ngoại hành tinh mới." },
      { word: "atmosphere", pos: "danh từ", ipa: "/ˈætməsfɪə(r)/", meaning: "bầu khí quyển", example: "Mars has a very thin atmosphere.", exampleVi: "Sao Hỏa có bầu khí quyển rất mỏng." },
      { word: "orbit", pos: "động từ / danh từ", ipa: "/ˈɔːbɪt/", meaning: "quay quanh quỹ đạo / quỹ đạo", example: "The Moon orbits the Earth.", exampleVi: "Mặt Trăng quay quanh Trái Đất." },
      { word: "spacecraft", pos: "danh từ", ipa: "/ˈspeɪskrɑːft/", meaning: "tàu vũ trụ", example: "The spacecraft landed safely on Mars.", exampleVi: "Tàu vũ trụ đã hạ cánh an toàn trên sao Hỏa." },
      { word: "extraterrestrial", pos: "tính từ", ipa: "/ˌekstrətəˈrestriəl/", meaning: "ngoài Trái Đất", example: "They are searching for extraterrestrial life.", exampleVi: "Họ đang tìm kiếm sự sống ngoài Trái Đất." },
      { word: "explore", pos: "động từ", ipa: "/ɪkˈsplɔː(r)/", meaning: "thám hiểm, khám phá", example: "Humans want to explore distant galaxies.", exampleVi: "Con người muốn thám hiểm các thiên hà xa xôi." }
    ],
    grammar: [
      {
        title: "Động từ tường thuật câu hỏi: 'asked (+ O)', 'wondered', 'wanted to know'",
        explanation: "Chú ý: 'wonder' và 'want to know' KHÔNG có tân ngữ chỉ người ở phía sau (He wondered if..., KHÔNG viết 'He wondered me if...').",
        formula: "S + wondered / wanted to know + [if / whether / Wh-] + S + V(lùi thì).",
        examples: ["She wanted to know how long it took to fly to Mars."],
        mistakeWarning: "Không viết 'She wondered me...'! Chỉ có 'asked + O', còn 'wondered' đứng một mình."
      },
      {
        title: "Biến đổi 'last week / yesterday / ago' trong câu tường thuật",
        explanation: "- yesterday -> the day before / the previous day\n- last week -> the week before / the previous week\n- ago -> before (two days ago -> two days before)",
        formula: "yesterday -> the day before | tomorrow -> the next/following day | ago -> before",
        examples: ["He asked if I had seen the comet the night before."],
        mistakeWarning: "Đừng quên đổi các trạng từ thời gian khi chuyển sang câu tường thuật!"
      }
    ],
    practice: [
      { id: "g8_adv_u12_q1", type: "mcq", prompt: "[PET] She asked me _____ I wanted to become an astronomer.", options: ["that", "what", "whether", "did"], answer: "whether", explanation: "Câu hỏi Yes/No chuyển sang tường thuật dùng 'if' hoặc 'whether'." },
      { id: "g8_adv_u12_q2", type: "mcq", prompt: "[Tìm lỗi sai] 'He wondered me when the spacecraft would land on Mars.'", options: ["wondered me", "when", "would land", "on Mars"], answer: "wondered me", explanation: "Sau 'wonder' không có tân ngữ trực tiếp 'me' -> sửa thành 'asked me' hoặc bỏ 'me'." },
      { id: "g8_adv_u12_q3", type: "fill", prompt: "Điền từ có nghĩa là 'bầu khí quyển': atm_sph_re (gõ cả từ)", answer: "atmosphere", explanation: "'atmosphere' là bầu khí quyển." },
      { id: "g8_adv_u12_q4", type: "mcq", prompt: "'Why did you buy this telescope yesterday?' he asked me. -> He asked me why I _____ that telescope _____.", options: ["bought / yesterday", "had bought / the day before", "did buy / the day before", "bought / the next day"], answer: "had bought / the day before", explanation: "Quá khứ đơn ('did buy') lùi thành Quá khứ hoàn thành ('had bought'), và 'yesterday' đổi thành 'the day before'." },
      { id: "g8_adv_u12_q5", type: "fill", prompt: "Hoàn thành câu: Eight planets _____ the Sun in our solar system. (quay quanh quỹ đạo)", answer: "orbit", explanation: "'orbit' là quay quanh quỹ đạo." }
    ]
  }
);

// Role-play Dialogues for Units 1-3 (Global Success Grade 8)
(function () {
  const dlgMap = {
    unit1: [
      {
        title: "Hội thoại 1: Thời gian rảnh rỗi",
        turns: [
          { speaker: "Tom", role: "A", en: "What do you like doing in your free time, Trang?", vi: "Bạn thích làm gì vào thời gian rảnh thế Trang?", ipa: "/wɒt duː juː laɪk ˈduːɪŋ ɪn jɔːr friː taɪm træŋ/" },
          { speaker: "Trang", role: "B", en: "I am keen on doing DIY and folding origami.", vi: "Mình rất thích tự làm đồ thủ công và gấp giấy origami.", ipa: "/aɪ æm kiːn ɒn ˈduːɪŋ diː aɪ waɪ ænd ˈfəʊldɪŋ ˌɒrɪˈɡɑːmi/" },
          { speaker: "Tom", role: "A", en: "How about hanging out with friends?", vi: "Thế còn đi chơi cùng bạn bè thì sao?", ipa: "/haʊ əˈbaʊt ˈhæŋɪŋ aʊt wɪð frendz/" },
          { speaker: "Trang", role: "B", en: "I love it too! We often go cycling around the lake on weekends.", vi: "Mình cũng thích lắm! Cuối tuần bọn mình hay đạp xe quanh hồ.", ipa: "/aɪ lʌv ɪt tuː wiː ˈɒfn ɡəʊ ˈsaɪklɪŋ əˈraʊnd ðə leɪk ɒn ˈwiːkendz/" }
        ]
      }
    ],
    unit2: [
      {
        title: "Hội thoại 1: Cuộc sống ở nông thôn",
        turns: [
          { speaker: "Mai", role: "A", en: "Have you ever visited the countryside during harvest time?", vi: "Bạn đã bao giờ về thăm nông thôn vào mùa gặt chưa?", ipa: "/hæv juː ˈevər ˈvɪzɪtɪd ðə ˈkʌntrisaɪd ˈdjʊərɪŋ ˈhɑːvɪst taɪm/" },
          { speaker: "Nick", role: "B", en: "Yes! People there are hospitable and the air is much fresher.", vi: "Rồi! Người dân ở đó rất hiếu khách và không khí trong lành hơn nhiều.", ipa: "/jes ˈpiːpl ðeər ɑːr ˈhɒspɪtəbl ænd ði eər ɪz mʌtʃ ˈfreʃər/" },
          { speaker: "Mai", role: "A", en: "What did you enjoy most there?", vi: "Bạn thích điều gì nhất ở đó?", ipa: "/wɒt dɪd juː ɪnˈdʒɔɪ məʊst ðeər/" },
          { speaker: "Nick", role: "B", en: "Flying kites over the golden paddy fields was unforgettable!", vi: "Thả diều trên những cánh đồng lúa chín vàng thật khó quên!", ipa: "/ˈflaɪɪŋ kaɪts ˈəʊvər ðə ˈɡəʊldən ˈpædi fiːldz wɒz ˌʌnfəˈɡetəbl/" }
        ]
      }
    ],
    unit3: [
      {
        title: "Hội thoại 1: Áp lực tuổi teen",
        turns: [
          { speaker: "Minh", role: "A", en: "You seem stressed lately, Ann. Is everything okay?", vi: "Gần đây trông bạn hơi căng thẳng, Ann. Mọi chuyện ổn chứ?", ipa: "/juː siːm strest ˈleɪtli æn ɪz ˈevriθɪŋ əʊˈkeɪ/" },
          { speaker: "Ann", role: "B", en: "I have too much schoolwork and an upcoming maths test.", vi: "Mình có nhiều bài tập quá và sắp có bài kiểm tra Toán.", ipa: "/aɪ hæv tuː mʌtʃ ˈskuːlwɜːk ænd ən ˈʌpkʌmɪŋ mæθs test/" },
          { speaker: "Minh", role: "A", en: "Try making a weekly schedule and taking short breaks.", vi: "Hãy thử lập thời gian biểu tuần và nghỉ giải lao ngắn nhé.", ipa: "/traɪ ˈmeɪkɪŋ ə ˈwiːkli ˈʃedjuːl ænd ˈteɪkɪŋ ʃɔːt breɪks/" },
          { speaker: "Ann", role: "B", en: "Thanks, Minh! Talking to you makes me feel much calmer.", vi: "Cảm ơn Minh! Nói chuyện với bạn giúp mình bình tĩnh hơn nhiều.", ipa: "/θæŋks mɪŋ ˈtɔːkɪŋ tuː juː meɪks miː fiːl mʌtʃ ˈkɑːmər/" }
        ]
      }
    ]
  };
  const g8 = window.ENGLISH_DATA && window.ENGLISH_DATA[8];
  if (!g8) return;
  ["global", "advanced"].forEach((m) => {
    if (g8[m] && Array.isArray(g8[m].units)) {
      g8[m].units.forEach((u) => { if (dlgMap[u.id]) u.dialogues = dlgMap[u.id]; });
    }
  });
})();
