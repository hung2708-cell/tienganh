(function () {
  "use strict";

  const STORAGE_KEYS = {
    STATE: "eng19_app_state_v1",
    MISTAKES: "eng19_mistakes_v1",
    PROGRESS: "eng19_progress_v1",
    DAILY: "eng19_daily_v1",
    SRS: "eng19_srs_v1",
    MATCH_BEST: "eng19_match_best_v1",
    SPEECH_RATE: "eng19_speech_rate_v1"
  };

  const DEFAULT_SPEECH_RATE = 0.8;
  const SLOW_SPEECH_RATE = 0.55;
  const ALLOWED_SPEECH_RATES = [0.6, 0.8, 1.0];

  const DAILY_GOAL = 10;
  const SRS_INTERVAL_DAYS = { 1: 1, 2: 3, 3: 7, 4: 30 };

  const state = {
    mainSection: "lessons", // "lessons" | "topics"
    grade: 1,
    mode: "global", // "global" | "advanced"
    unitId: "unit1",
    activeTab: "vocab",
    topicId: "family",
    topicLevel: "basic", // "basic" | "extended"
    inReviewMode: false,
    sessionAnswers: {} // { [questionId]: { isCorrect, userAnswer } }
  };

  // DOM References
  const els = {
    mainTabLessonsBtn: document.getElementById("mainTabLessonsBtn"),
    mainTabTopicsBtn: document.getElementById("mainTabTopicsBtn"),
    quickNavBar: document.getElementById("quickNavBar"),
    gradeSelect: document.getElementById("gradeSelect"),
    speedBtns: document.querySelectorAll(".speed-btn"),
    modeGlobalBtn: document.getElementById("modeGlobalBtn"),
    modeAdvancedBtn: document.getElementById("modeAdvancedBtn"),
    unitSelect: document.getElementById("unitSelect"),
    reviewMistakesBtn: document.getElementById("reviewMistakesBtn"),
    mistakeCountBadge: document.getElementById("mistakeCountBadge"),
    openSrsBtn: document.getElementById("openSrsBtn"),
    srsDueBadge: document.getElementById("srsDueBadge"),
    totalStarsCount: document.getElementById("totalStarsCount"),
    streakDaysCount: document.getElementById("streakDaysCount"),
    dailyGoalText: document.getElementById("dailyGoalText"),
    dailyGoalDoneTag: document.getElementById("dailyGoalDoneTag"),
    dailyGoalFill: document.getElementById("dailyGoalFill"),
    goalCelebrationBanner: document.getElementById("goalCelebrationBanner"),
    closeCelebrationBtn: document.getElementById("closeCelebrationBtn"),
    openStatsBtn: document.getElementById("openStatsBtn"),
    googleLoginBtn: document.getElementById("googleLoginBtn"),
    googleUserBox: document.getElementById("googleUserBox"),
    googleUserAvatar: document.getElementById("googleUserAvatar"),
    googleUserName: document.getElementById("googleUserName"),
    cloudSyncStatus: document.getElementById("cloudSyncStatus"),
    googleLogoutBtn: document.getElementById("googleLogoutBtn"),
    statsModal: document.getElementById("statsModal"),
    closeStatsBtn: document.getElementById("closeStatsBtn"),
    closeStatsFooterBtn: document.getElementById("closeStatsFooterBtn"),
    modalTotalStars: document.getElementById("modalTotalStars"),
    modalStreakDays: document.getElementById("modalStreakDays"),
    modalCompletedUnits: document.getElementById("modalCompletedUnits"),
    gradeProgressList: document.getElementById("gradeProgressList"),
    dailyHistoryContainer: document.getElementById("dailyHistoryContainer"),
    resetAllStatsBtn: document.getElementById("resetAllStatsBtn"),

    lessonView: document.getElementById("lessonView"),
    mistakeView: document.getElementById("mistakeView"),
    srsView: document.getElementById("srsView"),
    topicsView: document.getElementById("topicsView"),
    topicSelect: document.getElementById("topicSelect"),
    topicLevelBasicBtn: document.getElementById("topicLevelBasicBtn"),
    topicLevelExtBtn: document.getElementById("topicLevelExtBtn"),
    topicMetaTag: document.getElementById("topicMetaTag"),
    topicTitle: document.getElementById("topicTitle"),
    topicDesc: document.getElementById("topicDesc"),
    topicQuizBtn: document.getElementById("topicQuizBtn"),
    topicMatchBtn: document.getElementById("topicMatchBtn"),
    topicQuizPanel: document.getElementById("topicQuizPanel"),
    topicQuizScore: document.getElementById("topicQuizScore"),
    topicQuizRestartBtn: document.getElementById("topicQuizRestartBtn"),
    topicQuizCloseBtn: document.getElementById("topicQuizCloseBtn"),
    topicQuizList: document.getElementById("topicQuizList"),
    topicMatchPanel: document.getElementById("topicMatchPanel"),
    topicMatchTimer: document.getElementById("topicMatchTimer"),
    topicMatchRestartBtn: document.getElementById("topicMatchRestartBtn"),
    topicMatchCloseBtn: document.getElementById("topicMatchCloseBtn"),
    topicMatchFeedback: document.getElementById("topicMatchFeedback"),
    topicMatchBoard: document.getElementById("topicMatchBoard"),
    topicVocabGrid: document.getElementById("topicVocabGrid"),
    lessonMetaTag: document.getElementById("lessonMetaTag"),
    lessonTitle: document.getElementById("lessonTitle"),
    lessonDesc: document.getElementById("lessonDesc"),
    unitScoreText: document.getElementById("unitScoreText"),

    tabBtns: document.querySelectorAll(".tab-btn"),
    tabPanels: {
      vocab: document.getElementById("tabVocab"),
      grammar: document.getElementById("tabGrammar"),
      practice: document.getElementById("tabPractice"),
      match: document.getElementById("tabMatch")
    },

    speechWarning: document.getElementById("speechWarning"),
    micWarning: document.getElementById("micWarning"),
    vocabGrid: document.getElementById("vocabGrid"),
    grammarList: document.getElementById("grammarList"),
    practiceList: document.getElementById("practiceList"),
    practiceCorrectCount: document.getElementById("practiceCorrectCount"),
    practiceTotalCount: document.getElementById("practiceTotalCount"),
    practiceStatusHint: document.getElementById("practiceStatusHint"),
    resetPracticeBtn: document.getElementById("resetPracticeBtn"),

    matchTimerText: document.getElementById("matchTimerText"),
    matchBestText: document.getElementById("matchBestText"),
    restartMatchBtn: document.getElementById("restartMatchBtn"),
    matchFeedback: document.getElementById("matchFeedback"),
    matchBoard: document.getElementById("matchBoard"),

    srsContainer: document.getElementById("srsContainer"),
    backFromSrsBtn: document.getElementById("backFromSrsBtn"),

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
    if (
      !isApplyingCloudSync &&
      currentFirebaseUser &&
      CLOUD_SYNCED_KEYS.includes(key)
    ) {
      scheduleCloudSync();
    }
  }

  // Firebase Configuration & 2-Way Cloud Sync
  const firebaseConfig = {
    apiKey: "AIzaSyDXeHD6g-zFiaaAl_Nswb6wTDj8NrUG28E",
    authDomain: "tienganh-7314e.firebaseapp.com",
    databaseURL: "https://tienganh-7314e-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "tienganh-7314e",
    storageBucket: "tienganh-7314e.firebasestorage.app",
    messagingSenderId: "869011047550",
    appId: "1:869011047550:web:3acdf2d02f294f8428c42f"
  };

  const CLOUD_SYNCED_KEYS = [
    STORAGE_KEYS.PROGRESS,
    STORAGE_KEYS.DAILY,
    STORAGE_KEYS.MISTAKES,
    STORAGE_KEYS.SRS,
    STORAGE_KEYS.MATCH_BEST,
    STORAGE_KEYS.SPEECH_RATE,
    STORAGE_KEYS.STATE
  ];

  let firebaseAuth = null;
  let firebaseDb = null;
  let currentFirebaseUser = null;
  let isApplyingCloudSync = false;
  let cloudSyncTimer = null;

  function initFirebaseIfAvailable() {
    if (typeof firebase === "undefined" || !firebase.initializeApp) return false;
    try {
      if (!firebase.apps || firebase.apps.length === 0) {
        firebase.initializeApp(firebaseConfig);
      }
      firebaseAuth = firebase.auth();
      firebaseDb = firebase.database();
      return true;
    } catch (err) {
      return false;
    }
  }

  function setCloudStatusText(text, isError) {
    if (!els.cloudSyncStatus) return;
    els.cloudSyncStatus.textContent = text;
    els.cloudSyncStatus.style.color = isError ? "#dc2626" : "#16a34a";
  }

  function updateGoogleAuthUI(user) {
    if (!els.googleLoginBtn || !els.googleUserBox) return;
    if (user) {
      els.googleLoginBtn.classList.add("hidden");
      els.googleUserBox.classList.remove("hidden");
      if (els.googleUserAvatar) {
        els.googleUserAvatar.src =
          user.photoURL ||
          "https://www.gstatic.com/images/branding/product/1x/avatar_circle_blue_512dp.png";
      }
      if (els.googleUserName) {
        els.googleUserName.textContent = user.displayName || user.email || "Học sinh";
      }
      setCloudStatusText("Đã đồng bộ đám mây", false);
    } else {
      els.googleLoginBtn.classList.remove("hidden");
      els.googleUserBox.classList.add("hidden");
    }
  }

  function buildCloudPayload() {
    return {
      progress: readJSON(STORAGE_KEYS.PROGRESS, {}),
      daily: readJSON(STORAGE_KEYS.DAILY, {}),
      mistakes: readJSON(STORAGE_KEYS.MISTAKES, []),
      srs: readJSON(STORAGE_KEYS.SRS, {}),
      matchBest: readJSON(STORAGE_KEYS.MATCH_BEST, {}),
      speechRate: readJSON(STORAGE_KEYS.SPEECH_RATE, DEFAULT_SPEECH_RATE),
      state: readJSON(STORAGE_KEYS.STATE, null),
      updatedAt: Date.now()
    };
  }

  function mergeUnitProgressMaps(localMap, cloudMap) {
    const merged = { ...(cloudMap || {}) };
    Object.keys(localMap || {}).forEach((k) => {
      const loc = localMap[k];
      const cld = merged[k];
      if (!cld) {
        merged[k] = loc;
        return;
      }
      const locStars = loc && loc.stars ? loc.stars : 0;
      const cldStars = cld && cld.stars ? cld.stars : 0;
      const locPct = loc && loc.bestPct ? loc.bestPct : 0;
      const cldPct = cld && cld.bestPct ? cld.bestPct : 0;
      if (locStars > cldStars || (locStars === cldStars && locPct > cldPct)) {
        merged[k] = loc;
      }
    });
    return merged;
  }

  function mergeDailyMaps(localDaily, cloudDaily) {
    const merged = { ...(cloudDaily || {}) };
    Object.keys(localDaily || {}).forEach((day) => {
      const loc = localDaily[day];
      const cld = merged[day];
      if (!cld) {
        merged[day] = loc;
        return;
      }
      merged[day] = {
        total: Math.max(loc.total || 0, cld.total || 0),
        correct: Math.max(loc.correct || 0, cld.correct || 0),
        goalCelebrated: Boolean(loc.goalCelebrated || cld.goalCelebrated)
      };
    });
    return merged;
  }

  function mergeMistakeArrays(localArr, cloudArr) {
    const map = new Map();
    (Array.isArray(cloudArr) ? cloudArr : []).forEach((item) => {
      if (item && item.id) map.set(item.id, item);
    });
    (Array.isArray(localArr) ? localArr : []).forEach((item) => {
      if (item && item.id && !map.has(item.id)) map.set(item.id, item);
    });
    return Array.from(map.values());
  }

  function mergeSrsMaps(localSrs, cloudSrs) {
    const merged = { ...(cloudSrs || {}) };
    Object.keys(localSrs || {}).forEach((k) => {
      const loc = localSrs[k];
      const cld = merged[k];
      if (!cld) {
        merged[k] = loc;
        return;
      }
      const locTime = loc.lastReviewedAt || 0;
      const cldTime = cld.lastReviewedAt || 0;
      if (locTime > cldTime || (locTime === cldTime && (loc.level || 0) > (cld.level || 0))) {
        merged[k] = loc;
      }
    });
    return merged;
  }

  function mergeMatchBestMaps(localBest, cloudBest) {
    const merged = { ...(cloudBest || {}) };
    Object.keys(localBest || {}).forEach((k) => {
      if (typeof merged[k] !== "number" || localBest[k] < merged[k]) {
        merged[k] = localBest[k];
      }
    });
    return merged;
  }

  function refreshAllUIFromStorage() {
    const saved = readJSON(STORAGE_KEYS.STATE, null);
    if (saved) {
      if (saved.grade >= 1 && saved.grade <= 9) state.grade = saved.grade;
      if (saved.mode === "global" || saved.mode === "advanced") state.mode = saved.mode;
      if (saved.unitId) state.unitId = saved.unitId;
      if (saved.activeTab && els.tabPanels[saved.activeTab]) state.activeTab = saved.activeTab;
    }
    syncSpeechSpeedUI();
    updateMistakeBadge();
    updateHeaderStats();
    populateUnits();
    switchTab(state.activeTab);
    renderLesson();
    if (els.statsModal && !els.statsModal.classList.contains("hidden")) {
      renderStatsModal();
    }
  }

  function pushProgressToCloud(user) {
    const targetUser = user || currentFirebaseUser;
    if (!targetUser || !firebaseDb) return Promise.resolve();
    setCloudStatusText("Đang đồng bộ...", false);
    return firebaseDb
      .ref(`users/${targetUser.uid}/progress`)
      .set(buildCloudPayload())
      .then(() => {
        setCloudStatusText("Đã đồng bộ đám mây", false);
      })
      .catch(() => {
        setCloudStatusText("Lỗi đồng bộ mạng", true);
      });
  }

  function scheduleCloudSync() {
    if (!currentFirebaseUser || !firebaseDb) return;
    if (cloudSyncTimer) clearTimeout(cloudSyncTimer);
    setCloudStatusText("Đang lưu...", false);
    cloudSyncTimer = setTimeout(() => {
      cloudSyncTimer = null;
      pushProgressToCloud(currentFirebaseUser);
    }, 250);
  }

  function syncWithCloudOnLogin(user) {
    if (!user || !firebaseDb) return;
    setCloudStatusText("Đang tải dữ liệu...", false);
    const ref = firebaseDb.ref(`users/${user.uid}/progress`);
    ref
      .once("value")
      .then((snapshot) => {
        const cloudData = snapshot.val();
        if (cloudData && typeof cloudData === "object") {
          const mergedProgress = mergeUnitProgressMaps(
            readJSON(STORAGE_KEYS.PROGRESS, {}),
            cloudData.progress
          );
          const mergedDaily = mergeDailyMaps(
            readJSON(STORAGE_KEYS.DAILY, {}),
            cloudData.daily
          );
          const mergedMistakes = mergeMistakeArrays(
            readJSON(STORAGE_KEYS.MISTAKES, []),
            cloudData.mistakes
          );
          const mergedSrs = mergeSrsMaps(
            readJSON(STORAGE_KEYS.SRS, {}),
            cloudData.srs
          );
          const mergedMatchBest = mergeMatchBestMaps(
            readJSON(STORAGE_KEYS.MATCH_BEST, {}),
            cloudData.matchBest
          );

          isApplyingCloudSync = true;
          try {
            writeJSON(STORAGE_KEYS.PROGRESS, mergedProgress);
            writeJSON(STORAGE_KEYS.DAILY, mergedDaily);
            writeJSON(STORAGE_KEYS.MISTAKES, mergedMistakes);
            writeJSON(STORAGE_KEYS.SRS, mergedSrs);
            writeJSON(STORAGE_KEYS.MATCH_BEST, mergedMatchBest);
            if (cloudData.speechRate) {
              writeJSON(STORAGE_KEYS.SPEECH_RATE, cloudData.speechRate);
            }
            if (cloudData.state) {
              writeJSON(STORAGE_KEYS.STATE, cloudData.state);
            }
          } finally {
            isApplyingCloudSync = false;
          }

          refreshAllUIFromStorage();
          // Push merged state back so cloud also gets any offline local progress
          return pushProgressToCloud(user);
        } else {
          // No cloud progress yet: upload current local progress
          return pushProgressToCloud(user);
        }
      })
      .catch(() => {
        setCloudStatusText("Chưa thể tải dữ liệu mây", true);
      });
  }

  function handleGoogleLogin() {
    if (!firebaseAuth) {
      alert(
        "⚠️ Không thể kết nối Firebase. Hãy kiểm tra kết nối mạng hoặc mở trang web qua localhost / HTTPS để đăng nhập Google."
      );
      return;
    }
    const provider = new firebase.auth.GoogleAuthProvider();
    firebaseAuth.signInWithPopup(provider).catch((err) => {
      const code = err && err.code ? err.code : "";
      if (code === "auth/popup-closed-by-user") return;
      if (code === "auth/operation-not-supported-in-this-environment") {
        alert(
          "⚠️ Trình duyệt không hỗ trợ đăng nhập Google khi mở file trực tiếp (file://). Hãy chạy qua localhost hoặc đưa web lên mạng (HTTPS) nhé!"
        );
      } else if (code === "auth/popup-blocked") {
        alert("⚠️ Trình duyệt đã chặn cửa sổ đăng nhập. Hãy cho phép Popup và thử lại nhé!");
      } else {
        alert("⚠️ Đăng nhập Google chưa thành công: " + (err && err.message ? err.message : code));
      }
    });
  }

  function handleGoogleLogout() {
    if (!firebaseAuth) return;
    firebaseAuth.signOut().catch(() => {
      // ignore signout error
    });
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

  function calculateStars(correct, total) {
    if (!total || total <= 0) return 0;
    const pct = (correct / total) * 100;
    if (pct >= 80) return 3;
    if (pct >= 50) return 2;
    return 1;
  }

  function formatStars(count) {
    if (!count || count <= 0) return "";
    return "⭐".repeat(count);
  }

  function getLocalDateKey(dateObj) {
    const d = dateObj || new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function getDailyMap() {
    return readJSON(STORAGE_KEYS.DAILY, {});
  }

  function recordDailyAnswer(isCorrect) {
    const map = getDailyMap();
    const key = getLocalDateKey();
    const entry = map[key] || { total: 0, correct: 0, goalCelebrated: false };
    entry.total += 1;
    if (isCorrect) entry.correct += 1;

    if (entry.correct >= DAILY_GOAL && !entry.goalCelebrated) {
      entry.goalCelebrated = true;
      if (els.goalCelebrationBanner) {
        els.goalCelebrationBanner.classList.remove("hidden");
      }
    }

    map[key] = entry;
    writeJSON(STORAGE_KEYS.DAILY, map);
    updateHeaderStats();
  }

  function getTotalStars() {
    const map = getProgressMap();
    return Object.values(map).reduce((sum, rec) => sum + (rec && rec.stars ? rec.stars : 0), 0);
  }

  function calculateStreak() {
    const daily = getDailyMap();
    const today = new Date();
    const todayKey = getLocalDateKey(today);
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    const yesterdayKey = getLocalDateKey(yesterday);

    let cursor = null;
    if (daily[todayKey] && daily[todayKey].total > 0) {
      cursor = new Date(today);
    } else if (daily[yesterdayKey] && daily[yesterdayKey].total > 0) {
      cursor = new Date(yesterday);
    } else {
      return 0;
    }

    let streak = 0;
    while (true) {
      const k = getLocalDateKey(cursor);
      if (daily[k] && daily[k].total > 0) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  function updateHeaderStats() {
    if (els.totalStarsCount) {
      els.totalStarsCount.textContent = String(getTotalStars());
    }
    if (els.streakDaysCount) {
      els.streakDaysCount.textContent = String(calculateStreak());
    }
    const daily = getDailyMap();
    const todayEntry = daily[getLocalDateKey()] || { correct: 0 };
    const todayCorrect = todayEntry.correct || 0;
    const capped = Math.min(todayCorrect, DAILY_GOAL);
    if (els.dailyGoalText) {
      els.dailyGoalText.textContent = `${todayCorrect}/${DAILY_GOAL}`;
    }
    if (els.dailyGoalFill) {
      els.dailyGoalFill.style.width = `${Math.round((capped / DAILY_GOAL) * 100)}%`;
    }
    if (els.dailyGoalDoneTag) {
      els.dailyGoalDoneTag.classList.toggle("hidden", todayCorrect < DAILY_GOAL);
    }
    if (els.srsDueBadge) {
      els.srsDueBadge.textContent = String(getDueSrsWords().length);
    }
  }

  // SRS (Spaced Repetition) Helpers
  function getSrsMap() {
    return readJSON(STORAGE_KEYS.SRS, {});
  }

  function saveSrsMap(map) {
    writeJSON(STORAGE_KEYS.SRS, map);
    if (els.srsDueBadge) {
      els.srsDueBadge.textContent = String(getDueSrsWords().length);
    }
  }

  function buildSrsKey(grade, mode, unitId, word) {
    return `${grade}_${mode}_${unitId}_${String(word || "").toLowerCase().trim()}`;
  }

  function getWordSrsLevel(word) {
    const map = getSrsMap();
    const key = buildSrsKey(state.grade, state.mode, state.unitId, word);
    return map[key] ? map[key].level : 0;
  }

  function setWordSrsLevel(item, targetLevel, dueImmediately) {
    const map = getSrsMap();
    const key = buildSrsKey(state.grade, state.mode, state.unitId, item.word);
    const level = Math.max(1, Math.min(4, targetLevel));
    const days = SRS_INTERVAL_DAYS[level] || 1;
    const nextReviewAt = dueImmediately ? Date.now() : Date.now() + days * 24 * 60 * 60 * 1000;

    map[key] = {
      key,
      grade: state.grade,
      mode: state.mode,
      unitId: state.unitId,
      word: item.word,
      pos: item.pos || "",
      ipa: item.ipa || "",
      meaning: item.meaning || "",
      example: item.example || "",
      exampleVi: item.exampleVi || "",
      level,
      nextReviewAt,
      updatedAt: Date.now()
    };
    saveSrsMap(map);
    return level;
  }

  function enrollSrsWordIfNew(item) {
    const map = getSrsMap();
    const key = buildSrsKey(state.grade, state.mode, state.unitId, item.word);
    if (!map[key]) {
      setWordSrsLevel(item, 1, false);
    }
  }

  function getDueSrsWords() {
    const map = getSrsMap();
    const now = Date.now();
    return Object.values(map)
      .filter((entry) => entry && entry.level < 4 && entry.nextReviewAt <= now)
      .sort((a, b) => a.nextReviewAt - b.nextReviewAt);
  }

  function getSrsLevelLabel(level) {
    if (level === 1) return "Mức 1: Mới học / Hay sai";
    if (level === 2) return "Mức 2: Nhớ mang máng";
    if (level === 3) return "Mức 3: Nhớ khá";
    if (level === 4) return "Mức 4: Đã thuộc lòng";
    return "Chưa lưu";
  }

  function saveUnitProgress(grade, mode, unitId, correct, total) {
    const map = getProgressMap();
    const key = `${grade}_${mode}_${unitId}`;
    const existing = map[key] || {};
    const newStars = calculateStars(correct, total);
    const bestStars = Math.max(existing.stars || 0, newStars);
    map[key] = {
      correct,
      total,
      stars: bestStars,
      latestStars: newStars,
      updatedAt: Date.now()
    };
    writeJSON(STORAGE_KEYS.PROGRESS, map);
    populateUnits();
    updateUnitScoreDisplay();
    updateHeaderStats();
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

  function getPreferredSpeechRate() {
    const raw = readJSON(STORAGE_KEYS.SPEECH_RATE, DEFAULT_SPEECH_RATE);
    const num = Number(raw);
    return ALLOWED_SPEECH_RATES.includes(num) ? num : DEFAULT_SPEECH_RATE;
  }

  function formatRateLabel(rate) {
    return Number(rate).toFixed(1).replace(/\.0$/, ".0") + "x";
  }

  function syncSpeechSpeedUI() {
    const currentRate = getPreferredSpeechRate();
    if (els.speedBtns && els.speedBtns.length) {
      els.speedBtns.forEach((btn) => {
        const btnRate = Number(btn.dataset.rate);
        btn.classList.toggle("active", btnRate === currentRate);
      });
    }
    const label = formatRateLabel(currentRate);
    document.querySelectorAll(".btn-speak.normal").forEach((btn) => {
      btn.textContent = `🔊 Đọc chuẩn (${label})`;
    });
  }

  function setPreferredSpeechRate(rate) {
    const num = Number(rate);
    const valid = ALLOWED_SPEECH_RATES.includes(num) ? num : DEFAULT_SPEECH_RATE;
    writeJSON(STORAGE_KEYS.SPEECH_RATE, valid);
    syncSpeechSpeedUI();
  }

  function pickEnUSVoice() {
    if (!isSpeechSupported()) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;

    const findByName = (keyword) =>
      voices.find((v) => v.name && v.name.toLowerCase().includes(keyword));

    return (
      findByName("google us english") ||
      findByName("samantha") ||
      voices.find((v) => v.name && /microsoft (aria|jenny)/i.test(v.name) && /natural|online/i.test(v.name)) ||
      findByName("microsoft aria") ||
      findByName("microsoft jenny") ||
      voices.find((v) => v.lang && v.lang.toLowerCase() === "en-us" && /natural|neural|google/i.test(v.name || "")) ||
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
    utter.rate = typeof rate === "number" && !Number.isNaN(rate) ? rate : getPreferredSpeechRate();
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

    const progressMap = getProgressMap();
    modeData.units.forEach((unit) => {
      const opt = document.createElement("option");
      opt.value = unit.id;
      const rec = progressMap[`${state.grade}_${state.mode}_${unit.id}`];
      const stars = rec && rec.stars ? ` ${formatStars(rec.stars)}` : "";
      opt.textContent = `${unit.title}${stars}`;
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
      const pct = Math.round((record.correct / record.total) * 100);
      const stars = record.stars || calculateStars(record.correct, record.total);
      els.unitScoreText.textContent = `${record.correct}/${record.total} câu đúng (${pct}%) ${formatStars(stars)}`;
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

    if (!isSpeechRecSupported()) {
      if (els.micWarning) {
        els.micWarning.textContent =
          "⚠️ Trình duyệt của bạn chưa hỗ trợ nhận diện giọng nói (SpeechRecognition). Hãy dùng Google Chrome hoặc Microsoft Edge để luyện đọc nhé!";
        els.micWarning.classList.remove("hidden");
      }
    } else if (!isMicContextAllowed()) {
      if (els.micWarning) {
        els.micWarning.textContent =
          "⚠️ Trình duyệt chặn Micro khi mở file trực tiếp. Hãy chạy qua localhost hoặc đưa web lên mạng (HTTPS) để dùng Micro.";
        els.micWarning.classList.remove("hidden");
      }
    } else if (els.micWarning) {
      els.micWarning.classList.add("hidden");
    }

    renderVocab(unit.vocab || []);
    renderGrammar(unit.grammar || []);
    renderPractice(unit.practice || []);
    renderMatchGame(unit.vocab || []);
  }

  // Pronunciation Assessment (SpeechRecognition)
  let activeRecognitionSession = null;

  function getSpeechRecognitionCtor() {
    if (typeof window === "undefined") return null;
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }

  function isSpeechRecSupported() {
    return Boolean(getSpeechRecognitionCtor());
  }

  function isMicContextAllowed() {
    if (typeof window === "undefined") return false;
    if (window.location.protocol === "file:") return false;
    const host = window.location.hostname;
    if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") {
      return true;
    }
    return Boolean(window.isSecureContext || window.location.protocol === "https:");
  }

  function cleanSpeechText(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[.,?!;:"“”‘’()\[\]{}\-—_]/g, " ")
      .replace(/[^a-z0-9'\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function levenshteinDistance(a, b) {
    const m = a.length;
    const n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + cost
        );
      }
    }
    return dp[m][n];
  }

  function calcCharSimilarity(a, b) {
    if (!a || !b) return 0;
    if (a === b) return 100;
    const dist = levenshteinDistance(a, b);
    const maxLen = Math.max(a.length, b.length);
    let sim = Math.max(0, Math.round(((maxLen - dist) / maxLen) * 100));
    // Kid-friendly tolerance for minor 1-character lisp/variation on short words
    if (dist === 1 && maxLen >= 3 && sim < 78) {
      sim = 78;
    }
    return sim;
  }

  function scoreSingleTranscript(target, spoken) {
    if (!target || !spoken) return 0;
    if (spoken === target) return 100;

    // If a longer spoken sentence contains the exact target word/phrase, count as 100%
    if (` ${spoken} `.includes(` ${target} `)) {
      return 100;
    }

    let best = calcCharSimilarity(target, spoken);

    // Compare sliding word windows inside longer sentences so extra words don't penalize the child
    const targetWords = target.split(" ").filter(Boolean);
    const spokenWords = spoken.split(" ").filter(Boolean);
    if (spokenWords.length >= targetWords.length && targetWords.length > 0) {
      const winSize = targetWords.length;
      for (let i = 0; i <= spokenWords.length - winSize; i++) {
        const chunk = spokenWords.slice(i, i + winSize).join(" ");
        const sim = calcCharSimilarity(target, chunk);
        if (sim > best) best = sim;
      }
    }

    return best;
  }

  function scoreSpeech(targetText, transcripts) {
    const target = cleanSpeechText(targetText);
    if (!target) return { score: 0, heard: "" };
    let bestScore = 0;
    let bestHeard = transcripts[0] || "";

    transcripts.forEach((raw) => {
      const spoken = cleanSpeechText(raw);
      if (!spoken) return;
      const score = scoreSingleTranscript(target, spoken);
      if (score > bestScore) {
        bestScore = score;
        bestHeard = raw;
      }
    });

    return { score: bestScore, heard: bestHeard };
  }

  function getMicErrorMessage(errorCode) {
    if (errorCode === "not-allowed" || errorCode === "service-not-allowed") {
      return "⚠️ Bạn chưa cấp quyền Micro cho trang web. Hãy bấm vào biểu tượng ổ khóa trên thanh địa chỉ và chọn Cho phép Micro.";
    }
    if (errorCode === "no-speech") {
      return "⚠️ Chưa nghe thấy giọng nói, hãy đưa miệng lại gần micro và bấm đọc lại nhé!";
    }
    if (errorCode === "network") {
      return "⚠️ Lỗi kết nối dịch vụ nhận diện giọng nói (network). Một số trình duyệt không dùng dịch vụ của Google — hãy kiểm tra mạng hoặc chuyển sang trình duyệt Google Chrome hoặc Edge nhé!";
    }
    if (errorCode === "audio-capture") {
      return "⚠️ Không tìm thấy Micro đang hoạt động. Hãy kiểm tra lại micro/tai nghe trên thiết bị nhé!";
    }
    return "⚠️ Không thể thu âm lúc này. Hãy kiểm tra quyền Micro và thử lại nhé!";
  }

  function startPronunciationCheck(targetText, btnEl, resultEl, onEvaluated) {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      if (els.micWarning) els.micWarning.classList.remove("hidden");
      resultEl.className = "speak-result retry";
      resultEl.textContent =
        "⚠️ Trình duyệt chưa hỗ trợ thu âm SpeechRecognition. Hãy dùng Google Chrome hoặc Microsoft Edge nhé!";
      resultEl.classList.remove("hidden");
      return;
    }

    if (!isMicContextAllowed()) {
      if (els.micWarning) {
        els.micWarning.textContent =
          "⚠️ Trình duyệt chặn Micro khi mở file trực tiếp. Hãy chạy qua localhost hoặc đưa web lên mạng (HTTPS) để dùng Micro.";
        els.micWarning.classList.remove("hidden");
      }
      resultEl.className = "speak-result retry";
      resultEl.textContent =
        "⚠️ Trình duyệt chặn Micro khi mở file trực tiếp. Hãy chạy qua localhost hoặc đưa web lên mạng (HTTPS) để dùng Micro.";
      resultEl.classList.remove("hidden");
      return;
    }

    // If clicking the same active mic button, stop listening cleanly
    if (activeRecognitionSession && activeRecognitionSession.btnEl === btnEl) {
      activeRecognitionSession.stopByUser();
      return;
    }

    // Abort any other active mic session before starting a new one
    if (activeRecognitionSession) {
      activeRecognitionSession.abortSilently();
    }

    // Stop TTS playback so the mic does not pick up speaker output
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    const recognition = new Ctor();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.maxAlternatives = 5;
    recognition.continuous = false;

    const originalLabel = btnEl.dataset.origLabel || btnEl.textContent;
    btnEl.dataset.origLabel = originalLabel;
    btnEl.classList.add("listening");
    btnEl.textContent = "🔴 Đang nghe... Hãy đọc to từ này!";

    resultEl.className = "speak-result listening";
    resultEl.innerHTML = `🔴 <strong>Đang nghe... Hãy đọc to từ này!</strong> <span class="speak-stop-hint">(Bấm lại nút đỏ để dừng)</span>`;
    resultEl.classList.remove("hidden");

    let finished = false;
    let abortedSilently = false;
    let lastInterimTranscript = "";

    const cleanupBtn = () => {
      btnEl.classList.remove("listening");
      btnEl.textContent = originalLabel;
      if (activeRecognitionSession && activeRecognitionSession.btnEl === btnEl) {
        activeRecognitionSession = null;
      }
    };

    const showEvaluation = (transcripts) => {
      const { score, heard } = scoreSpeech(targetText, transcripts);
      const passed = score >= 70;
      resultEl.className = `speak-result ${passed ? "pass" : "retry"}`;
      if (passed) {
        resultEl.innerHTML = `✅ <strong>Chuẩn xác (${score}%)!</strong> Hệ thống nghe được: "<em>${escapeHtml(heard)}</em>". Phát âm rất tốt!`;
      } else if (score >= 45) {
        resultEl.innerHTML = `💡 <strong>Gần đúng rồi (${score}%).</strong> Nghe được: "<em>${escapeHtml(heard || "...")}</em>". Hãy bấm <strong>0.55x</strong> nghe kỹ rồi đọc lại nhé!`;
      } else {
        resultEl.innerHTML = `💪 <strong>Cố lên nhé (${score}%).</strong> Nghe được: "<em>${escapeHtml(heard || "...")}</em>". Hãy bấm <strong>0.55x</strong> nghe mẫu và đọc to rõ hơn nhé!`;
      }
      resultEl.classList.remove("hidden");
      if (onEvaluated) onEvaluated(passed, score);
    };

    activeRecognitionSession = {
      btnEl,
      stopByUser: () => {
        try {
          recognition.stop();
        } catch (e) {
          finished = true;
          cleanupBtn();
        }
      },
      abortSilently: () => {
        abortedSilently = true;
        finished = true;
        cleanupBtn();
        try {
          recognition.abort();
        } catch (e) {
          // ignore
        }
      },
    };

    recognition.onresult = (event) => {
      if (abortedSilently || !event.results || !event.results.length) return;

      const combinedParts = [];
      for (let i = 0; i < event.results.length; i++) {
        if (event.results[i][0] && event.results[i][0].transcript) {
          combinedParts.push(event.results[i][0].transcript);
        }
      }
      const liveText = combinedParts.join(" ").trim();
      if (liveText) lastInterimTranscript = liveText;

      const lastResult = event.results[event.results.length - 1];
      const isFinal = Boolean(lastResult && lastResult.isFinal);

      if (!isFinal) {
        resultEl.className = "speak-result listening";
        resultEl.innerHTML = `🔴 <strong>Đang nghe... Hãy đọc to từ này!</strong>${
          liveText
            ? `<div class="speak-interim">🎙️ Đang nhận diện: "<em>${escapeHtml(liveText)}</em>"</div>`
            : ""
        }`;
        resultEl.classList.remove("hidden");
        return;
      }

      finished = true;
      cleanupBtn();

      const alts = [];
      if (liveText) alts.push(liveText);
      for (let j = 0; j < lastResult.length; j++) {
        if (lastResult[j] && lastResult[j].transcript) {
          alts.push(lastResult[j].transcript);
        }
      }
      showEvaluation(alts);
    };

    recognition.onerror = (event) => {
      if (abortedSilently) return;
      finished = true;
      cleanupBtn();
      if (event.error === "aborted" && lastInterimTranscript) {
        showEvaluation([lastInterimTranscript]);
        return;
      }
      resultEl.className = "speak-result retry";
      resultEl.textContent = getMicErrorMessage(event.error);
      resultEl.classList.remove("hidden");
    };

    recognition.onend = () => {
      if (abortedSilently) return;
      if (!finished) {
        finished = true;
        cleanupBtn();
        if (lastInterimTranscript) {
          showEvaluation([lastInterimTranscript]);
        } else {
          resultEl.className = "speak-result retry";
          resultEl.textContent = getMicErrorMessage("no-speech");
          resultEl.classList.remove("hidden");
        }
      }
    };

    try {
      recognition.start();
    } catch (err) {
      finished = true;
      cleanupBtn();
      resultEl.className = "speak-result retry";
      resultEl.textContent = getMicErrorMessage(err && err.name === "NotAllowedError" ? "not-allowed" : "unknown");
      resultEl.classList.remove("hidden");
    }
  }

  // Upgraded 5-Part Vocab Card Helpers
  function getVocabEmoji(item) {
    if (item.emoji) return item.emoji;
    const pos = String(item.pos || "").toLowerCase();
    if (pos.includes("động từ")) return "🏃";
    if (pos.includes("tính từ")) return "✨";
    if (pos.includes("trạng từ")) return "⚡";
    if (pos.includes("giới từ")) return "📍";
    if (pos.includes("số")) return "🔢";
    return "📘";
  }

  function getStressHint(item) {
    if (item.stress) return item.stress;
    const ipa = String(item.ipa || "");
    const word = String(item.word || "").trim();
    if (!word) return "";
    // If single syllable or no primary stress mark, return uppercase word
    if (!ipa.includes("ˈ")) return word.toUpperCase();
    // Heuristic: if primary stress is at start of IPA, mark 1st syllable; else show word with stress marker
    const afterStress = ipa.split("ˈ")[1] || "";
    const beforeStress = ipa.split("ˈ")[0] || "";
    const cleanBefore = beforeStress.replace(/[\/ˌ.\s]/g, "");
    if (!cleanBefore) {
      return `${word} (nhấn âm 1)`;
    }
    return `${word} (nhấn sau '${afterStress.slice(0, 3)}...')`;
  }

  function createVocabCard(item) {
    const card = document.createElement("article");
    card.className = "vocab-card";
    const srsLevel = getWordSrsLevel(item.word);
    const srsText = srsLevel > 0 ? getSrsLevelLabel(srsLevel) : "Mới";
    const srsClass = srsLevel > 0 ? `lvl-${srsLevel}` : "";
    const emoji = getVocabEmoji(item);
    const stressHint = getStressHint(item);

    card.innerHTML = `
      <div class="vocab-emoji-hero">
        <span aria-hidden="true">${emoji}</span>
        <div class="vocab-badges">
          <span class="vocab-pos">${escapeHtml(item.pos || "Từ vựng")}</span>
          <span class="srs-level-badge ${srsClass}">${escapeHtml(srsText)}</span>
        </div>
      </div>
      <div class="vocab-top">
        <h3 class="vocab-word">${escapeHtml(item.word)}</h3>
      </div>
      <div class="vocab-ipa-row">
        ${stressHint ? `<span class="vocab-stress-pill" title="Gợi ý trọng âm">${escapeHtml(stressHint)}</span>` : ""}
        <span class="vocab-ipa">${escapeHtml(item.ipa || "")}</span>
      </div>
      <div class="vocab-meaning">${escapeHtml(item.meaning)}</div>
      ${item.collocation ? `<div class="vocab-collocation">🔗 Cụm từ: <strong>${escapeHtml(item.collocation)}</strong></div>` : ""}
      <div class="vocab-example">
        <div class="ex-en">💬 ${escapeHtml(item.example)}</div>
        <div class="ex-vi">${escapeHtml(item.exampleVi || "")}</div>
      </div>
      <div class="vocab-actions">
        <button type="button" class="btn-speak normal">🔊 Đọc chuẩn (${formatRateLabel(getPreferredSpeechRate())})</button>
        <button type="button" class="btn-speak slow">🐢 Đọc chậm (0.55x)</button>
        <button type="button" class="btn-speak mic mic-word">🎙️ Luyện đọc từ</button>
        <button type="button" class="btn-speak btn-speak-ex">🗣️ Nghe câu ví dụ</button>
        <button type="button" class="btn-speak mic mic-ex" style="grid-column: span 2;">🎙️ Luyện đọc cả câu ví dụ</button>
      </div>
      <div class="speak-result hidden"></div>
      ${item.note ? `<div class="vocab-note-warn">⚠️ Lưu ý dễ nhầm: ${escapeHtml(item.note)}</div>` : ""}
    `;

    const srsBadgeEl = card.querySelector(".srs-level-badge");
    const speakResultEl = card.querySelector(".speak-result");

    const refreshCardSrsBadge = (lvl) => {
      srsBadgeEl.className = `srs-level-badge lvl-${lvl}`;
      srsBadgeEl.textContent = getSrsLevelLabel(lvl);
    };

    card.querySelector(".btn-speak.normal").addEventListener("click", () => {
      speakText(item.word, getPreferredSpeechRate(), card);
      enrollSrsWordIfNew(item);
      refreshCardSrsBadge(getWordSrsLevel(item.word));
    });
    card.querySelector(".btn-speak.slow").addEventListener("click", () => {
      speakText(item.word, SLOW_SPEECH_RATE, card);
      enrollSrsWordIfNew(item);
      refreshCardSrsBadge(getWordSrsLevel(item.word));
    });
    card.querySelector(".btn-speak-ex").addEventListener("click", () => {
      speakText(item.example, getPreferredSpeechRate(), card);
    });

    const micWordBtn = card.querySelector(".mic-word");
    micWordBtn.addEventListener("click", () => {
      startPronunciationCheck(item.word, micWordBtn, speakResultEl, (passed) => {
        const curLvl = getWordSrsLevel(item.word);
        const nextLvl = passed ? Math.min(4, (curLvl || 1) + 1) : 1;
        setWordSrsLevel(item, nextLvl, !passed);
        refreshCardSrsBadge(nextLvl);
      });
    });

    const micExBtn = card.querySelector(".mic-ex");
    micExBtn.addEventListener("click", () => {
      startPronunciationCheck(item.example, micExBtn, speakResultEl);
    });

    return card;
  }

  // Tab 1: Vocabulary
  function renderVocab(vocabList) {
    els.vocabGrid.innerHTML = "";
    if (!vocabList.length) {
      els.vocabGrid.innerHTML = '<div class="empty-state">Chưa có từ vựng cho bài này.</div>';
      return;
    }

    vocabList.forEach((item) => {
      els.vocabGrid.appendChild(createVocabCard(item));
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
          recordDailyAnswer(isCorrect);
          state.sessionAnswers[qId] = isCorrect;
          const answeredCount = Object.keys(state.sessionAnswers).length;
          const correctCount = Object.values(state.sessionAnswers).filter(Boolean).length;
          els.practiceCorrectCount.textContent = String(correctCount);

          if (answeredCount === practiceList.length) {
            const pct = Math.round((correctCount / practiceList.length) * 100);
            const stars = calculateStars(correctCount, practiceList.length);
            els.practiceStatusHint.textContent = `Hoàn thành! Đúng ${correctCount}/${practiceList.length} câu (${pct}%) ${formatStars(stars)}`;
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
        isReviewMode: true,
        onAnswered: (_qId, isCorrect) => {
          recordDailyAnswer(isCorrect);
        }
      });
      els.mistakeList.appendChild(card);
    });
  }

  // Stats & Progress Modal
  function formatDisplayDate(dateKey) {
    const parts = dateKey.split("-");
    if (parts.length !== 3) return dateKey;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }

  function renderStatsModal() {
    const progressMap = getProgressMap();
    const dailyMap = getDailyMap();
    const allData = window.ENGLISH_DATA || {};

    let totalUnitsAllGrades = 0;
    let totalCompletedAllGrades = 0;
    els.gradeProgressList.innerHTML = "";

    for (let g = 1; g <= 9; g++) {
      const gd = allData[g];
      if (!gd) continue;
      const globalUnits = (gd.global && gd.global.units) || [];
      const advUnits = (gd.advanced && gd.advanced.units) || [];
      const gradeTotal = globalUnits.length + advUnits.length;

      let globalDone = 0;
      let advDone = 0;
      let gradeStars = 0;

      globalUnits.forEach((u) => {
        const rec = progressMap[`${g}_global_${u.id}`];
        if (rec && rec.total > 0) {
          globalDone += 1;
          gradeStars += rec.stars || 0;
        }
      });

      advUnits.forEach((u) => {
        const rec = progressMap[`${g}_advanced_${u.id}`];
        if (rec && rec.total > 0) {
          advDone += 1;
          gradeStars += rec.stars || 0;
        }
      });

      const gradeDone = globalDone + advDone;
      totalUnitsAllGrades += gradeTotal;
      totalCompletedAllGrades += gradeDone;
      const pct = gradeTotal > 0 ? Math.round((gradeDone / gradeTotal) * 100) : 0;

      const item = document.createElement("div");
      item.className = "grade-progress-item";
      item.innerHTML = `
        <div class="grade-progress-top">
          <strong>Lớp ${g}</strong>
          <span>${gradeDone}/${gradeTotal} phần • ${gradeStars} ⭐</span>
        </div>
        <div class="grade-progress-track">
          <div class="grade-progress-fill" style="width: ${pct}%"></div>
        </div>
        <div class="grade-progress-sub">SGK: ${globalDone}/${globalUnits.length} Unit • Nâng cao: ${advDone}/${advUnits.length} Unit</div>
      `;
      els.gradeProgressList.appendChild(item);
    }

    els.modalTotalStars.textContent = `${getTotalStars()} ⭐`;
    els.modalStreakDays.textContent = `${calculateStreak()} ngày 🔥`;
    els.modalCompletedUnits.textContent = `${totalCompletedAllGrades} / ${totalUnitsAllGrades}`;

    const dateKeys = Object.keys(dailyMap).sort((a, b) => b.localeCompare(a));
    if (dateKeys.length === 0) {
      els.dailyHistoryContainer.innerHTML = '<div class="empty-state">Chưa có lịch sử làm bài. Hãy làm bài tập ở Tab 3 để bắt đầu tích sao nhé!</div>';
      return;
    }

    const rowsHtml = dateKeys
      .map((dk) => {
        const d = dailyMap[dk];
        const acc = d.total > 0 ? Math.round((d.correct / d.total) * 100) : 0;
        return `
          <tr>
            <td><strong>${escapeHtml(formatDisplayDate(dk))}</strong></td>
            <td>${d.total} câu</td>
            <td>${d.correct} câu</td>
            <td><strong>${acc}%</strong></td>
          </tr>
        `;
      })
      .join("");

    els.dailyHistoryContainer.innerHTML = `
      <div class="history-table-wrap">
        <table class="history-table">
          <thead>
            <tr>
              <th>Ngày học</th>
              <th>Số câu đã làm</th>
              <th>Số câu đúng</th>
              <th>Tỷ lệ đúng</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;
  }

  function openStatsModal() {
    renderStatsModal();
    els.statsModal.classList.remove("hidden");
  }

  function closeStatsModal() {
    els.statsModal.classList.add("hidden");
  }

  // Mini-Game: Match Cards (Quizlet Style)
  let matchState = {
    timerId: null,
    startTime: 0,
    selected: null,
    matchedPairs: 0,
    totalPairs: 0,
    locked: false
  };

  function stopMatchTimer() {
    if (matchState.timerId) {
      clearInterval(matchState.timerId);
      matchState.timerId = null;
    }
  }

  function playMatchSound(isCorrect) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      if (isCorrect) {
        osc.type = "sine";
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08); // E5
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      } else {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(220, ctx.currentTime);
        osc.frequency.setValueAtTime(180, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      }
    } catch (err) {
      // Ignore audio errors
    }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function getMatchBestMap() {
    return readJSON(STORAGE_KEYS.MATCH_BEST, {});
  }

  function updateMatchBestDisplay() {
    const bestMap = getMatchBestMap();
    const key = `${state.grade}_${state.mode}_${state.unitId}`;
    const best = bestMap[key];
    if (els.matchBestText) {
      els.matchBestText.textContent = best ? `${best.toFixed(1)}s` : "Chưa có";
    }
  }

  function renderMatchGame(vocabList) {
    stopMatchTimer();
    if (!els.matchBoard) return;
    els.matchBoard.innerHTML = "";
    if (els.matchTimerText) els.matchTimerText.textContent = "0.0s";
    if (els.matchFeedback) els.matchFeedback.classList.add("hidden");
    updateMatchBestDisplay();

    if (!vocabList || vocabList.length < 2) {
      els.matchBoard.innerHTML = '<div class="empty-state">Cần ít nhất 2 từ vựng để chơi game nối từ.</div>';
      return;
    }

    const chosen = shuffleArray(vocabList).slice(0, Math.min(6, vocabList.length));
    matchState = {
      timerId: null,
      startTime: 0,
      selected: null,
      matchedPairs: 0,
      totalPairs: chosen.length,
      locked: false
    };

    const cards = [];
    chosen.forEach((item, idx) => {
      cards.push({ pairId: idx, lang: "en", text: item.word, item });
      cards.push({ pairId: idx, lang: "vi", text: item.meaning, item });
    });

    const shuffledCards = shuffleArray(cards);
    shuffledCards.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `match-card lang-${c.lang}`;
      btn.textContent = c.text;

      btn.addEventListener("click", () => {
        if (matchState.locked || btn.classList.contains("matched")) return;

        if (!matchState.timerId) {
          matchState.startTime = performance.now();
          matchState.timerId = setInterval(() => {
            const elapsed = (performance.now() - matchState.startTime) / 1000;
            if (els.matchTimerText) els.matchTimerText.textContent = `${elapsed.toFixed(1)}s`;
          }, 100);
        }

        if (!matchState.selected) {
          matchState.selected = { btn, card: c };
          btn.classList.add("selected");
          return;
        }

        const first = matchState.selected;
        if (first.btn === btn) {
          btn.classList.remove("selected");
          matchState.selected = null;
          return;
        }

        if (first.card.lang === c.lang) {
          first.btn.classList.remove("selected");
          matchState.selected = { btn, card: c };
          btn.classList.add("selected");
          return;
        }

        // Compare two cards of opposite languages
        if (first.card.pairId === c.pairId) {
          playMatchSound(true);
          first.btn.classList.remove("selected");
          first.btn.classList.add("matched");
          btn.classList.add("matched");
          matchState.selected = null;
          matchState.matchedPairs += 1;

          // Promote word in SRS if new or level 1
          enrollSrsWordIfNew(c.item);

          if (matchState.matchedPairs === matchState.totalPairs) {
            stopMatchTimer();
            const finalTime = (performance.now() - matchState.startTime) / 1000;
            if (els.matchTimerText) els.matchTimerText.textContent = `${finalTime.toFixed(1)}s`;
            const bestMap = getMatchBestMap();
            const key = `${state.grade}_${state.mode}_${state.unitId}`;
            const prevBest = bestMap[key];
            let recordMsg = "";
            if (!prevBest || finalTime < prevBest) {
              bestMap[key] = finalTime;
              writeJSON(STORAGE_KEYS.MATCH_BEST, bestMap);
              updateMatchBestDisplay();
              recordMsg = " 🏆 KỶ LỤC MỚI!";
            }
            if (els.matchFeedback) {
              els.matchFeedback.className = "match-feedback win";
              els.matchFeedback.textContent = `🎉 Tuyệt vời! Bạn đã nối xong ${matchState.totalPairs} cặp trong ${finalTime.toFixed(1)} giây!${recordMsg}`;
              els.matchFeedback.classList.remove("hidden");
            }
          }
        } else {
          playMatchSound(false);
          matchState.locked = true;
          first.btn.classList.remove("selected");
          first.btn.classList.add("wrong-shake");
          btn.classList.add("wrong-shake");

          const enItem = first.card.lang === "en" ? first.card.item : c.item;
          setWordSrsLevel(enItem, 1, true);
          if (els.matchFeedback) {
            els.matchFeedback.className = "match-feedback info";
            els.matchFeedback.innerHTML = `💡 Chưa khớp rồi! Nhắc nhẹ: <strong>"${escapeHtml(enItem.word)}"</strong> có nghĩa là <strong>"${escapeHtml(enItem.meaning)}"</strong>.`;
            els.matchFeedback.classList.remove("hidden");
          }

          setTimeout(() => {
            first.btn.classList.remove("wrong-shake");
            btn.classList.remove("wrong-shake");
            matchState.selected = null;
            matchState.locked = false;
          }, 420);
        }
      });

      els.matchBoard.appendChild(btn);
    });
  }

  // SRS Golden-Time Review View
  function renderSrsView() {
    const dueList = getDueSrsWords();
    els.srsContainer.innerHTML = "";

    if (!dueList.length) {
      els.srsContainer.innerHTML = `
        <div class="empty-state">
          <h3>🎉 Không có từ nào đến hạn ôn tập!</h3>
          <p>Bạn đã ôn hết các từ ở "thời điểm vàng". Hãy học thêm từ vựng ở Bước 1 hoặc chơi Game nối từ ở Bước 4 nhé!</p>
        </div>
      `;
      return;
    }

    const current = dueList[0];
    const card = document.createElement("div");
    card.className = "srs-card";
    card.innerHTML = `
      <div class="question-meta">
        <span>Còn ${dueList.length} từ cần ôn hôm nay</span>
        <span>${escapeHtml(getSrsLevelLabel(current.level))}</span>
      </div>
      <div class="srs-word">${escapeHtml(current.word)}</div>
      <div class="vocab-ipa">${escapeHtml(current.ipa || "")} • ${escapeHtml(current.pos || "")}</div>
      <div class="vocab-actions" style="max-width:360px; margin: 12px auto 0;">
        <button type="button" class="btn-speak normal">🔊 Đọc chuẩn (${formatRateLabel(getPreferredSpeechRate())})</button>
        <button type="button" class="btn-speak slow">🐢 Đọc chậm (0.55x)</button>
      </div>
      <div style="margin-top:16px;">
        <button type="button" class="btn-primary reveal-srs-btn">👁️ Xem nghĩa &amp; Đánh giá mức nhớ</button>
      </div>
      <div class="srs-answer-box hidden">
        <div class="vocab-meaning">${escapeHtml(current.meaning)}</div>
        ${current.example ? `<div class="vocab-example" style="text-align:left; margin-top:8px;"><div class="ex-en">💬 ${escapeHtml(current.example)}</div><div class="ex-vi">${escapeHtml(current.exampleVi || "")}</div></div>` : ""}
        <p style="margin:10px 0 6px; font-size:0.9rem; color:var(--text-muted);">Bạn nhớ từ này ở mức nào?</p>
        <div class="srs-rating-grid">
          <button type="button" class="btn-srs-rate hard">😓 Quên rồi (Mức 1 - 1 ngày)</button>
          <button type="button" class="btn-srs-rate good">🤔 Mang máng (Mức 2 - 3 ngày)</button>
          <button type="button" class="btn-srs-rate easy">😎 Đã nhớ (Tăng mức +1)</button>
        </div>
      </div>
    `;

    card.querySelector(".btn-speak.normal").addEventListener("click", () => speakText(current.word, getPreferredSpeechRate(), card));
    card.querySelector(".btn-speak.slow").addEventListener("click", () => speakText(current.word, SLOW_SPEECH_RATE, card));

    const revealBtn = card.querySelector(".reveal-srs-btn");
    const answerBox = card.querySelector(".srs-answer-box");
    revealBtn.addEventListener("click", () => {
      revealBtn.classList.add("hidden");
      answerBox.classList.remove("hidden");
    });

    const rateWord = (newLevel) => {
      const map = getSrsMap();
      const entry = map[current.key];
      if (entry) {
        const lvl = Math.max(1, Math.min(4, newLevel));
        const days = SRS_INTERVAL_DAYS[lvl] || 1;
        entry.level = lvl;
        entry.nextReviewAt = Date.now() + days * 24 * 60 * 60 * 1000;
        entry.updatedAt = Date.now();
        saveSrsMap(map);
      }
      renderSrsView();
      updateHeaderStats();
    };

    card.querySelector(".btn-srs-rate.hard").addEventListener("click", () => rateWord(1));
    card.querySelector(".btn-srs-rate.good").addEventListener("click", () => rateWord(2));
    card.querySelector(".btn-srs-rate.easy").addEventListener("click", () => rateWord((current.level || 1) + 1));

    els.srsContainer.appendChild(card);
  }

  function openSrsView() {
    state.inReviewMode = false;
    els.lessonView.classList.add("hidden");
    els.mistakeView.classList.add("hidden");
    if (els.topicsView) els.topicsView.classList.add("hidden");
    els.srsView.classList.remove("hidden");
    renderSrsView();
  }

  function closeSrsView() {
    els.srsView.classList.add("hidden");
    if (state.mainSection === "topics" && els.topicsView) {
      els.topicsView.classList.remove("hidden");
      renderTopicsView();
    } else {
      els.lessonView.classList.remove("hidden");
      const unit = getCurrentUnit();
      if (unit) renderVocab(unit.vocab || []);
    }
  }

  // Topic Vocabulary Library (15 Topics)
  let topicMatchTimerId = null;

  function stopTopicMatchTimer() {
    if (topicMatchTimerId) {
      clearInterval(topicMatchTimerId);
      topicMatchTimerId = null;
    }
  }

  function getCurrentTopic() {
    const list = window.ENGLISH_TOPICS || [];
    return list.find((t) => t.id === state.topicId) || list[0] || null;
  }

  function populateTopicSelect() {
    if (!els.topicSelect) return;
    const list = window.ENGLISH_TOPICS || [];
    els.topicSelect.innerHTML = "";
    list.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t.id;
      opt.textContent = `${t.icon} ${t.title}`;
      els.topicSelect.appendChild(opt);
    });
    if (list.some((t) => t.id === state.topicId)) {
      els.topicSelect.value = state.topicId;
    } else if (list.length > 0) {
      state.topicId = list[0].id;
      els.topicSelect.value = state.topicId;
    }
  }

  function renderTopicsView() {
    const topic = getCurrentTopic();
    if (!topic) return;

    els.topicLevelBasicBtn.classList.toggle("active", state.topicLevel === "basic");
    els.topicLevelExtBtn.classList.toggle("active", state.topicLevel === "extended");

    const words = topic[state.topicLevel] || [];
    const levelLabel = state.topicLevel === "basic" ? "Cơ bản (Tiểu học)" : "Mở rộng (THCS)";
    els.topicMetaTag.textContent = `Chủ đề • ${levelLabel} • ${words.length} từ`;
    els.topicTitle.textContent = `${topic.icon} ${topic.title}`;
    els.topicDesc.textContent = topic.description || "";

    els.topicQuizPanel.classList.add("hidden");
    els.topicMatchPanel.classList.add("hidden");
    stopTopicMatchTimer();

    els.topicVocabGrid.innerHTML = "";
    words.forEach((item) => {
      els.topicVocabGrid.appendChild(createVocabCard(item));
    });
  }

  function renderTopicQuickQuiz() {
    const topic = getCurrentTopic();
    if (!topic) return;
    const words = topic[state.topicLevel] || [];
    if (words.length < 4) return;

    els.topicMatchPanel.classList.add("hidden");
    stopTopicMatchTimer();
    els.topicQuizPanel.classList.remove("hidden");
    els.topicQuizList.innerHTML = "";

    const sample = shuffleArray(words).slice(0, Math.min(6, words.length));
    let answered = 0;
    let correctCount = 0;
    els.topicQuizScore.textContent = `0/${sample.length}`;

    sample.forEach((item, idx) => {
      const distractors = shuffleArray(words.filter((w) => w.word !== item.word))
        .slice(0, 3)
        .map((w) => w.meaning);
      const options = shuffleArray([item.meaning, ...distractors]);
      const qObj = {
        id: `topic_${topic.id}_${state.topicLevel}_${idx}_${Date.now()}`,
        type: "mcq",
        prompt: `Từ "${item.word}" (${item.ipa}) có nghĩa là gì?`,
        options,
        answer: item.meaning,
        explanation: `"${item.word}" (${item.pos}) nghĩa là "${item.meaning}". Ví dụ: ${item.example} (${item.exampleVi})`
      };
      const card = createQuestionCard(qObj, idx, {
        isReviewMode: false,
        onAnswered: (_qId, isCorrect) => {
          recordDailyAnswer(isCorrect);
          answered += 1;
          if (isCorrect) correctCount += 1;
          els.topicQuizScore.textContent = `${correctCount}/${sample.length}`;
        }
      });
      els.topicQuizList.appendChild(card);
    });
  }

  function renderTopicMatchGame() {
    const topic = getCurrentTopic();
    if (!topic) return;
    const words = topic[state.topicLevel] || [];
    if (words.length < 2) return;

    els.topicQuizPanel.classList.add("hidden");
    els.topicMatchPanel.classList.remove("hidden");
    stopTopicMatchTimer();
    els.topicMatchTimer.textContent = "0.0s";
    els.topicMatchFeedback.classList.add("hidden");
    els.topicMatchBoard.innerHTML = "";

    const chosen = shuffleArray(words).slice(0, Math.min(6, words.length));
    let startTime = 0;
    let selected = null;
    let matchedPairs = 0;
    let locked = false;

    const cards = [];
    chosen.forEach((item, idx) => {
      cards.push({ pairId: idx, lang: "en", text: item.word, item });
      cards.push({ pairId: idx, lang: "vi", text: item.meaning, item });
    });

    shuffleArray(cards).forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `match-card lang-${c.lang}`;
      btn.textContent = c.text;

      btn.addEventListener("click", () => {
        if (locked || btn.classList.contains("matched")) return;

        if (!topicMatchTimerId) {
          startTime = performance.now();
          topicMatchTimerId = setInterval(() => {
            const elapsed = (performance.now() - startTime) / 1000;
            els.topicMatchTimer.textContent = `${elapsed.toFixed(1)}s`;
          }, 100);
        }

        if (!selected) {
          selected = { btn, card: c };
          btn.classList.add("selected");
          return;
        }

        const first = selected;
        if (first.btn === btn) {
          btn.classList.remove("selected");
          selected = null;
          return;
        }
        if (first.card.lang === c.lang) {
          first.btn.classList.remove("selected");
          selected = { btn, card: c };
          btn.classList.add("selected");
          return;
        }

        if (first.card.pairId === c.pairId) {
          playMatchSound(true);
          first.btn.classList.remove("selected");
          first.btn.classList.add("matched");
          btn.classList.add("matched");
          selected = null;
          matchedPairs += 1;
          enrollSrsWordIfNew(c.item);

          if (matchedPairs === chosen.length) {
            stopTopicMatchTimer();
            const finalTime = (performance.now() - startTime) / 1000;
            els.topicMatchTimer.textContent = `${finalTime.toFixed(1)}s`;
            els.topicMatchFeedback.className = "match-feedback win";
            els.topicMatchFeedback.textContent = `🎉 Tuyệt vời! Bạn đã nối xong ${chosen.length} cặp từ chủ đề trong ${finalTime.toFixed(1)} giây!`;
            els.topicMatchFeedback.classList.remove("hidden");
          }
        } else {
          playMatchSound(false);
          locked = true;
          first.btn.classList.remove("selected");
          first.btn.classList.add("wrong-shake");
          btn.classList.add("wrong-shake");

          const enItem = first.card.lang === "en" ? first.card.item : c.item;
          setWordSrsLevel(enItem, 1, true);
          els.topicMatchFeedback.className = "match-feedback info";
          els.topicMatchFeedback.innerHTML = `💡 Chưa khớp! <strong>"${escapeHtml(enItem.word)}"</strong> nghĩa là <strong>"${escapeHtml(enItem.meaning)}"</strong>.`;
          els.topicMatchFeedback.classList.remove("hidden");

          setTimeout(() => {
            first.btn.classList.remove("wrong-shake");
            btn.classList.remove("wrong-shake");
            selected = null;
            locked = false;
          }, 420);
        }
      });

      els.topicMatchBoard.appendChild(btn);
    });
  }

  function switchMainSection(section) {
    state.mainSection = section;
    if (els.mainTabLessonsBtn) els.mainTabLessonsBtn.classList.toggle("active", section === "lessons");
    if (els.mainTabTopicsBtn) els.mainTabTopicsBtn.classList.toggle("active", section === "topics");
    if (els.quickNavBar) els.quickNavBar.classList.toggle("hidden", section === "topics");

    els.mistakeView.classList.add("hidden");
    if (els.srsView) els.srsView.classList.add("hidden");

    if (section === "topics") {
      els.lessonView.classList.add("hidden");
      if (els.topicsView) els.topicsView.classList.remove("hidden");
      renderTopicsView();
    } else {
      if (els.topicsView) els.topicsView.classList.add("hidden");
      els.lessonView.classList.remove("hidden");
      renderLesson();
    }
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
    if (els.srsView) els.srsView.classList.add("hidden");
    if (els.topicsView) els.topicsView.classList.add("hidden");
    els.mistakeView.classList.remove("hidden");
    renderMistakeView();
  }

  function closeMistakeReview() {
    state.inReviewMode = false;
    els.mistakeView.classList.add("hidden");
    if (els.srsView) els.srsView.classList.add("hidden");
    if (state.mainSection === "topics" && els.topicsView) {
      els.topicsView.classList.remove("hidden");
    } else {
      els.lessonView.classList.remove("hidden");
    }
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
    if (els.mainTabLessonsBtn) {
      els.mainTabLessonsBtn.addEventListener("click", () => switchMainSection("lessons"));
    }
    if (els.mainTabTopicsBtn) {
      els.mainTabTopicsBtn.addEventListener("click", () => switchMainSection("topics"));
    }
    if (els.topicSelect) {
      els.topicSelect.addEventListener("change", () => {
        state.topicId = els.topicSelect.value;
        renderTopicsView();
      });
    }
    if (els.topicLevelBasicBtn) {
      els.topicLevelBasicBtn.addEventListener("click", () => {
        if (state.topicLevel === "basic") return;
        state.topicLevel = "basic";
        renderTopicsView();
      });
    }
    if (els.topicLevelExtBtn) {
      els.topicLevelExtBtn.addEventListener("click", () => {
        if (state.topicLevel === "extended") return;
        state.topicLevel = "extended";
        renderTopicsView();
      });
    }
    if (els.topicQuizBtn) {
      els.topicQuizBtn.addEventListener("click", renderTopicQuickQuiz);
    }
    if (els.topicQuizRestartBtn) {
      els.topicQuizRestartBtn.addEventListener("click", renderTopicQuickQuiz);
    }
    if (els.topicQuizCloseBtn) {
      els.topicQuizCloseBtn.addEventListener("click", () => els.topicQuizPanel.classList.add("hidden"));
    }
    if (els.topicMatchBtn) {
      els.topicMatchBtn.addEventListener("click", renderTopicMatchGame);
    }
    if (els.topicMatchRestartBtn) {
      els.topicMatchRestartBtn.addEventListener("click", renderTopicMatchGame);
    }
    if (els.topicMatchCloseBtn) {
      els.topicMatchCloseBtn.addEventListener("click", () => {
        stopTopicMatchTimer();
        els.topicMatchPanel.classList.add("hidden");
      });
    }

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

    if (els.restartMatchBtn) {
      els.restartMatchBtn.addEventListener("click", () => {
        const unit = getCurrentUnit();
        if (unit) renderMatchGame(unit.vocab || []);
      });
    }

    if (els.openSrsBtn) {
      els.openSrsBtn.addEventListener("click", openSrsView);
    }
    if (els.backFromSrsBtn) {
      els.backFromSrsBtn.addEventListener("click", closeSrsView);
    }
    if (els.closeCelebrationBtn && els.goalCelebrationBanner) {
      els.closeCelebrationBtn.addEventListener("click", () => {
        els.goalCelebrationBanner.classList.add("hidden");
      });
    }

    els.reviewMistakesBtn.addEventListener("click", openMistakeReview);
    els.backToLessonBtn.addEventListener("click", closeMistakeReview);

    els.clearAllMistakesBtn.addEventListener("click", () => {
      if (getMistakes().length === 0) return;
      saveMistakes([]);
      renderMistakeView();
    });

    if (els.openStatsBtn) {
      els.openStatsBtn.addEventListener("click", openStatsModal);
    }
    if (els.closeStatsBtn) {
      els.closeStatsBtn.addEventListener("click", closeStatsModal);
    }
    if (els.closeStatsFooterBtn) {
      els.closeStatsFooterBtn.addEventListener("click", closeStatsModal);
    }
    if (els.statsModal) {
      els.statsModal.addEventListener("click", (e) => {
        if (e.target === els.statsModal) closeStatsModal();
      });
    }
    if (els.resetAllStatsBtn) {
      els.resetAllStatsBtn.addEventListener("click", () => {
        const ok = window.confirm(
          "Bạn có chắc chắn muốn xóa toàn bộ số sao, chuỗi ngày học, lịch sử và tiến độ các lớp để làm lại từ đầu không?"
        );
        if (!ok) return;
        try {
          localStorage.removeItem(STORAGE_KEYS.PROGRESS);
          localStorage.removeItem(STORAGE_KEYS.DAILY);
          localStorage.removeItem(STORAGE_KEYS.MISTAKES);
          localStorage.removeItem(STORAGE_KEYS.SRS);
          localStorage.removeItem(STORAGE_KEYS.MATCH_BEST);
        } catch (err) {
          // Ignore storage errors
        }
        updateMistakeBadge();
        updateHeaderStats();
        populateUnits();
        renderLesson();
        renderStatsModal();
        if (currentFirebaseUser) {
          pushProgressToCloud(currentFirebaseUser);
        }
      });
    }

    if (els.googleLoginBtn) {
      els.googleLoginBtn.addEventListener("click", handleGoogleLogin);
    }
    if (els.googleLogoutBtn) {
      els.googleLogoutBtn.addEventListener("click", handleGoogleLogout);
    }

    if (els.speedBtns && els.speedBtns.length) {
      els.speedBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          setPreferredSpeechRate(btn.dataset.rate);
        });
      });
    }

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

    syncSpeechSpeedUI();

    updateMistakeBadge();
    updateHeaderStats();
    populateUnits();
    populateTopicSelect();
    switchTab(state.activeTab);
    renderLesson();
    bindEvents();

    if (initFirebaseIfAvailable() && firebaseAuth) {
      firebaseAuth.onAuthStateChanged((user) => {
        currentFirebaseUser = user || null;
        updateGoogleAuthUI(currentFirebaseUser);
        if (currentFirebaseUser) {
          syncWithCloudOnLogin(currentFirebaseUser);
        }
      });
    }
  }

  init();
})();
