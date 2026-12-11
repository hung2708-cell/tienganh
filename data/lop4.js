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

// === ĐỢT 1: LỚP 4 - UNIT 2 ĐẾN UNIT 10 ===
window.ENGLISH_DATA[4].global.units.push(
  {
    id: "unit2",
    title: "Unit 2: Time and daily routines",
    description: "Hỏi và trả lời giờ giấc ('What time is it?') và các hoạt động hàng ngày.",
    vocab: [
      { word: "o'clock", pos: "trạng từ", ipa: "/əˈklɒk/", meaning: "giờ đúng", example: "It's seven o'clock.", exampleVi: "Bây giờ là bảy giờ đúng." },
      { word: "get up", pos: "cụm động từ", ipa: "/ɡet ʌp/", meaning: "thức dậy", example: "I get up at six o'clock.", exampleVi: "Tớ thức dậy lúc sáu giờ." },
      { word: "have breakfast", pos: "cụm động từ", ipa: "/hæv ˈbrekfəst/", meaning: "ăn sáng", example: "I have breakfast at six thirty.", exampleVi: "Tớ ăn sáng lúc sáu giờ ba mươi." },
      { word: "go to school", pos: "cụm động từ", ipa: "/ɡəʊ tuː skuːl/", meaning: "đi học", example: "I go to school at seven fifteen.", exampleVi: "Tớ đi học lúc bảy giờ mười lăm." },
      { word: "go to bed", pos: "cụm động từ", ipa: "/ɡəʊ tuː bed/", meaning: "đi ngủ", example: "I go to bed at nine thirty.", exampleVi: "Tớ đi ngủ lúc chín giờ rưỡi." },
      { word: "thirty", pos: "số từ", ipa: "/ˈθɜːti/", meaning: "ba mươi (30)", example: "It's six thirty.", exampleVi: "Bây giờ là sáu giờ ba mươi." }
    ],
    grammar: [
      {
        title: "Hỏi giờ: 'What time is it?' và 'What time do you + V?'",
        explanation: "- Hỏi mấy giờ rồi: 'What time is it?' -> 'It's [giờ] [phút] / [giờ] o'clock.'\n- Hỏi bạn làm gì lúc mấy giờ: 'What time do you get up?' -> 'I get up at [giờ].'",
        formula: "What time is it? --> It's [6:30]. | What time do you [V]? --> I [V] at [giờ].",
        examples: ["What time is it? - It's seven fifteen.", "What time do you go to bed? - At nine thirty."],
        mistakeWarning: "Trước giờ cụ thể luôn dùng giới từ 'at' ('at six o'clock'), KHÔNG dùng 'in' hay 'on'!"
      },
      {
        title: "Chỉ dùng 'o'clock' cho giờ đúng",
        explanation: "7:00 -> seven o'clock. Nhưng 7:15 -> seven fifteen (KHÔNG thêm o'clock ở cuối!).",
        formula: "7:00 = seven o'clock | 7:15 = seven fifteen",
        examples: ["It's eight o'clock."],
        mistakeWarning: "Không viết 'It's seven fifteen o'clock'!"
      }
    ],
    practice: [
      { id: "g4_gs_u2_q1", type: "mcq", prompt: "Chọn giới từ đúng: I get up _____ six o'clock every morning.", options: ["in", "on", "at", "to"], answer: "at", explanation: "Trước giờ cụ thể luôn dùng giới từ 'at'." },
      { id: "g4_gs_u2_q2", type: "mcq", prompt: "What time is it? (8:30) — _____", options: ["It's eight thirty o'clock.", "It's eight thirty.", "At eight thirty.", "It's thirty eight."], answer: "It's eight thirty.", explanation: "Giờ lẻ không dùng 'o'clock' -> 'It's eight thirty.'." },
      { id: "g4_gs_u2_q3", type: "fill", prompt: "Điền 1 từ còn thiếu: What _____ do you go to school? - At seven fifteen.", answer: "time", explanation: "Mẫu câu hỏi lúc mấy giờ là 'What time do you...?'." },
      { id: "g4_gs_u2_q4", type: "mcq", prompt: "Cụm từ 'go to bed' có nghĩa là gì?", options: ["thức dậy", "ăn sáng", "đi học", "đi ngủ"], answer: "đi ngủ", explanation: "'go to bed' là đi ngủ." },
      { id: "g4_gs_u2_q5", type: "fill", prompt: "Hoàn thành câu: I have _____ at six thirty. (bữa sáng)", answer: "breakfast", explanation: "'have breakfast' là ăn sáng." }
    ]
  },
  {
    id: "unit3",
    title: "Unit 3: My week",
    description: "Các thứ trong tuần (Monday - Sunday) và mẫu câu hỏi hoạt động theo ngày.",
    vocab: [
      { word: "Monday", pos: "danh từ riêng", ipa: "/ˈmʌndeɪ/", meaning: "thứ Hai", example: "What day is it today? - It's Monday.", exampleVi: "Hôm nay là thứ mấy? - Thứ Hai." },
      { word: "Tuesday", pos: "danh từ riêng", ipa: "/ˈtjuːzdeɪ/", meaning: "thứ Ba", example: "I study at school on Tuesdays.", exampleVi: "Tớ học ở trường vào các ngày thứ Ba." },
      { word: "Wednesday", pos: "danh từ riêng", ipa: "/ˈwenzdeɪ/", meaning: "thứ Tư", example: "On Wednesdays, I listen to music.", exampleVi: "Vào các ngày thứ Tư, tớ nghe nhạc." },
      { word: "Thursday", pos: "danh từ riêng", ipa: "/ˈθɜːzdeɪ/", meaning: "thứ Năm", example: "It's Thursday today.", exampleVi: "Hôm nay là thứ Năm." },
      { word: "Friday", pos: "danh từ riêng", ipa: "/ˈfraɪdeɪ/", meaning: "thứ Sáu", example: "I do housework on Fridays.", exampleVi: "Tớ làm việc nhà vào các ngày thứ Sáu." },
      { word: "weekend", pos: "danh từ", ipa: "/ˌwiːkˈend/", meaning: "cuối tuần (thứ Bảy, Chủ nhật)", example: "What do you do at the weekend?", exampleVi: "Bạn làm gì vào cuối tuần?" }
    ],
    grammar: [
      {
        title: "Hỏi hôm nay thứ mấy: 'What day is it today?'",
        explanation: "Dùng 'What day is it today?' để hỏi thứ. Trả lời: 'It's + [Tên thứ].'.",
        formula: "What day is it today? --> It's Monday / Tuesday...",
        examples: ["What day is it today? - It's Friday."],
        mistakeWarning: "Tên các thứ trong tuần LUÔN phải viết hoa chữ cái đầu (Monday, Tuesday...) và trước các thứ dùng giới từ 'on' ('on Monday', 'on Fridays')."
      },
      {
        title: "Chính tả & phát âm 'Wednesday' (/ˈwenzdeɪ/)",
        explanation: "Chữ 'd' đầu tiên trong 'Wednesday' bị câm! Đọc là /ˈwenzdeɪ/ (2 âm tiết).",
        formula: "Wednesday -> /ˈwenzdeɪ/",
        examples: ["We have English on Wednesdays."],
        mistakeWarning: "Không nhầm 'Tuesday' (thứ Ba) và 'Thursday' (thứ Năm)!"
      }
    ],
    practice: [
      { id: "g4_gs_u3_q1", type: "mcq", prompt: "Chọn giới từ đúng: I go swimming _____ Saturdays.", options: ["in", "at", "on", "to"], answer: "on", explanation: "Trước các thứ trong tuần luôn dùng giới từ 'on'." },
      { id: "g4_gs_u3_q2", type: "mcq", prompt: "What day is it today? — _____", options: ["It's seven o'clock.", "It's Wednesday.", "It's sunny.", "I'm nine."], answer: "It's Wednesday.", explanation: "'What day is it today?' hỏi thứ trong tuần." },
      { id: "g4_gs_u3_q3", type: "fill", prompt: "Điền thứ còn thiếu: Monday, Tuesday, _____, Thursday. (viết hoa chữ đầu)", answer: "Wednesday", explanation: "Sau thứ Ba là thứ Tư ('Wednesday')." },
      { id: "g4_gs_u3_q4", type: "mcq", prompt: "Ngày thứ Năm trong tiếng Anh là gì?", options: ["Tuesday", "Wednesday", "Thursday", "Saturday"], answer: "Thursday", explanation: "'Thursday' là thứ Năm." },
      { id: "g4_gs_u3_q5", type: "fill", prompt: "Hoàn thành câu: What _____ is it today? - It's Friday.", answer: "day", explanation: "Hỏi thứ trong tuần dùng 'What day is it today?'." }
    ]
  },
  {
    id: "unit4",
    title: "Unit 4: My birthday party",
    description: "Các tháng trong năm (January - May...), hỏi sinh nhật và đồ ăn thức uống trong bữa tiệc.",
    vocab: [
      { word: "January", pos: "danh từ riêng", ipa: "/ˈdʒænjuəri/", meaning: "tháng Một", example: "My birthday is in January.", exampleVi: "Sinh nhật của tớ vào tháng Một." },
      { word: "February", pos: "danh từ riêng", ipa: "/ˈfebruəri/", meaning: "tháng Hai", example: "His birthday is in February.", exampleVi: "Sinh nhật cậu ấy vào tháng Hai." },
      { word: "March", pos: "danh từ riêng", ipa: "/mɑːtʃ/", meaning: "tháng Ba", example: "When's your birthday? - It's in March.", exampleVi: "Sinh nhật bạn khi nào? - Vào tháng Ba." },
      { word: "April", pos: "danh từ riêng", ipa: "/ˈeɪprəl/", meaning: "tháng Tư", example: "Her birthday is in April.", exampleVi: "Sinh nhật cô ấy vào tháng Tư." },
      { word: "chips", pos: "danh từ số nhiều", ipa: "/tʃɪps/", meaning: "khoai tây chiên", example: "I want some chips.", exampleVi: "Tớ muốn ăn khoai tây chiên." },
      { word: "grapes", pos: "danh từ số nhiều", ipa: "/ɡreɪps/", meaning: "những quả nho", example: "What do you want to eat? - Grapes, please.", exampleVi: "Bạn muốn ăn gì? - Cho tớ nho nhé." }
    ],
    grammar: [
      {
        title: "Hỏi sinh nhật: 'When's your birthday?'",
        explanation: "Dùng 'When's your birthday?' để hỏi sinh nhật tháng mấy. Trả lời: 'It's in + [Tên tháng].'.",
        formula: "When's your birthday? --> It's in + [January / February / March...].",
        examples: ["When's your birthday? - It's in April."],
        mistakeWarning: "Trước tên tháng (không có ngày cụ thể) luôn dùng giới từ 'in' ('in March'), KHÔNG dùng 'on' hay 'at'! Và tên tháng luôn viết hoa chữ đầu."
      },
      {
        title: "Hỏi muốn ăn/uống gì: 'What do you want to eat/drink?'",
        explanation: "Trả lời: 'I want some + [đồ ăn/đồ uống].'.",
        formula: "What do you want to eat/drink? --> I want some...",
        examples: ["What do you want to drink? - I want some lemonade."],
        mistakeWarning: "Sau 'want' dùng 'to + V' ('want to eat', 'want to drink')."
      }
    ],
    practice: [
      { id: "g4_gs_u4_q1", type: "mcq", prompt: "Chọn giới từ đúng: My birthday is _____ February.", options: ["on", "at", "in", "to"], answer: "in", explanation: "Trước tên tháng đứng một mình luôn dùng giới từ 'in'." },
      { id: "g4_gs_u4_q2", type: "mcq", prompt: "When's your birthday? — _____", options: ["It's Monday.", "It's in March.", "I'm ten.", "It's at seven."], answer: "It's in March.", explanation: "Câu hỏi 'When's your birthday?' trả lời bằng tháng 'It's in March.'." },
      { id: "g4_gs_u4_q3", type: "fill", prompt: "Điền tháng còn thiếu: January, February, _____, April. (viết hoa chữ đầu)", answer: "March", explanation: "Tháng 3 là 'March'." },
      { id: "g4_gs_u4_q4", type: "mcq", prompt: "What do you want to _____? — I want some jam and bread.", options: ["drink", "eat", "swim", "play"], answer: "eat", explanation: "Mứt và bánh mì là đồ ăn nên dùng 'eat'." },
      { id: "g4_gs_u4_q5", type: "fill", prompt: "Hoàn thành câu: _____'s your birthday? - It's in April.", answer: "When", acceptableAnswers: ["When", "when"], explanation: "Hỏi 'khi nào' dùng 'When'." }
    ]
  },
  {
    id: "unit5",
    title: "Unit 5: Things we can do",
    description: "Hỏi và trả lời về khả năng làm gì với 'Can you...?' và 'Can he/she...?'.",
    vocab: [
      { word: "ride a bike", pos: "cụm động từ", ipa: "/raɪd ə baɪk/", meaning: "đi xe đạp", example: "I can ride a bike.", exampleVi: "Tớ biết đi xe đạp." },
      { word: "ride a horse", pos: "cụm động từ", ipa: "/raɪd ə hɔːs/", meaning: "cưỡi ngựa", example: "Can he ride a horse?", exampleVi: "Cậu ấy có biết cưỡi ngựa không?" },
      { word: "play the piano", pos: "cụm động từ", ipa: "/pleɪ ðə piˈænəʊ/", meaning: "chơi đàn pi-a-nô", example: "She can play the piano.", exampleVi: "Cô ấy biết chơi đàn pi-a-nô." },
      { word: "play the guitar", pos: "cụm động từ", ipa: "/pleɪ ðə ɡɪˈtɑː(r)/", meaning: "chơi đàn ghi-ta", example: "Can you play the guitar?", exampleVi: "Bạn có biết chơi đàn ghi-ta không?" },
      { word: "roller skate", pos: "động từ", ipa: "/ˈrəʊlə skeɪt/", meaning: "trượt pa-tanh", example: "I can't roller skate.", exampleVi: "Tớ không biết trượt pa-tanh." },
      { word: "cook", pos: "động từ", ipa: "/kʊk/", meaning: "nấu ăn", example: "My sister can cook very well.", exampleVi: "Chị tớ nấu ăn rất giỏi." }
    ],
    grammar: [
      {
        title: "Hỏi khả năng của bạn và người khác: 'Can you / Can he / Can she...?'",
        explanation: "Đảo 'Can' lên đầu câu. Trả lời: 'Yes, S + can.' hoặc 'No, S + can't.' (có thể thêm 'but...').",
        formula: "Can he/she + V(nguyên mẫu)? --> Yes, he/she can. / No, he/she can't.",
        examples: ["Can she play the piano? - Yes, she can.", "Can he swim? - No, he can't, but he can ride a bike."],
        mistakeWarning: "Sau 'can / can't' động từ luôn nguyên mẫu (KHÔNG thêm 's', 'ing', hay 'to')."
      },
      {
        title: "Chú ý chữ 'the' trước nhạc cụ",
        explanation: "play THE piano, play THE guitar (phải có 'the'). Còn chơi thể thao thì KHÔNG có 'the' (play football).",
        formula: "play the piano / play the guitar",
        examples: ["Nam can play the guitar."],
        mistakeWarning: "Đề thi hay bẫy thiếu 'the' trước 'piano' và 'guitar'!"
      }
    ],
    practice: [
      { id: "g4_gs_u5_q1", type: "mcq", prompt: "Chọn câu đúng ngữ pháp:", options: ["She can plays the piano.", "She can play piano.", "She can play the piano.", "She can to play the piano."], answer: "She can play the piano.", explanation: "Sau 'can' là động từ nguyên mẫu 'play' và trước nhạc cụ có 'the'." },
      { id: "g4_gs_u5_q2", type: "mcq", prompt: "Can your brother ride a horse? — _____", options: ["No, he can.", "No, he can't.", "No, she can't.", "Yes, he does."], answer: "No, he can't.", explanation: "Câu hỏi 'Can your brother...?' trả lời bằng 'Yes, he can.' hoặc 'No, he can't.'." },
      { id: "g4_gs_u5_q3", type: "fill", prompt: "Điền 1 từ còn thiếu: He can _____ a bike. (đi/lái xe đạp)", answer: "ride", explanation: "'ride a bike' là đi xe đạp." },
      { id: "g4_gs_u5_q4", type: "mcq", prompt: "Cụm từ 'roller skate' có nghĩa là gì?", options: ["nấu ăn", "trượt pa-tanh", "chơi ghi-ta", "cưỡi ngựa"], answer: "trượt pa-tanh", explanation: "'roller skate' là trượt pa-tanh." },
      { id: "g4_gs_u5_q5", type: "fill", prompt: "Hoàn thành câu: Can you play _____ guitar?", answer: "the", explanation: "Trước tên nhạc cụ dùng 'the'." }
    ]
  },
  {
    id: "unit6",
    title: "Unit 6: Our school facilities",
    description: "Vị trí trường học (mountains, village, town, city) và cơ sở vật chất của trường.",
    vocab: [
      { word: "mountains", pos: "danh từ số nhiều", ipa: "/ˈmaʊntənz/", meaning: "vùng núi", example: "My school is in the mountains.", exampleVi: "Trường tớ ở vùng núi." },
      { word: "town", pos: "danh từ", ipa: "/taʊn/", meaning: "thị trấn", example: "Her school is in a town.", exampleVi: "Trường của cô ấy ở một thị trấn." },
      { word: "village", pos: "danh từ", ipa: "/ˈvɪlɪdʒ/", meaning: "ngôi làng", example: "Our school is in a village.", exampleVi: "Trường chúng tớ ở một ngôi làng." },
      { word: "buildings", pos: "danh từ số nhiều", ipa: "/ˈbɪldɪŋz/", meaning: "những tòa nhà", example: "There are three buildings at my school.", exampleVi: "Có ba tòa nhà ở trường tớ." },
      { word: "computer room", pos: "cụm danh từ", ipa: "/kəmˈpjuːtə ruːm/", meaning: "phòng tin học", example: "How many computer rooms are there?", exampleVi: "Có bao nhiêu phòng tin học?" },
      { word: "garden", pos: "danh từ", ipa: "/ˈɡɑːdn/", meaning: "vườn trường", example: "There is a nice garden.", exampleVi: "Có một khu vườn xinh đẹp." }
    ],
    grammar: [
      {
        title: "Hỏi vị trí trường học: 'Where's your school?'",
        explanation: "Trả lời: 'It's in the mountains / in the city / in a village / in a town.'.",
        formula: "Where's your school? --> It's in + [the mountains / the city / a village].",
        examples: ["Where's his school? - It's in the mountains."],
        mistakeWarning: "Nhớ dùng 'in the mountains' (có 'the' và 's' ở mountains)!"
      },
      {
        title: "Hỏi số lượng phòng ở trường: 'How many ... are there at your school?'",
        explanation: "Trả lời: 'There is one.' (nếu có 1) hoặc 'There are + [số].' (nếu có từ 2 trở lên).",
        formula: "How many [buildings / gardens] are there? --> There is one. / There are...",
        examples: ["How many playgrounds are there? - There is one."],
        mistakeWarning: "Danh từ sau 'How many' luôn thêm 's'."
      }
    ],
    practice: [
      { id: "g4_gs_u6_q1", type: "mcq", prompt: "Where's your school? — It's _____ the mountains.", options: ["on", "at", "in", "to"], answer: "in", explanation: "Cụm từ đúng là 'in the mountains' (ở vùng núi)." },
      { id: "g4_gs_u6_q2", type: "mcq", prompt: "How many _____ are there at your school? — There are two.", options: ["building", "buildings", "a building", "building's"], answer: "buildings", explanation: "Sau 'How many' dùng danh từ số nhiều 'buildings'." },
      { id: "g4_gs_u6_q3", type: "fill", prompt: "Điền từ có nghĩa là 'thị trấn': t_wn (gõ cả từ)", answer: "town", explanation: "'town' là thị trấn." },
      { id: "g4_gs_u6_q4", type: "mcq", prompt: "How many computer rooms are there? — _____ one.", options: ["There is", "There are", "It are", "They are"], answer: "There is", explanation: "Có 1 phòng ('one') nên trả lời 'There is one.'." },
      { id: "g4_gs_u6_q5", type: "fill", prompt: "Hoàn thành câu: My school is in a quiet _____. (ngôi làng)", answer: "village", explanation: "'village' là ngôi làng." }
    ]
  },
  {
    id: "unit7",
    title: "Unit 7: Our timetables",
    description: "Tên các môn học ở trường và hỏi đáp thời khóa biểu ('What subjects do you have today?').",
    vocab: [
      { word: "Vietnamese", pos: "danh từ riêng", ipa: "/ˌvjetnəˈmiːz/", meaning: "môn Tiếng Việt", example: "I have Vietnamese today.", exampleVi: "Hôm nay tớ có môn Tiếng Việt." },
      { word: "English", pos: "danh từ riêng", ipa: "/ˈɪŋɡlɪʃ/", meaning: "môn Tiếng Anh", example: "We have English on Mondays and Fridays.", exampleVi: "Chúng tớ có môn Tiếng Anh vào thứ Hai và thứ Sáu." },
      { word: "Maths", pos: "danh từ riêng", ipa: "/mæθs/", meaning: "môn Toán", example: "I have Maths every day.", exampleVi: "Tớ có môn Toán mỗi ngày." },
      { word: "Science", pos: "danh từ riêng", ipa: "/ˈsaɪəns/", meaning: "môn Khoa học", example: "When do you have Science?", exampleVi: "Khi nào bạn có môn Khoa học?" },
      { word: "History and Geography", pos: "cụm danh từ", ipa: "/ˈhɪstri ænd dʒiˈɒɡrəfi/", meaning: "môn Lịch sử và Địa lý", example: "We have History and Geography on Tuesdays.", exampleVi: "Chúng tớ có môn Lịch sử và Địa lý vào thứ Ba." },
      { word: "Music", pos: "danh từ riêng", ipa: "/ˈmjuːzɪk/", meaning: "môn Âm nhạc", example: "I have Music on Wednesdays.", exampleVi: "Tớ có môn Âm nhạc vào thứ Tư." }
    ],
    grammar: [
      {
        title: "Hỏi hôm nay có môn gì: 'What subjects do you have today?'",
        explanation: "Dùng 'have + [tên môn học]' để nói có tiết học môn đó.",
        formula: "What subjects do you have today? --> I have + [Maths, English...].",
        examples: ["What subjects do you have today? - I have Vietnamese and Maths."],
        mistakeWarning: "Tên các môn học luôn viết hoa chữ cái đầu (Maths, Science, English) và 'Maths' luôn có chữ 's' ở cuối!"
      },
      {
        title: "Hỏi lịch học một môn: 'When do you have + [môn]?'",
        explanation: "Trả lời: 'I have it on + [các thứ trong tuần].'.",
        formula: "When do you have [Science]? --> I have it on [Mondays and Thursdays].",
        examples: ["When do you have Music? - I have it on Tuesdays."],
        mistakeWarning: "Thay tên môn học ở câu trả lời bằng 'it' (không dùng 'them' vì tên môn học là số ít)."
      }
    ],
    practice: [
      { id: "g4_gs_u7_q1", type: "mcq", prompt: "What subjects do you have today? — _____", options: ["I have Maths and Art.", "I like Maths.", "On Mondays.", "It's Monday."], answer: "I have Maths and Art.", explanation: "Hỏi hôm nay có môn gì -> trả lời 'I have + tên các môn học.'." },
      { id: "g4_gs_u7_q2", type: "mcq", prompt: "When do you have Science? — I have _____ on Wednesdays.", options: ["them", "it", "they", "him"], answer: "it", explanation: "Thay thế cho 1 môn học ('Science') ta dùng 'it'." },
      { id: "g4_gs_u7_q3", type: "fill", prompt: "Điền tên môn học có nghĩa là 'môn Khoa học': Sc_en_e (viết hoa chữ đầu)", answer: "Science", acceptableAnswers: ["Science", "science"], explanation: "'Science' là môn Khoa học." },
      { id: "g4_gs_u7_q4", type: "mcq", prompt: "Môn 'Lịch sử và Địa lý' trong tiếng Anh là:", options: ["Vietnamese and Maths", "Music and Art", "History and Geography", "Science and English"], answer: "History and Geography", explanation: "'History' là Lịch sử, 'Geography' là Địa lý." },
      { id: "g4_gs_u7_q5", type: "fill", prompt: "Hoàn thành câu: What _____ do you have today? (các môn học - số nhiều)", answer: "subjects", explanation: "'subjects' là các môn học." }
    ]
  },
  {
    id: "unit8",
    title: "Unit 8: My favourite subjects",
    description: "Hỏi môn học yêu thích ('What's your favourite subject?') và lý do thích ('Why do you like...?').",
    vocab: [
      { word: "IT", pos: "danh từ viết tắt", ipa: "/ˌaɪ ˈtiː/", meaning: "môn Tin học (Information Technology)", example: "My favourite subject is IT.", exampleVi: "Môn học yêu thích của tớ là Tin học." },
      { word: "PE", pos: "danh từ viết tắt", ipa: "/ˌpiː ˈiː/", meaning: "môn Thể dục (Physical Education)", example: "I like PE because I want to be healthy.", exampleVi: "Tớ thích Thể dục vì tớ muốn khỏe mạnh." },
      { word: "Art", pos: "danh từ", ipa: "/ɑːt/", meaning: "môn Mỹ thuật", example: "I like Art because I want to be a painter.", exampleVi: "Tớ thích Mỹ thuật vì tớ muốn trở thành họa sĩ." },
      { word: "painter", pos: "danh từ", ipa: "/ˈpeɪntə(r)/", meaning: "họa sĩ", example: "She wants to be a painter.", exampleVi: "Cô ấy muốn làm họa sĩ." },
      { word: "English teacher", pos: "cụm danh từ", ipa: "/ˈɪŋɡlɪʃ ˈtiːtʃə(r)/", meaning: "giáo viên tiếng Anh", example: "I want to be an English teacher.", exampleVi: "Tớ muốn trở thành giáo viên tiếng Anh." },
      { word: "because", pos: "liên từ", ipa: "/bɪˈkɒz/", meaning: "bởi vì", example: "Why do you like Music? - Because I want to be a singer.", exampleVi: "Tại sao bạn thích Âm nhạc? - Bởi vì tớ muốn làm ca sĩ." }
    ],
    grammar: [
      {
        title: "Hỏi lý do với 'Why...?' và trả lời với 'Because...'",
        explanation: "Dùng 'Why do you like + [môn học]?' để hỏi tại sao thích. Trả lời bắt đầu bằng 'Because + [lý do].'",
        formula: "Why do you like [môn học]? --> Because I want to be + a/an + [nghề nghiệp].",
        examples: ["Why do you like Art? - Because I want to be a painter."],
        mistakeWarning: "Không dùng 'want be'! Giữa 'want' và 'be' bắt buộc phải có 'to' -> 'want to be a/an...'."
      },
      {
        title: "Hỏi môn yêu thích: 'What's your favourite subject?'",
        explanation: "Trả lời: 'It's + [tên môn học].' hoặc 'My favourite subject is + [tên môn học].'.",
        formula: "What's your favourite subject? --> It's IT / PE / English.",
        examples: ["What's your favourite subject? - It's PE."],
        mistakeWarning: "Chú ý dùng 'an' trước 'English teacher' (an English teacher)."
      }
    ],
    practice: [
      { id: "g4_gs_u8_q1", type: "mcq", prompt: "Why do you like Music? — _____ I want to be a singer.", options: ["So", "But", "Because", "And"], answer: "Because", explanation: "Trả lời câu hỏi 'Why...?' (Tại sao) dùng 'Because...' (Bởi vì)." },
      { id: "g4_gs_u8_q2", type: "mcq", prompt: "Chọn câu đúng ngữ pháp:", options: ["I want be a painter.", "I want to be a painter.", "I want to be painter.", "I wanting to be a painter."], answer: "I want to be a painter.", explanation: "Cấu trúc chuẩn là 'want to be + a/an + nghề nghiệp'." },
      { id: "g4_gs_u8_q3", type: "fill", prompt: "Viết tên viết tắt của môn Tin học (2 chữ cái in hoa): _____", answer: "IT", explanation: "'IT' là viết tắt của Information Technology (Tin học)." },
      { id: "g4_gs_u8_q4", type: "mcq", prompt: "Môn Thể dục viết tắt là gì?", options: ["IT", "PE", "Art", "TV"], answer: "PE", explanation: "'PE' là viết tắt của Physical Education (Thể dục)." },
      { id: "g4_gs_u8_q5", type: "fill", prompt: "Hoàn thành câu: _____ do you like English? - Because I want to be an English teacher.", answer: "Why", acceptableAnswers: ["Why", "why"], explanation: "Hỏi lý do ('Tại sao') dùng 'Why'." }
    ]
  },
  {
    id: "unit9",
    title: "Unit 9: Our sports day",
    description: "Các tháng còn lại (May - December) và mẫu câu hỏi ngày hội thể thao 'Is your sports day in ...?'.",
    vocab: [
      { word: "May", pos: "danh từ riêng", ipa: "/meɪ/", meaning: "tháng Năm", example: "Our sports day is in May.", exampleVi: "Ngày hội thể thao của chúng tớ vào tháng Năm." },
      { word: "June", pos: "danh từ riêng", ipa: "/dʒuːn/", meaning: "tháng Sáu", example: "Summer starts in June.", exampleVi: "Mùa hè bắt đầu vào tháng Sáu." },
      { word: "July", pos: "danh từ riêng", ipa: "/dʒuˈlaɪ/", meaning: "tháng Bảy", example: "Is your sports day in July?", exampleVi: "Ngày hội thể thao của bạn vào tháng Bảy phải không?" },
      { word: "August", pos: "danh từ riêng", ipa: "/ˈɔːɡəst/", meaning: "tháng Tám", example: "No, it isn't. It's in August.", exampleVi: "Không phải. Nó vào tháng Tám." },
      { word: "October", pos: "danh từ riêng", ipa: "/ɒkˈtəʊbə(r)/", meaning: "tháng Mười", example: "My sports day is in October.", exampleVi: "Ngày hội thể thao của tớ vào tháng Mười." },
      { word: "December", pos: "danh từ riêng", ipa: "/dɪˈsembə(r)/", meaning: "tháng Mười Hai", example: "December is the last month of the year.", exampleVi: "Tháng Mười Hai là tháng cuối cùng của năm." }
    ],
    grammar: [
      {
        title: "Hỏi xác nhận tháng: 'Is your sports day in + [tháng]?'",
        explanation: "Trả lời: 'Yes, it is.' hoặc 'No, it isn't. It's in + [tháng].'.",
        formula: "Is your sports day in [May]? --> Yes, it is. / No, it isn't. It's in [June].",
        examples: ["Is your sports day in July? - No, it isn't. It's in October."],
        mistakeWarning: "Tháng 5 ('May') KHÔNG có chữ 's', và tất cả 12 tháng đều phải viết hoa chữ đầu!"
      },
      {
        title: "Hỏi thời gian sự kiện: 'When's your sports day?'",
        explanation: "Trả lời: 'It's in + [tháng].'.",
        formula: "When's your sports day? --> It's in + [tháng].",
        examples: ["When's your sports day? - It's in November."],
        mistakeWarning: "Không nhầm 'June' (tháng 6) và 'July' (tháng 7)."
      }
    ],
    practice: [
      { id: "g4_gs_u9_q1", type: "mcq", prompt: "Tháng cuối cùng của năm (tháng 12) là tháng nào?", options: ["October", "November", "December", "August"], answer: "December", explanation: "'December' là tháng 12." },
      { id: "g4_gs_u9_q2", type: "mcq", prompt: "Is your sports day in May? — _____", options: ["Yes, it is.", "Yes, I am.", "Yes, they are.", "No, it is."], answer: "Yes, it is.", explanation: "Câu hỏi 'Is your sports day...?' trả lời chuẩn là 'Yes, it is.' hoặc 'No, it isn't.'." },
      { id: "g4_gs_u9_q3", type: "fill", prompt: "Điền tháng còn thiếu: May, June, _____, August. (viết hoa chữ đầu)", answer: "July", explanation: "Tháng 7 là 'July'." },
      { id: "g4_gs_u9_q4", type: "mcq", prompt: "Tháng 8 trong tiếng Anh là gì?", options: ["April", "August", "October", "June"], answer: "August", explanation: "'August' là tháng 8." },
      { id: "g4_gs_u9_q5", type: "fill", prompt: "Hoàn thành câu: Our sports day is _____ October.", answer: "in", explanation: "Trước tên tháng dùng giới từ 'in'." }
    ]
  },
  {
    id: "unit10",
    title: "Unit 10: Our summer holidays",
    description: "Làm quen thì Quá khứ đơn với 'Were you ...?' và các địa điểm nghỉ hè nổi tiếng.",
    vocab: [
      { word: "beach", pos: "danh từ", ipa: "/biːtʃ/", meaning: "bãi biển", example: "Were you at the beach last weekend?", exampleVi: "Cuối tuần trước bạn có ở bãi biển không?" },
      { word: "campsite", pos: "danh từ", ipa: "/ˈkæmpsaɪt/", meaning: "khu cắm trại", example: "We were at the campsite.", exampleVi: "Chúng tớ đã ở khu cắm trại." },
      { word: "countryside", pos: "danh từ", ipa: "/ˈkʌntrisaɪd/", meaning: "vùng nông thôn", example: "I was in the countryside last summer.", exampleVi: "Mùa hè trước tớ ở vùng nông thôn." },
      { word: "London", pos: "danh từ riêng", ipa: "/ˈlʌndən/", meaning: "thủ đô Luân Đôn (Anh)", example: "Where were you last summer? - I was in London.", exampleVi: "Mùa hè trước bạn ở đâu? - Tớ ở Luân Đôn." },
      { word: "Sydney", pos: "danh từ riêng", ipa: "/ˈsɪdni/", meaning: "thành phố Sydney (Úc)", example: "She was in Sydney.", exampleVi: "Cô ấy đã ở Sydney." },
      { word: "Tokyo", pos: "danh từ riêng", ipa: "/ˈtəʊkiəʊ/", meaning: "thủ đô Tokyo (Nhật Bản)", example: "They were in Tokyo last month.", exampleVi: "Tháng trước họ ở Tokyo." }
    ],
    grammar: [
      {
        title: "Quá khứ đơn với tobe: 'Were you...?' -> 'Yes, I was. / No, I wasn't.'",
        explanation: "Để hỏi về quá khứ (hôm qua, cuối tuần trước, mùa hè trước): 'Were you + [nơi chốn]?' -> Trả lời dùng 'was / wasn't' (số ít 'I').",
        formula: "Were you at the [beach]? --> Yes, I was. / No, I wasn't.\nWhere were you [last summer]? --> I was in [London].",
        examples: ["Were you at the campsite? - Yes, I was."],
        mistakeWarning: "Lỗi sai phổ biến: Hỏi 'Were you...?' rồi trả lời 'Yes, I were.' -> SAI! 'I' trong quá khứ luôn đi với 'was' ('Yes, I was.')!"
      },
      {
        title: "Giới từ 'at' vs 'in' với địa điểm",
        explanation: "at the beach / at the campsite / at the zoo | in the countryside / in London / in Tokyo.",
        formula: "at the beach/campsite | in the countryside/city",
        examples: ["I was at the beach, and my cousin was in Tokyo."],
        mistakeWarning: "Không dùng 'in the beach' hay 'at London' trong bài này."
      }
    ],
    practice: [
      { id: "g4_gs_u10_q1", type: "mcq", prompt: "Were you at the beach last Sunday? — _____", options: ["Yes, I were.", "Yes, I was.", "Yes, I am.", "No, I didn't."], answer: "Yes, I was.", explanation: "Chủ ngữ 'I' ở thì Quá khứ đơn luôn đi với 'was' -> 'Yes, I was.'." },
      { id: "g4_gs_u10_q2", type: "mcq", prompt: "Where _____ you last summer? — I was in Sydney.", options: ["are", "was", "were", "do"], answer: "were", explanation: "Chủ ngữ 'you' ở thì Quá khứ đơn đi với 'were'." },
      { id: "g4_gs_u10_q3", type: "fill", prompt: "Điền 1 giới từ: We were _____ the campsite yesterday.", answer: "at", explanation: "Với 'the campsite' ta dùng giới từ 'at'." },
      { id: "g4_gs_u10_q4", type: "mcq", prompt: "Thành phố nào nằm ở nước Nhật Bản?", options: ["London", "Sydney", "Tokyo", "Bangkok"], answer: "Tokyo", explanation: "Tokyo là thủ đô của Nhật Bản." },
      { id: "g4_gs_u10_q5", type: "fill", prompt: "Hoàn thành câu: I _____ in the countryside last week. (đã ở - quá khứ của am)", answer: "was", explanation: "Quá khứ của 'am' với chủ ngữ 'I' là 'was'." }
    ]
  }
);

window.ENGLISH_DATA[4].advanced.units.push(
  {
    id: "unit2",
    title: "Unit 2 (Nâng cao): Movers & IOE - Telling Time (past / to) & Daily Habits",
    description: "Cách nói giờ nâng cao (half past, a quarter past) và chia động từ ngôi thứ 3 số ít cho thói quen.",
    vocab: [
      { word: "half past", pos: "cụm từ", ipa: "/hɑːf pɑːst/", meaning: "giờ rưỡi (30 phút)", example: "It's half past six.", exampleVi: "Bây giờ là sáu giờ rưỡi." },
      { word: "a quarter past", pos: "cụm từ", ipa: "/ə ˈkwɔːtə pɑːst/", meaning: "giờ hơn 15 phút", example: "It's a quarter past seven.", exampleVi: "Bây giờ là bảy giờ mười lăm." },
      { word: "brushes", pos: "động từ (chia số ít)", ipa: "/ˈbrʌʃɪz/", meaning: "đánh (răng) - cho he/she", example: "He brushes his teeth at 6:15.", exampleVi: "Cậu ấy đánh răng lúc 6 giờ 15." },
      { word: "washes", pos: "động từ (chia số ít)", ipa: "/ˈwɒʃɪz/", meaning: "rửa (mặt/tay) - cho he/she", example: "She washes her face.", exampleVi: "Cô ấy rửa mặt." },
      { word: "does", pos: "động từ (chia số ít)", ipa: "/dʌz/", meaning: "làm (cho he/she)", example: "He does his homework at 7 p.m.", exampleVi: "Cậu ấy làm bài tập lúc 7 giờ tối." },
      { word: "early", pos: "trạng từ / tính từ", ipa: "/ˈɜːli/", meaning: "sớm", example: "I get up early.", exampleVi: "Tớ dậy sớm." }
    ],
    grammar: [
      {
        title: "Chia động từ thêm '-es' cho He/She với các động từ tận cùng s, sh, ch, x, o",
        explanation: "brush -> brushes | wash -> washes | watch -> watches | go -> goes | do -> does.",
        formula: "He/She + brushes / washes / goes / does + ...",
        examples: ["Nam goes to school at 7:00.", "Lan brushes her teeth every morning."],
        mistakeWarning: "Đề IOE rất hay kiểm tra 'go -> goes' và 'have -> has' khi đổi từ 'I' sang 'He/She'!"
      },
      {
        title: "Cách nói giờ 'half past' và 'a quarter past'",
        explanation: "6:30 = six thirty = half past six. 7:15 = seven fifteen = a quarter past seven.",
        formula: "half past [giờ] = [giờ]:30 | a quarter past [giờ] = [giờ]:15",
        examples: ["It's half past eight. (= 8:30)"],
        mistakeWarning: "Chữ 'l' trong 'half' (/hɑːf/) bị câm!"
      }
    ],
    practice: [
      { id: "g4_adv_u2_q1", type: "mcq", prompt: "[Movers] 'It's half past nine' là mấy giờ?", options: ["9:15", "9:30", "9:45", "8:30"], answer: "9:30", explanation: "'half past nine' nghĩa là 9 giờ 30 phút." },
      { id: "g4_adv_u2_q2", type: "mcq", prompt: "[IOE] Chọn đáp án đúng: My sister _____ to bed at 9:30 p.m.", options: ["go", "goes", "going", "to go"], answer: "goes", explanation: "'My sister' là ngôi thứ 3 số ít -> 'go' thêm '-es' thành 'goes'." },
      { id: "g4_adv_u2_q3", type: "fill", prompt: "Chia động từ 'brush': Nam _____ his teeth at six fifteen.", answer: "brushes", explanation: "'brush' kết thúc bằng 'sh' nên thêm '-es' -> 'brushes'." },
      { id: "g4_adv_u2_q4", type: "mcq", prompt: "7:15 đọc theo cách nâng cao là:", options: ["half past seven", "a quarter past seven", "seven o'clock", "a quarter to seven"], answer: "a quarter past seven", explanation: "'a quarter' là 15 phút, 'past' là hơn -> 7 giờ 15." },
      { id: "g4_adv_u2_q5", type: "fill", prompt: "Điền từ trái nghĩa với 'late' (muộn): I always get up _____.", answer: "early", explanation: "'early' nghĩa là sớm." }
    ]
  },
  {
    id: "unit3",
    title: "Unit 3 (Nâng cao): Movers & IOE - Weekly Schedule & Adverbs",
    description: "Phân biệt 'yesterday / today / tomorrow' và cách dùng 'on Monday' vs 'on Mondays'.",
    vocab: [
      { word: "yesterday", pos: "trạng từ", ipa: "/ˈjestədeɪ/", meaning: "hôm qua", example: "Yesterday was Sunday.", exampleVi: "Hôm qua là Chủ nhật." },
      { word: "today", pos: "trạng từ", ipa: "/təˈdeɪ/", meaning: "hôm nay", example: "Today is Monday.", exampleVi: "Hôm nay là thứ Hai." },
      { word: "tomorrow", pos: "trạng từ", ipa: "/təˈmɒrəʊ/", meaning: "ngày mai", example: "Tomorrow is Tuesday.", exampleVi: "Ngày mai là thứ Ba." },
      { word: "housework", pos: "danh từ", ipa: "/ˈhaʊswɜːk/", meaning: "việc nhà", example: "I help my mum with the housework.", exampleVi: "Tớ giúp mẹ làm việc nhà." },
      { word: "visit", pos: "động từ", ipa: "/ˈvɪzɪt/", meaning: "thăm", example: "We visit our grandparents on Sundays.", exampleVi: "Chúng tớ thăm ông bà vào các ngày Chủ nhật." },
      { word: "busy", pos: "tính từ", ipa: "/ˈbɪzi/", meaning: "bận rộn", example: "I'm busy on Mondays.", exampleVi: "Tớ rất bận vào các ngày thứ Hai." }
    ],
    grammar: [
      {
        title: "Phân biệt 'on Monday' và 'on Mondays' (có s)",
        explanation: "'on Monday' = vào thứ Hai tuần này. 'on Mondays' (có s) = vào MỌI ngày thứ Hai hàng tuần.",
        formula: "on Mondays = every Monday (mỗi thứ Hai)",
        examples: ["I go to the library on Wednesdays."],
        mistakeWarning: "Cả 'on Monday' và 'on Mondays' đều dùng giới từ 'on'!"
      },
      {
        title: "Logic thứ tự ngày: Yesterday - Today - Tomorrow",
        explanation: "Nếu Today là Wednesday -> Yesterday was Tuesday, Tomorrow is Thursday.",
        formula: "Yesterday was... | Today is... | Tomorrow is...",
        examples: ["If today is Friday, tomorrow is Saturday."],
        mistakeWarning: "Đọc kỹ chữ 'yesterday' (hôm qua) hay 'tomorrow' (ngày mai) trong câu đố IOE!"
      }
    ],
    practice: [
      { id: "g4_adv_u3_q1", type: "mcq", prompt: "[IOE] If today is Thursday, yesterday was _____.", options: ["Friday", "Wednesday", "Tuesday", "Saturday"], answer: "Wednesday", explanation: "Hôm nay là thứ Năm thì hôm qua ('yesterday') là thứ Tư ('Wednesday')." },
      { id: "g4_adv_u3_q2", type: "mcq", prompt: "[Movers] 'I visit my grandma on Sundays' có nghĩa là:", options: ["Chỉ Chủ nhật này", "Vào mọi ngày Chủ nhật", "Hôm qua", "Ngày mai"], answer: "Vào mọi ngày Chủ nhật", explanation: "'on Sundays' (có s) chỉ thói quen lặp lại vào mỗi Chủ nhật." },
      { id: "g4_adv_u3_q3", type: "fill", prompt: "Điền từ có nghĩa là 'việc nhà': h_usew_rk (gõ cả từ)", answer: "housework", explanation: "'housework' là việc nhà." },
      { id: "g4_adv_u3_q4", type: "mcq", prompt: "If today is Saturday, _____ is Sunday.", options: ["yesterday", "today", "tomorrow", "weekend"], answer: "tomorrow", explanation: "Sau thứ Bảy là Chủ nhật -> 'tomorrow' (ngày mai)." },
      { id: "g4_adv_u3_q5", type: "fill", prompt: "Hoàn thành câu: My dad is very _____ on Mondays. (bận rộn)", answer: "busy", explanation: "'busy' nghĩa là bận rộn." }
    ]
  },
  {
    id: "unit4",
    title: "Unit 4 (Nâng cao): Movers & IOE - Ordinal Numbers & Dates",
    description: "Số thứ tự (first, second, third...) và cách viết ngày tháng chuẩn tiếng Anh (on + ngày, in + tháng).",
    vocab: [
      { word: "first", pos: "số thứ tự", ipa: "/fɜːst/", meaning: "thứ nhất / ngày mùng 1 (1st)", example: "My birthday is on the first of May.", exampleVi: "Sinh nhật tớ vào ngày 1 tháng 5." },
      { word: "second", pos: "số thứ tự", ipa: "/ˈsekənd/", meaning: "thứ hai / ngày mùng 2 (2nd)", example: "Today is the second of April.", exampleVi: "Hôm nay là ngày 2 tháng 4." },
      { word: "third", pos: "số thứ tự", ipa: "/θɜːd/", meaning: "thứ ba / ngày mùng 3 (3rd)", example: "It's the third of March.", exampleVi: "Hôm nay là ngày 3 tháng 3." },
      { word: "invite", pos: "động từ", ipa: "/ɪnˈvaɪt/", meaning: "mời", example: "I invite my friends to my party.", exampleVi: "Tớ mời bạn bè đến bữa tiệc của tớ." },
      { word: "balloon", pos: "danh từ", ipa: "/bəˈluːn/", meaning: "bóng bay", example: "There are colourful balloons at the party.", exampleVi: "Có nhiều bóng bay sặc sỡ ở bữa tiệc." },
      { word: "gift", pos: "danh từ", ipa: "/ɡɪft/", meaning: "món quà (= present)", example: "Thank you for the birthday gift!", exampleVi: "Cảm ơn món quà sinh nhật nhé!" }
    ],
    grammar: [
      {
        title: "Phân biệt giới từ 'in' (chỉ có tháng) và 'on' (có cả ngày và tháng)",
        explanation: "- Chỉ có tháng: 'in May' (vào tháng 5).\n- Có ngày cụ thể: 'on the first of May' / 'on May 1st' (vào ngày 1 tháng 5).",
        formula: "in + [Tháng]  |  on + [Ngày + Tháng]",
        examples: ["My birthday is in April.", "My birthday is on April 10th."],
        mistakeWarning: "Bẫy kinh điển IOE & Movers: Thấy tháng 'May' nhưng phía trước có ngày '1st' thì BẮT BUỘC dùng 'on', không dùng 'in'!"
      },
      {
        title: "3 số thứ tự đặc biệt: 1st, 2nd, 3rd",
        explanation: "1st = first, 2nd = second, 3rd = third. Từ 4 trở đi đa số thêm '-th' (fourth, fifth...).",
        formula: "1st: first | 2nd: second | 3rd: third | 5th: fifth",
        examples: ["the first of January (ngày 1 tháng 1)"],
        mistakeWarning: "Chú ý 'fifth' (thứ 5) viết là f-i-f-t-h, KHÔNG viết 'fiveth'!"
      }
    ],
    practice: [
      { id: "g4_adv_u4_q1", type: "mcq", prompt: "[IOE] Chọn giới từ đúng: Her birthday is _____ the second of March.", options: ["in", "at", "on", "to"], answer: "on", explanation: "Vì có ngày cụ thể ('the second of March') nên phải dùng giới từ 'on'." },
      { id: "g4_adv_u4_q2", type: "mcq", prompt: "[Movers] Số thứ tự '1st' viết bằng chữ là:", options: ["one", "first", "oneth", "second"], answer: "first", explanation: "1st là 'first'." },
      { id: "g4_adv_u4_q3", type: "fill", prompt: "Viết số thứ tự của 3 (3rd) bằng chữ: _____", answer: "third", explanation: "3rd là 'third'." },
      { id: "g4_adv_u4_q4", type: "mcq", prompt: "Từ nào đồng nghĩa với 'present' (món quà)?", options: ["balloon", "gift", "party", "invite"], answer: "gift", explanation: "'gift' và 'present' đều có nghĩa là món quà." },
      { id: "g4_adv_u4_q5", type: "fill", prompt: "Hoàn thành câu: I _____ all my classmates to my birthday party. (mời)", answer: "invite", explanation: "'invite' nghĩa là mời." }
    ]
  },
  {
    id: "unit5",
    title: "Unit 5 (Nâng cao): Movers & IOE - Talents & 'Can / Could'",
    description: "Mở rộng từ vựng tài năng (draw, skip, play chess, speak English) và liên từ 'and / but / or'.",
    vocab: [
      { word: "skate", pos: "động từ", ipa: "/skeɪt/", meaning: "trượt băng / trượt pa-tanh", example: "Can she skate?", exampleVi: "Cô ấy có biết trượt pa-tanh không?" },
      { word: "skip", pos: "động từ", ipa: "/skɪp/", meaning: "nhảy dây", example: "Lucy can skip very fast.", exampleVi: "Lucy có thể nhảy dây rất nhanh." },
      { word: "badminton", pos: "danh từ", ipa: "/ˈbædmɪntən/", meaning: "cầu lông", example: "I can play badminton.", exampleVi: "Tớ biết chơi cầu lông." },
      { word: "draw", pos: "động từ", ipa: "/drɔː/", meaning: "vẽ", example: "He can draw beautiful pictures.", exampleVi: "Cậu ấy có thể vẽ tranh rất đẹp." },
      { word: "well", pos: "trạng từ", ipa: "/wel/", meaning: "giỏi, tốt", example: "She can swim very well.", exampleVi: "Cô ấy bơi rất giỏi." },
      { word: "easily", pos: "trạng từ", ipa: "/ˈiːzəli/", meaning: "một cách dễ dàng", example: "He can ride a bike easily.", exampleVi: "Cậu ấy có thể đạp xe dễ dàng." }
    ],
    grammar: [
      {
        title: "Phân biệt 'good' (tính từ) và 'well' (trạng từ)",
        explanation: "Sau động từ thường (swim, cook, sing, play), muốn khen 'giỏi/tốt' phải dùng trạng từ 'well' (KHÔNG dùng 'good'!).",
        formula: "S + can + [cook / swim / sing] + well. (KHÔNG dùng good)",
        examples: ["My mum can cook very well."],
        mistakeWarning: "Đề Movers & IOE hay bẫy: 'He plays football good.' -> SAI! Phải sửa thành 'well'."
      },
      {
        title: "Dùng 'or' trong câu phủ định: 'can't ... or ...'",
        explanation: "Tôi không biết làm việc A cũng không biết làm việc B -> dùng 'or' (không dùng 'and').",
        formula: "I can't swim or roller skate.",
        examples: ["He can't play the piano or the guitar."],
        mistakeWarning: "Trong câu phủ định nối 2 hành động đều không làm được, dùng 'or'!"
      }
    ],
    practice: [
      { id: "g4_adv_u5_q1", type: "mcq", prompt: "[IOE] Chọn đáp án đúng: My sister can sing very _____.", options: ["good", "well", "nice", "fine"], answer: "well", explanation: "Bổ nghĩa cho động từ thường 'sing' phải dùng trạng từ 'well'." },
      { id: "g4_adv_u5_q2", type: "mcq", prompt: "[Movers] I can't play the piano _____ the guitar.", options: ["and", "but", "or", "so"], answer: "or", explanation: "Trong câu phủ định ('can't'), nối hai thứ đều không biết dùng 'or'." },
      { id: "g4_adv_u5_q3", type: "fill", prompt: "Điền từ có nghĩa là 'một cách dễ dàng': eas_ly (gõ cả từ)", answer: "easily", explanation: "'easily' là một cách dễ dàng." },
      { id: "g4_adv_u5_q4", type: "mcq", prompt: "Tìm lỗi sai: 'Can your brother rides a horse?'", options: ["Can", "your brother", "rides", "a horse"], answer: "rides", explanation: "Sau 'Can' động từ phải nguyên mẫu -> sửa 'rides' thành 'ride'." },
      { id: "g4_adv_u5_q5", type: "fill", prompt: "Hoàn thành câu: She can _____ very fast with her rope. (nhảy dây)", answer: "skip", explanation: "'skip' là nhảy dây." }
    ]
  },
  {
    id: "unit6",
    title: "Unit 6 (Nâng cao): Movers & IOE - School Places & Locations",
    description: "Mở rộng từ vựng trường học (gate, yard, corridor, canteen) và giới từ chỉ vị trí.",
    vocab: [
      { word: "schoolyard", pos: "danh từ", ipa: "/ˈskuːljɑːd/", meaning: "sân trường", example: "Students play in the schoolyard.", exampleVi: "Học sinh chơi ở sân trường." },
      { word: "hall", pos: "danh từ", ipa: "/hɔːl/", meaning: "hội trường / sảnh lớn", example: "We have a meeting in the school hall.", exampleVi: "Chúng tớ họp ở hội trường." },
      { word: "floor", pos: "danh từ", ipa: "/flɔː(r)/", meaning: "tầng (nhà)", example: "Our classroom is on the second floor.", exampleVi: "Lớp học của chúng tớ ở tầng hai." },
      { word: "ground floor", pos: "cụm danh từ", ipa: "/ˌɡraʊnd ˈflɔː(r)/", meaning: "tầng trệt (tầng 1)", example: "The library is on the ground floor.", exampleVi: "Thư viện ở tầng trệt." },
      { word: "between", pos: "giới từ", ipa: "/bɪˈtwiːn/", meaning: "ở giữa (hai vật/nơi)", example: "The art room is between the gym and the library.", exampleVi: "Phòng mỹ thuật nằm giữa phòng thể dục và thư viện." },
      { word: "opposite", pos: "giới từ", ipa: "/ˈɒpəzɪt/", meaning: "đối diện", example: "The canteen is opposite the garden.", exampleVi: "Căng-tin đối diện với khu vườn." }
    ],
    grammar: [
      {
        title: "Giới từ 'on' với tầng nhà: 'on the ground/first/second floor'",
        explanation: "Luôn dùng 'on' (KHÔNG dùng 'in') khi nói một phòng nằm ở tầng mấy.",
        formula: "on the + [ground / first / second / third] + floor",
        examples: ["The computer room is on the third floor."],
        mistakeWarning: "Đề IOE hay bẫy: 'in the second floor' -> SAI! Phải là 'on the second floor'."
      },
      {
        title: "Cụm từ 'between A and B' (ở giữa A và B)",
        explanation: "'between' luôn đi cùng 'and' để nối 2 địa điểm.",
        formula: "between [A] and [B]",
        examples: ["My class is between Class 4A and Class 4C."],
        mistakeWarning: "Không dùng 'between A with B' hay 'between A or B'."
      }
    ],
    practice: [
      { id: "g4_adv_u6_q1", type: "mcq", prompt: "[IOE] Chọn giới từ đúng: My classroom is _____ the third floor.", options: ["in", "at", "on", "to"], answer: "on", explanation: "Trước số tầng luôn dùng 'on'." },
      { id: "g4_adv_u6_q2", type: "mcq", prompt: "[Movers] The music room is between the library _____ the art room.", options: ["or", "with", "and", "to"], answer: "and", explanation: "Cấu trúc chuẩn là 'between A and B'." },
      { id: "g4_adv_u6_q3", type: "fill", prompt: "Điền từ có nghĩa là 'đối diện': opp_s_te (gõ cả từ)", answer: "opposite", explanation: "'opposite' là đối diện." },
      { id: "g4_adv_u6_q4", type: "mcq", prompt: "Tầng trệt (tầng dưới cùng) trong tiếng Anh là:", options: ["first floor", "ground floor", "top floor", "second floor"], answer: "ground floor", explanation: "'ground floor' là tầng trệt." },
      { id: "g4_adv_u6_q5", type: "fill", prompt: "Hoàn thành câu: We play together in the _____. (sân trường)", answer: "schoolyard", explanation: "'schoolyard' là sân trường." }
    ]
  },
  {
    id: "unit7",
    title: "Unit 7 (Nâng cao): Movers & IOE - School Subjects & Frequency",
    description: "Hỏi tần suất học các môn 'How often do you have...?' (once/twice a week) chuẩn Movers & IOE.",
    vocab: [
      { word: "once", pos: "trạng từ", ipa: "/wʌns/", meaning: "một lần", example: "I have Art once a week.", exampleVi: "Tớ học Mỹ thuật một lần một tuần." },
      { word: "twice", pos: "trạng từ", ipa: "/twaɪs/", meaning: "hai lần", example: "We have English twice a week.", exampleVi: "Chúng tớ có môn Tiếng Anh hai lần một tuần." },
      { word: "three times", pos: "cụm trạng từ", ipa: "/θriː taɪmz/", meaning: "ba lần", example: "I have Maths three times a week.", exampleVi: "Tớ có môn Toán ba lần một tuần." },
      { word: "timetable", pos: "danh từ", ipa: "/ˈtaɪmteɪbl/", meaning: "thời khóa biểu", example: "Look at our new timetable.", exampleVi: "Hãy nhìn thời khóa biểu mới của chúng ta." },
      { word: "every school day", pos: "cụm trạng từ", ipa: "/ˈevri skuːl deɪ/", meaning: "mỗi ngày đi học", example: "I have Vietnamese every school day.", exampleVi: "Tớ học Tiếng Việt mỗi ngày đi học." },
      { word: "Ethics", pos: "danh từ riêng", ipa: "/ˈeθɪks/", meaning: "môn Đạo đức", example: "We have Ethics on Mondays.", exampleVi: "Chúng tớ có môn Đạo đức vào thứ Hai." }
    ],
    grammar: [
      {
        title: "Hỏi số lần học môn gì: 'How often do you have ...?'",
        explanation: "1 lần: once a week. 2 lần: twice a week. Từ 3 lần trở lên: three/four times a week.",
        formula: "once a week (1 lần) | twice a week (2 lần) | three times a week (3 lần)",
        examples: ["How often do you have Music? - Once a week."],
        mistakeWarning: "Không viết 'one time a week' hay 'two times a week'! Phải dùng 'once' và 'twice'."
      },
      {
        title: "Phân biệt 'What subjects...' (môn gì) và 'When...' (khi nào)",
        explanation: "What subjects do you have? -> trả lời tên môn. When do you have English? -> trả lời thứ.",
        formula: "What subjects -> tên môn | When -> on + thứ",
        examples: ["When do you have Maths? - On Mondays and Tuesdays."],
        mistakeWarning: "Đọc kỹ từ để hỏi đầu câu!"
      }
    ],
    practice: [
      { id: "g4_adv_u7_q1", type: "mcq", prompt: "[IOE] Cụm từ 'hai lần một tuần' viết đúng là:", options: ["two time a week", "two times a week", "twice a week", "second a week"], answer: "twice a week", explanation: "2 lần một tuần dùng 'twice a week'." },
      { id: "g4_adv_u7_q2", type: "mcq", prompt: "[Movers] How _____ do you have Art? — Once a week.", options: ["many", "much", "often", "old"], answer: "often", explanation: "Hỏi tần suất ('bao lâu một lần') dùng 'How often'." },
      { id: "g4_adv_u7_q3", type: "fill", prompt: "Điền từ có nghĩa là 'thời khóa biểu': t_met_ble (gõ cả từ)", answer: "timetable", explanation: "'timetable' là thời khóa biểu." },
      { id: "g4_adv_u7_q4", type: "mcq", prompt: "Môn 'Đạo đức' trong tiếng Anh là gì?", options: ["Science", "Ethics", "History", "Geography"], answer: "Ethics", explanation: "'Ethics' là môn Đạo đức." },
      { id: "g4_adv_u7_q5", type: "fill", prompt: "Hoàn thành câu: I have Science _____ a week. (một lần)", answer: "once", explanation: "1 lần là 'once'." }
    ]
  },
  {
    id: "unit8",
    title: "Unit 8 (Nâng cao): Movers & IOE - Subjects, Reasons & Dream Jobs",
    description: "Mở rộng tính từ miêu tả môn học (interesting, useful, boring) và câu hỏi 'What's his/her favourite subject?'.",
    vocab: [
      { word: "interesting", pos: "tính từ", ipa: "/ˈɪntrəstɪŋ/", meaning: "thú vị", example: "English is very interesting.", exampleVi: "Tiếng Anh rất thú vị." },
      { word: "useful", pos: "tính từ", ipa: "/ˈjuːsfl/", meaning: "hữu ích", example: "IT is a useful subject.", exampleVi: "Tin học là một môn học hữu ích." },
      { word: "difficult", pos: "tính từ", ipa: "/ˈdɪfɪkəlt/", meaning: "khó", example: "Maths is sometimes difficult.", exampleVi: "Môn Toán thỉnh thoảng hơi khó." },
      { word: "easy", pos: "tính từ", ipa: "/ˈiːzi/", meaning: "dễ", example: "This quiz is easy.", exampleVi: "Bài đố này dễ." },
      { word: "scientist", pos: "danh từ", ipa: "/ˈsaɪəntɪst/", meaning: "nhà khoa học", example: "I want to be a scientist.", exampleVi: "Tớ muốn trở thành nhà khoa học." },
      { word: "musician", pos: "danh từ", ipa: "/mjuˈzɪʃn/", meaning: "nhạc sĩ", example: "He wants to be a musician.", exampleVi: "Cậu ấy muốn trở thành nhạc sĩ." }
    ],
    grammar: [
      {
        title: "Hỏi môn yêu thích của người khác: 'What's his/her favourite subject?'",
        explanation: "Dùng 'his' cho nam, 'her' cho nữ. Khi trả lời về lý do của he/she, nhớ chia 'likes' và 'wants': 'Because he/she wants to be...'.",
        formula: "Why does he/she like [Art]? --> Because he/she wants to be...",
        examples: ["Why does Lan like Science? - Because she wants to be a scientist."],
        mistakeWarning: "Đề IOE hay bẫy: 'Why does he likes...?' -> SAI! Đã có 'does' thì 'like' giữ nguyên mẫu; khi trả lời không có 'does' mới chia 'wants'!"
      },
      {
        title: "Cặp tính từ trái nghĩa: easy <-> difficult",
        explanation: "easy (dễ) <-> difficult / hard (khó).",
        formula: "easy <-> difficult",
        examples: ["English is easy, not difficult."],
        mistakeWarning: "Không nhầm 'interesting' (thú vị - dùng cho vật/môn học) với 'interested' (cảm thấy thích - dùng cho người)."
      }
    ],
    practice: [
      { id: "g4_adv_u8_q1", type: "mcq", prompt: "[IOE] Why _____ your brother like IT? — Because he wants to be a programmer.", options: ["do", "does", "is", "are"], answer: "does", explanation: "'your brother' là ngôi thứ 3 số ít nên câu hỏi với động từ thường 'like' dùng trợ động từ 'does'." },
      { id: "g4_adv_u8_q2", type: "mcq", prompt: "[Movers] Nếu bạn thích môn Khoa học (Science), bạn có thể muốn trở thành:", options: ["painter", "musician", "scientist", "singer"], answer: "scientist", explanation: "'scientist' là nhà khoa học." },
      { id: "g4_adv_u8_q3", type: "fill", prompt: "Điền tính từ trái nghĩa với 'easy' (dễ): d_ff_cult (gõ cả từ)", answer: "difficult", explanation: "'difficult' nghĩa là khó." },
      { id: "g4_adv_u8_q4", type: "mcq", prompt: "Tìm lỗi sai: 'She likes English because she want to be an English teacher.'", options: ["likes", "because", "want", "an"], answer: "want", explanation: "Chủ ngữ 'she' nên động từ phải chia là 'wants'." },
      { id: "g4_adv_u8_q5", type: "fill", prompt: "Hoàn thành câu: IT is very _____ in our modern life. (hữu ích)", answer: "useful", explanation: "'useful' là hữu ích." }
    ]
  },
  {
    id: "unit9",
    title: "Unit 9 (Nâng cao): Movers & IOE - Sports Day & Events",
    description: "Mở rộng từ vựng ngày hội thể thao (race, competition, medal, prize) và 12 tháng trong năm.",
    vocab: [
      { word: "race", pos: "danh từ", ipa: "/reɪs/", meaning: "cuộc đua (chạy)", example: "He won the running race.", exampleVi: "Cậu ấy đã thắng cuộc đua chạy." },
      { word: "medal", pos: "danh từ", ipa: "/ˈmedl/", meaning: "huy chương", example: "She got a gold medal.", exampleVi: "Cô ấy giành được huy chương vàng." },
      { word: "prize", pos: "danh từ", ipa: "/praɪz/", meaning: "giải thưởng", example: "The winner gets a nice prize.", exampleVi: "Người chiến thắng nhận được giải thưởng đẹp." },
      { word: "winner", pos: "danh từ", ipa: "/ˈwɪnə(r)/", meaning: "người chiến thắng", example: "Who is the winner?", exampleVi: "Ai là người chiến thắng?" },
      { word: "September", pos: "danh từ riêng", ipa: "/sepˈtembə(r)/", meaning: "tháng Chín", example: "School starts in September.", exampleVi: "Năm học bắt đầu vào tháng Chín." },
      { word: "November", pos: "danh từ riêng", ipa: "/nəʊˈvembə(r)/", meaning: "tháng Mười Một", example: "Teachers' Day is in November.", exampleVi: "Ngày Nhà giáo vào tháng Mười Một." }
    ],
    grammar: [
      {
        title: "Ôn đủ 12 tháng trong năm & ngày lễ quen thuộc",
        explanation: "Teachers' Day: November (20/11). Children's Day: June (1/6). New Year's Day: January (1/1). Christmas: December (25/12).",
        formula: "in + [Tên tháng viết hoa]",
        examples: ["Vietnamese Teachers' Day is in November."],
        mistakeWarning: "Chú ý chính tả 'September', 'November', 'December' đều kết thúc bằng '-ber'."
      },
      {
        title: "Động từ quá khứ bất quy tắc đơn giản: 'win -> won'",
        explanation: "Trong thể thao: win a medal / win the race (thắng giải/cuộc đua). Quá khứ là 'won'.",
        formula: "win -> won (đã thắng)",
        examples: ["Our team won the football match."],
        mistakeWarning: "Không thêm '-ed' thành 'winned'!"
      }
    ],
    practice: [
      { id: "g4_adv_u9_q1", type: "mcq", prompt: "[IOE] Vietnamese Teachers' Day is in _____.", options: ["September", "October", "November", "December"], answer: "November", explanation: "Ngày Nhà giáo Việt Nam 20/11 nằm trong tháng 11 ('November')." },
      { id: "g4_adv_u9_q2", type: "mcq", prompt: "[Movers] Người về nhất trong cuộc đua được gọi là:", options: ["medal", "prize", "winner", "race"], answer: "winner", explanation: "'winner' là người chiến thắng." },
      { id: "g4_adv_u9_q3", type: "fill", prompt: "Điền từ có nghĩa là 'huy chương': m_d_l (gõ cả từ)", answer: "medal", explanation: "'medal' là huy chương." },
      { id: "g4_adv_u9_q4", type: "mcq", prompt: "Tháng bắt đầu năm học mới ở Việt Nam (tháng 9) là:", options: ["August", "September", "October", "July"], answer: "September", explanation: "'September' là tháng 9." },
      { id: "g4_adv_u9_q5", type: "fill", prompt: "Hoàn thành câu: He ran fast and _____ the race. (đã thắng - quá khứ của win)", answer: "won", explanation: "Quá khứ của 'win' là 'won'." }
    ]
  },
  {
    id: "unit10",
    title: "Unit 10 (Nâng cao): Movers & IOE - Past Simple (was / were) & Holidays",
    description: "Luyện thì Quá khứ đơn với 'was / were' cho tất cả các ngôi và trạng từ thời gian quá khứ.",
    vocab: [
      { word: "yesterday", pos: "trạng từ", ipa: "/ˈjestədeɪ/", meaning: "hôm qua", example: "I was at home yesterday.", exampleVi: "Hôm qua tớ ở nhà." },
      { word: "last weekend", pos: "cụm trạng từ", ipa: "/lɑːst ˌwiːkˈend/", meaning: "cuối tuần trước", example: "Where were you last weekend?", exampleVi: "Cuối tuần trước bạn ở đâu?" },
      { word: "last summer", pos: "cụm trạng từ", ipa: "/lɑːst ˈsʌmə(r)/", meaning: "mùa hè trước", example: "We were in Bangkok last summer.", exampleVi: "Mùa hè trước chúng tớ ở Bangkok." },
      { word: "island", pos: "danh từ", ipa: "/ˈaɪlənd/", meaning: "hòn đảo", example: "Phu Quoc is a beautiful island.", exampleVi: "Phú Quốc là một hòn đảo xinh đẹp." },
      { word: "aquarium", pos: "danh từ", ipa: "/əˈkweəriəm/", meaning: "thủy cung", example: "They were at the aquarium.", exampleVi: "Họ đã ở thủy cung." },
      { word: "wonderful", pos: "tính từ", ipa: "/ˈwʌndəfl/", meaning: "tuyệt vời", example: "Our holiday was wonderful.", exampleVi: "Kỳ nghỉ của chúng tớ thật tuyệt vời." }
    ],
    grammar: [
      {
        title: "Bảng chia 'was' và 'were' trong Quá khứ đơn",
        explanation: "- Số ít (I, He, She, It, 1 người) -> dùng 'was' (phủ định: wasn't).\n- Số nhiều (You, We, They, 2 người trở lên) -> dùng 'were' (phủ định: weren't).",
        formula: "I / He / She / It -> was  |  You / We / They -> were",
        examples: ["She was in London.", "Nam and Phong were at the zoo."],
        mistakeWarning: "Chú ý: 'You' dù là 1 người hay nhiều người LUÔN đi với 'were'!"
      },
      {
        title: "Âm 's' câm trong 'island' (/ˈaɪlənd/)",
        explanation: "Từ 'island' (hòn đảo) có chữ 's' bị câm, đọc là /ˈaɪlənd/ (KHÔNG đọc là 'ai-xờ-len').",
        formula: "island -> /ˈaɪlənd/",
        examples: ["We visited a small island."],
        mistakeWarning: "Chú ý chính tả viết có chữ 's': i-s-l-a-n-d."
      }
    ],
    practice: [
      { id: "g4_adv_u10_q1", type: "mcq", prompt: "[IOE] Chọn đáp án đúng: Minh and Mai _____ at the aquarium last Sunday.", options: ["was", "were", "are", "is"], answer: "were", explanation: "'Minh and Mai' là 2 người (số nhiều) và có 'last Sunday' (quá khứ) -> dùng 'were'." },
      { id: "g4_adv_u10_q2", type: "mcq", prompt: "[Movers] Where _____ your sister yesterday morning?", options: ["were", "was", "is", "are"], answer: "was", explanation: "'your sister' là 1 người ở quá khứ ('yesterday') -> dùng 'was'." },
      { id: "g4_adv_u10_q3", type: "fill", prompt: "Điền từ có nghĩa là 'hòn đảo': i_l_nd (gõ cả từ)", answer: "island", explanation: "'island' là hòn đảo (chữ 's' câm)." },
      { id: "g4_adv_u10_q4", type: "mcq", prompt: "Nơi nào có rất nhiều loài cá, cá mập và rùa biển trong nhà kính?", options: ["campsite", "countryside", "aquarium", "island"], answer: "aquarium", explanation: "'aquarium' là thủy cung." },
      { id: "g4_adv_u10_q5", type: "fill", prompt: "Hoàn thành câu: Our summer holiday _____ wonderful! (quá khứ của is)", answer: "was", explanation: "'Our summer holiday' là số ít -> quá khứ dùng 'was'." }
    ]
  }
);

// === ĐỢT 2: LỚP 4 - UNIT 11 ĐẾN UNIT 20 ===
window.ENGLISH_DATA[4].global.units.push(
  {
    id: "unit11",
    title: "Unit 11: My home",
    description: "Hỏi đáp nơi sống ('Where do you live?') và miêu tả con phố/ngôi nhà ('What's the street like?').",
    vocab: [
      { word: "street", pos: "danh từ", ipa: "/striːt/", meaning: "đường phố", example: "I live in Quang Trung Street.", exampleVi: "Tớ sống ở đường Quang Trung." },
      { word: "road", pos: "danh từ", ipa: "/rəʊd/", meaning: "con đường", example: "It's a busy road.", exampleVi: "Đó là một con đường đông đúc." },
      { word: "busy", pos: "tính từ", ipa: "/ˈbɪzi/", meaning: "nhộn nhịp, đông đúc", example: "The street is very busy.", exampleVi: "Con phố rất nhộn nhịp." },
      { word: "quiet", pos: "tính từ", ipa: "/ˈkwaɪət/", meaning: "yên tĩnh", example: "My village is quiet.", exampleVi: "Ngôi làng của tớ yên tĩnh." },
      { word: "noisy", pos: "tính từ", ipa: "/ˈnɔɪzi/", meaning: "ồn ào", example: "It's a noisy city.", exampleVi: "Đó là một thành phố ồn ào." },
      { word: "live", pos: "động từ", ipa: "/lɪv/", meaning: "sống, sinh sống", example: "Where do you live?", exampleVi: "Bạn sống ở đâu?" }
    ],
    grammar: [
      {
        title: "Hỏi nơi sống: 'Where do you live?' -> 'I live in / at ...'",
        explanation: "Dùng 'in' trước tên đường, làng, thành phố (in Le Loi Street). Dùng 'at' trước số nhà cụ thể (at 15 Le Loi Street).",
        formula: "Where do you live? --> I live in [Quang Trung Street] / at [20 Quang Trung Street].",
        examples: ["Where do you live? - I live in Tran Hung Dao Street."],
        mistakeWarning: "Không nhầm 'live' (/lɪv/ - sống) với 'like' (thích)."
      },
      {
        title: "Hỏi đặc điểm nơi ở: 'What's the ... like?'",
        explanation: "Trả lời: 'It's a + [tính từ] + [street/village/city].' hoặc 'It's + [tính từ].'.",
        formula: "What's the street like? --> It's a busy street. / It's noisy.",
        examples: ["What's the village like? - It's a quiet village."],
        mistakeWarning: "Chữ 'like' ở đây nghĩa là 'như thế nào', không phải 'thích'."
      }
    ],
    practice: [
      { id: "g4_gs_u11_q1", type: "mcq", prompt: "Where do you live? — I live _____ 45 Nguyen Hue Street.", options: ["in", "on", "at", "to"], answer: "at", explanation: "Có số nhà cụ thể (45) nên dùng giới từ 'at'." },
      { id: "g4_gs_u11_q2", type: "mcq", prompt: "What's the city like? — _____", options: ["I like the city.", "It's a busy city.", "I live in the city.", "Yes, it is."], answer: "It's a busy city.", explanation: "Câu hỏi 'What's ... like?' hỏi đặc điểm nơi chốn." },
      { id: "g4_gs_u11_q3", type: "fill", prompt: "Điền tính từ trái nghĩa với 'quiet' (yên tĩnh): n_isy (ồn ào - gõ cả từ)", answer: "noisy", explanation: "'noisy' là ồn ào." },
      { id: "g4_gs_u11_q4", type: "mcq", prompt: "Từ 'busy' khi nói về đường phố có nghĩa là gì?", options: ["vắng vẻ", "yên tĩnh", "đông đúc, nhộn nhịp", "nhỏ bé"], answer: "đông đúc, nhộn nhịp", explanation: "'busy street' là con đường đông đúc, nhộn nhịp." },
      { id: "g4_gs_u11_q5", type: "fill", prompt: "Hoàn thành câu: Where do you _____? - I live in Hoa Binh Road.", answer: "live", explanation: "'live' nghĩa là sống." }
    ]
  },
  {
    id: "unit12",
    title: "Unit 12: Jobs",
    description: "Mở rộng nghề nghiệp (factory worker, office worker, actor...) và hỏi nơi làm việc ('Where does he/she work?').",
    vocab: [
      { word: "factory worker", pos: "cụm danh từ", ipa: "/ˈfæktri ˈwɜːkə(r)/", meaning: "công nhân nhà máy", example: "My uncle is a factory worker.", exampleVi: "Chú tớ là công nhân nhà máy." },
      { word: "office worker", pos: "cụm danh từ", ipa: "/ˈɒfɪs ˈwɜːkə(r)/", meaning: "nhân viên văn phòng", example: "My aunt is an office worker.", exampleVi: "Cô tớ là nhân viên văn phòng." },
      { word: "actor", pos: "danh từ", ipa: "/ˈæktə(r)/", meaning: "diễn viên (nam)", example: "He is a famous actor.", exampleVi: "Anh ấy là một diễn viên nổi tiếng." },
      { word: "nursing home", pos: "cụm danh từ", ipa: "/ˈnɜːsɪŋ həʊm/", meaning: "viện dưỡng lão", example: "She works at a nursing home.", exampleVi: "Cô ấy làm việc tại một viện dưỡng lão." },
      { word: "hospital", pos: "danh từ", ipa: "/ˈhɒspɪtl/", meaning: "bệnh viện", example: "A doctor works in a hospital.", exampleVi: "Bác sĩ làm việc ở bệnh viện." },
      { word: "work", pos: "động từ", ipa: "/wɜːk/", meaning: "làm việc", example: "Where does your father work?", exampleVi: "Bố bạn làm việc ở đâu?" }
    ],
    grammar: [
      {
        title: "Hỏi nghề nghiệp và nơi làm việc của người thân",
        explanation: "- Nghề nghiệp: 'What does he/she do?' -> 'He's/She's a/an + [nghề].'\n- Nơi làm việc: 'Where does he/she work?' -> 'He/She works + [in/at/on] + [nơi].'",
        formula: "What does he/she do? --> He's/She's a/an...\nWhere does he/she work? --> He/She works in/at/on...",
        examples: ["What does your mother do? - She's an office worker.", "Where does she work? - She works in an office."],
        mistakeWarning: "Khi trả lời 'He/She works...', nhớ thêm 's' vào sau 'work'! Còn trong câu hỏi 'Where does he work?' thì KHÔNG thêm 's'."
      },
      {
        title: "Dùng 'an' trước 'actor' và 'office worker'",
        explanation: "an actor, an office worker (bắt đầu bằng nguyên âm a, o).",
        formula: "an actor | an office worker | a factory worker",
        examples: ["He's an actor."],
        mistakeWarning: "Không viết 'a office worker'."
      }
    ],
    practice: [
      { id: "g4_gs_u12_q1", type: "mcq", prompt: "What does your mother do? — She's _____ office worker.", options: ["a", "an", "the", "no word"], answer: "an", explanation: "'office' bắt đầu bằng nguyên âm 'o' nên dùng 'an'." },
      { id: "g4_gs_u12_q2", type: "mcq", prompt: "Where does your father work? — He _____ in a factory.", options: ["work", "works", "working", "to work"], answer: "works", explanation: "Chủ ngữ 'He' ở thì Hiện tại đơn nên 'work' thêm 's' thành 'works'." },
      { id: "g4_gs_u12_q3", type: "fill", prompt: "Điền từ có nghĩa là 'diễn viên': _ct_r (gõ cả từ)", answer: "actor", explanation: "'actor' là diễn viên." },
      { id: "g4_gs_u12_q4", type: "mcq", prompt: "Nơi nào là 'viện dưỡng lão'?", options: ["hospital", "factory", "nursing home", "office"], answer: "nursing home", explanation: "'nursing home' là viện dưỡng lão." },
      { id: "g4_gs_u12_q5", type: "fill", prompt: "Hoàn thành câu: Where _____ your sister work? - In a hospital.", answer: "does", explanation: "'your sister' là số ít -> mượn trợ động từ 'does'." }
    ]
  },
  {
    id: "unit13",
    title: "Unit 13: Appearance",
    description: "Miêu tả ngoại hình (tall, short, slim, big, long hair, round face) và mẫu câu 'What does he/she look like?'.",
    vocab: [
      { word: "tall", pos: "tính từ", ipa: "/tɔːl/", meaning: "cao", example: "He's tall and slim.", exampleVi: "Anh ấy cao và mảnh khảnh." },
      { word: "short", pos: "tính từ", ipa: "/ʃɔːt/", meaning: "thấp / ngắn", example: "She has short hair.", exampleVi: "Cô ấy có mái tóc ngắn." },
      { word: "slim", pos: "tính từ", ipa: "/slɪm/", meaning: "mảnh khảnh, thon gọn", example: "My sister is slim.", exampleVi: "Chị gái tớ dáng mảnh khảnh." },
      { word: "round", pos: "tính từ", ipa: "/raʊnd/", meaning: "tròn", example: "She has a round face.", exampleVi: "Cô ấy có khuôn mặt tròn." },
      { word: "long", pos: "tính từ", ipa: "/lɒŋ/", meaning: "dài", example: "She has long hair.", exampleVi: "Cô ấy có mái tóc dài." },
      { word: "look like", pos: "cụm động từ", ipa: "/lʊk laɪk/", meaning: "trông như thế nào", example: "What does he look like?", exampleVi: "Anh ấy trông như thế nào?" }
    ],
    grammar: [
      {
        title: "Hỏi ngoại hình: 'What does he/she look like?'",
        explanation: "- Miêu tả dáng người (cao, thấp, gầy, to): dùng 'He's / She's + [tall / short / slim / big].'\n- Miêu tả bộ phận (tóc, mắt, mặt): dùng 'He / She has + [long hair / big eyes / a round face].'",
        formula: "Dáng: He's/She's + [tính từ]. | Bộ phận: He/She has + [tính từ] + [danh từ].",
        examples: ["What does she look like? - She's tall. She has long hair."],
        mistakeWarning: "Không nhầm 'What does he look like?' (ngoại hình) với 'What does he like?' (sở thích)! Ngoài ra, dùng 'a round face' (có 'a') nhưng 'long hair' (không có 'a')."
      },
      {
        title: "Trật tự tính từ trước 'hair': [Độ dài] + [Màu sắc] + hair",
        explanation: "long black hair (tóc đen dài), short brown hair (tóc nâu ngắn).",
        formula: "has + [long/short] + [black/brown/blonde] + hair",
        examples: ["She has long black hair."],
        mistakeWarning: "Độ dài luôn đứng trước màu sắc!"
      }
    ],
    practice: [
      { id: "g4_gs_u13_q1", type: "mcq", prompt: "What does your brother look like? — _____", options: ["He likes football.", "He's tall and slim.", "He's a student.", "He's ten years old."], answer: "He's tall and slim.", explanation: "'What does ... look like?' hỏi ngoại hình -> trả lời 'He's tall and slim.'." },
      { id: "g4_gs_u13_q2", type: "mcq", prompt: "Chọn câu miêu tả đúng:", options: ["She has a long hair.", "She is long hair.", "She has long black hair.", "She has black long hair."], answer: "She has long black hair.", explanation: "'hair' không dùng 'a', dùng 'has', và độ dài (long) đứng trước màu sắc (black)." },
      { id: "g4_gs_u13_q3", type: "fill", prompt: "Điền từ có nghĩa là 'mảnh khảnh': sl_m (gõ cả từ)", answer: "slim", explanation: "'slim' nghĩa là mảnh khảnh, thon thả." },
      { id: "g4_gs_u13_q4", type: "mcq", prompt: "My little sister has a _____ face.", options: ["tall", "slim", "round", "short"], answer: "round", explanation: "'a round face' là khuôn mặt tròn." },
      { id: "g4_gs_u13_q5", type: "fill", prompt: "Hoàn thành câu: What does she _____ like? - She's short.", answer: "look", explanation: "Cụm từ hỏi ngoại hình là 'look like'." }
    ]
  },
  {
    id: "unit14",
    title: "Unit 14: Daily activities",
    description: "Các hoạt động buổi sáng/tối ở nhà (watch TV, wash the clothes, clean the floor...) và câu hỏi 'When do you...?'.",
    vocab: [
      { word: "watch TV", pos: "cụm động từ", ipa: "/wɒtʃ ˌtiː ˈviː/", meaning: "xem ti-vi", example: "I watch TV in the evening.", exampleVi: "Tớ xem TV vào buổi tối." },
      { word: "wash the clothes", pos: "cụm động từ", ipa: "/wɒʃ ðə kləʊðz/", meaning: "giặt quần áo", example: "I wash the clothes on Sundays.", exampleVi: "Tớ giặt quần áo vào Chủ nhật." },
      { word: "clean the floor", pos: "cụm động từ", ipa: "/kliːn ðə flɔː(r)/", meaning: "lau sàn nhà", example: "My sister cleans the floor.", exampleVi: "Chị tớ lau sàn nhà." },
      { word: "help with the cooking", pos: "cụm động từ", ipa: "/help wɪð ðə ˈkʊkɪŋ/", meaning: "phụ giúp nấu ăn", example: "I help my mum with the cooking.", exampleVi: "Tớ phụ mẹ nấu ăn." },
      { word: "in the morning", pos: "cụm trạng từ", ipa: "/ɪn ðə ˈmɔːnɪŋ/", meaning: "vào buổi sáng", example: "I read books in the morning.", exampleVi: "Tớ đọc sách vào buổi sáng." },
      { word: "at noon", pos: "cụm trạng từ", ipa: "/æt nuːn/", meaning: "vào buổi trưa", example: "We have lunch at noon.", exampleVi: "Chúng tớ ăn trưa vào buổi trưa." }
    ],
    grammar: [
      {
        title: "Giới từ chỉ các buổi trong ngày: in vs at",
        explanation: "- Dùng 'in': in the morning (sáng), in the afternoon (chiều), in the evening (tối).\n- Dùng 'at': at noon (trưa), at night (đêm).",
        formula: "in the morning/afternoon/evening  |  at noon / at night",
        examples: ["I wash the dishes in the evening.", "We sleep at night."],
        mistakeWarning: "Lỗi sai hay gặp: viết 'in noon' hoặc 'in night' -> SAI! Trưa và đêm phải dùng 'at'!"
      },
      {
        title: "Hỏi thời điểm làm việc nhà: 'When do you + V?'",
        explanation: "Trả lời: 'I + V + in the morning / at noon / on Sundays.'.",
        formula: "When do you [watch TV]? --> I [watch TV] in the evening.",
        examples: ["When do you clean the floor? - In the afternoon."],
        mistakeWarning: "Nhớ phát âm 'clothes' (/kləʊðz/) chỉ có 1 âm tiết."
      }
    ],
    practice: [
      { id: "g4_gs_u14_q1", type: "mcq", prompt: "Chọn giới từ đúng: My family has lunch _____ noon.", options: ["in", "on", "at", "to"], answer: "at", explanation: "Với 'noon' (buổi trưa) và 'night' (ban đêm) dùng giới từ 'at'." },
      { id: "g4_gs_u14_q2", type: "mcq", prompt: "I help my mum _____ the cooking in the evening.", options: ["with", "at", "on", "for"], answer: "with", explanation: "Cụm từ đúng là 'help someone with something' -> 'help my mum with the cooking'." },
      { id: "g4_gs_u14_q3", type: "fill", prompt: "Điền 1 giới từ: She watches TV _____ the evening.", answer: "in", explanation: "Với 'the evening' dùng giới từ 'in'." },
      { id: "g4_gs_u14_q4", type: "mcq", prompt: "Cụm từ 'wash the clothes' có nghĩa là gì?", options: ["lau sàn", "giặt quần áo", "rửa bát", "nấu ăn"], answer: "giặt quần áo", explanation: "'wash the clothes' là giặt quần áo." },
      { id: "g4_gs_u14_q5", type: "fill", prompt: "Hoàn thành câu: I _____ the floor on Saturdays. (lau dọn)", answer: "clean", explanation: "'clean the floor' là lau sàn nhà." }
    ]
  },
  {
    id: "unit15",
    title: "Unit 15: My family's weekends",
    description: "Địa điểm giải trí cuối tuần (cinema, shopping centre, sports centre, swimming pool) và câu hỏi 'Where does he/she go...?'.",
    vocab: [
      { word: "cinema", pos: "danh từ", ipa: "/ˈsɪnəmə/", meaning: "rạp chiếu phim", example: "He goes to the cinema on Saturdays.", exampleVi: "Cậu ấy đi rạp chiếu phim vào thứ Bảy." },
      { word: "shopping centre", pos: "cụm danh từ", ipa: "/ˈʃɒpɪŋ ˈsentə(r)/", meaning: "trung tâm mua sắm", example: "My mum goes to the shopping centre.", exampleVi: "Mẹ tớ đi trung tâm mua sắm." },
      { word: "sports centre", pos: "cụm danh từ", ipa: "/ˈspɔːts ˈsentə(r)/", meaning: "trung tâm thể thao", example: "We play badminton at the sports centre.", exampleVi: "Chúng tớ chơi cầu lông ở trung tâm thể thao." },
      { word: "swimming pool", pos: "cụm danh từ", ipa: "/ˈswɪmɪŋ puːl/", meaning: "bể bơi / hồ bơi", example: "She goes to the swimming pool on Sundays.", exampleVi: "Cô ấy đi bể bơi vào Chủ nhật." },
      { word: "stay at home", pos: "cụm động từ", ipa: "/steɪ æt həʊm/", meaning: "ở nhà", example: "On rainy days, I stay at home.", exampleVi: "Vào ngày mưa, tớ ở nhà." },
      { word: "weekend", pos: "danh từ", ipa: "/ˌwiːkˈend/", meaning: "cuối tuần", example: "What does he do at the weekend?", exampleVi: "Cậu ấy làm gì vào cuối tuần?" }
    ],
    grammar: [
      {
        title: "Hỏi người khác đi đâu vào cuối tuần: 'Where does he/she go on Saturdays?'",
        explanation: "Trong câu trả lời với 'He / She', động từ 'go' phải thêm '-es' thành 'goes'!",
        formula: "Where does he/she go? --> He/She goes to the + [cinema / swimming pool...].",
        examples: ["Where does Nam go on Sundays? - He goes to the sports centre."],
        mistakeWarning: "Lỗi sai kinh điển: Viết 'He go to the cinema.' (thiếu -es ở 'goes') hoặc 'He goes cinema' (thiếu 'to the')!"
      },
      {
        title: "Hỏi hoạt động của người khác: 'What does he/she do on Sundays?'",
        explanation: "Trả lời bằng động từ chia số ít (cooks, swims, stays, watches...).",
        formula: "What does he/she do? --> He/She + V-s/es.",
        examples: ["What does she do on Sundays? - She stays at home."],
        mistakeWarning: "Cụm từ 'at the weekend' hoặc 'on weekends' đều đúng."
      }
    ],
    practice: [
      { id: "g4_gs_u15_q1", type: "mcq", prompt: "Where does your sister go on Sundays? — She _____ to the swimming pool.", options: ["go", "goes", "going", "to go"], answer: "goes", explanation: "Chủ ngữ 'She' ở thì Hiện tại đơn -> 'go' thêm '-es' thành 'goes'." },
      { id: "g4_gs_u15_q2", type: "mcq", prompt: "Nơi nào để xem phim màn ảnh rộng?", options: ["sports centre", "shopping centre", "cinema", "swimming pool"], answer: "cinema", explanation: "'cinema' là rạp chiếu phim." },
      { id: "g4_gs_u15_q3", type: "fill", prompt: "Điền 1 từ còn thiếu: On Sundays, my dad stays _____ home.", answer: "at", explanation: "Cụm từ chuẩn là 'stay at home' (ở nhà)." },
      { id: "g4_gs_u15_q4", type: "mcq", prompt: "Where _____ your brother go on Saturdays?", options: ["do", "does", "is", "are"], answer: "does", explanation: "'your brother' là số ít -> mượn 'does'." },
      { id: "g4_gs_u15_q5", type: "fill", prompt: "Hoàn thành câu: We play basketball at the _____ centre. (thể thao)", answer: "sports", explanation: "'sports centre' là trung tâm thể thao." }
    ]
  },
  {
    id: "unit16",
    title: "Unit 16: Weather",
    description: "Từ vựng thời tiết (sunny, rainy, windy, cloudy), cửa hàng (bakery, bookshop, food stall) và 'What was the weather like?'.",
    vocab: [
      { word: "sunny", pos: "tính từ", ipa: "/ˈsʌni/", meaning: "có nắng", example: "It was sunny yesterday.", exampleVi: "Hôm qua trời có nắng." },
      { word: "rainy", pos: "tính từ", ipa: "/ˈreɪni/", meaning: "có mưa", example: "It's rainy today.", exampleVi: "Hôm nay trời có mưa." },
      { word: "windy", pos: "tính từ", ipa: "/ˈwɪndi/", meaning: "có gió", example: "It was windy last weekend.", exampleVi: "Cuối tuần trước trời có gió." },
      { word: "cloudy", pos: "tính từ", ipa: "/ˈklaʊdi/", meaning: "nhiều mây", example: "What was the weather like? - It was cloudy.", exampleVi: "Thời tiết hôm đó thế nào? - Trời nhiều mây." },
      { word: "bakery", pos: "danh từ", ipa: "/ˈbeɪkəri/", meaning: "tiệm bánh mì", example: "Let's go to the bakery!", exampleVi: "Chúng ta hãy đến tiệm bánh nhé!" },
      { word: "bookshop", pos: "danh từ", ipa: "/ˈbʊkʃɒp/", meaning: "hiệu sách", example: "Do you want to go to the bookshop?", exampleVi: "Bạn có muốn đến hiệu sách không?" }
    ],
    grammar: [
      {
        title: "Hỏi thời tiết trong quá khứ: 'What was the weather like last weekend?'",
        explanation: "Thay 'is' bằng 'was' để hỏi thời tiết hôm qua/tuần trước. Trả lời: 'It was + [sunny / rainy / windy / cloudy].'.",
        formula: "What was the weather like? --> It was + [tính từ thời tiết].",
        examples: ["What was the weather like yesterday? - It was rainy."],
        mistakeWarning: "Không dùng 'It is' để trả lời cho câu hỏi có 'was'!"
      },
      {
        title: "Rủ bạn đi đâu đó: 'Do you want to go to the ...?'",
        explanation: "Đồng ý: 'Great! Let's go.'. Từ chối: 'Sorry, I can't.'.",
        formula: "Do you want to go to the [bakery / bookshop]? --> Great! Let's go.",
        examples: ["Do you want to go to the food stall? - Great! Let's go."],
        mistakeWarning: "Nhớ có 'to' sau 'want' và 'to the' sau 'go': 'want to go to the...'."
      }
    ],
    practice: [
      { id: "g4_gs_u16_q1", type: "mcq", prompt: "What was the weather like yesterday? — _____", options: ["It's sunny.", "It was sunny.", "It is rain.", "It was sun."], answer: "It was sunny.", explanation: "Câu hỏi quá khứ ('was', 'yesterday') trả lời bằng 'It was + tính từ thời tiết'." },
      { id: "g4_gs_u16_q2", type: "mcq", prompt: "Nơi nào bán bánh mì và bánh ngọt?", options: ["bookshop", "bakery", "cinema", "sports centre"], answer: "bakery", explanation: "'bakery' là tiệm bánh." },
      { id: "g4_gs_u16_q3", type: "fill", prompt: "Điền tính từ thời tiết 'có mưa': r_iny (gõ cả từ)", answer: "rainy", explanation: "'rainy' là có mưa." },
      { id: "g4_gs_u16_q4", type: "mcq", prompt: "Do you want _____ to the bookshop?", options: ["go", "going", "to go", "goes"], answer: "to go", explanation: "Sau 'want' dùng 'to + V' -> 'want to go'." },
      { id: "g4_gs_u16_q5", type: "fill", prompt: "Hoàn thành câu: It was _____ yesterday, so we flew kites. (có gió)", answer: "windy", explanation: "'windy' là có gió." }
    ]
  },
  {
    id: "unit17",
    title: "Unit 17: In the city",
    description: "Biển báo giao thông (stop, go straight, turn left, turn right) và cách hỏi đường ('How can I get to...?').",
    vocab: [
      { word: "go straight", pos: "cụm động từ", ipa: "/ɡəʊ streɪt/", meaning: "đi thẳng", example: "Go straight ahead.", exampleVi: "Hãy đi thẳng về phía trước." },
      { word: "turn left", pos: "cụm động từ", ipa: "/tɜːn left/", meaning: "rẽ trái", example: "Turn left at the corner.", exampleVi: "Hãy rẽ trái ở góc đường." },
      { word: "turn right", pos: "cụm động từ", ipa: "/tɜːn raɪt/", meaning: "rẽ phải", example: "Turn right, then go straight.", exampleVi: "Rẽ phải, sau đó đi thẳng." },
      { word: "stop", pos: "động từ", ipa: "/stɒp/", meaning: "dừng lại", example: "The sign says 'Stop'.", exampleVi: "Biển báo ghi là 'Dừng lại'." },
      { word: "turn round", pos: "cụm động từ", ipa: "/tɜːn raʊnd/", meaning: "quay đầu lại", example: "Don't turn round here.", exampleVi: "Đừng quay đầu xe ở đây." },
      { word: "get to", pos: "cụm động từ", ipa: "/ɡet tuː/", meaning: "đi đến (nơi nào)", example: "How can I get to the bookshop?", exampleVi: "Làm thế nào để tôi đến được hiệu sách?" }
    ],
    grammar: [
      {
        title: "Hỏi đường đi: 'Excuse me, how can I get to the ...?'",
        explanation: "Khi hỏi đường người lạ, bắt đầu bằng 'Excuse me,' (Xin lỗi cho tôi hỏi) rồi hỏi 'how can I get to the + [địa điểm]?'.",
        formula: "How can I get to the [bakery / cinema]? --> Go straight / Turn left / Turn right.",
        examples: ["How can I get to the bookshop? - Go straight and turn left."],
        mistakeWarning: "Không dùng 'to' trước 'straight' (chỉ nói 'Go straight', KHÔNG nói 'Go to straight')."
      },
      {
        title: "Hỏi ý nghĩa biển báo: 'What does it say?'",
        explanation: "Trả lời: 'It says 'Stop' / 'Go straight' / 'Turn right'.'.",
        formula: "What does it say? --> It says '...'.",
        examples: ["What does that sign say? - It says 'Stop'."],
        mistakeWarning: "Nhớ thêm 's' vào 'say' -> 'It says'."
      }
    ],
    practice: [
      { id: "g4_gs_u17_q1", type: "mcq", prompt: "Cụm từ nào có nghĩa là 'rẽ trái'?", options: ["turn right", "go straight", "turn left", "turn round"], answer: "turn left", explanation: "'turn left' là rẽ trái." },
      { id: "g4_gs_u17_q2", type: "mcq", prompt: "Excuse me, how can I _____ to the cinema?", options: ["go to", "get", "getting", "gets"], answer: "get", explanation: "Mẫu câu hỏi đường là 'how can I get to the...?'." },
      { id: "g4_gs_u17_q3", type: "fill", prompt: "Điền từ có nghĩa là 'đi thẳng': Go _____ (gõ 1 từ)", answer: "straight", explanation: "'Go straight' là đi thẳng." },
      { id: "g4_gs_u17_q4", type: "mcq", prompt: "What does the red sign say? — It _____ 'Stop'.", options: ["say", "says", "saying", "to say"], answer: "says", explanation: "Chủ ngữ 'It' -> 'say' thêm 's' thành 'says'." },
      { id: "g4_gs_u17_q5", type: "fill", prompt: "Hoàn thành câu: Turn _____ at the traffic lights. (rẽ phải)", answer: "right", explanation: "'turn right' là rẽ phải." }
    ]
  },
  {
    id: "unit18",
    title: "Unit 18: At the shopping centre",
    description: "Hỏi giá tiền ('How much is/are...?'), vị trí cửa hàng (near, behind, between, opposite) và trang phục.",
    vocab: [
      { word: "T-shirt", pos: "danh từ", ipa: "/ˈtiː ʃɜːt/", meaning: "áo phông", example: "How much is this T-shirt?", exampleVi: "Chiếc áo phông này giá bao nhiêu?" },
      { word: "skirt", pos: "danh từ", ipa: "/skɜːt/", meaning: "chân váy", example: "The skirt is sixty thousand dong.", exampleVi: "Chiếc chân váy giá sáu mươi nghìn đồng." },
      { word: "jeans", pos: "danh từ số nhiều", ipa: "/dʒiːnz/", meaning: "quần bò / quần jean", example: "How much are these jeans?", exampleVi: "Chiếc quần jean này giá bao nhiêu?" },
      { word: "shoes", pos: "danh từ số nhiều", ipa: "/ʃuːz/", meaning: "đôi giày", example: "The shoes are ninety thousand dong.", exampleVi: "Đôi giày giá chín mươi nghìn đồng." },
      { word: "thousand", pos: "số từ", ipa: "/ˈθaʊznd/", meaning: "nghìn (1.000)", example: "It's fifty thousand dong.", exampleVi: "Nó giá năm mươi nghìn đồng." },
      { word: "gift shop", pos: "cụm danh từ", ipa: "/ˈɡɪft ʃɒp/", meaning: "cửa hàng quà tặng", example: "The gift shop is opposite the bakery.", exampleVi: "Cửa hàng quà tặng đối diện tiệm bánh." }
    ],
    grammar: [
      {
        title: "Hỏi giá tiền: 'How much is...?' (số ít) vs 'How much are...?' (số nhiều)",
        explanation: "- 1 món (T-shirt, skirt, hat): 'How much is this/the [T-shirt]?' -> 'It's + [giá tiền].'\n- Đồ số nhiều (jeans, shoes, shorts): 'How much are these/the [jeans]?' -> 'They're + [giá tiền].'",
        formula: "How much is...? -> It's...  |  How much are...? -> They're...",
        examples: ["How much is the skirt? - It's eighty thousand dong.", "How much are the shoes? - They're ninety thousand dong."],
        mistakeWarning: "Không thêm 's' vào 'thousand' và 'dong' khi nói giá tiền (fifty thousand dong, KHÔNG viết fifty thousands dongs)!"
      },
      {
        title: "Giới từ chỉ vị trí cửa hàng: behind, between, opposite, near",
        explanation: "behind (đằng sau), between A and B (ở giữa), opposite (đối diện), near (ở gần).",
        formula: "The [cửa hàng 1] is + [giới từ] + the [cửa hàng 2].",
        examples: ["The bookshop is behind the bakery."],
        mistakeWarning: "'between' luôn đi với 'and'."
      }
    ],
    practice: [
      { id: "g4_gs_u18_q1", type: "mcq", prompt: "Chọn câu hỏi giá tiền ĐÚNG cho quần jean:", options: ["How much is the jeans?", "How much are the jeans?", "How many are the jeans?", "How much is this jeans?"], answer: "How much are the jeans?", explanation: "'jeans' luôn ở dạng số nhiều nên phải dùng 'How much are...'." },
      { id: "g4_gs_u18_q2", type: "mcq", prompt: "How much is this T-shirt? — _____", options: ["It's fifty thousands dong.", "It's fifty thousand dong.", "They're fifty thousand dong.", "It's fifty thousand dongs."], answer: "It's fifty thousand dong.", explanation: "'thousand' và 'dong' không thêm 's' khi đi với số đếm." },
      { id: "g4_gs_u18_q3", type: "fill", prompt: "Điền từ có nghĩa là 'nghìn (1.000)': th_us_nd (gõ cả từ)", answer: "thousand", explanation: "'thousand' là nghìn." },
      { id: "g4_gs_u18_q4", type: "mcq", prompt: "The bookshop is _____ the bakery and the gift shop.", options: ["opposite", "behind", "between", "near"], answer: "between", explanation: "Có 'and' nối 2 địa điểm -> dùng 'between ... and ...'." },
      { id: "g4_gs_u18_q5", type: "fill", prompt: "Hoàn thành câu: How _____ are these shoes? - Ninety thousand dong.", answer: "much", explanation: "Hỏi giá tiền dùng 'How much'." }
    ]
  },
  {
    id: "unit19",
    title: "Unit 19: The animal world",
    description: "Động vật hoang dã (giraffes, hippos, lions, crocodiles) và trạng từ chỉ cách thức (beautifully, quickly, loudly, merrily).",
    vocab: [
      { word: "giraffe", pos: "danh từ", ipa: "/dʒəˈrɑːf/", meaning: "hươu cao cổ", example: "What are these animals? - They're giraffes.", exampleVi: "Đây là con vật gì? - Chúng là hươu cao cổ." },
      { word: "hippo", pos: "danh từ", ipa: "/ˈhɪpəʊ/", meaning: "con hà mã", example: "Hippos like swimming in the water.", exampleVi: "Hà mã thích bơi dưới nước." },
      { word: "lion", pos: "danh từ", ipa: "/ˈlaɪən/", meaning: "con sư tử", example: "The lions roar loudly.", exampleVi: "Những con sư tử gầm rất to." },
      { word: "beautifully", pos: "trạng từ", ipa: "/ˈbjuːtɪfli/", meaning: "một cách xinh đẹp, hay", example: "The peacocks dance beautifully.", exampleVi: "Những con công múa rất đẹp." },
      { word: "quickly", pos: "trạng từ", ipa: "/ˈkwɪkli/", meaning: "một cách nhanh chóng", example: "Giraffes run quickly.", exampleVi: "Hươu cao cổ chạy rất nhanh." },
      { word: "loudly", pos: "trạng từ", ipa: "/ˈlaʊdli/", meaning: "một cách ồn ào, to tiếng", example: "The lions roar loudly.", exampleVi: "Sư tử gầm rất to." }
    ],
    grammar: [
      {
        title: "Trạng từ chỉ cách thức (Adverbs of manner) đứng sau động từ",
        explanation: "Để miêu tả con vật làm gì như thế nào, ta thêm '-ly' vào sau tính từ:\n- beautiful -> beautifully\n- quick -> quickly\n- loud -> loudly\n- merry -> merrily (đổi y thành i + ly)",
        formula: "The [con vật] + [động từ] + [trạng từ -ly].",
        examples: ["The birds sing merrily.", "The lions roar loudly."],
        mistakeWarning: "Không dùng tính từ sau động từ thường! Viết 'The peacocks dance beautiful' -> SAI! Phải là 'dance beautifully'."
      },
      {
        title: "Hỏi động vật đang làm gì: 'Why do you like ...?'",
        explanation: "Why do you like giraffes? - Because they run quickly.",
        formula: "Why do you like [animals]? --> Because they + V + [trạng từ].",
        examples: ["Why do you like peacocks? - Because they dance beautifully."],
        mistakeWarning: "Chú ý danh từ số nhiều sau 'like' khi nói chung về loài vật ('like lions', 'like hippos')."
      }
    ],
    practice: [
      { id: "g4_gs_u19_q1", type: "mcq", prompt: "Chọn đáp án đúng: The peacocks dance _____.", options: ["beautiful", "beautifully", "beauty", "beautify"], answer: "beautifully", explanation: "Bổ nghĩa cho động từ 'dance' phải dùng trạng từ 'beautifully'." },
      { id: "g4_gs_u19_q2", type: "mcq", prompt: "The lions roar _____.", options: ["loud", "loudly", "louder", "loudness"], answer: "loudly", explanation: "Sau động từ 'roar' dùng trạng từ 'loudly'." },
      { id: "g4_gs_u19_q3", type: "fill", prompt: "Chuyển tính từ 'quick' thành trạng từ: Giraffes run _____.", answer: "quickly", explanation: "Thêm '-ly' vào 'quick' -> 'quickly'." },
      { id: "g4_gs_u19_q4", type: "mcq", prompt: "Trạng từ của 'merry' (vui vẻ) là:", options: ["merryly", "merrily", "merries", "merrly"], answer: "merrily", explanation: "Tính từ kết thúc bằng phụ âm + 'y' đổi 'y' thành 'i' rồi thêm '-ly' -> 'merrily'." },
      { id: "g4_gs_u19_q5", type: "fill", prompt: "Hoàn thành câu: Why do you like _____? - Because they have long necks. (hươu cao cổ - số nhiều)", answer: "giraffes", explanation: "'giraffes' (số nhiều) nói chung về loài hươu cao cổ." }
    ]
  },
  {
    id: "unit20",
    title: "Unit 20: At summer camp",
    description: "Hoạt động trại hè (building a campfire, putting up a tent, telling a story, tug of war) và thì Hiện tại tiếp diễn.",
    vocab: [
      { word: "building a campfire", pos: "cụm V-ing", ipa: "/ˈbɪldɪŋ ə ˈkæmpfaɪə(r)/", meaning: "đang nhóm lửa trại", example: "They're building a campfire.", exampleVi: "Họ đang nhóm lửa trại." },
      { word: "putting up a tent", pos: "cụm V-ing", ipa: "/ˈpʊtɪŋ ʌp ə tent/", meaning: "đang dựng lều", example: "He's putting up a tent.", exampleVi: "Cậu ấy đang dựng lều." },
      { word: "telling a story", pos: "cụm V-ing", ipa: "/ˈtelɪŋ ə ˈstɔːri/", meaning: "đang kể chuyện", example: "She's telling a story.", exampleVi: "Cô ấy đang kể chuyện." },
      { word: "taking a photo", pos: "cụm V-ing", ipa: "/ˈteɪkɪŋ ə ˈfəʊtəʊ/", meaning: "đang chụp ảnh", example: "Nam is taking a photo.", exampleVi: "Nam đang chụp ảnh." },
      { word: "tug of war", pos: "cụm danh từ", ipa: "/ˌtʌɡ əv ˈwɔː(r)/", meaning: "trò kéo co", example: "They're playing tug of war.", exampleVi: "Họ đang chơi kéo co." },
      { word: "card game", pos: "cụm danh từ", ipa: "/ˈkɑːd ɡeɪm/", meaning: "trò chơi bài", example: "We're playing a card game.", exampleVi: "Chúng tớ đang chơi bài." }
    ],
    grammar: [
      {
        title: "Hỏi nhóm bạn đang làm gì: 'What are they doing?'",
        explanation: "Trả lời: 'They're + V-ing.'.\nChú ý chính tả: put -> putting (gấp đôi t); take -> taking (bỏ e).",
        formula: "What are they doing? --> They're [putting up a tent / playing tug of war].",
        examples: ["What are they doing? - They're building a campfire."],
        mistakeWarning: "Không viết 'puting' (thiếu 1 chữ t) hoặc 'takeing' (còn chữ e)!"
      },
      {
        title: "Cụm từ 'take a photo' và 'tell a story'",
        explanation: "Chụp ảnh dùng 'take a photo' (KHÔNG dùng 'make a photo'). Kể chuyện dùng 'tell a story' (KHÔNG dùng 'say a story').",
        formula: "take a photo | tell a story | put up a tent",
        examples: ["Lucy is taking a photo of the campfire."],
        mistakeWarning: "Ghi nhớ đúng động từ đi kèm (collocation)!"
      }
    ],
    practice: [
      { id: "g4_gs_u20_q1", type: "mcq", prompt: "Chọn đáp án đúng: They're _____ a tent.", options: ["puting up", "putting up", "put up", "to put up"], answer: "putting up", explanation: "'put' gấp đôi chữ 't' khi thêm '-ing' -> 'putting up'." },
      { id: "g4_gs_u20_q2", type: "mcq", prompt: "Chọn động từ đúng: Nam is _____ a photo.", options: ["making", "doing", "taking", "telling"], answer: "taking", explanation: "Cụm từ chuẩn là 'take a photo' -> 'taking a photo'." },
      { id: "g4_gs_u20_q3", type: "fill", prompt: "Điền 1 từ còn thiếu: She is _____ a story to her friends. (đang kể)", answer: "telling", explanation: "'tell a story' -> 'telling a story'." },
      { id: "g4_gs_u20_q4", type: "mcq", prompt: "Trò chơi 'kéo co' trong tiếng Anh là gì?", options: ["card game", "tug of war", "hide-and-seek", "blind man's bluff"], answer: "tug of war", explanation: "'tug of war' là trò kéo co." },
      { id: "g4_gs_u20_q5", type: "fill", prompt: "Hoàn thành câu: They're _____ a campfire. (đang nhóm/xây)", answer: "building", explanation: "'building a campfire' là đang nhóm lửa trại." }
    ]
  }
);

window.ENGLISH_DATA[4].advanced.units.push(
  {
    id: "unit11",
    title: "Unit 11 (Nâng cao): Movers & IOE - Neighbourhood & Adjectives",
    description: "Mở rộng từ vựng khu phố (neighbourhood, tower, cottage, peaceful) và so sánh hơn cơ bản.",
    vocab: [
      { word: "neighbourhood", pos: "danh từ", ipa: "/ˈneɪbəhʊd/", meaning: "khu phố / khu dân cư", example: "My neighbourhood is peaceful.", exampleVi: "Khu phố của tớ rất yên bình." },
      { word: "tower", pos: "danh từ", ipa: "/ˈtaʊə(r)/", meaning: "tòa tháp", example: "She lives in a tall tower.", exampleVi: "Cô ấy sống trong một tòa tháp cao." },
      { word: "cottage", pos: "danh từ", ipa: "/ˈkɒtɪdʒ/", meaning: "nhà tranh / nhà nhỏ ở quê", example: "They live in a cosy cottage.", exampleVi: "Họ sống trong một ngôi nhà nhỏ ấm cúng." },
      { word: "crowded", pos: "tính từ", ipa: "/ˈkraʊdɪd/", meaning: "đông đúc", example: "The city centre is crowded.", exampleVi: "Trung tâm thành phố rất đông đúc." },
      { word: "convenient", pos: "tính từ", ipa: "/kənˈviːniənt/", meaning: "thuận tiện, tiện lợi", example: "Living in the city is convenient.", exampleVi: "Sống ở thành phố rất thuận tiện." },
      { word: "far from", pos: "cụm tính từ", ipa: "/fɑː(r) frɒm/", meaning: "xa (nơi nào đó)", example: "My house is far from school.", exampleVi: "Nhà tớ xa trường học." }
    ],
    grammar: [
      {
        title: "Cụm từ 'far from' (xa) >< 'near' (gần)",
        explanation: "'far' đi với giới từ 'from' ('far from school'). Còn 'near' KHÔNG đi với 'from' hay 'to' ('near school').",
        formula: "far from [nơi]  |  near [nơi]",
        examples: ["The village is far from the city."],
        mistakeWarning: "Đề IOE hay bẫy: 'near from my house' -> SAI! Hoặc 'far my house' (thiếu from) -> SAI!"
      },
      {
        title: "So sánh hơn với tính từ ngắn: '[adj]-er + than'",
        explanation: "The city is noisier than the countryside. (noisy -> noisier).",
        formula: "A + is + [adj-er] + than + B.",
        examples: ["A tower is taller than a cottage."],
        mistakeWarning: "Tính từ kết thúc bằng 'y' (noisy, busy) đổi 'y' thành 'ier' (noisier, busier)."
      }
    ],
    practice: [
      { id: "g4_adv_u11_q1", type: "mcq", prompt: "[IOE] Chọn giới từ đúng: My school is far _____ my house.", options: ["to", "at", "from", "with"], answer: "from", explanation: "Cụm tính từ đúng là 'far from' (xa)." },
      { id: "g4_adv_u11_q2", type: "mcq", prompt: "[Movers] The city is _____ than the village.", options: ["noisy", "noisier", "noisiest", "more noisy"], answer: "noisier", explanation: "So sánh hơn của 'noisy' là 'noisier'." },
      { id: "g4_adv_u11_q3", type: "fill", prompt: "Điền từ có nghĩa là 'tòa tháp': t_w_r (gõ cả từ)", answer: "tower", explanation: "'tower' là tòa tháp." },
      { id: "g4_adv_u11_q4", type: "mcq", prompt: "Từ 'convenient' có nghĩa là gì?", options: ["ồn ào", "thuận tiện", "yên tĩnh", "đông đúc"], answer: "thuận tiện", explanation: "'convenient' nghĩa là thuận tiện, tiện lợi." },
      { id: "g4_adv_u11_q5", type: "fill", prompt: "Hoàn thành câu: They live in a small _____ in the countryside. (nhà nhỏ ở quê)", answer: "cottage", explanation: "'cottage' là nhà nhỏ ở nông thôn." }
    ]
  },
  {
    id: "unit12",
    title: "Unit 12 (Nâng cao): Movers & IOE - Professions & Responsibilities",
    description: "Mở rộng nghề nghiệp (dentist, reporter, firefighter, chef) và miêu tả công việc của từng nghề.",
    vocab: [
      { word: "dentist", pos: "danh từ", ipa: "/ˈdentɪst/", meaning: "nha sĩ", example: "A dentist takes care of our teeth.", exampleVi: "Nha sĩ chăm sóc răng cho chúng ta." },
      { word: "firefighter", pos: "danh từ", ipa: "/ˈfaɪəfaɪtə(r)/", meaning: "lính cứu hỏa", example: "Firefighters put out fires.", exampleVi: "Lính cứu hỏa dập tắt đám cháy." },
      { word: "reporter", pos: "danh từ", ipa: "/rɪˈpɔːtə(r)/", meaning: "phóng viên", example: "She is a TV reporter.", exampleVi: "Cô ấy là phóng viên truyền hình." },
      { word: "actress", pos: "danh từ", ipa: "/ˈæktrəs/", meaning: "nữ diễn viên", example: "She is a talented actress.", exampleVi: "Cô ấy là một nữ diễn viên tài năng." },
      { word: "patient", pos: "danh từ", ipa: "/ˈpeɪʃnt/", meaning: "bệnh nhân", example: "Doctors help sick patients.", exampleVi: "Bác sĩ giúp đỡ các bệnh nhân bị ốm." },
      { word: "uniform", pos: "danh từ", ipa: "/ˈjuːnɪfɔːm/", meaning: "đồng phục", example: "Nurses wear a white uniform.", exampleVi: "Y tá mặc đồng phục trắng." }
    ],
    grammar: [
      {
        title: "Phân biệt 'actor' (nam diễn viên) và 'actress' (nữ diễn viên)",
        explanation: "He is an actor. She is an actress. Cả hai đều bắt đầu bằng 'a' nên dùng mạo từ 'an'.",
        formula: "an actor (nam) | an actress (nữ)",
        examples: ["My aunt is an actress."],
        mistakeWarning: "Chú ý từ 'uniform' bắt đầu bằng chữ 'u' nhưng đọc là /ˈjuːnɪfɔːm/ (âm phụ âm /j/) nên dùng 'A uniform', KHÔNG dùng 'an uniform'!"
      },
      {
        title: "Cụm từ 'take care of' (chăm sóc)",
        explanation: "Doctors and nurses take care of patients.",
        formula: "take care of + [ai đó]",
        examples: ["A dentist takes care of people's teeth."],
        mistakeWarning: "Nhớ chia 'takes' khi chủ ngữ là số ít."
      }
    ],
    practice: [
      { id: "g4_adv_u12_q1", type: "mcq", prompt: "[IOE] Bẫy mạo từ: A nurse wears _____ white uniform.", options: ["a", "an", "the", "no word"], answer: "a", explanation: "'white' (và cả 'uniform' /juː/) đều bắt đầu bằng âm phụ âm nên dùng 'a'." },
      { id: "g4_adv_u12_q2", type: "mcq", prompt: "[Movers] Who takes care of your teeth?", options: ["A reporter", "A dentist", "A firefighter", "An actor"], answer: "A dentist", explanation: "'dentist' là nha sĩ (chăm sóc răng)." },
      { id: "g4_adv_u12_q3", type: "fill", prompt: "Điền từ có nghĩa là 'lính cứu hỏa': f_ref_ghter (gõ cả từ)", answer: "firefighter", explanation: "'firefighter' là lính cứu hỏa." },
      { id: "g4_adv_u12_q4", type: "mcq", prompt: "Nữ diễn viên trong tiếng Anh là gì?", options: ["actor", "actress", "reporter", "patient"], answer: "actress", explanation: "'actress' là nữ diễn viên." },
      { id: "g4_adv_u12_q5", type: "fill", prompt: "Hoàn thành câu: Doctors help sick _____ in the hospital. (bệnh nhân - số nhiều)", answer: "patients", explanation: "'patients' là các bệnh nhân." }
    ]
  },
  {
    id: "unit13",
    title: "Unit 13 (Nâng cao): Movers & IOE - Describing People & Comparisons",
    description: "Mở rộng tính từ ngoại hình (curly, straight, blonde, beard, moustache) và so sánh hơn 'taller than'.",
    vocab: [
      { word: "curly", pos: "tính từ", ipa: "/ˈkɜːli/", meaning: "xoăn (tóc)", example: "She has curly hair.", exampleVi: "Cô ấy có mái tóc xoăn." },
      { word: "straight", pos: "tính từ", ipa: "/streɪt/", meaning: "thẳng (tóc)", example: "My sister has straight black hair.", exampleVi: "Chị tớ có mái tóc đen thẳng." },
      { word: "blonde", pos: "tính từ", ipa: "/blɒnd/", meaning: "vàng hoe (tóc)", example: "Lucy has long blonde hair.", exampleVi: "Lucy có mái tóc vàng dài." },
      { word: "beard", pos: "danh từ", ipa: "/bɪəd/", meaning: "râu quai nón", example: "My grandpa has a white beard.", exampleVi: "Ông tớ có bộ râu trắng." },
      { word: "glasses", pos: "danh từ số nhiều", ipa: "/ˈɡlɑːsɪz/", meaning: "kính mắt", example: "He wears glasses.", exampleVi: "Cậu ấy đeo kính." },
      { word: "oval", pos: "tính từ", ipa: "/ˈəʊvl/", meaning: "hình trái xoan", example: "She has an oval face.", exampleVi: "Cô ấy có khuôn mặt trái xoan." }
    ],
    grammar: [
      {
        title: "So sánh chiều cao: 'taller than' / 'shorter than'",
        explanation: "Dùng để so sánh 2 người: A + is + taller/shorter + than + B.",
        formula: "S1 + is + [taller / shorter / slimmer] + than + S2.",
        examples: ["My brother is taller than me."],
        mistakeWarning: "Với 'slim' (1 nguyên âm i + 1 phụ âm m), phải gấp đôi 'm' thành 'slimmer'!"
      },
      {
        title: "Động từ đi với 'glasses': 'wear glasses'",
        explanation: "Đeo kính dùng 'wear glasses' (KHÔNG dùng 'have a glasses').",
        formula: "He/She wears glasses.",
        examples: ["My teacher wears glasses."],
        mistakeWarning: "'oval' bắt đầu bằng nguyên âm 'o' nên dùng 'an oval face'."
      }
    ],
    practice: [
      { id: "g4_adv_u13_q1", type: "mcq", prompt: "[Movers] My father is _____ than my mother.", options: ["tall", "taller", "tallest", "more tall"], answer: "taller", explanation: "Có 'than' là dấu hiệu so sánh hơn -> 'taller'." },
      { id: "g4_adv_u13_q2", type: "mcq", prompt: "[IOE] She has _____ oval face.", options: ["a", "an", "the", "some"], answer: "an", explanation: "'oval' bắt đầu bằng nguyên âm 'o' nên dùng 'an'." },
      { id: "g4_adv_u13_q3", type: "fill", prompt: "Điền từ trái nghĩa với 'straight' (tóc thẳng): c_rly (tóc xoăn - gõ cả từ)", answer: "curly", explanation: "'curly' là tóc xoăn." },
      { id: "g4_adv_u13_q4", type: "mcq", prompt: "Chọn câu đúng:", options: ["He wears a glasses.", "He wears glasses.", "He is wear glasses.", "He wear glasses."], answer: "He wears glasses.", explanation: "'glasses' là số nhiều không dùng 'a', và 'He' đi với 'wears'." },
      { id: "g4_adv_u13_q5", type: "fill", prompt: "Hoàn thành câu: Lucy has long _____ hair. (tóc vàng hoe)", answer: "blonde", acceptableAnswers: ["blonde", "blond"], explanation: "'blonde' là màu vàng hoe." }
    ]
  },
  {
    id: "unit14",
    title: "Unit 14 (Nâng cao): Movers & IOE - Chores & Adverbs of Frequency",
    description: "Mở rộng việc nhà (wash the dishes, water the plants, sweep the floor) và trạng từ 'always, usually, often'.",
    vocab: [
      { word: "wash the dishes", pos: "cụm động từ", ipa: "/wɒʃ ðə ˈdɪʃɪz/", meaning: "rửa bát đĩa", example: "I wash the dishes after dinner.", exampleVi: "Tớ rửa bát sau bữa tối." },
      { word: "water the plants", pos: "cụm động từ", ipa: "/ˈwɔːtə ðə plɑːnts/", meaning: "tưới cây", example: "My dad waters the plants every morning.", exampleVi: "Bố tớ tưới cây mỗi sáng." },
      { word: "sweep the floor", pos: "cụm động từ", ipa: "/swiːp ðə flɔː(r)/", meaning: "quét nhà", example: "She sweeps the floor on Saturdays.", exampleVi: "Cô ấy quét nhà vào thứ Bảy." },
      { word: "make the bed", pos: "cụm động từ", ipa: "/meɪk ðə bed/", meaning: "dọn giường, gấp chăn màn", example: "I always make my bed after getting up.", exampleVi: "Tớ luôn dọn giường sau khi thức dậy." },
      { word: "always", pos: "trạng từ", ipa: "/ˈɔːlweɪz/", meaning: "luôn luôn", example: "She always helps her parents.", exampleVi: "Cô ấy luôn giúp đỡ bố mẹ." },
      { word: "usually", pos: "trạng từ", ipa: "/ˈjuːʒuəli/", meaning: "thường xuyên", example: "I usually read books before bed.", exampleVi: "Tớ thường đọc sách trước khi đi ngủ." }
    ],
    grammar: [
      {
        title: "Cụm từ cố định về việc nhà (Chores)",
        explanation: "make the bed (dọn giường), sweep the floor (quét nhà), mop/clean the floor (lau nhà), wash the dishes (rửa bát), water the plants (tưới cây).",
        formula: "water (động từ) = tưới nước | make the bed = gấp chăn màn",
        examples: ["I usually water the plants in the afternoon."],
        mistakeWarning: "Không dùng 'do the bed'! Phải dùng 'make the bed'."
      },
      {
        title: "Vị trí của 'always / usually' trước động từ thường",
        explanation: "S + always/usually + V.",
        formula: "I always make my bed.",
        examples: ["He usually washes the dishes."],
        mistakeWarning: "Đặt trạng từ tần suất ngay trước động từ thường."
      }
    ],
    practice: [
      { id: "g4_adv_u14_q1", type: "mcq", prompt: "[Movers] Chọn động từ đúng: Every morning, I _____ my bed before breakfast.", options: ["do", "make", "wash", "sweep"], answer: "make", explanation: "Cụm từ chuẩn là 'make one's bed' (dọn giường)." },
      { id: "g4_adv_u14_q2", type: "mcq", prompt: "[IOE] Cụm từ 'tưới cây' trong tiếng Anh là:", options: ["wash the plants", "water the plants", "clean the plants", "drink the plants"], answer: "water the plants", explanation: "'water' (động từ) nghĩa là tưới nước." },
      { id: "g4_adv_u14_q3", type: "fill", prompt: "Điền từ có nghĩa là 'quét nhà': sw_ep the floor (gõ 1 từ)", answer: "sweep", explanation: "'sweep' là quét." },
      { id: "g4_adv_u14_q4", type: "mcq", prompt: "Chọn câu có vị trí từ ĐÚNG:", options: ["I help always my mum.", "I always help my mum.", "Always I help my mum.", "I helping always my mum."], answer: "I always help my mum.", explanation: "'always' đứng trước động từ thường 'help'." },
      { id: "g4_adv_u14_q5", type: "fill", prompt: "Hoàn thành câu: She washes the _____ after dinner. (bát đĩa - số nhiều)", answer: "dishes", explanation: "'wash the dishes' là rửa bát đĩa." }
    ]
  },
  {
    id: "unit15",
    title: "Unit 15 (Nâng cao): Movers & IOE - Weekend Places & Activities",
    description: "Mở rộng địa điểm cuối tuần (amusement park, museum, stadium) và phân biệt 'go + V-ing' vs 'go to the...'.",
    vocab: [
      { word: "amusement park", pos: "cụm danh từ", ipa: "/əˈmjuːzmənt pɑːk/", meaning: "công viên giải trí", example: "We go to the amusement park on Sundays.", exampleVi: "Chúng tớ đi công viên giải trí vào Chủ nhật." },
      { word: "museum", pos: "danh từ", ipa: "/mjuˈziːəm/", meaning: "viện bảo tàng", example: "They visited the history museum.", exampleVi: "Họ đã tham quan bảo tàng lịch sử." },
      { word: "stadium", pos: "danh từ", ipa: "/ˈsteɪdiəm/", meaning: "sân vận động", example: "There is a football match at the stadium.", exampleVi: "Có một trận bóng đá ở sân vận động." },
      { word: "go swimming", pos: "cụm động từ", ipa: "/ɡəʊ ˈswɪmɪŋ/", meaning: "đi bơi", example: "He goes swimming every weekend.", exampleVi: "Cậu ấy đi bơi mỗi cuối tuần." },
      { word: "go shopping", pos: "cụm động từ", ipa: "/ɡəʊ ˈʃɒpɪŋ/", meaning: "đi mua sắm", example: "My mum goes shopping on Saturdays.", exampleVi: "Mẹ tớ đi mua sắm vào thứ Bảy." },
      { word: "relaxed", pos: "tính từ", ipa: "/rɪˈlækst/", meaning: "thư giãn, thoải mái", example: "I feel relaxed at the weekend.", exampleVi: "Tớ cảm thấy thư giãn vào cuối tuần." }
    ],
    grammar: [
      {
        title: "Phân biệt 'go + V-ing' và 'go to the + [địa điểm]'",
        explanation: "- Không có 'to the' trước V-ing: go swimming, go shopping, go camping.\n- Có 'to the' trước địa điểm: go to the swimming pool, go to the shopping centre, go to the museum.",
        formula: "go swimming (đi bơi)  |  go to the swimming pool (đến bể bơi)",
        examples: ["She goes shopping at the shopping centre."],
        mistakeWarning: "Đề IOE hay bẫy: 'go to swimming' -> SAI! Không dùng 'to' trước 'swimming'!"
      },
      {
        title: "Dùng 'an' trước 'amusement park'",
        explanation: "'amusement' bắt đầu bằng nguyên âm 'a' -> 'an amusement park'.",
        formula: "an amusement park",
        examples: ["There is an amusement park near here."],
        mistakeWarning: "Chú ý chính tả 'museum' (m-u-s-e-u-m)."
      }
    ],
    practice: [
      { id: "g4_adv_u15_q1", type: "mcq", prompt: "[IOE] Chọn câu đúng ngữ pháp:", options: ["He goes to swimming on Sundays.", "He goes swimming on Sundays.", "He go swimming on Sundays.", "He goes swim on Sundays."], answer: "He goes swimming on Sundays.", explanation: "Cụm từ đúng là 'go swimming' (không có 'to'), và 'He' đi với 'goes'." },
      { id: "g4_adv_u15_q2", type: "mcq", prompt: "[Movers] Nơi nào trưng bày các cổ vật và lịch sử?", options: ["stadium", "museum", "cinema", "swimming pool"], answer: "museum", explanation: "'museum' là viện bảo tàng." },
      { id: "g4_adv_u15_q3", type: "fill", prompt: "Điền từ có nghĩa là 'sân vận động': st_d_um (gõ cả từ)", answer: "stadium", explanation: "'stadium' là sân vận động." },
      { id: "g4_adv_u15_q4", type: "mcq", prompt: "There is _____ amusement park in my city.", options: ["a", "an", "two", "many"], answer: "an", explanation: "'amusement' bắt đầu bằng nguyên âm 'a' nên dùng 'an'." },
      { id: "g4_adv_u15_q5", type: "fill", prompt: "Hoàn thành câu: My sister goes _____ at the shopping centre. (mua sắm)", answer: "shopping", explanation: "'go shopping' là đi mua sắm." }
    ]
  },
  {
    id: "unit16",
    title: "Unit 16 (Nâng cao): Movers & IOE - Weather, Seasons & Shops",
    description: "Mở rộng từ vựng thời tiết (snowy, foggy, stormy, warm, cool) và phân biệt danh từ vs tính từ thời tiết.",
    vocab: [
      { word: "snowy", pos: "tính từ", ipa: "/ˈsnəʊi/", meaning: "có tuyết rơi", example: "It is snowy in winter.", exampleVi: "Trời có tuyết vào mùa đông." },
      { word: "foggy", pos: "tính từ", ipa: "/ˈfɒɡi/", meaning: "có sương mù", example: "It was foggy this morning.", exampleVi: "Sáng nay trời có sương mù." },
      { word: "stormy", pos: "tính từ", ipa: "/ˈstɔːmi/", meaning: "có bão", example: "Don't go out on stormy days.", exampleVi: "Đừng ra ngoài vào những ngày có bão." },
      { word: "warm", pos: "tính từ", ipa: "/wɔːm/", meaning: "ấm áp", example: "Spring is warm.", exampleVi: "Mùa xuân thật ấm áp." },
      { word: "cool", pos: "tính từ", ipa: "/kuːl/", meaning: "mát mẻ", example: "Autumn is cool and windy.", exampleVi: "Mùa thu mát mẻ và có gió." },
      { word: "pharmacy", pos: "danh từ", ipa: "/ˈfɑːməsi/", meaning: "hiệu thuốc", example: "I buy medicine at the pharmacy.", exampleVi: "Tớ mua thuốc ở hiệu thuốc." }
    ],
    grammar: [
      {
        title: "Chuyển Danh từ thời tiết sang Tính từ (+ y)",
        explanation: "sun -> sunny (gấp đôi n) | fog -> foggy (gấp đôi g) | rain -> rainy | wind -> windy | cloud -> cloudy | snow -> snowy.",
        formula: "It is/was + [tính từ thời tiết].",
        examples: ["It was foggy yesterday."],
        mistakeWarning: "Chú ý gấp đôi phụ âm với 'sunny' và 'foggy'!"
      },
      {
        title: "4 mùa trong năm: Spring (ấm), Summer (nóng), Autumn (mát), Winter (lạnh)",
        explanation: "Trước tên mùa dùng giới từ 'in': in spring, in summer.",
        formula: "in spring / summer / autumn / winter",
        examples: ["It's usually cool in autumn."],
        mistakeWarning: "Chữ 'n' cuối từ 'autumn' (/ˈɔːtəm/) bị câm!"
      }
    ],
    practice: [
      { id: "g4_adv_u16_q1", type: "mcq", prompt: "[IOE] Tính từ miêu tả thời tiết từ danh từ 'fog' (sương mù) là:", options: ["fogy", "foggy", "fogging", "fogful"], answer: "foggy", explanation: "'fog' gấp đôi chữ 'g' trước khi thêm 'y' -> 'foggy'." },
      { id: "g4_adv_u16_q2", type: "mcq", prompt: "[Movers] Nơi nào dùng để mua thuốc khi bị ốm?", options: ["bakery", "bookshop", "pharmacy", "food stall"], answer: "pharmacy", explanation: "'pharmacy' là hiệu thuốc." },
      { id: "g4_adv_u16_q3", type: "fill", prompt: "Điền tính từ có nghĩa là 'mát mẻ': c_ol (gõ cả từ)", answer: "cool", explanation: "'cool' là mát mẻ." },
      { id: "g4_adv_u16_q4", type: "mcq", prompt: "What's the weather like in spring? — It's _____.", options: ["snowy", "warm", "stormy", "freezing"], answer: "warm", explanation: "Mùa xuân thời tiết thường ấm áp ('warm')." },
      { id: "g4_adv_u16_q5", type: "fill", prompt: "Hoàn thành câu: It was _____ yesterday with strong wind and rain. (có bão)", answer: "stormy", explanation: "'stormy' là có bão." }
    ]
  },
  {
    id: "unit17",
    title: "Unit 17 (Nâng cao): Movers & IOE - Directions & Traffic Signs",
    description: "Mở rộng từ vựng chỉ đường (traffic lights, crossroads, corner, zebra crossing) và câu mệnh lệnh.",
    vocab: [
      { word: "traffic lights", pos: "cụm danh từ", ipa: "/ˈtræfɪk laɪts/", meaning: "đèn giao thông", example: "Stop at the red traffic lights.", exampleVi: "Dừng lại ở đèn giao thông màu đỏ." },
      { word: "crossroads", pos: "danh từ", ipa: "/ˈkrɒsrəʊdz/", meaning: "ngã tư", example: "Turn left at the crossroads.", exampleVi: "Rẽ trái ở ngã tư." },
      { word: "corner", pos: "danh từ", ipa: "/ˈkɔːnə(r)/", meaning: "góc đường", example: "The bakery is on the corner.", exampleVi: "Tiệm bánh nằm ở góc đường." },
      { word: "zebra crossing", pos: "cụm danh từ", ipa: "/ˌzebrə ˈkrɒsɪŋ/", meaning: "vạch kẻ đường cho người đi bộ", example: "Cross the street at the zebra crossing.", exampleVi: "Hãy sang đường ở vạch kẻ cho người đi bộ." },
      { word: "pavement", pos: "danh từ", ipa: "/ˈpeɪvmənt/", meaning: "vỉa hè", example: "Walk on the pavement.", exampleVi: "Hãy đi bộ trên vỉa hè." },
      { word: "ahead", pos: "trạng từ", ipa: "/əˈhed/", meaning: "về phía trước", example: "Go straight ahead.", exampleVi: "Đi thẳng về phía trước." }
    ],
    grammar: [
      {
        title: "Cụm từ chỉ vị trí góc đường: 'on the corner of ...'",
        explanation: "Nói một tòa nhà ở góc đường: 'on the corner'. Đến góc đường rồi rẽ: 'at the corner'.",
        formula: "on the corner | at the traffic lights | at the crossroads",
        examples: ["Turn right at the traffic lights."],
        mistakeWarning: "Không nhầm 'cross' (băng qua - động từ) với 'across' (bên kia - giới từ)."
      },
      {
        title: "Câu hỏi đường lịch sự: 'Could you tell me the way to ...?'",
        explanation: "Ngoài 'How can I get to...?', đề Movers/IOE còn dùng 'Could you tell me the way to the...?' (Bạn chỉ cho tôi đường đến... được không?).",
        formula: "Could you tell me the way to the [địa điểm]?",
        examples: ["Excuse me, could you tell me the way to the museum?"],
        mistakeWarning: "Nhớ có 'the way to' chứ không phải 'way at'."
      }
    ],
    practice: [
      { id: "g4_adv_u17_q1", type: "mcq", prompt: "[IOE] Người đi bộ nên đi ở đâu để an toàn?", options: ["crossroads", "pavement", "traffic lights", "corner"], answer: "pavement", explanation: "'pavement' là vỉa hè dành cho người đi bộ." },
      { id: "g4_adv_u17_q2", type: "mcq", prompt: "[Movers] Turn right _____ the traffic lights.", options: ["in", "at", "on", "to"], answer: "at", explanation: "Tại điểm giao cắt/đèn giao thông dùng giới từ 'at'." },
      { id: "g4_adv_u17_q3", type: "fill", prompt: "Điền từ có nghĩa là 'ngã tư': cr_ssr_ads (gõ cả từ)", answer: "crossroads", explanation: "'crossroads' là ngã tư." },
      { id: "g4_adv_u17_q4", type: "mcq", prompt: "Could you tell me the _____ to the post office?", options: ["road", "street", "way", "sign"], answer: "way", explanation: "Mẫu câu hỏi đường là 'the way to...'." },
      { id: "g4_adv_u17_q5", type: "fill", prompt: "Hoàn thành câu: Cross the street at the _____ crossing. (vạch kẻ đường)", answer: "zebra", explanation: "'zebra crossing' là vạch kẻ đường cho người đi bộ." }
    ]
  },
  {
    id: "unit18",
    title: "Unit 18 (Nâng cao): Movers & IOE - Shopping & Prices",
    description: "Mở rộng từ vựng mua sắm (price, expensive, cheap, customer, wallet) và hỏi giá bằng 'How much does ... cost?'.",
    vocab: [
      { word: "expensive", pos: "tính từ", ipa: "/ɪkˈspensɪv/", meaning: "đắt tiền", example: "That jacket is very expensive.", exampleVi: "Chiếc áo khoác kia rất đắt." },
      { word: "cheap", pos: "tính từ", ipa: "/tʃiːp/", meaning: "rẻ tiền", example: "These socks are cheap.", exampleVi: "Đôi tất này rẻ." },
      { word: "price", pos: "danh từ", ipa: "/praɪs/", meaning: "giá cả", example: "What is the price of this skirt?", exampleVi: "Giá của chiếc chân váy này là bao nhiêu?" },
      { word: "customer", pos: "danh từ", ipa: "/ˈkʌstəmə(r)/", meaning: "khách hàng", example: "The shop assistant helps the customer.", exampleVi: "Nhân viên bán hàng giúp đỡ khách hàng." },
      { word: "try on", pos: "cụm động từ", ipa: "/traɪ ɒn/", meaning: "mặc thử", example: "Can I try on this T-shirt?", exampleVi: "Tôi mặc thử chiếc áo phông này được không?" },
      { word: "size", pos: "danh từ", ipa: "/saɪz/", meaning: "kích cỡ (quần áo, giày)", example: "What size are you?", exampleVi: "Bạn mặc cỡ nào?" }
    ],
    grammar: [
      {
        title: "2 cách hỏi giá tiền chuẩn Movers",
        explanation: "Cách 1: 'How much is/are + [đồ vật]?'\nCách 2: 'How much does/do + [đồ vật] + cost?'",
        formula: "How much is this hat? = How much does this hat cost?",
        examples: ["How much do these shoes cost?"],
        mistakeWarning: "Đã có 'does' hoặc 'do' thì động từ 'cost' giữ nguyên mẫu, KHÔNG thêm 's'!"
      },
      {
        title: "Cặp tính từ trái nghĩa: expensive (đắt) <-> cheap (rẻ)",
        explanation: "expensive là tính từ dài, cheap là tính từ ngắn.",
        formula: "expensive <-> cheap",
        examples: ["The shoes are cheap, but the jacket is expensive."],
        mistakeWarning: "Không nhầm 'price' (giá tiền) với 'prize' (giải thưởng)!"
      }
    ],
    practice: [
      { id: "g4_adv_u18_q1", type: "mcq", prompt: "[IOE] How much _____ this pair of shoes cost?", options: ["is", "are", "does", "do"], answer: "does", explanation: "'this pair of shoes' (1 đôi) là số ít và có động từ thường 'cost' nên mượn 'does'." },
      { id: "g4_adv_u18_q2", type: "mcq", prompt: "[Movers] Từ trái nghĩa với 'expensive' (đắt) là:", options: ["new", "cheap", "small", "nice"], answer: "cheap", explanation: "'cheap' (rẻ) trái nghĩa với 'expensive' (đắt)." },
      { id: "g4_adv_u18_q3", type: "fill", prompt: "Điền từ có nghĩa là 'khách hàng': c_st_mer (gõ cả từ)", answer: "customer", explanation: "'customer' là khách hàng." },
      { id: "g4_adv_u18_q4", type: "mcq", prompt: "Khi muốn mặc thử áo ở cửa hàng, em hỏi:", options: ["Can I try on this T-shirt?", "Can I look this T-shirt?", "Can I price this T-shirt?", "Can I size this T-shirt?"], answer: "Can I try on this T-shirt?", explanation: "'try on' nghĩa là mặc thử." },
      { id: "g4_adv_u18_q5", type: "fill", prompt: "Hoàn thành câu: What is the _____ of these jeans? (giá cả)", answer: "price", explanation: "'price' là giá cả." }
    ]
  },
  {
    id: "unit19",
    title: "Unit 19 (Nâng cao): Movers & IOE - Adverbs & Wildlife",
    description: "Phân biệt Trạng từ bất quy tắc (good -> well, fast -> fast, hard -> hard) và từ vựng động vật hoang dã.",
    vocab: [
      { word: "fast", pos: "tính từ / trạng từ", ipa: "/fɑːst/", meaning: "nhanh", example: "Cheetahs can run very fast.", exampleVi: "Báo đốm có thể chạy rất nhanh." },
      { word: "slowly", pos: "trạng từ", ipa: "/ˈsləʊli/", meaning: "một cách chậm chạp", example: "Turtles walk slowly.", exampleVi: "Rùa đi chậm chạp." },
      { word: "gracefully", pos: "trạng từ", ipa: "/ˈɡreɪsfəli/", meaning: "một cách duyên dáng, uyển chuyển", example: "Swans swim gracefully on the lake.", exampleVi: "Thiên nga bơi uyển chuyển trên hồ." },
      { word: "cheetah", pos: "danh từ", ipa: "/ˈtʃiːtə/", meaning: "báo săn (chạy nhanh nhất)", example: "The cheetah is the fastest animal on land.", exampleVi: "Báo săn là loài vật chạy nhanh nhất trên cạn." },
      { word: "whale", pos: "danh từ", ipa: "/weɪl/", meaning: "cá voi", example: "Blue whales are huge.", exampleVi: "Cá voi xanh rất khổng lồ." },
      { word: "huge", pos: "tính từ", ipa: "/hjuːdʒ/", meaning: "khổng lồ, to lớn", example: "An elephant is huge.", exampleVi: "Con voi rất khổng lồ." }
    ],
    grammar: [
      {
        title: "3 trạng từ BẤT QUY TẮC cực hay ra thi: well, fast, hard",
        explanation: "- good -> well (KHÔNG có 'goodly'!)\n- fast -> fast (KHÔNG có 'fastly'!)\n- hard -> hard (chăm chỉ/mạnh - KHÔNG dùng 'hardly' vì 'hardly' nghĩa là hiếm khi)",
        formula: "run fast | work hard | sing well",
        examples: ["Lions run fast.", "Parrots speak well."],
        mistakeWarning: "Bẫy kinh điển IOE & Movers: chọn 'fastly' hoặc 'goodly' -> SAI hoàn toàn!"
      },
      {
        title: "So sánh nhất cơ bản: 'the fastest / the biggest'",
        explanation: "The cheetah is the fastest land animal.",
        formula: "the + [tính từ ngắn]-est",
        examples: ["The blue whale is the biggest animal."],
        mistakeWarning: "Nhớ có 'the' trước tính từ so sánh nhất."
      }
    ],
    practice: [
      { id: "g4_adv_u19_q1", type: "mcq", prompt: "[IOE] Chọn đáp án đúng: Cheetahs can run very _____.", options: ["fastly", "fast", "goodly", "quick"], answer: "fast", explanation: "Trạng từ của 'fast' vẫn là 'fast' (không tồn tại từ 'fastly')." },
      { id: "g4_adv_u19_q2", type: "mcq", prompt: "[Movers] Loài động vật lớn nhất dưới đại dương là:", options: ["hippo", "crocodile", "whale", "cheetah"], answer: "whale", explanation: "'whale' (cá voi) là loài vật lớn nhất đại dương." },
      { id: "g4_adv_u19_q3", type: "fill", prompt: "Điền trạng từ trái nghĩa với 'fast': Turtles move _____.", answer: "slowly", explanation: "'slowly' là một cách chậm chạp." },
      { id: "g4_adv_u19_q4", type: "mcq", prompt: "Tìm lỗi sai: 'The peacocks dance very goodly.'", options: ["The peacocks", "dance", "very", "goodly"], answer: "goodly", explanation: "Trạng từ của 'good' là 'well' (không có 'goodly')." },
      { id: "g4_adv_u19_q5", type: "fill", prompt: "Hoàn thành câu: Elephants are _____ animals. (khổng lồ)", answer: "huge", explanation: "'huge' nghĩa là khổng lồ." }
    ]
  },
  {
    id: "unit20",
    title: "Unit 20 (Nâng cao): Movers & IOE - Summer Camp & Review",
    description: "Mở rộng từ vựng trại hè (marshmallows, compass, flashlight, adventure) và tổng ôn kiến thức Lớp 4.",
    vocab: [
      { word: "adventure", pos: "danh từ", ipa: "/ədˈventʃə(r)/", meaning: "chuyến phiêu lưu", example: "Summer camp is a great adventure.", exampleVi: "Trại hè là một chuyến phiêu lưu tuyệt vời." },
      { word: "flashlight", pos: "danh từ", ipa: "/ˈflæʃlaɪt/", meaning: "đèn pin (= torch)", example: "Bring a flashlight when camping.", exampleVi: "Hãy mang theo đèn pin khi đi cắm trại." },
      { word: "compass", pos: "danh từ", ipa: "/ˈkʌmpəs/", meaning: "la bàn", example: "A compass helps us find the way.", exampleVi: "La bàn giúp chúng ta tìm đường." },
      { word: "roast", pos: "động từ", ipa: "/rəʊst/", meaning: "nướng (trên lửa)", example: "We roast marshmallows over the campfire.", exampleVi: "Chúng tớ nướng kẹo dẻo trên lửa trại." },
      { word: "teamwork", pos: "danh từ", ipa: "/ˈtiːmwɜːk/", meaning: "làm việc nhóm", example: "Tug of war teaches us teamwork.", exampleVi: "Trò kéo co dạy chúng ta tinh thần đồng đội." },
      { word: "exciting", pos: "tính từ", ipa: "/ɪkˈsaɪtɪŋ/", meaning: "thú vị, hào hứng", example: "The summer camp was exciting.", exampleVi: "Trại hè thật hào hứng." }
    ],
    grammar: [
      {
        title: "Tổng ôn 3 thì đã học ở Lớp 4",
        explanation: "1. Hiện tại đơn (every day, on Mondays): S + V / V-s/es.\n2. Hiện tại tiếp diễn (now, Look!): S + am/is/are + V-ing.\n3. Quá khứ đơn với tobe (yesterday, last week): S + was/were.",
        formula: "every day -> V/Vs | now -> am/is/are + V-ing | yesterday -> was/were",
        examples: ["Yesterday I was at camp, and now I am telling a story."],
        mistakeWarning: "Luôn tìm từ chỉ thời gian (yesterday, now, every day) để chọn đúng thì!"
      },
      {
        title: "Phân biệt 'exciting' (cho sự vật/hoạt động) và 'excited' (cho cảm xúc người)",
        explanation: "The camp is exciting. I am excited about the camp.",
        formula: "Vật/Hoạt động -> -ing (exciting) | Người -> -ed (excited)",
        examples: ["Playing tug of war is exciting."],
        mistakeWarning: "Không viết 'I am exciting' khi nói về cảm xúc của bản thân!"
      }
    ],
    practice: [
      { id: "g4_adv_u20_q1", type: "mcq", prompt: "[IOE] Chọn đáp án đúng: Look! The children _____ up a tent now.", options: ["put", "puts", "are putting", "were putting"], answer: "are putting", explanation: "Có 'Look!' và 'now' -> Hiện tại tiếp diễn 'are putting'." },
      { id: "g4_adv_u20_q2", type: "mcq", prompt: "[Movers] Dụng cụ nào giúp xác định phương hướng (Đông, Tây, Nam, Bắc)?", options: ["flashlight", "compass", "campfire", "tent"], answer: "compass", explanation: "'compass' là cái la bàn." },
      { id: "g4_adv_u20_q3", type: "fill", prompt: "Điền từ có nghĩa là 'chuyến phiêu lưu': adv_nt_re (gõ cả từ)", answer: "adventure", explanation: "'adventure' là chuyến phiêu lưu." },
      { id: "g4_adv_u20_q4", type: "mcq", prompt: "Where _____ you yesterday afternoon? — I was at the summer camp.", options: ["are", "was", "were", "do"], answer: "were", explanation: "Có 'yesterday' (quá khứ) và chủ ngữ 'you' -> dùng 'were'." },
      { id: "g4_adv_u20_q5", type: "fill", prompt: "Hoàn thành câu: Tug of war is an _____ game! (thú vị, hào hứng)", answer: "exciting", explanation: "Miêu tả trò chơi (sự vật) dùng tính từ đuôi -ing: 'exciting'." }
    ]
  }
);

// Role-play Dialogues for Units 1-3 (Global Success Grade 4)
(function () {
  const dlgMap = {
    unit1: [
      {
        title: "Hội thoại 1: Bạn bè đến từ đâu?",
        turns: [
          { speaker: "Mai", role: "A", en: "Hi, I am Mai. Where are you from?", vi: "Chào bạn, mình là Mai. Bạn đến từ đâu?", ipa: "/haɪ aɪ æm maɪ weər ɑːr juː frɒm/" },
          { speaker: "Lucy", role: "B", en: "Hello, Mai. I am from Britain.", vi: "Chào Mai. Mình đến từ nước Anh.", ipa: "/həˈləʊ maɪ aɪ æm frɒm ˈbrɪtn/" },
          { speaker: "Mai", role: "A", en: "Where is Ben from?", vi: "Ben đến từ đâu thế?", ipa: "/weər ɪz ben frɒm/" },
          { speaker: "Lucy", role: "B", en: "He is from Australia.", vi: "Bạn ấy đến từ nước Úc.", ipa: "/hiː ɪz frɒm ɒˈstreɪliə/" }
        ]
      }
    ],
    unit2: [
      {
        title: "Hội thoại 1: Thời gian và thói quen hằng ngày",
        turns: [
          { speaker: "Nam", role: "A", en: "What time is it, Minh?", vi: "Mấy giờ rồi Minh ơi?", ipa: "/wɒt taɪm ɪz ɪt mɪŋ/" },
          { speaker: "Minh", role: "B", en: "It is six thirty. Time to get up!", vi: "Sáu giờ rưỡi rồi. Đến giờ thức dậy rồi!", ipa: "/ɪt ɪz sɪks ˈθɜːti taɪm tuː ɡet ʌp/" },
          { speaker: "Nam", role: "A", en: "What time do you go to school?", vi: "Bạn đi học lúc mấy giờ?", ipa: "/wɒt taɪm duː juː ɡəʊ tuː skuːl/" },
          { speaker: "Minh", role: "B", en: "I go to school at seven o'clock.", vi: "Mình đi học lúc bảy giờ đúng.", ipa: "/aɪ ɡəʊ tuː skuːl æt ˈsevn əˈklɒk/" }
        ]
      }
    ],
    unit3: [
      {
        title: "Hội thoại 1: Các ngày trong tuần",
        turns: [
          { speaker: "Linh", role: "A", en: "What day is it today?", vi: "Hôm nay là thứ mấy?", ipa: "/wɒt deɪ ɪz ɪt təˈdeɪ/" },
          { speaker: "Ben", role: "B", en: "It is Friday!", vi: "Hôm nay là thứ Sáu!", ipa: "/ɪt ɪz ˈfraɪdeɪ/" },
          { speaker: "Linh", role: "A", en: "What do you do on Sundays?", vi: "Bạn làm gì vào các ngày Chủ nhật?", ipa: "/wɒt duː juː duː ɒn ˈsʌndeɪz/" },
          { speaker: "Ben", role: "B", en: "I do housework and listen to music.", vi: "Mình làm việc nhà và nghe nhạc.", ipa: "/aɪ duː ˈhaʊswɜːk ænd ˈlɪsn tuː ˈmjuːzɪk/" }
        ]
      }
    ]
  };
  const g4 = window.ENGLISH_DATA && window.ENGLISH_DATA[4];
  if (!g4) return;
  ["global", "advanced"].forEach((m) => {
    if (g4[m] && Array.isArray(g4[m].units)) {
      g4[m].units.forEach((u) => { if (dlgMap[u.id]) u.dialogues = dlgMap[u.id]; });
    }
  });
})();
