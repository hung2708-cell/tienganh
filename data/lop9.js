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
