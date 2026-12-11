window.ENGLISH_DATA = window.ENGLISH_DATA || {};

window.ENGLISH_DATA[4] = {
  global: {
    units: [
      {
        id: "unit1",
        title: "Unit 1: My friends",
        description: "Tên các quốc gia và mẫu câu hỏi - trả lời bạn đến từ đâu theo SGK Global Success Lớp 4.",
        vocab: [
          {
            word: "Vietnam",
            pos: "danh từ riêng",
            ipa: "/ˌvjetˈnæm/",
            meaning: "nước Việt Nam",
            example: "I'm from Vietnam.",
            exampleVi: "Tớ đến từ Việt Nam."
          },
          {
            word: "Britain",
            pos: "danh từ riêng",
            ipa: "/ˈbrɪtn/",
            meaning: "nước Anh",
            example: "Lucy is from Britain.",
            exampleVi: "Lucy đến từ nước Anh."
          },
          {
            word: "America",
            pos: "danh từ riêng",
            ipa: "/əˈmerɪkə/",
            meaning: "nước Mỹ",
            example: "Ben is from America.",
            exampleVi: "Ben đến từ nước Mỹ."
          },
          {
            word: "Australia",
            pos: "danh từ riêng",
            ipa: "/ɒˈstreɪliə/",
            meaning: "nước Úc",
            example: "She is from Australia.",
            exampleVi: "Cô ấy đến từ nước Úc."
          },
          {
            word: "Singapore",
            pos: "danh từ riêng",
            ipa: "/ˌsɪŋəˈpɔː(r)/",
            meaning: "nước Xin-ga-po",
            example: "He's from Singapore.",
            exampleVi: "Cậu ấy đến từ Xin-ga-po."
          },
          {
            word: "Japan",
            pos: "danh từ riêng",
            ipa: "/dʒəˈpæn/",
            meaning: "nước Nhật Bản",
            example: "Akiko is from Japan.",
            exampleVi: "Akiko đến từ Nhật Bản."
          }
        ],
        grammar: [
          {
            title: "Hỏi và trả lời bạn đến từ đâu: Where are you from?",
            explanation: "Dùng 'Where are you from?' để hỏi người đối diện đến từ nước nào. Khi hỏi về bạn nam/nữ khác, đổi 'are you' thành 'is he/she'.",
            formula: "Where are you from? --> I'm from + [Tên nước].\nWhere is he/she from? --> He's/She's from + [Tên nước].",
            examples: [
              "Where are you from? - I'm from Vietnam.",
              "Where is she from? - She's from Japan."
            ],
            mistakeWarning: "Rất nhiều bạn trả lời thiếu chữ 'from', ví dụ: 'I'm Vietnam'. Nói như vậy là sai nghĩa ('Tôi là Việt Nam')! Bắt buộc phải có 'from' -> 'I'm from Vietnam'."
          },
          {
            title: "Phân biệt động từ tobe: am / is / are",
            explanation: "'I' đi với 'am' (I'm). 'He / She / Tên 1 người' đi với 'is' (He's / She's). 'You / We / They' đi với 'are'.",
            formula: "I -> am | He/She/It -> is | You/We/They -> are",
            examples: [
              "Where is Ben from? - He is from America.",
              "Where are they from? - They are from Britain."
            ],
            mistakeWarning: "Hay nhầm thành 'Where are he from?'. Thấy 'he/she' hoặc tên 1 người (Minh, Lucy) thì phải dùng 'is' nhé!"
          }
        ],
        practice: [
          {
            id: "g4_gs_u1_q1",
            type: "mcq",
            prompt: "Chọn câu trả lời đúng cho câu hỏi: 'Where are you from?'",
            options: [
              "I'm Vietnam.",
              "I'm from Vietnam.",
              "He's from Vietnam.",
              "I'm nine years old."
            ],
            answer: "I'm from Vietnam.",
            explanation: "Trả lời quê quán/đất nước phải có giới từ 'from': 'I'm from Vietnam.'."
          },
          {
            id: "g4_gs_u1_q2",
            type: "mcq",
            prompt: "Điền từ đúng: Where _____ Lucy from? - She's from Britain.",
            options: ["am", "are", "is", "do"],
            answer: "is",
            explanation: "'Lucy' là tên 1 người (tương đương 'she') nên dùng động từ tobe 'is'."
          },
          {
            id: "g4_gs_u1_q3",
            type: "fill",
            prompt: "Điền từ để hỏi thích hợp: _____ are they from? - They're from Australia.",
            answer: "Where",
            acceptableAnswers: ["Where", "where"],
            explanation: "Để hỏi 'đến từ đâu', ta dùng từ để hỏi 'Where'."
          },
          {
            id: "g4_gs_u1_q4",
            type: "mcq",
            prompt: "Tên tiếng Anh của 'nước Nhật Bản' là gì?",
            options: ["Britain", "Singapore", "Japan", "America"],
            answer: "Japan",
            explanation: "'Japan' (/dʒəˈpæn/) là nước Nhật Bản."
          },
          {
            id: "g4_gs_u1_q5",
            type: "fill",
            prompt: "Hoàn thành câu: Ben is _____ America. (đến từ)",
            answer: "from",
            explanation: "Cấu trúc 'be from + tên nước' có nghĩa là đến từ nước nào."
          }
        ]
      }
    ]
  },
  advanced: {
    units: [
      {
        id: "unit1",
        title: "Unit 1 (Nâng cao): Movers & IOE - Countries vs. Nationalities",
        description: "Phân biệt Tên nước (Country) và Quốc tịch (Nationality) - bẫy kinh điển trong IOE và Cambridge Movers.",
        vocab: [
          {
            word: "Vietnamese",
            pos: "tính từ / danh từ",
            ipa: "/ˌvjetnəˈmiːz/",
            meaning: "người Việt Nam / thuộc về Việt Nam",
            example: "I am Vietnamese.",
            exampleVi: "Tớ là người Việt Nam."
          },
          {
            word: "British",
            pos: "tính từ",
            ipa: "/ˈbrɪtɪʃ/",
            meaning: "người Anh / thuộc nước Anh",
            example: "My friend is British.",
            exampleVi: "Bạn của tớ là người Anh."
          },
          {
            word: "American",
            pos: "tính từ / danh từ",
            ipa: "/əˈmerɪkən/",
            meaning: "người Mỹ / thuộc nước Mỹ",
            example: "He is an American boy.",
            exampleVi: "Cậu ấy là một cậu bé người Mỹ."
          },
          {
            word: "Australian",
            pos: "tính từ / danh từ",
            ipa: "/ɒˈstreɪliən/",
            meaning: "người Úc / thuộc nước Úc",
            example: "She is Australian.",
            exampleVi: "Cô ấy là người Úc."
          },
          {
            word: "Japanese",
            pos: "tính từ / danh từ",
            ipa: "/ˌdʒæpəˈniːz/",
            meaning: "người Nhật / tiếng Nhật",
            example: "Akiko can speak Japanese.",
            exampleVi: "Akiko có thể nói tiếng Nhật."
          },
          {
            word: "nationality",
            pos: "danh từ",
            ipa: "/ˌnæʃəˈnæləti/",
            meaning: "quốc tịch",
            example: "What nationality are you?",
            exampleVi: "Bạn mang quốc tịch nào?"
          }
        ],
        grammar: [
          {
            title: "Phân biệt: 'be from + Tên nước' vs. 'be + Quốc tịch'",
            explanation: "Khi CÓ chữ 'from', phía sau là TÊN NƯỚC. Khi KHÔNG CÓ chữ 'from', phía sau là QUỐC TỊCH.",
            formula: "I'm from + [Tên nước] (Vietnam)  |  I'm + [Quốc tịch] (Vietnamese)",
            examples: [
              "I'm from Japan. = I'm Japanese.",
              "She's from America. = She's American."
            ],
            mistakeWarning: "Cảnh báo bẫy IOE: Nhiều bạn thấy 'I'm from ___' lại điền 'Vietnamese' là SAI! Có 'from' phải dùng tên nước 'Vietnam'; không có 'from' mới dùng quốc tịch 'Vietnamese'."
          },
          {
            title: "Câu hỏi quốc tịch: What nationality is he/she?",
            explanation: "Ngoài 'Where are you from?', đề nâng cao hay hỏi 'What nationality are you?' hoặc 'What's your nationality?'.",
            formula: "What nationality + is/are + S? --> S + am/is/are + [Quốc tịch].",
            examples: [
              "What nationality is Tom? - He is Australian."
            ],
            mistakeWarning: "Không thêm 'from' khi trả lời câu hỏi 'What nationality...?'."
          }
        ],
        practice: [
          {
            id: "g4_adv_u1_q1",
            type: "mcq",
            prompt: "[IOE] Chọn đáp án đúng: My new pen friend is from _____.",
            options: ["Japanese", "Vietnam", "Vietnamese", "American"],
            answer: "Vietnam",
            explanation: "Sau giới từ 'from' phải là TÊN NƯỚC (Vietnam), không dùng tính từ chỉ quốc tịch (Japanese, Vietnamese, American)."
          },
          {
            id: "g4_adv_u1_q2",
            type: "mcq",
            prompt: "[Movers] What nationality is Lucy? — She is _____.",
            options: ["Britain", "from British", "British", "America"],
            answer: "British",
            explanation: "Câu hỏi quốc tịch (không có 'from') -> trả lời bằng từ chỉ quốc tịch 'British' (người Anh)."
          },
          {
            id: "g4_adv_u1_q3",
            type: "fill",
            prompt: "[IOE] Viết lại câu đồng nghĩa: Akiko is from Japan. -> Akiko is _____.",
            answer: "Japanese",
            explanation: "'be from Japan' đồng nghĩa với 'be Japanese' (là người Nhật)."
          },
          {
            id: "g4_adv_u1_q4",
            type: "mcq",
            prompt: "Chọn từ khác loại (Odd one out):",
            options: ["America", "Australia", "Singapore", "Vietnamese"],
            answer: "Vietnamese",
            explanation: "America, Australia, Singapore là tên quốc gia; còn Vietnamese là quốc tịch/ngôn ngữ."
          },
          {
            id: "g4_adv_u1_q5",
            type: "fill",
            prompt: "Điền 1 từ còn thiếu: What _____ are you? - I'm Australian. (quốc tịch)",
            answer: "nationality",
            explanation: "Mẫu câu hỏi quốc tịch là 'What nationality are you?'."
          }
        ]
      }
    ]
  }
};
