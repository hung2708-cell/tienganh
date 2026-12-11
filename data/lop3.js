window.ENGLISH_DATA = window.ENGLISH_DATA || {};

window.ENGLISH_DATA[3] = {
  global: {
    units: [
      {
        id: "unit1",
        title: "Unit 1: Hello",
        description: "Chào hỏi, hỏi thăm sức khỏe và nói lời tạm biệt theo chuẩn SGK Global Success Lớp 3.",
        vocab: [
          {
            word: "hello",
            pos: "thán từ",
            ipa: "/həˈləʊ/",
            meaning: "xin chào (trang trọng, thân thiện)",
            example: "Hello, I'm Minh.",
            exampleVi: "Xin chào, tớ là Minh."
          },
          {
            word: "hi",
            pos: "thán từ",
            ipa: "/haɪ/",
            meaning: "chào (thân mật với bạn bè)",
            example: "Hi, Mai! Nice to meet you.",
            exampleVi: "Chào Mai! Rất vui được gặp bạn."
          },
          {
            word: "fine",
            pos: "tính từ",
            ipa: "/faɪn/",
            meaning: "khỏe, ổn",
            example: "I'm fine, thank you.",
            exampleVi: "Tớ khỏe, cảm ơn bạn."
          },
          {
            word: "thank you",
            pos: "cụm từ",
            ipa: "/ˈθæŋk juː/",
            meaning: "cảm ơn bạn",
            example: "Thank you very much!",
            exampleVi: "Cảm ơn bạn rất nhiều!"
          },
          {
            word: "goodbye",
            pos: "thán từ",
            ipa: "/ˌɡʊdˈbaɪ/",
            meaning: "tạm biệt",
            example: "Goodbye, Miss Hien.",
            exampleVi: "Em chào tạm biệt cô Hiền ạ."
          },
          {
            word: "how",
            pos: "từ để hỏi",
            ipa: "/haʊ/",
            meaning: "như thế nào",
            example: "How are you?",
            exampleVi: "Bạn có khỏe không?"
          }
        ],
        grammar: [
          {
            title: "Hỏi thăm và trả lời về sức khỏe",
            explanation: "Để hỏi bạn có khỏe không, ta dùng 'How are you?'. Để đáp lại lịch sự, ta nói 'Fine, thank you.' hoặc 'I'm fine, thank you.'",
            formula: "A: How are you?  -->  B: Fine, thank you. / I'm fine, thank you.",
            examples: [
              "Mai: How are you, Nam? - Nam: Fine, thank you.",
              "Ben: How are you? - Lucy: I'm fine, thank you. And you?"
            ],
            mistakeWarning: "Nhiều bạn nhầm câu hỏi 'How are you?' (Bạn khỏe không?) với 'How old are you?' (Bạn bao nhiêu tuổi?). Nhớ: không có chữ 'old' thì hỏi sức khỏe, trả lời 'Fine, thank you', KHÔNG trả lời tuổi!"
          },
          {
            title: "Phân biệt 'Hello' và 'Goodbye'",
            explanation: "'Hello / Hi' dùng khi mới gặp nhau. 'Goodbye / Bye' dùng khi chia tay ra về.",
            formula: "Gặp mặt: Hello / Hi  |  Ra về: Goodbye / Bye",
            examples: [
              "Hello, Miss Hien. (Khi bước vào lớp gặp cô)",
              "Goodbye, Ben! (Khi tan học tạm biệt bạn)"
            ],
            mistakeWarning: "Chú ý phát âm 'thank you' có âm /θ/ (đặt nhẹ đầu lưỡi giữa hai hàm răng rồi thổi hơi), tránh đọc thành 'thanh kiu' bị nặng âm /t/."
          }
        ],
        practice: [
          {
            id: "g3_gs_u1_q1",
            type: "mcq",
            prompt: "Khi bạn hỏi 'How are you?', em trả lời thế nào cho đúng?",
            options: [
              "Hello, I'm Nam.",
              "Fine, thank you.",
              "Goodbye, Nam.",
              "I'm eight years old."
            ],
            answer: "Fine, thank you.",
            explanation: "'How are you?' là câu hỏi thăm sức khỏe ('Bạn có khỏe không?'), nên câu trả lời đúng là 'Fine, thank you.' (Tớ khỏe, cảm ơn bạn.)."
          },
          {
            id: "g3_gs_u1_q2",
            type: "mcq",
            prompt: "Chọn từ đúng điền vào chỗ trống: _____ are you? - I'm fine, thank you.",
            options: ["What", "Who", "How", "Where"],
            answer: "How",
            explanation: "Mẫu câu hỏi sức khỏe là 'How are you?'."
          },
          {
            id: "g3_gs_u1_q3",
            type: "fill",
            prompt: "Điền 1 từ còn thiếu: I'm _____, thank you. (Tớ khỏe, cảm ơn bạn.)",
            answer: "fine",
            explanation: "'fine' nghĩa là khỏe, ổn."
          },
          {
            id: "g3_gs_u1_q4",
            type: "mcq",
            prompt: "Khi chào tạm biệt cô giáo lúc tan học, em nói:",
            options: [
              "Hi, Miss Hien.",
              "How are you, Miss Hien?",
              "Goodbye, Miss Hien.",
              "I'm fine, Miss Hien."
            ],
            answer: "Goodbye, Miss Hien.",
            explanation: "'Goodbye' dùng để chào tạm biệt khi ra về."
          },
          {
            id: "g3_gs_u1_q5",
            type: "fill",
            prompt: "Hoàn thành câu: _____ to meet you! (Rất vui được gặp bạn!)",
            answer: "Nice",
            acceptableAnswers: ["Nice", "nice"],
            explanation: "Cụm câu giao tiếp chuẩn là 'Nice to meet you!'."
          }
        ]
      }
    ]
  },
  advanced: {
    units: [
      {
        id: "unit1",
        title: "Unit 1 (Nâng cao): Starters & IOE - Greetings by Time of Day",
        description: "Chào hỏi theo buổi trong ngày (morning, afternoon, evening), cách hỏi tên đầy đủ và luyện đề IOE Lớp 3.",
        vocab: [
          {
            word: "good morning",
            pos: "cụm từ",
            ipa: "/ɡʊd ˈmɔːnɪŋ/",
            meaning: "chào buổi sáng",
            example: "Good morning, teacher!",
            exampleVi: "Em chào buổi sáng thầy/cô ạ!"
          },
          {
            word: "good afternoon",
            pos: "cụm từ",
            ipa: "/ɡʊd ˌɑːftəˈnuːn/",
            meaning: "chào buổi chiều",
            example: "Good afternoon, class!",
            exampleVi: "Chào buổi chiều cả lớp!"
          },
          {
            word: "good evening",
            pos: "cụm từ",
            ipa: "/ɡʊd ˈiːvnɪŋ/",
            meaning: "chào buổi tối (khi gặp mặt)",
            example: "Good evening, Mom and Dad.",
            exampleVi: "Con chào buổi tối bố mẹ ạ."
          },
          {
            word: "good night",
            pos: "cụm từ",
            ipa: "/ɡʊd naɪt/",
            meaning: "chúc ngủ ngon",
            example: "Good night, see you tomorrow.",
            exampleVi: "Chúc ngủ ngon, hẹn gặp lại ngày mai."
          },
          {
            word: "classmate",
            pos: "danh từ",
            ipa: "/ˈklɑːsmeɪt/",
            meaning: "bạn cùng lớp",
            example: "Linh is my new classmate.",
            exampleVi: "Linh là bạn cùng lớp mới của tớ."
          },
          {
            word: "great",
            pos: "tính từ",
            ipa: "/ɡreɪt/",
            meaning: "tuyệt vời, rất khỏe",
            example: "I'm great, thanks!",
            exampleVi: "Tớ rất tuyệt, cảm ơn nhé!"
          }
        ],
        grammar: [
          {
            title: "Phân biệt 'Good evening' và 'Good night'",
            explanation: "'Good evening' dùng để CHÀO khi gặp nhau vào buổi tối. Còn 'Good night' dùng để CHÚC NGỦ NGON hoặc tạm biệt trước khi đi ngủ.",
            formula: "Gặp buổi tối: Good evening  |  Trước khi ngủ: Good night",
            examples: [
              "Good evening! Welcome to our house. (Chào buổi tối! Chào mừng đến nhà chúng tôi.)",
              "Good night, sweet dreams! (Chúc ngủ ngon, mơ đẹp nhé!)"
            ],
            mistakeWarning: "Lỗi kinh điển trong đề IOE: Học sinh hay chọn 'Good night' để chào khi gặp mặt lúc 7 giờ tối. Nhớ: 'Good night' CHỈ dùng để chúc ngủ ngon hoặc tạm biệt ban đêm!"
          },
          {
            title: "Đáp lại 'Nice to meet you!'",
            explanation: "Khi ai đó nói 'Nice to meet you' (Rất vui được gặp bạn), em đáp lại lịch sự bằng 'Nice to meet you, too.' (Tớ cũng rất vui được gặp bạn).",
            formula: "A: Nice to meet you. --> B: Nice to meet you, too.",
            examples: [
              "Nice to meet you, too, Mai."
            ],
            mistakeWarning: "Nhớ đặt chữ 'too' (cũng vậy) ở cuối câu và có dấu phẩy trước 'too'."
          }
        ],
        practice: [
          {
            id: "g3_adv_u1_q1",
            type: "mcq",
            prompt: "[IOE] Lúc 8 giờ tối, bạn đến nhà thăm cô giáo. Khi mới gặp cô, bạn nói:",
            options: ["Good night, Miss Lan.", "Good evening, Miss Lan.", "Good afternoon, Miss Lan.", "Good morning, Miss Lan."],
            answer: "Good evening, Miss Lan.",
            explanation: "Khi mới gặp mặt vào buổi tối ta dùng 'Good evening'. 'Good night' chỉ dùng khi chúc ngủ ngon hoặc chia tay đi ngủ."
          },
          {
            id: "g3_adv_u1_q2",
            type: "mcq",
            prompt: "[Starters] A: Nice to meet you, Ben. — B: _________________",
            options: [
              "I'm fine, thank you.",
              "Goodbye, Ben.",
              "Nice to meet you, too.",
              "My name is Ben."
            ],
            answer: "Nice to meet you, too.",
            explanation: "Để đáp lại 'Nice to meet you', ta nói 'Nice to meet you, too.'."
          },
          {
            id: "g3_adv_u1_q3",
            type: "fill",
            prompt: "[IOE] Điền 1 từ còn thiếu: Good _____, see you tomorrow! (Chúc ngủ ngon)",
            answer: "night",
            explanation: "'Good night' nghĩa là chúc ngủ ngon."
          },
          {
            id: "g3_adv_u1_q4",
            type: "mcq",
            prompt: "Từ nào đồng nghĩa với 'very fine' khi trả lời 'How are you?'?",
            options: ["great", "goodbye", "classmate", "night"],
            answer: "great",
            explanation: "'I'm great' có nghĩa là 'Tớ rất tuyệt/rất khỏe'."
          },
          {
            id: "g3_adv_u1_q5",
            type: "fill",
            prompt: "Điền từ có nghĩa là 'bạn cùng lớp': class____",
            answer: "classmate",
            acceptableAnswers: ["classmate", "mate"],
            explanation: "'classmate' (class + mate) có nghĩa là bạn cùng lớp."
          }
        ]
      }
    ]
  }
};

// === ĐỢT 1: LỚP 3 - UNIT 2 ĐẾN UNIT 10 ===
window.ENGLISH_DATA[3].global.units.push(
  {
    id: "unit2",
    title: "Unit 2: Our names",
    description: "Hỏi tên và hỏi tuổi bằng tiếng Anh theo chuẩn SGK Global Success Lớp 3.",
    vocab: [
      { word: "name", pos: "danh từ", ipa: "/neɪm/", meaning: "tên", example: "What's your name?", exampleVi: "Tên của bạn là gì?" },
      { word: "what", pos: "từ để hỏi", ipa: "/wɒt/", meaning: "cái gì, gì", example: "What's your name? - My name's Linh.", exampleVi: "Tên bạn là gì? - Tên tớ là Linh." },
      { word: "your", pos: "tính từ sở hữu", ipa: "/jɔː(r)/", meaning: "của bạn", example: "Your name is nice.", exampleVi: "Tên của bạn thật đẹp." },
      { word: "my", pos: "tính từ sở hữu", ipa: "/maɪ/", meaning: "của tôi / của tớ", example: "My name's Minh.", exampleVi: "Tên của tớ là Minh." },
      { word: "old", pos: "tính từ", ipa: "/əʊld/", meaning: "tuổi / già", example: "How old are you?", exampleVi: "Bạn bao nhiêu tuổi?" },
      { word: "years old", pos: "cụm từ", ipa: "/jɪəz əʊld/", meaning: "tuổi (dùng khi trả lời tuổi)", example: "I'm eight years old.", exampleVi: "Tớ tám tuổi." }
    ],
    grammar: [
      {
        title: "Hỏi và trả lời tên: 'What's your name?'",
        explanation: "'What's' là viết tắt của 'What is'. Trả lời bằng 'My name's + [Tên].' hoặc 'I'm + [Tên].'.",
        formula: "What's your name? --> My name's + [Tên]. / I'm + [Tên].",
        examples: ["What's your name? - My name's Mary."],
        mistakeWarning: "Không viết 'My name' (thiếu 's hoặc is)! Phải viết 'My name's Mary.' hoặc 'My name is Mary.'."
      },
      {
        title: "Hỏi và trả lời tuổi: 'How old are you?'",
        explanation: "Dùng 'How old are you?' để hỏi tuổi bạn. Trả lời: 'I'm + [số] + years old.'",
        formula: "How old are you? --> I'm [eight] years old.",
        examples: ["How old are you? - I'm eight years old."],
        mistakeWarning: "Không dùng 'I have 8 years old'! Trong tiếng Anh, nói tuổi phải dùng động từ tobe 'I'm...'."
      }
    ],
    practice: [
      { id: "g3_gs_u2_q1", type: "mcq", prompt: "What's your name? — _____", options: ["I'm eight.", "My name's Nam.", "Fine, thank you.", "Yes, I am."], answer: "My name's Nam.", explanation: "'What's your name?' hỏi tên nên trả lời 'My name's Nam.'." },
      { id: "g3_gs_u2_q2", type: "mcq", prompt: "How old are you? — _____", options: ["I'm eight years old.", "I have eight years.", "My name's Ben.", "I'm fine, thanks."], answer: "I'm eight years old.", explanation: "Nói tuổi dùng 'I'm + số + years old.'." },
      { id: "g3_gs_u2_q3", type: "fill", prompt: "Điền 1 từ còn thiếu: What's _____ name? - My name's Lucy.", answer: "your", explanation: "Câu hỏi tên bạn là 'What's your name?'." },
      { id: "g3_gs_u2_q4", type: "mcq", prompt: "Chọn câu ĐÚNG ngữ pháp:", options: ["My name Mai.", "I'm nine year old.", "I'm nine years old.", "How old you are?"], answer: "I'm nine years old.", explanation: "'nine' > 1 nên 'years' phải có 's', và 'I'm' dùng đúng động từ tobe." },
      { id: "g3_gs_u2_q5", type: "fill", prompt: "Hoàn thành câu hỏi tuổi: How _____ are you?", answer: "old", explanation: "Mẫu câu hỏi tuổi là 'How old are you?'." }
    ]
  },
  {
    id: "unit3",
    title: "Unit 3: Our friends",
    description: "Giới thiệu bạn bè với 'This is / That is...' và câu hỏi xác nhận 'Is this / Is that...?'.",
    vocab: [
      { word: "this", pos: "đại từ chỉ định", ipa: "/ðɪs/", meaning: "đây (ở gần)", example: "This is my friend, Linh.", exampleVi: "Đây là bạn của tớ, Linh." },
      { word: "that", pos: "đại từ chỉ định", ipa: "/ðæt/", meaning: "kia (ở xa)", example: "That is Mr Long.", exampleVi: "Kia là thầy Long." },
      { word: "friend", pos: "danh từ", ipa: "/frend/", meaning: "người bạn", example: "He is my best friend.", exampleVi: "Cậu ấy là bạn thân của tớ." },
      { word: "teacher", pos: "danh từ", ipa: "/ˈtiːtʃə(r)/", meaning: "giáo viên", example: "Is that your teacher?", exampleVi: "Kia là cô giáo của bạn phải không?" },
      { word: "yes", pos: "phó từ", ipa: "/jes/", meaning: "vâng, đúng rồi", example: "Yes, it is.", exampleVi: "Vâng, đúng rồi." },
      { word: "no", pos: "phó từ", ipa: "/nəʊ/", meaning: "không", example: "No, it isn't.", exampleVi: "Không, không phải." }
    ],
    grammar: [
      {
        title: "Giới thiệu ai đó: 'This is...' (ở gần) và 'That is...' (ở xa)",
        explanation: "Dùng 'This is + tên' khi người bạn đứng ngay cạnh mình. Dùng 'That is + tên' khi người đó đứng đằng xa.",
        formula: "This is + [Tên].  |  That is + [Tên].",
        examples: ["This is Ben.", "That is Lucy."],
        mistakeWarning: "Không viết 'This's'! Từ 'This is' không viết tắt, chỉ có 'That is' được viết tắt thành 'That's'."
      },
      {
        title: "Hỏi xác nhận: 'Is this / Is that + [Tên]?'",
        explanation: "Dùng để hỏi xem có đúng là bạn A hay không. Dù hỏi người nhưng trong câu trả lời ngắn của Lớp 3 ta dùng 'it': 'Yes, it is.' / 'No, it isn't.'.",
        formula: "Is this/that + [Tên]? --> Yes, it is. / No, it isn't.",
        examples: ["Is this Mai? - Yes, it is.", "Is that Bill? - No, it isn't. It's Minh."],
        mistakeWarning: "Nhiều bạn trả lời 'Yes, this is.' -> Không tự nhiên! Chuẩn SGK là 'Yes, it is.' hoặc 'No, it isn't.'."
      }
    ],
    practice: [
      { id: "g3_gs_u3_q1", type: "mcq", prompt: "Is that Mary? — _____", options: ["Yes, it is.", "Yes, I am.", "Yes, she does.", "No, it is."], answer: "Yes, it is.", explanation: "Câu hỏi 'Is this/that...?' trả lời chuẩn là 'Yes, it is.' hoặc 'No, it isn't.'." },
      { id: "g3_gs_u3_q2", type: "mcq", prompt: "Khi giới thiệu một người bạn đứng ngay bên cạnh, em nói:", options: ["That is my friend.", "This is my friend.", "It are my friend.", "You is my friend."], answer: "This is my friend.", explanation: "'This is' dùng để giới thiệu người/vật ở gần." },
      { id: "g3_gs_u3_q3", type: "fill", prompt: "Điền 1 từ còn thiếu: Is _____ Linh? - No, it isn't. It's Hoa.", answer: "that", acceptableAnswers: ["that", "this"], explanation: "Dùng 'this' hoặc 'that' trong câu hỏi 'Is this/that + Tên?'." },
      { id: "g3_gs_u3_q4", type: "mcq", prompt: "Từ 'teacher' có nghĩa là gì?", options: ["bạn bè", "học sinh", "giáo viên", "bác sĩ"], answer: "giáo viên", explanation: "'teacher' là giáo viên." },
      { id: "g3_gs_u3_q5", type: "fill", prompt: "Hoàn thành câu trả lời: Is this Nam? - No, it _____.", answer: "isn't", acceptableAnswers: ["isn't", "is not"], explanation: "Phủ định của 'is' là 'isn't'." }
    ]
  },
  {
    id: "unit4",
    title: "Unit 4: Our bodies",
    description: "Từ vựng các bộ phận trên cơ thể và mẫu câu hỏi 'What's this?' + câu mệnh lệnh.",
    vocab: [
      { word: "face", pos: "danh từ", ipa: "/feɪs/", meaning: "khuôn mặt", example: "Wash your face!", exampleVi: "Hãy rửa mặt đi!" },
      { word: "eye", pos: "danh từ", ipa: "/aɪ/", meaning: "con mắt", example: "Open your eyes!", exampleVi: "Hãy mở mắt ra!" },
      { word: "ear", pos: "danh từ", ipa: "/ɪə(r)/", meaning: "cái tai", example: "Touch your ear!", exampleVi: "Hãy chạm vào tai của bạn!" },
      { word: "nose", pos: "danh từ", ipa: "/nəʊz/", meaning: "cái mũi", example: "What's this? - It's a nose.", exampleVi: "Đây là cái gì? - Đó là cái mũi." },
      { word: "mouth", pos: "danh từ", ipa: "/maʊθ/", meaning: "cái miệng", example: "Open your mouth!", exampleVi: "Hãy há miệng ra!" },
      { word: "hand", pos: "danh từ", ipa: "/hænd/", meaning: "bàn tay", example: "Touch your hand!", exampleVi: "Hãy chạm vào bàn tay của bạn!" }
    ],
    grammar: [
      {
        title: "Hỏi bộ phận cơ thể: 'What's this?'",
        explanation: "Khi chỉ vào một bộ phận và hỏi 'Đây là cái gì?', ta dùng 'What's this?'. Trả lời: 'It's a/an + [bộ phận].'.",
        formula: "What's this? --> It's a [nose / hand] / It's an [eye / ear].",
        examples: ["What's this? - It's an eye."],
        mistakeWarning: "Chú ý dùng 'an' trước 'eye' và 'ear' (an eye, an ear) vì bắt đầu bằng nguyên âm 'e'!"
      },
      {
        title: "Câu mệnh lệnh: 'Touch your...' và 'Open your...'",
        explanation: "Touch your... (Chạm vào...), Open your... (Mở ... ra).",
        formula: "Touch / Open + your + [bộ phận].",
        examples: ["Open your mouth!", "Touch your nose!"],
        mistakeWarning: "Không nhầm 'ear' (tai) với 'eye' (mắt) khi nghe."
      }
    ],
    practice: [
      { id: "g3_gs_u4_q1", type: "mcq", prompt: "What's this? — It's _____ ear.", options: ["a", "an", "two", "are"], answer: "an", explanation: "'ear' bắt đầu bằng nguyên âm 'e' nên phải dùng 'an'." },
      { id: "g3_gs_u4_q2", type: "mcq", prompt: "Câu 'Open your eyes!' có nghĩa là gì?", options: ["Chạm vào mắt bạn!", "Nhắm mắt lại!", "Mở mắt ra!", "Rửa mặt đi!"], answer: "Mở mắt ra!", explanation: "'open' là mở, 'eyes' là đôi mắt." },
      { id: "g3_gs_u4_q3", type: "fill", prompt: "Điền từ có nghĩa là 'cái mũi': n_se (gõ cả từ)", answer: "nose", explanation: "'nose' là cái mũi." },
      { id: "g3_gs_u4_q4", type: "mcq", prompt: "Bộ phận nào dùng để nghe?", options: ["nose", "mouth", "ear", "hand"], answer: "ear", explanation: "'ear' (cái tai) dùng để nghe." },
      { id: "g3_gs_u4_q5", type: "fill", prompt: "Hoàn thành câu: _____ your mouth! (Mở/Há)", answer: "Open", acceptableAnswers: ["Open", "open"], explanation: "'Open' nghĩa là mở." }
    ]
  },
  {
    id: "unit5",
    title: "Unit 5: My hobbies",
    description: "Từ vựng về sở thích (singing, swimming, cooking...) và mẫu câu 'What's your hobby?'.",
    vocab: [
      { word: "singing", pos: "danh từ / V-ing", ipa: "/ˈsɪŋɪŋ/", meaning: "ca hát", example: "My hobby is singing.", exampleVi: "Sở thích của tớ là ca hát." },
      { word: "swimming", pos: "danh từ / V-ing", ipa: "/ˈswɪmɪŋ/", meaning: "bơi lội", example: "I like swimming.", exampleVi: "Tớ thích bơi lội." },
      { word: "cooking", pos: "danh từ / V-ing", ipa: "/ˈkʊkɪŋ/", meaning: "nấu ăn", example: "What's your hobby? - Cooking.", exampleVi: "Sở thích của bạn là gì? - Nấu ăn." },
      { word: "painting", pos: "danh từ / V-ing", ipa: "/ˈpeɪntɪŋ/", meaning: "vẽ tranh / tô màu", example: "She likes painting.", exampleVi: "Cô ấy thích vẽ tranh." },
      { word: "running", pos: "danh từ / V-ing", ipa: "/ˈrʌnɪŋ/", meaning: "chạy bộ", example: "I like running in the park.", exampleVi: "Tớ thích chạy bộ ở công viên." },
      { word: "dancing", pos: "danh từ / V-ing", ipa: "/ˈdɑːnsɪŋ/", meaning: "nhảy múa", example: "My hobby is dancing.", exampleVi: "Sở thích của tớ là nhảy múa." }
    ],
    grammar: [
      {
        title: "Hỏi sở thích: 'What's your hobby?'",
        explanation: "Dùng để hỏi sở thích của bạn là gì. Trả lời bằng 'It's + V-ing.' hoặc 'I like + V-ing.'.",
        formula: "What's your hobby? --> It's [singing / cooking]. / I like [swimming].",
        examples: ["What's your hobby? - It's painting."],
        mistakeWarning: "Chú ý gấp đôi phụ âm cuối với 'swim -> swimming' và 'run -> running'!"
      },
      {
        title: "Sau 'I like' dùng V-ing khi nói sở thích",
        explanation: "Khi nói thích làm hành động gì, động từ thêm '-ing'.",
        formula: "I like + V-ing (singing, dancing, cooking).",
        examples: ["I like cooking."],
        mistakeWarning: "Bỏ 'e' cuối của 'dance' trước khi thêm '-ing': 'dance -> dancing' (KHÔNG viết 'danceing')."
      }
    ],
    practice: [
      { id: "g3_gs_u5_q1", type: "mcq", prompt: "What's your hobby? — _____", options: ["I'm eight.", "It's swimming.", "I'm fine.", "Yes, I like."], answer: "It's swimming.", explanation: "Trả lời câu hỏi sở thích bằng 'It's + V-ing.'." },
      { id: "g3_gs_u5_q2", type: "mcq", prompt: "Chọn từ viết đúng chính tả:", options: ["swiming", "swimming", "danceing", "runing"], answer: "swimming", explanation: "'swim' gấp đôi chữ 'm' thành 'swimming'." },
      { id: "g3_gs_u5_q3", type: "fill", prompt: "Điền dạng -ing đúng của 'dance': My hobby is _____.", answer: "dancing", explanation: "Bỏ 'e' ở cuối 'dance' rồi thêm '-ing' -> 'dancing'." },
      { id: "g3_gs_u5_q4", type: "mcq", prompt: "Từ 'cooking' có nghĩa là gì?", options: ["ca hát", "nhảy múa", "nấu ăn", "vẽ tranh"], answer: "nấu ăn", explanation: "'cooking' là nấu ăn." },
      { id: "g3_gs_u5_q5", type: "fill", prompt: "Hoàn thành câu: What's your _____? - It's painting. (sở thích)", answer: "hobby", explanation: "'hobby' là sở thích." }
    ]
  },
  {
    id: "unit6",
    title: "Unit 6: Our school",
    description: "Từ vựng các phòng chức năng ở trường học và mẫu câu 'Is this our ...?' / 'Let's go to the ...'.",
    vocab: [
      { word: "school", pos: "danh từ", ipa: "/skuːl/", meaning: "trường học", example: "That's our school.", exampleVi: "Kia là trường học của chúng ta." },
      { word: "library", pos: "danh từ", ipa: "/ˈlaɪbrəri/", meaning: "thư viện", example: "Let's go to the library.", exampleVi: "Chúng ta hãy đến thư viện nhé." },
      { word: "computer room", pos: "cụm danh từ", ipa: "/kəmˈpjuːtə ruːm/", meaning: "phòng tin học", example: "Is this our computer room?", exampleVi: "Đây là phòng tin học của chúng ta phải không?" },
      { word: "music room", pos: "cụm danh từ", ipa: "/ˈmjuːzɪk ruːm/", meaning: "phòng âm nhạc", example: "We sing in the music room.", exampleVi: "Chúng tớ hát ở phòng âm nhạc." },
      { word: "gym", pos: "danh từ", ipa: "/dʒɪm/", meaning: "phòng tập thể dục", example: "The gym is very big.", exampleVi: "Phòng tập thể dục rất lớn." },
      { word: "art room", pos: "cụm danh từ", ipa: "/ˈɑːt ruːm/", meaning: "phòng mỹ thuật", example: "Let's go to the art room.", exampleVi: "Chúng ta hãy đến phòng mỹ thuật." }
    ],
    grammar: [
      {
        title: "Rủ bạn đi đâu đó: 'Let's go to the ...!'",
        explanation: "'Let's' (= Let us) dùng để rủ rê, đề nghị cùng làm gì. Sau 'go to the' là tên phòng/nơi chốn.",
        formula: "Let's go to the + [library / gym / art room]!",
        examples: ["Let's go to the library!"],
        mistakeWarning: "Không quên chữ 'to' và 'the' trong 'Let's go to the...'!"
      },
      {
        title: "Hỏi xác nhận nơi chốn: 'Is this / Is that our ...?'",
        explanation: "'our' nghĩa là 'của chúng ta'. Trả lời 'Yes, it is.' hoặc 'No, it isn't.'.",
        formula: "Is this/that our + [tên phòng]? --> Yes, it is. / No, it isn't.",
        examples: ["Is this our music room? - Yes, it is."],
        mistakeWarning: "Chú ý phát âm 'library' (/ˈlaɪbrəri/) có âm 'r' ở giữa."
      }
    ],
    practice: [
      { id: "g3_gs_u6_q1", type: "mcq", prompt: "Nơi nào ở trường dùng để đọc và mượn sách?", options: ["gym", "library", "music room", "art room"], answer: "library", explanation: "'library' là thư viện." },
      { id: "g3_gs_u6_q2", type: "mcq", prompt: "Chọn câu rủ bạn đến phòng tin học đúng:", options: ["Let's go the computer room.", "Let's go to computer room.", "Let's go to the computer room.", "Let go to the computer room."], answer: "Let's go to the computer room.", explanation: "Mẫu câu chuẩn là 'Let's go to the + tên phòng'." },
      { id: "g3_gs_u6_q3", type: "fill", prompt: "Điền từ có nghĩa là 'phòng tập thể dục': g_m (gõ cả từ)", answer: "gym", explanation: "'gym' là phòng tập thể dục." },
      { id: "g3_gs_u6_q4", type: "mcq", prompt: "Is that our art room? — _____", options: ["Yes, it is.", "Yes, I am.", "Yes, we are.", "No, it is."], answer: "Yes, it is.", explanation: "Câu hỏi 'Is that...?' trả lời là 'Yes, it is.'." },
      { id: "g3_gs_u6_q5", type: "fill", prompt: "Hoàn thành câu: We learn to sing in the _____ room. (âm nhạc)", answer: "music", explanation: "'music room' là phòng âm nhạc." }
    ]
  },
  {
    id: "unit7",
    title: "Unit 7: Classroom instructions",
    description: "Các câu mệnh lệnh trong lớp học và cách xin phép cô giáo với 'May I ...?'.",
    vocab: [
      { word: "open", pos: "động từ", ipa: "/ˈəʊpən/", meaning: "mở ra", example: "Open your book, please!", exampleVi: "Hãy mở sách ra nhé!" },
      { word: "close", pos: "động từ", ipa: "/kləʊz/", meaning: "đóng lại", example: "Close your book, please!", exampleVi: "Hãy gấp sách lại nhé!" },
      { word: "come in", pos: "cụm động từ", ipa: "/kʌm ɪn/", meaning: "đi vào", example: "May I come in?", exampleVi: "Em vào lớp được không ạ?" },
      { word: "go out", pos: "cụm động từ", ipa: "/ɡəʊ aʊt/", meaning: "đi ra ngoài", example: "May I go out?", exampleVi: "Em ra ngoài được không ạ?" },
      { word: "speak", pos: "động từ", ipa: "/spiːk/", meaning: "nói", example: "May I speak Vietnamese?", exampleVi: "Em nói tiếng Việt được không ạ?" },
      { word: "sit down", pos: "cụm động từ", ipa: "/sɪt daʊn/", meaning: "ngồi xuống", example: "Sit down, please!", exampleVi: "Mời các em ngồi xuống!" }
    ],
    grammar: [
      {
        title: "Xin phép lịch sự trong lớp: 'May I ...?'",
        explanation: "Khi muốn xin phép thầy/cô vào lớp, ra ngoài hoặc làm gì, em dùng 'May I + V(nguyên mẫu)?'.",
        formula: "May I + [come in / go out / sit down]? --> Yes, you can. / No, you can't.",
        examples: ["May I come in? - Yes, you can.", "May I go out? - No, you can't."],
        mistakeWarning: "Không nói 'Can I come in?' khi muốn nói trang trọng với cô giáo; trong SGK Lớp 3 dùng 'May I...?' và trả lời 'Yes, you can.' / 'No, you can't.'."
      },
      {
        title: "Cặp từ trái nghĩa: Open vs Close, Stand up vs Sit down",
        explanation: "Open (mở) <-> Close (đóng). Stand up (đứng lên) <-> Sit down (ngồi xuống). Come in (vào) <-> Go out (ra).",
        formula: "Open <-> Close | Stand up <-> Sit down | Come in <-> Go out",
        examples: ["Close your book, please."],
        mistakeWarning: "Không nhầm 'come in' (vào) với 'go out' (ra)."
      }
    ],
    practice: [
      { id: "g3_gs_u7_q1", type: "mcq", prompt: "Khi đến muộn và đứng ở cửa lớp, em xin phép cô vào lớp thế nào?", options: ["May I go out?", "May I come in?", "Stand up, please!", "Close your book!"], answer: "May I come in?", explanation: "'May I come in?' nghĩa là 'Em vào lớp được không ạ?'." },
      { id: "g3_gs_u7_q2", type: "mcq", prompt: "May I go out? — _____", options: ["Yes, I can.", "Yes, you can.", "Yes, it is.", "No, I can't."], answer: "Yes, you can.", explanation: "Người nghe cho phép mình -> trả lời 'Yes, you can.'." },
      { id: "g3_gs_u7_q3", type: "fill", prompt: "Điền từ trái nghĩa với 'Open': _____ your book, please! (Đóng/Gấp)", answer: "Close", acceptableAnswers: ["Close", "close"], explanation: "'Close' là đóng/gấp lại." },
      { id: "g3_gs_u7_q4", type: "mcq", prompt: "Từ 'speak' có nghĩa là gì?", options: ["viết", "đọc", "nói", "nghe"], answer: "nói", explanation: "'speak' là nói." },
      { id: "g3_gs_u7_q5", type: "fill", prompt: "Hoàn thành câu xin phép: _____ I sit down? - Yes, you can.", answer: "May", acceptableAnswers: ["May", "may"], explanation: "Mẫu câu xin phép là 'May I...?'." }
    ]
  },
  {
    id: "unit8",
    title: "Unit 8: My school things",
    description: "Từ vựng đồ dùng học tập và mẫu câu hỏi 'Do you have a ...?'.",
    vocab: [
      { word: "pen", pos: "danh từ", ipa: "/pen/", meaning: "bút mực", example: "I have a pen.", exampleVi: "Tớ có một cây bút mực." },
      { word: "ruler", pos: "danh từ", ipa: "/ˈruːlə(r)/", meaning: "thước kẻ", example: "Do you have a ruler?", exampleVi: "Bạn có thước kẻ không?" },
      { word: "notebook", pos: "danh từ", ipa: "/ˈnəʊtbʊk/", meaning: "quyển vở", example: "I have a new notebook.", exampleVi: "Tớ có một quyển vở mới." },
      { word: "eraser", pos: "danh từ", ipa: "/ɪˈreɪzə(r)/", meaning: "cục tẩy / gôm", example: "Do you have an eraser?", exampleVi: "Bạn có cục tẩy không?" },
      { word: "pencil case", pos: "cụm danh từ", ipa: "/ˈpensl keɪs/", meaning: "hộp bút", example: "My pencil case is blue.", exampleVi: "Hộp bút của tớ màu xanh." },
      { word: "school bag", pos: "cụm danh từ", ipa: "/ˈskuːl bæɡ/", meaning: "cặp sách", example: "I have a school bag.", exampleVi: "Tớ có một cái cặp sách." }
    ],
    grammar: [
      {
        title: "Hỏi bạn có đồ dùng gì không: 'Do you have a/an ...?'",
        explanation: "Dùng để hỏi bạn có mang theo đồ dùng học tập nào đó không.",
        formula: "Do you have a/an + [đồ vật]? --> Yes, I do. / No, I don't.",
        examples: ["Do you have a ruler? - Yes, I do.", "Do you have an eraser? - No, I don't."],
        mistakeWarning: "Chú ý từ 'eraser' bắt đầu bằng nguyên âm 'e' nên phải dùng 'an eraser' (KHÔNG dùng 'a eraser')."
      },
      {
        title: "Phân biệt 'book' (sách) và 'notebook' (vở ghi)",
        explanation: "'book' là sách giáo khoa/sách đọc. 'notebook' là quyển vở để viết bài.",
        formula: "book = sách | notebook = vở viết",
        examples: ["Open your notebook and write."],
        mistakeWarning: "Không nhầm 'pencil' (bút chì) với 'pencil case' (hộp đựng bút)."
      }
    ],
    practice: [
      { id: "g3_gs_u8_q1", type: "mcq", prompt: "Do you have _____ eraser?", options: ["a", "an", "two", "are"], answer: "an", explanation: "'eraser' bắt đầu bằng nguyên âm 'e' nên dùng 'an'." },
      { id: "g3_gs_u8_q2", type: "mcq", prompt: "Do you have a school bag? — _____", options: ["Yes, I am.", "Yes, I do.", "Yes, I have.", "No, I not."], answer: "Yes, I do.", explanation: "Câu hỏi 'Do you have...?' trả lời chuẩn là 'Yes, I do.' hoặc 'No, I don't.'." },
      { id: "g3_gs_u8_q3", type: "fill", prompt: "Điền từ có nghĩa là 'quyển vở': note____ (gõ cả từ)", answer: "notebook", explanation: "'notebook' là quyển vở." },
      { id: "g3_gs_u8_q4", type: "mcq", prompt: "Đồ vật nào dùng để đựng bút mực, bút chì, thước kẻ?", options: ["notebook", "eraser", "pencil case", "ruler"], answer: "pencil case", explanation: "'pencil case' là hộp bút." },
      { id: "g3_gs_u8_q5", type: "fill", prompt: "Hoàn thành câu: I _____ a new ruler. (có)", answer: "have", explanation: "'I have...' nghĩa là tớ có." }
    ]
  },
  {
    id: "unit9",
    title: "Unit 9: Colours",
    description: "Từ vựng các màu sắc và phân biệt hỏi màu số ít 'What colour is it?' vs số nhiều 'What colour are they?'.",
    vocab: [
      { word: "blue", pos: "tính từ", ipa: "/bluː/", meaning: "màu xanh dương", example: "It's blue.", exampleVi: "Nó có màu xanh dương." },
      { word: "brown", pos: "tính từ", ipa: "/braʊn/", meaning: "màu nâu", example: "My school bag is brown.", exampleVi: "Cặp sách của tớ màu nâu." },
      { word: "orange", pos: "tính từ", ipa: "/ˈɒrɪndʒ/", meaning: "màu cam", example: "They're orange.", exampleVi: "Chúng có màu cam." },
      { word: "white", pos: "tính từ", ipa: "/waɪt/", meaning: "màu trắng", example: "The eraser is white.", exampleVi: "Cục tẩy màu trắng." },
      { word: "black", pos: "tính từ", ipa: "/blæk/", meaning: "màu đen", example: "My pens are black.", exampleVi: "Những cái bút của tớ màu đen." },
      { word: "colour", pos: "danh từ", ipa: "/ˈkʌlə(r)/", meaning: "màu sắc", example: "What colour is it?", exampleVi: "Nó màu gì vậy?" }
    ],
    grammar: [
      {
        title: "Hỏi màu sắc: Số ít 'is it' vs Số nhiều 'are they'",
        explanation: "- Hỏi 1 đồ vật: 'What colour is it?' -> 'It's + [màu].'\n- Hỏi từ 2 đồ vật trở lên: 'What colour are they?' -> 'They're + [màu].'",
        formula: "1 vật: What colour is it? -> It's... | Nhiều vật: What colour are they? -> They're...",
        examples: ["What colour is your pen? - It's blue.", "What colour are your pens? - They're black."],
        mistakeWarning: "Không thêm 's' vào tên màu sắc! Dù là số nhiều vẫn viết 'They're red.' (KHÔNG viết 'They're reds')."
      },
      {
        title: "Không dùng 'a' trước tên màu sắc đứng một mình",
        explanation: "Nói 'It's blue.' (Nó màu xanh), KHÔNG nói 'It's a blue.'.",
        formula: "It's + [màu sắc].",
        examples: ["It's orange."],
        mistakeWarning: "Chỉ dùng 'a' khi phía sau màu sắc có thêm danh từ (It's a blue pen)."
      }
    ],
    practice: [
      { id: "g3_gs_u9_q1", type: "mcq", prompt: "What colour are your notebooks? — _____", options: ["It's blue.", "They're blue.", "They're blues.", "It's a blue."], answer: "They're blue.", explanation: "'notebooks' là số nhiều nên trả lời 'They're blue.' (màu sắc không thêm s)." },
      { id: "g3_gs_u9_q2", type: "mcq", prompt: "Chọn câu hỏi đúng cho 1 cái cặp sách:", options: ["What colour are it?", "What colour is it?", "What colour is they?", "How colour is it?"], answer: "What colour is it?", explanation: "1 vật dùng 'What colour is it?'." },
      { id: "g3_gs_u9_q3", type: "fill", prompt: "Điền từ chỉ màu sắc: Cà rốt có màu cam -> _____", answer: "orange", explanation: "'orange' là màu cam." },
      { id: "g3_gs_u9_q4", type: "mcq", prompt: "Từ 'brown' có nghĩa là màu gì?", options: ["màu trắng", "màu đen", "màu nâu", "màu vàng"], answer: "màu nâu", explanation: "'brown' là màu nâu." },
      { id: "g3_gs_u9_q5", type: "fill", prompt: "Hoàn thành câu: What _____ is your ruler? - It's white.", answer: "colour", acceptableAnswers: ["colour", "color"], explanation: "'colour' (hoặc 'color') nghĩa là màu sắc." }
    ]
  },
  {
    id: "unit10",
    title: "Unit 10: Break time activities",
    description: "Từ vựng các hoạt động giờ ra chơi và mẫu câu 'What do you do at break time?'.",
    vocab: [
      { word: "break time", pos: "cụm danh từ", ipa: "/ˈbreɪk taɪm/", meaning: "giờ ra chơi", example: "What do you do at break time?", exampleVi: "Bạn làm gì vào giờ ra chơi?" },
      { word: "chess", pos: "danh từ", ipa: "/tʃes/", meaning: "cờ vua", example: "I play chess with my friend.", exampleVi: "Tớ chơi cờ vua với bạn." },
      { word: "badminton", pos: "danh từ", ipa: "/ˈbædmɪntən/", meaning: "cầu lông", example: "We play badminton.", exampleVi: "Chúng tớ chơi cầu lông." },
      { word: "table tennis", pos: "cụm danh từ", ipa: "/ˈteɪbl tenɪs/", meaning: "bóng bàn", example: "They play table tennis.", exampleVi: "Họ chơi bóng bàn." },
      { word: "basketball", pos: "danh từ", ipa: "/ˈbɑːskɪtbɔːl/", meaning: "bóng rổ", example: "I play basketball at break time.", exampleVi: "Tớ chơi bóng rổ vào giờ ra chơi." },
      { word: "chat", pos: "động từ", ipa: "/tʃæt/", meaning: "trò chuyện, tán gẫu", example: "I chat with my friends.", exampleVi: "Tớ trò chuyện với bạn bè." }
    ],
    grammar: [
      {
        title: "Hỏi hoạt động giờ ra chơi: 'What do you do at break time?'",
        explanation: "Dùng để hỏi bạn thường chơi trò gì vào giờ ra chơi. Trả lời bằng 'I + [động từ] + ...'.",
        formula: "What do you do at break time? --> I play [chess / football] / I chat with my friends.",
        examples: ["What do you do at break time? - I play badminton."],
        mistakeWarning: "Chú ý giới từ đi với 'break time' là 'at' ('at break time'), không dùng 'in break time'!"
      },
      {
        title: "Cụm từ 'chat with friends' (trò chuyện với bạn)",
        explanation: "Động từ 'chat' đi với giới từ 'with' (với).",
        formula: "chat with my friends | play + [tên môn thể thao]",
        examples: ["I chat with my classmates at break time."],
        mistakeWarning: "Không thêm 'the' trước tên môn thể thao (play chess, KHÔNG nói play the chess)."
      }
    ],
    practice: [
      { id: "g3_gs_u10_q1", type: "mcq", prompt: "Chọn giới từ đúng: What do you do _____ break time?", options: ["in", "on", "at", "to"], answer: "at", explanation: "Cụm từ chuẩn là 'at break time' (vào giờ ra chơi)." },
      { id: "g3_gs_u10_q2", type: "mcq", prompt: "Môn thể thao nào chơi trên bàn với vợt nhỏ và quả bóng nhẹ?", options: ["basketball", "football", "table tennis", "chess"], answer: "table tennis", explanation: "'table tennis' là môn bóng bàn." },
      { id: "g3_gs_u10_q3", type: "fill", prompt: "Điền từ còn thiếu: I play _____ with my friend. (cờ vua)", answer: "chess", explanation: "'chess' là môn cờ vua." },
      { id: "g3_gs_u10_q4", type: "mcq", prompt: "Chọn câu đúng ngữ pháp:", options: ["I play the badminton.", "I play badminton.", "I playing badminton.", "I am play badminton."], answer: "I play badminton.", explanation: "Thói quen dùng 'I play + tên môn thể thao' (không có 'the')." },
      { id: "g3_gs_u10_q5", type: "fill", prompt: "Hoàn thành câu: I _____ with my friends at break time. (trò chuyện)", answer: "chat", explanation: "'chat' nghĩa là trò chuyện." }
    ]
  }
);

window.ENGLISH_DATA[3].advanced.units.push(
  {
    id: "unit2",
    title: "Unit 2 (Nâng cao): Starters & IOE - Personal Info & 'How old is he/she?'",
    description: "Mở rộng hỏi tên & tuổi của người thứ 3 (his/her name, he/she is...) và luyện dạng bài IOE Lớp 3.",
    vocab: [
      { word: "his", pos: "tính từ sở hữu", ipa: "/hɪz/", meaning: "của cậu ấy / anh ấy", example: "What's his name? - His name is Nam.", exampleVi: "Tên cậu ấy là gì? - Tên cậu ấy là Nam." },
      { word: "her", pos: "tính từ sở hữu", ipa: "/hɜː(r)/", meaning: "của cô ấy / chị ấy", example: "Her name is Lucy.", exampleVi: "Tên cô ấy là Lucy." },
      { word: "first name", pos: "cụm danh từ", ipa: "/ˈfɜːst neɪm/", meaning: "tên riêng", example: "My first name is Minh.", exampleVi: "Tên của tớ là Minh." },
      { word: "surname", pos: "danh từ", ipa: "/ˈsɜːneɪm/", meaning: "họ (tên họ)", example: "My surname is Nguyen.", exampleVi: "Họ của tớ là Nguyễn." },
      { word: "age", pos: "danh từ", ipa: "/eɪdʒ/", meaning: "tuổi tác", example: "We are the same age.", exampleVi: "Chúng tớ bằng tuổi nhau." },
      { word: "spell", pos: "động từ", ipa: "/spel/", meaning: "đánh vần", example: "How do you spell your name?", exampleVi: "Bạn đánh vần tên mình thế nào?" }
    ],
    grammar: [
      {
        title: "Phân biệt 'his' (của nam) và 'her' (của nữ)",
        explanation: "Hỏi tên bạn nam: 'What's his name?' -> 'His name's...'. Hỏi tên bạn nữ: 'What's her name?' -> 'Her name's...'.",
        formula: "Nam: he / his  |  Nữ: she / her",
        examples: ["What's his name? - His name's Bill.", "What's her name? - Her name's Mai."],
        mistakeWarning: "Đề IOE hay bẫy: 'What's she name?' -> SAI! Phải dùng tính từ sở hữu 'her name' hoặc 'his name'."
      },
      {
        title: "Hỏi tuổi người khác: 'How old is he/she?'",
        explanation: "Đổi 'are you' thành 'is he/she'.",
        formula: "How old is he/she? --> He's/She's + [số] + years old.",
        examples: ["How old is she? - She's nine years old."],
        mistakeWarning: "Không quên 's' ở 'years' khi số tuổi từ 2 trở lên."
      }
    ],
    practice: [
      { id: "g3_adv_u2_q1", type: "mcq", prompt: "[IOE] Chọn đáp án đúng: This is my sister. _____ name is Lan.", options: ["She", "Her", "His", "He"], answer: "Her", explanation: "Trước danh từ 'name' của nữ giới phải dùng tính từ sở hữu 'Her'." },
      { id: "g3_adv_u2_q2", type: "mcq", prompt: "[Starters] How old is your brother? — _____ ten years old.", options: ["He's", "His", "She's", "I'm"], answer: "He's", explanation: "Trả lời tuổi của anh/em trai dùng 'He's (= He is)'." },
      { id: "g3_adv_u2_q3", type: "fill", prompt: "Điền từ có nghĩa là 'họ (tên họ)': s_rn_me (gõ cả từ)", answer: "surname", explanation: "'surname' là họ (tên họ)." },
      { id: "g3_adv_u2_q4", type: "mcq", prompt: "Tìm lỗi sai: 'What is he name?'", options: ["What", "is", "he", "name"], answer: "he", explanation: "Trước 'name' phải dùng tính từ sở hữu 'his' (không dùng 'he')." },
      { id: "g3_adv_u2_q5", type: "fill", prompt: "Hoàn thành câu: How do you _____ your name? - M-I-N-H.", answer: "spell", explanation: "'spell' là đánh vần." }
    ]
  },
  {
    id: "unit3",
    title: "Unit 3 (Nâng cao): Starters & IOE - Introducing Friends (Singular & Plural)",
    description: "Phân biệt 'This is / That is' (1 người) với 'These are / Those are' (nhiều người).",
    vocab: [
      { word: "these", pos: "đại từ chỉ định", ipa: "/ðiːz/", meaning: "những người/vật này (số nhiều, gần)", example: "These are my friends.", exampleVi: "Đây là những người bạn của tớ." },
      { word: "those", pos: "đại từ chỉ định", ipa: "/ðəʊz/", meaning: "những người/vật kia (số nhiều, xa)", example: "Those are my classmates.", exampleVi: "Kia là những bạn cùng lớp của tớ." },
      { word: "new", pos: "tính từ", ipa: "/njuː/", meaning: "mới", example: "She is a new student.", exampleVi: "Cô ấy là học sinh mới." },
      { word: "student", pos: "danh từ", ipa: "/ˈstjuːdnt/", meaning: "học sinh", example: "I am a student.", exampleVi: "Tớ là một học sinh." },
      { word: "friendly", pos: "tính từ", ipa: "/ˈfrendli/", meaning: "thân thiện", example: "My friends are very friendly.", exampleVi: "Các bạn của tớ rất thân thiện." },
      { word: "kind", pos: "tính từ", ipa: "/kaɪnd/", meaning: "tốt bụng", example: "Our teacher is kind.", exampleVi: "Cô giáo của chúng tớ rất tốt bụng." }
    ],
    grammar: [
      {
        title: "Số ít (This/That is) vs Số nhiều (These/Those are)",
        explanation: "1 người/vật: This is / That is + danh từ số ít.\nTừ 2 người/vật trở lên: These are / Those are + danh từ số nhiều (thêm -s).",
        formula: "This/That + is + [1 bạn]  |  These/Those + are + [nhiều bạn + s]",
        examples: ["This is my friend.", "These are my friends."],
        mistakeWarning: "Đề IOE hay bẫy: 'These is my friends' -> SAI! 'These' và 'Those' luôn đi với 'are' và danh từ có 's'."
      },
      {
        title: "Phát âm 'friendly' (/ˈfrendli/)",
        explanation: "Chữ 'i' trong 'friend' và 'friendly' bị câm, đọc là /frendli/ (không đọc 'fờ-rai-en').",
        formula: "friend -> /frend/ | friendly -> /ˈfrendli/",
        examples: ["She is very friendly."],
        mistakeWarning: "Chú ý chính tả viết đúng là 'f-r-i-e-n-d' (i đứng trước e)."
      }
    ],
    practice: [
      { id: "g3_adv_u3_q1", type: "mcq", prompt: "[IOE] Chọn đáp án đúng: _____ are my new classmates, Nam and Phong.", options: ["This", "That", "These", "It"], answer: "These", explanation: "Có 2 người (Nam and Phong) và động từ 'are' -> dùng số nhiều 'These'." },
      { id: "g3_adv_u3_q2", type: "mcq", prompt: "[Starters] Odd one out:", options: ["student", "teacher", "friend", "friendly"], answer: "friendly", explanation: "student, teacher, friend là danh từ chỉ người; 'friendly' là tính từ." },
      { id: "g3_adv_u3_q3", type: "fill", prompt: "Điền 'is' hoặc 'are': Those _____ my teachers.", answer: "are", explanation: "'Those' và 'teachers' là số nhiều nên dùng 'are'." },
      { id: "g3_adv_u3_q4", type: "mcq", prompt: "Từ 'kind' có nghĩa là gì?", options: ["tốt bụng", "mới", "cao", "nhỏ"], answer: "tốt bụng", explanation: "'kind' nghĩa là tốt bụng." },
      { id: "g3_adv_u3_q5", type: "fill", prompt: "Hoàn thành từ có nghĩa là 'thân thiện': fr_end_y (gõ cả từ)", answer: "friendly", explanation: "'friendly' nghĩa là thân thiện." }
    ]
  },
  {
    id: "unit4",
    title: "Unit 4 (Nâng cao): Starters & IOE - Body Parts & Describing Appearance",
    description: "Mở rộng từ vựng ngoại hình (hair, arm, leg, shoulder, knee) và miêu tả với 'have/has'.",
    vocab: [
      { word: "arm", pos: "danh từ", ipa: "/ɑːm/", meaning: "cánh tay", example: "Raise your arms!", exampleVi: "Hãy giơ hai cánh tay lên!" },
      { word: "shoulder", pos: "danh từ", ipa: "/ˈʃəʊldə(r)/", meaning: "bờ vai", example: "Touch your shoulders!", exampleVi: "Hãy chạm vào vai của bạn!" },
      { word: "knee", pos: "danh từ", ipa: "/niː/", meaning: "đầu gối", example: "Bend your knees.", exampleVi: "Hãy gập đầu gối lại." },
      { word: "toe", pos: "danh từ", ipa: "/təʊ/", meaning: "ngón chân", example: "Touch your toes!", exampleVi: "Hãy chạm vào các ngón chân!" },
      { word: "finger", pos: "danh từ", ipa: "/ˈfɪŋɡə(r)/", meaning: "ngón tay", example: "I have ten fingers.", exampleVi: "Tớ có mười ngón tay." },
      { word: "short", pos: "tính từ", ipa: "/ʃɔːt/", meaning: "ngắn / thấp", example: "He has short black hair.", exampleVi: "Cậu ấy có mái tóc đen ngắn." }
    ],
    grammar: [
      {
        title: "Miêu tả ngoại hình: 'have / has + [tính từ] + [bộ phận]'",
        explanation: "I/You/We/They dùng 'have'. He/She/It dùng 'has'.",
        formula: "He/She + has + [long/short/big] + [hair/eyes].",
        examples: ["She has long black hair.", "He has big brown eyes."],
        mistakeWarning: "Không thêm 'a' trước 'hair' (tóc) và 'eyes' (đôi mắt): nói 'has long hair', KHÔNG nói 'has a long hair'."
      },
      {
        title: "Âm 'k' câm trong 'knee' (/niː/)",
        explanation: "Chữ 'kn-' đứng đầu từ thì 'k' bị câm -> 'knee' đọc là /niː/.",
        formula: "knee -> /niː/ (đầu gối)",
        examples: ["Head, shoulders, knees and toes."],
        mistakeWarning: "Không đọc là 'kờ-ni' nhé!"
      }
    ],
    practice: [
      { id: "g3_adv_u4_q1", type: "mcq", prompt: "[Starters] Chọn đáp án đúng: My sister _____ long hair and big eyes.", options: ["have", "has", "is", "are"], answer: "has", explanation: "'My sister' (tương đương she) đi với động từ 'has'." },
      { id: "g3_adv_u4_q2", type: "mcq", prompt: "[IOE] How many fingers do you have?", options: ["Two", "Five", "Ten", "Eight"], answer: "Ten", explanation: "Con người có 10 ngón tay ('Ten fingers')." },
      { id: "g3_adv_u4_q3", type: "fill", prompt: "Điền từ có nghĩa là 'đầu gối': _nee (gõ cả từ)", answer: "knee", explanation: "'knee' là đầu gối." },
      { id: "g3_adv_u4_q4", type: "mcq", prompt: "Chọn câu đúng ngữ pháp:", options: ["She has a long hair.", "She has long hair.", "She have long hair.", "She is long hair."], answer: "She has long hair.", explanation: "'hair' không đếm được nên không dùng 'a'." },
      { id: "g3_adv_u4_q5", type: "fill", prompt: "Hoàn thành câu: Touch your _____! (các ngón chân - số nhiều)", answer: "toes", explanation: "'toes' là các ngón chân." }
    ]
  },
  {
    id: "unit5",
    title: "Unit 5 (Nâng cao): Starters & IOE - Hobbies & 'He/She likes...'",
    description: "Chia động từ 'like -> likes' với ngôi thứ 3 số ít và mở rộng sở thích (drawing, skating, skipping).",
    vocab: [
      { word: "drawing", pos: "danh từ / V-ing", ipa: "/ˈdrɔːɪŋ/", meaning: "vẽ (bằng bút)", example: "He likes drawing animals.", exampleVi: "Cậu ấy thích vẽ động vật." },
      { word: "reading", pos: "danh từ / V-ing", ipa: "/ˈriːdɪŋ/", meaning: "đọc sách", example: "Reading books is my hobby.", exampleVi: "Đọc sách là sở thích của tớ." },
      { word: "listening", pos: "danh từ / V-ing", ipa: "/ˈlɪsnɪŋ/", meaning: "nghe (nhạc)", example: "She likes listening to music.", exampleVi: "Cô ấy thích nghe nhạc." },
      { word: "watching TV", pos: "cụm V-ing", ipa: "/ˈwɒtʃɪŋ ˌtiː ˈviː/", meaning: "xem ti-vi", example: "Do you like watching TV?", exampleVi: "Bạn có thích xem TV không?" },
      { word: "skating", pos: "danh từ / V-ing", ipa: "/ˈskeɪtɪŋ/", meaning: "trượt pa-tanh", example: "His hobby is skating.", exampleVi: "Sở thích của cậu ấy là trượt pa-tanh." },
      { word: "music", pos: "danh từ", ipa: "/ˈmjuːzɪk/", meaning: "âm nhạc", example: "I love music.", exampleVi: "Tớ yêu âm nhạc." }
    ],
    grammar: [
      {
        title: "Chia động từ 'like' với He / She: 'He/She likes + V-ing'",
        explanation: "Với I/You/We/They dùng 'like'. Với He/She/Tên 1 người dùng 'likes' (có 's').",
        formula: "He / She + likes + V-ing.",
        examples: ["Lan likes singing.", "He likes reading comic books."],
        mistakeWarning: "Đề IOE hay bẫy: 'My brother like swimming.' -> SAI vì thiếu 's' ở 'likes'!"
      },
      {
        title: "Cụm từ 'listening to music'",
        explanation: "Luôn có giới từ 'to' giữa 'listening' và 'music'.",
        formula: "listen to music -> listening to music",
        examples: ["She likes listening to music."],
        mistakeWarning: "Không bỏ quên chữ 'to'!"
      }
    ],
    practice: [
      { id: "g3_adv_u5_q1", type: "mcq", prompt: "[IOE] Chọn đáp án đúng: Minh _____ playing football and swimming.", options: ["like", "likes", "liking", "to like"], answer: "likes", explanation: "'Minh' là 1 người (ngôi thứ 3 số ít) -> dùng 'likes'." },
      { id: "g3_adv_u5_q2", type: "mcq", prompt: "[Starters] She likes _____ to music in her bedroom.", options: ["listen", "listens", "listening", "to listening"], answer: "listening", explanation: "Sau 'likes' dùng V-ing -> 'listening'." },
      { id: "g3_adv_u5_q3", type: "fill", prompt: "Điền 1 giới từ: My hobby is listening _____ music.", answer: "to", explanation: "Cụm từ chuẩn là 'listening to music'." },
      { id: "g3_adv_u5_q4", type: "mcq", prompt: "Tìm lỗi sai: 'What is you hobby?'", options: ["What", "is", "you", "hobby"], answer: "you", explanation: "Phải dùng tính từ sở hữu 'your' -> 'What is your hobby?'." },
      { id: "g3_adv_u5_q5", type: "fill", prompt: "Hoàn thành câu: He likes _____ comic books. (đọc)", answer: "reading", explanation: "Sau 'likes' dùng V-ing -> 'reading'." }
    ]
  },
  {
    id: "unit6",
    title: "Unit 6 (Nâng cao): Starters & IOE - School Places & Adjectives",
    description: "Mở rộng từ vựng trường học (canteen, garden, gate) và tính từ miêu tả (large, modern, clean).",
    vocab: [
      { word: "canteen", pos: "danh từ", ipa: "/kænˈtiːn/", meaning: "căng-tin trường học", example: "We eat lunch in the canteen.", exampleVi: "Chúng tớ ăn trưa ở căng-tin." },
      { word: "playground", pos: "danh từ", ipa: "/ˈpleɪɡraʊnd/", meaning: "sân trường / sân chơi", example: "The playground is large.", exampleVi: "Sân trường rất rộng." },
      { word: "large", pos: "tính từ", ipa: "/lɑːdʒ/", meaning: "rộng lớn", example: "Our school library is large.", exampleVi: "Thư viện trường chúng tớ rất rộng." },
      { word: "modern", pos: "tính từ", ipa: "/ˈmɒdn/", meaning: "hiện đại", example: "We have a modern computer room.", exampleVi: "Chúng tớ có phòng tin học hiện đại." },
      { word: "clean", pos: "tính từ", ipa: "/kliːn/", meaning: "sạch sẽ", example: "Keep the classroom clean.", exampleVi: "Hãy giữ lớp học sạch sẽ." },
      { word: "beautiful", pos: "tính từ", ipa: "/ˈbjuːtɪfl/", meaning: "xinh đẹp", example: "Our school is beautiful.", exampleVi: "Ngôi trường của chúng tớ thật đẹp." }
    ],
    grammar: [
      {
        title: "Miêu tả trường học: 'Our school is + [tính từ]'",
        explanation: "Dùng các tính từ large, big, small, clean, modern, beautiful để miêu tả trường hoặc phòng học.",
        formula: "Our [school / library / gym] + is + [tính từ].",
        examples: ["Our gym is big and clean."],
        mistakeWarning: "Không dùng 'have' để miêu tả tính chất (KHÔNG nói 'Our school has big')."
      },
      {
        title: "Phân biệt 'large' (rộng lớn) và 'long' (dài)",
        explanation: "Phòng/sân rộng dùng 'large' hoặc 'big'. Đường/thước dài dùng 'long'.",
        formula: "a large playground | a long ruler",
        examples: ["The playground is large."],
        mistakeWarning: "Chú ý phát âm 'modern' (/ˈmɒdn/) và 'beautiful' (/ˈbjuːtɪfl/)."
      }
    ],
    practice: [
      { id: "g3_adv_u6_q1", type: "mcq", prompt: "[IOE] Nơi nào học sinh mua đồ ăn và ăn trưa ở trường?", options: ["library", "canteen", "gym", "art room"], answer: "canteen", explanation: "'canteen' là nhà ăn/căng-tin trường học." },
      { id: "g3_adv_u6_q2", type: "mcq", prompt: "[Starters] Tính từ nào có nghĩa là 'hiện đại'?", options: ["clean", "large", "modern", "old"], answer: "modern", explanation: "'modern' là hiện đại." },
      { id: "g3_adv_u6_q3", type: "fill", prompt: "Điền từ có nghĩa là 'sạch sẽ': cl_an (gõ cả từ)", answer: "clean", explanation: "'clean' là sạch sẽ." },
      { id: "g3_adv_u6_q4", type: "mcq", prompt: "Odd one out:", options: ["library", "gym", "canteen", "beautiful"], answer: "beautiful", explanation: "library, gym, canteen là các phòng/nơi ở trường; 'beautiful' là tính từ." },
      { id: "g3_adv_u6_q5", type: "fill", prompt: "Hoàn thành câu: Let's go _____ the playground! (đến)", answer: "to", explanation: "Cụm từ đúng là 'go to the...'." }
    ]
  },
  {
    id: "unit7",
    title: "Unit 7 (Nâng cao): Starters & IOE - Polite Classroom English",
    description: "Mở rộng câu xin phép, câu nhờ vả và quy tắc lớp học chuẩn Starters & IOE.",
    vocab: [
      { word: "borrow", pos: "động từ", ipa: "/ˈbɒrəʊ/", meaning: "mượn", example: "May I borrow your pen?", exampleVi: "Tớ mượn bút của bạn được không?" },
      { word: "ask", pos: "động từ", ipa: "/ɑːsk/", meaning: "hỏi", example: "May I ask a question?", exampleVi: "Em hỏi một câu được không ạ?" },
      { word: "write", pos: "động từ", ipa: "/raɪt/", meaning: "viết", example: "Write your name here.", exampleVi: "Hãy viết tên bạn vào đây." },
      { word: "read", pos: "động từ", ipa: "/riːd/", meaning: "đọc", example: "Read the text aloud.", exampleVi: "Hãy đọc to đoạn văn." },
      { word: "aloud", pos: "trạng từ", ipa: "/əˈlaʊd/", meaning: "thành tiếng, to lên", example: "Read aloud, please.", exampleVi: "Làm ơn đọc to lên nhé." },
      { word: "dictionary", pos: "danh từ", ipa: "/ˈdɪkʃənri/", meaning: "từ điển", example: "May I use a dictionary?", exampleVi: "Em dùng từ điển được không ạ?" }
    ],
    grammar: [
      {
        title: "Xin phép mượn đồ: 'May I borrow your ...?'",
        explanation: "Dùng khi muốn mượn đồ dùng học tập của bạn.",
        formula: "May I borrow your + [pen / ruler]? --> Yes, you can. / Sure, here you are.",
        examples: ["May I borrow your eraser? - Sure, here you are."],
        mistakeWarning: "Chú ý âm 'w' câm trong 'write' (/raɪt/)! Không đọc là 'u-rai'."
      },
      {
        title: "Không dùng 'to' sau 'May I'",
        explanation: "'May' là động từ khuyết thiếu giống 'Can', nên theo sau luôn là động từ nguyên mẫu không 'to'.",
        formula: "May I + V(nguyên mẫu)...?",
        examples: ["May I ask a question?"],
        mistakeWarning: "Không viết 'May I to come in?'."
      }
    ],
    practice: [
      { id: "g3_adv_u7_q1", type: "mcq", prompt: "[IOE] Chọn đáp án đúng: May I _____ your ruler, please?", options: ["to borrow", "borrowing", "borrow", "borrows"], answer: "borrow", explanation: "Sau 'May I' dùng động từ nguyên mẫu 'borrow'." },
      { id: "g3_adv_u7_q2", type: "mcq", prompt: "[Starters] Từ nào có âm 'w' bị câm?", options: ["window", "water", "write", "walk"], answer: "write", explanation: "'write' đọc là /raɪt/, chữ 'w' bị câm." },
      { id: "g3_adv_u7_q3", type: "fill", prompt: "Điền từ có nghĩa là 'từ điển': d_ction_ry (gõ cả từ)", answer: "dictionary", explanation: "'dictionary' là từ điển." },
      { id: "g3_adv_u7_q4", type: "mcq", prompt: "Cụm từ 'Read aloud' có nghĩa là gì?", options: ["Đọc thầm", "Đọc to thành tiếng", "Viết lại", "Đóng sách"], answer: "Đọc to thành tiếng", explanation: "'aloud' nghĩa là to lên, thành tiếng." },
      { id: "g3_adv_u7_q5", type: "fill", prompt: "Hoàn thành câu: May I _____ a question? (hỏi)", answer: "ask", explanation: "'ask a question' là đặt/hỏi một câu hỏi." }
    ]
  },
  {
    id: "unit8",
    title: "Unit 8 (Nâng cao): Starters & IOE - School Things (Plural & 'Have/Has')",
    description: "Phân biệt 'Do you have...' vs 'Does he/she have...' và số nhiều đồ dùng học tập.",
    vocab: [
      { word: "crayon", pos: "danh từ", ipa: "/ˈkreɪən/", meaning: "bút sáp màu", example: "She has twelve crayons.", exampleVi: "Cô ấy có mười hai cây bút màu." },
      { word: "glue", pos: "danh từ", ipa: "/ɡluː/", meaning: "keo dán, hồ dán", example: "Pass me the glue, please.", exampleVi: "Đưa giúp tớ lọ hồ dán nhé." },
      { word: "scissors", pos: "danh từ số nhiều", ipa: "/ˈsɪzəz/", meaning: "cái kéo", example: "These scissors are sharp.", exampleVi: "Cái kéo này sắc đấy." },
      { word: "sharpener", pos: "danh từ", ipa: "/ˈʃɑːpnə(r)/", meaning: "cái gọt bút chì", example: "I have a green sharpener.", exampleVi: "Tớ có một cái gọt bút chì màu xanh." },
      { word: "heavy", pos: "tính từ", ipa: "/ˈhevi/", meaning: "nặng", example: "My school bag is heavy.", exampleVi: "Cặp sách của tớ rất nặng." },
      { word: "useful", pos: "tính từ", ipa: "/ˈjuːsfl/", meaning: "hữu ích", example: "A dictionary is very useful.", exampleVi: "Từ điển rất hữu ích." }
    ],
    grammar: [
      {
        title: "Từ 'scissors' (cái kéo) luôn ở dạng số nhiều",
        explanation: "Cái kéo có 2 lưỡi nên luôn có 's' ở cuối ('scissors') và đi với 'are' (KHÔNG dùng 'a scissors').",
        formula: "These scissors are... / a pair of scissors",
        examples: ["Where are the scissors? - They're on the desk."],
        mistakeWarning: "Đề IOE hay bẫy: 'I have a scissors' -> SAI! Hoặc 'scissors is' -> SAI!"
      },
      {
        title: "Hỏi với 'Does he/she have...?'",
        explanation: "Với he/she, dùng 'Does ... have...?' (KHÔNG dùng 'Does ... has?').",
        formula: "Does he/she have a pen? --> Yes, he/she does. / No, he/she doesn't.",
        examples: ["Does Lan have a notebook? - Yes, she does."],
        mistakeWarning: "Đã có 'Does' thì động từ phía sau trở về nguyên mẫu 'have', không viết 'has'!"
      }
    ],
    practice: [
      { id: "g3_adv_u8_q1", type: "mcq", prompt: "[IOE] Chọn đáp án đúng: Does your brother _____ a pencil case?", options: ["has", "have", "having", "to have"], answer: "have", explanation: "Trong câu hỏi đã có trợ động từ 'Does' nên động từ chính phải ở dạng nguyên mẫu 'have'." },
      { id: "g3_adv_u8_q2", type: "mcq", prompt: "[Starters] Where _____ my scissors?", options: ["is", "am", "are", "does"], answer: "are", explanation: "'scissors' luôn ở dạng số nhiều nên dùng 'are'." },
      { id: "g3_adv_u8_q3", type: "fill", prompt: "Điền từ có nghĩa là 'hồ dán / keo dán': gl_e (gõ cả từ)", answer: "glue", explanation: "'glue' là keo dán/hồ dán." },
      { id: "g3_adv_u8_q4", type: "mcq", prompt: "Tính từ 'heavy' có nghĩa là gì?", options: ["nhẹ", "nặng", "mới", "cũ"], answer: "nặng", explanation: "'heavy' nghĩa là nặng." },
      { id: "g3_adv_u8_q5", type: "fill", prompt: "Hoàn thành câu: She has ten _____ for drawing. (bút sáp màu - số nhiều)", answer: "crayons", explanation: "'ten crayons' (số nhiều thêm s)." }
    ]
  },
  {
    id: "unit9",
    title: "Unit 9 (Nâng cao): Starters & IOE - Mixing Colours & Preferences",
    description: "Mở rộng tên màu sắc (purple, pink, grey, silver) và hỏi màu yêu thích.",
    vocab: [
      { word: "purple", pos: "tính từ", ipa: "/ˈpɜːpl/", meaning: "màu tím", example: "Red and blue make purple.", exampleVi: "Đỏ pha với xanh dương thành màu tím." },
      { word: "pink", pos: "tính từ", ipa: "/pɪŋk/", meaning: "màu hồng", example: "Her pencil case is pink.", exampleVi: "Hộp bút của cô ấy màu hồng." },
      { word: "grey", pos: "tính từ", ipa: "/ɡreɪ/", meaning: "màu xám", example: "The elephant is grey.", exampleVi: "Con voi màu xám." },
      { word: "dark", pos: "tính từ", ipa: "/dɑːk/", meaning: "đậm, sẫm (màu)", example: "I like dark blue.", exampleVi: "Tớ thích màu xanh dương đậm." },
      { word: "light", pos: "tính từ", ipa: "/laɪt/", meaning: "nhạt (màu)", example: "She wears a light green skirt.", exampleVi: "Cô ấy mặc chân váy màu xanh lá nhạt." },
      { word: "bright", pos: "tính từ", ipa: "/braɪt/", meaning: "tươi sáng", example: "Yellow is a bright colour.", exampleVi: "Màu vàng là một màu tươi sáng." }
    ],
    grammar: [
      {
        title: "Pha trộn màu sắc: '[Màu 1] and [Màu 2] make [Màu 3]'",
        explanation: "Dạng câu đố IQ tiếng Anh rất hay gặp trong IOE Lớp 3.",
        formula: "Red + Yellow = Orange | Blue + Yellow = Green | Red + Blue = Purple",
        examples: ["Blue and yellow make green."],
        mistakeWarning: "Chú ý động từ 'make' không thêm 's' vì chủ ngữ là 2 màu ghép lại (số nhiều)."
      },
      {
        title: "Màu đậm / nhạt: 'dark + màu' và 'light + màu'",
        explanation: "dark blue (xanh đậm), light blue (xanh nhạt).",
        formula: "dark / light + [màu sắc]",
        examples: ["My bag is dark brown."],
        mistakeWarning: "'dark' và 'light' đứng trước tên màu sắc."
      }
    ],
    practice: [
      { id: "g3_adv_u9_q1", type: "mcq", prompt: "[IOE] Red and yellow make _____.", options: ["green", "purple", "orange", "grey"], answer: "orange", explanation: "Màu đỏ pha màu vàng tạo thành màu cam ('orange')." },
      { id: "g3_adv_u9_q2", type: "mcq", prompt: "[Starters] Blue and yellow make _____.", options: ["purple", "green", "pink", "brown"], answer: "green", explanation: "Xanh dương pha vàng tạo thành xanh lá cây ('green')." },
      { id: "g3_adv_u9_q3", type: "fill", prompt: "Điền từ có nghĩa là 'màu tím': p_rpl_ (gõ cả từ)", answer: "purple", explanation: "'purple' là màu tím." },
      { id: "g3_adv_u9_q4", type: "mcq", prompt: "Cụm từ 'xanh dương nhạt' là:", options: ["dark blue", "light blue", "bright black", "blue light"], answer: "light blue", explanation: "'light' đứng trước màu để chỉ tông nhạt -> 'light blue'." },
      { id: "g3_adv_u9_q5", type: "fill", prompt: "Hoàn thành câu: The elephant is _____. (màu xám)", answer: "grey", acceptableAnswers: ["grey", "gray"], explanation: "'grey' (hoặc 'gray') là màu xám." }
    ]
  },
  {
    id: "unit10",
    title: "Unit 10 (Nâng cao): Starters & IOE - Sports & Break Time Verbs",
    description: "Mở rộng hoạt động giờ ra chơi (skipping, hide-and-seek, blind man's bluff) và câu hỏi Yes/No.",
    vocab: [
      { word: "blind man's bluff", pos: "cụm danh từ", ipa: "/ˌblaɪnd mænz ˈblʌf/", meaning: "trò bịt mắt bắt dê", example: "We play blind man's bluff at break time.", exampleVi: "Chúng tớ chơi bịt mắt bắt dê vào giờ ra chơi." },
      { word: "skipping rope", pos: "cụm danh từ", ipa: "/ˈskɪpɪŋ rəʊp/", meaning: "trò nhảy dây", example: "The girls like skipping rope.", exampleVi: "Các bạn nữ thích nhảy dây." },
      { word: "word puzzle", pos: "cụm danh từ", ipa: "/ˈwɜːd pʌzl/", meaning: "trò chơi ô chữ", example: "I do word puzzles in class.", exampleVi: "Tớ giải ô chữ trong lớp." },
      { word: "fun", pos: "danh từ / tính từ", ipa: "/fʌn/", meaning: "vui vẻ", example: "Playing chess is fun.", exampleVi: "Chơi cờ vua thật vui." },
      { word: "exciting", pos: "tính từ", ipa: "/ɪkˈsaɪtɪŋ/", meaning: "thú vị, hào hứng", example: "Basketball is an exciting sport.", exampleVi: "Bóng rổ là một môn thể thao thú vị." },
      { word: "team", pos: "danh từ", ipa: "/tiːm/", meaning: "đội, nhóm", example: "Our football team is strong.", exampleVi: "Đội bóng của chúng tớ rất mạnh." }
    ],
    grammar: [
      {
        title: "Hỏi bạn có chơi môn gì vào giờ ra chơi không: 'Do you play ... at break time?'",
        explanation: "Dùng trợ động từ 'Do' đầu câu. Trả lời 'Yes, I do.' hoặc 'No, I don't.'.",
        formula: "Do you play [chess/badminton] at break time? --> Yes, I do. / No, I don't.",
        examples: ["Do you play table tennis? - No, I don't."],
        mistakeWarning: "Không dùng 'Are you play...?'! Với động từ thường 'play', câu hỏi phải mượn 'Do' -> 'Do you play...?'."
      },
      {
        title: "Động từ đi với 'word puzzles' là 'do'",
        explanation: "Dùng 'do word puzzles' (giải ô chữ), không dùng 'play word puzzles'.",
        formula: "do word puzzles | play chess / badminton / football",
        examples: ["I do word puzzles at break time."],
        mistakeWarning: "Nhớ phân biệt 'do' (cho puzzles) và 'play' (cho thể thao/trò chơi)."
      }
    ],
    practice: [
      { id: "g3_adv_u10_q1", type: "mcq", prompt: "[IOE] Chọn câu hỏi đúng:", options: ["Are you play chess?", "Do you play chess?", "Does you play chess?", "Is you play chess?"], answer: "Do you play chess?", explanation: "Với chủ ngữ 'you' và động từ thường 'play', câu hỏi phải dùng 'Do'." },
      { id: "g3_adv_u10_q2", type: "mcq", prompt: "[Starters] Chọn động từ đúng: I often _____ word puzzles with Nam.", options: ["play", "do", "chat", "fly"], answer: "do", explanation: "Cụm từ đúng là 'do word puzzles'." },
      { id: "g3_adv_u10_q3", type: "fill", prompt: "Điền từ có nghĩa là 'đội / nhóm': t_am (gõ cả từ)", answer: "team", explanation: "'team' là đội, nhóm." },
      { id: "g3_adv_u10_q4", type: "mcq", prompt: "Trò chơi 'bịt mắt bắt dê' là:", options: ["hide-and-seek", "skipping rope", "blind man's bluff", "word puzzle"], answer: "blind man's bluff", explanation: "'blind man's bluff' là trò bịt mắt bắt dê." },
      { id: "g3_adv_u10_q5", type: "fill", prompt: "Hoàn thành câu: Playing football with friends is very _____. (vui)", answer: "fun", explanation: "'fun' nghĩa là vui vẻ." }
    ]
  }
);

// === ĐỢT 2: LỚP 3 - UNIT 11 ĐẾN UNIT 20 ===
window.ENGLISH_DATA[3].global.units.push(
  {
    id: "unit11",
    title: "Unit 11: My family",
    description: "Từ vựng các thành viên trong gia đình và mẫu câu hỏi 'Who's that?' / 'How old is he/she?'.",
    vocab: [
      { word: "father", pos: "danh từ", ipa: "/ˈfɑːðə(r)/", meaning: "bố / ba", example: "That's my father.", exampleVi: "Kia là bố của tớ." },
      { word: "mother", pos: "danh từ", ipa: "/ˈmʌðə(r)/", meaning: "mẹ / má", example: "My mother is thirty-five years old.", exampleVi: "Mẹ tớ ba mươi lăm tuổi." },
      { word: "brother", pos: "danh từ", ipa: "/ˈbrʌðə(r)/", meaning: "anh trai / em trai", example: "He is my brother.", exampleVi: "Cậu ấy là anh trai của tớ." },
      { word: "sister", pos: "danh từ", ipa: "/ˈsɪstə(r)/", meaning: "chị gái / em gái", example: "How old is your sister?", exampleVi: "Chị gái bạn bao nhiêu tuổi?" },
      { word: "family", pos: "danh từ", ipa: "/ˈfæməli/", meaning: "gia đình", example: "I love my family.", exampleVi: "Tớ yêu gia đình của tớ." },
      { word: "sure", pos: "tính từ / thán từ", ipa: "/ʃʊə(r)/", meaning: "chắc chắn rồi", example: "Sure! Come in.", exampleVi: "Chắc chắn rồi! Mời vào." }
    ],
    grammar: [
      {
        title: "Hỏi ai kia: 'Who's that?'",
        explanation: "'Who's' = 'Who is'. Dùng để hỏi xem người ở đằng kia là ai.",
        formula: "Who's that? --> That's my + [father / mother / brother / sister].",
        examples: ["Who's that? - That's my mother."],
        mistakeWarning: "Không nhầm 'Who's' (Ai là) với 'What's' (Cái gì là)."
      },
      {
        title: "Hỏi tuổi người thân: 'How old is your + [người thân]?'",
        explanation: "Với nam dùng 'He's + [tuổi] + years old.'. Với nữ dùng 'She's + [tuổi] + years old.'.",
        formula: "How old is he/she? --> He's/She's [số] years old.",
        examples: ["How old is your brother? - He's twelve years old."],
        mistakeWarning: "Chú ý dùng 'is' (không dùng 'are') khi hỏi tuổi 1 người."
      }
    ],
    practice: [
      { id: "g3_gs_u11_q1", type: "mcq", prompt: "Who's that? — _____ my father.", options: ["It's", "That's", "They're", "I'm"], answer: "That's", explanation: "Trả lời câu hỏi 'Who's that?' dùng 'That's my...' hoặc 'It's my...' (trong bài SGK chuẩn dùng 'That's')." },
      { id: "g3_gs_u11_q2", type: "mcq", prompt: "How old is your sister? — _____ eleven years old.", options: ["He's", "She's", "I'm", "They're"], answer: "She's", explanation: "'sister' là nữ nên dùng 'She's'." },
      { id: "g3_gs_u11_q3", type: "fill", prompt: "Điền từ để hỏi thích hợp: _____'s that? - That's my brother.", answer: "Who", acceptableAnswers: ["Who", "who"], explanation: "Hỏi về người ('Ai kia?') dùng 'Who'." },
      { id: "g3_gs_u11_q4", type: "mcq", prompt: "Từ 'mother' có nghĩa là gì?", options: ["bố", "mẹ", "chị gái", "bà"], answer: "mẹ", explanation: "'mother' là mẹ." },
      { id: "g3_gs_u11_q5", type: "fill", prompt: "Hoàn thành câu: My father is forty _____ old.", answer: "years", explanation: "Số tuổi > 1 dùng 'years old'." }
    ]
  },
  {
    id: "unit12",
    title: "Unit 12: Jobs",
    description: "Từ vựng nghề nghiệp (doctor, driver, worker, nurse...) và mẫu câu hỏi nghề nghiệp.",
    vocab: [
      { word: "doctor", pos: "danh từ", ipa: "/ˈdɒktə(r)/", meaning: "bác sĩ", example: "My mother is a doctor.", exampleVi: "Mẹ tớ là bác sĩ." },
      { word: "driver", pos: "danh từ", ipa: "/ˈdraɪvə(r)/", meaning: "tài xế / người lái xe", example: "He is a bus driver.", exampleVi: "Chú ấy là tài xế xe buýt." },
      { word: "worker", pos: "danh từ", ipa: "/ˈwɜːkə(r)/", meaning: "công nhân", example: "My father is a worker.", exampleVi: "Bố tớ là công nhân." },
      { word: "farmer", pos: "danh từ", ipa: "/ˈfɑːmə(r)/", meaning: "nông dân", example: "His grandpa is a farmer.", exampleVi: "Ông của cậu ấy là nông dân." },
      { word: "nurse", pos: "danh từ", ipa: "/nɜːs/", meaning: "y tá", example: "Is she a nurse?", exampleVi: "Cô ấy là y tá phải không?" },
      { word: "cook", pos: "danh từ", ipa: "/kʊk/", meaning: "đầu bếp", example: "My uncle is a cook.", exampleVi: "Chú tớ là đầu bếp." }
    ],
    grammar: [
      {
        title: "Hỏi nghề nghiệp: 'What's his/her job?'",
        explanation: "Dùng để hỏi nghề nghiệp của một người. Khi trả lời PHẢI có 'a/an' trước tên nghề nghiệp!",
        formula: "What's his/her job? --> He's/She's a/an + [nghề nghiệp].",
        examples: ["What's his job? - He's a doctor.", "What's her job? - She's a teacher."],
        mistakeWarning: "Lỗi sai phổ biến: Viết 'He's doctor' (thiếu 'a'). Trong tiếng Anh, trước nghề nghiệp số ít BẮT BUỘC có 'a' hoặc 'an'!"
      },
      {
        title: "Hỏi xác nhận nghề nghiệp: 'Is he/she a + [nghề]?'",
        explanation: "Trả lời: 'Yes, he/she is.' hoặc 'No, he/she isn't.'.",
        formula: "Is he/she a [nurse/cook]? --> Yes, he/she is. / No, he/she isn't.",
        examples: ["Is she a nurse? - Yes, she is."],
        mistakeWarning: "Chú ý 'cook' vừa là động từ (nấu ăn) vừa là danh từ (đầu bếp) - KHÔNG gọi đầu bếp là 'cooker' (cooker là nồi cơm điện)!"
      }
    ],
    practice: [
      { id: "g3_gs_u12_q1", type: "mcq", prompt: "What's his job? — _____", options: ["He's doctor.", "He's a doctor.", "He's a work.", "His job a doctor."], answer: "He's a doctor.", explanation: "Trước tên nghề nghiệp số ít phải có mạo từ 'a' -> 'He's a doctor.'." },
      { id: "g3_gs_u12_q2", type: "mcq", prompt: "Người làm nghề nấu ăn gọi là gì?", options: ["cooker", "cook", "worker", "driver"], answer: "cook", explanation: "'cook' là đầu bếp (còn 'cooker' là cái nồi)." },
      { id: "g3_gs_u12_q3", type: "fill", prompt: "Điền từ có nghĩa là 'y tá': n_rse (gõ cả từ)", answer: "nurse", explanation: "'nurse' là y tá." },
      { id: "g3_gs_u12_q4", type: "mcq", prompt: "Is your father a farmer? — _____", options: ["Yes, she is.", "Yes, he is.", "Yes, it is.", "No, he is."], answer: "Yes, he is.", explanation: "'your father' là nam nên trả lời 'Yes, he is.'." },
      { id: "g3_gs_u12_q5", type: "fill", prompt: "Hoàn thành câu: What's her _____? - She's a teacher. (nghề nghiệp)", answer: "job", explanation: "'job' nghĩa là nghề nghiệp/công việc." }
    ]
  },
  {
    id: "unit13",
    title: "Unit 13: My house",
    description: "Từ vựng các phòng trong nhà và câu hỏi vị trí 'Where's...?' / 'Where are...?'.",
    vocab: [
      { word: "living room", pos: "cụm danh từ", ipa: "/ˈlɪvɪŋ ruːm/", meaning: "phòng khách", example: "Where's the table? - It's in the living room.", exampleVi: "Cái bàn ở đâu? - Nó ở trong phòng khách." },
      { word: "bedroom", pos: "danh từ", ipa: "/ˈbedruːm/", meaning: "phòng ngủ", example: "My bed is in the bedroom.", exampleVi: "Giường của tớ ở trong phòng ngủ." },
      { word: "kitchen", pos: "danh từ", ipa: "/ˈkɪtʃɪn/", meaning: "nhà bếp", example: "Mum is in the kitchen.", exampleVi: "Mẹ đang ở trong bếp." },
      { word: "bathroom", pos: "danh từ", ipa: "/ˈbɑːθruːm/", meaning: "phòng tắm", example: "There is a mirror in the bathroom.", exampleVi: "Có một cái gương trong phòng tắm." },
      { word: "here", pos: "trạng từ", ipa: "/hɪə(r)/", meaning: "ở đây", example: "The books are here.", exampleVi: "Những quyển sách ở đây này." },
      { word: "there", pos: "trạng từ", ipa: "/ðeə(r)/", meaning: "ở kia", example: "The lamp is there.", exampleVi: "Cái đèn ở đằng kia." }
    ],
    grammar: [
      {
        title: "Hỏi vị trí: 'Where's the ...?' (1 vật) vs 'Where are the ...?' (nhiều vật)",
        explanation: "1 vật -> 'Where's the [lamp]?' -> 'It's here / in the bedroom.'\nNhiều vật -> 'Where are the [chairs]?' -> 'They're there / in the kitchen.'",
        formula: "Where's... -> It's...  |  Where are... -> They're...",
        examples: ["Where's the living room? - It's here.", "Where are the chairs? - They're in the kitchen."],
        mistakeWarning: "Không trả lời 'It's' cho câu hỏi có 'Where are...?'!"
      },
      {
        title: "Giới từ 'in' trước tên phòng",
        explanation: "Ở trong phòng nào dùng 'in the + tên phòng'.",
        formula: "in the living room / bedroom / kitchen / bathroom",
        examples: ["The table is in the living room."],
        mistakeWarning: "Không quên chữ 'the' trước tên phòng."
      }
    ],
    practice: [
      { id: "g3_gs_u13_q1", type: "mcq", prompt: "Where _____ the chairs? — They're in the kitchen.", options: ["is", "am", "are", "do"], answer: "are", explanation: "'the chairs' là số nhiều nên dùng 'are'." },
      { id: "g3_gs_u13_q2", type: "mcq", prompt: "Where's the bed? — _____ in the bedroom.", options: ["They're", "It's", "He's", "We're"], answer: "It's", explanation: "'the bed' là số ít nên trả lời 'It's'." },
      { id: "g3_gs_u13_q3", type: "fill", prompt: "Điền từ có nghĩa là 'nhà bếp': k_tch_n (gõ cả từ)", answer: "kitchen", explanation: "'kitchen' là nhà bếp." },
      { id: "g3_gs_u13_q4", type: "mcq", prompt: "Phòng nào dùng để tiếp khách và xem TV cùng gia đình?", options: ["bathroom", "kitchen", "living room", "bedroom"], answer: "living room", explanation: "'living room' là phòng khách." },
      { id: "g3_gs_u13_q5", type: "fill", prompt: "Hoàn thành câu: The lamp is _____ the bedroom. (ở trong)", answer: "in", explanation: "Ở trong phòng dùng giới từ 'in'." }
    ]
  },
  {
    id: "unit14",
    title: "Unit 14: My bedroom",
    description: "Đồ đạc trong phòng ngủ (bed, desk, door, window) và cấu trúc 'There's a...' / 'There are...'.",
    vocab: [
      { word: "desk", pos: "danh từ", ipa: "/desk/", meaning: "bàn học", example: "There's a desk in my bedroom.", exampleVi: "Có một cái bàn học trong phòng ngủ của tớ." },
      { word: "bed", pos: "danh từ", ipa: "/bed/", meaning: "cái giường", example: "The bed is big.", exampleVi: "Cái giường rất to." },
      { word: "door", pos: "danh từ", ipa: "/dɔː(r)/", meaning: "cửa ra vào", example: "There's a brown door.", exampleVi: "Có một cánh cửa màu nâu." },
      { word: "window", pos: "danh từ", ipa: "/ˈwɪndəʊ/", meaning: "cửa sổ", example: "There are two windows in the room.", exampleVi: "Có hai cái cửa sổ trong phòng." },
      { word: "big", pos: "tính từ", ipa: "/bɪɡ/", meaning: "to, lớn", example: "My bedroom is big.", exampleVi: "Phòng ngủ của tớ rộng." },
      { word: "small", pos: "tính từ", ipa: "/smɔːl/", meaning: "nhỏ", example: "There is a small chair.", exampleVi: "Có một cái ghế nhỏ." }
    ],
    grammar: [
      {
        title: "Cấu trúc 'There's a...' (Có một) và 'There are...' (Có nhiều)",
        explanation: "Dùng để kể tên những đồ vật có trong phòng.",
        formula: "There's a + [1 vật] + in the room. | There are + [2 vật trở lên] + in the room.",
        examples: ["There's a bed in the bedroom.", "There are two chairs in the bedroom."],
        mistakeWarning: "Nhớ thêm 's' vào danh từ sau 'There are two/three...' (two windows, KHÔNG viết two window)."
      },
      {
        title: "Cặp tính từ trái nghĩa: big <-> small, new <-> old",
        explanation: "big (to) <-> small (nhỏ). new (mới) <-> old (cũ).",
        formula: "The [vật] is big/small/new/old.",
        examples: ["The windows are small."],
        mistakeWarning: "Tính từ đứng trước danh từ ('a big bed') hoặc đứng sau 'is/are' ('The bed is big')."
      }
    ],
    practice: [
      { id: "g3_gs_u14_q1", type: "mcq", prompt: "Chọn câu đúng: _____ two windows in my bedroom.", options: ["There's", "There is", "There are", "It is"], answer: "There are", explanation: "'two windows' là số nhiều nên dùng 'There are'." },
      { id: "g3_gs_u14_q2", type: "mcq", prompt: "Tính từ trái nghĩa với 'big' là:", options: ["old", "new", "small", "nice"], answer: "small", explanation: "'small' (nhỏ) trái nghĩa với 'big' (to)." },
      { id: "g3_gs_u14_q3", type: "fill", prompt: "Điền 'is' hoặc 'are': There _____ a desk in the room.", answer: "is", explanation: "'a desk' là số ít nên dùng 'is'." },
      { id: "g3_gs_u14_q4", type: "mcq", prompt: "Từ 'door' có nghĩa là gì?", options: ["cửa sổ", "cửa ra vào", "cái giường", "bàn học"], answer: "cửa ra vào", explanation: "'door' là cửa ra vào." },
      { id: "g3_gs_u14_q5", type: "fill", prompt: "Hoàn thành câu: There are two _____ in my bedroom. (cái ghế - số nhiều)", answer: "chairs", explanation: "'two chairs' (số nhiều thêm s)." }
    ]
  },
  {
    id: "unit15",
    title: "Unit 15: At the dining table",
    description: "Từ vựng đồ ăn thức uống và mẫu câu mời lịch sự 'Would you like some ...?'.",
    vocab: [
      { word: "beans", pos: "danh từ số nhiều", ipa: "/biːnz/", meaning: "đậu / hạt đậu", example: "Would you like some beans?", exampleVi: "Bạn có muốn ăn một chút đậu không?" },
      { word: "bread", pos: "danh từ", ipa: "/bred/", meaning: "bánh mì", example: "I'd like some bread, please.", exampleVi: "Tớ muốn một chút bánh mì." },
      { word: "meat", pos: "danh từ", ipa: "/miːt/", meaning: "thịt", example: "I like meat and rice.", exampleVi: "Tớ thích thịt và cơm." },
      { word: "fish", pos: "danh từ", ipa: "/fɪʃ/", meaning: "cá", example: "Would you like some fish?", exampleVi: "Bạn có muốn ăn cá không?" },
      { word: "eggs", pos: "danh từ số nhiều", ipa: "/eɡz/", meaning: "những quả trứng", example: "I'd like two eggs.", exampleVi: "Tớ muốn hai quả trứng." },
      { word: "water", pos: "danh từ", ipa: "/ˈwɔːtə(r)/", meaning: "nước", example: "I'd like some water, please.", exampleVi: "Làm ơn cho tớ một chút nước." }
    ],
    grammar: [
      {
        title: "Mời đồ ăn/uống: 'Would you like some ...?'",
        explanation: "Dùng để mời ai đó rất lịch sự. Nếu đồng ý: 'Yes, please.'. Nếu từ chối: 'No, thanks.'.",
        formula: "Would you like some [bread / juice]? --> Yes, please. / No, thanks.",
        examples: ["Would you like some meat? - Yes, please."],
        mistakeWarning: "Không trả lời 'Yes, I like.'! Câu trả lời chuẩn của 'Would you like...?' là 'Yes, please.' hoặc 'No, thanks.'."
      },
      {
        title: "Hỏi bạn muốn ăn/uống gì: 'What would you like to eat/drink?'",
        explanation: "eat (ăn), drink (uống). Trả lời: 'I'd like some..., please.'.",
        formula: "What would you like to eat/drink? --> I'd like some..., please.",
        examples: ["What would you like to drink? - I'd like some milk, please."],
        mistakeWarning: "Phân biệt 'eat' (đồ ăn: bread, meat, fish) và 'drink' (đồ uống: water, milk, juice)."
      }
    ],
    practice: [
      { id: "g3_gs_u15_q1", type: "mcq", prompt: "Would you like some bread? — _____", options: ["Yes, I do.", "Yes, please.", "Yes, I am.", "No, I don't."], answer: "Yes, please.", explanation: "Đáp lại lời mời 'Would you like...?' dùng 'Yes, please.' hoặc 'No, thanks.'." },
      { id: "g3_gs_u15_q2", type: "mcq", prompt: "What would you like to _____? — I'd like some orange juice, please.", options: ["eat", "drink", "play", "open"], answer: "drink", explanation: "'orange juice' là đồ uống nên dùng động từ 'drink'." },
      { id: "g3_gs_u15_q3", type: "fill", prompt: "Điền từ có nghĩa là 'thịt': m_at (gõ cả từ)", answer: "meat", explanation: "'meat' là thịt." },
      { id: "g3_gs_u15_q4", type: "mcq", prompt: "Từ 'beans' có nghĩa là gì?", options: ["bánh mì", "hạt đậu", "cơm", "trứng"], answer: "hạt đậu", explanation: "'beans' là các loại đậu." },
      { id: "g3_gs_u15_q5", type: "fill", prompt: "Hoàn thành câu: I'd like _____ milk, please. (một chút)", answer: "some", explanation: "Dùng 'some' trước danh từ không đếm được 'milk'." }
    ]
  },
  {
    id: "unit16",
    title: "Unit 16: My pets",
    description: "Từ vựng thú cưng (bird, parrot, rabbit, goldfish...) và mẫu câu 'Do you have any ...?'.",
    vocab: [
      { word: "bird", pos: "danh từ", ipa: "/bɜːd/", meaning: "con chim", example: "I have a small bird.", exampleVi: "Tớ có một chú chim nhỏ." },
      { word: "parrot", pos: "danh từ", ipa: "/ˈpærət/", meaning: "con vẹt", example: "Do you have any parrots?", exampleVi: "Bạn có nuôi con vẹt nào không?" },
      { word: "rabbit", pos: "danh từ", ipa: "/ˈræbɪt/", meaning: "con thỏ", example: "She has two white rabbits.", exampleVi: "Cô ấy có hai chú thỏ trắng." },
      { word: "goldfish", pos: "danh từ", ipa: "/ˈɡəʊldfɪʃ/", meaning: "cá vàng", example: "He has three goldfish.", exampleVi: "Cậu ấy có ba con cá vàng." },
      { word: "pet", pos: "danh từ", ipa: "/pet/", meaning: "thú cưng", example: "Do you have any pets?", exampleVi: "Bạn có nuôi thú cưng nào không?" },
      { word: "many", pos: "lượng từ", ipa: "/ˈmeni/", meaning: "nhiều", example: "How many cats do you have?", exampleVi: "Bạn có bao nhiêu con mèo?" }
    ],
    grammar: [
      {
        title: "Hỏi bạn có thú cưng không: 'Do you have any + [thú cưng số nhiều]?'",
        explanation: "Trong câu hỏi với 'any', danh từ đếm được LUÔN ở dạng số nhiều (cats, dogs, parrots, rabbits).",
        formula: "Do you have any [cats / rabbits]? --> Yes, I do. / No, I don't.",
        examples: ["Do you have any parrots? - Yes, I do."],
        mistakeWarning: "Chú ý đặc biệt: 'goldfish' (cá vàng) số nhiều VẪN LÀ 'goldfish' (KHÔNG thêm 'es' thành 'goldfishes')!"
      },
      {
        title: "Hỏi số lượng thú cưng: 'How many ... do you have?'",
        explanation: "Sau 'How many' luôn là danh từ số nhiều.",
        formula: "How many [dogs / rabbits] do you have? --> I have [two].",
        examples: ["How many rabbits do you have? - I have three."],
        mistakeWarning: "Không quên 'do you have' trong câu hỏi!"
      }
    ],
    practice: [
      { id: "g3_gs_u16_q1", type: "mcq", prompt: "Chọn đáp án đúng: Do you have any _____?", options: ["rabbit", "rabbits", "a rabbit", "goldfishes"], answer: "rabbits", explanation: "Sau 'any' trong câu hỏi, danh từ đếm được phải ở dạng số nhiều ('rabbits')." },
      { id: "g3_gs_u16_q2", type: "mcq", prompt: "Số nhiều của 'goldfish' (cá vàng) là gì?", options: ["goldfishs", "goldfishes", "goldfish", "goldfishies"], answer: "goldfish", explanation: "'goldfish' giữ nguyên dạng ở cả số ít và số nhiều ('one goldfish', 'three goldfish')." },
      { id: "g3_gs_u16_q3", type: "fill", prompt: "Điền từ có nghĩa là 'con vẹt': p_rr_t (gõ cả từ)", answer: "parrot", explanation: "'parrot' là con vẹt." },
      { id: "g3_gs_u16_q4", type: "mcq", prompt: "How many cats do you have? — _____", options: ["Yes, I do.", "I have two.", "They're black.", "I like cats."], answer: "I have two.", explanation: "Câu hỏi 'How many...?' hỏi số lượng -> trả lời bằng số lượng ('I have two.')." },
      { id: "g3_gs_u16_q5", type: "fill", prompt: "Hoàn thành câu: Do you have _____ pets? (nào)", answer: "any", explanation: "Trong câu hỏi dùng 'any'." }
    ]
  },
  {
    id: "unit17",
    title: "Unit 17: Our toys",
    description: "Từ vựng đồ chơi (car, kite, plane, train, ship...) và mẫu câu 'He/She has ...' / 'They have ...'.",
    vocab: [
      { word: "plane", pos: "danh từ", ipa: "/pleɪn/", meaning: "máy bay đồ chơi", example: "He has a blue plane.", exampleVi: "Cậu ấy có một chiếc máy bay màu xanh." },
      { word: "train", pos: "danh từ", ipa: "/treɪn/", meaning: "tàu hỏa đồ chơi", example: "She has two trains.", exampleVi: "Cô ấy có hai chiếc tàu hỏa." },
      { word: "ship", pos: "danh từ", ipa: "/ʃɪp/", meaning: "con tàu thủy", example: "They have a big ship.", exampleVi: "Họ có một con tàu thủy lớn." },
      { word: "truck", pos: "danh từ", ipa: "/trʌk/", meaning: "xe tải đồ chơi", example: "He has a red truck.", exampleVi: "Cậu ấy có một chiếc xe tải đỏ." },
      { word: "teddy bear", pos: "cụm danh từ", ipa: "/ˈtedi beə(r)/", meaning: "gấu bông", example: "Lucy has three teddy bears.", exampleVi: "Lucy có ba chú gấu bông." },
      { word: "bus", pos: "danh từ", ipa: "/bʌs/", meaning: "xe buýt đồ chơi (số nhiều: buses)", example: "They have two buses.", exampleVi: "Họ có hai chiếc xe buýt." }
    ],
    grammar: [
      {
        title: "Phân biệt 'have' và 'has'",
        explanation: "- I / You / We / They / 2 người trở lên -> dùng 'have'.\n- He / She / It / 1 người -> dùng 'has'.",
        formula: "He / She + has...  |  They + have...",
        examples: ["He has a plane.", "They have three kites."],
        mistakeWarning: "Lỗi sai phổ biến: 'She have a doll.' -> SAI! Phải là 'She has a doll.'."
      },
      {
        title: "Số nhiều của 'bus' là 'buses'",
        explanation: "Từ kết thúc bằng 's' khi sang số nhiều thêm '-es': 1 bus -> 2 buses.",
        formula: "bus -> buses",
        examples: ["I have two toy buses."],
        mistakeWarning: "Không viết 'buss' hay 'busses' trong chương trình tiểu học (chuẩn là 'buses')."
      }
    ],
    practice: [
      { id: "g3_gs_u17_q1", type: "mcq", prompt: "Chọn đáp án đúng: My brother _____ a new toy train.", options: ["have", "has", "having", "is"], answer: "has", explanation: "'My brother' (1 người) đi với 'has'." },
      { id: "g3_gs_u17_q2", type: "mcq", prompt: "Lucy and Mary _____ four dolls.", options: ["has", "have", "is", "are"], answer: "have", explanation: "'Lucy and Mary' là 2 người (số nhiều) nên dùng 'have'." },
      { id: "g3_gs_u17_q3", type: "fill", prompt: "Điền dạng số nhiều của 'bus': They have three _____.", answer: "buses", explanation: "Số nhiều của 'bus' là 'buses'." },
      { id: "g3_gs_u17_q4", type: "mcq", prompt: "Từ 'ship' có nghĩa là gì?", options: ["tàu hỏa", "máy bay", "tàu thủy", "xe tải"], answer: "tàu thủy", explanation: "'ship' là con tàu thủy." },
      { id: "g3_gs_u17_q5", type: "fill", prompt: "Hoàn thành câu: She _____ a cute teddy bear. (có)", answer: "has", explanation: "'She' đi với 'has'." }
    ]
  },
  {
    id: "unit18",
    title: "Unit 18: Playing and doing",
    description: "Thì Hiện tại tiếp diễn: Hỏi đáp ai đó đang làm gì trong nhà ('What are you doing?').",
    vocab: [
      { word: "writing", pos: "động từ (V-ing)", ipa: "/ˈraɪtɪŋ/", meaning: "đang viết", example: "I'm writing.", exampleVi: "Tớ đang viết bài." },
      { word: "reading", pos: "động từ (V-ing)", ipa: "/ˈriːdɪŋ/", meaning: "đang đọc", example: "She's reading a book.", exampleVi: "Cô ấy đang đọc sách." },
      { word: "dancing", pos: "động từ (V-ing)", ipa: "/ˈdɑːnsɪŋ/", meaning: "đang nhảy múa", example: "They're dancing.", exampleVi: "Họ đang nhảy múa." },
      { word: "singing", pos: "động từ (V-ing)", ipa: "/ˈsɪŋɪŋ/", meaning: "đang hát", example: "He's singing a song.", exampleVi: "Cậu ấy đang hát một bài hát." },
      { word: "watching TV", pos: "cụm V-ing", ipa: "/ˈwɒtʃɪŋ ˌtiː ˈviː/", meaning: "đang xem TV", example: "I'm watching TV.", exampleVi: "Tớ đang xem TV." },
      { word: "listening to music", pos: "cụm V-ing", ipa: "/ˈlɪsnɪŋ tuː ˈmjuːzɪk/", meaning: "đang nghe nhạc", example: "She's listening to music.", exampleVi: "Cô ấy đang nghe nhạc." }
    ],
    grammar: [
      {
        title: "Hỏi bạn đang làm gì: 'What are you doing?'",
        explanation: "Dùng để hỏi hành động đang diễn ra ngay lúc nói. Trả lời: 'I'm + V-ing.'.",
        formula: "What are you doing? --> I'm + V-ing.",
        examples: ["What are you doing? - I'm reading a book."],
        mistakeWarning: "Không trả lời 'I reading.' (thiếu 'am'/'m)! Bắt buộc phải có động từ tobe: 'I'm reading.'."
      },
      {
        title: "Chính tả khi thêm '-ing': write -> writing",
        explanation: "Bỏ 'e' ở cuối 'write' rồi thêm '-ing' -> 'writing' (chỉ có 1 chữ 't', không gấp đôi t!).",
        formula: "write -> writing | dance -> dancing",
        examples: ["I'm writing a letter."],
        mistakeWarning: "Nhiều bạn viết nhầm thành 'writting' (2 chữ t) -> SAI!"
      }
    ],
    practice: [
      { id: "g3_gs_u18_q1", type: "mcq", prompt: "What are you doing? — _____", options: ["I reading a book.", "I'm reading a book.", "I read a book.", "Yes, I am."], answer: "I'm reading a book.", explanation: "Câu trả lời thì Hiện tại tiếp diễn phải có 'am' -> 'I'm reading a book.'." },
      { id: "g3_gs_u18_q2", type: "mcq", prompt: "Dạng thêm -ing đúng của 'write' là:", options: ["writeing", "writting", "writing", "writen"], answer: "writing", explanation: "Bỏ 'e' cuối của 'write' rồi thêm '-ing' -> 'writing' (1 chữ t)." },
      { id: "g3_gs_u18_q3", type: "fill", prompt: "Điền 1 từ còn thiếu: What _____ you doing? - I'm watching TV.", answer: "are", explanation: "'you' đi với 'are'." },
      { id: "g3_gs_u18_q4", type: "mcq", prompt: "She's _____ to music in her room.", options: ["watching", "reading", "listening", "writing"], answer: "listening", explanation: "Cụm từ đúng là 'listening to music'." },
      { id: "g3_gs_u18_q5", type: "fill", prompt: "Hoàn thành câu: They're _____ basketball. (đang chơi)", answer: "playing", explanation: "'playing' là đang chơi." }
    ]
  },
  {
    id: "unit19",
    title: "Unit 19: Outdoor activities",
    description: "Hoạt động ngoài trời (cycling, flying a kite, skating, painting) và câu hỏi 'What's he/she doing?'.",
    vocab: [
      { word: "cycling", pos: "động từ (V-ing)", ipa: "/ˈsaɪklɪŋ/", meaning: "đang đạp xe", example: "He's cycling in the park.", exampleVi: "Cậu ấy đang đạp xe ở công viên." },
      { word: "flying a kite", pos: "cụm V-ing", ipa: "/ˈflaɪɪŋ ə kaɪt/", meaning: "đang thả diều", example: "She's flying a kite.", exampleVi: "Cô ấy đang thả diều." },
      { word: "skating", pos: "động từ (V-ing)", ipa: "/ˈskeɪtɪŋ/", meaning: "đang trượt pa-tanh", example: "They're skating.", exampleVi: "Họ đang trượt pa-tanh." },
      { word: "painting", pos: "động từ (V-ing)", ipa: "/ˈpeɪntɪŋ/", meaning: "đang vẽ/tô màu", example: "Lucy is painting a picture.", exampleVi: "Lucy đang vẽ tranh." },
      { word: "running", pos: "động từ (V-ing)", ipa: "/ˈrʌnɪŋ/", meaning: "đang chạy", example: "Bill is running.", exampleVi: "Bill đang chạy." },
      { word: "park", pos: "danh từ", ipa: "/pɑːk/", meaning: "công viên", example: "We play in the park.", exampleVi: "Chúng tớ chơi ở công viên." }
    ],
    grammar: [
      {
        title: "Hỏi bạn nam/nữ đang làm gì: 'What's he/she doing?'",
        explanation: "Dùng 'He's + V-ing' cho nam và 'She's + V-ing' cho nữ.",
        formula: "What's he/she doing? --> He's/She's + V-ing.",
        examples: ["What's he doing? - He's cycling."],
        mistakeWarning: "Chú ý: 'cycle' (đạp xe) bỏ 'e' thêm '-ing' thành 'cycling'."
      },
      {
        title: "Phân biệt 'cycling' (đạp xe) và 'skating' (trượt pa-tanh)",
        explanation: "cycling = riding a bike. skating = trượt pa-tanh.",
        formula: "cycling | skating | flying a kite",
        examples: ["She's skating in the park."],
        mistakeWarning: "Không quên 'a' trong 'flying a kite'."
      }
    ],
    practice: [
      { id: "g3_gs_u19_q1", type: "mcq", prompt: "Từ nào có nghĩa là 'đang đạp xe'?", options: ["skating", "cycling", "painting", "running"], answer: "cycling", explanation: "'cycling' là đang đạp xe." },
      { id: "g3_gs_u19_q2", type: "mcq", prompt: "What's she doing? — _____", options: ["She's flying a kite.", "He's flying a kite.", "She flying a kite.", "She flies a kite."], answer: "She's flying a kite.", explanation: "Câu trả lời thì Hiện tại tiếp diễn cho nữ là 'She's + V-ing'." },
      { id: "g3_gs_u19_q3", type: "fill", prompt: "Điền dạng -ing đúng của 'skate': They're _____.", answer: "skating", explanation: "Bỏ 'e' rồi thêm '-ing' -> 'skating'." },
      { id: "g3_gs_u19_q4", type: "mcq", prompt: "Bill is _____ in the park. (đang chạy)", options: ["runing", "running", "runs", "to run"], answer: "running", explanation: "'run' gấp đôi chữ 'n' -> 'running'." },
      { id: "g3_gs_u19_q5", type: "fill", prompt: "Hoàn thành câu: He's flying _____ kite.", answer: "a", explanation: "Cụm từ chuẩn là 'flying a kite'." }
    ]
  },
  {
    id: "unit20",
    title: "Unit 20: At the zoo",
    description: "Từ vựng động vật ở sở thú (elephant, monkey, peacock, tiger) và hành động của chúng.",
    vocab: [
      { word: "elephant", pos: "danh từ", ipa: "/ˈelɪfənt/", meaning: "con voi", example: "The elephant is dancing.", exampleVi: "Con voi đang nhảy múa." },
      { word: "monkey", pos: "danh từ", ipa: "/ˈmʌŋki/", meaning: "con khỉ", example: "The monkey is swinging.", exampleVi: "Con khỉ đang đu cây." },
      { word: "peacock", pos: "danh từ", ipa: "/ˈpiːkɒk/", meaning: "con công", example: "Look at the beautiful peacock!", exampleVi: "Nhìn con công xinh đẹp kìa!" },
      { word: "tiger", pos: "danh từ", ipa: "/ˈtaɪɡə(r)/", meaning: "con hổ", example: "The tiger is climbing.", exampleVi: "Con hổ đang trèo." },
      { word: "swinging", pos: "động từ (V-ing)", ipa: "/ˈswɪŋɪŋ/", meaning: "đang đu (cành cây)", example: "The monkeys are swinging.", exampleVi: "Những chú khỉ đang đu cành cây." },
      { word: "counting", pos: "động từ (V-ing)", ipa: "/ˈkaʊntɪŋ/", meaning: "đang đếm", example: "The elephant is counting.", exampleVi: "Chú voi đang đếm." }
    ],
    grammar: [
      {
        title: "Hỏi con vật đang làm gì: 'What is the [con vật] doing?'",
        explanation: "Với 1 con vật: 'What is the tiger doing?' -> 'It's climbing.'.\nVới nhiều con vật: 'What are the monkeys doing?' -> 'They're swinging.'.",
        formula: "1 con: What is the [con vật] doing? -> It's + V-ing.\nNhiều con: What are the [con vật + s] doing? -> They're + V-ing.",
        examples: ["What's the peacock doing? - It's dancing."],
        mistakeWarning: "Nhớ: số nhiều của 'monkey' là 'monkeys' (KHÔNG đổi y thành ies vì trước y là nguyên âm e)!"
      },
      {
        title: "Hỏi bạn thấy con vật gì ở sở thú: 'What can you see?'",
        explanation: "Trả lời: 'I can see + a/an + [con vật]'.",
        formula: "I can see an elephant / a peacock.",
        examples: ["I can see a tiger and a peacock."],
        mistakeWarning: "Dùng 'an' trước 'elephant'."
      }
    ],
    practice: [
      { id: "g3_gs_u20_q1", type: "mcq", prompt: "Con vật nào có bộ lông đuôi xòe ra rất đẹp?", options: ["tiger", "monkey", "peacock", "elephant"], answer: "peacock", explanation: "'peacock' là con công." },
      { id: "g3_gs_u20_q2", type: "mcq", prompt: "What are the monkeys doing? — _____", options: ["It's swinging.", "They're swinging.", "They swinging.", "It swinging."], answer: "They're swinging.", explanation: "'the monkeys' là số nhiều nên trả lời 'They're swinging.'." },
      { id: "g3_gs_u20_q3", type: "fill", prompt: "Điền dạng số nhiều đúng của 'monkey': I can see three _____.", answer: "monkeys", explanation: "Trước 'y' là nguyên âm 'e' nên chỉ thêm 's' -> 'monkeys'." },
      { id: "g3_gs_u20_q4", type: "mcq", prompt: "What's the elephant doing? — _____ counting.", options: ["It's", "They're", "He's", "I'm"], answer: "It's", explanation: "1 con voi ('the elephant') dùng 'It's'." },
      { id: "g3_gs_u20_q5", type: "fill", prompt: "Hoàn thành câu: The monkey is _____ on the tree. (đang đu)", answer: "swinging", explanation: "'swinging' nghĩa là đang đu." }
    ]
  }
);

window.ENGLISH_DATA[3].advanced.units.push(
  {
    id: "unit11",
    title: "Unit 11 (Nâng cao): Starters & IOE - Extended Family & Possessive 's",
    description: "Mở rộng từ vựng gia đình (grandfather, grandmother, parents) và sở hữu cách ('s).",
    vocab: [
      { word: "grandfather", pos: "danh từ", ipa: "/ˈɡrænfɑːðə(r)/", meaning: "ông (nội/ngoại)", example: "My grandfather is seventy.", exampleVi: "Ông của tớ bảy mươi tuổi." },
      { word: "grandmother", pos: "danh từ", ipa: "/ˈɡrænmʌðə(r)/", meaning: "bà (nội/ngoại)", example: "My grandmother is kind.", exampleVi: "Bà của tớ rất tốt bụng." },
      { word: "parents", pos: "danh từ số nhiều", ipa: "/ˈpeərənts/", meaning: "bố mẹ", example: "My parents love me very much.", exampleVi: "Bố mẹ tớ rất yêu thương tớ." },
      { word: "grandparents", pos: "danh từ số nhiều", ipa: "/ˈɡrænpeərənts/", meaning: "ông bà", example: "We visit our grandparents.", exampleVi: "Chúng tớ đi thăm ông bà." },
      { word: "twin", pos: "danh từ", ipa: "/twɪn/", meaning: "anh/chị/em sinh đôi", example: "They are twin sisters.", exampleVi: "Họ là hai chị em sinh đôi." },
      { word: "photo", pos: "danh từ", ipa: "/ˈfəʊtəʊ/", meaning: "bức ảnh", example: "This is a photo of my family.", exampleVi: "Đây là bức ảnh gia đình tớ." }
    ],
    grammar: [
      {
        title: "Sở hữu cách ('s) trong gia đình",
        explanation: "Để nói 'bố của Nam', ta viết 'Nam's father' (thêm 's sau tên người).",
        formula: "[Tên người]'s + [người thân] (Mai's mother, Nam's sister)",
        examples: ["She is Lan's grandmother."],
        mistakeWarning: "Không dịch ngược thành 'father Nam'! Phải đặt tên người có 's lên trước."
      },
      {
        title: "Từ 'parents' (bố mẹ) luôn ở dạng số nhiều",
        explanation: "parent (1 người: bố hoặc mẹ). parents (cả bố và mẹ -> đi với 'are').",
        formula: "My parents are... (KHÔNG dùng 'My parents is')",
        examples: ["My parents are teachers."],
        mistakeWarning: "Đề IOE hay bẫy: 'My parents is...' -> SAI!"
      }
    ],
    practice: [
      { id: "g3_adv_u11_q1", type: "mcq", prompt: "[IOE] Chọn đáp án đúng: My grandparents _____ very kind.", options: ["is", "am", "are", "has"], answer: "are", explanation: "'grandparents' (ông bà) là số nhiều nên dùng 'are'." },
      { id: "g3_adv_u11_q2", type: "mcq", prompt: "[Starters] Cụm từ 'mẹ của Mai' viết đúng là:", options: ["mother Mai", "Mai's mother", "Mais mother", "mother's Mai"], answer: "Mai's mother", explanation: "Sở hữu cách đặt tên người + 's trước danh từ -> 'Mai's mother'." },
      { id: "g3_adv_u11_q3", type: "fill", prompt: "Điền từ có nghĩa là 'bố mẹ' (số nhiều): p_r_nts (gõ cả từ)", answer: "parents", explanation: "'parents' là bố mẹ." },
      { id: "g3_adv_u11_q4", type: "mcq", prompt: "This is a _____ of my family.", options: ["photo", "twin", "age", "name"], answer: "photo", explanation: "'a photo of...' nghĩa là một bức ảnh của..." },
      { id: "g3_adv_u11_q5", type: "fill", prompt: "Hoàn thành câu: My father's father is my _____. (ông)", answer: "grandfather", explanation: "Bố của bố là ông ('grandfather')." }
    ]
  },
  {
    id: "unit12",
    title: "Unit 12 (Nâng cao): Starters & IOE - Jobs & Workplaces",
    description: "Mở rộng nghề nghiệp (engineer, pilot, singer) và nơi làm việc (hospital, school, farm).",
    vocab: [
      { word: "engineer", pos: "danh từ", ipa: "/ˌendʒɪˈnɪə(r)/", meaning: "kỹ sư", example: "My uncle is an engineer.", exampleVi: "Chú tớ là một kỹ sư." },
      { word: "pilot", pos: "danh từ", ipa: "/ˈpaɪlət/", meaning: "phi công", example: "He wants to be a pilot.", exampleVi: "Cậu ấy muốn làm phi công." },
      { word: "hospital", pos: "danh từ", ipa: "/ˈhɒspɪtl/", meaning: "bệnh viện", example: "A doctor works in a hospital.", exampleVi: "Bác sĩ làm việc trong bệnh viện." },
      { word: "factory", pos: "danh từ", ipa: "/ˈfæktri/", meaning: "nhà máy", example: "A worker works in a factory.", exampleVi: "Công nhân làm việc trong nhà máy." },
      { word: "office", pos: "danh từ", ipa: "/ˈɒfɪs/", meaning: "văn phòng", example: "She works in an office.", exampleVi: "Cô ấy làm việc trong văn phòng." },
      { word: "pupil", pos: "danh từ", ipa: "/ˈpjuːpl/", meaning: "học sinh (tiểu học)", example: "I'm a pupil at Nguyen Du Primary School.", exampleVi: "Tớ là học sinh trường Tiểu học Nguyễn Du." }
    ],
    grammar: [
      {
        title: "Dùng 'an' trước nghề nghiệp bắt đầu bằng nguyên âm (an engineer, an artist)",
        explanation: "'engineer' bắt đầu bằng 'e' -> 'an engineer'. 'office' bắt đầu bằng 'o' -> 'an office'.",
        formula: "an engineer | an artist | a pilot | a doctor",
        examples: ["My brother is an engineer."],
        mistakeWarning: "Đề IOE hay bẫy: 'He is a engineer.' -> SAI! Phải dùng 'an engineer'."
      },
      {
        title: "Nơi làm việc của các nghề nghiệp",
        explanation: "doctor/nurse -> in a hospital; teacher -> in a school; worker -> in a factory; farmer -> on a farm.",
        formula: "in a hospital / factory / school  |  on a farm",
        examples: ["A nurse works in a hospital."],
        mistakeWarning: "Chú ý: nông trại dùng 'on a farm', còn bệnh viện/trường học/nhà máy dùng 'in a...'."
      }
    ],
    practice: [
      { id: "g3_adv_u12_q1", type: "mcq", prompt: "[IOE] Chọn đáp án đúng: My father is _____ engineer.", options: ["a", "an", "the", "no word"], answer: "an", explanation: "'engineer' bắt đầu bằng nguyên âm 'e' nên dùng 'an'." },
      { id: "g3_adv_u12_q2", type: "mcq", prompt: "[Starters] A doctor and a nurse work in a _____.", options: ["factory", "farm", "hospital", "school"], answer: "hospital", explanation: "Bác sĩ và y tá làm việc ở bệnh viện ('hospital')." },
      { id: "g3_adv_u12_q3", type: "fill", prompt: "Điền từ có nghĩa là 'nhà máy': f_ct_ry (gõ cả từ)", answer: "factory", explanation: "'factory' là nhà máy." },
      { id: "g3_adv_u12_q4", type: "mcq", prompt: "Ai là người lái máy bay?", options: ["driver", "pilot", "worker", "cook"], answer: "pilot", explanation: "'pilot' là phi công." },
      { id: "g3_adv_u12_q5", type: "fill", prompt: "Hoàn thành câu: A farmer works _____ a farm.", answer: "on", explanation: "Nông trại dùng giới từ 'on a farm'." }
    ]
  },
  {
    id: "unit13",
    title: "Unit 13 (Nâng cao): Starters & IOE - Parts of a House",
    description: "Mở rộng các khu vực trong nhà (dining room, garden, balcony, roof) và giới từ.",
    vocab: [
      { word: "dining room", pos: "cụm danh từ", ipa: "/ˈdaɪnɪŋ ruːm/", meaning: "phòng ăn", example: "We have dinner in the dining room.", exampleVi: "Chúng tớ ăn tối ở phòng ăn." },
      { word: "balcony", pos: "danh từ", ipa: "/ˈbælkəni/", meaning: "ban công", example: "There are flowers on the balcony.", exampleVi: "Có hoa ở trên ban công." },
      { word: "roof", pos: "danh từ", ipa: "/ruːf/", meaning: "mái nhà", example: "The roof is red.", exampleVi: "Mái nhà màu đỏ." },
      { word: "hall", pos: "danh từ", ipa: "/hɔːl/", meaning: "hành lang / sảnh", example: "Put your shoes in the hall.", exampleVi: "Hãy để giày ở hành lang." },
      { word: "upstairs", pos: "trạng từ", ipa: "/ˌʌpˈsteəz/", meaning: "ở tầng trên", example: "My bedroom is upstairs.", exampleVi: "Phòng ngủ của tớ ở tầng trên." },
      { word: "downstairs", pos: "trạng từ", ipa: "/ˌdaʊnˈsteəz/", meaning: "ở tầng dưới", example: "The kitchen is downstairs.", exampleVi: "Nhà bếp ở tầng dưới." }
    ],
    grammar: [
      {
        title: "Không dùng 'in/on' trước 'upstairs' và 'downstairs'",
        explanation: "'upstairs' (ở trên lầu) và 'downstairs' (ở dưới lầu) là trạng từ chỉ nơi chốn, đứng trực tiếp sau 'is/are'.",
        formula: "My room is upstairs. (KHÔNG viết 'in upstairs')",
        examples: ["The living room is downstairs."],
        mistakeWarning: "Đề IOE hay bẫy thêm 'in/on' trước 'upstairs/downstairs' -> SAI!"
      },
      {
        title: "Phân biệt 'dining room' (phòng ăn) và 'kitchen' (nhà bếp)",
        explanation: "kitchen là nơi nấu nướng; dining room là nơi đặt bàn ăn cơm.",
        formula: "cook in the kitchen | eat in the dining room",
        examples: ["There is a big table in the dining room."],
        mistakeWarning: "Chú ý chính tả 'dining' chỉ có 1 chữ 'n' ở giữa (KHÔNG viết 'dinning')."
      }
    ],
    practice: [
      { id: "g3_adv_u13_q1", type: "mcq", prompt: "[IOE] Chọn câu đúng ngữ pháp:", options: ["My bedroom is in upstairs.", "My bedroom is upstairs.", "My bedroom is on upstairs.", "My bedroom upstairs."], answer: "My bedroom is upstairs.", explanation: "'upstairs' là trạng từ nên không dùng giới từ 'in/on' phía trước." },
      { id: "g3_adv_u13_q2", type: "mcq", prompt: "[Starters] Phần trên cùng che nắng mưa cho ngôi nhà gọi là:", options: ["hall", "roof", "balcony", "floor"], answer: "roof", explanation: "'roof' là mái nhà." },
      { id: "g3_adv_u13_q3", type: "fill", prompt: "Điền từ có nghĩa là 'tầng dưới': d_wnst_irs (gõ cả từ)", answer: "downstairs", explanation: "'downstairs' là tầng dưới." },
      { id: "g3_adv_u13_q4", type: "mcq", prompt: "Phòng ăn viết đúng chính tả là:", options: ["dinning room", "dining room", "diner room", "dine room"], answer: "dining room", explanation: "'dining room' chỉ có 1 chữ 'n' trước 'i'." },
      { id: "g3_adv_u13_q5", type: "fill", prompt: "Hoàn thành câu: There are pretty flowers on the _____. (ban công)", answer: "balcony", explanation: "'balcony' là ban công." }
    ]
  },
  {
    id: "unit14",
    title: "Unit 14 (Nâng cao): Starters & IOE - Bedroom Furniture & 'How many... are there?'",
    description: "Mở rộng đồ nội thất (wardrobe, mirror, bookshelf, rug) và câu hỏi 'How many ... are there?'.",
    vocab: [
      { word: "wardrobe", pos: "danh từ", ipa: "/ˈwɔːdrəʊb/", meaning: "tủ quần áo", example: "My clothes are in the wardrobe.", exampleVi: "Quần áo của tớ ở trong tủ." },
      { word: "mirror", pos: "danh từ", ipa: "/ˈmɪrə(r)/", meaning: "cái gương", example: "There is a mirror on the wall.", exampleVi: "Có một cái gương trên tường." },
      { word: "bookshelf", pos: "danh từ", ipa: "/ˈbʊkʃelf/", meaning: "giá sách / kệ sách", example: "The books are on the bookshelf.", exampleVi: "Sách ở trên giá sách." },
      { word: "rug", pos: "danh từ", ipa: "/rʌɡ/", meaning: "tấm thảm nhỏ", example: "There is a soft rug on the floor.", exampleVi: "Có một tấm thảm mềm trên sàn." },
      { word: "curtain", pos: "danh từ", ipa: "/ˈkɜːtn/", meaning: "rèm cửa", example: "The curtains are blue.", exampleVi: "Rèm cửa màu xanh dương." },
      { word: "tidy", pos: "tính từ", ipa: "/ˈtaɪdi/", meaning: "gọn gàng, ngăn nắp", example: "My bedroom is very tidy.", exampleVi: "Phòng ngủ của tớ rất gọn gàng." }
    ],
    grammar: [
      {
        title: "Hỏi số lượng đồ vật trong phòng: 'How many [vật+s] are there?'",
        explanation: "Trả lời: 'There is one.' (nếu có 1) hoặc 'There are + [số lượng].' (nếu có từ 2 trở lên).",
        formula: "How many [windows] are there? --> There is one. / There are two.",
        examples: ["How many mirrors are there? - There is one."],
        mistakeWarning: "Dù đáp án là 1, trong câu hỏi 'How many ... are there?' vẫn BẮT BUỘC dùng danh từ số nhiều và 'are there'!"
      },
      {
        title: "Từ trái nghĩa: tidy (gọn gàng) <-> messy (bừa bộn)",
        explanation: "Keep your room tidy!",
        formula: "tidy <-> messy",
        examples: ["Her desk is always tidy."],
        mistakeWarning: "Không nhầm 'tidy' với 'tiny' (bé xíu)."
      }
    ],
    practice: [
      { id: "g3_adv_u14_q1", type: "mcq", prompt: "[IOE] Chọn câu hỏi đúng:", options: ["How many chair are there?", "How many chairs is there?", "How many chairs are there?", "How much chairs are there?"], answer: "How many chairs are there?", explanation: "Sau 'How many' luôn là danh từ số nhiều ('chairs') + 'are there'." },
      { id: "g3_adv_u14_q2", type: "mcq", prompt: "[Starters] Đồ vật nào dùng để cất quần áo?", options: ["bookshelf", "wardrobe", "mirror", "rug"], answer: "wardrobe", explanation: "'wardrobe' là tủ quần áo." },
      { id: "g3_adv_u14_q3", type: "fill", prompt: "Điền từ có nghĩa là 'cái gương': m_rr_r (gõ cả từ)", answer: "mirror", explanation: "'mirror' là cái gương." },
      { id: "g3_adv_u14_q4", type: "mcq", prompt: "Tính từ 'tidy' có nghĩa là gì?", options: ["bừa bộn", "gọn gàng", "chật chội", "tối tăm"], answer: "gọn gàng", explanation: "'tidy' nghĩa là gọn gàng, ngăn nắp." },
      { id: "g3_adv_u14_q5", type: "fill", prompt: "Hoàn thành câu: There is a soft _____ on the floor. (tấm thảm nhỏ)", answer: "rug", explanation: "'rug' là tấm thảm nhỏ." }
    ]
  },
  {
    id: "unit15",
    title: "Unit 15 (Nâng cao): Starters & IOE - Meals & Healthy Food",
    description: "Mở rộng từ vựng đồ ăn bổ dưỡng (vegetables, salad, yoghurt, smoothie) và phân biệt 'some' vs 'a/an'.",
    vocab: [
      { word: "salad", pos: "danh từ", ipa: "/ˈsæləd/", meaning: "món rau trộn / sa-lát", example: "Would you like some salad?", exampleVi: "Bạn có muốn ăn một chút sa-lát không?" },
      { word: "sausage", pos: "danh từ", ipa: "/ˈsɒsɪdʒ/", meaning: "xúc xích", example: "I'd like two sausages, please.", exampleVi: "Cho tớ hai cái xúc xích nhé." },
      { word: "sandwich", pos: "danh từ", ipa: "/ˈsænwɪtʃ/", meaning: "bánh mì kẹp", example: "She has a cheese sandwich.", exampleVi: "Cô ấy có một chiếc bánh mì kẹp phô mai." },
      { word: "cheese", pos: "danh từ", ipa: "/tʃiːz/", meaning: "phô mai", example: "Mice love cheese.", exampleVi: "Chuột rất thích phô mai." },
      { word: "healthy", pos: "tính từ", ipa: "/ˈhelθi/", meaning: "tốt cho sức khỏe", example: "Vegetables are healthy.", exampleVi: "Rau củ rất tốt cho sức khỏe." },
      { word: "delicious", pos: "tính từ", ipa: "/dɪˈlɪʃəs/", meaning: "ngon miệng", example: "This fish is delicious!", exampleVi: "Món cá này ngon tuyệt!" }
    ],
    grammar: [
      {
        title: "Số nhiều của 'sandwich' là 'sandwiches'",
        explanation: "Từ kết thúc bằng 'ch' khi sang số nhiều thêm '-es': sandwich -> sandwiches.",
        formula: "1 sandwich -> 2 sandwiches",
        examples: ["I'd like two sandwiches, please."],
        mistakeWarning: "Không viết 'sandwichs' -> SAI!"
      },
      {
        title: "Dùng 'some' trong câu mời 'Would you like some...?'",
        explanation: "Thông thường câu hỏi dùng 'any', NHƯNG riêng câu mời 'Would you like...?' luôn dùng 'some'!",
        formula: "Would you like some + [bread / beans / water]?",
        examples: ["Would you like some salad?"],
        mistakeWarning: "Đề IOE hay bẫy bắt chọn giữa 'some' và 'any' trong câu 'Would you like ___ milk?'. Nhớ: Lời mời lịch sự luôn chọn 'some'!"
      }
    ],
    practice: [
      { id: "g3_adv_u15_q1", type: "mcq", prompt: "[IOE] Would you like _____ cheese?", options: ["a", "an", "some", "any"], answer: "some", explanation: "Trong câu mời lịch sự 'Would you like...?' ta dùng 'some' (không dùng 'any')." },
      { id: "g3_adv_u15_q2", type: "mcq", prompt: "[Starters] Dạng số nhiều đúng của 'sandwich' là:", options: ["sandwichs", "sandwiches", "sandwichies", "sandwich"], answer: "sandwiches", explanation: "Tận cùng là 'ch' thêm '-es' -> 'sandwiches'." },
      { id: "g3_adv_u15_q3", type: "fill", prompt: "Điền từ có nghĩa là 'xúc xích': s_us_ge (gõ cả từ)", answer: "sausage", explanation: "'sausage' là xúc xích." },
      { id: "g3_adv_u15_q4", type: "mcq", prompt: "Từ 'delicious' đồng nghĩa với từ nào?", options: ["yummy", "hungry", "thirsty", "healthy"], answer: "yummy", explanation: "'delicious' và 'yummy' đều có nghĩa là ngon." },
      { id: "g3_adv_u15_q5", type: "fill", prompt: "Hoàn thành câu: Fruit and vegetables are very _____ for you. (tốt cho sức khỏe)", answer: "healthy", explanation: "'healthy' nghĩa là lành mạnh, tốt cho sức khỏe." }
    ]
  },
  {
    id: "unit16",
    title: "Unit 16 (Nâng cao): Starters & IOE - Pets & 'Where are they?'",
    description: "Mở rộng từ vựng thú cưng (turtle, hamster, cage, fish tank) và miêu tả nơi ở của thú cưng.",
    vocab: [
      { word: "hamster", pos: "danh từ", ipa: "/ˈhæmstə(r)/", meaning: "chuột hamster", example: "My hamster is very cute.", exampleVi: "Chuột hamster của tớ rất dễ thương." },
      { word: "turtle", pos: "danh từ", ipa: "/ˈtɜːtl/", meaning: "con rùa", example: "The turtle walks slowly.", exampleVi: "Con rùa đi chậm rãi." },
      { word: "cage", pos: "danh từ", ipa: "/keɪdʒ/", meaning: "cái lồng (chim/thỏ)", example: "The parrot is in the cage.", exampleVi: "Con vẹt ở trong lồng." },
      { word: "fish tank", pos: "cụm danh từ", ipa: "/ˈfɪʃ tæŋk/", meaning: "bể cá", example: "The goldfish are in the fish tank.", exampleVi: "Những con cá vàng ở trong bể cá." },
      { word: "feed", pos: "động từ", ipa: "/fiːd/", meaning: "cho ăn", example: "I feed my cat every morning.", exampleVi: "Tớ cho mèo ăn mỗi sáng." },
      { word: "clever", pos: "tính từ", ipa: "/ˈklevə(r)/", meaning: "thông minh, lanh lợi", example: "Parrots are clever birds.", exampleVi: "Vẹt là loài chim thông minh." }
    ],
    grammar: [
      {
        title: "Phân biệt 'some' (câu khẳng định) và 'any' (câu phủ định/câu hỏi)",
        explanation: "Câu khẳng định: 'I have some rabbits.'\nCâu hỏi / phủ định: 'Do you have any rabbits?' / 'I don't have any rabbits.'",
        formula: "(+) some | (-) (?) any",
        examples: ["I have some goldfish, but I don't have any cats."],
        mistakeWarning: "Không dùng 'any' trong câu khẳng định ('I have any dogs' -> SAI!)."
      },
      {
        title: "Động từ 'feed' (cho ăn)",
        explanation: "feed + [tên con vật] = cho con vật ăn.",
        formula: "feed the dog / feed the birds",
        examples: ["Remember to feed the goldfish."],
        mistakeWarning: "Không dùng 'eat' khi nói mình cho thú cưng ăn!"
      }
    ],
    practice: [
      { id: "g3_adv_u16_q1", type: "mcq", prompt: "[IOE] I don't have _____ parrots at home.", options: ["some", "any", "a", "one"], answer: "any", explanation: "Trong câu phủ định ('don't have') với danh từ số nhiều, ta dùng 'any'." },
      { id: "g3_adv_u16_q2", type: "mcq", prompt: "[Starters] Cá vàng sống ở đâu trong nhà?", options: ["cage", "fish tank", "wardrobe", "sofa"], answer: "fish tank", explanation: "'fish tank' là bể cá." },
      { id: "g3_adv_u16_q3", type: "fill", prompt: "Điền từ có nghĩa là 'cho ăn': I _____ my dog twice a day.", answer: "feed", explanation: "'feed' nghĩa là cho ăn." },
      { id: "g3_adv_u16_q4", type: "mcq", prompt: "Tính từ 'clever' có nghĩa là gì?", options: ["chậm chạp", "thông minh", "lười biếng", "hung dữ"], answer: "thông minh", explanation: "'clever' nghĩa là thông minh, khôn ngoan." },
      { id: "g3_adv_u16_q5", type: "fill", prompt: "Hoàn thành câu: The bird is in the _____. (cái lồng)", answer: "cage", explanation: "'cage' là cái lồng." }
    ]
  },
  {
    id: "unit17",
    title: "Unit 17 (Nâng cao): Starters & IOE - Toys & 'Does he/she have...?'",
    description: "Luyện câu hỏi 'Does he/she have...?' và mở rộng từ vựng đồ chơi (helicopter, lorry, board game).",
    vocab: [
      { word: "helicopter", pos: "danh từ", ipa: "/ˈhelɪkɒptə(r)/", meaning: "máy bay trực thăng", example: "He has a toy helicopter.", exampleVi: "Cậu ấy có một chiếc trực thăng đồ chơi." },
      { word: "lorry", pos: "danh từ", ipa: "/ˈlɒri/", meaning: "xe tải (= truck)", example: "The yellow lorry is big.", exampleVi: "Chiếc xe tải màu vàng rất to." },
      { word: "board game", pos: "cụm danh từ", ipa: "/ˈbɔːd ɡeɪm/", meaning: "trò chơi bàn cờ (cờ tỷ phú, cá ngựa...)", example: "We play board games together.", exampleVi: "Chúng tớ chơi trò chơi bàn cờ cùng nhau." },
      { word: "skateboard", pos: "danh từ", ipa: "/ˈskeɪtbɔːd/", meaning: "ván trượt", example: "My brother has a skateboard.", exampleVi: "Anh trai tớ có một chiếc ván trượt." },
      { word: "toy box", pos: "cụm danh từ", ipa: "/ˈtɔɪ bɒks/", meaning: "hộp đựng đồ chơi", example: "Put your toys in the toy box.", exampleVi: "Hãy cất đồ chơi vào hộp." },
      { word: "share", pos: "động từ", ipa: "/ʃeə(r)/", meaning: "chia sẻ", example: "I share my toys with my sister.", exampleVi: "Tớ chia sẻ đồ chơi với em gái." }
    ],
    grammar: [
      {
        title: "Câu hỏi có/không với ngôi thứ 3: 'Does he/she have ...?'",
        explanation: "Hỏi: 'Does he/she have a + đồ chơi?' -> Trả lời: 'Yes, he/she does.' hoặc 'No, he/she doesn't.'.",
        formula: "Does he/she have a [plane]? --> Yes, he/she does. / No, he/she doesn't.",
        examples: ["Does Nam have a skateboard? - Yes, he does."],
        mistakeWarning: "Không viết 'Does he has...?'! Sau 'Does' động từ luôn là 'have'."
      },
      {
        title: "Số nhiều của 'lorry' là 'lorries'",
        explanation: "Danh từ kết thúc bằng phụ âm + 'y' (lorry) đổi 'y' thành 'ies' -> 'lorries'.",
        formula: "1 lorry -> 2 lorries (khác với toy -> toys vì trước y là nguyên âm o)",
        examples: ["There are two lorries."],
        mistakeWarning: "Nhớ phân biệt 'toy -> toys' và 'lorry -> lorries'!"
      }
    ],
    practice: [
      { id: "g3_adv_u17_q1", type: "mcq", prompt: "[IOE] Dạng số nhiều đúng của 'lorry' là:", options: ["lorrys", "lorries", "lorryes", "lorres"], answer: "lorries", explanation: "Trước 'y' là phụ âm 'r' nên đổi 'y' thành 'ies' -> 'lorries'." },
      { id: "g3_adv_u17_q2", type: "mcq", prompt: "[Starters] Does Lucy have a teddy bear? — _____", options: ["Yes, she has.", "Yes, she does.", "Yes, she is.", "No, she don't."], answer: "Yes, she does.", explanation: "Câu hỏi 'Does Lucy...?' trả lời chuẩn là 'Yes, she does.'." },
      { id: "g3_adv_u17_q3", type: "fill", prompt: "Điền từ có nghĩa là 'ván trượt': sk_teb_ard (gõ cả từ)", answer: "skateboard", explanation: "'skateboard' là ván trượt." },
      { id: "g3_adv_u17_q4", type: "mcq", prompt: "Từ nào đồng nghĩa với 'truck'?", options: ["train", "lorry", "ship", "plane"], answer: "lorry", explanation: "'lorry' (Anh-Anh) đồng nghĩa với 'truck' (Anh-Mỹ)." },
      { id: "g3_adv_u17_q5", type: "fill", prompt: "Hoàn thành câu: We should _____ our toys with friends. (chia sẻ)", answer: "share", explanation: "'share' là chia sẻ." }
    ]
  },
  {
    id: "unit18",
    title: "Unit 18 (Nâng cao): Starters & IOE - Indoor Activities & Present Continuous",
    description: "Luyện thì Hiện tại tiếp diễn (câu hỏi Yes/No 'Are you...?' / 'Is he...?') và quy tắc thêm -ing.",
    vocab: [
      { word: "homework", pos: "danh từ", ipa: "/ˈhəʊmwɜːk/", meaning: "bài tập về nhà", example: "I'm doing my homework.", exampleVi: "Tớ đang làm bài tập về nhà." },
      { word: "story", pos: "danh từ", ipa: "/ˈstɔːri/", meaning: "câu chuyện", example: "She's reading a funny story.", exampleVi: "Cô ấy đang đọc một câu chuyện vui." },
      { word: "letter", pos: "danh từ", ipa: "/ˈletə(r)/", meaning: "lá thư / chữ cái", example: "He's writing a letter.", exampleVi: "Cậu ấy đang viết thư." },
      { word: "cartoon", pos: "danh từ", ipa: "/kɑːˈtuːn/", meaning: "phim hoạt hình", example: "They're watching a cartoon.", exampleVi: "Họ đang xem phim hoạt hình." },
      { word: "clean", pos: "động từ", ipa: "/kliːn/", meaning: "lau dọn", example: "I'm cleaning my desk.", exampleVi: "Tớ đang lau bàn học." },
      { word: "now", pos: "trạng từ", ipa: "/naʊ/", meaning: "bây giờ", example: "What are you doing now?", exampleVi: "Bây giờ bạn đang làm gì thế?" }
    ],
    grammar: [
      {
        title: "Dấu hiệu nhận biết thì Hiện tại tiếp diễn: 'now', 'at the moment'",
        explanation: "Khi trong câu có 'now' (bây giờ) hoặc 'Look!' (Nhìn kìa!), ta chia động từ ở dạng 'am/is/are + V-ing'.",
        formula: "S + am/is/are + V-ing + ... + now.",
        examples: ["She is doing her homework now."],
        mistakeWarning: "Danh từ 'homework' KHÔNG BAO GIỜ có 's' (không viết 'homeworks')!"
      },
      {
        title: "Câu hỏi 'Are you + V-ing?'",
        explanation: "Hỏi 'Bạn đang ... phải không?'. Trả lời: 'Yes, I am.' / 'No, I'm not.'.",
        formula: "Are you [watching TV]? --> Yes, I am. / No, I'm not.",
        examples: ["Are you reading? - Yes, I am."],
        mistakeWarning: "Không trả lời 'Yes, I'm.' (không viết tắt ở cuối câu khẳng định ngắn)."
      }
    ],
    practice: [
      { id: "g3_adv_u18_q1", type: "mcq", prompt: "[IOE] Chọn đáp án đúng: Look! Nam _____ his homework now.", options: ["do", "does", "is doing", "are doing"], answer: "is doing", explanation: "Có 'Look!' và 'now' -> dùng thì Hiện tại tiếp diễn 'is doing'." },
      { id: "g3_adv_u18_q2", type: "mcq", prompt: "[Starters] Are you watching a cartoon? — _____", options: ["Yes, I'm.", "Yes, I am.", "Yes, I do.", "No, I don't."], answer: "Yes, I am.", explanation: "Câu trả lời khẳng định ngắn của 'Are you...?' viết đầy đủ 'Yes, I am.'." },
      { id: "g3_adv_u18_q3", type: "fill", prompt: "Điền từ có nghĩa là 'phim hoạt hình': c_rt_on (gõ cả từ)", answer: "cartoon", explanation: "'cartoon' là phim hoạt hình." },
      { id: "g3_adv_u18_q4", type: "mcq", prompt: "Tìm lỗi sai: 'They are doing their homeworks now.'", options: ["They", "are doing", "homeworks", "now"], answer: "homeworks", explanation: "'homework' là danh từ không đếm được nên không thêm 's'." },
      { id: "g3_adv_u18_q5", type: "fill", prompt: "Hoàn thành câu: He is _____ a letter to his pen friend. (đang viết)", answer: "writing", explanation: "'writing' là đang viết." }
    ]
  },
  {
    id: "unit19",
    title: "Unit 19 (Nâng cao): Starters & IOE - Outdoor Fun & Weather",
    description: "Mở rộng hoạt động ngoài trời (picnic, camping, roller skating) và nối câu với 'and / but'.",
    vocab: [
      { word: "picnic", pos: "danh từ", ipa: "/ˈpɪknɪk/", meaning: "chuyến dã ngoại", example: "We are having a picnic.", exampleVi: "Chúng tớ đang đi dã ngoại." },
      { word: "roller skating", pos: "cụm danh từ", ipa: "/ˈrəʊlə skeɪtɪŋ/", meaning: "trượt pa-tanh bánh xe", example: "She likes roller skating.", exampleVi: "Cô ấy thích trượt pa-tanh." },
      { word: "skipping", pos: "động từ (V-ing)", ipa: "/ˈskɪpɪŋ/", meaning: "đang nhảy dây", example: "The girls are skipping in the yard.", exampleVi: "Các bạn nữ đang nhảy dây ở sân." },
      { word: "walking", pos: "động từ (V-ing)", ipa: "/ˈwɔːkɪŋ/", meaning: "đang đi bộ", example: "My grandpa is walking in the park.", exampleVi: "Ông tớ đang đi dạo trong công viên." },
      { word: "together", pos: "trạng từ", ipa: "/təˈɡeðə(r)/", meaning: "cùng nhau", example: "We play together.", exampleVi: "Chúng tớ chơi cùng nhau." },
      { word: "outside", pos: "trạng từ", ipa: "/ˌaʊtˈsaɪd/", meaning: "ở bên ngoài", example: "Let's play outside!", exampleVi: "Chúng ta ra ngoài chơi đi!" }
    ],
    grammar: [
      {
        title: "Liên từ 'and' (và) và 'but' (nhưng)",
        explanation: "'and' nối 2 ý giống nhau/bổ sung. 'but' nối 2 ý trái ngược nhau.",
        formula: "He is running, and she is cycling. | I like skating, but I can't swim.",
        examples: ["Minh is flying a kite, and Nam is playing football."],
        mistakeWarning: "Đọc kỹ 2 vế câu xem chúng bổ sung hay đối lập nhau để chọn 'and' hoặc 'but'."
      },
      {
        title: "Cụm từ 'have a picnic' (đi dã ngoại)",
        explanation: "Dùng động từ 'have' (không dùng 'go') với 'a picnic': 'having a picnic'.",
        formula: "have a picnic -> having a picnic",
        examples: ["They are having a picnic in the park."],
        mistakeWarning: "Không viết 'going a picnic'."
      }
    ],
    practice: [
      { id: "g3_adv_u19_q1", type: "mcq", prompt: "[IOE] Chọn đáp án đúng: My family is _____ a picnic in the park.", options: ["doing", "having", "playing", "making"], answer: "having", explanation: "Cụm từ đúng là 'have a picnic' -> 'having a picnic'." },
      { id: "g3_adv_u19_q2", type: "mcq", prompt: "[Starters] I like cycling, _____ my sister likes skating.", options: ["and", "but", "or", "so"], answer: "and", explanation: "Hai vế nêu sở thích song song nhau -> dùng 'and'." },
      { id: "g3_adv_u19_q3", type: "fill", prompt: "Điền từ có nghĩa là 'cùng nhau': t_geth_r (gõ cả từ)", answer: "together", explanation: "'together' nghĩa là cùng nhau." },
      { id: "g3_adv_u19_q4", type: "mcq", prompt: "Từ trái nghĩa với 'inside' (bên trong) là:", options: ["together", "outside", "upstairs", "behind"], answer: "outside", explanation: "'outside' là bên ngoài." },
      { id: "g3_adv_u19_q5", type: "fill", prompt: "Hoàn thành câu: The girls are _____ rope in the yard. (nhảy dây)", answer: "skipping", explanation: "'skipping' (gấp đôi p) là đang nhảy dây." }
    ]
  },
  {
    id: "unit20",
    title: "Unit 20 (Nâng cao): Starters & IOE - Zoo Animals & Can/Can't Review",
    description: "Mở rộng từ vựng động vật (kangaroo, bear, penguin) và tổng ôn kiến thức Lớp 3.",
    vocab: [
      { word: "kangaroo", pos: "danh từ", ipa: "/ˌkæŋɡəˈruː/", meaning: "chuột túi", example: "A kangaroo can jump very high.", exampleVi: "Chuột túi có thể nhảy rất cao." },
      { word: "penguin", pos: "danh từ", ipa: "/ˈpeŋɡwɪn/", meaning: "chim cánh cụt", example: "A penguin can swim, but it can't fly.", exampleVi: "Chim cánh cụt biết bơi nhưng không biết bay." },
      { word: "bear", pos: "danh từ", ipa: "/beə(r)/", meaning: "con gấu", example: "The brown bear is climbing.", exampleVi: "Con gấu nâu đang trèo." },
      { word: "trunk", pos: "danh từ", ipa: "/trʌŋk/", meaning: "vòi voi", example: "An elephant has a long trunk.", exampleVi: "Con voi có cái vòi dài." },
      { word: "feather", pos: "danh từ", ipa: "/ˈfeðə(r)/", meaning: "lông vũ", example: "A peacock has colourful feathers.", exampleVi: "Con công có bộ lông vũ sặc sỡ." },
      { word: "roar", pos: "động từ", ipa: "/rɔː(r)/", meaning: "gầm (hổ, sư tử)", example: "Tigers can roar loudly.", exampleVi: "Hổ có thể gầm rất to." }
    ],
    grammar: [
      {
        title: "Nói khả năng của con vật với 'can' và 'can't'",
        explanation: "Sau 'can' và 'can't' luôn là động từ nguyên mẫu không 'to'.",
        formula: "A [con vật] can + V, but it can't + V.",
        examples: ["A penguin can swim, but it can't fly."],
        mistakeWarning: "Không thêm 's' vào động từ sau 'can' dù chủ ngữ là 1 con vật ('A tiger can runs' -> SAI!)."
      },
      {
        title: "Tổng ôn số nhiều bất quy tắc đã học ở Lớp 3",
        explanation: "mouse -> mice | foot -> feet | tooth -> teeth | child -> children | sheep -> sheep | goldfish -> goldfish.",
        formula: "Ghi nhớ 6 từ số nhiều đặc biệt!",
        examples: ["There are five goldfish in the tank."],
        mistakeWarning: "Không thêm 's/es' vào 6 từ đặc biệt này!"
      }
    ],
    practice: [
      { id: "g3_adv_u20_q1", type: "mcq", prompt: "[Starters] A penguin can swim, _____ it can't fly.", options: ["and", "but", "because", "so"], answer: "but", explanation: "Hai vế đối lập (biết bơi >< không biết bay) -> dùng 'but' (nhưng)." },
      { id: "g3_adv_u20_q2", type: "mcq", prompt: "[IOE] Chọn câu đúng ngữ pháp:", options: ["A kangaroo can jumps high.", "A kangaroo can jumping high.", "A kangaroo can jump high.", "A kangaroo can to jump high."], answer: "A kangaroo can jump high.", explanation: "Sau 'can' luôn là động từ nguyên mẫu 'jump'." },
      { id: "g3_adv_u20_q3", type: "fill", prompt: "Điền từ có nghĩa là 'vòi voi': tr_nk (gõ cả từ)", answer: "trunk", explanation: "'trunk' là cái vòi của con voi." },
      { id: "g3_adv_u20_q4", type: "mcq", prompt: "Loài chim nào KHÔNG biết bay nhưng bơi rất giỏi?", options: ["parrot", "peacock", "penguin", "bird"], answer: "penguin", explanation: "'penguin' là chim cánh cụt." },
      { id: "g3_adv_u20_q5", type: "fill", prompt: "Hoàn thành câu: A peacock has colourful _____. (lông vũ - số nhiều)", answer: "feathers", explanation: "'feathers' là những chiếc lông vũ." }
    ]
  }
);

// Role-play Dialogues for Units 1-3 (Global Success Grade 3)
(function () {
  const dlgMap = {
    unit1: [
      {
        title: "Hội thoại 1: Chào hỏi buổi sáng",
        turns: [
          { speaker: "Mai", role: "A", en: "Hello, Ben. How are you?", vi: "Chào Ben. Bạn có khỏe không?", ipa: "/həˈləʊ ben haʊ ɑːr juː/" },
          { speaker: "Ben", role: "B", en: "Hi, Mai. I am fine, thank you. And you?", vi: "Chào Mai. Mình khỏe, cảm ơn bạn. Còn bạn?", ipa: "/haɪ maɪ aɪ æm faɪn θæŋk juː ænd juː/" },
          { speaker: "Mai", role: "A", en: "I am great! Nice to meet you.", vi: "Mình rất khỏe! Rất vui được gặp bạn.", ipa: "/aɪ æm ɡreɪt naɪs tuː miːt juː/" },
          { speaker: "Ben", role: "B", en: "Nice to meet you too!", vi: "Mình cũng rất vui được gặp bạn!", ipa: "/naɪs tuː miːt juː tuː/" }
        ]
      }
    ],
    unit2: [
      {
        title: "Hội thoại 1: Hỏi tên và tuổi",
        turns: [
          { speaker: "Nam", role: "A", en: "What is your name?", vi: "Tên của bạn là gì?", ipa: "/wɒt ɪz jɔːr neɪm/" },
          { speaker: "Lucy", role: "B", en: "My name is Lucy. How old are you?", vi: "Tên mình là Lucy. Bạn bao nhiêu tuổi?", ipa: "/maɪ neɪm ɪz ˈluːsi haʊ əʊld ɑːr juː/" },
          { speaker: "Nam", role: "A", en: "I am eight years old.", vi: "Mình tám tuổi.", ipa: "/aɪ æm eɪt jɪərz əʊld/" },
          { speaker: "Lucy", role: "B", en: "I am eight years old too!", vi: "Mình cũng tám tuổi!", ipa: "/aɪ æm eɪt jɪərz əʊld tuː/" }
        ]
      }
    ],
    unit3: [
      {
        title: "Hội thoại 1: Giới thiệu bạn bè",
        turns: [
          { speaker: "Minh", role: "A", en: "Who is that?", vi: "Kia là ai thế?", ipa: "/huː ɪz ðæt/" },
          { speaker: "Mai", role: "B", en: "That is my friend, Linh.", vi: "Đó là bạn của mình, Linh.", ipa: "/ðæt ɪz maɪ frend lɪŋ/" },
          { speaker: "Minh", role: "A", en: "Is this Mary?", vi: "Đây có phải là Mary không?", ipa: "/ɪz ðɪs ˈmeəri/" },
          { speaker: "Mai", role: "B", en: "No, it is not. It is Lucy.", vi: "Không phải đâu. Đó là Lucy.", ipa: "/nəʊ ɪt ɪz nɒt ɪt ɪz ˈluːsi/" }
        ]
      }
    ]
  };
  const g3 = window.ENGLISH_DATA && window.ENGLISH_DATA[3];
  if (!g3) return;
  ["global", "advanced"].forEach((m) => {
    if (g3[m] && Array.isArray(g3[m].units)) {
      g3[m].units.forEach((u) => { if (dlgMap[u.id]) u.dialogues = dlgMap[u.id]; });
    }
  });
})();
