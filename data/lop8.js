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
