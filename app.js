(function () {
  "use strict";

  const STORAGE_KEYS = {
    STATE: "eng19_app_state_v1",
    MISTAKES: "eng19_mistakes_v1",
    PROGRESS: "eng19_progress_v1"
  };

  const state = {
    grade: 1,
    mode: "global", // "global" | "advanced"
    unitId: "unit1",
    activeTab: "vocab",
    inReviewMode: false,
    sessionAnswers: {} // { [questionId]: { isCorrect, userAnswer } }
  };

  // DOM References
  const els = {
    gradeSelect: document.getElementById("gradeSelect"),
    modeGlobalBtn: document.getElementById("modeGlobalBtn"),
    modeAdvancedBtn: document.getElementById("modeAdvancedBtn"),
    unitSelect: document.getElementById("unitSelect"),
    reviewMistakesBtn: document.getElementById("reviewMistakesBtn"),
    mistakeCountBadge: document.getElementById("mistakeCountBadge"),

    lessonView: document.getElementById("lessonView"),
    mistakeView: document.getElementById("mistakeView"),
    lessonMetaTag: document.getElementById("lessonMetaTag"),
    lessonTitle: document.getElementById("lessonTitle"),
    lessonDesc: document.getElementById("lessonDesc"),
    unitScoreText: document.getElementById("unitScoreText"),

    tabBtns: document.querySelectorAll(".tab-btn"),
    tabPanels: {
      vocab: document.getElementById("tabVocab"),
      grammar: document.getElementById("tabGrammar"),
      practice: document.getElementById("tabPractice")
    },

    speechWarning: document.getElementById("speechWarning"),
    vocabGrid: document.getElementById("vocabGrid"),
    grammarList: document.getElementById("grammarList"),
    practiceList: document.getElementById("practiceList"),
    practiceCorrectCount: document.getElementById("practiceCorrectCount"),
    practiceTotalCount: document.getElementById("practiceTotalCount"),
    practiceStatusHint: document.getElementById("practiceStatusHint"),
    resetPracticeBtn: document.getElementById("resetPracticeBtn"),

    mistakeList: document.getElementById("mistakeList"),
    clearAllMistakesBtn: document.getElementById("clearAllMistakesBtn"),
    backToLessonBtn: document.getElementById("backToLessonBtn")
  };

  // Storage Helpers
  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      // Ignore storage quota errors gracefully
    }
  }

  function getMistakes() {
    return readJSON(STORAGE_KEYS.MISTAKES, []);
  }

  function saveMistakes(list) {
    writeJSON(STORAGE_KEYS.MISTAKES, list);
    updateMistakeBadge();
  }

  function getProgressMap() {
    return readJSON(STORAGE_KEYS.PROGRESS, {});
  }

  function saveUnitProgress(grade, mode, unitId, correct, total) {
    const map = getProgressMap();
    const key = `${grade}_${mode}_${unitId}`;
    map[key] = { correct, total, updatedAt: Date.now() };
    writeJSON(STORAGE_KEYS.PROGRESS, map);
    updateUnitScoreDisplay();
  }

  function updateMistakeBadge() {
    const count = getMistakes().length;
    els.mistakeCountBadge.textContent = String(count);
  }

  // Data Helpers
  function getGradeData(grade) {
    const all = window.ENGLISH_DATA || {};
    return all[grade] || null;
  }

  function getCurrentModeData() {
    const gradeData = getGradeData(state.grade);
    if (!gradeData) return null;
    return gradeData[state.mode] || null;
  }

  function getCurrentUnit() {
    const modeData = getCurrentModeData();
    if (!modeData || !Array.isArray(modeData.units) || modeData.units.length === 0) {
      return null;
    }
    return modeData.units.find((u) => u.id === state.unitId) || modeData.units[0];
  }

  function getModeLabel(mode) {
    return mode === "global" ? "SGK Global Success" : "Nâng cao & Bồi dưỡng";
  }

  // Speech Synthesis (Web Speech API en-US)
  function isSpeechSupported() {
    return typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
  }

  function pickEnUSVoice() {
    if (!isSpeechSupported()) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return (
      voices.find((v) => v.lang === "en-US") ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en-us")) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en")) ||
      null
    );
  }

  function speakText(text, rate, cardEl) {
    if (!isSpeechSupported()) {
      els.speechWarning.classList.remove("hidden");
      return;
    }
    window.speechSynthesis.cancel();
    document.querySelectorAll(".vocab-card.speaking").forEach((el) => el.classList.remove("speaking"));

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = rate;
    const voice = pickEnUSVoice();
    if (voice) utter.voice = voice;

    if (cardEl) {
      cardEl.classList.add("speaking");
      utter.onend = () => cardEl.classList.remove("speaking");
      utter.onerror = () => cardEl.classList.remove("speaking");
    }

    window.speechSynthesis.speak(utter);
  }

  // Escaping HTML safely
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Populate Unit Dropdown
  function populateUnits() {
    const modeData = getCurrentModeData();
    els.unitSelect.innerHTML = "";
    if (!modeData || !modeData.units || modeData.units.length === 0) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "Chưa có bài học";
      els.unitSelect.appendChild(opt);
      return;
    }

    modeData.units.forEach((unit) => {
      const opt = document.createElement("option");
      opt.value = unit.id;
      opt.textContent = unit.title;
      els.unitSelect.appendChild(opt);
    });

    const exists = modeData.units.some((u) => u.id === state.unitId);
    if (!exists) {
      state.unitId = modeData.units[0].id;
    }
    els.unitSelect.value = state.unitId;
  }

  function updateUnitScoreDisplay() {
    const map = getProgressMap();
    const key = `${state.grade}_${state.mode}_${state.unitId}`;
    const record = map[key];
    if (record && record.total > 0) {
      els.unitScoreText.textContent = `${record.correct}/${record.total} câu đúng`;
    } else {
      els.unitScoreText.textContent = "Chưa hoàn thành";
    }
  }

  // Render Lesson Header & Tabs
  function renderLesson() {
    const unit = getCurrentUnit();
    els.gradeSelect.value = String(state.grade);
    els.modeGlobalBtn.classList.toggle("active", state.mode === "global");
    els.modeAdvancedBtn.classList.toggle("active", state.mode === "advanced");

    if (!unit) {
      els.lessonTitle.textContent = "Đang cập nhật dữ liệu";
      els.lessonDesc.textContent = "";
      els.vocabGrid.innerHTML = '<div class="empty-state">Chưa có dữ liệu cho lựa chọn này.</div>';
      els.grammarList.innerHTML = "";
      els.practiceList.innerHTML = "";
      return;
    }

    els.lessonMetaTag.textContent = `Lớp ${state.grade} • ${getModeLabel(state.mode)}`;
    els.lessonTitle.textContent = unit.title;
    els.lessonDesc.textContent = unit.description || "";
    updateUnitScoreDisplay();

    if (!isSpeechSupported()) {
      els.speechWarning.classList.remove("hidden");
    } else {
      els.speechWarning.classList.add("hidden");
    }

    renderVocab(unit.vocab || []);
    renderGrammar(unit.grammar || []);
    renderPractice(unit.practice || []);
  }

  // Tab 1: Vocabulary
  function renderVocab(vocabList) {
    els.vocabGrid.innerHTML = "";
    if (!vocabList.length) {
      els.vocabGrid.innerHTML = '<div class="empty-state">Chưa có từ vựng cho bài này.</div>';
      return;
    }

    vocabList.forEach((item) => {
      const card = document.createElement("article");
      card.className = "vocab-card";
      card.innerHTML = `
        <div class="vocab-top">
          <h3 class="vocab-word">${escapeHtml(item.word)}</h3>
          <span class="vocab-pos">${escapeHtml(item.pos || "từ vựng")}</span>
        </div>
        <div class="vocab-ipa">${escapeHtml(item.ipa || "")}</div>
        <div class="vocab-meaning">${escapeHtml(item.meaning)}</div>
        <div class="vocab-example">
          <div class="ex-en">💬 ${escapeHtml(item.example)}</div>
          <div class="ex-vi">${escapeHtml(item.exampleVi || "")}</div>
        </div>
        <div class="vocab-actions">
          <button type="button" class="btn-speak normal">🔊 Đọc chuẩn (1.0x)</button>
          <button type="button" class="btn-speak slow">🐢 Đọc chậm (0.7x)</button>
          <button type="button" class="btn-speak btn-speak-ex">🗣️ Nghe cả câu ví dụ</button>
        </div>
      `;

      card.querySelector(".btn-speak.normal").addEventListener("click", () => {
        speakText(item.word, 1.0, card);
      });
      card.querySelector(".btn-speak.slow").addEventListener("click", () => {
        speakText(item.word, 0.7, card);
      });
      card.querySelector(".btn-speak-ex").addEventListener("click", () => {
        speakText(item.example, 0.95, card);
      });

      els.vocabGrid.appendChild(card);
    });
  }

  // Tab 2: Grammar & Mistakes Warning
  function renderGrammar(grammarList) {
    els.grammarList.innerHTML = "";
    if (!grammarList.length) {
      els.grammarList.innerHTML = '<div class="empty-state">Chưa có ghi chú ngữ pháp cho bài này.</div>';
      return;
    }

    grammarList.forEach((g) => {
      const card = document.createElement("article");
      card.className = "grammar-card";

      const examplesHtml = (g.examples || [])
        .map((ex) => `<li>${escapeHtml(ex)}</li>`)
        .join("");

      card.innerHTML = `
        <h3>📌 ${escapeHtml(g.title)}</h3>
        <p class="grammar-explain">${escapeHtml(g.explanation)}</p>
        ${g.formula ? `<div class="grammar-formula">Công thức: ${escapeHtml(g.formula)}</div>` : ""}
        ${examplesHtml ? `<ul class="grammar-examples">${examplesHtml}</ul>` : ""}
        <div class="mistake-warning-box">
          <div class="mistake-warning-title">⚠️ Chỗ học sinh hay sai nhất</div>
          <div>${escapeHtml(g.mistakeWarning)}</div>
        </div>
      `;
      els.grammarList.appendChild(card);
    });
  }

  // Answer Normalization & Checking
  function normalizeAnswer(val) {
    return String(val || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");
  }

  function isAnswerCorrect(question, userVal) {
    const normalizedUser = normalizeAnswer(userVal);
    if (!normalizedUser) return false;
    if (Array.isArray(question.acceptableAnswers)) {
      return question.acceptableAnswers.some((ans) => normalizeAnswer(ans) === normalizedUser);
    }
    return normalizeAnswer(question.answer) === normalizedUser;
  }

  function addMistakeRecord(question) {
    const list = getMistakes();
    const exists = list.some((m) => m.id === question.id);
    if (!exists) {
      list.unshift({
        ...question,
        grade: state.grade,
        mode: state.mode,
        unitId: state.unitId,
        savedAt: Date.now()
      });
      saveMistakes(list);
    }
  }

  function removeMistakeRecord(questionId) {
    const list = getMistakes().filter((m) => m.id !== questionId);
    saveMistakes(list);
  }

  // Render a single Question Card (shared between Practice & Mistake Review)
  function createQuestionCard(question, index, options) {
    const { isReviewMode, onAnswered } = options;
    const card = document.createElement("article");
    card.className = "question-card";

    const typeLabel = question.type === "fill" ? "Điền từ vào chỗ trống" : "Trắc nghiệm";
    const metaLabel = isReviewMode
      ? `Lớp ${question.grade} • ${getModeLabel(question.mode)} • ${typeLabel}`
      : `Câu ${index + 1} • ${typeLabel}`;

    card.innerHTML = `
      <div class="question-meta">
        <span>${escapeHtml(metaLabel)}</span>
      </div>
      <p class="question-prompt">${escapeHtml(question.prompt)}</p>
      <div class="question-body"></div>
      <div class="feedback-slot"></div>
    `;

    const bodyEl = card.querySelector(".question-body");
    const feedbackSlot = card.querySelector(".feedback-slot");

    function showFeedback(isCorrect, userAnswer) {
      card.classList.remove("is-correct", "is-wrong");
      card.classList.add(isCorrect ? "is-correct" : "is-wrong");

      if (isCorrect) {
        if (isReviewMode) {
          removeMistakeRecord(question.id);
          feedbackSlot.innerHTML = `
            <div class="feedback-box correct">
              <strong>✅ Chính xác!</strong> Bạn đã khắc phục được câu này (đã xóa khỏi danh sách hay sai).<br/>
              <span>${escapeHtml(question.explanation || "")}</span>
            </div>
          `;
        } else {
          feedbackSlot.innerHTML = `
            <div class="feedback-box correct">
              <strong>✅ Chính xác!</strong> ${escapeHtml(question.explanation || "Làm tốt lắm!")}
            </div>
          `;
        }
      } else {
        addMistakeRecord(question);
        feedbackSlot.innerHTML = `
          <div class="feedback-box wrong">
            <strong>❌ Chưa đúng rồi!</strong> Đáp án đúng là: <strong>${escapeHtml(question.answer)}</strong><br/>
            <span><strong>Giải thích:</strong> ${escapeHtml(question.explanation)}</span>
            <div style="margin-top:6px; font-size:0.86rem;">📌 Đã tự động lưu câu này vào mục <strong>"Ôn lại các câu hay sai"</strong>.</div>
          </div>
        `;
      }

      if (onAnswered) {
        onAnswered(question.id, isCorrect, userAnswer);
      }
    }

    if (question.type === "mcq") {
      const grid = document.createElement("div");
      grid.className = "options-grid";

      (question.options || []).forEach((optText) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.textContent = optText;

        btn.addEventListener("click", () => {
          const correct = isAnswerCorrect(question, optText);
          grid.querySelectorAll(".option-btn").forEach((b) => {
            b.disabled = true;
            if (isAnswerCorrect(question, b.textContent)) {
              b.classList.add("selected-correct");
            }
          });
          if (!correct) {
            btn.classList.add("selected-wrong");
          }
          showFeedback(correct, optText);
        });

        grid.appendChild(btn);
      });

      bodyEl.appendChild(grid);
    } else {
      // Fill in the blank
      const fillGroup = document.createElement("div");
      fillGroup.className = "fill-group";

      const input = document.createElement("input");
      input.type = "text";
      input.className = "fill-input";
      input.placeholder = "Gõ đáp án của bạn...";
      input.autocomplete = "off";

      const submitBtn = document.createElement("button");
      submitBtn.type = "button";
      submitBtn.className = "btn-primary";
      submitBtn.textContent = "Kiểm tra";

      const checkFill = () => {
        const val = input.value;
        if (!val.trim()) {
          input.focus();
          return;
        }
        const correct = isAnswerCorrect(question, val);
        input.disabled = true;
        submitBtn.disabled = true;
        input.classList.add(correct ? "correct" : "wrong");
        showFeedback(correct, val);
      };

      submitBtn.addEventListener("click", checkFill);
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") checkFill();
      });

      fillGroup.appendChild(input);
      fillGroup.appendChild(submitBtn);
      bodyEl.appendChild(fillGroup);
    }

    return card;
  }

  // Tab 3: Practice
  function renderPractice(practiceList) {
    state.sessionAnswers = {};
    els.practiceList.innerHTML = "";
    els.practiceTotalCount.textContent = String(practiceList.length);
    els.practiceCorrectCount.textContent = "0";
    els.practiceStatusHint.textContent = "Chọn hoặc điền đáp án để kiểm tra ngay tại chỗ";

    if (!practiceList.length) {
      els.practiceList.innerHTML = '<div class="empty-state">Chưa có bài tập cho bài này.</div>';
      return;
    }

    practiceList.forEach((q, idx) => {
      const card = createQuestionCard(q, idx, {
        isReviewMode: false,
        onAnswered: (qId, isCorrect) => {
          state.sessionAnswers[qId] = isCorrect;
          const answeredCount = Object.keys(state.sessionAnswers).length;
          const correctCount = Object.values(state.sessionAnswers).filter(Boolean).length;
          els.practiceCorrectCount.textContent = String(correctCount);

          if (answeredCount === practiceList.length) {
            els.practiceStatusHint.textContent = `Hoàn thành! Bạn đúng ${correctCount}/${practiceList.length} câu.`;
            saveUnitProgress(state.grade, state.mode, state.unitId, correctCount, practiceList.length);
          }
        }
      });
      els.practiceList.appendChild(card);
    });
  }

  // Mistake Review View
  function renderMistakeView() {
    const mistakes = getMistakes();
    els.mistakeList.innerHTML = "";

    if (!mistakes.length) {
      els.mistakeList.innerHTML = `
        <div class="empty-state">
          <h3>🎉 Tuyệt vời!</h3>
          <p>Bạn không còn câu nào trong danh sách hay sai. Hãy tiếp tục luyện tập ở các bài học nhé!</p>
        </div>
      `;
      return;
    }

    mistakes.forEach((m, idx) => {
      const card = createQuestionCard(m, idx, {
        isReviewMode: true
      });
      els.mistakeList.appendChild(card);
    });
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    els.tabBtns.forEach((btn) => {
      const isTarget = btn.dataset.tab === tabName;
      btn.classList.toggle("active", isTarget);
      btn.setAttribute("aria-selected", String(isTarget));
    });

    Object.keys(els.tabPanels).forEach((key) => {
      els.tabPanels[key].classList.toggle("active", key === tabName);
    });
  }

  function openMistakeReview() {
    state.inReviewMode = true;
    els.lessonView.classList.add("hidden");
    els.mistakeView.classList.remove("hidden");
    renderMistakeView();
  }

  function closeMistakeReview() {
    state.inReviewMode = false;
    els.mistakeView.classList.add("hidden");
    els.lessonView.classList.remove("hidden");
  }

  function persistNavState() {
    writeJSON(STORAGE_KEYS.STATE, {
      grade: state.grade,
      mode: state.mode,
      unitId: state.unitId,
      activeTab: state.activeTab
    });
  }

  // Event Listeners
  function bindEvents() {
    els.gradeSelect.addEventListener("change", () => {
      state.grade = Number(els.gradeSelect.value);
      closeMistakeReview();
      populateUnits();
      persistNavState();
      renderLesson();
    });

    els.modeGlobalBtn.addEventListener("click", () => {
      if (state.mode === "global") return;
      state.mode = "global";
      closeMistakeReview();
      populateUnits();
      persistNavState();
      renderLesson();
    });

    els.modeAdvancedBtn.addEventListener("click", () => {
      if (state.mode === "advanced") return;
      state.mode = "advanced";
      closeMistakeReview();
      populateUnits();
      persistNavState();
      renderLesson();
    });

    els.unitSelect.addEventListener("change", () => {
      state.unitId = els.unitSelect.value;
      closeMistakeReview();
      persistNavState();
      renderLesson();
    });

    els.tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        switchTab(btn.dataset.tab);
        persistNavState();
      });
    });

    els.resetPracticeBtn.addEventListener("click", () => {
      const unit = getCurrentUnit();
      if (unit) renderPractice(unit.practice || []);
    });

    els.reviewMistakesBtn.addEventListener("click", openMistakeReview);
    els.backToLessonBtn.addEventListener("click", closeMistakeReview);

    els.clearAllMistakesBtn.addEventListener("click", () => {
      if (getMistakes().length === 0) return;
      saveMistakes([]);
      renderMistakeView();
    });

    if (isSpeechSupported() && window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = () => {
        pickEnUSVoice();
      };
    }
  }

  // Init
  function init() {
    const saved = readJSON(STORAGE_KEYS.STATE, null);
    if (saved) {
      if (saved.grade >= 1 && saved.grade <= 9) state.grade = saved.grade;
      if (saved.mode === "global" || saved.mode === "advanced") state.mode = saved.mode;
      if (saved.unitId) state.unitId = saved.unitId;
      if (saved.activeTab && els.tabPanels[saved.activeTab]) state.activeTab = saved.activeTab;
    }

    updateMistakeBadge();
    populateUnits();
    switchTab(state.activeTab);
    renderLesson();
    bindEvents();
  }

  init();
})();
