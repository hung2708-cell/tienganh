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
