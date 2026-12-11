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
