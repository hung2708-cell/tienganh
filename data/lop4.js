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
