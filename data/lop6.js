window.ENGLISH_DATA = window.ENGLISH_DATA || {};

window.ENGLISH_DATA[6] = {
  global: {
    units: [
      {
        id: "unit1",
        title: "Unit 1: My New School",
        description: "Từ vựng đồ dùng học tập, trường lớp và thì Hiện tại đơn (Present Simple) + Trạng từ chỉ tần suất.",
        vocab: [
          {
            word: "uniform",
            pos: "danh từ",
            ipa: "/ˈjuːnɪfɔːm/",
            meaning: "đồng phục",
            example: "Students wear their uniform on Mondays.",
            exampleVi: "Học sinh mặc đồng phục vào các ngày thứ Hai."
          },
          {
            word: "calculator",
            pos: "danh từ",
            ipa: "/ˈkælkjuleɪtə(r)/",
            meaning: "máy tính cầm tay",
            example: "I need a calculator for Maths.",
            exampleVi: "Tớ cần một cái máy tính cho môn Toán."
          },
          {
            word: "compass",
            pos: "danh từ",
            ipa: "/ˈkʌmpəs/",
            meaning: "com-pa",
            example: "Don't forget your compass for geometry.",
            exampleVi: "Đừng quên mang com-pa cho tiết hình học nhé."
          },
          {
            word: "textbook",
            pos: "danh từ",
            ipa: "/ˈtekstbʊk/",
            meaning: "sách giáo khoa",
            example: "Put your textbooks in your school bag.",
            exampleVi: "Hãy bỏ sách giáo khoa vào cặp sách."
          },
          {
            word: "boarding school",
            pos: "cụm danh từ",
            ipa: "/ˈbɔːdɪŋ skuːl/",
            meaning: "trường nội trú",
            example: "My cousin studies at a boarding school.",
            exampleVi: "Anh họ tớ học ở một trường nội trú."
          },
          {
            word: "pencil sharpener",
            pos: "cụm danh từ",
            ipa: "/ˈpensl ʃɑːpnə(r)/",
            meaning: "gọt bút chì",
            example: "Can I borrow your pencil sharpener?",
            exampleVi: "Tớ mượn gọt bút chì của bạn được không?"
          }
        ],
        grammar: [
          {
            title: "Thì Hiện tại đơn (Present Simple) với động từ thường",
            explanation: "Dùng để nói về thói quen hàng ngày hoặc lịch trình ở trường. Với chủ ngữ số ít (He, She, It, tên 1 người), động từ phải thêm -s hoặc -es.",
            formula: "(+) I/You/We/They + V(nguyên mẫu)  |  He/She/It + V-s/es\n(-) S + don't / doesn't + V(nguyên mẫu)",
            examples: [
              "We walk to school every day.",
              "Lan studies English at school. (study -> studies)"
            ],
            mistakeWarning: "Lỗi hay gặp nhất: Khi đã mượn trợ động từ 'doesn't' hoặc 'Does' ở câu phủ định/nghi vấn, nhiều bạn vẫn giữ '-s/-es' ở động từ chính (VD: 'Does he plays?' -> SAI! Phải là 'Does he play?')."
          },
          {
            title: "Vị trí của Trạng từ chỉ tần suất (always, usually, often, sometimes, never)",
            explanation: "Trạng từ tần suất đứng TRƯỚC động từ thường, nhưng đứng SAU động từ tobe (am/is/are).",
            formula: "S + [always/usually/...] + V(thường)  |  S + am/is/are + [always/usually/...]",
            examples: [
              "I always do my homework after school.",
              "Nam is never late for school."
            ],
            mistakeWarning: "Đừng đặt trạng từ tần suất trước tobe! Viết 'Nam never is late' là sai vị trí; phải viết 'Nam is never late'."
          }
        ],
        practice: [
          {
            id: "g6_gs_u1_q1",
            type: "mcq",
            prompt: "Chọn đáp án đúng: Vy _____ to school with her friends every morning.",
            options: ["walk", "walks", "walking", "is walk"],
            answer: "walks",
            explanation: "'Vy' là chủ ngữ ngôi thứ 3 số ít ở thì Hiện tại đơn (every morning) nên động từ 'walk' thêm 's' thành 'walks'."
          },
          {
            id: "g6_gs_u1_q2",
            type: "mcq",
            prompt: "Chọn câu có vị trí trạng từ tần suất ĐÚNG:",
            options: [
              "He always is happy at school.",
              "He is always happy at school.",
              "He is happy always at school.",
              "Always he is happy at school."
            ],
            answer: "He is always happy at school.",
            explanation: "Trạng từ tần suất (always) đứng SAU động từ tobe (is)."
          },
          {
            id: "g6_gs_u1_q3",
            type: "fill",
            prompt: "Chia động từ trong ngoặc: _____ your brother (study) _____ at a boarding school? (Điền trợ động từ và động từ, cách nhau 1 dấu cách)",
            answer: "Does study",
            acceptableAnswers: ["Does study", "does study"],
            explanation: "Chủ ngữ 'your brother' là số ít -> mượn trợ động từ 'Does', động từ 'study' giữ nguyên mẫu."
          },
          {
            id: "g6_gs_u1_q4",
            type: "mcq",
            prompt: "Dụng cụ nào dùng để tính toán trong giờ Toán?",
            options: ["compass", "calculator", "uniform", "textbook"],
            answer: "calculator",
            explanation: "'calculator' là máy tính cầm tay."
          },
          {
            id: "g6_gs_u1_q5",
            type: "fill",
            prompt: "Điền 1 từ còn thiếu: Students have to wear their school _____ on Mondays. (đồng phục)",
            answer: "uniform",
            explanation: "'uniform' là đồng phục."
          }
        ]
      }
    ]
  },
  advanced: {
    units: [
      {
        id: "unit1",
        title: "Unit 1 (Nâng cao): KET - Collocations (play/do/have/study) & Phát âm /ɑː/ - /ʌ/",
        description: "Phân biệt cụm động từ đi với môn học/thể thao, phát âm nguyên âm /ɑː/ vs /ʌ/ và dạng bài tìm lỗi sai chuẩn KET.",
        vocab: [
          {
            word: "do judo",
            pos: "cụm động từ",
            ipa: "/duː ˈdʒuːdəʊ/",
            meaning: "tập võ judo",
            example: "I do judo twice a week.",
            exampleVi: "Tớ tập võ judo hai lần một tuần."
          },
          {
            word: "have school lunch",
            pos: "cụm động từ",
            ipa: "/hæv skuːl lʌntʃ/",
            meaning: "ăn trưa ở trường",
            example: "We have school lunch in the canteen.",
            exampleVi: "Chúng tớ ăn trưa ở căng-tin trường."
          },
          {
            word: "subject",
            pos: "danh từ",
            ipa: "/ˈsʌbdʒɪkt/",
            meaning: "môn học",
            example: "Physics is an interesting subject.",
            exampleVi: "Vật lý là một môn học thú vị."
          },
          {
            word: "smart",
            pos: "tính từ",
            ipa: "/smɑːt/",
            meaning: "bảnh bao, thông minh",
            example: "You look very smart in your new uniform!",
            exampleVi: "Bạn trông rất bảnh bao trong bộ đồng phục mới!"
          },
          {
            word: "classmate",
            pos: "danh từ",
            ipa: "/ˈklɑːsmeɪt/",
            meaning: "bạn cùng lớp",
            example: "All my classmates are friendly.",
            exampleVi: "Tất cả bạn cùng lớp của tớ đều thân thiện."
          },
          {
            word: "surround",
            pos: "động từ",
            ipa: "/səˈraʊnd/",
            meaning: "bao quanh",
            example: "Green trees surround our school.",
            exampleVi: "Cây xanh bao quanh ngôi trường của chúng tớ."
          }
        ],
        grammar: [
          {
            title: "Phân biệt 4 động từ: play / do / have / study",
            explanation: "Mỗi nhóm hoạt động trường học đi với một động từ cố định:\n- play: môn thể thao đồng đội/có bóng, nhạc cụ (football, badminton, the piano)\n- do: bài tập, võ thuật, thể dục cá nhân (homework, judo, exercise)\n- have: bữa ăn, tiết học, giờ giải lao (lunch, lessons, break time)\n- study: môn học, kiến thức (English, history, vocabulary)",
            formula: "play [thể thao bóng] | do [bài tập/võ] | have [bữa ăn/tiết học] | study [môn học]",
            examples: [
              "We do judo after school. (KHÔNG dùng play judo)",
              "They have English lessons on Tuesday."
            ],
            mistakeWarning: "Bẫy đề thi: Học sinh hay dùng 'play' cho mọi môn thể thao, viết 'play judo' hoặc 'play aerobics' -> SAI! Các môn võ/thể dục không dùng bóng phải đi với 'do'."
          },
          {
            title: "Phát âm /ɑː/ (a dài) và /ʌ/ (ă ngắn)",
            explanation: "Âm /ɑː/ mở rộng miệng và kéo dài (smart, class, father, art). Âm /ʌ/ phát âm ngắn, gọn (subject, study, lunch, Monday, compass).",
            formula: "/ɑː/: smart, class, start, art  |  /ʌ/: study, subject, lunch, compass, Monday",
            examples: [
              "smart (/smɑːt/) vs. subject (/ˈsʌbdʒɪkt/)"
            ],
            mistakeWarning: "Chú ý chữ 'u' hoặc 'o' nhưng lại đọc là /ʌ/: 'compass' (/ˈkʌmpəs/), 'Monday' (/ˈmʌndeɪ/), 'brother' (/ˈbrʌðə/). Đừng nhìn mặt chữ 'o' mà đọc thành /ɒ/ nhé!"
          }
        ],
        practice: [
          {
            id: "g6_adv_u1_q1",
            type: "mcq",
            prompt: "[Phát âm] Chọn từ có phần gạch chân phát âm khác với các từ còn lại:",
            options: ["sm[a]rt", "cl[a]ss", "[a]rt", "comp[a]ss"],
            answer: "comp[a]ss",
            explanation: "smart (/ɑː/), class (/ɑː/), art (/ɑː/), còn 'compass' có âm 'a' là /ə/ (hoặc âm nhấn ở 'o' là /ʌ/), khác với /ɑː/."
          },
          {
            id: "g6_adv_u1_q2",
            type: "mcq",
            prompt: "[KET] Chọn động từ đúng: My sister and I _____ judo at the sports club on Saturdays.",
            options: ["play", "do", "have", "study"],
            answer: "do",
            explanation: "Môn võ (judo, karate) đi với động từ 'do' -> 'do judo'."
          },
          {
            id: "g6_adv_u1_q3",
            type: "mcq",
            prompt: "[Tìm lỗi sai] Chọn phần sai trong câu: 'Does Minh plays football with his classmates after school?'",
            options: ["Does", "plays", "with", "after school"],
            answer: "plays",
            explanation: "Trong câu hỏi đã có trợ động từ 'Does' nên động từ chính phải ở dạng nguyên mẫu 'play' (không thêm 's')."
          },
          {
            id: "g6_adv_u1_q4",
            type: "fill",
            prompt: "[Viết lại câu] Dùng từ gợi ý: Nam / never / be / late / school. -> Nam is _____.",
            answer: "never late for school",
            acceptableAnswers: ["never late for school", "Nam is never late for school"],
            explanation: "'never' đứng sau động từ tobe 'is', và cụm tính từ là 'late for school' (đi học muộn)."
          },
          {
            id: "g6_adv_u1_q5",
            type: "fill",
            prompt: "Điền 1 động từ thích hợp: We _____ lunch at the school canteen at 11:30.",
            answer: "have",
            explanation: "Cụm từ cố định cho bữa ăn là 'have lunch' (ăn trưa)."
          }
        ]
      }
    ]
  }
};
