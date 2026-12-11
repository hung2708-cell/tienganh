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

// === ĐỢT 1: LỚP 6 - UNIT 2 ĐẾN UNIT 6 ===
window.ENGLISH_DATA[6].global.units.push(
  {
    id: "unit2",
    title: "Unit 2: My House",
    description: "Từ vựng các phòng và đồ nội thất trong nhà, Sở hữu cách ('s) và Giới từ chỉ vị trí.",
    vocab: [
      { word: "town house", pos: "cụm danh từ", ipa: "/ˈtaʊn haʊs/", meaning: "nhà phố / nhà ống", example: "Mi lives in a town house.", exampleVi: "Mi sống trong một ngôi nhà phố." },
      { word: "country house", pos: "cụm danh từ", ipa: "/ˈkʌntri haʊs/", meaning: "nhà ở nông thôn", example: "My grandparents live in a country house.", exampleVi: "Ông bà tớ sống ở nhà quê." },
      { word: "chest of drawers", pos: "cụm danh từ", ipa: "/ˌtʃest əv ˈdrɔːz/", meaning: "tủ ngăn kéo", example: "There is a chest of drawers in the bedroom.", exampleVi: "Có một chiếc tủ ngăn kéo trong phòng ngủ." },
      { word: "cupboard", pos: "danh từ", ipa: "/ˈkʌbəd/", meaning: "tủ đựng bát đĩa / tủ bếp", example: "The bowls are in the cupboard.", exampleVi: "Bát đĩa ở trong tủ bếp." },
      { word: "dishwasher", pos: "danh từ", ipa: "/ˈdɪʃwɒʃə(r)/", meaning: "máy rửa bát", example: "There is a dishwasher in the kitchen.", exampleVi: "Có một chiếc máy rửa bát trong bếp." },
      { word: "attic", pos: "danh từ", ipa: "/ˈætɪk/", meaning: "gác mái", example: "We keep old books in the attic.", exampleVi: "Chúng tớ cất sách cũ trên gác mái." }
    ],
    grammar: [
      {
        title: "Sở hữu cách ('s) với danh từ chỉ người",
        explanation: "Dùng 's sau tên riêng hoặc danh từ số ít để chỉ quyền sở hữu (phòng của Elena = Elena's room).",
        formula: "[Tên riêng / Danh từ số ít] + 's + [Danh từ]",
        examples: ["This is Elena's bedroom.", "Where is your mother's bag?"],
        mistakeWarning: "Không nhầm 's sở hữu với 's viết tắt của 'is'! Nếu sau 's là một danh từ (Mai's house) thì đó là sở hữu cách."
      },
      {
        title: "Giới từ chỉ vị trí: in, on, behind, under, next to, in front of, between",
        explanation: "Dùng để miêu tả vị trí đồ vật trong phòng: There is a lamp next to the bed.",
        formula: "S + is/are + [giới từ] + the + [vật].",
        examples: ["The dog is under the table.", "The sofa is in front of the window."],
        mistakeWarning: "Cụm từ 'between A and B' luôn có 'and', và 'in front of' luôn có 'of'."
      }
    ],
    practice: [
      { id: "g6_gs_u2_q1", type: "mcq", prompt: "Chọn đáp án đúng: This is _____ bedroom.", options: ["Elena", "Elenas", "Elena's", "of Elena"], answer: "Elena's", explanation: "Sở hữu cách với tên riêng dùng 'Elena's'." },
      { id: "g6_gs_u2_q2", type: "mcq", prompt: "Đồ vật nào dùng để rửa bát đĩa tự động trong bếp?", options: ["chest of drawers", "cupboard", "dishwasher", "wardrobe"], answer: "dishwasher", explanation: "'dishwasher' là máy rửa bát." },
      { id: "g6_gs_u2_q3", type: "fill", prompt: "Điền 1 giới từ: The table is _____ the sofa and the armchair. (ở giữa)", answer: "between", explanation: "Cấu trúc 'between A and B' nghĩa là ở giữa." },
      { id: "g6_gs_u2_q4", type: "mcq", prompt: "There _____ a sink and two cupboards in the kitchen.", options: ["is", "are", "be", "have"], answer: "is", explanation: "Theo quy tắc tương hợp gần nhất trong 'There is/are', danh từ đứng ngay sau là số ít ('a sink') nên dùng 'is'." },
      { id: "g6_gs_u2_q5", type: "fill", prompt: "Hoàn thành câu: My clothes are in the chest of _____. (ngăn kéo - số nhiều)", answer: "drawers", explanation: "'chest of drawers' là tủ ngăn kéo." }
    ]
  },
  {
    id: "unit3",
    title: "Unit 3: My Friends",
    description: "Từ vựng ngoại hình, tính cách bạn bè và thì Hiện tại tiếp diễn (Present Continuous).",
    vocab: [
      { word: "confident", pos: "tính từ", ipa: "/ˈkɒnfɪdənt/", meaning: "tự tin", example: "Mai is very confident.", exampleVi: "Mai rất tự tin." },
      { word: "hard-working", pos: "tính từ", ipa: "/ˌhɑːd ˈwɜːkɪŋ/", meaning: "chăm chỉ", example: "He is a hard-working student.", exampleVi: "Cậu ấy là một học sinh chăm chỉ." },
      { word: "creative", pos: "tính từ", ipa: "/kriˈeɪtɪv/", meaning: "sáng tạo", example: "She is creative and likes drawing.", exampleVi: "Cô ấy sáng tạo và thích vẽ." },
      { word: "talkative", pos: "tính từ", ipa: "/ˈtɔːkətɪv/", meaning: "hay nói, hoạt ngôn", example: "My best friend is a bit talkative.", exampleVi: "Bạn thân của tớ hơi hay nói một chút." },
      { word: "appearance", pos: "danh từ", ipa: "/əˈpɪərəns/", meaning: "ngoại hình", example: "Describe your friend's appearance.", exampleVi: "Hãy miêu tả ngoại hình bạn của bạn." },
      { word: "personality", pos: "danh từ", ipa: "/ˌpɜːsəˈnæləti/", meaning: "tính cách", example: "I like her friendly personality.", exampleVi: "Tớ thích tính cách thân thiện của cô ấy." }
    ],
    grammar: [
      {
        title: "Thì Hiện tại tiếp diễn (Present Continuous) diễn tả hành động đang xảy ra hoặc kế hoạch sắp tới",
        explanation: "Công thức: S + am/is/are + V-ing. Dấu hiệu: now, right now, at the moment, Look!, Listen!, hoặc kế hoạch đã hẹn (this evening, tomorrow).",
        formula: "(+) S + am/is/are + V-ing  |  (-) S + am/is/are + not + V-ing\n(?) Am/Is/Are + S + V-ing?",
        examples: ["Look! They are playing football.", "I'm visiting my grandma this Sunday."],
        mistakeWarning: "Không chia Hiện tại tiếp diễn với các động từ chỉ trạng thái/sở thích như 'like, love, know, want, have (sở hữu)'!"
      },
      {
        title: "Phân biệt 'have/has' (bộ phận cơ thể) và 'am/is/are' (tính từ)",
        explanation: "She is slim. She has long black hair and brown eyes.",
        formula: "S + be + [tính từ]  |  S + have/has + [bộ phận cơ thể]",
        examples: ["He is tall and has short curly hair."],
        mistakeWarning: "Không viết 'He is short curly hair'!"
      }
    ],
    practice: [
      { id: "g6_gs_u3_q1", type: "mcq", prompt: "Listen! Someone _____ at the door.", options: ["knock", "knocks", "is knocking", "knocking"], answer: "is knocking", explanation: "Có 'Listen!' (ngay lúc đang nói) -> dùng thì Hiện tại tiếp diễn 'is knocking'." },
      { id: "g6_gs_u3_q2", type: "mcq", prompt: "Bạn Nam rất hay giúp đỡ mọi người, cậu ấy là người:", options: ["talkative", "helpful", "shy", "boring"], answer: "helpful", explanation: "'helpful' là hay giúp đỡ." },
      { id: "g6_gs_u3_q3", type: "fill", prompt: "Chia động từ trong ngoặc: My friends (not study) _____ at the moment; they are playing.", answer: "are not studying", acceptableAnswers: ["are not studying", "aren't studying"], explanation: "'at the moment' -> Hiện tại tiếp diễn phủ định số nhiều: 'aren't studying'." },
      { id: "g6_gs_u3_q4", type: "mcq", prompt: "Tính từ 'confident' có nghĩa là gì?", options: ["nhút nhát", "tự tin", "chăm chỉ", "sáng tạo"], answer: "tự tin", explanation: "'confident' là tự tin." },
      { id: "g6_gs_u3_q5", type: "fill", prompt: "Hoàn thành câu: She _____ a round face and big blue eyes. (có)", answer: "has", explanation: "'She' đi với 'has'." }
    ]
  },
  {
    id: "unit4",
    title: "Unit 4: My Neighbourhood",
    description: "Địa điểm trong khu phố (square, cathedral, railway station) và So sánh hơn của tính từ.",
    vocab: [
      { word: "square", pos: "danh từ", ipa: "/skweə(r)/", meaning: "quảng trường", example: "Let's meet at the city square.", exampleVi: "Chúng ta hãy gặp nhau ở quảng trường thành phố." },
      { word: "cathedral", pos: "danh từ", ipa: "/kəˈθiːdrəl/", meaning: "nhà thờ lớn", example: "St. Joseph's Cathedral is in Ha Noi.", exampleVi: "Nhà thờ Lớn ở Hà Nội." },
      { word: "railway station", pos: "cụm danh từ", ipa: "/ˈreɪlweɪ ˈsteɪʃn/", meaning: "nhà ga xe lửa", example: "The railway station is near my house.", exampleVi: "Nhà ga ở gần nhà tớ." },
      { word: "art gallery", pos: "cụm danh từ", ipa: "/ˈɑːt ɡæləri/", meaning: "phòng trưng bày nghệ thuật", example: "There is an art gallery on this street.", exampleVi: "Có một phòng trưng bày nghệ thuật trên phố này." },
      { word: "convenient", pos: "tính từ", ipa: "/kənˈviːniənt/", meaning: "thuận tiện", example: "Living here is very convenient.", exampleVi: "Sống ở đây rất thuận tiện." },
      { word: "suburb", pos: "danh từ", ipa: "/ˈsʌbɜːb/", meaning: "vùng ngoại ô", example: "They live in the suburbs of Ho Chi Minh City.", exampleVi: "Họ sống ở ngoại ô TP. Hồ Chí Minh." }
    ],
    grammar: [
      {
        title: "So sánh hơn (Comparative Adjectives)",
        explanation: "- Tính từ ngắn (1 âm tiết, hoặc 2 âm tiết tận cùng -y): adj-er + than (taller, bigger, noisier).\n- Tính từ dài (2 âm tiết trở lên): more + adj + than (more modern, more peaceful, more convenient).",
        formula: "Ngắn: S1 + be + adj-er + than + S2.\nDài: S1 + be + more + adj + than + S2.",
        examples: ["The city is noisier than the countryside.", "This street is more crowded than that one."],
        mistakeWarning: "Lỗi sai phổ biến: Dùng cả 'more' và '-er' cùng lúc ('more taller' -> SAI!), hoặc quên biến đổi bất quy tắc: good -> better, bad -> worse!"
      },
      {
        title: "Hỏi đường: 'Shall we go by...?' / 'Could you tell me the way to...?'",
        explanation: "First, go straight. Then, turn left at the second turning.",
        formula: "take the first/second turning on the left/right",
        examples: ["Take the first turning on the right."],
        mistakeWarning: "Không nhầm 'cross' (băng qua) với 'corner' (góc phố)."
      }
    ],
    practice: [
      { id: "g6_gs_u4_q1", type: "mcq", prompt: "Life in the city is _____ than life in the countryside.", options: ["convenienter", "more convenient", "most convenient", "more convenienter"], answer: "more convenient", explanation: "'convenient' là tính từ dài (3 âm tiết) nên so sánh hơn dùng 'more convenient'." },
      { id: "g6_gs_u4_q2", type: "mcq", prompt: "This building is _____ than that old house.", options: ["big", "biger", "bigger", "more big"], answer: "bigger", explanation: "'big' (1 nguyên âm i + 1 phụ âm g) gấp đôi 'g' -> 'bigger'." },
      { id: "g6_gs_u4_q3", type: "fill", prompt: "Điền dạng so sánh hơn của 'good': My neighbourhood is _____ than yours.", answer: "better", explanation: "So sánh hơn bất quy tắc của 'good' là 'better'." },
      { id: "g6_gs_u4_q4", type: "mcq", prompt: "Nơi nào trưng bày các bức tranh và tác phẩm nghệ thuật?", options: ["railway station", "cathedral", "art gallery", "square"], answer: "art gallery", explanation: "'art gallery' là phòng trưng bày nghệ thuật." },
      { id: "g6_gs_u4_q5", type: "fill", prompt: "Hoàn thành câu: The streets in Ha Noi are _____ than in my village. (ồn ào hơn - từ noisy)", answer: "noisier", explanation: "'noisy' đổi 'y' thành 'ier' -> 'noisier'." }
    ]
  },
  {
    id: "unit5",
    title: "Unit 5: Natural Wonders of Viet Nam",
    description: "Kỳ quan thiên nhiên (desert, waterfall, cave, island), Danh từ đếm được/không đếm được và 'must / mustn't'.",
    vocab: [
      { word: "desert", pos: "danh từ", ipa: "/ˈdezət/", meaning: "sa mạc", example: "Sahara is the largest desert in the world.", exampleVi: "Sahara là sa mạc lớn nhất thế giới." },
      { word: "mountain range", pos: "cụm danh từ", ipa: "/ˈmaʊntən reɪndʒ/", meaning: "dãy núi", example: "Fansipan is in the Hoang Lien Son mountain range.", exampleVi: "Fansipan nằm trong dãy núi Hoàng Liên Sơn." },
      { word: "cave", pos: "danh từ", ipa: "/keɪv/", meaning: "hang động", example: "Son Doong is the largest cave in the world.", exampleVi: "Sơn Đoòng là hang động lớn nhất thế giới." },
      { word: "compass", pos: "danh từ", ipa: "/ˈkʌmpəs/", meaning: "la bàn", example: "You must bring a compass when climbing.", exampleVi: "Bạn phải mang la bàn khi leo núi." },
      { word: "plaster", pos: "danh từ", ipa: "/ˈplɑːstə(r)/", meaning: "băng cá nhân", example: "Put a plaster on your cut.", exampleVi: "Hãy dán băng cá nhân vào vết cắt." },
      { word: "suncream", pos: "danh từ", ipa: "/ˈsʌnkriːm/", meaning: "kem chống nắng", example: "Don't forget to bring suncream.", exampleVi: "Đừng quên mang kem chống nắng." }
    ],
    grammar: [
      {
        title: "Động từ khuyết thiếu 'must' (phải) và 'mustn't' (cấm không được)",
        explanation: "'must' chỉ sự bắt buộc, quy định. 'mustn't' chỉ điều bị cấm đoán. Sau 'must / mustn't' luôn là V(nguyên mẫu).",
        formula: "S + must / mustn't + V(nguyên mẫu).",
        examples: ["You must arrive on time.", "You mustn't litter in the national park."],
        mistakeWarning: "Không thêm 'to' sau 'must' ('must to bring' -> SAI!). Và phát âm 'mustn't' là /ˈmʌsnt/ (chữ 't' giữa bị câm)."
      },
      {
        title: "Danh từ đếm được (Countable) vs Không đếm được (Uncountable)",
        explanation: "- Đếm được: island, cave, compass, plaster (có thể dùng a/an, số đếm, many, a few).\n- Không đếm được: suncream, water, luggage, information (KHÔNG dùng a/an hay thêm s; dùng much, a little, some).",
        formula: "many + [đếm được số nhiều]  |  much + [không đếm được]",
        examples: ["How much suncream do we need?", "How many islands are there?"],
        mistakeWarning: "Danh từ 'luggage' (hành lý) và 'suncream' là KHÔNG đếm được, không bao giờ thêm 's'!"
      }
    ],
    practice: [
      { id: "g6_gs_u5_q1", type: "mcq", prompt: "In a national park, you _____ pick the flowers. It's against the rules.", options: ["must", "mustn't", "can", "should"], answer: "mustn't", explanation: "Điều bị cấm theo quy định dùng 'mustn't'." },
      { id: "g6_gs_u5_q2", type: "mcq", prompt: "How _____ luggage are you taking on the trip?", options: ["many", "much", "a few", "any"], answer: "much", explanation: "'luggage' là danh từ không đếm được nên dùng 'How much'." },
      { id: "g6_gs_u5_q3", type: "fill", prompt: "Điền từ có nghĩa là 'sa mạc': d_s_rt (gõ cả từ)", answer: "desert", explanation: "'desert' (/ˈdezət/) là sa mạc." },
      { id: "g6_gs_u5_q4", type: "mcq", prompt: "Đồ vật nào dùng để dán vết thương nhỏ khi đi dã ngoại?", options: ["compass", "suncream", "plaster", "sleeping bag"], answer: "plaster", explanation: "'plaster' là băng cá nhân." },
      { id: "g6_gs_u5_q5", type: "fill", prompt: "Hoàn thành câu: You _____ bring warm clothes because it's cold on the mountain. (phải)", answer: "must", explanation: "'must' nghĩa là phải." }
    ]
  },
  {
    id: "unit6",
    title: "Unit 6: Our Tet Holiday",
    description: "Từ vựng ngày Tết (wish, relative, furniture, gather) và ngữ pháp 'should / shouldn't' + 'some / any'.",
    vocab: [
      { word: "furniture", pos: "danh từ không đếm được", ipa: "/ˈfɜːnɪtʃə(r)/", meaning: "đồ đạc nội thất", example: "We clean the furniture before Tet.", exampleVi: "Chúng tớ lau dọn đồ đạc trước Tết." },
      { word: "gather", pos: "động từ", ipa: "/ˈɡæðə(r)/", meaning: "tụ họp, quây quần", example: "Family members gather for Tet.", exampleVi: "Các thành viên gia đình quây quần đón Tết." },
      { word: "behave", pos: "động từ", ipa: "/bɪˈheɪv/", meaning: "cư xử", example: "Children should behave well.", exampleVi: "Trẻ em nên cư xử ngoan ngoãn." },
      { word: "break", pos: "động từ", ipa: "/breɪk/", meaning: "làm vỡ", example: "You shouldn't break things at Tet.", exampleVi: "Bạn không nên làm vỡ đồ vào ngày Tết." },
      { word: "rubbish", pos: "danh từ không đếm được", ipa: "/ˈrʌbɪʃ/", meaning: "rác thải", example: "Put rubbish in the bin.", exampleVi: "Hãy bỏ rác vào thùng." },
      { word: "celebrate", pos: "động từ", ipa: "/ˈselɪbreɪt/", meaning: "ăn mừng, kỷ niệm", example: "Vietnamese people celebrate Tet in January or February.", exampleVi: "Người Việt đón Tết vào tháng 1 hoặc tháng 2." }
    ],
    grammar: [
      {
        title: "Lời khuyên ngày Tết: 'should' (nên) và 'shouldn't' (không nên)",
        explanation: "Sau 'should / shouldn't' là động từ nguyên mẫu không 'to'.",
        formula: "S + should / shouldn't + V(nguyên mẫu).",
        examples: ["We should wish our grandparents good health.", "We shouldn't make noise."],
        mistakeWarning: "Không dùng 'should to'!"
      },
      {
        title: "Phân biệt 'some' và 'any'",
        explanation: "- 'some': dùng trong câu khẳng định và câu mời/đề nghị ('Would you like some...?').\n- 'any': dùng trong câu phủ định và câu hỏi thông thường ('Do you have any...?').",
        formula: "(+) some  |  (-) (?) any",
        examples: ["We bought some peach blossoms.", "We don't have any fireworks."],
        mistakeWarning: "Chú ý: 'furniture' và 'rubbish' là danh từ KHÔNG đếm được -> không thêm 's' và chia động từ số ít!"
      }
    ],
    practice: [
      { id: "g6_gs_u6_q1", type: "mcq", prompt: "At Tet, you _____ break things because it may bring bad luck.", options: ["should", "shouldn't", "must", "can"], answer: "shouldn't", explanation: "Khuyên không nên làm gì dùng 'shouldn't'." },
      { id: "g6_gs_u6_q2", type: "mcq", prompt: "Chọn câu đúng ngữ pháp:", options: ["My mother bought some new furnitures.", "My mother didn't buy some new furniture.", "My mother bought some new furniture.", "My mother bought any new furniture."], answer: "My mother bought some new furniture.", explanation: "'furniture' không đếm được (không có s) và câu khẳng định dùng 'some'." },
      { id: "g6_gs_u6_q3", type: "fill", prompt: "Điền 'some' hoặc 'any': Do you have _____ lucky money?", answer: "any", explanation: "Câu hỏi thông thường dùng 'any'." },
      { id: "g6_gs_u6_q4", type: "mcq", prompt: "Động từ 'gather' có nghĩa là gì?", options: ["làm vỡ", "tụ họp, quây quần", "cư xử", "trang trí"], answer: "tụ họp, quây quần", explanation: "'gather' là tụ họp, quây quần." },
      { id: "g6_gs_u6_q5", type: "fill", prompt: "Hoàn thành câu: Children should _____ well when visiting relatives. (cư xử)", answer: "behave", explanation: "'behave well' là cư xử ngoan ngoãn, lịch sự." }
    ]
  }
);

window.ENGLISH_DATA[6].advanced.units.push(
  {
    id: "unit2",
    title: "Unit 2 (Nâng cao): KET - Phát âm đuôi -s/-es & 'There is/are' nâng cao",
    description: "Quy tắc phát âm đuôi -s/-es (/s/, /z/, /ɪz/), sở hữu cách số nhiều (parents') và bài tập chuẩn KET.",
    vocab: [
      { word: "villa", pos: "danh từ", ipa: "/ˈvɪlə/", meaning: "biệt thự", example: "They live in a luxurious villa.", exampleVi: "Họ sống trong một căn biệt thự sang trọng." },
      { word: "stilt house", pos: "cụm danh từ", ipa: "/stɪlt haʊs/", meaning: "nhà sàn", example: "Some ethnic groups live in stilt houses.", exampleVi: "Một số dân tộc sống trong nhà sàn." },
      { word: "air conditioner", pos: "cụm danh từ", ipa: "/ˈeə kəndɪʃənə(r)/", meaning: "máy điều hòa không khí", example: "Turn on the air conditioner, please.", exampleVi: "Làm ơn bật điều hòa lên nhé." },
      { word: "microwave", pos: "danh từ", ipa: "/ˈmaɪkrəweɪv/", meaning: "lò vi sóng", example: "Heat the soup in the microwave.", exampleVi: "Hãy hâm nóng súp bằng lò vi sóng." },
      { word: "ceiling fan", pos: "cụm danh từ", ipa: "/ˈsiːlɪŋ fæn/", meaning: "quạt trần", example: "There is a ceiling fan above the bed.", exampleVi: "Có một chiếc quạt trần phía trên giường." },
      { word: "messy", pos: "tính từ", ipa: "/ˈmesi/", meaning: "bừa bộn", example: "His bedroom is very messy.", exampleVi: "Phòng ngủ của cậu ấy rất bừa bộn." }
    ],
    grammar: [
      {
        title: "Quy tắc phát âm đuôi '-s / -es' (Cực kỳ quan trọng ở THCS)",
        explanation: "1. /ɪz/: tận cùng bằng s, ss, sh, ch, x, z, ge, ce (watches, boxes, fridges).\n2. /s/: tận cùng bằng âm vô thanh p, k, t, f, th (lamps, sinks, flats).\n3. /z/: các âm còn lại (tables, beds, chairs, rooms).",
        formula: "/ɪz/: s, sh, ch, x, ge | /s/: p, k, t, f | /z/: còn lại",
        examples: ["fridges (/ɪz/) vs. sinks (/s/) vs. beds (/z/)"],
        mistakeWarning: "Mẹo nhớ nhóm /s/: 'Thời Phong Kiến Phương Tây' (t, p, k, f, th). Nhóm /ɪz/: 'Sóng Gió Chẳng Sợ Xưa' (s, ge, ch, sh, x)."
      },
      {
        title: "Sở hữu cách với danh từ số nhiều tận cùng bằng 's': parents' room",
        explanation: "Nếu danh từ đã có 's' ở cuối (parents, students), chỉ cần thêm dấu nháy đơn (') ở sau 's', KHÔNG thêm 's nữa.",
        formula: "my parents' bedroom (phòng của bố mẹ) | Mai's bedroom",
        examples: ["That is my parents' bedroom."],
        mistakeWarning: "Không viết 'parents's'!"
      }
    ],
    practice: [
      { id: "g6_adv_u2_q1", type: "mcq", prompt: "[Phát âm -s/-es] Chọn từ có phần gạch chân phát âm khác với các từ còn lại:", options: ["lamp[s]", "sink[s]", "flat[s]", "bed[s]"], answer: "bed[s]", explanation: "lamps, sinks, flats tận cùng là p, k, t nên đọc là /s/; còn 'beds' đọc là /z/." },
      { id: "g6_adv_u2_q2", type: "mcq", prompt: "[KET] Chọn đáp án đúng: This is my _____ bedroom.", options: ["parent's", "parents'", "parents's", "parents"], answer: "parents'", explanation: "'parents' là danh từ số nhiều có sẵn 's' nên sở hữu cách chỉ thêm dấu nháy đơn ở cuối: 'parents''." },
      { id: "g6_adv_u2_q3", type: "fill", prompt: "Điền từ có nghĩa là 'nhà sàn': st_lt house (gõ 1 từ)", answer: "stilt", explanation: "'stilt house' là nhà sàn." },
      { id: "g6_adv_u2_q4", type: "mcq", prompt: "[Tìm lỗi sai] 'There are a table and four chairs in the dining room.'", options: ["There are", "a table", "chairs", "in"], answer: "There are", explanation: "Danh từ đứng ngay sau 'There...' là số ít ('a table') nên phải dùng 'There is'." },
      { id: "g6_adv_u2_q5", type: "fill", prompt: "Hoàn thành câu: Please tidy up your _____ room! (bừa bộn)", answer: "messy", explanation: "'messy' là bừa bộn." }
    ]
  },
  {
    id: "unit3",
    title: "Unit 3 (Nâng cao): KET - Phát âm /b/ vs /p/ & Present Simple vs Continuous",
    description: "Phân biệt Hiện tại đơn và Hiện tại tiếp diễn, câu viết lại đồng nghĩa và từ vựng tính cách nâng cao.",
    vocab: [
      { word: "generous", pos: "tính từ", ipa: "/ˈdʒenərəs/", meaning: "hào phóng", example: "She is generous and always shares.", exampleVi: "Cô ấy hào phóng và luôn chia sẻ." },
      { word: "reliable", pos: "tính từ", ipa: "/rɪˈlaɪəbl/", meaning: "đáng tin cậy", example: "He is a reliable friend.", exampleVi: "Cậu ấy là một người bạn đáng tin cậy." },
      { word: "sociable", pos: "tính từ", ipa: "/ˈsəʊʃəbl/", meaning: "hòa đồng, dễ gần", example: "Nam is sociable and makes friends easily.", exampleVi: "Nam hòa đồng và dễ kết bạn." },
      { word: "curly", pos: "tính từ", ipa: "/ˈkɜːli/", meaning: "xoăn (tóc)", example: "She has short curly hair.", exampleVi: "Cô ấy có mái tóc xoăn ngắn." },
      { word: "chubby", pos: "tính từ", ipa: "/ˈtʃʌbi/", meaning: "mũm mĩm, bụ bẫm", example: "The baby has chubby cheeks.", exampleVi: "Em bé có đôi má phúng phính." },
      { word: "get on well with", pos: "cụm động từ", ipa: "/ɡet ɒn wel wɪð/", meaning: "hòa thuận với", example: "I get on well with my classmates.", exampleVi: "Tớ hòa thuận với các bạn cùng lớp." }
    ],
    grammar: [
      {
        title: "Phân biệt Hiện tại đơn (thói quen) vs Hiện tại tiếp diễn (đang diễn ra / kế hoạch)",
        explanation: "- Hiện tại đơn: every day, usually, always, often.\n- Hiện tại tiếp diễn: now, at the moment, Look!, Listen!, hoặc lịch hẹn cụ thể (tonight, this Saturday).",
        formula: "Thói quen: V/Vs  |  Đang xảy ra: am/is/are + V-ing",
        examples: ["She usually wears a uniform, but today she is wearing a T-shirt."],
        mistakeWarning: "Cẩn thận các động từ không chia tiếp diễn: 'know, like, love, hate, want, need, understand'."
      },
      {
        title: "Viết lại câu: 'S + have/has + [adj] + [N]' <-> 'S's + [N] + is/are + [adj]'",
        explanation: "She has long hair. = Her hair is long.",
        formula: "She has big eyes. = Her eyes are big.",
        examples: ["Nam has short black hair. = Nam's hair is short and black."],
        mistakeWarning: "Chú ý chia 'is' (với hair - không đếm được) và 'are' (với eyes - số nhiều)!"
      }
    ],
    practice: [
      { id: "g6_adv_u3_q1", type: "mcq", prompt: "[KET] Every day, Lan _____ to school by bike, but today she _____ to school.", options: ["goes / walks", "goes / is walking", "is going / walks", "go / is walking"], answer: "goes / is walking", explanation: "Vế 1 có 'Every day' (Hiện tại đơn: goes); vế 2 có 'today' chỉ hành động khác thường ngày đang diễn ra (Hiện tại tiếp diễn: is walking)." },
      { id: "g6_adv_u3_q2", type: "mcq", prompt: "[Tìm lỗi sai] 'I am knowing the answer to this question now.'", options: ["am knowing", "answer", "to", "now"], answer: "am knowing", explanation: "'know' là động từ chỉ nhận thức, không chia thì tiếp diễn -> sửa thành 'know'." },
      { id: "g6_adv_u3_q3", type: "fill", prompt: "[Viết lại câu] Mai has long straight hair. -> Mai's hair _____.", answer: "is long and straight", acceptableAnswers: ["is long and straight", "Mai's hair is long and straight"], explanation: "'hair' không đếm được nên dùng 'is', nối 2 tính từ bằng 'and'." },
      { id: "g6_adv_u3_q4", type: "mcq", prompt: "Người bạn luôn giữ lời hứa và bạn có thể tin tưởng được gọi là:", options: ["talkative", "reliable", "shy", "chubby"], answer: "reliable", explanation: "'reliable' là đáng tin cậy." },
      { id: "g6_adv_u3_q5", type: "fill", prompt: "Hoàn thành câu: He is very _____ and loves talking to everyone. (hòa đồng)", answer: "sociable", explanation: "'sociable' là hòa đồng." }
    ]
  },
  {
    id: "unit4",
    title: "Unit 4 (Nâng cao): KET - Phát âm /ɪ/ vs /iː/ & So sánh hơn nâng cao",
    description: "Phân biệt âm /ɪ/ (live, noisy) và /iː/ (cheap, peaceful), cấu trúc so sánh hơn nhấn mạnh và tìm lỗi sai.",
    vocab: [
      { word: "peaceful", pos: "tính từ", ipa: "/ˈpiːsfl/", meaning: "yên bình", example: "The village is more peaceful than the city.", exampleVi: "Ngôi làng yên bình hơn thành phố." },
      { word: "polluted", pos: "tính từ", ipa: "/pəˈluːtɪd/", meaning: "bị ô nhiễm", example: "The air in big cities is polluted.", exampleVi: "Không khí ở các thành phố lớn bị ô nhiễm." },
      { word: "historic", pos: "tính từ", ipa: "/hɪˈstɒrɪk/", meaning: "có tính lịch sử, cổ kính", example: "Hue is a historic city.", exampleVi: "Huế là một thành phố cổ kính." },
      { word: "modern", pos: "tính từ", ipa: "/ˈmɒdn/", meaning: "hiện đại", example: "This shopping mall is very modern.", exampleVi: "Trung tâm mua sắm này rất hiện đại." },
      { word: "intersection", pos: "danh từ", ipa: "/ˌɪntəˈsekʃn/", meaning: "giao lộ, ngã tư", example: "Turn left at the next intersection.", exampleVi: "Rẽ trái ở giao lộ tiếp theo." },
      { word: "inconvenient", pos: "tính từ", ipa: "/ˌɪnkənˈviːniənt/", meaning: "bất tiện", example: "Living far from the bus stop is inconvenient.", exampleVi: "Sống xa trạm xe buýt rất bất tiện." }
    ],
    grammar: [
      {
        title: "Phát âm /ɪ/ (i ngắn) và /iː/ (i dài)",
        explanation: "- /ɪ/: live, city, historic, village, noisy, busy.\n- /iː/: cheap, peaceful, street, clean, green, convenient.",
        formula: "/ɪ/: city, historic, noisy | /iː/: cheap, peaceful, street",
        examples: ["peaceful (/ˈpiːsfl/) vs. historic (/hɪˈstɒrɪk/)"],
        mistakeWarning: "Chú ý chữ 'y' cuối từ 'noisy, busy, city' đọc là /i/ hoặc /ɪ/, không kéo dài như /iː/."
      },
      {
        title: "Viết lại câu So sánh hơn ngược nghĩa (A đắt hơn B <-> B rẻ hơn A)",
        explanation: "This house is bigger than that house. = That house is smaller than this house.",
        formula: "A + is + more expensive + than + B. <--> B + is + cheaper + than + A.",
        examples: ["The city is noisier than the town. = The town is quieter than the city."],
        mistakeWarning: "Đừng quên đổi vị trí A và B khi dùng tính từ trái nghĩa!"
      }
    ],
    practice: [
      { id: "g6_adv_u4_q1", type: "mcq", prompt: "[Phát âm] Chọn từ có phần gạch chân phát âm khác với các từ còn lại:", options: ["ch[ea]p", "p[ea]ceful", "cl[ea]n", "h[e]avy"], answer: "h[e]avy", explanation: "cheap, peaceful, clean có 'ea' đọc là /iː/; còn 'heavy' đọc là /e/." },
      { id: "g6_adv_u4_q2", type: "mcq", prompt: "[KET] The air in the countryside is much _____ than in the city.", options: ["fresh", "fresher", "more fresh", "freshest"], answer: "fresher", explanation: "'fresh' là tính từ ngắn (1 âm tiết) -> so sánh hơn là 'fresher' (có 'much' đứng trước để nhấn mạnh)." },
      { id: "g6_adv_u4_q3", type: "fill", prompt: "[Viết lại câu] The town is quieter than the city. -> The city is _____ the town.", answer: "noisier than", explanation: "Trái nghĩa với 'quieter' là 'noisier'." },
      { id: "g6_adv_u4_q4", type: "mcq", prompt: "[Tìm lỗi sai] 'My house is more nearer to the school than yours.'", options: ["My house", "more nearer", "to", "than"], answer: "more nearer", explanation: "'near' là tính từ ngắn nên chỉ dùng 'nearer', không dùng 'more nearer'." },
      { id: "g6_adv_u4_q5", type: "fill", prompt: "Hoàn thành câu: Smoke from factories makes the air _____. (bị ô nhiễm)", answer: "polluted", explanation: "'polluted' là bị ô nhiễm." }
    ]
  },
  {
    id: "unit5",
    title: "Unit 5 (Nâng cao): KET - Phát âm /t/ vs /d/ & Quantifiers (a few / a little)",
    description: "Phân biệt 'a few' vs 'a little', phát âm /t/ vs /d/ và cấu trúc lời khuyên / bắt buộc.",
    vocab: [
      { word: "landscape", pos: "danh từ", ipa: "/ˈlændskeɪp/", meaning: "phong cảnh thiên nhiên", example: "Ha Long Bay has a breathtaking landscape.", exampleVi: "Vịnh Hạ Long có phong cảnh ngoạn mục." },
      { word: "waterfall", pos: "danh từ", ipa: "/ˈwɔːtəfɔːl/", meaning: "thác nước", example: "Ban Gioc is a famous waterfall.", exampleVi: "Bản Giốc là một thác nước nổi tiếng." },
      { word: "valley", pos: "danh từ", ipa: "/ˈvæli/", meaning: "thung lũng", example: "Mai Chau is a peaceful valley.", exampleVi: "Mai Châu là một thung lũng yên bình." },
      { word: "essential", pos: "tính từ", ipa: "/ɪˈsenʃl/", meaning: "thiết yếu, cần thiết", example: "Water is essential for a hiking trip.", exampleVi: "Nước là thứ thiết yếu cho chuyến đi bộ đường dài." },
      { word: "litter", pos: "động từ / danh từ", ipa: "/ˈlɪtə(r)/", meaning: "xả rác / rác vụn", example: "Visitors mustn't litter here.", exampleVi: "Du khách không được xả rác ở đây." },
      { word: "attract", pos: "động từ", ipa: "/əˈtrækt/", meaning: "thu hút", example: "Phu Quoc attracts millions of tourists.", exampleVi: "Phú Quốc thu hút hàng triệu du khách." }
    ],
    grammar: [
      {
        title: "Phân biệt 'a few' (một vài) và 'a little' (một chút)",
        explanation: "- 'a few' + danh từ ĐẾM ĐƯỢC số nhiều (a few islands, a few plasters).\n- 'a little' + danh từ KHÔNG ĐẾM ĐƯỢC (a little water, a little suncream).",
        formula: "a few + [N đếm được số nhiều]  |  a little + [N không đếm được]",
        examples: ["We only have a little water left.", "There are a few caves in this area."],
        mistakeWarning: "Đề KET hay bẫy với 'luggage, information, advice, water, money' -> tất cả đều KHÔNG đếm được nên phải dùng 'a little'!"
      },
      {
        title: "Phân biệt 'desert' (sa mạc) và 'dessert' (món tráng miệng)",
        explanation: "1 chữ 's': desert (/ˈdezət/ - sa mạc). 2 chữ 's': dessert (/dɪˈzɜːt/ - món tráng miệng).",
        formula: "desert (sa mạc) | dessert (tráng miệng)",
        examples: ["Gobi is a large desert in Asia."],
        mistakeWarning: "Đừng viết thừa hoặc thiếu chữ 's' làm đổi nghĩa hoàn toàn!"
      }
    ],
    practice: [
      { id: "g6_adv_u5_q1", type: "mcq", prompt: "[KET] We only have _____ time before the bus leaves. Hurry up!", options: ["a few", "many", "a little", "few"], answer: "a little", explanation: "'time' (thời gian) là danh từ không đếm được nên dùng 'a little'." },
      { id: "g6_adv_u5_q2", type: "mcq", prompt: "[Phát âm] Chọn từ có chữ cái đầu phát âm khác với các từ còn lại:", options: ["[d]esert", "[d]eep", "[t]ourist", "[d]anger"], answer: "[t]ourist", explanation: "'tourist' bắt đầu bằng âm /t/, các từ còn lại bắt đầu bằng âm /d/." },
      { id: "g6_adv_u5_q3", type: "fill", prompt: "Điền 'a few' hoặc 'a little': I need _____ plasters for my hiking trip.", answer: "a few", explanation: "'plasters' là danh từ đếm được số nhiều -> dùng 'a few'." },
      { id: "g6_adv_u5_q4", type: "mcq", prompt: "[Tìm lỗi sai] 'You mustn't to pick flowers in the botanical garden.'", options: ["mustn't", "to pick", "in", "garden"], answer: "to pick", explanation: "Sau động từ khuyết thiếu 'mustn't' dùng động từ nguyên mẫu không 'to' -> sửa thành 'pick'." },
      { id: "g6_adv_u5_q5", type: "fill", prompt: "Hoàn thành câu: Ha Long Bay _____ thousands of visitors every day. (thu hút)", answer: "attracts", explanation: "'Ha Long Bay' số ít -> 'attracts'." }
    ]
  },
  {
    id: "unit6",
    title: "Unit 6 (Nâng cao): KET - Phát âm /s/ vs /ʃ/ & 'should / shouldn't' + Quantifiers",
    description: "Phân biệt âm /s/ (spring, blossom) và /ʃ/ (wish, shopping, special), dùng 'should / shouldn't' và câu giao tiếp ngày Tết.",
    vocab: [
      { word: "blossom", pos: "danh từ", ipa: "/ˈblɒsəm/", meaning: "hoa (cây ăn quả, đào, mai)", example: "Peach blossoms are a symbol of Tet in the North.", exampleVi: "Hoa đào là biểu tượng Tết ở miền Bắc." },
      { word: "envelope", pos: "danh từ", ipa: "/ˈenvələʊp/", meaning: "phong bì (lì xì)", example: "Children receive red envelopes at Tet.", exampleVi: "Trẻ em nhận phong bao lì xì đỏ dịp Tết." },
      { word: "midnight", pos: "danh từ", ipa: "/ˈmɪdnaɪt/", meaning: "nửa đêm (12 giờ đêm)", example: "We watch fireworks at midnight.", exampleVi: "Chúng tớ xem pháo hoa lúc nửa đêm." },
      { word: "bad luck", pos: "cụm danh từ", ipa: "/bæd lʌk/", meaning: "vận xui, điều không may", example: "People sweep away bad luck before Tet.", exampleVi: "Mọi người quét đi vận xui trước Tết." },
      { word: "special", pos: "tính từ", ipa: "/ˈspeʃl/", meaning: "đặc biệt", example: "Banh chung is a special Tet food.", exampleVi: "Bánh chưng là món ăn đặc biệt ngày Tết." },
      { word: "cheer", pos: "động từ", ipa: "/tʃɪə(r)/", meaning: "reo hò, cổ vũ", example: "People cheer when the fireworks start.", exampleVi: "Mọi người reo hò khi pháo hoa bắt đầu." }
    ],
    grammar: [
      {
        title: "Phát âm /s/ và /ʃ/ (s nặng)",
        explanation: "- /s/: spring, blossom, celebrate, rice, special (chữ s đầu).\n- /ʃ/: wish, shopping, rubbish, special (chữ ci -> /ʃ/), sugar (/ˈʃʊɡə/).",
        formula: "/s/: spring, blossom | /ʃ/: wish, shopping, special (-ci-), sugar",
        examples: ["wish (/wɪʃ/) vs. blossom (/ˈblɒsəm/)"],
        mistakeWarning: "Chú ý từ 'sugar' (đường) viết bằng 's' nhưng đọc là /ʃ/ (/ˈʃʊɡə/), và 'special' có 'ci' đọc là /ʃ/!"
      },
      {
        title: "Viết lại câu lời khuyên: 'It's a good idea to V' <-> 'You should V'",
        explanation: "It's a good idea to clean the house. = You should clean the house.",
        formula: "It's not good to V = You shouldn't V.",
        examples: ["It's not good to eat too much candy. = You shouldn't eat too much candy."],
        mistakeWarning: "Không nhầm 'should' (nên - khuyên bảo) với 'must' (phải - bắt buộc)."
      }
    ],
    practice: [
      { id: "g6_adv_u6_q1", type: "mcq", prompt: "[Phát âm] Chọn từ có chữ 's' hoặc 'sh' phát âm là /ʃ/:", options: ["[s]pring", "blo[ss]om", "[s]ugar", "[s]pecial (chữ s đầu)"], answer: "[s]ugar", explanation: "'sugar' đọc là /ˈʃʊɡə(r)/ với âm đầu /ʃ/." },
      { id: "g6_adv_u6_q2", type: "mcq", prompt: "[KET] We watch fireworks _____ midnight on New Year's Eve.", options: ["in", "on", "at", "for"], answer: "at", explanation: "Với 'midnight' và 'noon' dùng giới từ 'at'." },
      { id: "g6_adv_u6_q3", type: "fill", prompt: "[Viết lại câu] It's a good idea to help your parents clean the house. -> You _____ help your parents clean the house.", answer: "should", explanation: "'It's a good idea to...' đồng nghĩa với 'You should...'." },
      { id: "g6_adv_u6_q4", type: "mcq", prompt: "[Tìm lỗi sai] 'Would you like any lucky money, little boy?'", options: ["Would", "like", "any", "little"], answer: "any", explanation: "Trong câu mời/đề nghị lịch sự ('Would you like...?') phải dùng 'some', không dùng 'any'." },
      { id: "g6_adv_u6_q5", type: "fill", prompt: "Hoàn thành câu: Children love receiving red _____ at Tet. (phong bì - số nhiều)", answer: "envelopes", explanation: "'envelopes' là những chiếc phong bì." }
    ]
  }
);

// === ĐỢT 2: LỚP 6 - UNIT 7 ĐẾN UNIT 12 ===
window.ENGLISH_DATA[6].global.units.push(
  {
    id: "unit7",
    title: "Unit 7: Television",
    description: "Các chương trình truyền hình (animated film, comedy, game show), Từ để hỏi Wh- và Liên từ (and, but, so).",
    vocab: [
      { word: "animated film", pos: "cụm danh từ", ipa: "/ˈænɪmeɪtɪd fɪlm/", meaning: "phim hoạt hình", example: "Children love watching animated films.", exampleVi: "Trẻ em thích xem phim hoạt hình." },
      { word: "comedy", pos: "danh từ", ipa: "/ˈkɒmədi/", meaning: "phim hài", example: "That comedy made us laugh.", exampleVi: "Bộ phim hài đó làm chúng tớ cười." },
      { word: "channel", pos: "danh từ", ipa: "/ˈtʃænl/", meaning: "kênh truyền hình", example: "What channel is it on?", exampleVi: "Nó chiếu trên kênh nào vậy?" },
      { word: "viewer", pos: "danh từ", ipa: "/ˈvjuːə(r)/", meaning: "khán giả xem truyền hình", example: "The programme attracts millions of viewers.", exampleVi: "Chương trình thu hút hàng triệu khán giả." },
      { word: "educational", pos: "tính từ", ipa: "/ˌedʒuˈkeɪʃənl/", meaning: "mang tính giáo dục", example: "Animal programmes are very educational.", exampleVi: "Các chương trình động vật rất mang tính giáo dục." },
      { word: "character", pos: "danh từ", ipa: "/ˈkærəktə(r)/", meaning: "nhân vật", example: "Who is your favourite cartoon character?", exampleVi: "Nhân vật hoạt hình yêu thích của bạn là ai?" }
    ],
    grammar: [
      {
        title: "Liên từ ghép câu: 'and' (và), 'but' (nhưng), 'so' (vì vậy)",
        explanation: "- 'and': nối 2 ý bổ sung cho nhau.\n- 'but': nối 2 ý trái ngược nhau.\n- 'so': chỉ kết quả (nên / vì vậy).",
        formula: "Mệnh đề 1 + , and / but / so + Mệnh đề 2.",
        examples: ["I like comedies, but my sister likes animated films.", "It's raining, so we stay at home and watch TV."],
        mistakeWarning: "Không nhầm 'so' (vì vậy - đứng trước kết quả) với 'because' (bởi vì - đứng trước nguyên nhân)!"
      },
      {
        title: "Từ để hỏi Wh- (Wh-questions)",
        explanation: "What (cái gì), Who (ai), Where (ở đâu), When (khi nào), Why (tại sao), How often (bao lâu một lần), How many (bao nhiêu).",
        formula: "Wh-word + [do/does/is/are/can] + S + V...?",
        examples: ["How often do you watch TV? - Every evening."],
        mistakeWarning: "Không quên trợ động từ 'do/does' trước động từ thường trong câu hỏi Wh-!"
      }
    ],
    practice: [
      { id: "g6_gs_u7_q1", type: "mcq", prompt: "The film was very funny, _____ we laughed a lot.", options: ["but", "so", "because", "although"], answer: "so", explanation: "Vế 1 là nguyên nhân ('phim rất hài'), vế 2 là kết quả ('chúng tôi cười nhiều') -> dùng 'so' (vì vậy)." },
      { id: "g6_gs_u7_q2", type: "mcq", prompt: "_____ do you watch the English programme? — Three times a week.", options: ["How many", "How much", "How often", "What time"], answer: "How often", explanation: "Trả lời bằng tần suất ('Three times a week') -> hỏi bằng 'How often'." },
      { id: "g6_gs_u7_q3", type: "fill", prompt: "Điền từ có nghĩa là 'phim hài': c_m_dy (gõ cả từ)", answer: "comedy", explanation: "'comedy' là phim hài." },
      { id: "g6_gs_u7_q4", type: "mcq", prompt: "I like watching cartoons, _____ my brother prefers sports.", options: ["so", "and", "but", "because"], answer: "but", explanation: "Hai sở thích khác nhau/đối lập -> dùng 'but' (nhưng)." },
      { id: "g6_gs_u7_q5", type: "fill", prompt: "Hoàn thành câu: What _____ is the music show on? - VTV3. (kênh)", answer: "channel", explanation: "'channel' là kênh truyền hình." }
    ]
  },
  {
    id: "unit8",
    title: "Unit 8: Sports and Games",
    description: "Dụng cụ thể thao (racket, goggles, skateboard), thì Quá khứ đơn (Past Simple) và Câu mệnh lệnh (Imperatives).",
    vocab: [
      { word: "goggles", pos: "danh từ số nhiều", ipa: "/ˈɡɒɡlz/", meaning: "kính bơi", example: "Wear goggles when you go swimming.", exampleVi: "Hãy đeo kính bơi khi đi bơi." },
      { word: "racket", pos: "danh từ", ipa: "/ˈrækɪt/", meaning: "cái vợt (cầu lông, tennis)", example: "I bought a new badminton racket.", exampleVi: "Tớ đã mua một cây vợt cầu lông mới." },
      { word: "karate", pos: "danh từ", ipa: "/kəˈrɑːti/", meaning: "võ ka-ra-te", example: "He does karate twice a week.", exampleVi: "Cậu ấy tập võ ka-ra-te hai lần một tuần." },
      { word: "aerobics", pos: "danh từ", ipa: "/eəˈrəʊbɪks/", meaning: "thể dục nhịp điệu", example: "My mum does aerobics every morning.", exampleVi: "Mẹ tớ tập thể dục nhịp điệu mỗi sáng." },
      { word: "marathon", pos: "danh từ", ipa: "/ˈmærəθən/", meaning: "cuộc chạy đua ma-ra-tông", example: "She ran in a marathon last Sunday.", exampleVi: "Cô ấy đã chạy ma-ra-tông Chủ nhật trước." },
      { word: "fit", pos: "tính từ", ipa: "/fɪt/", meaning: "khỏe mạnh, cân đối", example: "Playing sports helps us keep fit.", exampleVi: "Chơi thể thao giúp chúng ta giữ dáng khỏe mạnh." }
    ],
    grammar: [
      {
        title: "Thì Quá khứ đơn (Past Simple) với động từ thường & tobe",
        explanation: "Diễn tả hành động đã xảy ra và kết thúc trong quá khứ (yesterday, last week, ago, in 2020).\n- (+) S + V-ed / V2 (cột 2).\n- (-) S + didn't + V(nguyên mẫu).\n- (?) Did + S + V(nguyên mẫu)?",
        formula: "(+) S + V-ed / V2  |  (-) S + didn't + V  |  (?) Did + S + V?",
        examples: ["I played badminton yesterday.", "Did you watch the match last night? - Yes, I did."],
        mistakeWarning: "Không chia V-ed/V2 sau 'didn't' hoặc 'Did'! (Viết 'Did you played?' -> SAI!)."
      },
      {
        title: "Câu mệnh lệnh (Imperatives): Khẳng định & Phủ định",
        explanation: "- Khẳng định: V(nguyên mẫu) + ... (Cheering loudly! / Wear your goggles!).\n- Phủ định (cấm/khuyên đừng): Don't + V(nguyên mẫu) + ... (Don't swim alone!).",
        formula: "V(nguyên mẫu)...  |  Don't + V(nguyên mẫu)...",
        examples: ["Don't forget your racket!"],
        mistakeWarning: "Không thêm chủ ngữ 'You' ở đầu câu mệnh lệnh cơ bản."
      }
    ],
    practice: [
      { id: "g6_gs_u8_q1", type: "mcq", prompt: "Chọn đáp án đúng: _____ your helmet when you ride a motorbike.", options: ["Wearing", "Wears", "Wear", "To wear"], answer: "Wear", explanation: "Câu mệnh lệnh bắt đầu bằng động từ nguyên mẫu 'Wear'." },
      { id: "g6_gs_u8_q2", type: "mcq", prompt: "Last Sunday, our school team _____ the football match 3-1.", options: ["win", "won", "wins", "winning"], answer: "won", explanation: "'Last Sunday' là quá khứ đơn -> quá khứ của 'win' là 'won'." },
      { id: "g6_gs_u8_q3", type: "fill", prompt: "Điền từ có nghĩa là 'kính bơi' (số nhiều): g_ggl_s (gõ cả từ)", answer: "goggles", explanation: "'goggles' là kính bơi." },
      { id: "g6_gs_u8_q4", type: "mcq", prompt: "Động từ nào đi với 'aerobics' và 'karate'?", options: ["play", "do", "go", "have"], answer: "do", explanation: "Các môn võ và thể dục không bóng đi với 'do' (do aerobics, do karate)." },
      { id: "g6_gs_u8_q5", type: "fill", prompt: "Hoàn thành câu mệnh lệnh phủ định: _____ litter in the stadium! (Đừng)", answer: "Don't", acceptableAnswers: ["Don't", "Do not"], explanation: "Câu mệnh lệnh phủ định dùng 'Don't + V(nguyên mẫu)'." }
    ]
  },
  {
    id: "unit9",
    title: "Unit 9: Cities of the World",
    description: "Các thành phố nổi tiếng, tính từ miêu tả thành phố và Đại từ sở hữu (mine, yours, his, hers, ours, theirs).",
    vocab: [
      { word: "landmark", pos: "danh từ", ipa: "/ˈlændmɑːk/", meaning: "địa danh, công trình nổi tiếng", example: "The Eiffel Tower is a famous landmark in Paris.", exampleVi: "Tháp Eiffel là một địa danh nổi tiếng ở Pa-ri." },
      { word: "palace", pos: "danh từ", ipa: "/ˈpælɪs/", meaning: "cung điện", example: "Buckingham Palace is in London.", exampleVi: "Cung điện Buckingham ở Luân Đôn." },
      { word: "floating market", pos: "cụm danh từ", ipa: "/ˈfləʊtɪŋ ˈmɑːkɪt/", meaning: "chợ nổi", example: "Cai Rang is a famous floating market.", exampleVi: "Cái Răng là một chợ nổi nổi tiếng." },
      { word: "stall", pos: "danh từ", ipa: "/stɔːl/", meaning: "quầy hàng", example: "There are many street food stalls.", exampleVi: "Có nhiều quầy đồ ăn đường phố." },
      { word: "helpful", pos: "tính từ", ipa: "/ˈhelpfl/", meaning: "hay giúp đỡ", example: "The people in this city are helpful.", exampleVi: "Người dân ở thành phố này rất hay giúp đỡ." },
      { word: "postcard", pos: "danh từ", ipa: "/ˈpəʊstkɑːd/", meaning: "bưu thiếp", example: "I sent a postcard from Sydney.", exampleVi: "Tớ đã gửi một tấm bưu thiếp từ Sydney." }
    ],
    grammar: [
      {
        title: "Tính từ sở hữu (my, your, our...) vs Đại từ sở hữu (mine, yours, ours...)",
        explanation: "- Tính từ sở hữu LUÔN đứng trước danh từ (my city, our school, their house).\n- Đại từ sở hữu đứng một mình thay thế cho [Tính từ sở hữu + Danh từ] (mine, yours, his, hers, ours, theirs).",
        formula: "my + N = mine | our + N = ours | your + N = yours | their + N = theirs",
        examples: ["This is our city. = This city is ours."],
        mistakeWarning: "Không thêm 's' vào 'mine' (KHÔNG viết 'mines') và không viết dấu nháy trên vào 'yours/ours/theirs'!"
      },
      {
        title: "Câu cảm thán với 'What': 'What a/an + (adj) + Danh từ!'",
        explanation: "Dùng để khen/chỉ sự ngạc nhiên: 'What a nice city!' (Thành phố đẹp quá!).",
        formula: "What + a/an + adj + [N số ít]!  |  What + adj + [N số nhiều / không đếm được]!",
        examples: ["What a lovely postcard!", "What nice weather!"],
        mistakeWarning: "Với danh từ không đếm được như 'weather' (thời tiết), KHÔNG dùng 'a' ('What nice weather!', không viết 'What a nice weather!')."
      }
    ],
    practice: [
      { id: "g6_gs_u9_q1", type: "mcq", prompt: "This is my map of London, and that one is _____.", options: ["your", "you", "yours", "your's"], answer: "yours", explanation: "Đứng cuối câu không có danh từ theo sau -> dùng đại từ sở hữu 'yours'." },
      { id: "g6_gs_u9_q2", type: "mcq", prompt: "Chọn câu cảm thán ĐÚNG:", options: ["What a nice weather!", "What nice weather!", "How nice weather!", "What weather nice!"], answer: "What nice weather!", explanation: "'weather' là danh từ không đếm được nên không dùng 'a'." },
      { id: "g6_gs_u9_q3", type: "fill", prompt: "Điền đại từ sở hữu của 'we': Ha Noi is our capital. It is _____.", answer: "ours", explanation: "Đại từ sở hữu của 'we' là 'ours'." },
      { id: "g6_gs_u9_q4", type: "mcq", prompt: "Nơi nào thuyền bè tụ họp bán trái cây trên sông ở miền Tây Việt Nam?", options: ["palace", "landmark", "floating market", "postcard"], answer: "floating market", explanation: "'floating market' là chợ nổi." },
      { id: "g6_gs_u9_q5", type: "fill", prompt: "Hoàn thành câu: She sent me a _____ from Paris. (bưu thiếp)", answer: "postcard", explanation: "'postcard' là tấm bưu thiếp." }
    ]
  },
  {
    id: "unit10",
    title: "Unit 10: Our Houses in the Future",
    description: "Nhà tương lai và thiết bị thông minh (hi-tech, solar energy, wireless TV), 'will' và 'might'.",
    vocab: [
      { word: "appliance", pos: "danh từ", ipa: "/əˈplaɪəns/", meaning: "thiết bị (gia dụng)", example: "Smart appliances will help us do housework.", exampleVi: "Các thiết bị thông minh sẽ giúp chúng ta làm việc nhà." },
      { word: "hi-tech", pos: "tính từ", ipa: "/ˌhaɪ ˈtek/", meaning: "công nghệ cao", example: "I will live in a hi-tech house.", exampleVi: "Tớ sẽ sống trong một ngôi nhà công nghệ cao." },
      { word: "solar energy", pos: "cụm danh từ", ipa: "/ˈsəʊlər ˈenədʒi/", meaning: "năng lượng mặt trời", example: "Our house will use solar energy.", exampleVi: "Nhà của chúng ta sẽ dùng năng lượng mặt trời." },
      { word: "wireless", pos: "tính từ", ipa: "/ˈwaɪələs/", meaning: "không dây", example: "We will have a wireless TV.", exampleVi: "Chúng ta sẽ có một chiếc TV không dây." },
      { word: "space", pos: "danh từ", ipa: "/speɪs/", meaning: "không gian / vũ trụ", example: "People might live in space.", exampleVi: "Con người có thể sẽ sống ngoài vũ trụ." },
      { word: "automatic", pos: "tính từ", ipa: "/ˌɔːtəˈmætɪk/", meaning: "tự động", example: "We might have an automatic dishwasher.", exampleVi: "Chúng ta có thể có máy rửa bát tự động." }
    ],
    grammar: [
      {
        title: "Phân biệt 'will' (chắc chắn hơn) và 'might' (có lẽ, có thể - chưa chắc)",
        explanation: "Cả 'will' và 'might' đều là động từ khuyết thiếu nên theo sau là V(nguyên mẫu).\n- 'will + V': Dự đoán khá chắc chắn.\n- 'might + V': Khả năng có thể xảy ra (50/50).",
        formula: "S + will / won't + V(nguyên mẫu). | S + might / might not + V(nguyên mẫu).",
        examples: ["Robots will clean our houses.", "We might have flying cars in the future."],
        mistakeWarning: "Không viết 'might to have' hay 'mights'! Sau 'might' luôn là V nguyên mẫu không 'to'."
      },
      {
        title: "Hỏi về nhà tương lai: 'Where will your future house be?'",
        explanation: "Trả lời: 'It'll be in the mountains / on the ocean / in space.'.",
        formula: "on the ocean (trên đại dương) | by the sea (bên bờ biển) | in space (ngoài vũ trụ)",
        examples: ["My future house will be by the sea."],
        mistakeWarning: "Chú ý: 'in space' KHÔNG có 'the'!"
      }
    ],
    practice: [
      { id: "g6_gs_u10_q1", type: "mcq", prompt: "In the future, robots _____ do all the housework for us.", options: ["will", "will to", "wills", "are will"], answer: "will", explanation: "Sau 'will' dùng động từ nguyên mẫu 'do'." },
      { id: "g6_gs_u10_q2", type: "mcq", prompt: "I'm not sure where we will live, but we _____ live on the Moon.", options: ["might", "might to", "mustn't", "did"], answer: "might", explanation: "Khi không chắc chắn ('I'm not sure'), dùng 'might' (có lẽ, có thể)." },
      { id: "g6_gs_u10_q3", type: "fill", prompt: "Điền từ có nghĩa là 'không dây': w_rel_ss (gõ cả từ)", answer: "wireless", explanation: "'wireless' là không dây." },
      { id: "g6_gs_u10_q4", type: "mcq", prompt: "Năng lượng lấy từ ánh sáng mặt trời gọi là:", options: ["hi-tech", "solar energy", "wireless", "appliance"], answer: "solar energy", explanation: "'solar energy' là năng lượng mặt trời." },
      { id: "g6_gs_u10_q5", type: "fill", prompt: "Hoàn thành câu: Smart _____ like washing machines make our lives easier. (thiết bị - số nhiều)", answer: "appliances", explanation: "'appliances' là các thiết bị gia dụng." }
    ]
  },
  {
    id: "unit11",
    title: "Unit 11: Our Greener World",
    description: "Bảo vệ môi trường (3Rs: reduce, reuse, recycle), Câu điều kiện loại 1 (First Conditional) và Mạo từ (a/an/the).",
    vocab: [
      { word: "reduce", pos: "động từ", ipa: "/rɪˈdjuːs/", meaning: "cắt giảm, giảm thiểu", example: "We should reduce plastic waste.", exampleVi: "Chúng ta nên giảm thiểu rác thải nhựa." },
      { word: "reuse", pos: "động từ", ipa: "/ˌriːˈjuːz/", meaning: "tái sử dụng", example: "You can reuse glass bottles.", exampleVi: "Bạn có thể tái sử dụng chai thủy tinh." },
      { word: "recycle", pos: "động từ", ipa: "/ˌriːˈsaɪkl/", meaning: "tái chế", example: "Let's recycle old paper and cans.", exampleVi: "Hãy tái chế giấy cũ và vỏ lon." },
      { word: "rubbish", pos: "danh từ", ipa: "/ˈrʌbɪʃ/", meaning: "rác thải", example: "Don't throw rubbish into the river.", exampleVi: "Đừng vứt rác xuống sông." },
      { word: "reusable", pos: "tính từ", ipa: "/ˌriːˈjuːzəbl/", meaning: "có thể tái sử dụng", example: "Use a reusable shopping bag.", exampleVi: "Hãy dùng túi mua sắm tái sử dụng được." },
      { word: "environment", pos: "danh từ", ipa: "/ɪnˈvaɪrənmənt/", meaning: "môi trường", example: "If we plant more trees, the environment will be greener.", exampleVi: "Nếu chúng ta trồng thêm cây, môi trường sẽ xanh hơn." }
    ],
    grammar: [
      {
        title: "Câu điều kiện loại 1 (First Conditional)",
        explanation: "Diễn tả điều kiện có thật có thể xảy ra ở hiện tại hoặc tương lai.\n- Mệnh đề 'If' (điều kiện): chia thì Hiện tại đơn (V / V-s/es).\n- Mệnh đề chính (kết quả): chia thì Tương lai đơn (will / won't + V).",
        formula: "If + S + V(hiện tại đơn), S + will / won't + V(nguyên mẫu).",
        examples: ["If we recycle more, we will help the Earth.", "If you turn off the lights, you will save energy."],
        mistakeWarning: "Lỗi sai kinh điển: Chia 'will' ngay trong mệnh đề 'If'! (Viết 'If we will plant trees...' -> SAI! Mệnh đề 'If' LUÔN chia Hiện tại đơn!)."
      },
      {
        title: "Mạo từ 'a / an / the'",
        explanation: "- 'a/an': dùng khi nhắc tới 1 vật lần đầu tiên (I have a reusable bag).\n- 'the': dùng khi nhắc lại vật đó lần 2, hoặc vật duy nhất (the Earth, the sun, the moon).",
        formula: "Lần 1: a/an | Lần 2 hoặc duy nhất: the",
        examples: ["I saw a bin. The bin was green."],
        mistakeWarning: "Luôn viết 'the Earth' (Trái Đất), 'the environment' (môi trường)."
      }
    ],
    practice: [
      { id: "g6_gs_u11_q1", type: "mcq", prompt: "If we _____ more trees, the air will be fresher.", options: ["will plant", "plant", "planted", "planting"], answer: "plant", explanation: "Trong câu điều kiện loại 1, mệnh đề 'If' chia thì Hiện tại đơn -> 'plant'." },
      { id: "g6_gs_u11_q2", type: "mcq", prompt: "If he uses a reusable bag, he _____ help the environment.", options: ["will", "does", "is", "did"], answer: "will", explanation: "Mệnh đề chính của câu điều kiện loại 1 dùng 'will + V'." },
      { id: "g6_gs_u11_q3", type: "fill", prompt: "Điền 1 động từ (3Rs) có nghĩa là 'tái chế': r_c_cle (gõ cả từ)", answer: "recycle", explanation: "'recycle' là tái chế." },
      { id: "g6_gs_u11_q4", type: "mcq", prompt: "Chọn mạo từ đúng: I bought a bottle of water. _____ bottle is made of glass.", options: ["A", "An", "The", "No article"], answer: "The", explanation: "Danh từ 'bottle' được nhắc lại lần thứ 2 (đã xác định) -> dùng 'The'." },
      { id: "g6_gs_u11_q5", type: "fill", prompt: "Hoàn thành câu: We should _____ plastic bags by bringing our own bags. (cắt giảm)", answer: "reduce", explanation: "'reduce' là cắt giảm." }
    ]
  },
  {
    id: "unit12",
    title: "Unit 12: Robots",
    description: "Khả năng của rô-bốt và So sánh nhất với tính từ ngắn (Superlative Adjectives).",
    vocab: [
      { word: "do the dishes", pos: "cụm động từ", ipa: "/duː ðə ˈdɪʃɪz/", meaning: "rửa bát đĩa", example: "Home robots can do the dishes.", exampleVi: "Rô-bốt gia đình có thể rửa bát đĩa." },
      { word: "iron clothes", pos: "cụm động từ", ipa: "/ˈaɪən kləʊðz/", meaning: "là / ủi quần áo", example: "This robot can iron clothes.", exampleVi: "Con rô-bốt này có thể là quần áo." },
      { word: "guard", pos: "động từ / danh từ", ipa: "/ɡɑːd/", meaning: "canh gác / bảo vệ", example: "Robots can guard the house at night.", exampleVi: "Rô-bốt có thể canh gác nhà vào ban đêm." },
      { word: "repair", pos: "động từ", ipa: "/rɪˈpeə(r)/", meaning: "sửa chữa", example: "Worker robots can repair broken machines.", exampleVi: "Rô-bốt công nhân có thể sửa máy móc hỏng." },
      { word: "pick fruit", pos: "cụm động từ", ipa: "/pɪk fruːt/", meaning: "hái trái cây", example: "Farmer robots can pick fruit.", exampleVi: "Rô-bốt nông dân có thể hái trái cây." },
      { word: "useful", pos: "tính từ", ipa: "/ˈjuːsfl/", meaning: "hữu ích", example: "Robots are very useful helpers.", exampleVi: "Rô-bốt là những trợ thủ rất hữu ích." }
    ],
    grammar: [
      {
        title: "So sánh nhất với tính từ ngắn (Superlatives)",
        explanation: "Dùng để so sánh 1 người/vật với cả nhóm (từ 3 trở lên).\n- Quy tắc: 'the + adj-est' (tallest, strongest, fastest).\n- Tận cùng là 'e' thêm '-st' (largest, nicest).\n- 1 nguyên âm + 1 phụ âm -> gấp đôi phụ âm (biggest, hottest).\n- Tận cùng là 'y' -> đổi thành '-iest' (heaviest, happiest).",
        formula: "S + be + the + [adj-est] + (in / of + nhóm).",
        examples: ["This is the smartest robot in the show.", "It is the heaviest robot of all."],
        mistakeWarning: "Không quên chữ 'the' trước tính từ so sánh nhất! Và nhớ 2 từ bất quy tắc: good -> the best, bad -> the worst."
      },
      {
        title: "Phát âm từ 'iron' (/ˈaɪən/)",
        explanation: "Từ 'iron' (là/ủi quần áo, sắt) có chữ 'r' bị câm trong Anh-Anh, đọc là /ˈaɪən/ (không đọc 'ai-rơn').",
        formula: "iron clothes -> /ˈaɪən kləʊðz/",
        examples: ["Home robots can iron clothes."],
        mistakeWarning: "Không nhầm 'repair' (sửa chữa) với 'prepare' (chuẩn bị)."
      }
    ],
    practice: [
      { id: "g6_gs_u12_q1", type: "mcq", prompt: "This is the _____ robot in the factory.", options: ["strong", "stronger", "strongest", "most strong"], answer: "strongest", explanation: "Có 'the' và phạm vi 'in the factory' -> dùng so sánh nhất 'strongest'." },
      { id: "g6_gs_u12_q2", type: "mcq", prompt: "Chọn câu đúng ngữ pháp:", options: ["He is the goodest robot.", "He is the best robot.", "He is best robot.", "He is the better robot."], answer: "He is the best robot.", explanation: "So sánh nhất của 'good' là 'the best'." },
      { id: "g6_gs_u12_q3", type: "fill", prompt: "Điền dạng so sánh nhất của 'heavy': This is the _____ robot of the three.", answer: "heaviest", explanation: "'heavy' đổi 'y' thành 'iest' -> 'heaviest'." },
      { id: "g6_gs_u12_q4", type: "mcq", prompt: "Động từ 'repair' có nghĩa là gì?", options: ["canh gác", "sửa chữa", "là quần áo", "hái quả"], answer: "sửa chữa", explanation: "'repair' nghĩa là sửa chữa." },
      { id: "g6_gs_u12_q5", type: "fill", prompt: "Hoàn thành câu: Worker robots can _____ our houses at night. (canh gác)", answer: "guard", explanation: "'guard' là canh gác, bảo vệ." }
    ]
  }
);

window.ENGLISH_DATA[6].advanced.units.push(
  {
    id: "unit7",
    title: "Unit 7 (Nâng cao): KET - Phát âm /θ/ vs /ð/ & Wh-questions + Conjunctions",
    description: "Phân biệt âm 'th' vô thanh (/θ/) và hữu thanh (/ð/), liên từ 'although' vs 'but' và bài tập chuẩn KET.",
    vocab: [
      { word: "documentary", pos: "danh từ", ipa: "/ˌdɒkjuˈmentri/", meaning: "phim tài liệu", example: "He prefers watching documentaries about nature.", exampleVi: "Cậu ấy thích xem phim tài liệu về thiên nhiên." },
      { word: "talent show", pos: "cụm danh từ", ipa: "/ˈtælənt ʃəʊ/", meaning: "chương trình tìm kiếm tài năng", example: "The talent show is broadcast live.", exampleVi: "Chương trình tài năng được phát sóng trực tiếp." },
      { word: "entertaining", pos: "tính từ", ipa: "/ˌentəˈteɪnɪŋ/", meaning: "mang tính giải trí, thú vị", example: "This game show is very entertaining.", exampleVi: "Trò chơi truyền hình này rất giải trí." },
      { word: "compete", pos: "động từ", ipa: "/kəmˈpiːt/", meaning: "thi đấu, cạnh tranh", example: "Ten teams compete in the quiz.", exampleVi: "Mười đội thi đấu trong cuộc thi đố vui." },
      { word: "audience", pos: "danh từ", ipa: "/ˈɔːdiəns/", meaning: "khán giả (tại trường quay)", example: "The audience clapped loudly.", exampleVi: "Khán giả vỗ tay rất lớn." },
      { word: "schedule", pos: "danh từ", ipa: "/ˈʃedjuːl/", meaning: "lịch phát sóng / lịch trình", example: "Check the TV schedule for tonight.", exampleVi: "Hãy kiểm tra lịch phát sóng TV tối nay." }
    ],
    grammar: [
      {
        title: "Phát âm cặp âm 'th': /θ/ (theatre, earth) vs /ð/ (there, brother)",
        explanation: "- /θ/ (vô thanh - không rung cổ): theatre, earth, think, thing, both, birthday.\n- /ð/ (hữu thanh - rung cổ): there, they, this, that, weather, brother, father.",
        formula: "/θ/: theatre, think, earth | /ð/: weather, brother, there",
        examples: ["theatre (/ˈθɪətə/) vs. weather (/ˈweðə/)"],
        mistakeWarning: "Đề thi THCS rất hay ra câu hỏi phát âm 4 từ có chữ 'th'!"
      },
      {
        title: "Không dùng 'Although' chung với 'but' trong cùng một câu!",
        explanation: "Although = Mặc dù. But = Nhưng. Trong tiếng Việt nói 'Mặc dù... nhưng...', nhưng tiếng Anh CHỈ dùng 1 trong 2 từ!",
        formula: "Although S1 + V1, S2 + V2. = S1 + V1, but S2 + V2.",
        examples: ["Although it's late, he is still watching TV. (KHÔNG thêm 'but'!)"],
        mistakeWarning: "Bẫy kinh điển tìm lỗi sai: thấy 'Although ... but ...' -> chắc chắn SAI ở 'but'!"
      }
    ],
    practice: [
      { id: "g6_adv_u7_q1", type: "mcq", prompt: "[Phát âm] Chọn từ có phần 'th' phát âm khác với các từ còn lại:", options: ["[th]eatre", "ear[th]", "[th]ink", "wea[th]er"], answer: "wea[th]er", explanation: "theatre, earth, think phát âm là /θ/; còn 'weather' phát âm là /ð/." },
      { id: "g6_adv_u7_q2", type: "mcq", prompt: "[Tìm lỗi sai] 'Although the documentary is long, but it is very educational.'", options: ["Although", "is", "but", "educational"], answer: "but", explanation: "Đã dùng 'Although' ở đầu câu thì không được dùng 'but' ở mệnh đề sau." },
      { id: "g6_adv_u7_q3", type: "fill", prompt: "Điền từ có nghĩa là 'phim tài liệu': d_c_ment_ry (gõ cả từ)", answer: "documentary", explanation: "'documentary' là phim tài liệu." },
      { id: "g6_adv_u7_q4", type: "mcq", prompt: "[KET] _____ do you prefer, comedies or game shows?", options: ["What", "Which", "Who", "How"], answer: "Which", explanation: "Khi có sự lựa chọn giới hạn ('comedies or game shows'), ta dùng 'Which'." },
      { id: "g6_adv_u7_q5", type: "fill", prompt: "Hoàn thành câu: The _____ clapped loudly after the performance. (khán giả)", answer: "audience", explanation: "'audience' là khán giả." }
    ]
  },
  {
    id: "unit8",
    title: "Unit 8 (Nâng cao): KET - Phát âm /e/ vs /æ/ & Past Simple Irregular Verbs",
    description: "Phân biệt âm /e/ (tennis, chess) và /æ/ (match, racket), động từ bất quy tắc và cấu trúc 'used to' / câu cảm thán.",
    vocab: [
      { word: "tournament", pos: "danh từ", ipa: "/ˈtʊənəmənt/", meaning: "giải đấu", example: "Our school held a football tournament.", exampleVi: "Trường chúng tớ đã tổ chức một giải đấu bóng đá." },
      { word: "champion", pos: "danh từ", ipa: "/ˈtʃæmpiən/", meaning: "nhà vô địch", example: "She became the national chess champion.", exampleVi: "Cô ấy trở thành nhà vô địch cờ vua quốc gia." },
      { word: "exhausted", pos: "tính từ", ipa: "/ɪɡˈzɔːstɪd/", meaning: "kiệt sức, mệt nhoài", example: "I felt exhausted after the marathon.", exampleVi: "Tớ cảm thấy kiệt sức sau cuộc chạy ma-ra-tông." },
      { word: "score", pos: "động từ / danh từ", ipa: "/skɔː(r)/", meaning: "ghi bàn / tỷ số", example: "He scored two goals in the match.", exampleVi: "Cậu ấy đã ghi hai bàn trong trận đấu." },
      { word: "equipment", pos: "danh từ không đếm được", ipa: "/ɪˈkwɪpmənt/", meaning: "trang thiết bị, dụng cụ", example: "We need sports equipment.", exampleVi: "Chúng ta cần dụng cụ thể thao." },
      { word: "achievement", pos: "danh từ", ipa: "/əˈtʃiːvmənt/", meaning: "thành tích, thành tựu", example: "Winning the gold medal is a great achievement.", exampleVi: "Giành huy chương vàng là một thành tích lớn." }
    ],
    grammar: [
      {
        title: "Phát âm /e/ (e) và /æ/ (a bẹt)",
        explanation: "- /e/: tennis, chess, exercise, contest, medal.\n- /æ/: match, racket, badminton, marathon, champion.",
        formula: "/e/: chess, tennis, medal | /æ/: match, racket, champion",
        examples: ["chess (/tʃes/) vs. match (/mætʃ/)"],
        mistakeWarning: "Chú ý từ 'any' (/ˈeni/) và 'many' (/ˈmeni/) viết là 'a' nhưng đọc là /e/!"
      },
      {
        title: "'equipment' là danh từ KHÔNG đếm được",
        explanation: "Không thêm 's' vào 'equipment' (KHÔNG viết 'equipments') và không dùng 'a/an'.",
        formula: "sports equipment (KHÔNG có s)",
        examples: ["The gym has modern equipment."],
        mistakeWarning: "Giống như 'furniture' và 'luggage', 'equipment' luôn chia số ít!"
      }
    ],
    practice: [
      { id: "g6_adv_u8_q1", type: "mcq", prompt: "[Phát âm] Chọn từ có phần gạch chân phát âm là /e/:", options: ["m[a]tch", "r[a]cket", "m[a]ny", "ch[a]mpion"], answer: "m[a]ny", explanation: "match, racket, champion phát âm là /æ/; riêng 'many' đọc là /ˈmeni/ (/e/)." },
      { id: "g6_adv_u8_q2", type: "mcq", prompt: "[Tìm lỗi sai] 'We bought some new sports equipments for the school club.'", options: ["bought", "some", "equipments", "club"], answer: "equipments", explanation: "'equipment' là danh từ không đếm được nên không thêm 's'." },
      { id: "g6_adv_u8_q3", type: "fill", prompt: "Chia động từ 'hold' (tổ chức) ở quá khứ: Our school _____ a sports festival last month.", answer: "held", explanation: "Quá khứ bất quy tắc của 'hold' là 'held'." },
      { id: "g6_adv_u8_q4", type: "mcq", prompt: "[KET] Who _____ the winning goal in yesterday's match?", options: ["score", "scored", "did score", "scoring"], answer: "scored", explanation: "Có 'yesterday's match' -> chia Quá khứ đơn 'scored'." },
      { id: "g6_adv_u8_q5", type: "fill", prompt: "Hoàn thành câu: After running 10 km, I was completely _____. (kiệt sức)", answer: "exhausted", explanation: "'exhausted' nghĩa là kiệt sức." }
    ]
  },
  {
    id: "unit9",
    title: "Unit 9 (Nâng cao): KET - Phát âm /əʊ/ vs /aʊ/ & Possessives + Exclamations",
    description: "Phân biệt nguyên âm đôi /əʊ/ (cold, postcard) và /aʊ/ (town, crowded), cấu trúc câu cảm thán 'How / What'.",
    vocab: [
      { word: "cosmopolitan", pos: "tính từ", ipa: "/ˌkɒzməˈpɒlɪtən/", meaning: "đa văn hóa, mang tính quốc tế", example: "London is a cosmopolitan city.", exampleVi: "Luân Đôn là một thành phố đa văn hóa." },
      { word: "destination", pos: "danh từ", ipa: "/ˌdestɪˈneɪʃn/", meaning: "điểm đến (du lịch)", example: "Da Nang is a popular tourist destination.", exampleVi: "Đà Nẵng là một điểm đến du lịch nổi tiếng." },
      { word: "architecture", pos: "danh từ", ipa: "/ˈɑːkɪtektʃə(r)/", meaning: "kiến trúc", example: "Paris is famous for its old architecture.", exampleVi: "Pa-ri nổi tiếng với kiến trúc cổ." },
      { word: "cuisine", pos: "danh từ", ipa: "/kwɪˈziːn/", meaning: "ẩm thực", example: "I love Vietnamese street cuisine.", exampleVi: "Tớ yêu ẩm thực đường phố Việt Nam." },
      { word: "historic", pos: "tính từ", ipa: "/hɪˈstɒrɪk/", meaning: "mang tính lịch sử", example: "We visited many historic sites.", exampleVi: "Chúng tớ đã thăm nhiều di tích lịch sử." },
      { word: "crowded", pos: "tính từ", ipa: "/ˈkraʊdɪd/", meaning: "đông đúc", example: "The night market is crowded with visitors.", exampleVi: "Chợ đêm đông nghịt du khách." }
    ],
    grammar: [
      {
        title: "Phát âm /əʊ/ và /aʊ/",
        explanation: "- /əʊ/: cold, old, snow, boat, postcard, go, floating.\n- /aʊ/: town, crowded, tower, house, fountain, around.",
        formula: "/əʊ/: postcard, boat, cold | /aʊ/: town, crowded, tower",
        examples: ["postcard (/ˈpəʊstkɑːd/) vs. crowded (/ˈkraʊdɪd/)"],
        mistakeWarning: "Chú ý chữ 'ow' có thể đọc là /əʊ/ (snow, know, show) hoặc /aʊ/ (town, cow, crowded)!"
      },
      {
        title: "So sánh 2 cấu trúc cảm thán: 'What...' và 'How...'",
        explanation: "- What + (a/an) + adj + Danh từ! (What a beautiful palace!)\n- How + adj + S + be! (How beautiful the palace is!)",
        formula: "What + (a/an) + adj + N! = How + adj + S + be!",
        examples: ["What a crowded city! = How crowded the city is!"],
        mistakeWarning: "Sau 'How' chỉ có tính từ + chủ ngữ + be (KHÔNG có 'a/an' sau 'How')."
      }
    ],
    practice: [
      { id: "g6_adv_u9_q1", type: "mcq", prompt: "[Phát âm] Chọn từ có phần gạch chân phát âm khác với các từ còn lại:", options: ["t[ow]n", "cr[ow]ded", "t[ow]er", "sn[ow]"], answer: "sn[ow]", explanation: "town, crowded, tower có 'ow' đọc là /aʊ/; còn 'snow' đọc là /əʊ/." },
      { id: "g6_adv_u9_q2", type: "mcq", prompt: "[KET] _____ exciting the floating market is!", options: ["What", "What an", "How", "How a"], answer: "How", explanation: "Cấu trúc 'How + adj + S + is!' -> dùng 'How'." },
      { id: "g6_adv_u9_q3", type: "fill", prompt: "Điền từ có nghĩa là 'ẩm thực': c_is_ne (gõ cả từ)", answer: "cuisine", explanation: "'cuisine' là ẩm thực." },
      { id: "g6_adv_u9_q4", type: "mcq", prompt: "Is this postcard yours or _____?", options: ["her", "hers", "she", "my"], answer: "hers", explanation: "Đứng cuối câu thay cho 'her postcard' -> dùng đại từ sở hữu 'hers'." },
      { id: "g6_adv_u9_q5", type: "fill", prompt: "Hoàn thành câu: Hoi An is a top tourist _____ in Vietnam. (điểm đến)", answer: "destination", explanation: "'destination' là điểm đến." }
    ]
  },
  {
    id: "unit10",
    title: "Unit 10 (Nâng cao): KET - Trọng âm từ 2 âm tiết & 'might' vs 'will'",
    description: "Quy tắc trọng âm từ 2 âm tiết, cấu trúc 'will probably' và từ vựng công nghệ tương lai chuẩn KET.",
    vocab: [
      { word: "smart home", pos: "cụm danh từ", ipa: "/smɑːt həʊm/", meaning: "nhà thông minh", example: "We can control a smart home by voice.", exampleVi: "Chúng ta có thể điều khiển nhà thông minh bằng giọng nói." },
      { word: "eco-friendly", pos: "tính từ", ipa: "/ˌiːkəʊ ˈfrendli/", meaning: "thân thiện với môi trường", example: "Solar panels are eco-friendly.", exampleVi: "Tấm pin mặt trời thân thiện với môi trường." },
      { word: "convenient", pos: "tính từ", ipa: "/kənˈviːniənt/", meaning: "tiện lợi", example: "Automatic machines are convenient.", exampleVi: "Máy móc tự động rất tiện lợi." },
      { word: "electricity", pos: "danh từ", ipa: "/ɪˌlekˈtrɪsəti/", meaning: "điện năng", example: "Solar panels produce electricity.", exampleVi: "Tấm pin mặt trời tạo ra điện." },
      { word: "skyscraper", pos: "danh từ", ipa: "/ˈskaɪskreɪpə(r)/", meaning: "tòa nhà chọc trời", example: "There will be more skyscrapers in cities.", exampleVi: "Sẽ có nhiều tòa nhà chọc trời hơn ở các thành phố." },
      { word: "control", pos: "động từ", ipa: "/kənˈtrəʊl/", meaning: "điều khiển", example: "You can control the lights with your phone.", exampleVi: "Bạn có thể điều khiển đèn bằng điện thoại." }
    ],
    grammar: [
      {
        title: "Quy tắc trọng âm cơ bản với từ 2 âm tiết",
        explanation: "- Danh từ & Tính từ 2 âm tiết: thường nhấn ÂM 1 (ro-bot, so-lar, wire-less, mo-dern).\n- Động từ 2 âm tiết: thường nhấn ÂM 2 (con-trol, re-pair, pro-tect, re-duce).",
        formula: "N/Adj (2 âm): âm 1 | Verb (2 âm): âm 2",
        examples: ["'wireless (âm 1) vs. con'trol (âm 2)"],
        mistakeWarning: "Ngoại lệ hay gặp: 'machine' (danh từ nhưng nhấn âm 2: /məˈʃiːn/)."
      },
      {
        title: "Vị trí của 'probably' (có lẽ) với 'will' và 'won't'",
        explanation: "- Câu khẳng định: will + probably + V (It will probably rain).\n- Câu phủ định: probably + won't + V (It probably won't rain).",
        formula: "will probably + V  |  probably won't + V",
        examples: ["People will probably live on Mars."],
        mistakeWarning: "Chú ý vị trí ngược nhau của 'probably' ở câu khẳng định và phủ định!"
      }
    ],
    practice: [
      { id: "g6_adv_u10_q1", type: "mcq", prompt: "[Trọng âm] Chọn từ có trọng âm rơi vào âm tiết thứ 2:", options: ["wireless", "solar", "robot", "control"], answer: "control", explanation: "wireless, solar, robot nhấn âm 1; 'control' (động từ 2 âm tiết) nhấn âm 2 (/kənˈtrəʊl/)." },
      { id: "g6_adv_u10_q2", type: "mcq", prompt: "[KET] Chọn vị trí đúng của 'probably':", options: ["They won't probably come.", "They probably won't come.", "They will come probably.", "They probably will not to come."], answer: "They probably won't come.", explanation: "Với 'won't', trạng từ 'probably' đứng TRƯỚC 'won't' -> 'probably won't'." },
      { id: "g6_adv_u10_q3", type: "fill", prompt: "Điền từ có nghĩa là 'tòa nhà chọc trời': sk_scr_per (gõ cả từ)", answer: "skyscraper", explanation: "'skyscraper' là tòa nhà chọc trời." },
      { id: "g6_adv_u10_q4", type: "mcq", prompt: "Tính từ 'eco-friendly' có nghĩa là gì?", options: ["tốn nhiều điện", "thân thiện với môi trường", "rất đắt tiền", "khó sử dụng"], answer: "thân thiện với môi trường", explanation: "'eco-friendly' là thân thiện với môi trường." },
      { id: "g6_adv_u10_q5", type: "fill", prompt: "Hoàn thành câu: Solar energy helps us save _____. (điện năng)", answer: "electricity", explanation: "'electricity' là điện năng." }
    ]
  },
  {
    id: "unit11",
    title: "Unit 11 (Nâng cao): KET - First Conditional ('If' vs 'Unless') & Articles",
    description: "Mở rộng Câu điều kiện loại 1 với 'unless' (= if not), viết lại câu và mạo từ với địa danh.",
    vocab: [
      { word: "deforestation", pos: "danh từ", ipa: "/ˌdiːˌfɒrɪˈsteɪʃn/", meaning: "nạn phá rừng", example: "Deforestation harms wild animals.", exampleVi: "Nạn phá rừng gây hại cho động vật hoang dã." },
      { word: "charity", pos: "danh từ", ipa: "/ˈtʃærəti/", meaning: "tổ chức từ thiện", example: "We donated old clothes to a charity.", exampleVi: "Chúng tớ đã quyên góp quần áo cũ cho tổ chức từ thiện." },
      { word: "swap", pos: "động từ", ipa: "/swɒp/", meaning: "trao đổi", example: "Students can swap old books at the fair.", exampleVi: "Học sinh có thể trao đổi sách cũ tại hội chợ." },
      { word: "container", pos: "danh từ", ipa: "/kənˈteɪnə(r)/", meaning: "hộp đựng, thùng chứa", example: "Use glass containers instead of plastic ones.", exampleVi: "Hãy dùng hộp thủy tinh thay cho hộp nhựa." },
      { word: "wrap", pos: "động từ", ipa: "/ræp/", meaning: "gói, bọc", example: "Wrap the food in banana leaves.", exampleVi: "Hãy gói thức ăn bằng lá chuối." },
      { word: "unless", pos: "liên từ", ipa: "/ənˈles/", meaning: "trừ khi (= nếu không)", example: "Unless we save water, we will lack it.", exampleVi: "Trừ khi chúng ta tiết kiệm nước, nếu không sẽ bị thiếu." }
    ],
    grammar: [
      {
        title: "Biến đổi 'If ... not' sang 'Unless' trong Câu điều kiện loại 1",
        explanation: "'Unless' = 'If ... not' (Nếu không / Trừ khi). Sau 'unless' dùng động từ khẳng định (KHÔNG dùng don't/doesn't!).",
        formula: "If you don't hurry, you will miss the bus. = Unless you hurry, you will miss the bus.",
        examples: ["Unless we recycle, there will be too much rubbish."],
        mistakeWarning: "Lỗi sai hay gặp: Viết 'Unless you don't hurry' -> SAI vì 'unless' đã mang nghĩa 'không' rồi!"
      },
      {
        title: "Âm 'w' câm trong 'wrap' (/ræp/)",
        explanation: "Cụm 'wr-' đứng đầu từ (wrap, write, wrong) thì chữ 'w' bị câm.",
        formula: "wrap -> /ræp/ | write -> /raɪt/",
        examples: ["Wrap the gift in recycled paper."],
        mistakeWarning: "Không đọc 'u-ráp'!"
      }
    ],
    practice: [
      { id: "g6_adv_u11_q1", type: "mcq", prompt: "[KET] _____ we protect the forests, wild animals will lose their homes.", options: ["If", "Unless", "Because", "So"], answer: "Unless", explanation: "Nghĩa câu: 'Nếu chúng ta KHÔNG bảo vệ rừng (Trừ khi bảo vệ rừng), động vật hoang dã sẽ mất nhà' -> dùng 'Unless'." },
      { id: "g6_adv_u11_q2", type: "mcq", prompt: "[Tìm lỗi sai] 'If she will reuse plastic bottles, she will save money.'", options: ["will reuse", "plastic", "will save", "money"], answer: "will reuse", explanation: "Mệnh đề 'If' của câu điều kiện loại 1 phải chia Hiện tại đơn -> sửa thành 'reuses'." },
      { id: "g6_adv_u11_q3", type: "fill", prompt: "[Viết lại câu] If you don't turn off the tap, you will waste water. -> Unless you _____, you will waste water.", answer: "turn off the tap", explanation: "Thay 'If ... don't' bằng 'Unless' và bỏ 'don't'." },
      { id: "g6_adv_u11_q4", type: "mcq", prompt: "Từ nào có chữ 'w' bị câm?", options: ["water", "waste", "wrap", "wood"], answer: "wrap", explanation: "'wrap' đọc là /ræp/, chữ 'w' bị câm." },
      { id: "g6_adv_u11_q5", type: "fill", prompt: "Hoàn thành câu: We can _____ old comics with our friends instead of buying new ones. (trao đổi)", answer: "swap", explanation: "'swap' nghĩa là trao đổi." }
    ]
  },
  {
    id: "unit12",
    title: "Unit 12 (Nâng cao): KET - 'be able to' & Superlative Review",
    description: "Cấu trúc 'be able to' (có thể - dùng cho tương lai 'will be able to') và tổng ôn So sánh hơn - So sánh nhất Lớp 6.",
    vocab: [
      { word: "be able to", pos: "cụm động từ", ipa: "/bi ˈeɪbl tuː/", meaning: "có thể (làm gì)", example: "Robots will be able to talk to us.", exampleVi: "Rô-bốt sẽ có thể nói chuyện với chúng ta." },
      { word: "emotion", pos: "danh từ", ipa: "/ɪˈməʊʃn/", meaning: "cảm xúc", example: "Can robots understand human emotions?", exampleVi: "Rô-bốt có thể hiểu cảm xúc con người không?" },
      { word: "planet", pos: "danh từ", ipa: "/ˈplænɪt/", meaning: "hành tinh", example: "Space robots can explore other planets.", exampleVi: "Rô-bốt vũ trụ có thể khám phá các hành tinh khác." },
      { word: "complicated", pos: "tính từ", ipa: "/ˈkɒmplɪkeɪtɪd/", meaning: "phức tạp", example: "This robot can solve complicated tasks.", exampleVi: "Con rô-bốt này có thể giải quyết các nhiệm vụ phức tạp." },
      { word: "medical", pos: "tính từ", ipa: "/ˈmedɪkl/", meaning: "thuộc về y tế", example: "Doctor robots help with medical care.", exampleVi: "Rô-bốt bác sĩ hỗ trợ chăm sóc y tế." },
      { word: "replace", pos: "động từ", ipa: "/rɪˈpleɪs/", meaning: "thay thế", example: "Will robots replace teachers?", exampleVi: "Rô-bốt có thay thế giáo viên không?" }
    ],
    grammar: [
      {
        title: "Không dùng 'will can'! Phải dùng 'will be able to + V'",
        explanation: "Vì 'can' không có dạng tương lai nên để nói 'sẽ có thể làm gì' trong tương lai, ta dùng 'will be able to + V(nguyên mẫu)'.",
        formula: "S + will be able to + V(nguyên mẫu).",
        examples: ["In 2050, robots will be able to guard our houses."],
        mistakeWarning: "Bẫy kinh điển KET: 'Robots will can fly.' -> SAI hoàn toàn! Phải là 'Robots will be able to fly.'."
      },
      {
        title: "Tổng ôn So sánh hơn vs So sánh nhất",
        explanation: "2 đối tượng (có 'than') -> So sánh hơn (faster than, more useful than).\nTừ 3 đối tượng trở lên (có 'the' + in/of) -> So sánh nhất (the fastest, the most useful).",
        formula: "than -> hơn | the ... in/of -> nhất",
        examples: ["This is the most complicated robot in the lab."],
        mistakeWarning: "Không dùng 'the' trong so sánh hơn và không dùng 'than' trong so sánh nhất."
      }
    ],
    practice: [
      { id: "g6_adv_u12_q1", type: "mcq", prompt: "[KET] In the future, home robots _____ cook meals and iron clothes.", options: ["will can", "will be able to", "are able", "can to"], answer: "will be able to", explanation: "Không dùng 'will can'; tương lai của 'can' là 'will be able to'." },
      { id: "g6_adv_u12_q2", type: "mcq", prompt: "[Tìm lỗi sai] 'This is the faster robot of the three models.'", options: ["This", "the faster", "of", "models"], answer: "the faster", explanation: "So sánh trong nhóm 3 mẫu ('of the three') phải dùng so sánh nhất 'the fastest'." },
      { id: "g6_adv_u12_q3", type: "fill", prompt: "Điền từ có nghĩa là 'thay thế': r_pl_ce (gõ cả từ)", answer: "replace", explanation: "'replace' nghĩa là thay thế." },
      { id: "g6_adv_u12_q4", type: "mcq", prompt: "Tính từ 'complicated' có nghĩa là gì?", options: ["đơn giản", "phức tạp", "nhanh nhẹn", "rẻ tiền"], answer: "phức tạp", explanation: "'complicated' là phức tạp." },
      { id: "g6_adv_u12_q5", type: "fill", prompt: "Hoàn thành câu: Space robots can explore distant _____. (hành tinh - số nhiều)", answer: "planets", explanation: "'planets' là các hành tinh." }
    ]
  }
);

// Role-play Dialogues for All 12 Units (Global Success Grade 6: Getting Started & Communication)
(function () {
  const dlgMap = {
    unit1: [
      {
        title: "Hội thoại 1 (Getting Started): Ngày đầu ở trường mới",
        turns: [
          { speaker: "Phong", role: "A", en: "Hi, Vy! Are you ready for our new school year?", vi: "Chào Vy! Bạn đã sẵn sàng cho năm học mới chưa?", ipa: "/haɪ viː ɑːr juː ˈredi fɔːr ˈaʊər njuː skuːl jɪər/" },
          { speaker: "Vy", role: "B", en: "Yes, I am! Look, I'm wearing my smart uniform and carrying a new calculator.", vi: "Rồi chứ! Nhìn nè, mình mặc đồng phục đẹp và mang máy tính bỏ túi mới.", ipa: "/jes aɪ æm lʊk aɪm ˈweərɪŋ maɪ smɑːt ˈjuːnɪfɔːm ænd ˈkæriɪŋ ə njuː ˈkælkjuleɪtər/" },
          { speaker: "Phong", role: "A", en: "Cool! Do you always have a compass and textbooks in your school bag?", vi: "Ngầu đấy! Bạn có luôn mang compa và sách giáo khoa trong cặp không?", ipa: "/kuːl duː juː ˈɔːlweɪz hæv ə ˈkʌmpəs ænd ˈtekstbʊks ɪn jɔːr skuːl bæɡ/" },
          { speaker: "Vy", role: "B", en: "Of course! By the way, that's Duy's new friend, Mi.", vi: "Tất nhiên rồi! Nhân tiện, kia là bạn mới của Duy, bạn Mi.", ipa: "/ɒv kɔːs baɪ ðə weɪ ðæts zuːiz njuː frend miː/" },
          { speaker: "Phong", role: "A", en: "Let's walk over and say hello to her!", vi: "Chúng mình cùng đi tới chào bạn ấy đi!", ipa: "/lets wɔːk ˈəʊvər ænd seɪ həˈləʊ tuː hɜːr/" },
          { speaker: "Vy", role: "B", en: "Great idea! She usually studies hard and likes English too.", vi: "Ý hay đấy! Bạn ấy thường học rất chăm và cũng thích tiếng Anh nữa.", ipa: "/ɡreɪt aɪˈdɪə ʃiː ˈjuːʒuəli ˈstʌdiz hɑːd ænd laɪks ˈɪŋɡlɪʃ tuː/" }
        ]
      },
      {
        title: "Hội thoại 2 (Communication): Giới thiệu trường & Thói quen học tập",
        turns: [
          { speaker: "Nick", role: "A", en: "Phong, what's your new school like? Is it a boarding school?", vi: "Phong ơi, trường mới của bạn thế nào? Có phải trường nội trú không?", ipa: "/fɒŋ wɒts jɔːr njuː skuːl laɪk ɪz ɪt ə ˈbɔːdɪŋ skuːl/" },
          { speaker: "Phong", role: "B", en: "No, it isn't. It's a big day school with a green playground.", vi: "Không phải đâu. Đó là trường bán trú lớn với sân chơi xanh mát.", ipa: "/nəʊ ɪt ˈɪznt ɪts ə bɪɡ deɪ skuːl wɪð ə ɡriːn ˈpleɪɡraʊnd/" },
          { speaker: "Nick", role: "A", en: "How do you often go to school?", vi: "Bạn thường đi học bằng gì?", ipa: "/haʊ duː juː ˈɒfn ɡəʊ tuː skuːl/" },
          { speaker: "Phong", role: "B", en: "I usually ride my bike with Duy, and I'm never late for class.", vi: "Mình thường đạp xe cùng Duy và mình không bao giờ đi học muộn.", ipa: "/aɪ ˈjuːʒuəli raɪd maɪ baɪk wɪð zuːi ænd aɪm ˈnevər leɪt fɔːr klɑːs/" },
          { speaker: "Nick", role: "A", en: "What subjects do you have on Mondays?", vi: "Thứ Hai bạn có những môn học nào?", ipa: "/wɒt ˈsʌbdʒɪkts duː juː hæv ɒn ˈmʌndeɪz/" },
          { speaker: "Phong", role: "B", en: "We have Maths, Science, and English. I love English!", vi: "Bọn mình có Toán, Khoa học và Tiếng Anh. Mình rất thích Tiếng Anh!", ipa: "/wiː hæv mæθs ˈsaɪəns ænd ˈɪŋɡlɪʃ aɪ lʌv ˈɪŋɡlɪʃ/" }
        ]
      }
    ],
    unit2: [
      {
        title: "Hội thoại 1 (Getting Started): Ngôi nhà của Mi",
        turns: [
          { speaker: "Nick", role: "A", en: "Your house is so lovely, Mi! Do you live in a town house?", vi: "Nhà bạn dễ thương quá Mi ơi! Bạn sống trong nhà phố phải không?", ipa: "/jɔːr haʊs ɪz səʊ ˈlʌvli miː duː juː lɪv ɪn ə taʊn haʊs/" },
          { speaker: "Mi", role: "B", en: "Yes, I do. My cousin's family lives in a country house.", vi: "Đúng rồi. Còn gia đình anh họ mình sống ở nhà nông thôn.", ipa: "/jes aɪ duː maɪ ˈkʌznz ˈfæməli lɪvz ɪn ə ˈkʌntri haʊs/" },
          { speaker: "Nick", role: "A", en: "How many rooms are there in Mi's house?", vi: "Nhà của Mi có bao nhiêu phòng vậy?", ipa: "/haʊ ˈmeni ruːmz ɑːr ðeər ɪn miːz haʊs/" },
          { speaker: "Mi", role: "B", en: "There are six rooms: a living room, a kitchen, two bedrooms, and two bathrooms.", vi: "Có sáu phòng: một phòng khách, một bếp, hai phòng ngủ và hai phòng tắm.", ipa: "/ðeər ɑːr sɪks ruːmz ə ˈlɪvɪŋ ruːm ə ˈkɪtʃɪn tuː ˈbedruːmz ænd tuː ˈbɑːθruːmz/" },
          { speaker: "Nick", role: "A", en: "Look! Where's your cat sleeping?", vi: "Nhìn kìa! Con mèo của bạn đang ngủ ở đâu thế?", ipa: "/lʊk weəz jɔːr kæt ˈsliːpɪŋ/" },
          { speaker: "Mi", role: "B", en: "It's sleeping under the sofa, right next to the bookshelf.", vi: "Nó đang ngủ dưới ghế sô-pha, ngay bên cạnh giá sách đấy.", ipa: "/ɪts ˈsliːpɪŋ ˈʌndər ðə ˈsəʊfə raɪt nekst tuː ðə ˈbʊkʃelf/" }
        ]
      },
      {
        title: "Hội thoại 2 (Communication): Sắp xếp đồ đạc trong phòng",
        turns: [
          { speaker: "Chau", role: "A", en: "What's inside your bedroom, Phong?", vi: "Trong phòng ngủ của bạn có gì thế Phong?", ipa: "/wɒts ˌɪnˈsaɪd jɔːr ˈbedruːm fɒŋ/" },
          { speaker: "Phong", role: "B", en: "There's a big bed, a desk, and a wooden chest of drawers.", vi: "Có một chiếc giường lớn, một bàn học và một tủ ngăn kéo bằng gỗ.", ipa: "/ðeəz ə bɪɡ bed ə desk ænd ə ˈwʊdn tʃest ɒv drɔːz/" },
          { speaker: "Chau", role: "A", en: "Is your computer on the desk or in front of the window?", vi: "Máy tính của bạn ở trên bàn hay trước cửa sổ?", ipa: "/ɪz jɔːr kəmˈpjuːtər ɒn ðə desk ɔːr ɪn frʌnt ɒv ðə ˈwɪndəʊ/" },
          { speaker: "Phong", role: "B", en: "It's on the desk, between the lamp and my pencil case.", vi: "Nó ở trên bàn, giữa chiếc đèn và hộp bút của mình.", ipa: "/ɪts ɒn ðə desk bɪˈtwiːn ðə læmp ænd maɪ ˈpensl keɪs/" },
          { speaker: "Chau", role: "A", en: "What about your kitchen? Do you have a dishwasher?", vi: "Thế còn nhà bếp thì sao? Nhà bạn có máy rửa bát không?", ipa: "/wɒt əˈbaʊt jɔːr ˈkɪtʃɪn duː juː hæv ə ˈdɪʃwɒʃər/" },
          { speaker: "Phong", role: "B", en: "Yes, the dishwasher is next to the cupboard!", vi: "Có chứ, máy rửa bát đặt ngay cạnh tủ chén bát!", ipa: "/jes ðə ˈdɪʃwɒʃər ɪz nekst tuː ðə ˈkʌbəd/" }
        ]
      }
    ],
    unit3: [
      {
        title: "Hội thoại 1 (Getting Started): Một buổi dã ngoại cùng bạn bè",
        turns: [
          { speaker: "Nam", role: "A", en: "Can you pass me the biscuits, please, Chau?", vi: "Bạn đưa giúp mình gói bánh quy nhé, Châu?", ipa: "/kæn juː pɑːs miː ðə ˈbɪskɪts pliːz tʃaʊ/" },
          { speaker: "Chau", role: "B", en: "Sure, here you are! Look, Mai and Minh are coming.", vi: "Chắc chắn rồi, của bạn đây! Nhìn kìa, Mai và Minh đang tới.", ipa: "/ʃʊər hɪər juː ɑːr lʊk maɪ ænd mɪŋ ɑːr ˈkʌmɪŋ/" },
          { speaker: "Nam", role: "A", en: "Let's invite them to join our picnic!", vi: "Chúng mình cùng mời hai bạn ấy tham gia buổi dã ngoại nhé!", ipa: "/lets ɪnˈvaɪt ðem tuː dʒɔɪn ˈaʊər ˈpɪknɪk/" },
          { speaker: "Chau", role: "B", en: "What are they doing right now?", vi: "Bây giờ hai bạn ấy đang làm gì thế?", ipa: "/wɒt ɑːr ðeɪ ˈduːɪŋ raɪt naʊ/" },
          { speaker: "Nam", role: "A", en: "They're carrying fruit and taking photos near the lake.", vi: "Họ đang mang trái cây và chụp ảnh gần bờ hồ.", ipa: "/ðeər ˈkæriɪŋ fruːt ænd ˈteɪkɪŋ ˈfəʊtəʊz nɪər ðə leɪk/" },
          { speaker: "Chau", role: "B", en: "Awesome! I'm baking a chocolate cake for everyone tomorrow.", vi: "Tuyệt quá! Ngày mai mình sẽ nướng một chiếc bánh sô-cô-la cho cả nhóm.", ipa: "/ˈɔːsəm aɪm ˈbeɪkɪŋ ə ˈtʃɒklət keɪk fɔːr ˈevriwʌn təˈmɒrəʊ/" }
        ]
      },
      {
        title: "Hội thoại 2 (Communication): Ngoại hình & Tính cách bạn thân",
        turns: [
          { speaker: "Mi", role: "A", en: "Who's your best friend at school, Duy?", vi: "Ai là bạn thân nhất của bạn ở trường thế Duy?", ipa: "/huːz jɔːr best frend æt skuːl zuːi/" },
          { speaker: "Duy", role: "B", en: "It's Phong. He has short black hair and big brown eyes.", vi: "Là Phong. Cậu ấy có mái tóc đen ngắn và đôi mắt nâu to.", ipa: "/ɪts fɒŋ hiː hæz ʃɔːt blæk heər ænd bɪɡ braʊn aɪz/" },
          { speaker: "Mi", role: "A", en: "What's he like? Is he talkative or shy?", vi: "Tính cách cậu ấy thế nào? Cậu ấy hay nói hay nhút nhát?", ipa: "/wɒts hiː laɪk ɪz hiː ˈtɔːkətɪv ɔːr ʃaɪ/" },
          { speaker: "Duy", role: "B", en: "He's very confident, creative, and hard-working.", vi: "Cậu ấy rất tự tin, sáng tạo và chăm chỉ.", ipa: "/hiːz ˈveri ˈkɒnfɪdənt kriˈeɪtɪv ænd hɑːd ˈwɜːkɪŋ/" },
          { speaker: "Mi", role: "A", en: "Does he like helping classmates with homework?", vi: "Cậu ấy có thích giúp bạn cùng lớp làm bài tập không?", ipa: "/dʌz hiː laɪk ˈhelpɪŋ ˈklɑːsmeɪts wɪð ˈhəʊmwɜːk/" },
          { speaker: "Duy", role: "B", en: "Yes! That's why everyone loves his friendly personality.", vi: "Có chứ! Đó là lý do ai cũng quý tính cách thân thiện của cậu ấy.", ipa: "/jes ðæts waɪ ˈevriwʌn lʌvz hɪz ˈfrendli ˌpɜːsəˈnæləti/" }
        ]
      }
    ],
    unit4: [
      {
        title: "Hội thoại 1 (Getting Started): Khu phố của chúng mình",
        turns: [
          { speaker: "Phong", role: "A", en: "Welcome to my neighbourhood, Nick! Let's go to the art gallery first.", vi: "Chào mừng đến khu phố của mình, Nick! Trước tiên cùng đi phòng trưng bày nghệ thuật nhé.", ipa: "/ˈwelkəm tuː maɪ ˈneɪbəhʊd nɪk lets ɡəʊ tuː ði ɑːt ˈɡæləri fɜːst/" },
          { speaker: "Nick", role: "B", en: "Great! Shall we go by bike or walk there?", vi: "Tuyệt! Chúng mình đi xe đạp hay đi bộ tới đó?", ipa: "/ɡreɪt ʃæl wiː ɡəʊ baɪ baɪk ɔːr wɔːk ðeər/" },
          { speaker: "Phong", role: "A", en: "It's convenient to walk because it's closer than the railway station.", vi: "Đi bộ rất tiện vì nó gần hơn nhà ga xe lửa.", ipa: "/ɪts kənˈviːniənt tuː wɔːk bɪˈkɒz ɪts ˈkləʊsər ðæn ðə ˈreɪlweɪ ˈsteɪʃn/" },
          { speaker: "Nick", role: "B", en: "Is your neighbourhood quieter than the city centre?", vi: "Khu phố của bạn có yên tĩnh hơn trung tâm thành phố không?", ipa: "/ɪz jɔːr ˈneɪbəhʊd ˈkwaɪətər ðæn ðə ˈsɪti ˈsentər/" },
          { speaker: "Phong", role: "A", en: "Yes, it's much more peaceful, and the streets are wider too.", vi: "Có, yên bình hơn nhiều, và đường phố cũng rộng rãi hơn.", ipa: "/jes ɪts mʌtʃ mɔːr ˈpiːsfl ænd ðə striːts ɑːr ˈwaɪdər tuː/" },
          { speaker: "Nick", role: "B", en: "I love it! Let's visit the big square after that.", vi: "Mình thích nơi này! Sau đó chúng mình ghé quảng trường lớn nhé.", ipa: "/aɪ lʌv ɪt lets ˈvɪzɪt ðə bɪɡ skweər ˈɑːftər ðæt/" }
        ]
      },
      {
        title: "Hội thoại 2 (Communication): Hỏi đường đến nhà thờ lớn",
        turns: [
          { speaker: "Trang", role: "A", en: "Excuse me, could you tell me the way to the cathedral?", vi: "Xin lỗi, bạn có thể chỉ cho mình đường đến nhà thờ lớn không?", ipa: "/ɪkˈskjuːz miː kʊd juː tel miː ðə weɪ tuː ðə kəˈθiːdrəl/" },
          { speaker: "Minh", role: "B", en: "Sure! Go straight ahead, then take the second turning on the left.", vi: "Chắc chắn rồi! Bạn đi thẳng, sau đó rẽ ở ngã rẽ thứ hai bên trái.", ipa: "/ʃʊər ɡəʊ streɪt əˈhed ðen teɪk ðə ˈsekənd ˈtɜːnɪŋ ɒn ðə left/" },
          { speaker: "Trang", role: "A", en: "Is it far from the post office?", vi: "Nó có xa bưu điện không?", ipa: "/ɪz ɪt fɑːr frɒm ðə pəʊst ˈɒfɪs/" },
          { speaker: "Minh", role: "B", en: "No, it's right opposite the park, just five minutes on foot.", vi: "Không xa đâu, nó nằm ngay đối diện công viên, chỉ mất 5 phút đi bộ.", ipa: "/nəʊ ɪts raɪt ˈɒpəzɪt ðə pɑːk dʒʌst faɪv ˈmɪnɪts ɒn fʊt/" },
          { speaker: "Trang", role: "A", en: "Thank you so much! Is there a supermarket nearby?", vi: "Cảm ơn bạn rất nhiều! Gần đó có siêu thị không?", ipa: "/θæŋk juː səʊ mʌtʃ ɪz ðeər ə ˈsuːpəmɑːkɪt ˈnɪəbaɪ/" },
          { speaker: "Minh", role: "B", en: "Yes, there's a modern supermarket right next to the square.", vi: "Có đấy, có một siêu thị hiện đại ngay cạnh quảng trường.", ipa: "/jes ðeəz ə ˈmɒdn ˈsuːpəmɑːkɪt raɪt nekst tuː ðə skweər/" }
        ]
      }
    ],
    unit5: [
      {
        title: "Hội thoại 1 (Getting Started): Kỳ quan thiên nhiên Việt Nam",
        turns: [
          { speaker: "Mi", role: "A", en: "Look at these photos! Viet Nam has so many natural wonders.", vi: "Nhìn những bức ảnh này xem! Việt Nam có thật nhiều kỳ quan thiên nhiên.", ipa: "/lʊk æt ðiːz ˈfəʊtəʊz ˌvjetˈnæm hæz səʊ ˈmeni ˈnætʃrəl ˈwʌndəz/" },
          { speaker: "Phong", role: "B", en: "Yes! Ha Long Bay has thousands of islands, and Son Doong is a huge cave.", vi: "Đúng vậy! Vịnh Hạ Long có hàng nghìn hòn đảo, còn Sơn Đoòng là hang động khổng lồ.", ipa: "/jes hɑː lɒŋ beɪ hæz ˈθaʊzndz ɒv ˈaɪləndz ænd sɜːn duːŋ ɪz ə hjuːdʒ keɪv/" },
          { speaker: "Mi", role: "A", en: "What about Mui Ne? I heard it looks like a small desert!", vi: "Thế còn Mũi Né? Mình nghe nói ở đó trông như một sa mạc nhỏ!", ipa: "/wɒt əˈbaʊt muːi neɪ aɪ hɜːd ɪt lʊks laɪk ə smɔːl ˈdezət/" },
          { speaker: "Phong", role: "B", en: "That's right! And Fansipan is on the Hoang Lien Son mountain range.", vi: "Đúng rồi! Còn đỉnh Fansipan nằm trên dãy núi Hoàng Liên Sơn.", ipa: "/ðæts raɪt ænd fænsɪpæn ɪz ɒn ðə hwɑːŋ lɪen sɜːn ˈmaʊntən reɪndʒ/" },
          { speaker: "Mi", role: "A", en: "If we go hiking there, what items must we bring?", vi: "Nếu chúng mình đi leo núi ở đó, cần phải mang theo những đồ gì?", ipa: "/ɪf wiː ɡəʊ ˈhaɪkɪŋ ðeər wɒt ˈaɪtəmz mʌst wiː brɪŋ/" },
          { speaker: "Phong", role: "B", en: "We must bring a compass, some water, and a few plasters.", vi: "Chúng ta phải mang la bàn, một ít nước và vài miếng băng cá nhân.", ipa: "/wiː mʌst brɪŋ ə ˈkʌmpəs sʌm ˈwɔːtər ænd ə fjuː ˈplɑːstəz/" }
        ]
      },
      {
        title: "Hội thoại 2 (Communication): Nội quy khi đi du lịch sinh thái",
        turns: [
          { speaker: "Nick", role: "A", en: "Tomorrow we're visiting a national park. What are the rules?", vi: "Ngày mai lớp mình đi tham quan vườn quốc gia. Có những quy tắc gì thế?", ipa: "/təˈmɒrəʊ wɪər ˈvɪzɪtɪŋ ə ˈnæʃnəl pɑːk wɒt ɑːr ðə ruːlz/" },
          { speaker: "Chau", role: "B", en: "First, you mustn't drop litter or pick wild flowers.", vi: "Đầu tiên, bạn không được vứt rác hay hái hoa dại.", ipa: "/fɜːst juː ˈmʌsnt drɒp ˈlɪtər ɔːr pɪk waɪld ˈflaʊəz/" },
          { speaker: "Nick", role: "A", en: "Got it! Must we wear warm clothes in the mountain area?", vi: "Hiểu rồi! Chúng mình có phải mặc áo ấm ở vùng núi không?", ipa: "/ɡɒt ɪt mʌst wiː weər wɔːm kləʊðz ɪn ðə ˈmaʊntən ˈeəriə/" },
          { speaker: "Chau", role: "B", en: "Yes, you must bring a waterproof coat and some suncream too.", vi: "Có chứ, bạn phải mang áo khoác chống nước và thêm ít kem chống nắng.", ipa: "/jes juː mʌst brɪŋ ə ˈwɔːtəpruːf kəʊt ænd sʌm ˈsʌnkriːm tuː/" },
          { speaker: "Nick", role: "A", en: "Can we light a fire in the forest?", vi: "Chúng mình có được đốt lửa trong rừng không?", ipa: "/kæn wiː laɪt ə ˈfaɪər ɪn ðə ˈfɒrɪst/" },
          { speaker: "Chau", role: "B", en: "No! Visitors mustn't make a fire because it's dangerous for trees.", vi: "Không đâu! Du khách bị cấm đốt lửa vì rất nguy hiểm cho cây rừng.", ipa: "/nəʊ ˈvɪzɪtəz ˈmʌsnt meɪk ə ˈfaɪər bɪˈkɒz ɪts ˈdeɪndʒərəs fɔːr triːz/" }
        ]
      }
    ],
    unit6: [
      {
        title: "Hội thoại 1 (Getting Started): Chuẩn bị đón Tết",
        turns: [
          { speaker: "Phong", role: "A", en: "Tet is coming soon! How does your family prepare for Tet, Mi?", vi: "Tết sắp đến rồi! Gia đình bạn chuẩn bị Tết thế nào, Mi?", ipa: "/tet ɪz ˈkʌmɪŋ suːn haʊ dʌz jɔːr ˈfæməli prɪˈpeər fɔːr tet miː/" },
          { speaker: "Mi", role: "B", en: "We clean the furniture, decorate our house, and buy some peach flowers.", vi: "Nhà mình lau dọn đồ đạc, trang trí nhà cửa và mua vài cành hoa đào.", ipa: "/wiː kliːn ðə ˈfɜːnɪtʃər ˈdekəreɪt ˈaʊər haʊs ænd baɪ sʌm piːtʃ ˈflaʊəz/" },
          { speaker: "Phong", role: "A", en: "Do you have any special food for Tet?", vi: "Nhà bạn có món ăn đặc biệt nào cho ngày Tết không?", ipa: "/duː juː hæv ˈeni ˈspeʃl fuːd fɔːr tet/" },
          { speaker: "Mi", role: "B", en: "Yes, we always make banh chung and gather for a big family dinner.", vi: "Có chứ, nhà mình luôn gói bánh chưng và sum họp ăn bữa tối gia đình.", ipa: "/jes wiː ˈɔːlweɪz meɪk bɑːn tʃʊŋ ænd ˈɡæðər fɔːr ə bɪɡ ˈfæməli ˈdɪnər/" },
          { speaker: "Phong", role: "A", en: "Should we visit our grandparents on the first day of Tet?", vi: "Chúng ta có nên đi thăm ông bà vào ngày mùng 1 Tết không?", ipa: "/ʃʊd wiː ˈvɪzɪt ˈaʊər ˈɡrænpeərənts ɒn ðə fɜːst deɪ ɒv tet/" },
          { speaker: "Mi", role: "B", en: "Definitely! We should wish them good health and a happy new year.", vi: "Chắc chắn rồi! Chúng ta nên chúc ông bà sức khỏe và năm mới vui vẻ.", ipa: "/ˈdefɪnətli wiː ʃʊd wɪʃ ðem ɡʊd helθ ænd ə ˈhæpi njuː jɪər/" }
        ]
      },
      {
        title: "Hội thoại 2 (Communication): Nên và Không nên làm ngày Tết",
        turns: [
          { speaker: "Nick", role: "A", en: "It's my first Tet in Viet Nam! What should I do?", vi: "Đây là cái Tết đầu tiên của mình ở Việt Nam! Mình nên làm gì?", ipa: "/ɪts maɪ fɜːst tet ɪn ˌvjetˈnæm wɒt ʃʊd aɪ duː/" },
          { speaker: "Chau", role: "B", en: "You should behave politely, smile a lot, and give lucky money to kids.", vi: "Bạn nên cư xử lịch sự, cười thật nhiều và lì xì cho trẻ nhỏ.", ipa: "/juː ʃʊd bɪˈheɪv pəˈlaɪtli smaɪl ə lɒt ænd ɡɪv ˈlʌki ˈmʌni tuː kɪdz/" },
          { speaker: "Nick", role: "A", en: "And what shouldn't I do during Tet?", vi: "Và mình không nên làm gì trong dịp Tết?", ipa: "/ænd wɒt ˈʃʊdnt aɪ duː ˈdjʊərɪŋ tet/" },
          { speaker: "Chau", role: "B", en: "You shouldn't break things or throw rubbish on the street.", vi: "Bạn không nên làm vỡ đồ đạc hay vứt rác ra đường.", ipa: "/juː ˈʃʊdnt breɪk θɪŋz ɔːr θrəʊ ˈrʌbɪʃ ɒn ðə striːt/" },
          { speaker: "Nick", role: "A", en: "Should I ask for lucky money from adults?", vi: "Mình có nên xin tiền lì xì từ người lớn không?", ipa: "/ʃʊd aɪ ɑːsk fɔːr ˈlʌki ˈmʌni frɒm ˈædʌlts/" },
          { speaker: "Chau", role: "B", en: "No, you shouldn't! Just say nice New Year wishes instead.", vi: "Không nên đâu! Hãy nói những lời chúc năm mới tốt đẹp nhé.", ipa: "/nəʊ juː ˈʃʊdnt dʒʌst seɪ naɪs njuː jɪər ˈwɪʃɪz ɪnˈsted/" }
        ]
      }
    ],
    unit7: [
      {
        title: "Hội thoại 1 (Getting Started): Chương trình TV yêu thích",
        turns: [
          { speaker: "Phong", role: "A", en: "What are you watching on TV, Hung?", vi: "Bạn đang xem gì trên TV thế Hùng?", ipa: "/wɒt ɑːr juː ˈwɒtʃɪŋ ɒn ˌtiːˈviː hʊŋ/" },
          { speaker: "Hung", role: "B", en: "I'm watching an animated film. It's funny and educational!", vi: "Mình đang xem một bộ phim hoạt hình. Nó vừa vui vừa mang tính giáo dục!", ipa: "/aɪm ˈwɒtʃɪŋ ən ˈænɪmeɪtɪd fɪlm ɪts ˈfʌni ænd ˌedʒuˈkeɪʃənl/" },
          { speaker: "Phong", role: "A", en: "Which channel is it on?", vi: "Nó chiếu trên kênh nào thế?", ipa: "/wɪtʃ ˈtʃænl ɪz ɪt ɒn/" },
          { speaker: "Hung", role: "B", en: "It's on VTV7, so many students watch it after school.", vi: "Trên kênh VTV7, vì vậy nhiều học sinh xem sau giờ học.", ipa: "/ɪts ɒn viː tiː viː ˈsevn səʊ ˈmeni ˈstjuːdnts wɒtʃ ɪt ˈɑːftər skuːl/" },
          { speaker: "Phong", role: "A", en: "I like comedies, but I don't have much time on weekdays.", vi: "Mình thích phim hài, nhưng ngày thường mình không có nhiều thời gian.", ipa: "/aɪ laɪk ˈkɒmədiz bʌt aɪ dəʊnt hæv mʌtʃ taɪm ɒn ˈwiːkdeɪz/" },
          { speaker: "Hung", role: "B", en: "Let's watch a talent show together this Saturday evening!", vi: "Tối thứ Bảy này chúng mình cùng xem chương trình tài năng nhé!", ipa: "/lets wɒtʃ ə ˈtælənt ʃəʊ təˈɡeðər ðɪs ˈsætədeɪ ˈiːvnɪŋ/" }
        ]
      },
      {
        title: "Hội thoại 2 (Communication): Hỏi đáp về thói quen xem TV",
        turns: [
          { speaker: "Mai", role: "A", en: "How often do you watch television, Duy?", vi: "Bạn xem TV thường xuyên thế nào, Duy?", ipa: "/haʊ ˈɒfn duː juː wɒtʃ ˈtelɪvɪʒn zuːi/" },
          { speaker: "Duy", role: "B", en: "I watch it for an hour a day, and I love wildlife programmes.", vi: "Mình xem một tiếng mỗi ngày và rất thích chương trình động vật hoang dã.", ipa: "/aɪ wɒtʃ ɪt fɔːr ən ˈaʊər ə deɪ ænd aɪ lʌv ˈwaɪldlaɪf ˈprəʊɡræmz/" },
          { speaker: "Mai", role: "A", en: "Why do you enjoy wildlife programmes?", vi: "Tại sao bạn lại thích chương trình động vật hoang dã?", ipa: "/waɪ duː juː ɪnˈdʒɔɪ ˈwaɪldlaɪf ˈprəʊɡræmz/" },
          { speaker: "Duy", role: "B", en: "Because viewers can learn amazing facts about animals in nature.", vi: "Vì người xem có thể học được nhiều sự thật thú vị về động vật tự nhiên.", ipa: "/bɪˈkɒz ˈvjuːəz kæn lɜːn əˈmeɪzɪŋ fækts əˈbaʊt ˈænɪmlz ɪn ˈneɪtʃər/" },
          { speaker: "Mai", role: "A", en: "Is your sister a fan of game shows too?", vi: "Em gái bạn cũng thích trò chơi truyền hình chứ?", ipa: "/ɪz jɔːr ˈsɪstər ə fæn ɒv ɡeɪm ʃəʊz tuː/" },
          { speaker: "Duy", role: "B", en: "Yes, she loves music shows, so we take turns with the remote control.", vi: "Có, em ấy thích ca nhạc, nên bọn mình thay phiên nhau cầm điều khiển.", ipa: "/jes ʃiː lʌvz ˈmjuːzɪk ʃəʊz səʊ wiː teɪk tɜːnz wɪð ðə rɪˈməʊt kənˈtrəʊl/" }
        ]
      }
    ],
    unit8: [
      {
        title: "Hội thoại 1 (Getting Started): Ở trung tâm thể thao",
        turns: [
          { speaker: "Duong", role: "A", en: "Hi, Mai! Did you go to the gym yesterday?", vi: "Chào Mai! Hôm qua bạn có đi phòng tập thể dục không?", ipa: "/haɪ maɪ dɪd juː ɡəʊ tuː ðə dʒɪm ˈjestədeɪ/" },
          { speaker: "Mai", role: "B", en: "Yes, I did! I practised aerobics and felt super energetic.", vi: "Có chứ! Mình đã tập thể dục nhịp điệu và thấy tràn đầy năng lượng.", ipa: "/jes aɪ dɪd aɪ ˈpræktɪst eəˈrəʊbɪks ænd felt ˈsuːpər ˌenəˈdʒetɪk/" },
          { speaker: "Duong", role: "A", en: "What sports equipment do you need for swimming?", vi: "Đi bơi thì bạn cần những dụng cụ thể thao gì?", ipa: "/wɒt spɔːts ɪˈkwɪpmənt duː juː niːd fɔːr ˈswɪmɪŋ/" },
          { speaker: "Mai", role: "B", en: "You need a pair of goggles to protect your eyes.", vi: "Bạn cần một chiếc kính bơi để bảo vệ mắt.", ipa: "/juː niːd ə peər ɒv ˈɡɒɡlz tuː prəˈtekt jɔːr aɪz/" },
          { speaker: "Duong", role: "A", en: "I played table tennis last Sunday, and I bought a new racket!", vi: "Chủ nhật trước mình chơi bóng bàn và đã mua một chiếc vợt mới!", ipa: "/aɪ pleɪd ˈteɪbl ˈtenɪs lɑːst ˈsʌndeɪ ænd aɪ bɔːt ə njuː ˈrækɪt/" },
          { speaker: "Mai", role: "B", en: "Awesome! Don't forget to warm up before we play a match!", vi: "Tuyệt vời! Đừng quên khởi động trước khi chúng mình đấu một trận nhé!", ipa: "/ˈɔːsəm dəʊnt fəˈɡet tuː wɔːm ʌp bɪˈfɔːr wiː pleɪ ə mætʃ/" }
        ]
      },
      {
        title: "Hội thoại 2 (Communication): Trò chuyện về vận động viên & luật chơi",
        turns: [
          { speaker: "Phong", role: "A", en: "Who's your favourite sportsperson, Nick?", vi: "Vận động viên yêu thích của bạn là ai, Nick?", ipa: "/huːz jɔːr ˈfeɪvərɪt ˈspɔːtspɜːsn nɪk/" },
          { speaker: "Nick", role: "B", en: "It's Pelé! He scored over a thousand goals and was a great footballer.", vi: "Là Pelé! Ông ấy ghi hơn một nghìn bàn thắng và là cầu thủ vĩ đại.", ipa: "/ɪts peˈleɪ hiː skɔːd ˈəʊvər ə ˈθaʊznd ɡəʊlz ænd wɒz ə ɡreɪt ˈfʊtbɔːlər/" },
          { speaker: "Phong", role: "A", en: "Did you watch the marathon race on TV last night?", vi: "Tối qua bạn có xem cuộc đua ma-ra-tông trên TV không?", ipa: "/dɪd juː wɒtʃ ðə ˈmærəθən reɪs ɒn ˌtiːˈviː lɑːst naɪt/" },
          { speaker: "Nick", role: "B", en: "Yes, the runners were so fast! What about karate?", vi: "Có, các vận động viên chạy nhanh lắm! Thế còn môn võ ka-ra-tê thì sao?", ipa: "/jes ðə ˈrʌnəz wɜːr səʊ fɑːst wɒt əˈbaʊt kəˈrɑːti/" },
          { speaker: "Phong", role: "A", en: "I started karate last month. Practice every day to get stronger!", vi: "Mình mới tập ka-ra-tê tháng trước. Hãy luyện tập mỗi ngày để khỏe hơn nhé!", ipa: "/aɪ ˈstɑːtɪd kəˈrɑːti lɑːst mʌnθ ˈpræktɪs ˈevri deɪ tuː ɡet ˈstrɒŋɡər/" },
          { speaker: "Nick", role: "B", en: "And never give up when a game is tough!", vi: "Và đừng bao giờ bỏ cuộc khi trận đấu khó khăn nhé!", ipa: "/ænd ˈnevər ɡɪv ʌp wen ə ɡeɪm ɪz tʌf/" }
        ]
      }
    ],
    unit9: [
      {
        title: "Hội thoại 1 (Getting Started): Những thành phố nổi tiếng",
        turns: [
          { speaker: "Mai", role: "A", en: "Look at these holiday photos from London, Tom!", vi: "Nhìn những bức ảnh kỳ nghỉ ở Luân Đôn này xem, Tom!", ipa: "/lʊk æt ðiːz ˈhɒlədeɪ ˈfəʊtəʊz frɒm ˈlʌndən tɒm/" },
          { speaker: "Tom", role: "B", en: "What a wonderful city! Is that Big Ben, the famous landmark?", vi: "Thành phố tuyệt vời quá! Kia có phải tháp đồng hồ Big Ben, địa danh nổi tiếng không?", ipa: "/wɒt ə ˈwʌndəfl ˈsɪti ɪz ðæt bɪɡ ben ðə ˈfeɪməs ˈlændmɑːk/" },
          { speaker: "Mai", role: "A", en: "Yes! And this is a photo of a royal palace. Whose camera is this?", vi: "Đúng rồi! Còn đây là ảnh cung điện hoàng gia. Máy ảnh này của ai thế?", ipa: "/jes ænd ðɪs ɪz ə ˈfəʊtəʊ ɒv ə ˈrɔɪəl ˈpælɪs huːz ˈkæmrə ɪz ðɪs/" },
          { speaker: "Tom", role: "B", en: "It's mine! Your photos are nice, and ours are clear too.", vi: "Của mình đấy! Ảnh của bạn đẹp lắm, ảnh của tụi mình cũng rất rõ nét.", ipa: "/ɪts maɪn jɔːr ˈfəʊtəʊz ɑːr naɪs ænd ˈaʊəz ɑːr klɪər tuː/" },
          { speaker: "Mai", role: "A", en: "How were the people in Sydney?", vi: "Con người ở Sydney thế nào?", ipa: "/haʊ wɜːr ðə ˈpiːpl ɪn ˈsɪdni/" },
          { speaker: "Tom", role: "B", en: "They were friendly and helpful, and the weather was sunny!", vi: "Họ rất thân thiện và hay giúp đỡ, thời tiết lại nắng đẹp nữa!", ipa: "/ðeɪ wɜːr ˈfrendli ænd ˈhelpfl ænd ðə ˈweðər wɒz ˈsʌni/" }
        ]
      },
      {
        title: "Hội thoại 2 (Communication): Khám phá ẩm thực đường phố",
        turns: [
          { speaker: "Chau", role: "A", en: "Have you ever visited a floating market in Viet Nam, Nick?", vi: "Bạn đã bao giờ đi chợ nổi ở Việt Nam chưa, Nick?", ipa: "/hæv juː ˈevər ˈvɪzɪtɪd ə ˈfləʊtɪŋ ˈmɑːkɪt ɪn ˌvjetˈnæm nɪk/" },
          { speaker: "Nick", role: "B", en: "Yes! Boats sell fresh fruit and delicious street food.", vi: "Rồi chứ! Các chiếc thuyền bán trái cây tươi và đồ ăn đường phố rất ngon.", ipa: "/jes bəʊts sel freʃ fruːt ænd dɪˈlɪʃəs striːt fuːd/" },
          { speaker: "Chau", role: "A", en: "Look at that food stall over there! What a colourful market!", vi: "Nhìn quầy hàng ăn đằng kia kìa! Khu chợ đầy màu sắc quá!", ipa: "/lʊk æt ðæt fuːd stɔːl ˈəʊvər ðeər wɒt ə ˈkʌləfl ˈmɑːkɪt/" },
          { speaker: "Nick", role: "B", en: "Is that blue backpack yours?", vi: "Chiếc ba lô màu xanh kia có phải của bạn không?", ipa: "/ɪz ðæt bluː ˈbækpæk jɔːz/" },
          { speaker: "Chau", role: "A", en: "No, mine is red. That blue one is Phong's.", vi: "Không, cái của mình màu đỏ. Cái màu xanh đó là của Phong.", ipa: "/nəʊ maɪn ɪz red ðæt bluː wʌn ɪz fɒŋz/" },
          { speaker: "Nick", role: "B", en: "Let's buy a postcard as a souvenir for my sister!", vi: "Chúng mình mua một tấm bưu thiếp làm quà lưu niệm cho em gái mình nhé!", ipa: "/lets baɪ ə ˈpəʊstkɑːd æz ə ˌsuːvəˈnɪər fɔːr maɪ ˈsɪstər/" }
        ]
      }
    ],
    unit10: [
      {
        title: "Hội thoại 1 (Getting Started): Ngôi nhà trong tương lai",
        turns: [
          { speaker: "Nick", role: "A", en: "What are you drawing, Phong? It looks like a UFO!", vi: "Bạn đang vẽ gì thế Phong? Trông giống đĩa bay quá!", ipa: "/wɒt ɑːr juː ˈdrɔːɪŋ fɒŋ ɪt lʊks laɪk ə ˌjuː ef ˈəʊ/" },
          { speaker: "Phong", role: "B", en: "Haha, it's my future house! It will be in the mountains.", vi: "Haha, đó là ngôi nhà tương lai của mình! Nó sẽ ở trên núi.", ipa: "/ˈhɑːhɑː ɪts maɪ ˈfjuːtʃər haʊs ɪt wɪl biː ɪn ðə ˈmaʊntɪnz/" },
          { speaker: "Nick", role: "A", en: "Where will your future house be, and what energy will it use?", vi: "Nhà tương lai của bạn sẽ ở đâu và dùng năng lượng gì?", ipa: "/weər wɪl jɔːr ˈfjuːtʃər haʊs biː ænd wɒt ˈenədʒi wɪl ɪt juːz/" },
          { speaker: "Phong", role: "B", en: "It will use solar energy and have twenty smart rooms.", vi: "Nó sẽ dùng năng lượng mặt trời và có hai mươi phòng thông minh.", ipa: "/ɪt wɪl juːz ˈsəʊlər ˈenədʒi ænd hæv ˈtwenti smɑːt ruːmz/" },
          { speaker: "Nick", role: "A", en: "Will you have a wireless TV in space?", vi: "Bạn sẽ có TV không dây ngoài không gian chứ?", ipa: "/wɪl juː hæv ə ˈwaɪələs ˌtiːˈviː ɪn speɪs/" },
          { speaker: "Phong", role: "B", en: "Maybe! A robot might help me clean the house too.", vi: "Có lẽ vậy! Một chú rô-bốt có thể sẽ giúp mình dọn nhà nữa.", ipa: "/ˈmeɪbi ə ˈrəʊbɒt maɪt help miː kliːn ðə haʊs tuː/" }
        ]
      },
      {
        title: "Hội thoại 2 (Communication): Thiết bị công nghệ cao trong nhà",
        turns: [
          { speaker: "Mi", role: "A", en: "What hi-tech appliances might we have in 2050, Chau?", vi: "Năm 2050 chúng ta có thể có những thiết bị công nghệ cao nào thế Châu?", ipa: "/wɒt ˈhaɪtek əˈplaɪənsɪz maɪt wiː hæv ɪn ˈtwenti ˈfɪfti tʃaʊ/" },
          { speaker: "Chau", role: "B", en: "We might have a smart fridge that orders food automatically.", vi: "Chúng ta có thể có tủ lạnh thông minh tự động đặt đồ ăn.", ipa: "/wiː maɪt hæv ə smɑːt frɪdʒ ðæt ˈɔːdəz fuːd ˌɔːtəˈmætɪkli/" },
          { speaker: "Mi", role: "A", en: "Will you live in a house on the ocean?", vi: "Bạn có định sống trong ngôi nhà trên đại dương không?", ipa: "/wɪl juː lɪv ɪn ə haʊs ɒn ði ˈəʊʃn/" },
          { speaker: "Chau", role: "B", en: "I'm not sure. I might live by the sea to watch the waves.", vi: "Mình chưa chắc. Mình có lẽ sẽ sống gần biển để ngắm sóng.", ipa: "/aɪm nɒt ʃʊər aɪ maɪt lɪv baɪ ðə siː tuː wɒtʃ ðə weɪvz/" },
          { speaker: "Mi", role: "A", en: "Will our future appliances save electricity?", vi: "Các thiết bị tương lai sẽ tiết kiệm điện chứ?", ipa: "/wɪl ˈaʊər ˈfjuːtʃər əˈplaɪənsɪz seɪv ɪˌlekˈtrɪsəti/" },
          { speaker: "Chau", role: "B", en: "Yes, they definitely will! Everything will be super clean and green.", vi: "Chắc chắn rồi! Mọi thứ sẽ vô cùng sạch sẽ và xanh thân thiện.", ipa: "/jes ðeɪ ˈdefɪnətli wɪl ˈevriθɪŋ wɪl biː ˈsuːpər kliːn ænd ɡriːn/" }
        ]
      }
    ],
    unit11: [
      {
        title: "Hội thoại 1 (Getting Started): Sống xanh cùng 3R",
        turns: [
          { speaker: "Mi", role: "A", en: "What are you holding, Nick? A reusable shopping bag?", vi: "Bạn đang cầm gì thế Nick? Một chiếc túi mua sắm tái sử dụng à?", ipa: "/wɒt ɑːr juː ˈhəʊldɪŋ nɪk ə ˌriːˈjuːzəbl ˈʃɒpɪŋ bæɡ/" },
          { speaker: "Nick", role: "B", en: "Yes! If we use reusable bags, we will reduce plastic rubbish.", vi: "Đúng rồi! Nếu chúng ta dùng túi tái sử dụng, ta sẽ giảm được rác thải nhựa.", ipa: "/jes ɪf wiː juːz ˌriːˈjuːzəbl bæɡz wiː wɪl rɪˈdjuːs ˈplæstɪk ˈrʌbɪʃ/" },
          { speaker: "Mi", role: "A", en: "Great! We can also reuse old glass bottles as flower vases.", vi: "Tuyệt! Chúng mình cũng có thể tái sử dụng chai thủy tinh cũ làm lọ hoa.", ipa: "/ɡreɪt wiː kæn ˈɔːlsəʊ ˌriːˈjuːz əʊld ɡlɑːs ˈbɒtlz æz ˈflaʊər ˈvɑːzɪz/" },
          { speaker: "Nick", role: "B", en: "And what should we do with an empty soda can?", vi: "Thế còn một vỏ lon nước ngọt rỗng thì nên làm gì?", ipa: "/ænd wɒt ʃʊd wiː duː wɪð ən ˈempti ˈsəʊdə kæn/" },
          { speaker: "Mi", role: "A", en: "Put it in the recycling bin so the factory can recycle it.", vi: "Hãy bỏ vào thùng rác tái chế để nhà máy tái chế lại nó.", ipa: "/pʊt ɪt ɪn ðə ˌriːˈsaɪklɪŋ bɪn səʊ ðə ˈfæktri kæn ˌriːˈsaɪkl ɪt/" },
          { speaker: "Nick", role: "B", en: "If everyone follows the 3Rs, our Earth will be much greener!", vi: "Nếu mọi người làm theo nguyên tắc 3R, Trái Đất sẽ xanh hơn nhiều!", ipa: "/ɪf ˈevriwʌn ˈfɒləʊz ðə θriː ɑːz ˈaʊər ɜːθ wɪl biː mʌtʃ ˈɡriːnər/" }
        ]
      },
      {
        title: "Hội thoại 2 (Communication): Ý tưởng bảo vệ môi trường ở trường",
        turns: [
          { speaker: "Phong", role: "A", en: "What will happen if we plant more trees around the school?", vi: "Điều gì sẽ xảy ra nếu chúng ta trồng thêm cây quanh trường?", ipa: "/wɒt wɪl ˈhæpən ɪf wiː plɑːnt mɔːr triːz əˈraʊnd ðə skuːl/" },
          { speaker: "Trang", role: "B", en: "The air will be fresher, and we'll have cooler shade in summer.", vi: "Không khí sẽ trong lành hơn và mùa hè sẽ có bóng mát hơn.", ipa: "/ði eər wɪl biː ˈfreʃər ænd wiːl hæv ˈkuːlər ʃeɪd ɪn ˈsʌmər/" },
          { speaker: "Phong", role: "A", en: "If I see a tap dripping, I will turn it off right away.", vi: "Nếu thấy vòi nước bị rỉ, mình sẽ khóa lại ngay lập tức.", ipa: "/ɪf aɪ siː ə tæp ˈdrɪpɪŋ aɪ wɪl tɜːn ɪt ɒf raɪt əˈweɪ/" },
          { speaker: "Trang", role: "B", en: "Nice! And remember to swap old uniforms with younger students.", vi: "Hay lắm! Và nhớ trao đổi đồng phục cũ với các em khóa dưới nhé.", ipa: "/naɪs ænd rɪˈmembər tuː swɒp əʊld ˈjuːnɪfɔːmz wɪð ˈjʌŋɡər ˈstjuːdnts/" },
          { speaker: "Phong", role: "A", en: "Should we start a Green Club this Friday?", vi: "Thứ Sáu này chúng mình thành lập Câu lạc bộ Xanh nhé?", ipa: "/ʃʊd wiː stɑːt ə ɡriːn klʌb ðɪs ˈfraɪdeɪ/" },
          { speaker: "Trang", role: "B", en: "Yes! Let's invite an environmental teacher to join us.", vi: "Đồng ý! Hãy mời một thầy cô môn môi trường tham gia cùng chúng ta.", ipa: "/jes lets ɪnˈvaɪt ən ɪnˌvaɪrənˈmentl ˈtiːtʃər tuː dʒɔɪn ʌs/" }
        ]
      }
    ],
    unit12: [
      {
        title: "Hội thoại 1 (Getting Started): Triển lãm Rô-bốt quốc tế",
        turns: [
          { speaker: "Nick", role: "A", en: "Look at all these robots at the exhibition, Phong!", vi: "Nhìn tất cả các chú rô-bốt ở triển lãm này xem, Phong!", ipa: "/lʊk æt ɔːl ðiːz ˈrəʊbɒts æt ði ˌeksɪˈbɪʃn fɒŋ/" },
          { speaker: "Phong", role: "B", en: "Wow! That home robot can do the dishes and iron clothes.", vi: "Ồ! Rô-bốt gia đình kia có thể rửa bát và là quần áo đấy.", ipa: "/waʊ ðæt həʊm ˈrəʊbɒt kæn duː ðə ˈdɪʃɪz ænd ˈaɪən kləʊðz/" },
          { speaker: "Nick", role: "A", en: "Which one is the smartest robot here?", vi: "Chú rô-bốt nào thông minh nhất ở đây thế?", ipa: "/wɪtʃ wʌn ɪz ðə ˈsmɑːtɪst ˈrəʊbɒt hɪər/" },
          { speaker: "Phong", role: "B", en: "I think the doctor robot is the smartest because it helps sick people.", vi: "Mình nghĩ rô-bốt bác sĩ thông minh nhất vì nó giúp đỡ người bệnh.", ipa: "/aɪ θɪŋk ðə ˈdɒktər ˈrəʊbɒt ɪz ðə ˈsmɑːtɪst bɪˈkɒz ɪt helps sɪk ˈpiːpl/" },
          { speaker: "Nick", role: "A", en: "Look at that tall one! Can it guard our house at night?", vi: "Nhìn chú cao lớn kia kìa! Nó có thể canh gác nhà ban đêm không?", ipa: "/lʊk æt ðæt tɔːl wʌn kæn ɪt ɡɑːd ˈaʊər haʊs æt naɪt/" },
          { speaker: "Phong", role: "B", en: "Yes, it's the strongest robot, and it can even repair broken machines!", vi: "Có, đó là rô-bốt khỏe nhất và nó còn sửa được cả máy móc hỏng!", ipa: "/jes ɪts ðə ˈstrɒŋɡɪst ˈrəʊbɒt ænd ɪt kæn ˈiːvn rɪˈpeər ˈbrəʊkən məˈʃiːnz/" }
        ]
      },
      {
        title: "Hội thoại 2 (Communication): Rô-bốt giúp ích gì cho cuộc sống?",
        turns: [
          { speaker: "Mi", role: "A", en: "If you could own one robot, what would it do, Duy?", vi: "Nếu được sở hữu một chú rô-bốt, bạn muốn nó làm gì thế Duy?", ipa: "/ɪf juː kʊd əʊn wʌn ˈrəʊbɒt wɒt wʊd ɪt duː zuːi/" },
          { speaker: "Duy", role: "B", en: "I want a farmer robot that can pick fruit and water plants.", vi: "Mình muốn một rô-bốt nông dân có thể hái trái cây và tưới cây.", ipa: "/aɪ wɒnt ə ˈfɑːmər ˈrəʊbɒt ðæt kæn pɪk fruːt ænd ˈwɔːtər plɑːnts/" },
          { speaker: "Mi", role: "A", en: "Cool! My robot would be the fastest at tidying my room.", vi: "Ngầu đấy! Rô-bốt của mình sẽ dọn phòng nhanh nhất luôn.", ipa: "/kuːl maɪ ˈrəʊbɒt wʊd biː ðə ˈfɑːstɪst æt ˈtaɪdiɪŋ maɪ ruːm/" },
          { speaker: "Duy", role: "B", en: "Can robots understand our feelings in the future?", vi: "Trong tương lai rô-bốt có thể hiểu cảm xúc của con người không?", ipa: "/kæn ˈrəʊbɒts ˌʌndəˈstænd ˈaʊər ˈfiːlɪŋz ɪn ðə ˈfjuːtʃər/" },
          { speaker: "Mi", role: "A", en: "Maybe! Teacher robots might even teach us English pronunciation.", vi: "Có thể lắm! Rô-bốt giáo viên có khi còn dạy chúng ta phát âm tiếng Anh.", ipa: "/ˈmeɪbi ˈtiːtʃər ˈrəʊbɒts maɪt ˈiːvn tiːtʃ ʌs ˈɪŋɡlɪʃ prəˌnʌnsiˈeɪʃn/" },
          { speaker: "Duy", role: "B", en: "Haha, I still prefer learning together with real friends like you!", vi: "Haha, mình vẫn thích học cùng những người bạn thật như bạn hơn!", ipa: "/ˈhɑːhɑː aɪ stɪl prɪˈfɜːr ˈlɜːnɪŋ təˈɡeðər wɪð rɪəl frendz laɪk juː/" }
        ]
      }
    ]
  };
  const g6 = window.ENGLISH_DATA && window.ENGLISH_DATA[6];
  if (!g6) return;
  ["global", "advanced"].forEach((m) => {
    if (g6[m] && Array.isArray(g6[m].units)) {
      g6[m].units.forEach((u) => { if (dlgMap[u.id]) u.dialogues = dlgMap[u.id]; });
    }
  });
})();
