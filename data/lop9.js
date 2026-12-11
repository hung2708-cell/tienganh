window.ENGLISH_DATA = window.ENGLISH_DATA || {};

window.ENGLISH_DATA[9] = {
  global: {
    units: [
      {
        id: "unit1",
        title: "Unit 1: Local Community",
        description: "Từ vựng về cộng đồng địa phương, làng nghề truyền thống, Question words before to-infinitives và Phrasal verbs.",
        vocab: [
          {
            word: "artisan",
            pos: "danh từ",
            ipa: "/ˌɑːtɪˈzæn/",
            meaning: "nghệ nhân",
            example: "The artisans in Bat Trang make beautiful pottery.",
            exampleVi: "Các nghệ nhân ở Bát Tràng làm đồ gốm rất đẹp."
          },
          {
            word: "handicraft",
            pos: "danh từ",
            ipa: "/ˈhændikrɑːft/",
            meaning: "sản phẩm thủ công mỹ nghệ",
            example: "Tourists love buying local handicrafts.",
            exampleVi: "Du khách thích mua các sản phẩm thủ công địa phương."
          },
          {
            word: "pottery",
            pos: "danh từ",
            ipa: "/ˈpɒtəri/",
            meaning: "đồ gốm",
            example: "This village is famous for its traditional pottery.",
            exampleVi: "Ngôi làng này nổi tiếng với nghề gốm truyền thống."
          },
          {
            word: "speciality",
            pos: "danh từ",
            ipa: "/ˌspeʃiˈæləti/",
            meaning: "đặc sản",
            example: "Pho is a famous speciality of Ha Noi.",
            exampleVi: "Phở là một đặc sản nổi tiếng của Hà Nội."
          },
          {
            word: "community helper",
            pos: "cụm danh từ",
            ipa: "/kəˈmjuːnəti ˈhelpə(r)/",
            meaning: "người phục vụ cộng đồng (công an, lính cứu hỏa, lao công...)",
            example: "Firefighters and police officers are community helpers.",
            exampleVi: "Lính cứu hỏa và cảnh sát là những người phục vụ cộng đồng."
          },
          {
            word: "pass down",
            pos: "cụm động từ",
            ipa: "/pɑːs daʊn/",
            meaning: "truyền lại (cho thế hệ sau)",
            example: "My grandparents passed down this craft to my parents.",
            exampleVi: "Ông bà tớ đã truyền lại nghề thủ công này cho bố mẹ tớ."
          }
        ],
        grammar: [
          {
            title: "Từ để hỏi trước 'to-infinitive' (Question words before to-V)",
            explanation: "Ta dùng các từ để hỏi (what, where, when, how, who) + to-V sau các động từ như ask, wonder, know, decide, tell, show để diễn tả sự phân vân hoặc hướng dẫn làm gì.",
            formula: "S + V (ask/know/wonder/tell...) + what/where/when/how/who + to + V(nguyên mẫu)",
            examples: [
              "I don't know what to buy for my friend.",
              "Can you tell me how to get to the pottery village?"
            ],
            mistakeWarning: "KHÔNG dùng 'why' trước 'to-V'! (Không có 'I don't know why to go'). Ngoài ra, sau từ để hỏi phải có 'to', nhiều bạn viết thiếu thành 'I don't know what buy' -> SAI!"
          },
          {
            title: "Cụm động từ (Phrasal verbs) trọng tâm Unit 1",
            explanation: "Cụm động từ gồm 1 động từ + 1 tiểu từ (up, down, out, around...), mang nghĩa mới hoàn toàn:\n- pass down: truyền lại\n- find out: tìm hiểu, phát hiện ra\n- look around: đi xem xung quanh\n- cut down on: cắt giảm\n- get on with: hòa thuận với",
            formula: "Verb + Particle (pass down, find out, cut down on, run out of)",
            examples: [
              "We need to cut down on plastic bags.",
              "Let's look around the craft village."
            ],
            mistakeWarning: "Hay nhầm giữa 'cut down' (chặt hạ cây) và 'cut down on' (cắt giảm tiêu thụ cái gì). Thiếu chữ 'on' sẽ bị sai nghĩa!"
          }
        ],
        practice: [
          {
            id: "g9_gs_u1_q1",
            type: "mcq",
            prompt: "Chọn đáp án đúng: We don't know _____ to put the new sofa in the living room.",
            options: ["where", "why", "what", "who"],
            answer: "where",
            explanation: "Hỏi vị trí đặt chiếc ghế sofa ('ở đâu') nên dùng 'where to put'. Lưu ý: 'why' không đứng trước 'to-V'."
          },
          {
            id: "g9_gs_u1_q2",
            type: "mcq",
            prompt: "Chọn cụm động từ đúng: My grandfather _____ the skill of making conical hats to my father.",
            options: ["found out", "looked around", "passed down", "cut down on"],
            answer: "passed down",
            explanation: "'pass down' có nghĩa là truyền lại (nghề nghiệp, kỹ năng) cho thế hệ sau."
          },
          {
            id: "g9_gs_u1_q3",
            type: "fill",
            prompt: "Điền 1 từ còn thiếu: Skilled _____ in Bat Trang village create amazing ceramic vases. (nghệ nhân - số nhiều)",
            answer: "artisans",
            explanation: "'artisan' nghĩa là nghệ nhân; vì động từ 'create' ở dạng số nhiều nên cần 'artisans'."
          },
          {
            id: "g9_gs_u1_q4",
            type: "mcq",
            prompt: "Câu nào sau đây ĐÚNG ngữ pháp?",
            options: [
              "She asked me how make pottery.",
              "She asked me why to make pottery.",
              "She asked me how to make pottery.",
              "She asked me what to making pottery."
            ],
            answer: "She asked me how to make pottery.",
            explanation: "Cấu trúc chuẩn là 'ask someone + question word + to-V' -> 'how to make'."
          },
          {
            id: "g9_gs_u1_q5",
            type: "fill",
            prompt: "Hoàn thành cụm động từ: Our town is trying to cut _____ on noise pollution. (cắt giảm)",
            answer: "down",
            explanation: "'cut down on' có nghĩa là cắt giảm."
          }
        ]
      }
    ]
  },
  advanced: {
    units: [
      {
        id: "unit1",
        title: "Unit 1 (Nâng cao): Ôn thi vào 10 & PET - Trọng âm, Phrasal verbs mở rộng & Viết lại câu",
        description: "Luyện dạng đề tuyển sinh vào Lớp 10: Trọng âm từ 2-3 âm tiết, Phrasal verbs nâng cao và biến đổi câu 'Question word + to-V'.",
        vocab: [
          {
            word: "preserve",
            pos: "động từ",
            ipa: "/prɪˈzɜːv/",
            meaning: "bảo tồn, giữ gìn",
            example: "We must preserve our traditional crafts.",
            exampleVi: "Chúng ta phải bảo tồn các nghề thủ công truyền thống."
          },
          {
            word: "authentic",
            pos: "tính từ",
            ipa: "/ɔːˈθentɪk/",
            meaning: "đích thực, nguyên bản",
            example: "Tourists want to taste authentic local food.",
            exampleVi: "Du khách muốn thưởng thức món ăn địa phương chính gốc."
          },
          {
            word: "run out of",
            pos: "cụm động từ",
            ipa: "/rʌn aʊt əv/",
            meaning: "hết, cạn kiệt cái gì",
            example: "We ran out of clay for making pots.",
            exampleVi: "Chúng tôi đã hết đất sét để làm bình."
          },
          {
            word: "get on with",
            pos: "cụm động từ",
            ipa: "/ɡet ɒn wɪð/",
            meaning: "hòa thuận với (ai đó)",
            example: "Do you get on well with your neighbours?",
            exampleVi: "Bạn có hòa thuận với hàng xóm không?"
          },
          {
            word: "deal with",
            pos: "cụm động từ",
            ipa: "/diːl wɪð/",
            meaning: "giải quyết, đối phó với",
            example: "The local council is dealing with traffic jams.",
            exampleVi: "Hội đồng địa phương đang giải quyết vấn đề tắc đường."
          },
          {
            word: "craftsmanship",
            pos: "danh từ",
            ipa: "/ˈkrɑːftsmənʃɪp/",
            meaning: "tay nghề thủ công tinh xảo",
            example: "The vase shows wonderful craftsmanship.",
            exampleVi: "Chiếc bình thể hiện tay nghề thủ công tuyệt vời."
          }
        ],
        grammar: [
          {
            title: "Quy tắc Trọng âm (Word Stress) hay ra trong đề thi vào 10",
            explanation: "1. Từ tận cùng bằng '-ic', '-tion', '-sion': trọng âm rơi vào âm tiết NGAY TRƯỚC nó (au-'then-tic, tra-'di-tion).\n2. Từ tận cùng bằng '-y' (3 âm tiết trở lên như 'pot-te-ry', 'spe-ci-'al-i-ty', 'com-'mu-ni-ty'): trọng âm thường rơi vào âm thứ 3 từ cuối lên.",
            formula: "-ic / -tion -> âm trước nó (auTHENtic)  |  -ty / -ry -> âm 3 từ cuối (comMUnity, POTtery)",
            examples: [
              "authentic -> âm 2 (/ɔːˈθentɪk/)",
              "community -> âm 2 (/kəˈmjuːnəti/)",
              "handicraft -> âm 1 (/ˈhændikrɑːft/)"
            ],
            mistakeWarning: "Nhiều bạn hay đọc sai trọng âm từ 'artisan': trong từ điển Anh-Anh/Anh-Mỹ hiện đại là /ˌɑːtɪˈzæn/ (âm 3) hoặc /ˈɑːtɪzæn/ (âm 1), nhưng trong đề thi THPT/vào 10 thường tránh từ đa trọng âm và tập trung vào đuôi '-ic' (authentic) và '-ty' (speciality)."
          },
          {
            title: "Biến đổi câu: 'S + don't know + Q-word + S + should + V' -> 'Q-word + to-V'",
            explanation: "Dạng bài viết lại câu kinh điển thi vào 10: rút gọn mệnh đề có 'should' hoặc 'can' sau từ để hỏi thành 'từ để hỏi + to-V'.",
            formula: "I don't know what I should do.  <-->  I don't know what to do.",
            examples: [
              "Tell me where I can buy some handicrafts. = Tell me where to buy some handicrafts."
            ],
            mistakeWarning: "Khi rút gọn thành 'to-V', phải BỎ chủ ngữ và BỎ 'should/can' ở mệnh đề sau!"
          }
        ],
        practice: [
          {
            id: "g9_adv_u1_q1",
            type: "mcq",
            prompt: "[Thi vào 10 - Trọng âm] Chọn từ có trọng âm khác với các từ còn lại:",
            options: ["pottery", "handicraft", "authentic", "village"],
            answer: "authentic",
            explanation: "'pottery', 'handicraft', 'village' đều có trọng âm rơi vào âm tiết thứ 1; còn 'authentic' (đuôi -ic) trọng âm rơi vào âm tiết thứ 2 (/ɔːˈθentɪk/)."
          },
          {
            id: "g9_adv_u1_q2",
            type: "mcq",
            prompt: "[PET / Thi vào 10] If we don't save water, we will _____ it soon.",
            options: ["pass down", "run out of", "get on with", "look around"],
            answer: "run out of",
            explanation: "'run out of' có nghĩa là cạn kiệt, dùng hết."
          },
          {
            id: "g9_adv_u1_q3",
            type: "fill",
            prompt: "[Viết lại câu thi vào 10] She didn't know how she could deal with the problem. -> She didn't know _____ the problem.",
            answer: "how to deal with",
            explanation: "Rút gọn 'how she could deal with' thành 'how to deal with'."
          },
          {
            id: "g9_adv_u1_q4",
            type: "mcq",
            prompt: "[Tìm lỗi sai] Chọn phần sai: 'My sister gets on good with all of her neighbours in the new apartment.'",
            options: ["gets on", "good", "all of", "neighbours"],
            answer: "good",
            explanation: "Động từ 'get on' cần đi với trạng từ 'well' (get on well with: hòa thuận với), không dùng tính từ 'good'."
          },
          {
            id: "g9_adv_u1_q5",
            type: "fill",
            prompt: "Điền 1 động từ có nghĩa là 'bảo tồn, giữ gìn': We should _____ our cultural heritage. (p_es_rve - gõ cả từ)",
            answer: "preserve",
            explanation: "'preserve' (/prɪˈzɜːv/) có nghĩa là bảo tồn, gìn giữ."
          }
        ]
      }
    ]
  }
};

// === ĐỢT 1: LỚP 9 - UNIT 2 ĐẾN UNIT 6 ===
window.ENGLISH_DATA[9].global.units.push(
  {
    id: "unit2",
    title: "Unit 2: City Life",
    description: "Cuộc sống đô thị (bustling, traffic congestion, metro, concrete jungle), So sánh kép (Double comparatives) và Phrasal verbs.",
    vocab: [
      { word: "bustling", pos: "tính từ", ipa: "/ˈbʌslɪŋ/", meaning: "hối hả, nhộn nhịp", example: "Ho Chi Minh City is a bustling metropolis.", exampleVi: "TP. Hồ Chí Minh là một đô thị nhộn nhịp." },
      { word: "traffic congestion", pos: "cụm danh từ", ipa: "/ˈtræfɪk kənˈdʒestʃən/", meaning: "tắc nghẽn giao thông", example: "Traffic congestion is a major issue in big cities.", exampleVi: "Ùn tắc giao thông là vấn đề lớn ở các thành phố lớn." },
      { word: "metro", pos: "danh từ", ipa: "/ˈmetrəʊ/", meaning: "tàu điện ngầm / hệ thống đường sắt đô thị", example: "Taking the metro saves a lot of time.", exampleVi: "Đi tàu điện ngầm tiết kiệm rất nhiều thời gian." },
      { word: "concrete jungle", pos: "cụm danh từ", ipa: "/ˌkɒŋkriːt ˈdʒʌŋɡl/", meaning: "rừng bê tông (khu đô thị toàn nhà cao tầng)", example: "Some people call the city centre a concrete jungle.", exampleVi: "Một số người gọi trung tâm thành phố là rừng bê tông." },
      { word: "pricey", pos: "tính từ", ipa: "/ˈpraɪsi/", meaning: "đắt đỏ (= expensive)", example: "Living in the city centre is quite pricey.", exampleVi: "Sống ở trung tâm thành phố khá đắt đỏ." },
      { word: "carry out", pos: "cụm động từ", ipa: "/ˈkæri aʊt/", meaning: "tiến hành, thực hiện", example: "The city will carry out a new project.", exampleVi: "Thành phố sẽ thực hiện một dự án mới." }
    ],
    grammar: [
      {
        title: "So sánh kép (Double Comparatives): 'The + so sánh hơn..., the + so sánh hơn...'",
        explanation: "Diễn tả 'càng ... thì càng ...'.\n- Ngắn: The + adj-er + S + V, the + adj-er + S + V.\n- Dài: The + more + adj/adv + S + V, the + more + adj/adv + S + V.",
        formula: "The + [more + adj / adj-er] + S + V, the + [more + adj / adj-er] + S + V.",
        examples: ["The bigger the city is, the more crowded it becomes.", "The more you practise, the better you speak."],
        mistakeWarning: "Lỗi sai kinh điển thi vào 10: Quên chữ 'the' ở một trong hai vế, hoặc đưa 'the' xuống cuối mệnh đề ('The city is bigger, the more crowded it is' -> SAI!). Tính từ so sánh hơn phải lên ĐẦU mỗi vế ngay sau 'The'!"
      },
      {
        title: "Cụm động từ trọng tâm Unit 2",
        explanation: "- get around: đi lại, di chuyển quanh\n- carry out: tiến hành, thực hiện\n- come down with: bị ốm / mắc bệnh (cảm cúm)\n- hang out with: đi chơi cùng\n- cut down on: cắt giảm",
        formula: "get around | carry out | come down with | cut down on",
        examples: ["I came down with a cold yesterday."],
        mistakeWarning: "Không nhầm 'carry out' (tiến hành dự án) với 'carry on' (tiếp tục)."
      }
    ],
    practice: [
      { id: "g9_gs_u2_q1", type: "mcq", prompt: "Chọn đáp án đúng: _____ the city gets, _____ the traffic jams become.", options: ["The more crowded / the worse", "More crowded / worse", "The crowdeder / the worst", "The more crowded / the badder"], answer: "The more crowded / the worse", explanation: "So sánh kép: 'The + more + tính từ dài' và bất quy tắc của 'bad' là 'worse' -> 'the worse'." },
      { id: "g9_gs_u2_q2", type: "mcq", prompt: "She didn't go to school today because she _____ a terrible flu.", options: ["carried out", "came down with", "got around", "cut down on"], answer: "came down with", explanation: "'come down with' nghĩa là mắc bệnh nhẹ (cảm, cúm)." },
      { id: "g9_gs_u2_q3", type: "fill", prompt: "Điền tính từ đồng nghĩa với 'expensive' (đắt đỏ): pr_c_y (gõ cả từ)", answer: "pricey", explanation: "'pricey' nghĩa là đắt đỏ." },
      { id: "g9_gs_u2_q4", type: "mcq", prompt: "Cụm từ 'get around' khi nói về giao thông đô thị có nghĩa là:", options: ["đi lại, di chuyển xung quanh", "tiến hành dự án", "cắt giảm chi phí", "xây dựng tàu điện"], answer: "đi lại, di chuyển xung quanh", explanation: "'get around' là đi lại quanh thành phố." },
      { id: "g9_gs_u2_q5", type: "fill", prompt: "Hoàn thành câu so sánh kép: The harder you study, the _____ your grades will be. (tốt hơn)", answer: "better", explanation: "So sánh hơn của 'good' là 'better'." }
    ]
  },
  {
    id: "unit3",
    title: "Unit 3: Healthy Living for Teens",
    description: "Quản lý thời gian & sức khỏe tuổi teen (well-balanced, deadline, counsellor) và Động từ khuyết thiếu trong Câu điều kiện loại 1.",
    vocab: [
      { word: "well-balanced", pos: "tính từ", ipa: "/ˌwel ˈbælənst/", meaning: "cân bằng, điều độ", example: "Keep a well-balanced life between study and rest.", exampleVi: "Hãy giữ cuộc sống cân bằng giữa học tập và nghỉ ngơi." },
      { word: "deadline", pos: "danh từ", ipa: "/ˈdedlaɪn/", meaning: "hạn chót (nộp bài)", example: "I must finish this assignment before the deadline.", exampleVi: "Tớ phải hoàn thành bài tập này trước hạn chót." },
      { word: "counsellor", pos: "danh từ", ipa: "/ˈkaʊnsələ(r)/", meaning: "cố vấn tâm lý / tư vấn viên", example: "Talk to a school counsellor if you feel stressed.", exampleVi: "Hãy nói chuyện với cố vấn học đường nếu bạn thấy căng thẳng." },
      { word: "prioritise", pos: "động từ", ipa: "/praɪˈɒrətaɪz/", meaning: "ưu tiên", example: "Learn how to prioritise your tasks.", exampleVi: "Hãy học cách ưu tiên các nhiệm vụ của bạn." },
      { word: "distraction", pos: "danh từ", ipa: "/dɪˈstrækʃn/", meaning: "điều gây xao nhãng", example: "Turn off TV to avoid distractions.", exampleVi: "Tắt TV để tránh sự xao nhãng." },
      { word: "accomplish", pos: "động từ", ipa: "/əˈkʌmplɪʃ/", meaning: "hoàn thành, đạt được", example: "He accomplished his goal of getting an A.", exampleVi: "Cậu ấy đã đạt được mục tiêu điểm A." }
    ],
    grammar: [
      {
        title: "Động từ khuyết thiếu (Modal Verbs) trong Câu điều kiện loại 1",
        explanation: "Thay vì chỉ dùng 'will' ở mệnh đề chính, ta có thể dùng:\n- 'can' (có thể - khả năng)\n- 'should' (nên - lời khuyên)\n- 'may / might' (có lẽ - khả năng xảy ra)\n- 'must / have to' (phải - sự cần thiết)",
        formula: "If + S + V(HTĐ), S + [can / should / may / might / must] + V(nguyên mẫu).",
        examples: ["If you want to stay healthy, you should eat more vegetables.", "If you finish early, you can hang out with friends."],
        mistakeWarning: "Đọc kỹ ngữ cảnh câu để chọn đúng sắc thái: khuyên bảo -> should; bắt buộc -> must; không chắc chắn -> might; khả năng -> can."
      },
      {
        title: "Cụm từ 'manage one's time' (quản lý thời gian) và 'give priority to' (ưu tiên cho)",
        explanation: "Good time management helps reduce stress.",
        formula: "give priority to + N / V-ing",
        examples: ["You should give priority to your health."],
        mistakeWarning: "Chú ý trọng âm từ 'prioritise' (/praɪˈɒrətaɪz/ - âm 2) và 'accomplish' (/əˈkʌmplɪʃ/ - âm 2)."
      }
    ],
    practice: [
      { id: "g9_gs_u3_q1", type: "mcq", prompt: "If you feel stressed about your exams, you _____ talk to your school counsellor.", options: ["should", "mightn't", "mustn't", "can't"], answer: "should", explanation: "Đưa ra lời khuyên hợp lý trong câu điều kiện loại 1 dùng 'should'." },
      { id: "g9_gs_u3_q2", type: "mcq", prompt: "If you don't start working on the project now, you _____ miss the deadline.", options: ["must", "might", "shouldn't", "have to"], answer: "might", explanation: "Dự đoán khả năng xấu có thể xảy ra dùng 'might' (hoặc 'will')." },
      { id: "g9_gs_u3_q3", type: "fill", prompt: "Điền từ có nghĩa là 'hạn chót': d_adl_ne (gõ cả từ)", answer: "deadline", explanation: "'deadline' là hạn chót." },
      { id: "g9_gs_u3_q4", type: "mcq", prompt: "Động từ 'prioritise' có nghĩa là gì?", options: ["hoàn thành", "trì hoãn", "ưu tiên", "xao nhãng"], answer: "ưu tiên", explanation: "'prioritise' là sắp xếp ưu tiên." },
      { id: "g9_gs_u3_q5", type: "fill", prompt: "Hoàn thành câu: A _____ diet includes enough vegetables, fruit, and protein. (cân bằng)", answer: "well-balanced", acceptableAnswers: ["well-balanced", "balanced"], explanation: "'well-balanced' là cân bằng, điều độ." }
    ]
  },
  {
    id: "unit4",
    title: "Unit 4: Remembering the Past",
    description: "Ký ức quá khứ (monument, heritage, takeaway, ancestor), Thì Quá khứ tiếp diễn và Cấu trúc 'Wish + Past Simple'.",
    vocab: [
      { word: "monument", pos: "danh từ", ipa: "/ˈmɒnjumənt/", meaning: "tượng đài, di tích", example: "We visited an ancient monument in Hue.", exampleVi: "Chúng tớ đã thăm một di tích cổ ở Huế." },
      { word: "takeaway", pos: "danh từ", ipa: "/ˈteɪkəweɪ/", meaning: "đồ ăn mua mang về", example: "Fish and chips is a popular British takeaway.", exampleVi: "Cá và khoai tây chiên là món mang về phổ biến ở Anh." },
      { word: "deep-rooted", pos: "tính từ", ipa: "/ˌdiːp ˈruːtɪd/", meaning: "lâu đời, ăn sâu vào gốc rễ", example: "Ancestor worship is a deep-rooted tradition.", exampleVi: "Thờ cúng tổ tiên là truyền thống lâu đời." },
      { word: "magnificent", pos: "tính từ", ipa: "/mæɡˈnɪfɪsnt/", meaning: "tráng lệ, nguy nga", example: "The palace looks magnificent.", exampleVi: "Cung điện trông thật tráng lệ." },
      { word: "structure", pos: "danh từ", ipa: "/ˈstrʌktʃə(r)/", meaning: "công trình kiến trúc / cấu trúc", example: "This temple is a 500-year-old structure.", exampleVi: "Ngôi đền này là một công trình 500 năm tuổi." },
      { word: "recognise", pos: "động từ", ipa: "/ˈrekəɡnaɪz/", meaning: "công nhận, nhận ra", example: "UNESCO recognised Ha Long Bay as a World Heritage Site.", exampleVi: "UNESCO công nhận Vịnh Hạ Long là Di sản Thế giới." }
    ],
    grammar: [
      {
        title: "Câu ước ở hiện tại: 'S + wish(es) + S + V(Quá khứ đơn)'",
        explanation: "Dùng để diễn tả mong ước không có thật ở hiện tại (ước có thêm thời gian, ước trời không mưa...).\n- Động từ thường: lùi về Quá khứ đơn (V-ed / V2 / didn't + V).\n- Động từ tobe: dùng 'WERE' cho TẤT CẢ các ngôi (I wish I were taller; She wishes she were...).",
        formula: "S + wish(es) + (that) + S + V2/V-ed (hoặc were / weren't).",
        examples: ["I wish I had a time machine.", "She wishes she were at the heritage site now."],
        mistakeWarning: "Lỗi sai hay gặp nhất: Chia động từ sau 'wish' ở thì Hiện tại đơn hoặc dùng 'will' ('I wish I will have...' -> SAI! Phải lùi thì về Quá khứ đơn 'had' / 'could' / 'would'!)."
      },
      {
        title: "Ôn tập Quá khứ tiếp diễn: 'At 8 p.m. yesterday, they were watching...'",
        explanation: "Diễn tả hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ.",
        formula: "S + was/were + V-ing.",
        examples: ["We were visiting the monument when it started to rain."],
        mistakeWarning: "Không dùng Quá khứ đơn khi có giờ cụ thể trong quá khứ ('at 9 a.m. yesterday')."
      }
    ],
    practice: [
      { id: "g9_gs_u4_q1", type: "mcq", prompt: "I wish I _____ enough money to visit Angkor Wat.", options: ["have", "had", "will have", "am having"], answer: "had", explanation: "Câu ước ở hiện tại: sau 'wish' lùi về Quá khứ đơn -> 'had'." },
      { id: "g9_gs_u4_q2", type: "mcq", prompt: "Nam wishes he _____ taller so he could join the basketball team.", options: ["is", "was", "were", "will be"], answer: "were", explanation: "Trong câu ước với động từ tobe, ưu tiên dùng 'were' cho mọi ngôi (chuẩn thi vào 10)." },
      { id: "g9_gs_u4_q3", type: "fill", prompt: "Điền tính từ có nghĩa là 'tráng lệ, nguy nga': m_gn_f_cent (gõ cả từ)", answer: "magnificent", explanation: "'magnificent' là tráng lệ, nguy nga." },
      { id: "g9_gs_u4_q4", type: "mcq", prompt: "At 4 p.m. yesterday, the tourists _____ photos of the ancient temple.", options: ["took", "were taking", "are taking", "take"], answer: "were taking", explanation: "Có thời điểm cụ thể trong quá khứ ('At 4 p.m. yesterday') -> dùng Quá khứ tiếp diễn 'were taking'." },
      { id: "g9_gs_u4_q5", type: "fill", prompt: "Hoàn thành câu: UNESCO _____ Hoi An Ancient Town as a World Heritage Site in 1999. (đã công nhận)", answer: "recognised", acceptableAnswers: ["recognised", "recognized"], explanation: "Quá khứ của 'recognise' là 'recognised' (hoặc 'recognized')." }
    ]
  },
  {
    id: "unit5",
    title: "Unit 5: Our Experiences",
    description: "Trải nghiệm đáng nhớ (eco-tour, exhilarating, snorkelling, campus) và Thì Hiện tại hoàn thành (Present Perfect).",
    vocab: [
      { word: "exhilarating", pos: "tính từ", ipa: "/ɪɡˈzɪləreɪtɪŋ/", meaning: "đầy phấn khích, sảng khoái", example: "Paragliding was an exhilarating experience.", exampleVi: "Chơi dù lượn là một trải nghiệm đầy phấn khích." },
      { word: "eco-tour", pos: "danh từ", ipa: "/ˈiːkəʊ tʊə(r)/", meaning: "chuyến du lịch sinh thái", example: "We joined an eco-tour in Cat Tien National Park.", exampleVi: "Chúng tớ tham gia chuyến du lịch sinh thái ở Vườn quốc gia Cát Tiên." },
      { word: "embarrassing", pos: "tính từ", ipa: "/ɪmˈbærəsɪŋ/", meaning: "ngượng ngùng, xấu hổ (gây xấu hổ)", example: "Forgetting my lines on stage was embarrassing.", exampleVi: "Quên lời thoại trên sân khấu thật ngượng ngùng." },
      { word: "unpleasant", pos: "tính từ", ipa: "/ʌnˈpleznt/", meaning: "khó chịu, không vui", example: "Getting lost in the forest was an unpleasant experience.", exampleVi: "Bị lạc trong rừng là một trải nghiệm khó chịu." },
      { word: "by rote", pos: "cụm trạng từ", ipa: "/baɪ rəʊt/", meaning: "học vẹt, học thuộc lòng máy móc", example: "I used to learn vocabulary by rote.", exampleVi: "Tớ từng học từ vựng theo kiểu học vẹt." },
      { word: "campus", pos: "danh từ", ipa: "/ˈkæmpəs/", meaning: "khuôn viên trường đại học", example: "We toured the university campus.", exampleVi: "Chúng tớ đi tham quan khuôn viên trường đại học." }
    ],
    grammar: [
      {
        title: "Thì Hiện tại hoàn thành (Present Perfect): S + have/has + V3/ed",
        explanation: "Dùng để diễn tả trải nghiệm đã từng làm trong đời (tính đến hiện tại), không nêu rõ thời gian cụ thể.\n- Dấu hiệu: ever (đã từng), never (chưa bao giờ), already, yet, just, recently, for + khoảng thời gian, since + mốc thời gian.",
        formula: "(+) S + have/has + V3/ed  |  (-) S + haven't/hasn't + V3/ed  |  (?) Have/Has + S + (ever) + V3/ed?",
        examples: ["Have you ever ridden a jeep? - Yes, I have. / No, I haven't.", "She has never tried snorkelling before."],
        mistakeWarning: "Phân biệt Hiện tại hoàn thành và Quá khứ đơn:\n- Không có thời gian cụ thể (ever, never, before) -> Hiện tại hoàn thành ('I have visited Sapa.').\n- Có thời gian cụ thể trong quá khứ (last year, in 2022, yesterday) -> Quá khứ đơn ('I visited Sapa last year.')."
      },
      {
        title: "Phân biệt 'gone to' (đã đi và chưa về) và 'been to' (đã từng đến và đã về)",
        explanation: "I have been to Da Lat twice. (Tôi đã từng đến Đà Lạt 2 lần).",
        formula: "have/has been to + [nơi chốn] (kinh nghiệm)",
        examples: ["Have you ever been to Phu Quoc?"],
        mistakeWarning: "Khi nói về trải nghiệm du lịch, luôn dùng 'been to'!"
      }
    ],
    practice: [
      { id: "g9_gs_u5_q1", type: "mcq", prompt: "_____ you ever _____ a mountain before?", options: ["Did / climb", "Have / climbed", "Has / climbed", "Do / climb"], answer: "Have / climbed", explanation: "Có 'ever' và 'before' (trải nghiệm tính đến hiện tại) -> dùng Hiện tại hoàn thành 'Have ... climbed'." },
      { id: "g9_gs_u5_q2", type: "mcq", prompt: "My brother _____ an eco-tour to Cuc Phuong National Park last month.", options: ["has taken", "takes", "took", "will take"], answer: "took", explanation: "Có thời gian xác định trong quá khứ ('last month') -> bắt buộc dùng Quá khứ đơn 'took'." },
      { id: "g9_gs_u5_q3", type: "fill", prompt: "Điền từ có nghĩa là 'đầy phấn khích': exh_l_rating (gõ cả từ)", answer: "exhilarating", explanation: "'exhilarating' là đầy phấn khích." },
      { id: "g9_gs_u5_q4", type: "mcq", prompt: "I have never _____ to Hoi An Ancient Town.", options: ["gone", "been", "went", "go"], answer: "been", explanation: "Nói về trải nghiệm từng đến đâu đó dùng 'have/has been to'." },
      { id: "g9_gs_u5_q5", type: "fill", prompt: "Hoàn thành câu: Learning words by _____ without understanding them is ineffective. (học vẹt)", answer: "rote", explanation: "'learn by rote' là học vẹt." }
    ]
  },
  {
    id: "unit6",
    title: "Unit 6: Vietnamese Lifestyle: Then and Now",
    description: "Lối sống Việt Nam xưa và nay (extended family, nuclear family, opportunity) và Động từ theo sau bởi 'to-V' hoặc 'V-ing'.",
    vocab: [
      { word: "extended family", pos: "cụm danh từ", ipa: "/ɪkˌstendɪd ˈfæməli/", meaning: "đại gia đình (nhiều thế hệ chung sống)", example: "In the past, people lived in extended families.", exampleVi: "Ngày xưa, mọi người sống trong các đại gia đình." },
      { word: "nuclear family", pos: "cụm danh từ", ipa: "/ˌnjuːkliə ˈfæməli/", meaning: "gia đình hạt nhân (chỉ gồm bố mẹ và con cái)", example: "Nowadays, nuclear families are more common.", exampleVi: "Ngày nay, gia đình hạt nhân phổ biến hơn." },
      { word: "generation", pos: "danh từ", ipa: "/ˌdʒenəˈreɪʃn/", meaning: "thế hệ", example: "Three generations live under the same roof.", exampleVi: "Ba thế hệ sống chung dưới một mái nhà." },
      { word: "opportunity", pos: "danh từ", ipa: "/ˌɒpəˈtjuːnəti/", meaning: "cơ hội", example: "Young people have more opportunities to study abroad.", exampleVi: "Giới trẻ có nhiều cơ hội đi du học hơn." },
      { word: "privacy", pos: "danh từ", ipa: "/ˈprɪvəsi/", meaning: "sự riêng tư", example: "Teenagers today value their privacy.", exampleVi: "Tuổi teen ngày nay coi trọng sự riêng tư." },
      { word: "depend on", pos: "cụm động từ", ipa: "/dɪˈpend ɒn/", meaning: "phụ thuộc vào", example: "Children used to depend on their parents.", exampleVi: "Trẻ em từng phụ thuộc vào bố mẹ." }
    ],
    grammar: [
      {
        title: "Động từ + to-V vs Động từ + V-ing (Cực kỳ hay ra thi vào 10!)",
        explanation: "1. Nhóm + to-V: want, decide, hope, plan, promise, agree, refuse, learn, would like.\n2. Nhóm + V-ing: enjoy, avoid, mind, finish, suggest, practise, fancy, detest, spend time.\n3. Nhóm thay đổi nghĩa (remember / forget / stop):\n- remember/forget + to-V: nhớ/quên phải làm gì (chưa làm).\n- remember/forget + V-ing: nhớ/quên đã làm gì trong quá khứ.",
        formula: "decide / plan / promise + to-V  |  enjoy / avoid / mind / finish + V-ing",
        examples: ["They decided to move to a smaller flat.", "My grandpa enjoys telling stories about the past."],
        mistakeWarning: "Chú ý: 'mind' (phiền) luôn đi với V-ing ('Would you mind opening the window?')."
      },
      {
        title: "Cụm từ 'under the same roof' (dưới cùng một mái nhà)",
        explanation: "live under the same roof = sống chung một nhà.",
        formula: "live under the same roof",
        examples: ["Four generations lived under the same roof."],
        mistakeWarning: "Không dùng 'in the same roof'!"
      }
    ],
    practice: [
      { id: "g9_gs_u6_q1", type: "mcq", prompt: "In the past, young people rarely decided _____ far from their parents.", options: ["live", "living", "to live", "lived"], answer: "to live", explanation: "Sau động từ 'decide' luôn dùng 'to + V' -> 'decided to live'." },
      { id: "g9_gs_u6_q2", type: "mcq", prompt: "Would you mind _____ me about life in the 1990s?", options: ["tell", "to tell", "telling", "told"], answer: "telling", explanation: "Sau 'mind' luôn dùng V-ing -> 'telling'." },
      { id: "g9_gs_u6_q3", type: "fill", prompt: "Điền từ có nghĩa là 'sự riêng tư': pr_v_cy (gõ cả từ)", answer: "privacy", explanation: "'privacy' là sự riêng tư." },
      { id: "g9_gs_u6_q4", type: "mcq", prompt: "Gia đình chỉ gồm bố mẹ và con cái gọi là:", options: ["extended family", "nuclear family", "generation", "community"], answer: "nuclear family", explanation: "'nuclear family' là gia đình hạt nhân." },
      { id: "g9_gs_u6_q5", type: "fill", prompt: "Hoàn thành câu: Three generations used to live _____ the same roof. (giới từ)", answer: "under", explanation: "Cụm từ cố định là 'under the same roof'." }
    ]
  }
);

window.ENGLISH_DATA[9].advanced.units.push(
  {
    id: "unit2",
    title: "Unit 2 (Nâng cao): Ôn thi vào 10 & PET - Phát âm nguyên âm đôi & Phrasal Verbs",
    description: "Phân biệt phát âm /aʊ/ - /əʊ/ - /eə/, mở rộng Phrasal verbs thi vào 10 và viết lại câu So sánh kép.",
    vocab: [
      { word: "metropolis", pos: "danh từ", ipa: "/məˈtrɒpəlɪs/", meaning: "đô thị lớn, thủ phủ", example: "Tokyo is a modern metropolis.", exampleVi: "Tokyo là một đô thị hiện đại." },
      { word: "affordable", pos: "tính từ", ipa: "/əˈfɔːdəbl/", meaning: "giá cả phải chăng", example: "Public transport is more affordable than taxis.", exampleVi: "Phương tiện công cộng có giá phải chăng hơn tắc-xi." },
      { word: "liveable", pos: "tính từ", ipa: "/ˈlɪvəbl/", meaning: "đáng sống", example: "Da Nang is known as a liveable city.", exampleVi: "Đà Nẵng được biết đến là thành phố đáng sống." },
      { word: "amenity", pos: "danh từ", ipa: "/əˈmiːnəti/", meaning: "tiện nghi công cộng", example: "The neighbourhood has great amenities like parks and gyms.", exampleVi: "Khu phố có nhiều tiện nghi tuyệt vời như công viên và phòng gym." },
      { word: "get over", pos: "cụm động từ", ipa: "/ɡet ˈəʊvə(r)/", meaning: "vượt qua (bệnh tật, cú sốc)", example: "It took her a week to get over the flu.", exampleVi: "Cô ấy mất một tuần để khỏi cúm." },
      { word: "turn down", pos: "cụm động từ", ipa: "/tɜːn daʊn/", meaning: "từ chối / vặn nhỏ (âm lượng)", example: "He turned down the job offer in the city.", exampleVi: "Anh ấy đã từ chối lời mời làm việc ở thành phố." }
    ],
    grammar: [
      {
        title: "Viết lại câu So sánh kép (Đề thi vào 10)",
        explanation: "Dạng chuẩn: 'As + S1 + V1 (tăng/giảm), S2 + V2 (tăng/giảm).' -> 'The + so sánh hơn + S1 + V1, the + so sánh hơn + S2 + V2.'",
        formula: "As the city grows bigger, traffic gets worse. -> The bigger the city grows, the worse traffic gets.",
        examples: ["If you read more books, you will know more. -> The more books you read, the more you will know."],
        mistakeWarning: "Khi có danh từ đi kèm ('more books', 'more money'), phải kéo cả cụm 'The more + Danh từ' lên đầu vế!"
      },
      {
        title: "Phát âm /aʊ/ vs /əʊ/ vs /eə/ trong Unit 2",
        explanation: "- /aʊ/: downtown, crowded, round, found.\n- /əʊ/: metro, local, slow, grow, coast.\n- /eə/: square, air, share, compare, various.",
        formula: "downtown (/aʊ/) | metro (/əʊ/) | square (/eə/)",
        examples: ["downtown vs. metro"],
        mistakeWarning: "Chú ý 'various' (/ˈveəriəs/) đọc là /eə/!"
      }
    ],
    practice: [
      { id: "g9_adv_u2_q1", type: "mcq", prompt: "[Thi vào 10 - Viết lại câu] As we spend more time in traffic jams, we feel more tired.", options: ["The more time we spend in traffic jams, the tired we feel.", "The more time we spend in traffic jams, the more tired we feel.", "The more we spend time in traffic jams, the more tired we feel.", "More time we spend in traffic jams, more tired we feel."], answer: "The more time we spend in traffic jams, the more tired we feel.", explanation: "Kéo cả cụm 'The more time' lên đầu vế 1, và 'the more tired' lên đầu vế 2." },
      { id: "g9_adv_u2_q2", type: "mcq", prompt: "[PET] She _____ his invitation to the party because she had to revise for exams.", options: ["turned down", "carried out", "got around", "came down with"], answer: "turned down", explanation: "'turn down' nghĩa là từ chối." },
      { id: "g9_adv_u2_q3", type: "fill", prompt: "Điền tính từ có nghĩa là 'đáng sống': l_v_able (gõ cả từ)", answer: "liveable", acceptableAnswers: ["liveable", "livable"], explanation: "'liveable' là đáng sống." },
      { id: "g9_adv_u2_q4", type: "mcq", prompt: "[Phát âm] Chọn từ có phần gạch chân phát âm khác với các từ còn lại:", options: ["d[ow]ntown", "cr[ow]ded", "gr[ow]", "ar[ou]nd"], answer: "gr[ow]", explanation: "downtown, crowded, around phát âm là /aʊ/; còn 'grow' phát âm là /əʊ/." },
      { id: "g9_adv_u2_q5", type: "fill", prompt: "Hoàn thành câu: It took him two weeks to get _____ the bad cold. (vượt qua/khỏi bệnh)", answer: "over", explanation: "'get over' là vượt qua, bình phục." }
    ]
  },
  {
    id: "unit3",
    title: "Unit 3 (Nâng cao): Ôn thi vào 10 & PET - Phát âm /h/ vs /r/ & First Conditional",
    description: "Phân biệt âm /h/ (câm và đọc), /r/, biến đổi câu 'If / Unless' với Modal verbs và từ vựng tâm lý tuổi teen.",
    vocab: [
      { word: "anxiety", pos: "danh từ", ipa: "/æŋˈzaɪəti/", meaning: "sự lo âu", example: "Exam anxiety is common among Grade 9 students.", exampleVi: "Lo âu thi cử rất phổ biến ở học sinh lớp 9." },
      { word: "optimistic", pos: "tính từ", ipa: "/ˌɒptɪˈmɪstɪk/", meaning: "lạc quan", example: "Try to stay optimistic even when facing difficulties.", exampleVi: "Hãy cố gắng lạc quan ngay cả khi gặp khó khăn." },
      { word: "pessimistic", pos: "tính từ", ipa: "/ˌpesɪˈmɪstɪk/", meaning: "bi quan", example: "Don't be pessimistic about your test results.", exampleVi: "Đừng bi quan về kết quả bài kiểm tra." },
      { word: "procrastinate", pos: "động từ", ipa: "/prəˈkræstɪneɪt/", meaning: "trì hoãn, lần lữa", example: "Stop procrastinating and start revising!", exampleVi: "Ngừng trì hoãn và bắt đầu ôn tập đi!" },
      { word: "physical", pos: "tính từ", ipa: "/ˈfɪzɪkl/", meaning: "thuộc về thể chất", example: "Physical exercise reduces mental stress.", exampleVi: "Tập thể dục thể chất giúp giảm căng thẳng tinh thần." },
      { word: "mental", pos: "tính từ", ipa: "/ˈmentl/", meaning: "thuộc về tinh thần", example: "Sleep is vital for mental health.", exampleVi: "Giấc ngủ rất quan trọng cho sức khỏe tinh thần." }
    ],
    grammar: [
      {
        title: "Chữ 'h' câm (Silent /h/) vs chữ 'h' phát âm /h/",
        explanation: "- Chữ 'h' CÂM: honest (/ˈɒnɪst/), hour (/ˈaʊə/), honour (/ˈɒnə/), vehicle (/ˈviːəkl/), exhaust (/ɪɡˈzɔːst/).\n- Chữ 'h' đọc là /h/: healthy, happy, homework, habit, perhaps.",
        formula: "h câm: hour, honest, honour, vehicle, exhaust",
        examples: ["honest vs. healthy"],
        mistakeWarning: "Đề thi vào 10 rất hay cho từ 'vehicle' hoặc 'exhaust' để bẫy chữ 'h' câm!"
      },
      {
        title: "Viết lại câu mệnh lệnh + 'or' sang Câu điều kiện 'If / Unless'",
        explanation: "Study hard, or you will fail. = If you don't study hard, you will fail. = Unless you study hard, you will fail.",
        formula: "V, or S + will... = If S + don't/doesn't + V, S + will...",
        examples: ["Manage your time well, or you may miss the deadline."],
        mistakeWarning: "Khi đổi 'or' sang 'If', nhớ thêm phủ định ('don't/doesn't')!"
      }
    ],
    practice: [
      { id: "g9_adv_u3_q1", type: "mcq", prompt: "[Phát âm - Thi vào 10] Chọn từ có chữ 'h' bị câm:", options: ["[h]abit", "[h]ealthy", "ex[h]aust", "per[h]aps"], answer: "ex[h]aust", explanation: "'exhaust' đọc là /ɪɡˈzɔːst/, chữ 'h' bị câm." },
      { id: "g9_adv_u3_q2", type: "mcq", prompt: "[Viết lại câu] Sleep enough every night, or you will feel tired in class.", options: ["If you sleep enough every night, you will feel tired in class.", "If you don't sleep enough every night, you will feel tired in class.", "Unless you don't sleep enough every night, you will feel tired.", "If you slept enough, you wouldn't feel tired."], answer: "If you don't sleep enough every night, you will feel tired in class.", explanation: "Câu mệnh lệnh + 'or' đổi thành 'If + phủ định' ở hiện tại đơn." },
      { id: "g9_adv_u3_q3", type: "fill", prompt: "Điền tính từ trái nghĩa với 'pessimistic' (bi quan): opt_m_stic (gõ cả từ)", answer: "optimistic", explanation: "'optimistic' là lạc quan." },
      { id: "g9_adv_u3_q4", type: "mcq", prompt: "Động từ 'procrastinate' có nghĩa là gì?", options: ["ưu tiên", "hoàn thành", "trì hoãn", "tập trung"], answer: "trì hoãn", explanation: "'procrastinate' là trì hoãn, chần chừ." },
      { id: "g9_adv_u3_q5", type: "fill", prompt: "Hoàn thành câu: Regular exercise is good for both _____ and mental health. (thuộc thể chất)", answer: "physical", explanation: "'physical' là thuộc về thể chất." }
    ]
  },
  {
    id: "unit4",
    title: "Unit 4 (Nâng cao): Ôn thi vào 10 & PET - 'Wish' (Quá khứ & Tương lai) + Pronunciation /m/ & /l/",
    description: "Phân biệt 3 loại câu ước 'Wish' (hiện tại, quá khứ, tương lai), cấu trúc 'used to' và bài tập chuẩn thi vào 10.",
    vocab: [
      { word: "nostalgia", pos: "danh từ", ipa: "/nɒˈstældʒə/", meaning: "nỗi hoài niệm", example: "Old photos bring a feeling of nostalgia.", exampleVi: "Những bức ảnh cũ mang lại cảm giác hoài niệm." },
      { word: "commemorate", pos: "động từ", ipa: "/kəˈmeməreɪt/", meaning: "tưởng nhớ, kỷ niệm", example: "This monument commemorates national heroes.", exampleVi: "Tượng đài này tưởng nhớ các anh hùng dân tộc." },
      { word: "relic", pos: "danh từ", ipa: "/ˈrelɪk/", meaning: "di vật, cổ vật", example: "The museum displays ancient relics.", exampleVi: "Bảo tàng trưng bày các cổ vật." },
      { word: "customary", pos: "tính từ", ipa: "/ˈkʌstəməri/", meaning: "theo phong tục, thông lệ", example: "It is customary to bow in Japan.", exampleVi: "Cúi chào là thông lệ ở Nhật Bản." },
      { word: "preserve", pos: "động từ", ipa: "/prɪˈzɜːv/", meaning: "bảo tồn", example: "We must preserve historic monuments.", exampleVi: "Chúng ta phải bảo tồn các di tích lịch sử." },
      { word: "barefoot", pos: "trạng từ / tính từ", ipa: "/ˈbeəfʊt/", meaning: "chân trần, đi chân đất", example: "Children used to walk barefoot to school.", exampleVi: "Trẻ em ngày xưa từng đi chân đất đến trường." }
    ],
    grammar: [
      {
        title: "Phân biệt 3 loại câu 'Wish' trong đề thi vào 10",
        explanation: "1. Ước ở HIỆN TẠI (now, today): S + wish + S + V2/ed / were.\n2. Ước ở TƯƠNG LAI (tomorrow, next week): S + wish + S + would/could + V.\n3. Ước trái với QUÁ KHỨ (yesterday, last year): S + wish + S + had + V3/ed.",
        formula: "Hiện tại -> V2/were | Tương lai -> would/could + V | Quá khứ -> had + V3/ed",
        examples: ["I wish I lived near the beach (hiện tại).", "I wish it would stop raining tomorrow (tương lai).", "I wish I had visited Hue last summer (quá khứ)."],
        mistakeWarning: "Đọc kỹ trạng từ thời gian cuối câu ('yesterday' -> had V3/ed, không dùng V2/ed!)."
      },
      {
        title: "Cụm từ 'It's time + S + V2/ed' (Đã đến lúc ai đó phải làm gì)",
        explanation: "Cấu trúc giả định giống 'wish': sau 'It's (high) time + S' chia động từ ở Quá khứ đơn!",
        formula: "It's (high) time + S + V2/V-ed.",
        examples: ["It's high time we preserved our traditions."],
        mistakeWarning: "Không chia Hiện tại đơn sau 'It's time + S'!"
      }
    ],
    practice: [
      { id: "g9_adv_u4_q1", type: "mcq", prompt: "[Thi vào 10] I wish I _____ the ancient citadel when I was in Hue last year.", options: ["visited", "had visited", "would visit", "visit"], answer: "had visited", explanation: "Ước một việc trái với quá khứ ('when I was in Hue last year') -> dùng Quá khứ hoàn thành 'had visited'." },
      { id: "g9_adv_u4_q2", type: "mcq", prompt: "[PET] She wishes the weather _____ sunny tomorrow so they can have a picnic.", options: ["is", "was", "would be", "had been"], answer: "would be", explanation: "Ước cho tương lai ('tomorrow') dùng 'would + V(nguyên mẫu)' -> 'would be'." },
      { id: "g9_adv_u4_q3", type: "fill", prompt: "Điền từ có nghĩa là 'tưởng nhớ, kỷ niệm': c_mm_m_rate (gõ cả từ)", answer: "commemorate", explanation: "'commemorate' là tưởng nhớ, kỷ niệm." },
      { id: "g9_adv_u4_q4", type: "mcq", prompt: "It's high time the government _____ stricter laws to protect heritage sites.", options: ["pass", "passes", "passed", "will pass"], answer: "passed", explanation: "Cấu trúc giả định 'It's high time + S + V2/ed' -> 'passed'." },
      { id: "g9_adv_u4_q5", type: "fill", prompt: "Hoàn thành câu: In the past, many village children went to school _____. (đi chân đất)", answer: "barefoot", explanation: "'barefoot' là chân trần, đi chân đất." }
    ]
  },
  {
    id: "unit5",
    title: "Unit 5 (Nâng cao): Ôn thi vào 10 & PET - Present Perfect vs Past Simple Transformations",
    description: "6 công thức biến đổi câu kinh điển giữa Hiện tại hoàn thành và Quá khứ đơn trong đề thi vào Lớp 10.",
    vocab: [
      { word: "memorable", pos: "tính từ", ipa: "/ˈmemərəbl/", meaning: "đáng nhớ", example: "Climbing Fansipan was a memorable experience.", exampleVi: "Leo đỉnh Fansipan là một trải nghiệm đáng nhớ." },
      { word: "thrilling", pos: "tính từ", ipa: "/ˈθrɪlɪŋ/", meaning: "hồi hộp, ly kỳ", example: "We went on a thrilling jeep tour.", exampleVi: "Chúng tớ đã đi tour xe jeep đầy hồi hộp." },
      { word: "helpless", pos: "tính từ", ipa: "/ˈhelpləs/", meaning: "bất lực, không biết làm gì", example: "I felt helpless when I lost my passport.", exampleVi: "Tớ thấy bất lực khi làm mất hộ chiếu." },
      { word: "confidence", pos: "danh từ", ipa: "/ˈkɒnfɪdəns/", meaning: "sự tự tin", example: "Travelling alone boosts your confidence.", exampleVi: "Đi du lịch một mình giúp tăng sự tự tin." },
      { word: "humiliating", pos: "tính từ", ipa: "/hjuːˈmɪlieɪtɪŋ/", meaning: "bẽ bàng, xấu hổ", example: "It was a humiliating mistake.", exampleVi: "Đó là một sai lầm bẽ bàng." },
      { word: "firsthand", pos: "tính từ / trạng từ", ipa: "/ˌfɜːstˈhænd/", meaning: "trực tiếp, tận mắt", example: "We gained firsthand experience of village life.", exampleVi: "Chúng tớ có trải nghiệm trực tiếp về đời sống làng quê." }
    ],
    grammar: [
      {
        title: "4 công thức viết lại câu Hiện tại hoàn thành <-> Quá khứ đơn (Trọng tâm thi vào 10)",
        explanation: "1. S + have/has + not + V3/ed + for [time]. <-> S + last + V2/ed + [time] + ago.\n2. This is the first time + S + have/has + V3/ed. <-> S + have/has + never + V3/ed + before.\n3. S + started/began + V-ing/to-V + [time] ago. <-> S + have/has + V3/ed + for [time].",
        formula: "haven't done ... for 2 years = last did ... 2 years ago\nThis is the first time I have... = I have never ... before",
        examples: ["I haven't gone camping for 3 years. = I last went camping 3 years ago."],
        mistakeWarning: "Bẫy hay gặp: Dùng 'for' với 'last' ('I last went there for 3 years' -> SAI! Phải dùng '3 years ago'!)."
      },
      {
        title: "Phát âm /j/ (yes, university) và /w/ (when, one)",
        explanation: "Từ 'one' (/wʌn/) bắt đầu bằng âm /w/. Từ 'university, useful, European' bắt đầu bằng âm /j/.",
        formula: "one -> /w/ | European, useful -> /j/",
        examples: ["a useful experience | a one-day eco-tour"],
        mistakeWarning: "Không nhầm chữ cái đầu với âm đầu!"
      }
    ],
    practice: [
      { id: "g9_adv_u5_q1", type: "mcq", prompt: "[Thi vào 10] I haven't been on an eco-tour for two years.", options: ["I last went on an eco-tour two years ago.", "I last went on an eco-tour for two years.", "I didn't go on an eco-tour two years ago.", "It's two years since I have gone on an eco-tour."], answer: "I last went on an eco-tour two years ago.", explanation: "'haven't + V3/ed + for [time]' = 'last + V2/ed + [time] ago'." },
      { id: "g9_adv_u5_q2", type: "mcq", prompt: "[Viết lại câu] This is the first time she has tried snorkelling.", options: ["She has tried snorkelling before.", "She has never tried snorkelling before.", "She last tried snorkelling a long time ago.", "She didn't try snorkelling before."], answer: "She has never tried snorkelling before.", explanation: "'This is the first time...' = 'S + have/has + never + V3/ed + before'." },
      { id: "g9_adv_u5_q3", type: "fill", prompt: "Điền tính từ có nghĩa là 'đáng nhớ': m_m_r_ble (gõ cả từ)", answer: "memorable", explanation: "'memorable' là đáng nhớ." },
      { id: "g9_adv_u5_q4", type: "mcq", prompt: "My brother started learning English five years ago. -> My brother _____ English for five years.", options: ["learned", "has learned", "is learning", "learns"], answer: "has learned", explanation: "'started ... ago' chuyển sang Hiện tại hoàn thành 'has learned ... for five years'." },
      { id: "g9_adv_u5_q5", type: "fill", prompt: "Hoàn thành câu: Public speaking helps students build their _____. (sự tự tin)", answer: "confidence", explanation: "'confidence' là sự tự tin." }
    ]
  },
  {
    id: "unit6",
    title: "Unit 6 (Nâng cao): Ôn thi vào 10 & PET - Verb Patterns (remember/stop/try) & Lifestyle",
    description: "Phân biệt nghĩa của 'remember / forget / stop / try / regret' khi đi với to-V vs V-ing (bẫy cực hay ra thi vào 10).",
    vocab: [
      { word: "generation gap", pos: "cụm danh từ", ipa: "/ˌdʒenəˈreɪʃn ɡæp/", meaning: "khoảng cách thế hệ", example: "The generation gap causes some disagreements.", exampleVi: "Khoảng cách thế hệ gây ra một số bất đồng." },
      { word: "democratic", pos: "tính từ", ipa: "/ˌdeməˈkrætɪk/", meaning: "dân chủ, bình đẳng", example: "Modern families are more democratic.", exampleVi: "Gia đình hiện đại dân chủ hơn." },
      { word: "dye", pos: "động từ", ipa: "/daɪ/", meaning: "nhuộm (tóc, vải)", example: "Some teens dye their hair bright colours.", exampleVi: "Một số bạn trẻ nhuộm tóc màu sáng." },
      { word: "pursue", pos: "động từ", ipa: "/pəˈsjuː/", meaning: "theo đuổi (ước mơ, sự nghiệp)", example: "She decided to pursue her dream.", exampleVi: "Cô ấy quyết định theo đuổi ước mơ." },
      { word: "obedient", pos: "tính từ", ipa: "/əˈbiːdiənt/", meaning: "vâng lời, ngoan ngoãn", example: "Children were expected to be obedient.", exampleVi: "Trẻ em từng được kỳ vọng phải vâng lời." },
      { word: "take notes", pos: "cụm động từ", ipa: "/teɪk nəʊts/", meaning: "ghi chép", example: "Remember to take notes during the lecture.", exampleVi: "Hãy nhớ ghi chép trong giờ giảng." }
    ],
    grammar: [
      {
        title: "Cặp động từ đổi nghĩa: 'to-V' vs 'V-ing' (Đề thi vào 10)",
        explanation: "1. stop + to-V: dừng lại ĐỂ làm việc khác | stop + V-ing: dừng hẳn việc đang làm.\n2. remember/forget + to-V: nhớ/quên PHẢI làm (chưa làm) | + V-ing: nhớ/quên ĐÃ làm (trong quá khứ).\n3. try + to-V: cố gắng | try + V-ing: thử làm.",
        formula: "stop V-ing (bỏ hẳn) vs stop to-V (dừng để làm)\nremember to-V (nhớ phải làm) vs V-ing (nhớ đã làm)",
        examples: ["He stopped smoking last year. (bỏ thuốc)", "I'll never forget visiting Sa Pa. (nhớ đã từng đi)"],
        mistakeWarning: "Đọc kỹ nghĩa tiếng Việt của câu để chọn 'to-V' hay 'V-ing'!"
      },
      {
        title: "Cấu trúc 'allow / permit + O + to-V' vs 'allow + V-ing'",
        explanation: "My parents don't allow me to dye my hair. (Có tân ngữ 'me' -> to-V). They don't allow smoking here. (Không có tân ngữ -> V-ing).",
        formula: "allow + O + to-V  |  allow + V-ing",
        examples: ["Parents allow teens to choose their own hobbies."],
        mistakeWarning: "Kiểm tra xem ngay sau 'allow' có tân ngữ chỉ người hay không!"
      }
    ],
    practice: [
      { id: "g9_adv_u6_q1", type: "mcq", prompt: "[Thi vào 10] On the way home, Nam stopped _____ some traditional cakes for his grandma.", options: ["buy", "buying", "to buy", "bought"], answer: "to buy", explanation: "Dừng lại trên đường ĐỂ làm việc khác (mua bánh) -> dùng 'stopped to buy'." },
      { id: "g9_adv_u6_q2", type: "mcq", prompt: "[PET] I will never forget _____ the terraced fields in Mu Cang Chai for the first time.", options: ["see", "to see", "seeing", "saw"], answer: "seeing", explanation: "Nhớ/quên một kỷ niệm ĐÃ xảy ra trong quá khứ -> dùng V-ing ('seeing')." },
      { id: "g9_adv_u6_q3", type: "fill", prompt: "Điền từ có nghĩa là 'theo đuổi (ước mơ)': p_rs_e (gõ cả từ)", answer: "pursue", explanation: "'pursue' là theo đuổi." },
      { id: "g9_adv_u6_q4", type: "mcq", prompt: "My parents don't allow me _____ my hair.", options: ["dye", "to dye", "dyeing", "dyed"], answer: "to dye", explanation: "Có tân ngữ 'me' sau 'allow' -> dùng 'to + V' ('to dye')." },
      { id: "g9_adv_u6_q5", type: "fill", prompt: "Hoàn thành câu: The _____ gap between parents and teenagers is narrowing. (thế hệ)", answer: "generation", explanation: "'generation gap' là khoảng cách thế hệ." }
    ]
  }
);

// === ĐỢT 2: LỚP 9 - UNIT 7 ĐẾN UNIT 12 ===
window.ENGLISH_DATA[9].global.units.push(
  {
    id: "unit7",
    title: "Unit 7: Natural Wonders of the World",
    description: "Kỳ quan thiên nhiên thế giới (coral reef, biodiversity, paradise, sustainable) và Câu tường thuật câu hỏi Yes/No.",
    vocab: [
      { word: "coral reef", pos: "cụm danh từ", ipa: "/ˈkɒrəl riːf/", meaning: "rạn san hô", example: "The Great Barrier Reef is the largest coral reef.", exampleVi: "Rạn san hô Great Barrier là rạn san hô lớn nhất." },
      { word: "paradise", pos: "danh từ", ipa: "/ˈpærədaɪs/", meaning: "thiên đường", example: "Ha Long Bay is a paradise for tourists.", exampleVi: "Vịnh Hạ Long là thiên đường cho du khách." },
      { word: "sustainable", pos: "tính từ", ipa: "/səˈsteɪnəbl/", meaning: "bền vững", example: "We should promote sustainable tourism.", exampleVi: "Chúng ta nên thúc đẩy du lịch bền vững." },
      { word: "hesitate", pos: "động từ", ipa: "/ˈhezɪteɪt/", meaning: "do dự, ngần ngại", example: "Don't hesitate to visit Phong Nha Cave.", exampleVi: "Đừng ngần ngại đến thăm động Phong Nha." },
      { word: "peak", pos: "danh từ", ipa: "/piːk/", meaning: "đỉnh (núi)", example: "Fansipan is the highest peak in Indochina.", exampleVi: "Fansipan là đỉnh núi cao nhất Đông Dương." },
      { word: "annual", pos: "tính từ", ipa: "/ˈænjuəl/", meaning: "hàng năm, thường niên", example: "The festival is an annual event.", exampleVi: "Lễ hội này là một sự kiện thường niên." }
    ],
    grammar: [
      {
        title: "Câu tường thuật câu hỏi Yes/No (Reported Speech: Yes/No Questions)",
        explanation: "Dùng 'asked (+ O) / wanted to know + if / whether + S + V(lùi thì)'.\nLưu ý: Bỏ 'do/does/did', không đảo trợ động từ lên trước chủ ngữ, và lùi thì (Hiện tại đơn -> Quá khứ đơn, Quá khứ đơn -> Quá khứ hoàn thành, will -> would, can -> could).",
        formula: "S + asked (O) + if / whether + S + V(lùi thì).",
        examples: ["'Is Ha Long Bay in Viet Nam?' -> She asked me if Ha Long Bay was in Viet Nam.", "'Did you see the waterfall?' -> He asked if I had seen the waterfall."],
        mistakeWarning: "Không dùng 'that' thay cho 'if / whether' trong câu tường thuật câu hỏi Yes/No!"
      },
      {
        title: "Cụm từ 'permission to V' (sự cho phép làm gì)",
        explanation: "ask for permission to enter (xin phép được vào).",
        formula: "permission to + V(nguyên mẫu)",
        examples: ["Tourists need permission to explore the cave."],
        mistakeWarning: "Không nhầm 'permit' (động từ: cho phép) với 'permission' (danh từ: sự cho phép)."
      }
    ],
    practice: [
      { id: "g9_gs_u7_q1", type: "mcq", prompt: "Chuyển sang câu tường thuật: 'Do you want to visit the Grand Canyon?' Lan asked me.", options: ["Lan asked me if I wanted to visit the Grand Canyon.", "Lan asked me if did I want to visit the Grand Canyon.", "Lan asked me that I wanted to visit the Grand Canyon.", "Lan asked me whether I want to visit the Grand Canyon."], answer: "Lan asked me if I wanted to visit the Grand Canyon.", explanation: "Câu hỏi Yes/No dùng 'if', bỏ 'do', giữ trật tự S + V và lùi 'want' -> 'wanted'." },
      { id: "g9_gs_u7_q2", type: "mcq", prompt: "Tính từ 'sustainable' có nghĩa là gì?", options: ["hàng năm", "bền vững", "do dự", "nguy hiểm"], answer: "bền vững", explanation: "'sustainable' là bền vững." },
      { id: "g9_gs_u7_q3", type: "fill", prompt: "Điền từ có nghĩa là 'thiên đường': p_r_dise (gõ cả từ)", answer: "paradise", explanation: "'paradise' là thiên đường." },
      { id: "g9_gs_u7_q4", type: "mcq", prompt: "She asked the tour guide _____ she could take photos inside the cave.", options: ["that", "whether", "what", "did"], answer: "whether", explanation: "Tường thuật câu hỏi Yes/No dùng 'if' hoặc 'whether'." },
      { id: "g9_gs_u7_q5", type: "fill", prompt: "Hoàn thành câu: Mount Everest is the highest _____ in the world. (đỉnh núi)", answer: "peak", explanation: "'peak' là đỉnh núi." }
    ]
  },
  {
    id: "unit8",
    title: "Unit 8: Tourism",
    description: "Du lịch (package tour, itinerary, self-guided, homestay) và Đại từ quan hệ (who, which, whose).",
    vocab: [
      { word: "package tour", pos: "cụm danh từ", ipa: "/ˈpækɪdʒ tʊə(r)/", meaning: "tour du lịch trọn gói", example: "My parents booked a package tour to Da Nang.", exampleVi: "Bố mẹ tớ đã đặt một tour trọn gói đi Đà Nẵng." },
      { word: "itinerary", pos: "danh từ", ipa: "/aɪˈtɪnərəri/", meaning: "lịch trình (chuyến đi)", example: "The travel agency sent us the itinerary.", exampleVi: "Công ty du lịch đã gửi cho chúng tớ lịch trình." },
      { word: "self-guided", pos: "tính từ", ipa: "/ˌself ˈɡaɪdɪd/", meaning: "tự túc, không có hướng dẫn viên", example: "Young people often prefer self-guided tours.", exampleVi: "Giới trẻ thường thích các chuyến du lịch tự túc." },
      { word: "homestay", pos: "danh từ", ipa: "/ˈhəʊmsteɪ/", meaning: "nhà dân cho khách du lịch ở trọ", example: "We stayed at a cosy homestay in Sa Pa.", exampleVi: "Chúng tớ đã ở tại một homestay ấm cúng ở Sa Pa." },
      { word: "ruinous", pos: "tính từ", ipa: "/ˈruːɪnəs/", meaning: "bị tàn phá, đổ nát", example: "They visited the ruinous site of the old palace.", exampleVi: "Họ đã thăm khu phế tích của cung điện cũ." },
      { word: "smooth", pos: "tính từ", ipa: "/smuːð/", meaning: "suôn sẻ, êm đẹp", example: "We had a smooth flight to Bangkok.", exampleVi: "Chúng tớ có một chuyến bay suôn sẻ tới Bangkok." }
    ],
    grammar: [
      {
        title: "Đại từ quan hệ: 'who' (người), 'which' (vật/việc), 'whose' (sở hữu của người/vật)",
        explanation: "- 'who': thay cho danh từ chỉ NGƯỜI làm chủ ngữ hoặc tân ngữ (The tour guide who helped us...).\n- 'which': thay cho danh từ chỉ VẬT/SỰ VIỆC (The itinerary which you sent...).\n- 'whose': chỉ SỞ HỮU (luôn có Danh từ đứng ngay sau 'whose': The tourist whose passport was lost...).",
        formula: "Người + who + V/S  |  Vật + which + V/S  |  Người/Vật + whose + Danh từ",
        examples: ["The homestay which we booked is near the beach.", "That is the man whose suitcase was missing."],
        mistakeWarning: "Lỗi sai hay gặp nhất:\n1. Dùng cả đại từ quan hệ và đại từ lặp lại ('The hotel which we stayed in IT' -> SAI! Bỏ 'it' đi!).\n2. Nhầm 'who's' (who is) với 'whose' (của người mà)."
      },
      {
        title: "Phát âm 'itinerary' (/aɪˈtɪnərəri/)",
        explanation: "Trọng âm rơi vào âm tiết thứ 2: i-TI-ne-ra-ry.",
        formula: "i'tinerary (âm 2)",
        examples: ["Check your itinerary carefully."],
        mistakeWarning: "Không nhầm 'tour' (chuyến đi) với 'tourist' (khách du lịch)."
      }
    ],
    practice: [
      { id: "g9_gs_u8_q1", type: "mcq", prompt: "Chọn đại từ quan hệ đúng: The travel agency _____ organised our trip is very reliable.", options: ["who", "which", "whose", "where"], answer: "which", explanation: "'The travel agency' (công ty du lịch) là tổ chức/vật -> dùng 'which'." },
      { id: "g9_gs_u8_q2", type: "mcq", prompt: "That is the tourist _____ camera was stolen on the bus.", options: ["who", "which", "whose", "whom"], answer: "whose", explanation: "Ngay sau chỗ trống là danh từ 'camera' thuộc sở hữu của 'the tourist' -> dùng 'whose'." },
      { id: "g9_gs_u8_q3", type: "fill", prompt: "Điền từ có nghĩa là 'lịch trình chuyến đi': it_n_rary (gõ cả từ)", answer: "itinerary", explanation: "'itinerary' là lịch trình chuyến đi." },
      { id: "g9_gs_u8_q4", type: "mcq", prompt: "Chuyến du lịch đã bao gồm vé máy bay, khách sạn và hướng dẫn viên gọi là:", options: ["self-guided tour", "package tour", "homestay", "itinerary"], answer: "package tour", explanation: "'package tour' là tour du lịch trọn gói." },
      { id: "g9_gs_u8_q5", type: "fill", prompt: "Điền đại từ quan hệ: The tour guide _____ showed us around Hue was very knowledgeable.", answer: "who", acceptableAnswers: ["who", "that"], explanation: "Thay cho danh từ chỉ người 'The tour guide' làm chủ ngữ -> dùng 'who' (hoặc 'that')." }
    ]
  },
  {
    id: "unit9",
    title: "Unit 9: World Englishes",
    description: "Tiếng Anh trên thế giới (bilingual, concentric, fluent, official language) và Mệnh đề quan hệ xác định (Defining relative clauses).",
    vocab: [
      { word: "bilingual", pos: "tính từ", ipa: "/ˌbaɪˈlɪŋɡwəl/", meaning: "song ngữ", example: "She is bilingual in English and Vietnamese.", exampleVi: "Cô ấy nói thông thạo cả tiếng Anh và tiếng Việt." },
      { word: "fluent", pos: "tính từ", ipa: "/ˈfluːənt/", meaning: "trôi chảy, lưu loát", example: "He is fluent in spoken English.", exampleVi: "Cậu ấy nói tiếng Anh rất trôi chảy." },
      { word: "concentric", pos: "tính từ", ipa: "/kənˈsentrɪk/", meaning: "đồng tâm", example: "Kachru proposed the three concentric circles of English.", exampleVi: "Kachru đã đề xuất mô hình ba vòng tròn đồng tâm của tiếng Anh." },
      { word: "immigrant", pos: "danh từ", ipa: "/ˈɪmɪɡrənt/", meaning: "người nhập cư", example: "Immigrants bring diverse cultures to a country.", exampleVi: "Người nhập cư mang lại văn hóa đa dạng cho một quốc gia." },
      { word: "look up", pos: "cụm động từ", ipa: "/lʊk ʌp/", meaning: "tra cứu (từ điển, thông tin)", example: "Look up new words in a dictionary.", exampleVi: "Hãy tra cứu từ mới trong từ điển." },
      { word: "pick up", pos: "cụm động từ", ipa: "/pɪk ʌp/", meaning: "học lỏm, tiếp thu tự nhiên (ngôn ngữ)", example: "She picked up some Spanish while living in Madrid.", exampleVi: "Cô ấy học được chút tiếng Tây Ban Nha khi sống ở Madrid." }
    ],
    grammar: [
      {
        title: "Mệnh đề quan hệ xác định (Defining Relative Clauses)",
        explanation: "Cung cấp thông tin BẮT BUỘC để xác định rõ danh từ đứng trước (KHÔNG có dấu phẩy!).\n- Có thể dùng 'that' thay cho 'who / which'.\n- Có thể lược bỏ đại từ quan hệ (who/which/that) khi nó làm TÂN NGỮ (tức là ngay sau nó có một Chủ ngữ + Động từ khác: 'The language (which) she speaks is English.').",
        formula: "N + [who / which / that] + V... (làm chủ ngữ -> KHÔNG bỏ)\nN + [(who/which/that)] + S + V... (làm tân ngữ -> có thể bỏ)",
        examples: ["The dictionary that I bought yesterday is very useful.", "English is a language spoken by millions of people."],
        mistakeWarning: "Không bao giờ dùng dấu phẩy (,) trong mệnh đề quan hệ xác định, và KHÔNG bỏ đại từ quan hệ nếu ngay sau nó là Động từ!"
      },
      {
        title: "Cụm từ 'be fluent in' (thành thạo ngôn ngữ) và 'translate ... into' (dịch sang)",
        explanation: "fluent in English | translate a text from English into Vietnamese.",
        formula: "fluent in + [ngôn ngữ] | translate [A] into [B]",
        examples: ["Can you translate this sentence into Vietnamese?"],
        mistakeWarning: "Dùng 'in' sau 'fluent' và 'into' sau 'translate'."
      }
    ],
    practice: [
      { id: "g9_gs_u9_q1", type: "mcq", prompt: "Chọn đáp án đúng: A person _____ speaks two languages fluently is called a bilingual.", options: ["which", "who", "whose", "whom"], answer: "who", explanation: "Thay cho danh từ chỉ người ('A person') làm chủ ngữ -> dùng 'who'." },
      { id: "g9_gs_u9_q2", type: "mcq", prompt: "She _____ some French when she worked in Paris for six months.", options: ["looked up", "picked up", "copied into", "went over"], answer: "picked up", explanation: "'pick up' (một ngôn ngữ) nghĩa là học tự nhiên qua giao tiếp." },
      { id: "g9_gs_u9_q3", type: "fill", prompt: "Điền tính từ có nghĩa là 'lưu loát, trôi chảy': fl_ent (gõ cả từ)", answer: "fluent", explanation: "'fluent' là lưu loát, trôi chảy." },
      { id: "g9_gs_u9_q4", type: "mcq", prompt: "Trong câu nào đại từ quan hệ có thể lược bỏ?", options: ["The boy who sits next to me is from Singapore.", "The book which is on the desk is a dictionary.", "The English course which I joined last month is great.", "The girl whose accent is British is my classmate."], answer: "The English course which I joined last month is great.", explanation: "Sau 'which' là chủ ngữ 'I' + động từ 'joined' -> 'which' làm tân ngữ nên có thể lược bỏ." },
      { id: "g9_gs_u9_q5", type: "fill", prompt: "Hoàn thành câu: If you don't know a word, _____ it up in an online dictionary. (tra cứu)", answer: "look", explanation: "'look up' là tra cứu." }
    ]
  },
  {
    id: "unit10",
    title: "Unit 10: Planet Earth",
    description: "Hệ sinh thái Trái Đất (flora and fauna, food chain, habitat loss) và Mệnh đề quan hệ không xác định (Non-defining relative clauses).",
    vocab: [
      { word: "flora and fauna", pos: "cụm danh từ", ipa: "/ˌflɔːrə ænd ˈfɔːnə/", meaning: "hệ thực vật và động vật", example: "Cuc Phuong has rich flora and fauna.", exampleVi: "Cúc Phương có hệ động thực vật phong phú." },
      { word: "food chain", pos: "cụm danh từ", ipa: "/ˈfuːd tʃeɪn/", meaning: "chuỗi thức ăn", example: "Every species plays a role in the food chain.", exampleVi: "Mỗi loài đều đóng vai trò trong chuỗi thức ăn." },
      { word: "habitat loss", pos: "cụm danh từ", ipa: "/ˈhæbɪtæt lɒs/", meaning: "sự mất môi trường sống", example: "Habitat loss threatens wild animals.", exampleVi: "Mất môi trường sống đe dọa động vật hoang dã." },
      { word: "ecological balance", pos: "cụm danh từ", ipa: "/ˌiːkəˈlɒdʒɪkl ˈbæləns/", meaning: "cân bằng sinh thái", example: "We must protect the ecological balance.", exampleVi: "Chúng ta phải bảo vệ sự cân bằng sinh thái." },
      { word: "liquid water", pos: "cụm danh từ", ipa: "/ˈlɪkwɪd ˈwɔːtə(r)/", meaning: "nước ở thể lỏng", example: "Earth has liquid water on its surface.", exampleVi: "Trái Đất có nước lỏng trên bề mặt." },
      { word: "nature reserve", pos: "cụm danh từ", ipa: "/ˈneɪtʃə rɪˈzɜːv/", meaning: "khu bảo tồn thiên nhiên", example: "Animals are safe inside a nature reserve.", exampleVi: "Động vật được an toàn trong khu bảo tồn thiên nhiên." }
    ],
    grammar: [
      {
        title: "Mệnh đề quan hệ KHÔNG xác định (Non-defining Relative Clauses)",
        explanation: "Cung cấp thêm thông tin phụ cho danh từ ĐÃ XÁC ĐỊNH (tên riêng: Ha Long Bay, Earth; hoặc có this/that/these/those/my/your...).\n- BẮT BUỘC có dấu phẩy (,) ngăn cách!\n- KHÔNG ĐƯỢC dùng 'that' và KHÔNG ĐƯỢC lược bỏ đại từ quan hệ!",
        formula: "[Tên riêng / this / my + N], who / which / whose + ..., + V.",
        examples: ["Planet Earth, which is the third planet from the Sun, supports life.", "My uncle, who is a biologist, studies rainforests."],
        mistakeWarning: "Lỗi sai kinh điển thi vào 10: Thấy dấu phẩy (,) ở mệnh đề quan hệ mà vẫn chọn 'that' -> SAI 100%! Có dấu phẩy TUYỆT ĐỐI không dùng 'that'!"
      },
      {
        title: "Phân biệt 'flora' (thực vật) và 'fauna' (động vật)",
        explanation: "flora = plants (thực vật). fauna = animals (động vật).",
        formula: "flora and fauna = plants and animals",
        examples: ["The island's flora and fauna are unique."],
        mistakeWarning: "Ghi nhớ cặp từ đồng bộ này."
      }
    ],
    practice: [
      { id: "g9_gs_u10_q1", type: "mcq", prompt: "Chọn đáp án đúng: The Pacific Ocean, _____ is the largest ocean on Earth, covers one-third of the planet.", options: ["that", "which", "who", "what"], answer: "which", explanation: "Đây là mệnh đề quan hệ không xác định (có dấu phẩy và tên riêng 'The Pacific Ocean') nên KHÔNG dùng 'that', phải dùng 'which'." },
      { id: "g9_gs_u10_q2", type: "mcq", prompt: "Ms. Hoa, _____ teaches us Biology, loves planting trees.", options: ["that", "whom", "who", "whose"], answer: "who", explanation: "Thay cho người làm chủ ngữ sau dấu phẩy -> dùng 'who' (không dùng 'that')." },
      { id: "g9_gs_u10_q3", type: "fill", prompt: "Điền từ còn thiếu: Protecting forests helps keep the ecological _____. (sự cân bằng)", answer: "balance", explanation: "'ecological balance' là cân bằng sinh thái." },
      { id: "g9_gs_u10_q4", type: "mcq", prompt: "Cụm từ 'flora and fauna' có nghĩa là gì?", options: ["đất và nước", "rừng và biển", "hệ thực vật và động vật", "chuỗi thức ăn"], answer: "hệ thực vật và động vật", explanation: "'flora' là thực vật, 'fauna' là động vật." },
      { id: "g9_gs_u10_q5", type: "fill", prompt: "Hoàn thành câu: Deforestation leads to _____ loss for wild animals. (môi trường sống)", answer: "habitat", explanation: "'habitat loss' là sự mất môi trường sống." }
    ]
  },
  {
    id: "unit11",
    title: "Unit 11: Electronic Devices",
    description: "Thiết bị điện tử hiện đại (camcorder, portable, smartwatch, e-reader) và Cấu trúc 'suggest / advise / recommend'.",
    vocab: [
      { word: "camcorder", pos: "danh từ", ipa: "/ˈkæmkɔːdə(r)/", meaning: "máy quay phim cầm tay", example: "He used a camcorder to record the trip.", exampleVi: "Cậu ấy dùng máy quay cầm tay để ghi lại chuyến đi." },
      { word: "portable", pos: "tính từ", ipa: "/ˈpɔːtəbl/", meaning: "nhỏ gọn, có thể mang theo", example: "Laptops and tablets are portable devices.", exampleVi: "Laptop và máy tính bảng là những thiết bị di động nhỏ gọn." },
      { word: "smartwatch", pos: "danh từ", ipa: "/ˈsmɑːtwɒtʃ/", meaning: "đồng hồ thông minh", example: "A smartwatch can track your heart rate.", exampleVi: "Đồng hồ thông minh có thể theo dõi nhịp tim." },
      { word: "e-reader", pos: "danh từ", ipa: "/ˈiː riːdə(r)/", meaning: "máy đọc sách điện tử", example: "An e-reader can store thousands of books.", exampleVi: "Máy đọc sách có thể lưu trữ hàng nghìn cuốn sách." },
      { word: "wireless", pos: "tính từ", ipa: "/ˈwaɪələs/", meaning: "không dây", example: "I bought a pair of wireless earbuds.", exampleVi: "Tớ đã mua một cặp tai nghe không dây." },
      { word: "touchscreen", pos: "danh từ", ipa: "/ˈtʌtʃskriːn/", meaning: "màn hình cảm ứng", example: "Most smartphones have a touchscreen.", exampleVi: "Hầu hết điện thoại thông minh đều có màn hình cảm ứng." }
    ],
    grammar: [
      {
        title: "Cấu trúc 'suggest / advise / recommend' (Đề nghị / Khuyên bảo)",
        explanation: "1. Không có chủ ngữ người thực hiện ở sau -> dùng V-ing:\n   S + suggest / advise / recommend + V-ing.\n2. Có mệnh đề 'that + S' ở sau -> dùng '(should) + V(nguyên mẫu)':\n   S + suggest / advise / recommend + (that) + S + (should) + V(nguyên mẫu).",
        formula: "suggest / recommend + V-ing\nsuggest / recommend + (that) + S + (should) + V(nguyên mẫu)",
        examples: ["I suggest buying a portable laptop.", "The doctor recommended that he (should) use an e-reader less at night."],
        mistakeWarning: "2 lỗi hay sai nhất:\n1. Viết 'suggest to buy' -> SAI! 'suggest' KHÔNG đi với 'to-V', chỉ đi với 'V-ing' hoặc 'that S (should) V'!\n2. Trong mệnh đề 'that S (should) V', dù chủ ngữ là 'he/she' thì động từ vẫn giữ NGUYÊN MẪU ('suggest that he buy...', KHÔNG thêm 's'!)."
      },
      {
        title: "Phân biệt 'advise + O + to-V' vs 'advise + V-ing'",
        explanation: "Nếu sau 'advise' có tân ngữ ('advise me / us') thì dùng 'to-V' ('He advised me to buy a tablet').",
        formula: "advise + O + to-V  |  advise + V-ing",
        examples: ["She advised me to turn off notifications."],
        mistakeWarning: "Riêng 'suggest' KHÔNG có cấu trúc 'suggest someone to V'!"
      }
    ],
    practice: [
      { id: "g9_gs_u11_q1", type: "mcq", prompt: "Chọn đáp án đúng: My teacher suggested _____ an e-reader for reading English books.", options: ["buy", "to buy", "buying", "bought"], answer: "buying", explanation: "Sau 'suggest' (không có mệnh đề 'that') dùng V-ing -> 'buying'." },
      { id: "g9_gs_u11_q2", type: "mcq", prompt: "The technician recommended that Nam _____ the battery of his laptop.", options: ["replaces", "replace", "to replace", "replacing"], answer: "replace", explanation: "Cấu trúc giả định 'recommend that + S + (should) + V(nguyên mẫu)' -> 'replace'." },
      { id: "g9_gs_u11_q3", type: "fill", prompt: "Điền tính từ có nghĩa là 'nhỏ gọn, dễ mang theo': p_rt_ble (gõ cả từ)", answer: "portable", explanation: "'portable' là nhỏ gọn, có thể mang theo." },
      { id: "g9_gs_u11_q4", type: "mcq", prompt: "Thiết bị nào giúp theo dõi bước chân và nhịp tim trên cổ tay?", options: ["camcorder", "e-reader", "smartwatch", "touchscreen"], answer: "smartwatch", explanation: "'smartwatch' là đồng hồ thông minh." },
      { id: "g9_gs_u11_q5", type: "fill", prompt: "Hoàn thành câu: She advised me _____ buy a 3D printer. (từ nối)", answer: "to", explanation: "Cấu trúc 'advise + O + to + V'." }
    ]
  },
  {
    id: "unit12",
    title: "Unit 12: Career Choices",
    description: "Định hướng nghề nghiệp (career path, vocational, bartender, mechanic) và Mệnh đề trạng ngữ chỉ nhượng bộ, kết quả, nguyên nhân.",
    vocab: [
      { word: "career path", pos: "cụm danh từ", ipa: "/kəˈrɪə pɑːθ/", meaning: "con đường sự nghiệp", example: "Choosing a career path is important for teens.", exampleVi: "Chọn con đường sự nghiệp rất quan trọng với tuổi teen." },
      { word: "vocational", pos: "tính từ", ipa: "/vəʊˈkeɪʃənl/", meaning: "thuộc về hướng nghiệp, dạy nghề", example: "He attended a vocational college.", exampleVi: "Cậu ấy theo học một trường cao đẳng nghề." },
      { word: "mechanic", pos: "danh từ", ipa: "/məˈkænɪk/", meaning: "thợ cơ khí, thợ sửa máy", example: "My uncle works as a car mechanic.", exampleVi: "Chú tớ làm thợ sửa ô tô." },
      { word: "bartender", pos: "danh từ", ipa: "/ˈbɑːtendə(r)/", meaning: "nhân viên pha chế đồ uống", example: "A bartender needs good communication skills.", exampleVi: "Nhân viên pha chế cần kỹ năng giao tiếp tốt." },
      { word: "demanding", pos: "tính từ", ipa: "/dɪˈmɑːndɪŋ/", meaning: "đòi hỏi cao, vất vả", example: "Being a surgeon is a demanding job.", exampleVi: "Làm bác sĩ phẫu thuật là một công việc đòi hỏi cao." },
      { word: "rewarding", pos: "tính từ", ipa: "/rɪˈwɔːdɪŋ/", meaning: "xứng đáng, bổ ích", example: "Teaching is a rewarding career.", exampleVi: "Dạy học là một nghề nghiệp rất xứng đáng/ý nghĩa." }
    ],
    grammar: [
      {
        title: "Mệnh đề trạng ngữ chỉ Kết quả: 'so ... that' và 'such ... that' (Quá ... đến nỗi mà...)",
        explanation: "- 'so + adj/adv + that + S + V': The job was so demanding that he felt exhausted.\n- 'such + (a/an) + adj + Danh từ + that + S + V': It was such a demanding job that he felt exhausted.",
        formula: "so + adj/adv + that  |  such + (a/an) + adj + N + that",
        examples: ["She spoke so fast that I couldn't understand.", "He is such a skilled mechanic that everyone trusts him."],
        mistakeWarning: "Phân biệt: Nếu sau chỗ trống chỉ có tính từ/trạng từ -> dùng 'so'. Nếu có cụm danh từ (có Danh từ ở cuối) -> dùng 'such'!"
      },
      {
        title: "Mệnh đề chỉ Nguyên nhân (because/since) & Nhượng bộ (although/though)",
        explanation: "Because / Since + S + V (Bởi vì...). Although / Though + S + V (Mặc dù...).",
        formula: "Because / Since + S + V  |  Although / Though + S + V",
        examples: ["Since she loves fashion, she wants to be a garment worker."],
        mistakeWarning: "'since' ở đầu câu có thể mang nghĩa 'Bởi vì' (= because)!"
      }
    ],
    practice: [
      { id: "g9_gs_u12_q1", type: "mcq", prompt: "Chọn đáp án đúng: Being a firefighter is _____ a dangerous job that you must be very brave.", options: ["so", "such", "too", "very"], answer: "such", explanation: "Phía sau là cụm danh từ ('a dangerous job') -> dùng 'such'." },
      { id: "g9_gs_u12_q2", type: "mcq", prompt: "The career fair was _____ informative that all students learned a lot.", options: ["such", "so", "too", "enough"], answer: "so", explanation: "Phía sau chỉ có tính từ ('informative', không có danh từ) -> dùng 'so'." },
      { id: "g9_gs_u12_q3", type: "fill", prompt: "Điền từ có nghĩa là 'thợ sửa máy / cơ khí': m_ch_nic (gõ cả từ)", answer: "mechanic", explanation: "'mechanic' là thợ cơ khí/sửa máy." },
      { id: "g9_gs_u12_q4", type: "mcq", prompt: "Tính từ 'demanding' khi nói về nghề nghiệp có nghĩa là:", options: ["nhàn hạ", "đòi hỏi cao, vất vả", "lương thấp", "nhàm chán"], answer: "đòi hỏi cao, vất vả", explanation: "'demanding' là đòi hỏi nhiều công sức/kỹ năng." },
      { id: "g9_gs_u12_q5", type: "fill", prompt: "Hoàn thành câu: He attended a _____ school to learn how to repair cars. (dạy nghề)", answer: "vocational", explanation: "'vocational school' là trường dạy nghề." }
    ]
  }
);

window.ENGLISH_DATA[9].advanced.units.push(
  {
    id: "unit7",
    title: "Unit 7 (Nâng cao): Ôn thi vào 10 & PET - Reported Yes/No Questions & Natural Wonders",
    description: "Luyện chuyên sâu câu tường thuật câu hỏi Yes/No với 'whether...or not', trọng âm và từ vựng học thuật thi vào 10.",
    vocab: [
      { word: "biodiversity", pos: "danh từ", ipa: "/ˌbaɪəʊdaɪˈvɜːsəti/", meaning: "đa dạng sinh học", example: "Amazon Rainforest has incredible biodiversity.", exampleVi: "Rừng mưa Amazon có sự đa dạng sinh học đáng kinh ngạc." },
      { word: "limestone", pos: "danh từ", ipa: "/ˈlaɪmstəʊn/", meaning: "đá vôi", example: "Ha Long Bay is famous for its limestone karsts.", exampleVi: "Vịnh Hạ Long nổi tiếng với các núi đá vôi." },
      { word: "ecosystem", pos: "danh từ", ipa: "/ˈiːkəʊsɪstəm/", meaning: "hệ sinh thái", example: "Coral reefs support a rich marine ecosystem.", exampleVi: "Rạn san hô nuôi dưỡng hệ sinh thái biển phong phú." },
      { word: "breathtaking", pos: "tính từ", ipa: "/ˈbreθteɪkɪŋ/", meaning: "ngoạn mục, đẹp nín thở", example: "The view from the mountain peak is breathtaking.", exampleVi: "Cảnh nhìn từ đỉnh núi thật ngoạn mục." },
      { word: "locate", pos: "động từ", ipa: "/ləʊˈkeɪt/", meaning: "tọa lạc, nằm ở", example: "Son Doong Cave is located in Quang Binh.", exampleVi: "Động Sơn Đoòng nằm ở Quảng Bình." },
      { word: "erode", pos: "động từ", ipa: "/ɪˈrəʊd/", meaning: "xói mòn", example: "Wind and water eroded the rocks over centuries.", exampleVi: "Gió và nước đã làm xói mòn đá qua nhiều thế kỷ." }
    ],
    grammar: [
      {
        title: "Phân biệt 'if' và 'whether' trong câu tường thuật",
        explanation: "Trong câu hỏi Yes/No, 'if' và 'whether' thường thay thế cho nhau, NHƯNG bắt buộc dùng 'WHETHER' khi có 'or not' đi liền kề ('whether or not') hoặc sau giới từ.",
        formula: "asked + whether + or not  |  asked + if/whether + S + V + (or not)",
        examples: ["She asked whether or not the cave was open to tourists."],
        mistakeWarning: "Không viết 'asked if or not' -> SAI! Chỉ có 'whether or not'!"
      },
      {
        title: "Bị động chỉ vị trí: 'be located in / situated in'",
        explanation: "Thay vì nói 'is in', bài đọc/viết nâng cao dùng 'is located in' hoặc 'is situated in'.",
        formula: "S + is/are + located / situated + in + [nơi].",
        examples: ["Ban Gioc Waterfall is located in Cao Bang."],
        mistakeWarning: "Nhớ dùng dạng bị động 'is located', không viết 'locates in'."
      }
    ],
    practice: [
      { id: "g9_adv_u7_q1", type: "mcq", prompt: "[Thi vào 10] The tourist asked the guide _____ the boat trip would be cancelled due to the storm.", options: ["whether or not", "if or not", "that", "what"], answer: "whether or not", explanation: "Khi có 'or not' đứng liền kề phải dùng 'whether or not' (không dùng 'if or not')." },
      { id: "g9_adv_u7_q2", type: "mcq", prompt: "[PET] Phong Nha - Ke Bang National Park is _____ in Quang Binh Province.", options: ["locating", "located", "locate", "location"], answer: "located", explanation: "Cấu trúc bị động chỉ vị trí là 'be located in'." },
      { id: "g9_adv_u7_q3", type: "fill", prompt: "Điền tính từ có nghĩa là 'đẹp ngoạn mục': br_atht_king (gõ cả từ)", answer: "breathtaking", explanation: "'breathtaking' là ngoạn mục." },
      { id: "g9_adv_u7_q4", type: "mcq", prompt: "[Tìm lỗi sai] 'He asked me if had I ever visited the Great Barrier Reef.'", options: ["asked me", "if", "had I", "visited"], answer: "had I", explanation: "Trong câu tường thuật không đảo ngữ -> sửa thành 'I had'." },
      { id: "g9_adv_u7_q5", type: "fill", prompt: "Hoàn thành câu: Ha Long Bay is famous for thousands of _____ islands. (đá vôi)", answer: "limestone", explanation: "'limestone' là đá vôi." }
    ]
  },
  {
    id: "unit8",
    title: "Unit 8 (Nâng cao): Ôn thi vào 10 & PET - Relative Clauses & Word Stress '-ic / -ious'",
    description: "Trọng âm đuôi '-ic / -ious', Mệnh đề quan hệ với 'whom / that' và Giới từ trước Đại từ quan hệ (in which, for whom).",
    vocab: [
      { word: "expedition", pos: "danh từ", ipa: "/ˌekspəˈdɪʃn/", meaning: "chuyến thám hiểm", example: "They went on an expedition to the North Pole.", exampleVi: "Họ đã thực hiện chuyến thám hiểm Bắc Cực." },
      { word: "destination", pos: "danh từ", ipa: "/ˌdestɪˈneɪʃn/", meaning: "điểm đến", example: "Hoi An is a must-visit destination.", exampleVi: "Hội An là một điểm đến nhất định phải ghé." },
      { word: "hospitality", pos: "danh từ", ipa: "/ˌhɒspɪˈtæləti/", meaning: "lòng hiếu khách", example: "Tourists praised the local hospitality.", exampleVi: "Du khách khen ngợi lòng hiếu khách của người dân." },
      { word: "unspoilt", pos: "tính từ", ipa: "/ˌʌnˈspɔɪlt/", meaning: "hoang sơ, chưa bị tàn phá", example: "Phu Quoc still has some unspoilt beaches.", exampleVi: "Phú Quốc vẫn còn vài bãi biển hoang sơ." },
      { word: "book in advance", pos: "cụm động từ", ipa: "/bʊk ɪn ədˈvɑːns/", meaning: "đặt trước (vé, phòng)", example: "You should book your hotel room in advance.", exampleVi: "Bạn nên đặt phòng khách sạn trước." },
      { word: "jet lag", pos: "danh từ", ipa: "/ˈdʒet læɡ/", meaning: "chứng mệt mỏi do lệch múi giờ", example: "He suffered from jet lag after the long flight.", exampleVi: "Cậu ấy bị mệt do lệch múi giờ sau chuyến bay dài." }
    ],
    grammar: [
      {
        title: "Giới từ đứng trước Đại từ quan hệ: 'in which / on which / at which / to whom'",
        explanation: "Chỉ dùng giới từ trước 'which' (vật) và 'whom' (người). TUYỆT ĐỐI KHÔNG đặt giới từ trước 'who' hoặc 'that'!",
        formula: "[Giới từ] + which / whom  (KHÔNG dùng: [giới từ] + that / who)",
        examples: ["The hotel in which we stayed was very modern. (= The hotel where we stayed...)"],
        mistakeWarning: "Bẫy kinh điển thi vào 10: thấy giới từ (in, on, at, for, with) ngay trước chỗ trống -> loại ngay 'that' và 'who', chỉ chọn 'which' (vật) hoặc 'whom' (người)!"
      },
      {
        title: "Quy tắc trọng âm đuôi '-ic', '-ious', '-tion'",
        explanation: "Trọng âm rơi vào âm tiết NGAY TRƯỚC đuôi -ic / -ious / -tion: fan-'tas-tic, his-'tor-ic, ex-pe-'di-tion, des-ti-'na-tion, am-'bi-tious.",
        formula: "-ic / -ious / -tion -> nhấn âm ngay trước nó",
        examples: ["'terrific (âm 2), expe'dition (âm 3)"],
        mistakeWarning: "Chú ý ngoại lệ đuôi '-ic': 'Catholic, 'politics, a'rithmetic."
      }
    ],
    practice: [
      { id: "g9_adv_u8_q1", type: "mcq", prompt: "[Thi vào 10] The homestay in _____ we stayed last summer overlooks a peaceful river.", options: ["that", "where", "which", "whom"], answer: "which", explanation: "Sau giới từ 'in' chỉ nơi chốn (vật) chỉ dùng 'which' (không dùng 'that' hay 'where')." },
      { id: "g9_adv_u8_q2", type: "mcq", prompt: "[Trọng âm] Chọn từ có trọng âm rơi vào âm tiết thứ 3:", options: ["hospitality", "itinerary", "destination", "accessible"], answer: "destination", explanation: "'destination' (đuôi -tion) nhấn âm 3 (/ˌdestɪˈneɪʃn/)." },
      { id: "g9_adv_u8_q3", type: "fill", prompt: "Điền tính từ có nghĩa là 'hoang sơ, nguyên vẹn': unsp_ilt (gõ cả từ)", answer: "unspoilt", acceptableAnswers: ["unspoilt", "unspoiled"], explanation: "'unspoilt' là hoang sơ, chưa bị khai thác quá mức." },
      { id: "g9_adv_u8_q4", type: "mcq", prompt: "[Tìm lỗi sai] 'The travel agent with who we booked the package tour was very helpful.'", options: ["with who", "booked", "package tour", "helpful"], answer: "with who", explanation: "Sau giới từ 'with' chỉ người phải dùng 'whom' ('with whom'), không dùng 'who'." },
      { id: "g9_adv_u8_q5", type: "fill", prompt: "Hoàn thành câu: To get cheaper tickets, you should book your flight in _____. (đặt trước)", answer: "advance", explanation: "'book in advance' là đặt trước." }
    ]
  },
  {
    id: "unit9",
    title: "Unit 9 (Nâng cao): Ôn thi vào 10 & PET - Defining Relative Clauses & Word Stress '-ity / -ion'",
    description: "Trọng âm đuôi '-ity / -ion', rút gọn Mệnh đề quan hệ (V-ing / V3-ed) và từ vựng ngôn ngữ học chuẩn thi vào 10.",
    vocab: [
      { word: "mother tongue", pos: "cụm danh từ", ipa: "/ˈmʌðə tʌŋ/", meaning: "tiếng mẹ đẻ (= first language)", example: "Vietnamese is my mother tongue.", exampleVi: "Tiếng Việt là tiếng mẹ đẻ của tôi." },
      { word: "linguist", pos: "danh từ", ipa: "/ˈlɪŋɡwɪst/", meaning: "nhà ngôn ngữ học", example: "Linguists study how languages evolve.", exampleVi: "Các nhà ngôn ngữ học nghiên cứu cách ngôn ngữ phát triển." },
      { word: "dominance", pos: "danh từ", ipa: "/ˈdɒmɪnəns/", meaning: "sự thống trị, ưu thế", example: "The global dominance of English is clear.", exampleVi: "Ưu thế toàn cầu của tiếng Anh là rất rõ ràng." },
      { word: "multilingual", pos: "tính từ", ipa: "/ˌmʌltiˈlɪŋɡwəl/", meaning: "đa ngôn ngữ", example: "Singapore is a multilingual country.", exampleVi: "Singapore là một quốc gia đa ngôn ngữ." },
      { word: "master", pos: "động từ", ipa: "/ˈmɑːstə(r)/", meaning: "làm chủ, thông thạo", example: "It takes practice to master a foreign language.", exampleVi: "Cần luyện tập để thông thạo một ngoại ngữ." },
      { word: "go over", pos: "cụm động từ", ipa: "/ɡəʊ ˈəʊvə(r)/", meaning: "ôn lại, xem lại", example: "Go over your notes before the test.", exampleVi: "Hãy xem lại ghi chú trước bài kiểm tra." }
    ],
    grammar: [
      {
        title: "Rút gọn Mệnh đề quan hệ (Reduced Relative Clauses - Hay ra thi vào 10)",
        explanation: "1. Chủ động -> bỏ đại từ quan hệ + dùng V-ing: 'The girl who speaks English -> The girl speaking English...'\n2. Bị động -> bỏ đại từ quan hệ + tobe, dùng V3/ed: 'English is a language which is spoken worldwide -> English is a language spoken worldwide.'",
        formula: "Chủ động: V-ing  |  Bị động: V3/V-ed",
        examples: ["The dictionary published in 2025 is very accurate."],
        mistakeWarning: "Xác định xem danh từ đứng trước tự làm hành động (chủ động -> V-ing) hay bị tác động (bị động -> V3/ed)!"
      },
      {
        title: "Trọng âm đuôi '-ity' và '-ion': nhấn âm NGAY TRƯỚC nó",
        explanation: "va-'ri-e-ty, pop-u-'lar-i-ty, com-mu-ni-'ca-tion, trans-'la-tion.",
        formula: "-ity / -ion -> âm ngay trước nó",
        examples: ["'fluent (âm 1) vs. popu'larity (âm 3)"],
        mistakeWarning: "Không nhầm 'bilingual' (2 ngôn ngữ) với 'multilingual' (nhiều ngôn ngữ)."
      }
    ],
    practice: [
      { id: "g9_adv_u9_q1", type: "mcq", prompt: "[Thi vào 10] English is a global language _____ by over 1.5 billion people.", options: ["speaking", "spoke", "spoken", "which speaks"], answer: "spoken", explanation: "Ngôn ngữ 'được nói' (nghĩa bị động) -> rút gọn mệnh đề quan hệ dùng V3 'spoken'." },
      { id: "g9_adv_u9_q2", type: "mcq", prompt: "[PET] The students _____ in the English speaking contest come from Class 9A.", options: ["participate", "participating", "participated", "are participating"], answer: "participating", explanation: "Học sinh 'tham gia' (nghĩa chủ động) -> rút gọn dùng V-ing 'participating'." },
      { id: "g9_adv_u9_q3", type: "fill", prompt: "Điền tính từ có nghĩa là 'đa ngôn ngữ': m_lt_l_ngual (gõ cả từ)", answer: "multilingual", explanation: "'multilingual' là đa ngôn ngữ." },
      { id: "g9_adv_u9_q4", type: "mcq", prompt: "Cụm từ 'go over' có nghĩa là gì?", options: ["tra từ điển", "ôn lại, xem lại", "học lỏm", "dịch sang"], answer: "ôn lại, xem lại", explanation: "'go over' = review (ôn lại, kiểm tra lại)." },
      { id: "g9_adv_u9_q5", type: "fill", prompt: "Hoàn thành câu: Vietnamese is my _____ tongue. (tiếng mẹ đẻ)", answer: "mother", explanation: "'mother tongue' là tiếng mẹ đẻ." }
    ]
  },
  {
    id: "unit10",
    title: "Unit 10 (Nâng cao): Ôn thi vào 10 & PET - Non-defining Relative Clauses & 'which' thay cả mệnh đề",
    description: "Mệnh đề quan hệ dùng ', which' thay thế cho cả mệnh đề đứng trước, phân biệt 'that' vs 'which' và từ vựng sinh thái.",
    vocab: [
      { word: "degradation", pos: "danh từ", ipa: "/ˌdeɡrəˈdeɪʃn/", meaning: "sự suy thoái (môi trường, đất)", example: "Soil degradation affects farming.", exampleVi: "Suy thoái đất ảnh hưởng đến nông nghiệp." },
      { word: "carnivore", pos: "danh từ", ipa: "/ˈkɑːnɪvɔː(r)/", meaning: "động vật ăn thịt", example: "Lions and tigers are carnivores.", exampleVi: "Sư tử và hổ là động vật ăn thịt." },
      { word: "herbivore", pos: "danh từ", ipa: "/ˈhɜːbɪvɔː(r)/", meaning: "động vật ăn cỏ", example: "Elephants and deer are herbivores.", exampleVi: "Voi và hươu là động vật ăn cỏ." },
      { word: "vital", pos: "tính từ", ipa: "/ˈvaɪtl/", meaning: "thiết yếu, sống còn", example: "Oceans play a vital role in regulating climate.", exampleVi: "Đại dương đóng vai trò sống còn trong việc điều hòa khí hậu." },
      { word: "fertiliser", pos: "danh từ", ipa: "/ˈfɜːtəlaɪzə(r)/", meaning: "phân bón", example: "Overuse of chemical fertilisers harms the soil.", exampleVi: "Lạm dụng phân bón hóa học gây hại cho đất." },
      { word: "threaten", pos: "động từ", ipa: "/ˈθretn/", meaning: "đe dọa", example: "Climate change threatens polar bears.", exampleVi: "Biến đổi khí hậu đe dọa gấu Bắc Cực." }
    ],
    grammar: [
      {
        title: "Mệnh đề quan hệ nối tiếp: ', which + V(số ít)' thay thế cho CẢ MỆNH ĐỀ phía trước",
        explanation: "Khi muốn nhận xét về cả sự việc ở mệnh đề trước, ta dùng dấu phẩy (,) + 'which' + động từ chia SỐ ÍT.",
        formula: "S + V ..., which + V(số ít) (makes / causes / surprises / helps...).",
        examples: ["People cut down too many trees, which causes habitat loss."],
        mistakeWarning: "Không dùng 'that' hay 'what' để thay cho cả mệnh đề sau dấu phẩy! Phải dùng ', which' và động từ chia SỐ ÍT!"
      },
      {
        title: "Phân biệt 'affect' (động từ: ảnh hưởng) và 'effect' (danh từ: sự ảnh hưởng)",
        explanation: "Pollution affects (V) our health. = Pollution has a bad effect (N) on our health.",
        formula: "affect + N (động từ) | have an effect on + N (danh từ)",
        examples: ["Global warming affects the food chain."],
        mistakeWarning: "Không viết 'affect on'!"
      }
    ],
    practice: [
      { id: "g9_adv_u10_q1", type: "mcq", prompt: "[Thi vào 10] Factories dump untreated waste into rivers, _____ severely pollutes the water.", options: ["that", "what", "which", "who"], answer: "which", explanation: "Thay thế cho cả mệnh đề đứng trước và sau dấu phẩy -> dùng ', which'." },
      { id: "g9_adv_u10_q2", type: "mcq", prompt: "[PET] Animals that only eat plants are called _____.", options: ["carnivores", "herbivores", "predators", "habitats"], answer: "herbivores", explanation: "'herbivores' là động vật ăn cỏ ('carnivores' là động vật ăn thịt)." },
      { id: "g9_adv_u10_q3", type: "fill", prompt: "Điền từ có nghĩa là 'sống còn, thiết yếu': v_t_l (gõ cả từ)", answer: "vital", explanation: "'vital' là thiết yếu, sống còn." },
      { id: "g9_adv_u10_q4", type: "mcq", prompt: "[Tìm lỗi sai] 'Earth, that is home to millions of species, needs our protection.'", options: ["Earth", "that", "millions of", "needs"], answer: "that", explanation: "Mệnh đề quan hệ không xác định (có dấu phẩy) không được dùng 'that' -> sửa thành 'which'." },
      { id: "g9_adv_u10_q5", type: "fill", prompt: "Hoàn thành câu: Chemical _____ can contaminate underground water. (phân bón - số nhiều)", answer: "fertilisers", acceptableAnswers: ["fertilisers", "fertilizers"], explanation: "'fertilisers' là phân bón." }
    ]
  },
  {
    id: "unit11",
    title: "Unit 11 (Nâng cao): Ôn thi vào 10 & PET - Subjunctive Mood (suggest/recommend) & Tech Vocab",
    description: "Luyện chuyên sâu câu giả định (suggest/recommend/insist/essential that S + V nguyên mẫu) và biến đổi câu đề nghị.",
    vocab: [
      { word: "obsolete", pos: "tính từ", ipa: "/ˌɒbsəˈliːt/", meaning: "lỗi thời, cổ lỗ", example: "CD players have become obsolete.", exampleVi: "Máy nghe đĩa CD đã trở nên lỗi thời." },
      { word: "versatile", pos: "tính từ", ipa: "/ˈvɜːsətaɪl/", meaning: "đa năng, nhiều công dụng", example: "A smartphone is a versatile device.", exampleVi: "Điện thoại thông minh là một thiết bị đa năng." },
      { word: "rechargeable", pos: "tính từ", ipa: "/ˌriːˈtʃɑːdʒəbl/", meaning: "có thể sạc lại", example: "Use rechargeable batteries to reduce waste.", exampleVi: "Hãy dùng pin sạc lại được để giảm rác thải." },
      { word: "malfunction", pos: "danh từ / động từ", ipa: "/ˌmælˈfʌŋkʃn/", meaning: "sự trục trặc / hoạt động sai", example: "The tablet stopped working due to a software malfunction.", exampleVi: "Máy tính bảng ngừng chạy do lỗi phần mềm." },
      { word: "compact", pos: "tính từ", ipa: "/kəmˈpækt/", meaning: "gọn nhẹ, nhỏ gọn", example: "This camcorder is compact enough to fit in a pocket.", exampleVi: "Chiếc máy quay này đủ gọn để bỏ túi." },
      { word: "upgrade", pos: "động từ", ipa: "/ˌʌpˈɡreɪd/", meaning: "nâng cấp", example: "You should upgrade your computer's memory.", exampleVi: "Bạn nên nâng cấp bộ nhớ máy tính." }
    ],
    grammar: [
      {
        title: "Biến đổi câu đề nghị (Thi vào 10): 'Why don't we / Let's / How about' <-> 'suggest'",
        explanation: "- Why don't we + V? / Let's + V. / How about + V-ing? -> S + suggest + V-ing.\n- 'You should buy an e-reader,' he said. -> He suggested (that) I (should) buy an e-reader.",
        formula: "Let's V = Why don't we V? = I suggest V-ing / that we (should) V.",
        examples: ["'Why don't we buy a wireless printer?' -> Nam suggested buying a wireless printer."],
        mistakeWarning: "Khi đổi 'Why don't you...' (khuyên người khác) sang 'suggest', dùng 'suggest that + người đó + (should) V' hoặc 'advise + người đó + to-V'!"
      },
      {
        title: "Thể giả định với tính từ: 'It is essential / important / necessary that S + (should) + V(nguyên mẫu)'",
        explanation: "Động từ trong mệnh đề 'that' luôn ở dạng nguyên mẫu không 'to' (kể cả khi S là he/she/it).",
        formula: "It is essential that + S + V(nguyên mẫu).",
        examples: ["It is important that every student bring a portable device."],
        mistakeWarning: "Không chia 'brings' ở ví dụ trên!"
      }
    ],
    practice: [
      { id: "g9_adv_u11_q1", type: "mcq", prompt: "[Thi vào 10 - Viết lại câu] 'Why don't we upgrade our school's computer lab?' said Minh.", options: ["Minh suggested to upgrade our school's computer lab.", "Minh suggested upgrading our school's computer lab.", "Minh suggested us upgrade our school's computer lab.", "Minh advised upgrading our school's computer lab."], answer: "Minh suggested upgrading our school's computer lab.", explanation: "'Why don't we + V?' đồng nghĩa với 'suggest + V-ing'." },
      { id: "g9_adv_u11_q2", type: "mcq", prompt: "[PET] It is essential that he _____ his password regularly for security.", options: ["changes", "changed", "change", "to change"], answer: "change", explanation: "Thể giả định sau 'It is essential that...' dùng động từ nguyên mẫu 'change'." },
      { id: "g9_adv_u11_q3", type: "fill", prompt: "Điền tính từ có nghĩa là 'đa năng': v_rs_tile (gõ cả từ)", answer: "versatile", explanation: "'versatile' là đa năng, linh hoạt." },
      { id: "g9_adv_u11_q4", type: "mcq", prompt: "Tính từ 'obsolete' có nghĩa là gì?", options: ["hiện đại nhất", "nhỏ gọn", "lỗi thời, không còn dùng nữa", "sạc lại được"], answer: "lỗi thời, không còn dùng nữa", explanation: "'obsolete' là lỗi thời, lạc hậu." },
      { id: "g9_adv_u11_q5", type: "fill", prompt: "Hoàn thành câu: Using _____ batteries is better for the environment. (sạc lại được)", answer: "rechargeable", explanation: "'rechargeable' là có thể sạc lại." }
    ]
  },
  {
    id: "unit12",
    title: "Unit 12 (Nâng cao): Ôn thi vào 10 & PET - Adverbial Clauses & Total Grade 9 Review",
    description: "Biến đổi câu nâng cao 'so...that / such...that / too...to / enough...to', 'Although / Despite' và Tổng ôn thi vào Lớp 10.",
    vocab: [
      { word: "qualification", pos: "danh từ", ipa: "/ˌkwɒlɪfɪˈkeɪʃn/", meaning: "bằng cấp, trình độ chuyên môn", example: "What qualifications do you need for this job?", exampleVi: "Bạn cần bằng cấp gì cho công việc này?" },
      { word: "apprenticeship", pos: "danh từ", ipa: "/əˈprentɪʃɪp/", meaning: "kỳ học nghề, tập sự", example: "He completed a two-year apprenticeship as a mechanic.", exampleVi: "Cậu ấy hoàn thành kỳ học nghề hai năm làm thợ máy." },
      { word: "prospect", pos: "danh từ", ipa: "/ˈprɒspekt/", meaning: "triển vọng (nghề nghiệp)", example: "IT offers great career prospects.", exampleVi: "Ngành CNTT mang lại triển vọng nghề nghiệp lớn." },
      { word: "adaptable", pos: "tính từ", ipa: "/əˈdæptəbl/", meaning: "có khả năng thích nghi", example: "Workers must be adaptable to new technology.", exampleVi: "Người lao động phải biết thích nghi với công nghệ mới." },
      { word: "fulfilling", pos: "tính từ", ipa: "/fʊlˈfɪlɪŋ/", meaning: "mang lại cảm giác thỏa mãn, viên mãn", example: "She finds volunteering a fulfilling experience.", exampleVi: "Cô ấy thấy làm tình nguyện là trải nghiệm đầy ý nghĩa." },
      { word: "orientation", pos: "danh từ", ipa: "/ˌɔːriənˈteɪʃn/", meaning: "sự định hướng", example: "Career orientation helps students choose wisely.", exampleVi: "Định hướng nghề nghiệp giúp học sinh lựa chọn sáng suốt." }
    ],
    grammar: [
      {
        title: "Chuyển đổi 'so ... that' <-> 'such ... that' <-> 'too ... to' <-> 'enough ... to' (Đề thi vào 10)",
        explanation: "1. The job was so hard that he couldn't do it.\n= It was such a hard job that he couldn't do it.\n= The job was too hard for him to do.\n= The job wasn't easy enough for him to do.",
        formula: "too + adj + (for O) + to-V  |  adj + enough + (for O) + to-V",
        examples: ["He is too young to drive a car. = He is not old enough to drive a car."],
        mistakeWarning: "Lỗi sai hay gặp: Giữ lại đại từ 'it' ở cuối câu 'too...to' ('The job was too hard for him to do IT' -> SAI! Bỏ 'it' vì chủ ngữ đầu câu đã là 'The job'!)."
      },
      {
        title: "Cấu trúc 'because' (S+V) vs 'because of' (N/V-ing)",
        explanation: "Because + Mệnh đề (S+V) | Because of + Danh từ / Cụm Danh từ / V-ing.",
        formula: "Because it rained = Because of the rain",
        examples: ["Because of her qualifications, she got the job easily."],
        mistakeWarning: "Không dùng 'because of' trước một mệnh đề có động từ chia thì!"
      }
    ],
    practice: [
      { id: "g9_adv_u12_q1", type: "mcq", prompt: "[Thi vào 10 - Viết lại câu] The vocational course was so expensive that Nam couldn't afford it.", options: ["The vocational course was too expensive for Nam to afford it.", "The vocational course was too expensive for Nam to afford.", "It was so expensive vocational course that Nam couldn't afford.", "The vocational course was enough cheap for Nam to afford."], answer: "The vocational course was too expensive for Nam to afford.", explanation: "Khi chuyển sang 'too...to', bỏ đại từ tân ngữ 'it' ở cuối câu." },
      { id: "g9_adv_u12_q2", type: "mcq", prompt: "[PET] _____ his lack of formal qualifications, he became a successful mechanic.", options: ["Although", "Because", "Despite", "However"], answer: "Despite", explanation: "Phía sau là cụm danh từ ('his lack of...') -> dùng 'Despite' (Mặc dù)." },
      { id: "g9_adv_u12_q3", type: "fill", prompt: "Điền từ có nghĩa là 'bằng cấp, trình độ chuyên môn' (số nhiều): qu_l_fications (gõ cả từ)", answer: "qualifications", explanation: "'qualifications' là bằng cấp, trình độ chuyên môn." },
      { id: "g9_adv_u12_q4", type: "mcq", prompt: "Tính từ 'adaptable' có nghĩa là gì?", options: ["dễ thích nghi", "cứng nhắc", "đòi hỏi cao", "lỗi thời"], answer: "dễ thích nghi", explanation: "'adaptable' là có khả năng thích nghi." },
      { id: "g9_adv_u12_q5", type: "fill", prompt: "Hoàn thành câu: Career _____ sessions at school help Grade 9 students choose their future path. (định hướng)", answer: "orientation", explanation: "'career orientation' là định hướng nghề nghiệp." }
    ]
  }
);

// Role-play Dialogues for Units 1-3 (Global Success Grade 9)
(function () {
  const dlgMap = {
    unit1: [
      {
        title: "Hội thoại 1: Cộng đồng địa phương",
        turns: [
          { speaker: "Mi", role: "A", en: "Where are you going this weekend, Ann?", vi: "Cuối tuần này bạn định đi đâu thế, Ann?", ipa: "/weər ɑːr juː ˈɡəʊɪŋ ðɪs ˈwiːkend æn/" },
          { speaker: "Ann", role: "B", en: "I am visiting Bat Trang pottery village to learn about local artisans.", vi: "Mình sẽ thăm làng gốm Bát Tràng để tìm hiểu về các nghệ nhân địa phương.", ipa: "/aɪ æm ˈvɪzɪtɪŋ bɑːt tʃɑːŋ ˈpɒtəri ˈvɪlɪdʒ tuː lɜːn əˈbaʊt ˈləʊkl ˈɑːtɪzənz/" },
          { speaker: "Mi", role: "A", en: "That is a great way to preserve traditional crafts!", vi: "Đó là một cách tuyệt vời để bảo tồn nghề thủ công truyền thống!", ipa: "/ðæt ɪz ə ɡreɪt weɪ tuː prɪˈzɜːv trəˈdɪʃənl krɑːfts/" },
          { speaker: "Ann", role: "B", en: "Definitely! I will bring you a handmade ceramic souvenir.", vi: "Chắc chắn rồi! Mình sẽ mang về cho bạn một món quà gốm làm bằng tay.", ipa: "/ˈdefɪnətli aɪ wɪl brɪŋ juː ə ˌhændˈmeɪd səˈræmɪk ˌsuːvəˈnɪər/" }
        ]
      }
    ],
    unit2: [
      {
        title: "Hội thoại 1: Cuộc sống đô thị",
        turns: [
          { speaker: "Trang", role: "A", en: "How do you feel about living in a bustling city, Ben?", vi: "Bạn cảm thấy thế nào khi sống ở một thành phố nhộn nhịp, Ben?", ipa: "/haʊ duː juː fiːl əˈbaʊt ˈlɪvɪŋ ɪn ə ˈbʌslɪŋ ˈsɪti ben/" },
          { speaker: "Ben", role: "B", en: "It is convenient with modern metros, though traffic jams can be annoying.", vi: "Rất tiện lợi với tàu điện hiện đại, dù kẹt xe đôi lúc hơi khó chịu.", ipa: "/ɪt ɪz kənˈviːniənt wɪð ˈmɒdn ˈmetrəʊz ðəʊ ˈtræfɪk dʒæmz kæn biː əˈnɔɪɪŋ/" },
          { speaker: "Trang", role: "A", en: "True, air pollution is also a big concern during rush hour.", vi: "Đúng vậy, ô nhiễm không khí cũng là nỗi lo lớn vào giờ cao điểm.", ipa: "/truː eər pəˈluːʃn ɪz ˈɔːlsəʊ ə bɪɡ kənˈsɜːn ˈdjʊərɪŋ rʌʃ ˈaʊər/" },
          { speaker: "Ben", role: "B", en: "Hopefully more green parks will make our city more liveable.", vi: "Hy vọng nhiều công viên xanh hơn sẽ giúp thành phố đáng sống hơn.", ipa: "/ˈhəʊpfəli mɔːr ɡriːn pɑːks wɪl meɪk ˈaʊər ˈsɪti mɔːr ˈlɪvəbl/" }
        ]
      }
    ],
    unit3: [
      {
        title: "Hội thoại 1: Sống khỏe cho tuổi teen",
        turns: [
          { speaker: "Nick", role: "A", en: "How can students balance study and health before exams?", vi: "Học sinh làm sao để cân bằng việc học và sức khỏe trước kỳ thi?", ipa: "/haʊ kæn ˈstjuːdnts ˈbæləns ˈstʌdi ænd helθ bɪˈfɔːr ɪɡˈzæmz/" },
          { speaker: "Phong", role: "B", en: "We should set priorities and avoid cramming all night.", vi: "Chúng ta nên sắp xếp thứ tự ưu tiên và tránh học nhồi nhét thâu đêm.", ipa: "/wiː ʃʊd set praɪˈɒrətiz ænd əˈvɔɪd ˈkræmɪŋ ɔːl naɪt/" },
          { speaker: "Nick", role: "A", en: "What about physical exercise?", vi: "Thế còn tập thể dục thì sao?", ipa: "/wɒt əˈbaʊt ˈfɪzɪkl ˈeksəsaɪz/" },
          { speaker: "Phong", role: "B", en: "Thirty minutes of jogging daily keeps both mind and body strong.", vi: "Ba mươi phút chạy bộ mỗi ngày giúp cả trí óc và cơ thể khỏe mạnh.", ipa: "/ˈθɜːti ˈmɪnɪts ɒv ˈdʒɒɡɪŋ ˈdeɪli kiːps bəʊθ maɪnd ænd ˈbɒdi strɒŋ/" }
        ]
      }
    ]
  };
  const g9 = window.ENGLISH_DATA && window.ENGLISH_DATA[9];
  if (!g9) return;
  ["global", "advanced"].forEach((m) => {
    if (g9[m] && Array.isArray(g9[m].units)) {
      g9[m].units.forEach((u) => { if (dlgMap[u.id]) u.dialogues = dlgMap[u.id]; });
    }
  });
})();
