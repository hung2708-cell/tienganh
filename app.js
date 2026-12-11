(function () {
  "use strict";

  const STORAGE_KEYS = {
    STATE: "eng19_app_state_v1",
    MISTAKES: "eng19_mistakes_v1",
    PROGRESS: "eng19_progress_v1",
    DAILY: "eng19_daily_v1",
    SRS: "eng19_srs_v1",
    MATCH_BEST: "eng19_match_best_v1",
    SPEECH_RATE: "eng19_speech_rate_v1",
    REWARDS: "eng19_rewards_v1",
    ROLEPLAY: "eng19_roleplay_v1",
    EXAM_HISTORY: "eng19_exam_history_v1",
    DICTATION: "eng19_dictation_v1"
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
    mainTabIpaBtn: document.getElementById("mainTabIpaBtn"),
    mainTabExamBtn: document.getElementById("mainTabExamBtn"),
    ipaView: document.getElementById("ipaView"),
    ipaQuizStartBtn: document.getElementById("ipaQuizStartBtn"),
    ipaQuizPanel: document.getElementById("ipaQuizPanel"),
    ipaQuizScore: document.getElementById("ipaQuizScore"),
    ipaQuizRestartBtn: document.getElementById("ipaQuizRestartBtn"),
    ipaQuizCloseBtn: document.getElementById("ipaQuizCloseBtn"),
    ipaQuizList: document.getElementById("ipaQuizList"),
    ipaChartContainer: document.getElementById("ipaChartContainer"),
    ipaDetailModal: document.getElementById("ipaDetailModal"),
    closeIpaDetailBtn: document.getElementById("closeIpaDetailBtn"),
    closeIpaDetailFooterBtn: document.getElementById("closeIpaDetailFooterBtn"),
    ipaDetailTitle: document.getElementById("ipaDetailTitle"),
    ipaDetailBody: document.getElementById("ipaDetailBody"),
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
    installAppBtn: document.getElementById("installAppBtn"),
    iosInstallModal: document.getElementById("iosInstallModal"),
    closeIosInstallBtn: document.getElementById("closeIosInstallBtn"),
    closeIosInstallFooterBtn: document.getElementById("closeIosInstallFooterBtn"),
    openRewardShopBtn: document.getElementById("openRewardShopBtn"),
    openExamBtn: document.getElementById("openExamBtn"),
    rewardShopModal: document.getElementById("rewardShopModal"),
    closeRewardShopBtn: document.getElementById("closeRewardShopBtn"),
    closeRewardShopFooterBtn: document.getElementById("closeRewardShopFooterBtn"),
    rewardAvailableStars: document.getElementById("rewardAvailableStars"),
    rewardItemsList: document.getElementById("rewardItemsList"),
    rewardFormTitle: document.getElementById("rewardFormTitle"),
    rewardNameInput: document.getElementById("rewardNameInput"),
    rewardCostInput: document.getElementById("rewardCostInput"),
    saveRewardItemBtn: document.getElementById("saveRewardItemBtn"),
    cancelRewardEditBtn: document.getElementById("cancelRewardEditBtn"),
    rewardHistoryList: document.getElementById("rewardHistoryList"),
    practiceModeBtns: document.querySelectorAll(".practice-mode-btn"),
    practiceQuizPane: document.getElementById("practiceQuizPane"),
    practiceDictationPane: document.getElementById("practiceDictationPane"),
    practiceBuilderPane: document.getElementById("practiceBuilderPane"),
    dictationList: document.getElementById("dictationList"),
    dictationScoreText: document.getElementById("dictationScoreText"),
    dicLevelBtns: document.querySelectorAll(".dic-level-btn"),
    topicDictationBtn: document.getElementById("topicDictationBtn"),
    topicDictationPanel: document.getElementById("topicDictationPanel"),
    topicDictationScore: document.getElementById("topicDictationScore"),
    topicDictationLvlBtns: document.querySelectorAll(".dic-topic-lvl-btn"),
    topicDictationCloseBtn: document.getElementById("topicDictationCloseBtn"),
    topicDictationRoom: document.getElementById("topicDictationRoom"),
    builderList: document.getElementById("builderList"),
    builderScoreText: document.getElementById("builderScoreText"),
    resetBuilderBtn: document.getElementById("resetBuilderBtn"),
    examView: document.getElementById("examView"),
    backFromExamBtn: document.getElementById("backFromExamBtn"),
    examSetupBox: document.getElementById("examSetupBox"),
    examGradeSelect: document.getElementById("examGradeSelect"),
    examModeSelect: document.getElementById("examModeSelect"),
    examTypeSelect: document.getElementById("examTypeSelect"),
    examSelectAllUnitsBtn: document.getElementById("examSelectAllUnitsBtn"),
    examMidterm1Btn: document.getElementById("examMidterm1Btn"),
    examFinal1Btn: document.getElementById("examFinal1Btn"),
    examMidterm2Btn: document.getElementById("examMidterm2Btn"),
    examFinal2Btn: document.getElementById("examFinal2Btn"),
    examClearUnitsBtn: document.getElementById("examClearUnitsBtn"),
    examUnitsChecklist: document.getElementById("examUnitsChecklist"),
    examHistoryList: document.getElementById("examHistoryList"),
    startExamBtn: document.getElementById("startExamBtn"),
    examRunBox: document.getElementById("examRunBox"),
    examAnsweredText: document.getElementById("examAnsweredText"),
    examClockWrap: document.getElementById("examClockWrap"),
    examTimerClock: document.getElementById("examTimerClock"),
    examPalette: document.getElementById("examPalette"),
    submitExamBtn: document.getElementById("submitExamBtn"),
    examQuestionsList: document.getElementById("examQuestionsList"),
    examResultBox: document.getElementById("examResultBox"),
    globalSearchInput: document.getElementById("globalSearchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    searchView: document.getElementById("searchView"),
    searchSummaryText: document.getElementById("searchSummaryText"),
    closeSearchViewBtn: document.getElementById("closeSearchViewBtn"),
    searchResultsGrid: document.getElementById("searchResultsGrid"),
    filterBarWrap: document.querySelector(".filter-bar-wrap"),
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
      match: document.getElementById("tabMatch"),
      roleplay: document.getElementById("tabRoleplay")
    },
    roleplaySelect: document.getElementById("roleplaySelect"),
    rpModeBtns: document.querySelectorAll(".rp-mode-btn"),
    rpToggleViBtn: document.getElementById("rpToggleViBtn"),
    rpChallengeBtn: document.getElementById("rpChallengeBtn"),
    rpRestartBtn: document.getElementById("rpRestartBtn"),
    roleplayStatusBanner: document.getElementById("roleplayStatusBanner"),
    roleplayChatArea: document.getElementById("roleplayChatArea"),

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
    STORAGE_KEYS.STATE,
    STORAGE_KEYS.REWARDS,
    STORAGE_KEYS.ROLEPLAY,
    STORAGE_KEYS.EXAM_HISTORY,
    STORAGE_KEYS.DICTATION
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
      rewards: getRewardsData(),
      roleplay: readJSON(STORAGE_KEYS.ROLEPLAY, {}),
      examHistory: readJSON(STORAGE_KEYS.EXAM_HISTORY, { bonusStars: 0, history: [] }),
      dictation: readJSON(STORAGE_KEYS.DICTATION, { bonusStars: 0, completedKeys: {} }),
      updatedAt: Date.now()
    };
  }

  function mergeRewardsData(localRew, cloudRew) {
    const loc = localRew || getDefaultRewardsData();
    const cld = cloudRew || getDefaultRewardsData();
    const historyMap = new Map();
    (Array.isArray(cld.history) ? cld.history : []).forEach((h) => {
      if (h && h.id) historyMap.set(h.id, h);
    });
    (Array.isArray(loc.history) ? loc.history : []).forEach((h) => {
      if (h && h.id && !historyMap.has(h.id)) historyMap.set(h.id, h);
    });
    const mergedHistory = Array.from(historyMap.values()).sort(
      (a, b) => (b.redeemedAt || 0) - (a.redeemedAt || 0)
    );
    const items =
      Array.isArray(cld.items) && cld.items.length
        ? cld.items
        : Array.isArray(loc.items) && loc.items.length
        ? loc.items
        : getDefaultRewardsData().items;
    return {
      items,
      spentStars: Math.max(loc.spentStars || 0, cld.spentStars || 0),
      history: mergedHistory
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
          const mergedRewards = mergeRewardsData(
            getRewardsData(),
            cloudData.rewards
          );
          const localRoleplay = readJSON(STORAGE_KEYS.ROLEPLAY, {});
          const mergedRoleplay = { ...(cloudData.roleplay || {}), ...localRoleplay };
          const localExam = readJSON(STORAGE_KEYS.EXAM_HISTORY, { bonusStars: 0, history: [] });
          const cloudExam = cloudData.examHistory || { bonusStars: 0, history: [] };
          const examHistMap = new Map();
          [...(cloudExam.history || []), ...(localExam.history || [])].forEach((h) => {
            if (h && h.id && !examHistMap.has(h.id)) examHistMap.set(h.id, h);
          });
          const mergedExam = {
            bonusStars: Math.max(localExam.bonusStars || 0, cloudExam.bonusStars || 0),
            history: Array.from(examHistMap.values())
              .sort((a, b) => (b.dateMs || 0) - (a.dateMs || 0))
              .slice(0, 10)
          };

          isApplyingCloudSync = true;
          try {
            writeJSON(STORAGE_KEYS.PROGRESS, mergedProgress);
            writeJSON(STORAGE_KEYS.DAILY, mergedDaily);
            writeJSON(STORAGE_KEYS.MISTAKES, mergedMistakes);
            writeJSON(STORAGE_KEYS.SRS, mergedSrs);
            writeJSON(STORAGE_KEYS.MATCH_BEST, mergedMatchBest);
            writeJSON(STORAGE_KEYS.REWARDS, mergedRewards);
            writeJSON(STORAGE_KEYS.ROLEPLAY, mergedRoleplay);
            writeJSON(STORAGE_KEYS.EXAM_HISTORY, mergedExam);
            const locDic = readJSON(STORAGE_KEYS.DICTATION, { bonusStars: 0, completedKeys: {} });
            const cldDic = cloudData.dictation || { bonusStars: 0, completedKeys: {} };
            writeJSON(STORAGE_KEYS.DICTATION, {
              bonusStars: Math.max(locDic.bonusStars || 0, cldDic.bonusStars || 0),
              completedKeys: { ...(cldDic.completedKeys || {}), ...(locDic.completedKeys || {}) }
            });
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
    const unitStars = Object.values(map).reduce((sum, rec) => sum + (rec && rec.stars ? rec.stars : 0), 0);
    const rpMap = readJSON(STORAGE_KEYS.ROLEPLAY, {});
    const rpStars = Object.values(rpMap).reduce((sum, rec) => sum + (rec && rec.stars ? rec.stars : 0), 0);
    const examData = readJSON(STORAGE_KEYS.EXAM_HISTORY, { bonusStars: 0 });
    const dicData = readJSON(STORAGE_KEYS.DICTATION, { bonusStars: 0 });
    return unitStars + rpStars + (Number(examData.bonusStars) || 0) + (Number(dicData.bonusStars) || 0);
  }

  function getDefaultRewardsData() {
    return {
      items: [
        { id: "rew_1", title: "📺 30 phút xem hoạt hình / giải trí", cost: 50 },
        { id: "rew_2", title: "🍦 1 món ăn vặt yêu thích", cost: 100 },
        { id: "rew_3", title: "📚 1 cuốn truyện tranh / đồ chơi nhỏ", cost: 300 }
      ],
      spentStars: 0,
      history: []
    };
  }

  function getRewardsData() {
    const data = readJSON(STORAGE_KEYS.REWARDS, null);
    if (!data || !Array.isArray(data.items)) {
      return getDefaultRewardsData();
    }
    return {
      items: data.items,
      spentStars: Number(data.spentStars) || 0,
      history: Array.isArray(data.history) ? data.history : []
    };
  }

  function saveRewardsData(data) {
    writeJSON(STORAGE_KEYS.REWARDS, data);
    updateHeaderStats();
  }

  function getAvailableStars() {
    const spent = getRewardsData().spentStars || 0;
    return Math.max(0, getTotalStars() - spent);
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
      els.totalStarsCount.textContent = String(getAvailableStars());
    }
    if (els.rewardAvailableStars) {
      els.rewardAvailableStars.textContent = String(getAvailableStars());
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
    renderDictation(unit);
    renderSentenceBuilder(unit.vocab || []);
    renderMatchGame(unit.vocab || []);
    renderRoleplay(unit);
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

  function createVocabCard(item, sourceLabel) {
    const card = document.createElement("article");
    card.className = "vocab-card";
    const srsLevel = getWordSrsLevel(item.word);
    const srsText = srsLevel > 0 ? getSrsLevelLabel(srsLevel) : "Mới";
    const srsClass = srsLevel > 0 ? `lvl-${srsLevel}` : "";
    const emoji = getVocabEmoji(item);
    const stressHint = getStressHint(item);

    card.innerHTML = `
      ${sourceLabel ? `<div class="vocab-source-badge">📍 ${escapeHtml(sourceLabel)}</div>` : ""}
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

  // Step 3 Mode Switcher (Quiz | Dictation | Sentence Builder)
  function switchPracticeMode(pmode) {
    if (els.practiceModeBtns) {
      els.practiceModeBtns.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.pmode === pmode);
      });
    }
    if (els.practiceQuizPane) els.practiceQuizPane.classList.toggle("hidden", pmode !== "quiz");
    if (els.practiceDictationPane) els.practiceDictationPane.classList.toggle("hidden", pmode !== "dictation");
    if (els.practiceBuilderPane) els.practiceBuilderPane.classList.toggle("hidden", pmode !== "builder");
  }

  function normalizeEnglishSentence(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[.,?!;:"“”‘’]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Step 3A: Interactive Dictation Room (Mức 1: 10 Từ vựng | Mức 2: 8 Câu giao tiếp)
  let unitDictationLevel = 1;
  let topicDictationLevel = 1;
  let activeDictationKeyHandler = null;

  function clearDictationShortcut() {
    if (activeDictationKeyHandler) {
      document.removeEventListener("keydown", activeDictationKeyHandler);
      activeDictationKeyHandler = null;
    }
  }

  function awardDictationStars(rewardKey) {
    const dicData = readJSON(STORAGE_KEYS.DICTATION, { bonusStars: 0, completedKeys: {} });
    const isNew = !dicData.completedKeys[rewardKey];
    if (isNew) {
      dicData.completedKeys[rewardKey] = Date.now();
      dicData.bonusStars = (Number(dicData.bonusStars) || 0) + 3;
      writeJSON(STORAGE_KEYS.DICTATION, dicData);
      updateHeaderStats();
    }
    return isNew;
  }

  function buildDictationItems(vocabList, dialoguesList, level) {
    if (level === 2) {
      const sentPool = [];
      (vocabList || []).forEach((v) => {
        if (v.example && v.example.trim().split(/\s+/).length >= 3) {
          sentPool.push({
            text: v.example.trim(),
            ipa: v.ipa || "",
            vi: v.exampleVi || v.meaning || "",
            kind: "Câu ví dụ"
          });
        }
      });
      (dialoguesList || []).forEach((dlg) => {
        (dlg.turns || []).forEach((t) => {
          if (t.en) {
            sentPool.push({
              text: t.en.trim(),
              ipa: t.ipa || "",
              vi: t.vi || "",
              kind: "Hội thoại"
            });
          }
        });
      });
      return shuffleArray(sentPool).slice(0, 8);
    }

    const wordPool = (vocabList || [])
      .filter((v) => v.word)
      .map((v) => ({
        text: v.word.trim(),
        ipa: v.ipa || "",
        vi: v.meaning || "",
        kind: "Từ vựng"
      }));
    return shuffleArray(wordPool).slice(0, 10);
  }

  function buildDictationMask(targetText, typedText) {
    const typed = String(typedText || "");
    let letterIdx = 0;
    return String(targetText || "")
      .split(/\s+/)
      .map((word) =>
        word
          .split("")
          .map((ch) => {
            if (/[a-zA-Z0-9]/.test(ch)) {
              const tChar = typed[letterIdx];
              letterIdx++;
              if (tChar && /[a-zA-Z0-9]/.test(tChar)) {
                return tChar;
              }
              return "_";
            }
            if (typed[letterIdx] === ch) letterIdx++;
            return ch;
          })
          .join(" ")
      )
      .join("   ");
  }

  function buildDictationDiffHtml(userText, targetText) {
    const targetWords = String(targetText || "").trim().split(/\s+/).filter(Boolean);
    const userWords = String(userText || "").trim().split(/\s+/).filter(Boolean);
    const maxLen = Math.max(targetWords.length, userWords.length);
    const parts = [];

    for (let i = 0; i < maxLen; i++) {
      const tw = targetWords[i] || "";
      const uw = userWords[i] || "";
      const cleanT = normalizeEnglishSentence(tw);
      const cleanU = normalizeEnglishSentence(uw);

      if (tw && uw && cleanT === cleanU) {
        parts.push(`<span class="dic-word-ok">${escapeHtml(tw)}</span>`);
      } else if (uw && tw) {
        parts.push(`<span class="dic-word-wrong">${escapeHtml(uw)}</span> <span class="dic-word-expected">${escapeHtml(tw)}</span>`);
      } else if (tw) {
        parts.push(`<span class="dic-word-expected">${escapeHtml(tw)}</span>`);
      } else if (uw) {
        parts.push(`<span class="dic-word-wrong">${escapeHtml(uw)}</span>`);
      }
    }
    return parts.join(" ");
  }

  function launchConfettiBurst() {
    if (typeof document === "undefined") return;
    const layer = document.createElement("div");
    layer.className = "confetti-layer";
    const colors = ["#2563eb", "#16a34a", "#eab308", "#ec4899", "#f97316", "#06b6d4"];
    for (let i = 0; i < 42; i++) {
      const p = document.createElement("span");
      p.className = "confetti-piece";
      p.style.left = `${Math.random() * 100}%`;
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = `${(Math.random() * 0.6).toFixed(2)}s`;
      layer.appendChild(p);
    }
    document.body.appendChild(layer);
    setTimeout(() => {
      if (layer.parentNode) layer.parentNode.removeChild(layer);
    }, 3200);
  }

  function formatDurationText(totalSec) {
    const s = Math.max(0, Math.round(totalSec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")} phút ${String(r).padStart(2, "0")} giây`;
  }

  function saveSubmissionToHistory(entry) {
    const histData = getExamHistoryData();
    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2, "0")}/${String(now.getMonth() + 1).padStart(2, "0")}/${now.getFullYear()} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    histData.bonusStars = (Number(histData.bonusStars) || 0) + (Number(entry.addedExamStars) || 0);
    histData.history.unshift({
      id: `sub_${Date.now()}`,
      dateMs: Date.now(),
      dateStr,
      typeLabel: entry.typeLabel,
      scopeLabel: entry.scopeLabel,
      score10: entry.score10,
      correct: entry.correct,
      total: entry.total,
      bonusStars: entry.displayStars
    });
    histData.history = histData.history.slice(0, 10);
    writeJSON(STORAGE_KEYS.EXAM_HISTORY, histData);
    updateHeaderStats();
  }

  function renderDetailedResultView(containerEl, cfg) {
    if (!containerEl) return;
    const {
      bannerTitle,
      reviewItems,
      correctCount,
      total,
      spentSec,
      bonusStars,
      onRetry,
      onHome
    } = cfg;

    const score10Num = total > 0 ? Math.round(((correctCount / total) * 10) * 10) / 10 : 0;
    const score10 = score10Num.toFixed(1);
    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const wrongItems = reviewItems.filter((r) => !r.isCorrect);

    let tierBadge = "💪 Cần ôn tập thêm! Đừng nản, thử lại nào.";
    let ringColor = "#ef4444";
    if (score10Num >= 9.0) {
      tierBadge = "🏆 Xuất sắc! Siêu sao Tiếng Anh";
      ringColor = "#16a34a";
      launchConfettiBurst();
      playTingSound();
    } else if (score10Num >= 7.0) {
      tierBadge = "🌟 Giỏi lắm! Cố thêm chút nữa là đạt điểm tuyệt đối.";
      ringColor = "#2563eb";
      playTingSound();
    } else if (score10Num >= 5.0) {
      tierBadge = "👍 Đạt yêu cầu! Xem lại các câu sai bên dưới nhé.";
      ringColor = "#f59e0b";
    }

    let currentFilter = "all";

    containerEl.innerHTML = `
      <div class="exam-result-card">
        <div class="scorecard-hero">
          <div style="font-size:0.95rem; font-weight:700; color:var(--primary-dark);">${escapeHtml(bannerTitle)}</div>
          <div class="score-ring" style="--pct:${pct}; background:conic-gradient(${ringColor} ${pct}%, #e2e8f0 0);">
            <div class="score-ring-inner">
              <span class="score-ring-val" style="color:${ringColor};">${score10}</span>
              <span class="score-ring-sub">/ 10 điểm</span>
            </div>
          </div>
          <div class="scorecard-badge-title">${tierBadge}</div>
          <div class="scorecard-stats-grid">
            <div class="scorecard-stat-box">
              <span class="scorecard-stat-label">Số câu đúng</span>
              <strong class="scorecard-stat-val">✅ ${correctCount}/${total}</strong>
            </div>
            <div class="scorecard-stat-box">
              <span class="scorecard-stat-label">Thời gian làm</span>
              <strong class="scorecard-stat-val">⏱️ ${formatDurationText(spentSec)}</strong>
            </div>
            <div class="scorecard-stat-box">
              <span class="scorecard-stat-label">Sao thưởng</span>
              <strong class="scorecard-stat-val" style="color:#ca8a04;">⭐ +${bonusStars}</strong>
            </div>
          </div>
        </div>

        <div class="review-filter-bar" role="group" aria-label="Lọc câu hỏi xem lại">
          <button type="button" class="review-filter-btn active" data-rfilter="all">📋 Tất cả câu hỏi (${total})</button>
          <button type="button" class="review-filter-btn" data-rfilter="wrong">❌ Chỉ xem các câu làm sai (${wrongItems.length} câu)</button>
        </div>

        <div class="res-review-list"></div>

        <div class="scorecard-actions-bar">
          ${wrongItems.length ? `<button type="button" class="btn-secondary res-save-mistakes-btn">📥 Đưa toàn bộ câu sai vào Kho Ôn Tập (${wrongItems.length})</button>` : ""}
          <button type="button" class="btn-primary res-retry-btn">🔄 Làm lại đề mới</button>
          <button type="button" class="btn-secondary res-home-btn">🏠 Quay về Trang chủ</button>
        </div>
      </div>
    `;

    const listEl = containerEl.querySelector(".res-review-list");
    const filterBtns = containerEl.querySelectorAll(".review-filter-btn");

    const drawList = () => {
      const visible = currentFilter === "wrong" ? wrongItems : reviewItems;
      listEl.innerHTML = "";
      if (!visible.length) {
        listEl.innerHTML = '<div class="empty-state">🎉 Tuyệt vời! Không có câu nào làm sai!</div>';
        return;
      }
      visible.forEach((r) => {
        const row = document.createElement("div");
        row.className = `exam-review-item ${r.isCorrect ? "is-correct" : "is-wrong"}`;
        const speakPayload = r.speakText || r.correctAnswer;
        row.innerHTML = `
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:6px;">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <span class="review-status-badge ${r.isCorrect ? "ok" : "bad"}">${r.isCorrect ? "✅ Đúng" : "❌ Sai"}</span>
              <strong>Câu ${r.index}${r.category ? ` • ${escapeHtml(r.category)}` : ""}</strong>
            </div>
            ${speakPayload ? `<button type="button" class="btn-mini res-speak-btn">🔊 Nghe phát âm</button>` : ""}
          </div>
          <div style="font-weight:700; margin-bottom:6px;">${escapeHtml(r.prompt)}</div>
          <div>
            • Bạn chọn/gõ:
            <span class="${r.isCorrect ? "res-ans-correct" : "res-ans-wrong"}">${escapeHtml(r.userAns)}</span>
            ${!r.isCorrect ? ` &nbsp;→&nbsp; Đáp án đúng: <span class="res-ans-correct">${escapeHtml(r.correctAnswer)}</span>` : ""}
          </div>
          ${r.explanation ? `<div class="res-explain-box">💡 <strong>Vì sao đúng?</strong> ${escapeHtml(r.explanation)}</div>` : ""}
        `;
        const spkBtn = row.querySelector(".res-speak-btn");
        if (spkBtn && speakPayload) {
          spkBtn.addEventListener("click", () => speakText(speakPayload, getPreferredSpeechRate()));
        }
        listEl.appendChild(row);
      });
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.rfilter || "all";
        filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
        drawList();
      });
    });

    const saveBtn = containerEl.querySelector(".res-save-mistakes-btn");
    if (saveBtn) {
      saveBtn.addEventListener("click", () => {
        wrongItems.forEach((r) => {
          if (r.mistakeObj) addMistake(r.mistakeObj);
        });
        saveBtn.disabled = true;
        saveBtn.textContent = `✅ Đã đưa ${wrongItems.length} câu sai vào Kho Ôn Tập`;
      });
    }

    containerEl.querySelector(".res-retry-btn").addEventListener("click", () => {
      if (onRetry) onRetry();
    });
    containerEl.querySelector(".res-home-btn").addEventListener("click", () => {
      if (onHome) onHome();
    });

    drawList();
  }

  function createDictationRoom(containerEl, scoreEl, items, rewardKey, onRestart, autoPlayFirst, metaInfo) {
    clearDictationShortcut();
    if (!containerEl) return;
    containerEl.innerHTML = "";

    if (!items.length) {
      if (scoreEl) scoreEl.textContent = "Câu 0/0";
      containerEl.innerHTML = '<div class="empty-state">Chưa có đủ dữ liệu cho mức độ này. Hãy thử mức khác nhé!</div>';
      return;
    }

    let idx = 0;
    let correctCount = 0;
    let solvedCurrent = false;
    const startedAtMs = Date.now();
    const userAnswers = {};

    const finalizeDictation = (isEarlySubmit) => {
      clearDictationShortcut();
      if (isEarlySubmit) {
        const remaining = items.length - Object.keys(userAnswers).length;
        if (remaining > 0) {
          const ok = window.confirm(`Bạn vẫn còn ${remaining} câu nghe chưa làm xong. Bạn có chắc chắn muốn nộp bài ngay không?`);
          if (!ok) return;
        }
      }

      const spentSec = Math.round((Date.now() - startedAtMs) / 1000);
      const gotStars = awardDictationStars(rewardKey);
      const bonusStars = gotStars ? 3 : 0;
      let finalCorrect = 0;

      const reviewItems = items.map((it, i) => {
        const uAns = String(userAnswers[i] || "").trim();
        const isOk = uAns !== "" && normalizeEnglishSentence(uAns) === normalizeEnglishSentence(it.text);
        if (isOk) finalCorrect++;
        return {
          index: i + 1,
          category: it.kind || "Nghe chép",
          prompt: `Nghe và chép lại (${it.vi || "Từ/Câu tiếng Anh"})`,
          userAns: uAns || "(Bỏ trống)",
          correctAnswer: it.text,
          speakText: it.text,
          isCorrect: isOk,
          explanation: `${it.ipa ? `Phiên âm: ${it.ipa} • ` : ""}Nghĩa tiếng Việt: ${it.vi || ""}`,
          mistakeObj: {
            id: `dic_${rewardKey}_${i}`,
            type: "fill",
            prompt: `Nghe và chép lại từ/câu có nghĩa: "${it.vi || it.text}"`,
            answer: it.text,
            explanation: `${it.ipa ? `${it.ipa} — ` : ""}${it.vi || ""}`,
            grade: state.grade,
            mode: state.mode,
            unitTitle: (metaInfo && metaInfo.scopeLabel) || "Luyện Nghe – Chép"
          }
        };
      });

      const score10 = items.length ? ((finalCorrect / items.length) * 10).toFixed(1) : "0.0";
      if (scoreEl) scoreEl.textContent = `Hoàn thành: ${finalCorrect}/${items.length}`;

      saveSubmissionToHistory({
        typeLabel: (metaInfo && metaInfo.typeLabel) || "Nghe – Chép Chính Tả",
        scopeLabel: (metaInfo && metaInfo.scopeLabel) || `Lớp ${state.grade}`,
        score10,
        correct: finalCorrect,
        total: items.length,
        addedExamStars: 0,
        displayStars: bonusStars
      });

      renderDetailedResultView(containerEl, {
        bannerTitle: "🎧 Kết Quả Luyện Nghe – Chép Chính Tả",
        reviewItems,
        correctCount: finalCorrect,
        total: items.length,
        spentSec,
        bonusStars,
        onRetry: onRestart,
        onHome: () => switchMainSection("lessons")
      });
    };

    const renderCurrent = (shouldAutoPlay) => {
      clearDictationShortcut();
      if (idx >= items.length) {
        finalizeDictation(false);
        return;
      }

      const item = items[idx];
      solvedCurrent = false;
      if (scoreEl) scoreEl.textContent = `Câu ${idx + 1}/${items.length} • Đúng: ${correctCount}`;

      containerEl.innerHTML = `
        <div class="dic-room-card">
          <div class="question-meta">
            <span>Câu ${idx + 1}/${items.length} • ${escapeHtml(item.kind)}</span>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <span>Nghĩa gợi ý: <strong>${escapeHtml(item.vi)}</strong></span>
              <button type="button" class="btn-mini dic-submit-early-btn">📩 Nộp bài</button>
            </div>
          </div>

          <div class="dic-audio-hero">
            <button type="button" class="dic-circle-play-btn">🔊 Nghe lại</button>
            <button type="button" class="btn-speak slow dic-slow-btn">🐢 Nghe chậm (0.7x)</button>
            <button type="button" class="btn-secondary dic-hint-letter-btn">💡 Gợi ý 1 chữ cái</button>
          </div>
          <div class="dic-shortcut-note">Mẹo máy tính: Bấm phím <strong>Ctrl</strong> hoặc <strong>Alt</strong> để nghe lại nhanh.</div>

          <div class="dic-mask-preview">${escapeHtml(buildDictationMask(item.text, ""))}</div>

          <div class="fill-group">
            <input
              type="text"
              class="fill-input dic-room-input"
              placeholder="Gõ chính xác những gì bạn nghe được..."
              autocomplete="off"
              autocorrect="off"
              autocapitalize="off"
              spellcheck="false"
            />
            <button type="button" class="btn-primary dic-room-check-btn">Kiểm tra</button>
          </div>

          <div class="dic-room-feedback hidden"></div>
        </div>
      `;

      const maskEl = containerEl.querySelector(".dic-mask-preview");
      const inputEl = containerEl.querySelector(".dic-room-input");
      const checkBtn = containerEl.querySelector(".dic-room-check-btn");
      const fbEl = containerEl.querySelector(".dic-room-feedback");

      containerEl.querySelector(".dic-submit-early-btn").addEventListener("click", () => finalizeDictation(true));

      const playNormal = () => speakText(item.text, getPreferredSpeechRate());
      const playSlow = () => speakText(item.text, 0.7);

      containerEl.querySelector(".dic-circle-play-btn").addEventListener("click", playNormal);
      containerEl.querySelector(".dic-slow-btn").addEventListener("click", playSlow);

      activeDictationKeyHandler = (e) => {
        if (!document.body.contains(inputEl)) {
          clearDictationShortcut();
          return;
        }
        if (e.key === "Control" || e.key === "Alt") {
          e.preventDefault();
          playNormal();
        }
      };
      document.addEventListener("keydown", activeDictationKeyHandler);

      inputEl.addEventListener("input", () => {
        maskEl.textContent = buildDictationMask(item.text, inputEl.value);
      });

      containerEl.querySelector(".dic-hint-letter-btn").addEventListener("click", () => {
        if (solvedCurrent) return;
        const target = item.text;
        const cur = inputEl.value;
        let nextPos = 0;
        while (nextPos < cur.length && nextPos < target.length && cur[nextPos].toLowerCase() === target[nextPos].toLowerCase()) {
          nextPos++;
        }
        if (nextPos < target.length) {
          let addChar = target[nextPos];
          if (addChar === " " && nextPos + 1 < target.length) {
            addChar = " " + target[nextPos + 1];
          }
          inputEl.value = target.slice(0, nextPos) + addChar;
          maskEl.textContent = buildDictationMask(item.text, inputEl.value);
          inputEl.focus();
        }
      });

      const handleCheck = () => {
        if (solvedCurrent) return;
        const val = inputEl.value;
        if (!val.trim()) {
          inputEl.focus();
          return;
        }
        userAnswers[idx] = val;
        const isCorrect = normalizeEnglishSentence(val) === normalizeEnglishSentence(item.text);
        recordDailyAnswer(isCorrect);

        if (isCorrect) {
          solvedCurrent = true;
          correctCount++;
          inputEl.disabled = true;
          checkBtn.disabled = true;
          inputEl.classList.add("correct");
          playTingSound();
          if (scoreEl) scoreEl.textContent = `Câu ${idx + 1}/${items.length} • Đúng: ${correctCount}`;

          fbEl.innerHTML = `
            <div class="feedback-box correct">
              <div>✅ <strong>Chính xác 100%!</strong></div>
              <div style="margin-top:4px;"><strong>${escapeHtml(item.text)}</strong> ${item.ipa ? `<span class="vocab-ipa">${escapeHtml(item.ipa)}</span>` : ""}</div>
              <div>Nghĩa: ${escapeHtml(item.vi)}</div>
              <div style="margin-top:8px;">
                <button type="button" class="btn-primary dic-next-btn">${idx + 1 < items.length ? "➡️ Câu tiếp theo" : "📩 Nộp bài & Xem điểm"}</button>
              </div>
            </div>
          `;
          fbEl.classList.remove("hidden");
          fbEl.querySelector(".dic-next-btn").addEventListener("click", () => {
            idx++;
            renderCurrent(true);
          });
        } else {
          fbEl.innerHTML = `
            <div class="dic-diff-box">
              <div>❌ <strong>Chưa khớp hoàn toàn!</strong> So sánh từng từ bên dưới:</div>
              <div style="margin:6px 0;">${buildDictationDiffHtml(val, item.text)}</div>
              <div style="font-size:0.86rem; color:#475569;">Đáp án chuẩn: <strong>${escapeHtml(item.text)}</strong> (${escapeHtml(item.vi)})</div>
              <div class="dictation-actions" style="margin-top:8px; margin-bottom:0;">
                <button type="button" class="btn-secondary dic-retry-btn">🔄 Nghe &amp; Gõ lại</button>
                <button type="button" class="btn-primary dic-skip-next-btn">${idx + 1 < items.length ? "➡️ Tiếp tục" : "📩 Nộp bài & Xem điểm"}</button>
              </div>
            </div>
          `;
          fbEl.classList.remove("hidden");
          fbEl.querySelector(".dic-retry-btn").addEventListener("click", () => {
            fbEl.classList.add("hidden");
            inputEl.value = "";
            maskEl.textContent = buildDictationMask(item.text, "");
            inputEl.focus();
            playNormal();
          });
          fbEl.querySelector(".dic-skip-next-btn").addEventListener("click", () => {
            idx++;
            renderCurrent(true);
          });
        }
      };

      checkBtn.addEventListener("click", handleCheck);
      inputEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter") handleCheck();
      });

      if (shouldAutoPlay) {
        setTimeout(playNormal, 180);
      }
    };

    renderCurrent(autoPlayFirst);
  }

  function renderDictation(unit, shouldAutoPlay) {
    if (!els.dictationList) return;
    const vocabList = (unit && unit.vocab) || [];
    const dialoguesList = (unit && unit.dialogues) || [];
    const items = buildDictationItems(vocabList, dialoguesList, unitDictationLevel);
    const key = `unit_${state.grade}_${state.mode}_${unit ? unit.id : "u"}_lvl${unitDictationLevel}`;
    createDictationRoom(
      els.dictationList,
      els.dictationScoreText,
      items,
      key,
      () => renderDictation(getCurrentUnit(), true),
      Boolean(shouldAutoPlay),
      {
        typeLabel: `Nghe – Chép Mức ${unitDictationLevel}`,
        scopeLabel: `Lớp ${state.grade} • ${unit ? unit.title.split(":")[0] : ""}`
      }
    );
  }

  function startTopicDictation(shouldAutoPlay) {
    const topic = getCurrentTopic();
    if (!topic || !els.topicDictationPanel || !els.topicDictationRoom) return;
    if (els.topicQuizPanel) els.topicQuizPanel.classList.add("hidden");
    if (els.topicMatchPanel) els.topicMatchPanel.classList.add("hidden");
    stopTopicMatchTimer();
    els.topicDictationPanel.classList.remove("hidden");

    const words = topic[state.topicLevel] || topic.basic || [];
    const items = buildDictationItems(words, [], topicDictationLevel);
    const key = `topic_${topic.id}_${state.topicLevel}_lvl${topicDictationLevel}`;
    createDictationRoom(
      els.topicDictationRoom,
      els.topicDictationScore,
      items,
      key,
      () => startTopicDictation(true),
      shouldAutoPlay !== false,
      {
        typeLabel: `Nghe – Chép Chủ đề (Mức ${topicDictationLevel})`,
        scopeLabel: topic.title
      }
    );
  }

  // Step 3B: Sentence Builder (Sắp xếp từ thành câu)
  function renderSentenceBuilder(vocabList) {
    if (!els.builderList) return;
    els.builderList.innerHTML = "";

    const sentences = (vocabList || [])
      .filter((v) => v.example && v.example.trim().split(/\s+/).length >= 3 && v.example.trim().split(/\s+/).length <= 12)
      .map((v) => ({
        sentence: v.example.trim(),
        vi: v.exampleVi || "",
        word: v.word || ""
      }));

    const items = shuffleArray(sentences).slice(0, 6);
    if (els.builderScoreText) {
      els.builderScoreText.textContent = `Đúng: 0/${items.length}`;
    }
    if (!items.length) {
      els.builderList.innerHTML = '<div class="empty-state">Chưa có câu ví dụ đủ dài để ghép câu trong bài này.</div>';
      return;
    }

    let correctCount = 0;
    items.forEach((item, idx) => {
      const cleanTokens = item.sentence
        .replace(/[.,?!;:"“”‘’]/g, "")
        .split(/\s+/)
        .filter(Boolean);
      let bankTokens = shuffleArray(cleanTokens.map((t, i) => ({ id: i, text: t })));
      // Ensure shuffled order differs if > 1 distinct word
      if (cleanTokens.length > 1 && bankTokens.map((x) => x.text).join(" ") === cleanTokens.join(" ")) {
        bankTokens = [...bankTokens.slice(1), bankTokens[0]];
      }
      let answerTokens = [];
      let checked = false;

      const card = document.createElement("div");
      card.className = "question-card";
      card.innerHTML = `
        <div class="question-meta">
          <span>Câu ${idx + 1}/${items.length} • Sắp xếp thành câu hoàn chỉnh</span>
          <button type="button" class="btn-mini sb-listen-btn">🔊 Nghe câu mẫu</button>
        </div>
        <div class="question-prompt">Nghĩa tiếng Việt: <em>"${escapeHtml(item.vi || item.word)}"</em></div>
        <div class="sb-zone-label">Câu bạn đang ghép (chạm vào từ để bỏ xuống):</div>
        <div class="sb-answer-zone"></div>
        <div class="sb-zone-label">Kho từ (chạm vào từng từ theo đúng thứ tự):</div>
        <div class="sb-bank-zone"></div>
        <div class="dictation-actions">
          <button type="button" class="btn-secondary sb-reset-btn">🔄 Xếp lại</button>
          <button type="button" class="btn-primary sb-check-btn">Kiểm tra</button>
        </div>
        <div class="feedback-box hidden"></div>
      `;

      const answerZone = card.querySelector(".sb-answer-zone");
      const bankZone = card.querySelector(".sb-bank-zone");
      const resetBtn = card.querySelector(".sb-reset-btn");
      const checkBtn = card.querySelector(".sb-check-btn");
      const feedbackEl = card.querySelector(".feedback-box");

      card.querySelector(".sb-listen-btn").addEventListener("click", () => {
        speakText(item.sentence, getPreferredSpeechRate(), card);
      });

      const renderZones = () => {
        answerZone.innerHTML = "";
        bankZone.innerHTML = "";

        if (!answerTokens.length) {
          answerZone.innerHTML = '<span class="sb-placeholder">Chạm các từ bên dưới để đưa lên đây...</span>';
        } else {
          answerTokens.forEach((tok) => {
            const chip = document.createElement("button");
            chip.type = "button";
            chip.className = "sb-chip in-answer";
            chip.textContent = tok.text;
            chip.disabled = checked;
            chip.addEventListener("click", () => {
              if (checked) return;
              answerTokens = answerTokens.filter((x) => x.id !== tok.id);
              bankTokens.push(tok);
              renderZones();
            });
            answerZone.appendChild(chip);
          });
        }

        if (!bankTokens.length) {
          bankZone.innerHTML = '<span class="sb-placeholder">Đã chọn hết các từ! Bấm "Kiểm tra" nhé.</span>';
        } else {
          bankTokens.forEach((tok) => {
            const chip = document.createElement("button");
            chip.type = "button";
            chip.className = "sb-chip";
            chip.textContent = tok.text;
            chip.disabled = checked;
            chip.addEventListener("click", () => {
              if (checked) return;
              bankTokens = bankTokens.filter((x) => x.id !== tok.id);
              answerTokens.push(tok);
              renderZones();
            });
            bankZone.appendChild(chip);
          });
        }
      };

      resetBtn.addEventListener("click", () => {
        if (checked) return;
        bankTokens = shuffleArray([...bankTokens, ...answerTokens]);
        answerTokens = [];
        renderZones();
      });

      checkBtn.addEventListener("click", () => {
        if (checked) return;
        if (!answerTokens.length) {
          alert("Bạn hãy chạm vào các từ bên dưới để ghép thành câu trước nhé!");
          return;
        }
        checked = true;
        resetBtn.disabled = true;
        checkBtn.disabled = true;
        renderZones();

        const userSentence = answerTokens.map((t) => t.text).join(" ");
        const isCorrect = normalizeEnglishSentence(userSentence) === normalizeEnglishSentence(item.sentence);
        recordDailyAnswer(isCorrect);

        if (isCorrect) {
          correctCount++;
          if (els.builderScoreText) {
            els.builderScoreText.textContent = `Đúng: ${correctCount}/${items.length}`;
          }
          feedbackEl.innerHTML = `<div class="feedback-box correct">✅ <strong>Xuất sắc!</strong> Câu hoàn chỉnh: <strong>${escapeHtml(item.sentence)}</strong></div>`;
        } else {
          feedbackEl.innerHTML = `
            <div class="feedback-box wrong">
              ❌ <strong>Sai trật tự từ rồi!</strong><br/>
              Câu đúng là: <strong>${escapeHtml(item.sentence)}</strong><br/>
              <span>💡 <strong>Giải thích ngữ pháp:</strong> Trong tiếng Anh, câu thường theo trật tự <em>Chủ ngữ + Động từ (+ Tân ngữ / Trạng ngữ)</em>. Đối chiếu với nghĩa tiếng Việt: "${escapeHtml(item.vi)}" để đặt đúng vị trí các từ nhé!</span>
            </div>
          `;
        }
        feedbackEl.classList.remove("hidden");
      });

      renderZones();
      els.builderList.appendChild(card);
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
      <div class="vocab-actions" style="width:100%; max-width:100%; box-sizing:border-box; margin: 12px auto 0;">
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
    if (els.ipaView) els.ipaView.classList.add("hidden");
    if (els.examView) els.examView.classList.add("hidden");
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

  // Global Vocabulary Search (Grades 1-9 SGK + Advanced + Topics)
  let cachedSearchIndex = null;
  let searchDebounceTimer = null;

  function stripVietnameseAccents(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase()
      .trim();
  }

  function buildGlobalSearchIndex() {
    if (cachedSearchIndex) return cachedSearchIndex;
    const entries = [];
    const seen = new Set();

    const addEntry = (item, sourceLabel) => {
      if (!item || !item.word) return;
      const wordNorm = String(item.word).toLowerCase().trim();
      const meaningNorm = String(item.meaning || "").toLowerCase().trim();
      const dedupeKey = `${wordNorm}::${meaningNorm}`;
      if (seen.has(dedupeKey)) return;
      seen.add(dedupeKey);

      entries.push({
        item,
        sourceLabel,
        wordLower: wordNorm,
        meaningLower: meaningNorm,
        meaningAscii: stripVietnameseAccents(meaningNorm)
      });
    };

    const allGrades = window.ENGLISH_DATA || {};
    for (let g = 1; g <= 9; g++) {
      const gradeObj = allGrades[g];
      if (!gradeObj) continue;
      ["global", "advanced"].forEach((modeKey) => {
        const modeObj = gradeObj[modeKey];
        if (!modeObj || !Array.isArray(modeObj.units)) return;
        const modeTag = modeKey === "global" ? "SGK" : "Nâng cao";
        modeObj.units.forEach((unit) => {
          if (!unit || !Array.isArray(unit.vocab)) return;
          const unitShort = String(unit.title || unit.id || "").split(":")[0].trim();
          const sourceLabel = `Lớp ${g} • ${unitShort} • ${modeTag}`;
          unit.vocab.forEach((v) => addEntry(v, sourceLabel));
        });
      });
    }

    const topics = Array.isArray(window.ENGLISH_TOPICS) ? window.ENGLISH_TOPICS : [];
    topics.forEach((topic) => {
      if (!topic) return;
      const topicName = String(topic.title || topic.id || "Chủ đề").replace(/^\d+\.\s*/, "");
      if (Array.isArray(topic.basic)) {
        topic.basic.forEach((v) => addEntry(v, `Chủ đề: ${topicName} • Cơ bản`));
      }
      if (Array.isArray(topic.extended)) {
        topic.extended.forEach((v) => addEntry(v, `Chủ đề: ${topicName} • Mở rộng`));
      }
    });

    cachedSearchIndex = entries;
    return cachedSearchIndex;
  }

  function scoreSearchEntry(entry, queryLower, queryAscii) {
    if (entry.wordLower === queryLower) return 100;
    if (entry.wordLower.startsWith(queryLower)) return 85;
    if (entry.meaningLower === queryLower) return 75;
    if (entry.wordLower.includes(queryLower)) return 60;
    if (entry.meaningLower.includes(queryLower)) return 45;
    if (queryAscii && entry.meaningAscii.includes(queryAscii)) return 30;
    return 0;
  }

  function clearGlobalSearch() {
    if (els.globalSearchInput) els.globalSearchInput.value = "";
    if (els.clearSearchBtn) els.clearSearchBtn.classList.add("hidden");
    if (els.searchView) els.searchView.classList.add("hidden");
    if (els.filterBarWrap && state.mainSection === "lessons") {
      els.filterBarWrap.classList.remove("hidden");
    }
    if (state.inReviewMode) {
      els.mistakeView.classList.remove("hidden");
    } else if (state.mainSection === "topics" && els.topicsView) {
      els.topicsView.classList.remove("hidden");
    } else {
      els.lessonView.classList.remove("hidden");
    }
  }

  function runGlobalSearch(rawQuery) {
    const trimmed = String(rawQuery || "").trim();
    if (!trimmed) {
      clearGlobalSearch();
      return;
    }

    if (els.clearSearchBtn) els.clearSearchBtn.classList.remove("hidden");
    if (els.filterBarWrap) els.filterBarWrap.classList.add("hidden");
    els.lessonView.classList.add("hidden");
    if (els.topicsView) els.topicsView.classList.add("hidden");
    if (els.ipaView) els.ipaView.classList.add("hidden");
    if (els.srsView) els.srsView.classList.add("hidden");
    if (els.examView) els.examView.classList.add("hidden");
    els.mistakeView.classList.add("hidden");
    if (els.searchView) els.searchView.classList.remove("hidden");

    const queryLower = trimmed.toLowerCase();
    const queryAscii = stripVietnameseAccents(trimmed);
    const index = buildGlobalSearchIndex();

    const matched = [];
    for (let i = 0; i < index.length; i++) {
      const entry = index[i];
      const rank = scoreSearchEntry(entry, queryLower, queryAscii);
      if (rank > 0) {
        matched.push({ entry, rank });
      }
    }

    matched.sort((a, b) => b.rank - a.rank || a.entry.wordLower.length - b.entry.wordLower.length);

    const totalFound = matched.length;
    const topResults = matched.slice(0, 20);

    if (els.searchSummaryText) {
      if (totalFound === 0) {
        els.searchSummaryText.textContent = `🔍 Không tìm thấy từ nào khớp với "${trimmed}"`;
      } else if (totalFound > 20) {
        els.searchSummaryText.textContent = `🔍 Hiển thị 20 / ${totalFound} kết quả khớp nhất cho "${trimmed}"`;
      } else {
        els.searchSummaryText.textContent = `🔍 Tìm thấy ${totalFound} từ vựng cho "${trimmed}"`;
      }
    }

    if (!els.searchResultsGrid) return;
    els.searchResultsGrid.innerHTML = "";
    if (topResults.length === 0) {
      els.searchResultsGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          Không tìm thấy từ vựng phù hợp. Thử nhập từ ngắn hơn (ví dụ: <strong>book</strong>, <strong>school</strong>, <strong>động vật</strong>) nhé!
        </div>
      `;
      return;
    }

    topResults.forEach(({ entry }) => {
      els.searchResultsGrid.appendChild(createVocabCard(entry.item, entry.sourceLabel));
    });
  }

  function switchMainSection(section) {
    state.mainSection = section;
    if (els.globalSearchInput) els.globalSearchInput.value = "";
    if (els.clearSearchBtn) els.clearSearchBtn.classList.add("hidden");
    if (els.searchView) els.searchView.classList.add("hidden");
    if (els.filterBarWrap) els.filterBarWrap.classList.toggle("hidden", section !== "lessons");
    if (els.mainTabLessonsBtn) els.mainTabLessonsBtn.classList.toggle("active", section === "lessons");
    if (els.mainTabTopicsBtn) els.mainTabTopicsBtn.classList.toggle("active", section === "topics");
    if (els.mainTabIpaBtn) els.mainTabIpaBtn.classList.toggle("active", section === "ipa");
    if (els.mainTabExamBtn) els.mainTabExamBtn.classList.toggle("active", section === "exam");
    if (els.quickNavBar) els.quickNavBar.classList.toggle("hidden", section !== "lessons");

    els.mistakeView.classList.add("hidden");
    if (els.srsView) els.srsView.classList.add("hidden");
    if (els.examView) els.examView.classList.add("hidden");
    if (els.topicsView) els.topicsView.classList.add("hidden");
    if (els.ipaView) els.ipaView.classList.add("hidden");
    els.lessonView.classList.add("hidden");

    if (section === "topics") {
      if (els.topicsView) els.topicsView.classList.remove("hidden");
      renderTopicsView();
    } else if (section === "ipa") {
      if (els.ipaView) els.ipaView.classList.remove("hidden");
      renderIpaChart();
    } else if (section === "exam") {
      openExamView();
    } else {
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
    if (els.ipaView) els.ipaView.classList.add("hidden");
    if (els.examView) els.examView.classList.add("hidden");
    els.mistakeView.classList.remove("hidden");
    renderMistakeView();
  }

  function closeMistakeReview() {
    state.inReviewMode = false;
    els.mistakeView.classList.add("hidden");
    if (els.srsView) els.srsView.classList.add("hidden");
    if (els.examView) els.examView.classList.add("hidden");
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
  // Comprehensive Exam Generator (15m / 45m / Unlimited)
  let examTimerId = null;
  let examSession = null;

  function stopExamTimer() {
    if (examTimerId) {
      clearInterval(examTimerId);
      examTimerId = null;
    }
  }

  function formatCountdown(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function getExamHistoryData() {
    const data = readJSON(STORAGE_KEYS.EXAM_HISTORY, null);
    if (!data || !Array.isArray(data.history)) {
      return { bonusStars: 0, history: [] };
    }
    return {
      bonusStars: Number(data.bonusStars) || 0,
      history: data.history
    };
  }

  function renderExamHistory() {
    if (!els.examHistoryList) return;
    const data = getExamHistoryData();
    if (!data.history.length) {
      els.examHistoryList.innerHTML = '<div class="empty-state">Chưa có bài thi thử nào. Hãy làm đề đầu tiên để lưu lịch sử nhé!</div>';
      return;
    }
    els.examHistoryList.innerHTML = data.history
      .slice(0, 10)
      .map((h) => `
        <div class="reward-history-item">
          <div>
            <strong>${escapeHtml(h.typeLabel)}</strong> • ${escapeHtml(h.scopeLabel)}<br/>
            <span style="color:#64748b; font-size:0.78rem;">${escapeHtml(h.dateStr)} • Đúng ${h.correct}/${h.total} câu</span>
          </div>
          <div style="text-align:right;">
            <strong style="color:${Number(h.score10) >= 8 ? "#16a34a" : Number(h.score10) >= 5 ? "#2563eb" : "#dc2626"}; font-size:1rem;">${h.score10}/10</strong>
            ${h.bonusStars ? `<div style="font-size:0.74rem; color:#ca8a04; font-weight:700;">+${h.bonusStars} ⭐</div>` : ""}
          </div>
        </div>
      `)
      .join("");
  }

  function renderExamUnitsChecklist() {
    if (!els.examUnitsChecklist || !els.examGradeSelect || !els.examModeSelect) return;
    const grade = Number(els.examGradeSelect.value) || 1;
    const modeChoice = els.examModeSelect.value || "both";
    const gradeObj = getGradeData(grade);
    els.examUnitsChecklist.innerHTML = "";

    if (!gradeObj) {
      els.examUnitsChecklist.innerHTML = '<div class="empty-state">Chưa có dữ liệu cho lớp này.</div>';
      return;
    }

    const baseMode = modeChoice === "advanced" ? "advanced" : "global";
    const units = (gradeObj[baseMode] && gradeObj[baseMode].units) || [];
    units.forEach((u, idx) => {
      const label = document.createElement("label");
      label.className = "exam-unit-chip";
      const checked = idx < 3 ? "checked" : "";
      label.innerHTML = `
        <input type="checkbox" value="${escapeHtml(u.id)}" ${checked} />
        <span>${escapeHtml(u.title)}</span>
      `;
      els.examUnitsChecklist.appendChild(label);
    });
  }

  function selectExamTermRange(termKey) {
    if (!els.examUnitsChecklist) return;
    const cbs = Array.from(els.examUnitsChecklist.querySelectorAll('input[type="checkbox"]'));
    const total = cbs.length;
    if (!total) return;

    const half = Math.ceil(total / 2);
    const q1 = Math.max(1, Math.ceil(half / 2));
    const q3 = half + Math.max(1, Math.ceil((total - half) / 2));

    cbs.forEach((cb, idx) => {
      const num = idx + 1;
      if (termKey === "all") cb.checked = true;
      else if (termKey === "none") cb.checked = false;
      else if (termKey === "mid1") cb.checked = num >= 1 && num <= q1;
      else if (termKey === "final1") cb.checked = num >= 1 && num <= half;
      else if (termKey === "mid2") cb.checked = num > half && num <= q3;
      else if (termKey === "final2") cb.checked = num > half && num <= total;
    });
  }

  function openExamView() {
    stopExamTimer();
    state.mainSection = "exam";
    if (els.mainTabLessonsBtn) els.mainTabLessonsBtn.classList.remove("active");
    if (els.mainTabTopicsBtn) els.mainTabTopicsBtn.classList.remove("active");
    if (els.mainTabIpaBtn) els.mainTabIpaBtn.classList.remove("active");
    if (els.mainTabExamBtn) els.mainTabExamBtn.classList.add("active");
    if (els.globalSearchInput) els.globalSearchInput.value = "";
    if (els.clearSearchBtn) els.clearSearchBtn.classList.add("hidden");
    if (els.searchView) els.searchView.classList.add("hidden");
    if (els.filterBarWrap) els.filterBarWrap.classList.add("hidden");
    els.lessonView.classList.add("hidden");
    if (els.topicsView) els.topicsView.classList.add("hidden");
    if (els.ipaView) els.ipaView.classList.add("hidden");
    if (els.srsView) els.srsView.classList.add("hidden");
    els.mistakeView.classList.add("hidden");

    if (els.examGradeSelect) els.examGradeSelect.value = String(state.grade);
    if (els.examSetupBox) els.examSetupBox.classList.remove("hidden");
    if (els.examRunBox) els.examRunBox.classList.add("hidden");
    if (els.examResultBox) els.examResultBox.classList.add("hidden");
    if (els.examView) els.examView.classList.remove("hidden");

    renderExamUnitsChecklist();
    renderExamHistory();
  }

  function closeExamView() {
    stopExamTimer();
    if (els.examView) els.examView.classList.add("hidden");
    switchMainSection("lessons");
  }

  function generateBalancedExamQuestions(grade, modeChoice, selectedUnitIds, targetCount) {
    const gradeObj = getGradeData(grade) || {};
    const modesToPull = modeChoice === "both" ? ["global", "advanced"] : [modeChoice];
    const selectedUnits = [];
    const vocabPool = [];
    const grammarPool = [];
    const dialoguePool = [];

    modesToPull.forEach((mKey) => {
      const mData = gradeObj[mKey];
      if (!mData || !Array.isArray(mData.units)) return;
      mData.units.forEach((u) => {
        if (!selectedUnitIds.includes(u.id)) return;
        selectedUnits.push({ ...u, _mode: mKey });
        (u.vocab || []).forEach((v) => vocabPool.push({ ...v, _unitTitle: u.title, _mode: mKey }));
        (u.practice || []).forEach((q) => {
          grammarPool.push({
            ...q,
            _grade: grade,
            _mode: mKey,
            _unitTitle: u.title,
            _category: "Ngữ pháp"
          });
        });
        (u.dialogues || []).forEach((dlg) => {
          const turns = dlg.turns || [];
          for (let i = 0; i < turns.length - 1; i++) {
            dialoguePool.push({
              ask: turns[i].en,
              reply: turns[i + 1].en,
              speakerA: turns[i].speaker,
              speakerB: turns[i + 1].speaker,
              _unitTitle: u.title,
              _mode: mKey
            });
          }
        });
      });
    });

    // 1. Pronunciation (20%)
    const pronQuestions = [];
    const ipaQuiz = (window.ENGLISH_IPA && window.ENGLISH_IPA.oddOneOutQuiz) || [];
    shuffleArray(ipaQuiz).forEach((iq, i) => {
      const correctOpt = iq.options[iq.answerIndex];
      const shuffledOpts = shuffleArray(iq.options);
      const ansText = correctOpt.word;
      pronQuestions.push({
        id: `exam_pron_${i}_${Date.now()}`,
        type: "mcq",
        _category: "Phát âm",
        _unitTitle: "Chuẩn phát âm IPA",
        _mode: "global",
        _grade: grade,
        prompt: "Chọn từ có phần gạch chân phát âm khác với các từ còn lại:",
        options: shuffledOpts.map((o) => o.word),
        optionHtmls: shuffledOpts.map((o) => formatQuizUnderlinedWord(o.word, o.underline)),
        answer: ansText,
        explanation: iq.explanation
      });
    });

    // 2. Vocabulary (30%) - English->Vi, Vi->English, Cloze
    const vocabQuestions = [];
    const allMeanings = vocabPool.map((v) => v.meaning).filter(Boolean);
    const allWords = vocabPool.map((v) => v.word).filter(Boolean);
    shuffleArray(vocabPool).forEach((v, i) => {
      if (!v.word || !v.meaning) return;
      const modePick = i % 3;
      if (modePick === 0 && allMeanings.length >= 4) {
        const distractors = shuffleArray(allMeanings.filter((m) => m !== v.meaning)).slice(0, 3);
        if (distractors.length === 3) {
          vocabQuestions.push({
            id: `exam_voc_ev_${i}_${Date.now()}`,
            type: "mcq",
            _category: "Từ vựng",
            _unitTitle: v._unitTitle,
            _mode: v._mode,
            _grade: grade,
            prompt: `Từ "${v.word}" (${v.pos || "từ vựng"}) có nghĩa là gì?`,
            options: shuffleArray([v.meaning, ...distractors]),
            answer: v.meaning,
            explanation: `"${v.word}" ${v.ipa || ""} nghĩa là "${v.meaning}". VD: ${v.example || ""}`
          });
        }
      } else if (modePick === 1 && allWords.length >= 4) {
        const distractors = shuffleArray(allWords.filter((w) => w !== v.word)).slice(0, 3);
        if (distractors.length === 3) {
          vocabQuestions.push({
            id: `exam_voc_ve_${i}_${Date.now()}`,
            type: "mcq",
            _category: "Từ vựng",
            _unitTitle: v._unitTitle,
            _mode: v._mode,
            _grade: grade,
            prompt: `Từ tiếng Anh nào có nghĩa là "${v.meaning}"?`,
            options: shuffleArray([v.word, ...distractors]),
            answer: v.word,
            explanation: `"${v.meaning}" trong tiếng Anh là "${v.word}" ${v.ipa || ""}.`
          });
        }
      } else if (v.example && v.example.toLowerCase().includes(v.word.toLowerCase()) && allWords.length >= 4) {
        const blanked = v.example.replace(new RegExp(v.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"), "_____");
        const distractors = shuffleArray(allWords.filter((w) => w.toLowerCase() !== v.word.toLowerCase())).slice(0, 3);
        if (distractors.length === 3) {
          vocabQuestions.push({
            id: `exam_voc_cz_${i}_${Date.now()}`,
            type: "mcq",
            _category: "Từ vựng",
            _unitTitle: v._unitTitle,
            _mode: v._mode,
            _grade: grade,
            prompt: `Chọn từ đúng điền vào chỗ trống: "${blanked}" (${v.exampleVi || v.meaning})`,
            options: shuffleArray([v.word, ...distractors]),
            answer: v.word,
            explanation: `Câu đúng là "${v.example}" (${v.exampleVi || v.meaning}).`
          });
        }
      }
    });

    // 3. Grammar & Communication (35%)
    const commQuestions = [];
    const allReplies = dialoguePool.map((d) => d.reply);
    shuffleArray(dialoguePool).forEach((d, i) => {
      const distractors = shuffleArray(allReplies.filter((r) => r !== d.reply)).slice(0, 3);
      if (distractors.length === 3) {
        commQuestions.push({
          id: `exam_comm_${i}_${Date.now()}`,
          type: "mcq",
          _category: "Giao tiếp",
          _unitTitle: d._unitTitle,
          _mode: d._mode,
          _grade: grade,
          prompt: `Chọn câu đáp lại phù hợp nhất: ${d.speakerA}: "${d.ask}" — ${d.speakerB}: "_____"`,
          options: shuffleArray([d.reply, ...distractors]),
          answer: d.reply,
          explanation: `Trong tình huống hội thoại, câu đáp tự nhiên nhất là: "${d.reply}".`
        });
      }
    });

    const grammarReady = shuffleArray(grammarPool).map((g) => ({
      ...g,
      options: g.type === "mcq" && Array.isArray(g.options) ? shuffleArray(g.options) : g.options
    }));
    const gramAndComm = shuffleArray([...grammarReady, ...commQuestions]);

    // 4. Sentence Ordering (15%)
    const orderQuestions = [];
    shuffleArray(vocabPool).forEach((v, i) => {
      if (!v.example) return;
      const tokens = v.example.replace(/[.,?!;:"“”‘’]/g, "").split(/\s+/).filter(Boolean);
      if (tokens.length >= 3 && tokens.length <= 11) {
        let shuffledToks = shuffleArray(tokens.map((t, ti) => ({ id: ti, text: t })));
        if (shuffledToks.map((x) => x.text).join(" ") === tokens.join(" ")) {
          shuffledToks = [...shuffledToks.slice(1), shuffledToks[0]];
        }
        orderQuestions.push({
          id: `exam_ord_${i}_${Date.now()}`,
          type: "order",
          _category: "Sắp xếp câu",
          _unitTitle: v._unitTitle,
          _mode: v._mode,
          _grade: grade,
          prompt: `Sắp xếp các từ thành câu hoàn chỉnh (Nghĩa: "${v.exampleVi || v.meaning}"):`,
          tokens: shuffledToks,
          answer: v.example,
          explanation: `Câu đúng: "${v.example}" (${v.exampleVi || ""}).`
        });
      }
    });

    const qPronTarget = Math.round(targetCount * 0.2);
    const qVocabTarget = Math.round(targetCount * 0.3);
    const qGramTarget = Math.round(targetCount * 0.35);
    const qOrderTarget = Math.max(1, targetCount - qPronTarget - qVocabTarget - qGramTarget);

    const pickPron = pronQuestions.slice(0, qPronTarget);
    const pickVocab = vocabQuestions.slice(0, qVocabTarget);
    const pickGram = gramAndComm.slice(0, qGramTarget);
    const pickOrder = orderQuestions.slice(0, qOrderTarget);

    let chosen = [...pickPron, ...pickVocab, ...pickGram, ...pickOrder];

    // Top up to targetCount if any bucket ran short
    if (chosen.length < targetCount) {
      const usedIds = new Set(chosen.map((c) => c.id));
      const extras = shuffleArray([
        ...gramAndComm,
        ...vocabQuestions,
        ...pronQuestions,
        ...orderQuestions
      ]).filter((x) => !usedIds.has(x.id));
      chosen = [...chosen, ...extras.slice(0, targetCount - chosen.length)];
    }

    return chosen.slice(0, targetCount);
  }

  function startExamSession() {
    const grade = Number(els.examGradeSelect.value) || 1;
    const modeChoice = els.examModeSelect.value || "both";
    const examTypeVal = els.examTypeSelect.value || "15";
    const isUnlimited = examTypeVal === "unlimited";
    const durationMin = examTypeVal === "45" ? 45 : examTypeVal === "15" ? 15 : 0;
    const targetCount = examTypeVal === "45" ? 40 : 20;

    const checkedBoxes = Array.from(
      els.examUnitsChecklist.querySelectorAll('input[type="checkbox"]:checked')
    );
    const selectedUnitIds = checkedBoxes.map((cb) => cb.value);

    if (!selectedUnitIds.length) {
      alert("⚠️ Bạn hãy tích chọn ít nhất 1 Unit để tạo đề kiểm tra nhé!");
      return;
    }

    const chosen = generateBalancedExamQuestions(grade, modeChoice, selectedUnitIds, targetCount);
    if (!chosen.length) {
      alert("⚠️ Không tìm thấy câu hỏi nào trong các Unit đã chọn!");
      return;
    }

    const scopeLabel =
      selectedUnitIds.length >= els.examUnitsChecklist.querySelectorAll('input[type="checkbox"]').length
        ? `Lớp ${grade} (Tất cả Unit)`
        : `Lớp ${grade} (${selectedUnitIds.length} Unit)`;

    const typeLabel =
      examTypeVal === "45"
        ? "Đề 45p (40 câu)"
        : examTypeVal === "15"
        ? "Đề 15p (20 câu)"
        : "Luyện tập (20 câu)";

    examSession = {
      questions: chosen,
      answers: {},
      flagged: {},
      startedAtMs: Date.now(),
      durationSec: durationMin * 60,
      remainingSec: durationMin * 60,
      isUnlimited,
      typeLabel,
      scopeLabel,
      submitted: false
    };

    els.examSetupBox.classList.add("hidden");
    els.examResultBox.classList.add("hidden");
    els.examRunBox.classList.remove("hidden");
    els.examAnsweredText.textContent = `0/${chosen.length}`;
    if (els.examClockWrap) els.examClockWrap.classList.remove("urgent");
    els.examTimerClock.textContent = isUnlimited ? "∞ Không giới hạn" : formatCountdown(examSession.remainingSec);

    // Render Question Palette
    if (els.examPalette) {
      els.examPalette.innerHTML = "";
      chosen.forEach((_q, idx) => {
        const pBtn = document.createElement("button");
        pBtn.type = "button";
        pBtn.className = "exam-palette-btn";
        pBtn.id = `examPal_${idx}`;
        pBtn.textContent = String(idx + 1);
        pBtn.addEventListener("click", () => {
          const targetEl = document.getElementById(`examQ_${idx}`);
          if (targetEl && targetEl.scrollIntoView) {
            targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        });
        els.examPalette.appendChild(pBtn);
      });
    }

    const refreshPaletteAndCount = (idx) => {
      const val = String(examSession.answers[idx] || "").trim();
      const pal = document.getElementById(`examPal_${idx}`);
      if (pal) {
        pal.classList.toggle("answered", val !== "");
        pal.classList.toggle("flagged", Boolean(examSession.flagged[idx]));
      }
      const count = Object.values(examSession.answers).filter((v) => String(v || "").trim() !== "").length;
      els.examAnsweredText.textContent = `${count}/${chosen.length}`;
    };

    els.examQuestionsList.innerHTML = "";
    chosen.forEach((q, idx) => {
      const card = document.createElement("div");
      card.className = "question-card";
      card.id = `examQ_${idx}`;
      card.innerHTML = `
        <div class="question-meta">
          <span>Câu ${idx + 1}/${chosen.length} • ${escapeHtml(q._category || "Tổng hợp")}</span>
          <div style="display:flex; align-items:center; gap:6px;">
            <span>${escapeHtml(q._unitTitle)}</span>
            <button type="button" class="btn-flag-q">🚩 Xem lại</button>
          </div>
        </div>
        <div class="question-prompt">${escapeHtml(q.prompt)}</div>
        <div class="question-body"></div>
      `;

      const flagBtn = card.querySelector(".btn-flag-q");
      flagBtn.addEventListener("click", () => {
        if (examSession.submitted) return;
        examSession.flagged[idx] = !examSession.flagged[idx];
        flagBtn.classList.toggle("active", Boolean(examSession.flagged[idx]));
        refreshPaletteAndCount(idx);
      });

      const bodyEl = card.querySelector(".question-body");

      if (q.type === "mcq") {
        const grid = document.createElement("div");
        grid.className = "options-grid";
        const labels = ["A", "B", "C", "D"];
        (q.options || []).forEach((optText, optIdx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "option-btn";
          if (q.optionHtmls && q.optionHtmls[optIdx]) {
            btn.innerHTML = `<strong>${labels[optIdx] || ""}.</strong> ${q.optionHtmls[optIdx]}`;
          } else {
            btn.textContent = `${labels[optIdx] ? labels[optIdx] + ". " : ""}${optText}`;
          }
          btn.addEventListener("click", () => {
            if (examSession.submitted) return;
            grid.querySelectorAll(".option-btn").forEach((b) => b.classList.remove("selected-correct"));
            btn.classList.add("selected-correct");
            examSession.answers[idx] = optText;
            refreshPaletteAndCount(idx);
          });
          grid.appendChild(btn);
        });
        bodyEl.appendChild(grid);
      } else if (q.type === "order") {
        let bank = [...(q.tokens || [])];
        let selected = [];
        const ansZone = document.createElement("div");
        ansZone.className = "sb-answer-zone";
        const bankZone = document.createElement("div");
        bankZone.className = "sb-bank-zone";

        const renderOrderZones = () => {
          ansZone.innerHTML = "";
          bankZone.innerHTML = "";
          if (!selected.length) {
            ansZone.innerHTML = '<span class="sb-placeholder">Chạm các từ bên dưới để ghép câu...</span>';
          } else {
            selected.forEach((tok) => {
              const chip = document.createElement("button");
              chip.type = "button";
              chip.className = "sb-chip in-answer";
              chip.textContent = tok.text;
              chip.addEventListener("click", () => {
                if (examSession.submitted) return;
                selected = selected.filter((x) => x.id !== tok.id);
                bank.push(tok);
                examSession.answers[idx] = selected.map((x) => x.text).join(" ");
                renderOrderZones();
                refreshPaletteAndCount(idx);
              });
              ansZone.appendChild(chip);
            });
          }
          bank.forEach((tok) => {
            const chip = document.createElement("button");
            chip.type = "button";
            chip.className = "sb-chip";
            chip.textContent = tok.text;
            chip.addEventListener("click", () => {
              if (examSession.submitted) return;
              bank = bank.filter((x) => x.id !== tok.id);
              selected.push(tok);
              examSession.answers[idx] = selected.map((x) => x.text).join(" ");
              renderOrderZones();
              refreshPaletteAndCount(idx);
            });
            bankZone.appendChild(chip);
          });
        };

        renderOrderZones();
        bodyEl.appendChild(ansZone);
        bodyEl.appendChild(bankZone);
      } else {
        const input = document.createElement("input");
        input.type = "text";
        input.className = "fill-input";
        input.placeholder = "Nhập đáp án của bạn...";
        input.autocomplete = "off";
        input.addEventListener("input", () => {
          if (examSession.submitted) return;
          examSession.answers[idx] = input.value;
          refreshPaletteAndCount(idx);
        });
        bodyEl.appendChild(input);
      }

      els.examQuestionsList.appendChild(card);
    });

    stopExamTimer();
    if (!isUnlimited) {
      examTimerId = setInterval(() => {
        if (!examSession || examSession.submitted) return;
        examSession.remainingSec -= 1;
        els.examTimerClock.textContent = formatCountdown(examSession.remainingSec);
        if (examSession.remainingSec <= 120 && els.examClockWrap) {
          els.examClockWrap.classList.add("urgent");
        }
        if (examSession.remainingSec <= 0) {
          submitExamSession(true);
        }
      }, 1000);
    }
  }

  function submitExamSession(autoSubmitted) {
    if (!examSession || examSession.submitted) return;

    const { questions, answers, startedAtMs, typeLabel, scopeLabel } = examSession;
    if (!autoSubmitted) {
      const answeredCount = Object.values(answers).filter((v) => String(v || "").trim() !== "").length;
      const unanswered = questions.length - answeredCount;
      if (unanswered > 0) {
        const ok = window.confirm(
          `Bạn vẫn còn ${unanswered} câu chưa làm xong. Bạn có chắc chắn muốn nộp bài ngay không?`
        );
        if (!ok) return;
      }
    }

    examSession.submitted = true;
    stopExamTimer();

    let correctCount = 0;
    const reviewItems = [];

    questions.forEach((q, idx) => {
      const userAns = String(answers[idx] || "").trim();
      let isCorrect = false;
      if (userAns !== "") {
        if (q.type === "order") {
          isCorrect = normalizeEnglishSentence(userAns) === normalizeEnglishSentence(q.answer);
        } else {
          isCorrect = isAnswerCorrect(q, userAns);
        }
        recordDailyAnswer(isCorrect);
      }
      if (isCorrect) correctCount++;

      reviewItems.push({
        index: idx + 1,
        category: q._category || "Tổng hợp",
        prompt: q.prompt,
        userAns: userAns || "(Bỏ trống)",
        correctAnswer: q.answer,
        speakText: q.answer,
        isCorrect,
        explanation: q.explanation || "",
        mistakeObj: {
          id: q.id,
          type: q.type === "order" ? "fill" : q.type,
          prompt: q.prompt,
          options: q.options || null,
          answer: q.answer,
          acceptableAnswers: q.acceptableAnswers || null,
          explanation: q.explanation,
          grade: q._grade,
          mode: q._mode,
          unitTitle: q._unitTitle
        }
      });
    });

    const total = questions.length;
    const score10Num = Math.round(((correctCount / total) * 10) * 10) / 10;
    const score10 = score10Num.toFixed(1);
    const spentSec = Math.round((Date.now() - (startedAtMs || Date.now())) / 1000);

    let bonusStars = 0;
    if (score10Num >= 8.0) bonusStars = 10;
    else if (score10Num >= 5.0) bonusStars = 5;

    saveSubmissionToHistory({
      typeLabel,
      scopeLabel,
      score10,
      correct: correctCount,
      total,
      addedExamStars: bonusStars,
      displayStars: bonusStars
    });

    els.examRunBox.classList.add("hidden");
    els.examResultBox.classList.remove("hidden");

    renderDetailedResultView(els.examResultBox, {
      bannerTitle: autoSubmitted ? "⏰ Hết giờ — Hệ thống đã tự động nộp bài!" : `📝 Kết Quả ${typeLabel} (${scopeLabel})`,
      reviewItems,
      correctCount,
      total,
      spentSec,
      bonusStars,
      onRetry: () => {
        els.examResultBox.classList.add("hidden");
        els.examSetupBox.classList.remove("hidden");
        renderExamHistory();
      },
      onHome: closeExamView
    });
  }

  // Family Reward Shop Modal
  let editingRewardId = null;

  function openRewardShop() {
    if (!els.rewardShopModal) return;
    editingRewardId = null;
    resetRewardForm();
    renderRewardShop();
    els.rewardShopModal.classList.remove("hidden");
  }

  function closeRewardShop() {
    if (!els.rewardShopModal) return;
    els.rewardShopModal.classList.add("hidden");
  }

  function resetRewardForm() {
    editingRewardId = null;
    if (els.rewardFormTitle) els.rewardFormTitle.textContent = "➕ Phụ huynh thêm phần thưởng mới";
    if (els.rewardNameInput) els.rewardNameInput.value = "";
    if (els.rewardCostInput) els.rewardCostInput.value = "";
    if (els.saveRewardItemBtn) els.saveRewardItemBtn.textContent = "💾 Lưu quà";
    if (els.cancelRewardEditBtn) els.cancelRewardEditBtn.classList.add("hidden");
  }

  function renderRewardShop() {
    const data = getRewardsData();
    const available = getAvailableStars();
    if (els.rewardAvailableStars) {
      els.rewardAvailableStars.textContent = String(available);
    }

    if (els.rewardItemsList) {
      els.rewardItemsList.innerHTML = "";
      if (!data.items.length) {
        els.rewardItemsList.innerHTML = '<div class="empty-state">Chưa có phần thưởng nào. Phụ huynh hãy thêm ở bên dưới nhé!</div>';
      } else {
        data.items.forEach((item) => {
          const canAfford = available >= item.cost;
          const card = document.createElement("div");
          card.className = "reward-item-card";
          card.innerHTML = `
            <div>
              <div class="reward-item-title">${escapeHtml(item.title)}</div>
              <span class="reward-item-cost">⭐ ${item.cost} sao</span>
            </div>
            <div class="reward-item-actions">
              <button type="button" class="btn-primary btn-redeem-reward" ${canAfford ? "" : "disabled"}>
                ${canAfford ? "🎁 Đổi quà này" : `Thiếu ${item.cost - available} ⭐`}
              </button>
              <button type="button" class="btn-mini btn-edit-reward" title="Sửa phần thưởng">✏️ Sửa</button>
              <button type="button" class="btn-mini btn-del-reward" title="Xóa phần thưởng">🗑️</button>
            </div>
          `;

          card.querySelector(".btn-redeem-reward").addEventListener("click", () => {
            if (getAvailableStars() < item.cost) return;
            const ok = window.confirm(`Con muốn dùng ${item.cost} ⭐ để đổi phần thưởng "${item.title}" nhé?`);
            if (!ok) return;
            const latest = getRewardsData();
            latest.spentStars = (latest.spentStars || 0) + Number(item.cost);
            latest.history.unshift({
              id: `red_${Date.now()}`,
              title: item.title,
              cost: Number(item.cost),
              redeemedAt: Date.now()
            });
            saveRewardsData(latest);
            renderRewardShop();
            alert(`🎉 Chúc mừng! Con đã đổi thành công "${item.title}". Hãy khoe với ba mẹ để nhận thưởng nhé!`);
          });

          card.querySelector(".btn-edit-reward").addEventListener("click", () => {
            editingRewardId = item.id;
            if (els.rewardFormTitle) els.rewardFormTitle.textContent = "✏️ Sửa phần thưởng";
            if (els.rewardNameInput) els.rewardNameInput.value = item.title;
            if (els.rewardCostInput) els.rewardCostInput.value = String(item.cost);
            if (els.saveRewardItemBtn) els.saveRewardItemBtn.textContent = "💾 Cập nhật";
            if (els.cancelRewardEditBtn) els.cancelRewardEditBtn.classList.remove("hidden");
          });

          card.querySelector(".btn-del-reward").addEventListener("click", () => {
            const ok = window.confirm(`Xóa phần thưởng "${item.title}" khỏi danh sách?`);
            if (!ok) return;
            const latest = getRewardsData();
            latest.items = latest.items.filter((x) => x.id !== item.id);
            saveRewardsData(latest);
            renderRewardShop();
          });

          els.rewardItemsList.appendChild(card);
        });
      }
    }

    if (els.rewardHistoryList) {
      if (!data.history.length) {
        els.rewardHistoryList.innerHTML = '<div class="empty-state">Chưa có lịch sử đổi quà.</div>';
      } else {
        els.rewardHistoryList.innerHTML = data.history
          .slice(0, 20)
          .map((h) => {
            const dt = new Date(h.redeemedAt || Date.now());
            const timeStr = `${String(dt.getDate()).padStart(2, "0")}/${String(dt.getMonth() + 1).padStart(2, "0")}/${dt.getFullYear()} ${String(dt.getHours()).padStart(2, "0")}:${String(dt.getMinutes()).padStart(2, "0")}`;
            return `
              <div class="reward-history-item">
                <div><strong>${escapeHtml(h.title)}</strong> <span style="color:#64748b;">(${timeStr})</span></div>
                <strong style="color:#be185d;">-${h.cost} ⭐</strong>
              </div>
            `;
          })
          .join("");
      }
    }
  }

  function saveRewardFormItem() {
    const title = (els.rewardNameInput && els.rewardNameInput.value.trim()) || "";
    const cost = Number(els.rewardCostInput && els.rewardCostInput.value);
    if (!title || !cost || cost < 1) {
      alert("⚠️ Vui lòng nhập tên phần thưởng và số sao hợp lệ (>= 1).");
      return;
    }
    const data = getRewardsData();
    if (editingRewardId) {
      const target = data.items.find((x) => x.id === editingRewardId);
      if (target) {
        target.title = title;
        target.cost = Math.round(cost);
      }
    } else {
      data.items.push({
        id: `rew_${Date.now()}`,
        title,
        cost: Math.round(cost)
      });
    }
    saveRewardsData(data);
    resetRewardForm();
    renderRewardShop();
  }

  // Step 5: Chat-style Role-play Conversation
  const rpState = {
    dialogueIdx: 0,
    mode: "listen", // "listen" | "roleA" | "roleB"
    showVi: true,
    challenge: false,
    activeTurn: -1,
    isRunning: false,
    turnResults: {}, // { [turnIdx]: { passed, wordsHtml, feedback } }
    timerId: null
  };

  function stopRoleplaySession() {
    rpState.isRunning = false;
    rpState.activeTurn = -1;
    if (rpState.timerId) {
      clearTimeout(rpState.timerId);
      rpState.timerId = null;
    }
    if (activeRecognitionSession) {
      activeRecognitionSession.abortSilently();
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function playTingSound() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.36);
    } catch (e) {
      // ignore audio context errors
    }
  }

  function speakRoleplayLine(text, onDone) {
    if (!isSpeechSupported()) {
      rpState.timerId = setTimeout(() => {
        if (onDone) onDone();
      }, 1200);
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = getPreferredSpeechRate();
    const voice = pickEnUSVoice();
    if (voice) utter.voice = voice;

    let called = false;
    const finish = () => {
      if (called) return;
      called = true;
      if (onDone) onDone();
    };
    utter.onend = finish;
    utter.onerror = finish;
    window.speechSynthesis.speak(utter);
  }

  function scoreRoleplayTurn(targetSentence, spokenText) {
    const rawWords = String(targetSentence || "").trim().split(/\s+/).filter(Boolean);
    const spokenWords = cleanSpeechText(spokenText).split(/\s+/).filter(Boolean);

    let matchedCount = 0;
    const wordsHtml = rawWords
      .map((raw) => {
        const cleanW = cleanSpeechText(raw);
        if (!cleanW) return escapeHtml(raw);
        const isMatched = spokenWords.some((sw) => {
          if (sw === cleanW) return true;
          if (cleanW.length >= 3 && levenshteinDistance(cleanW, sw) <= 1) return true;
          return false;
        });
        if (isMatched) {
          matchedCount++;
          return `<span class="rp-word-ok">${escapeHtml(raw)}</span>`;
        }
        return `<span class="rp-word-miss">${escapeHtml(raw)}</span>`;
      })
      .join(" ");

    const pct = rawWords.length ? Math.round((matchedCount / rawWords.length) * 100) : 0;
    return {
      passed: pct >= 70,
      pct,
      wordsHtml
    };
  }

  function maskChallengeText(sentence) {
    const tokens = String(sentence || "").trim().split(/\s+/).filter(Boolean);
    return tokens
      .map((tok, i) => {
        const clean = tok.replace(/[^a-zA-Z0-9']/g, "");
        if (clean.length >= 4 && i % 2 === 1) {
          const punct = tok.slice(clean.length);
          return `<span class="rp-blank-word" title="Từ khóa bị che">${clean[0]}___</span>${escapeHtml(punct)}`;
        }
        return escapeHtml(tok);
      })
      .join(" ");
  }

  function awardRoleplayStars(unit, dlgIdx) {
    const key = `${state.grade}_${state.mode}_${unit.id}_dlg_${dlgIdx}`;
    const rpMap = readJSON(STORAGE_KEYS.ROLEPLAY, {});
    const isFirstTime = !rpMap[key];
    if (isFirstTime) {
      rpMap[key] = { stars: 3, completedAt: Date.now() };
      writeJSON(STORAGE_KEYS.ROLEPLAY, rpMap);
      updateHeaderStats();
    }
    return isFirstTime;
  }

  function renderRoleplay(unit) {
    stopRoleplaySession();
    if (!els.roleplayChatArea) return;

    const dialogues = unit && Array.isArray(unit.dialogues) ? unit.dialogues : [];
    if (els.roleplaySelect) {
      els.roleplaySelect.innerHTML = "";
      if (dialogues.length > 1) {
        dialogues.forEach((d, idx) => {
          const opt = document.createElement("option");
          opt.value = String(idx);
          opt.textContent = d.title || `Hội thoại ${idx + 1}`;
          els.roleplaySelect.appendChild(opt);
        });
        rpState.dialogueIdx = Math.min(rpState.dialogueIdx, dialogues.length - 1);
        els.roleplaySelect.value = String(rpState.dialogueIdx);
        els.roleplaySelect.classList.remove("hidden");
      } else {
        rpState.dialogueIdx = 0;
        els.roleplaySelect.classList.add("hidden");
      }
    }

    if (!dialogues.length) {
      if (els.roleplayStatusBanner) els.roleplayStatusBanner.classList.add("hidden");
      els.roleplayChatArea.innerHTML = `
        <div class="empty-state">
          <h3>🗣️ Đang cập nhật hội thoại cho bài này</h3>
          <p>Hiện tại các Unit 1, Unit 2 và Unit 3 của cả 9 lớp đã có sẵn hội thoại đóng vai chuẩn Global Success. Con hãy chọn Unit 1–3 để luyện nói ngay nhé!</p>
        </div>
      `;
      return;
    }

    rpState.turnResults = {};
    drawRoleplayChat(unit, dialogues[rpState.dialogueIdx]);
  }

  function drawRoleplayChat(unit, dlg) {
    if (!els.roleplayChatArea || !dlg) return;
    const turns = dlg.turns || [];
    const studentRole = rpState.mode === "roleA" ? "A" : rpState.mode === "roleB" ? "B" : null;

    if (els.roleplayStatusBanner) {
      els.roleplayStatusBanner.classList.remove("hidden");
      if (!rpState.isRunning) {
        if (rpState.mode === "listen") {
          els.roleplayStatusBanner.innerHTML = `🎧 <strong>${escapeHtml(dlg.title || "Hội thoại")}:</strong> Bấm nút <strong>🔊 Bắt đầu nghe</strong> để máy đọc mẫu toàn bộ đoạn hội thoại.`;
        } else {
          els.roleplayStatusBanner.innerHTML = `🎭 <strong>Đóng vai Nhân vật ${studentRole}:</strong> Hoàn thành toàn bộ hội thoại để nhận thưởng <strong>+3 ⭐</strong>!`;
        }
      }
    }

    els.roleplayChatArea.innerHTML = "";

    // Start CTA if not running yet
    if (!rpState.isRunning && rpState.activeTurn === -1) {
      const startWrap = document.createElement("div");
      startWrap.style.cssText = "display:flex; justify-content:center; margin-bottom:4px;";
      const startBtn = document.createElement("button");
      startBtn.type = "button";
      startBtn.className = "btn-primary";
      startBtn.textContent = rpState.mode === "listen" ? "▶️ Bắt đầu nghe hội thoại" : `🎙️ Bắt đầu đóng vai Nhân vật ${studentRole}`;
      startBtn.addEventListener("click", () => startRoleplayRun(unit, dlg));
      startWrap.appendChild(startBtn);
      els.roleplayChatArea.appendChild(startWrap);
    }

    turns.forEach((turn, idx) => {
      const isActive = rpState.isRunning && rpState.activeTurn === idx;
      const result = rpState.turnResults[idx];
      const isStudentTurn = studentRole && turn.role === studentRole;
      const avatar = turn.role === "A" ? "🧑‍🎓" : "👧";

      const row = document.createElement("div");
      row.className = `rp-turn-row role-${turn.role}${isActive ? " active-turn" : ""}${result && result.passed ? " passed-turn" : ""}`;
      row.id = `rpTurnRow_${idx}`;

      let enHtml = escapeHtml(turn.en);
      if (result && result.wordsHtml) {
        enHtml = result.wordsHtml;
      } else if (rpState.challenge && isStudentTurn && !(result && result.passed)) {
        enHtml = maskChallengeText(turn.en);
      }

      const isBotSpeaking = isActive && (!studentRole || !isStudentTurn);

      row.innerHTML = `
        <div class="rp-avatar" aria-hidden="true">${avatar}</div>
        <div class="rp-bubble">
          <div class="rp-speaker-head">
            <span class="rp-speaker-name">${escapeHtml(turn.speaker)} (Vai ${turn.role})</span>
            ${isBotSpeaking ? '<span class="rp-bot-wave">🔊 Đang nói...</span>' : ""}
          </div>
          <div class="rp-en-line">${enHtml}</div>
          ${turn.ipa ? `<div class="rp-ipa-line">${escapeHtml(turn.ipa)}</div>` : ""}
          ${rpState.showVi && turn.vi ? `<div class="rp-vi-line">${escapeHtml(turn.vi)}</div>` : ""}
          <div class="rp-controls-slot"></div>
        </div>
      `;

      const slot = row.querySelector(".rp-controls-slot");
      if (isActive && isStudentTurn) {
        const ctrlRow = document.createElement("div");
        ctrlRow.className = "rp-controls-row";

        const micBtn = document.createElement("button");
        micBtn.type = "button";
        micBtn.className = "btn-speak mic";
        micBtn.textContent = "🎙️ Bấm để nói";

        const sampleBtn = document.createElement("button");
        sampleBtn.type = "button";
        sampleBtn.className = "btn-mini";
        sampleBtn.textContent = "🔊 Nghe mẫu trước";
        sampleBtn.addEventListener("click", () => {
          speakText(turn.en, getPreferredSpeechRate());
        });

        const skipBtn = document.createElement("button");
        skipBtn.type = "button";
        skipBtn.className = "btn-mini";
        skipBtn.textContent = "⏭️ Bỏ qua câu này";
        skipBtn.addEventListener("click", () => {
          if (activeRecognitionSession) activeRecognitionSession.abortSilently();
          rpState.turnResults[idx] = { passed: true, feedback: "Đã bỏ qua câu này." };
          advanceRoleplayTurn(unit, dlg, idx + 1);
        });

        const fbDiv = document.createElement("div");
        fbDiv.className = "rp-mic-feedback hidden";

        if (result && result.feedback) {
          fbDiv.textContent = result.feedback;
          fbDiv.classList.remove("hidden");
        }

        const triggerMic = () => {
          runRoleplayMicForTurn(turn, idx, micBtn, fbDiv, unit, dlg);
        };
        micBtn.addEventListener("click", triggerMic);

        ctrlRow.appendChild(micBtn);
        ctrlRow.appendChild(sampleBtn);
        ctrlRow.appendChild(skipBtn);
        slot.appendChild(ctrlRow);
        slot.appendChild(fbDiv);

        // Auto-activate mic when entering student's turn if no attempt yet
        if (!result) {
          setTimeout(() => {
            if (rpState.isRunning && rpState.activeTurn === idx && document.body.contains(micBtn)) {
              triggerMic();
            }
          }, 250);
        }
      } else if (!isActive) {
        const miniPlay = document.createElement("button");
        miniPlay.type = "button";
        miniPlay.className = "btn-mini";
        miniPlay.style.marginTop = "6px";
        miniPlay.textContent = "🔊 Nghe lại câu";
        miniPlay.addEventListener("click", () => speakText(turn.en, getPreferredSpeechRate()));
        slot.appendChild(miniPlay);
      }

      els.roleplayChatArea.appendChild(row);
    });

    if (rpState.activeTurn >= 0) {
      const activeEl = document.getElementById(`rpTurnRow_${rpState.activeTurn}`);
      if (activeEl && activeEl.scrollIntoView) {
        activeEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }

  function runRoleplayMicForTurn(turn, idx, micBtn, fbDiv, unit, dlg) {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor || !isMicContextAllowed()) {
      fbDiv.textContent = !Ctor
        ? "⚠️ Trình duyệt chưa hỗ trợ Micro. Hãy dùng Chrome/Edge hoặc bấm 'Bỏ qua câu này'."
        : "⚠️ Trình duyệt chặn Micro trên file://. Hãy chạy qua localhost/HTTPS hoặc bấm 'Bỏ qua câu này'.";
      fbDiv.classList.remove("hidden");
      return;
    }

    if (activeRecognitionSession && activeRecognitionSession.btnEl === micBtn) {
      activeRecognitionSession.stopByUser();
      return;
    }
    if (activeRecognitionSession) activeRecognitionSession.abortSilently();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();

    const recognition = new Ctor();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.maxAlternatives = 3;

    micBtn.classList.add("listening");
    micBtn.textContent = "🔴 Đang nghe... Hãy đọc câu này!";
    fbDiv.textContent = "🔴 Đang nghe... Hãy đọc to câu thoại nhé!";
    fbDiv.classList.remove("hidden");

    let finished = false;
    let aborted = false;
    let lastInterim = "";

    const resetMic = () => {
      micBtn.classList.remove("listening");
      micBtn.textContent = "🎙️ Đọc lại";
      if (activeRecognitionSession && activeRecognitionSession.btnEl === micBtn) {
        activeRecognitionSession = null;
      }
    };

    const handleTranscript = (transcript) => {
      const evalRes = scoreRoleplayTurn(turn.en, transcript);
      recordDailyAnswer(evalRes.passed);
      if (evalRes.passed) {
        playTingSound();
        rpState.turnResults[idx] = {
          passed: true,
          wordsHtml: evalRes.wordsHtml,
          feedback: `✅ Chuẩn xác (${evalRes.pct}%)! Đang chuyển lượt...`
        };
        drawRoleplayChat(unit, dlg);
        rpState.timerId = setTimeout(() => {
          advanceRoleplayTurn(unit, dlg, idx + 1);
        }, 900);
      } else {
        rpState.turnResults[idx] = {
          passed: false,
          wordsHtml: evalRes.wordsHtml,
          feedback: `💡 Khớp ${evalRes.pct}% (cần >= 70%). Các từ màu đỏ bị thiếu/sai — bấm '🎙️ Đọc lại' hoặc 'Bỏ qua câu này' nhé!`
        };
        drawRoleplayChat(unit, dlg);
      }
    };

    activeRecognitionSession = {
      btnEl: micBtn,
      stopByUser: () => { try { recognition.stop(); } catch (e) { finished = true; resetMic(); } },
      abortSilently: () => { aborted = true; finished = true; resetMic(); try { recognition.abort(); } catch (e) {} }
    };

    recognition.onresult = (event) => {
      if (aborted || !event.results || !event.results.length) return;
      const live = Array.from(event.results).map((r) => r[0].transcript).join(" ").trim();
      if (live) lastInterim = live;
      const last = event.results[event.results.length - 1];
      if (!last.isFinal) {
        fbDiv.textContent = `🎙️ Đang nhận diện: "${live}"`;
        return;
      }
      finished = true;
      resetMic();
      handleTranscript(live);
    };

    recognition.onerror = (event) => {
      if (aborted) return;
      finished = true;
      resetMic();
      if (event.error === "aborted" && lastInterim) {
        handleTranscript(lastInterim);
        return;
      }
      fbDiv.textContent = getMicErrorMessage(event.error);
      fbDiv.classList.remove("hidden");
    };

    recognition.onend = () => {
      if (aborted || finished) return;
      finished = true;
      resetMic();
      if (lastInterim) {
        handleTranscript(lastInterim);
      } else {
        fbDiv.textContent = "⚠️ Chưa nghe thấy giọng nói. Bấm '🎙️ Đọc lại' nhé!";
      }
    };

    try {
      recognition.start();
    } catch (err) {
      finished = true;
      resetMic();
    }
  }

  function startRoleplayRun(unit, dlg) {
    stopRoleplaySession();
    rpState.isRunning = true;
    rpState.turnResults = {};
    advanceRoleplayTurn(unit, dlg, 0);
  }

  function advanceRoleplayTurn(unit, dlg, nextIdx) {
    const turns = dlg.turns || [];
    if (!rpState.isRunning) return;

    if (nextIdx >= turns.length) {
      rpState.isRunning = false;
      rpState.activeTurn = -1;
      drawRoleplayChat(unit, dlg);
      if (els.roleplayStatusBanner) {
        if (rpState.mode === "roleA" || rpState.mode === "roleB") {
          const gotBonus = awardRoleplayStars(unit, rpState.dialogueIdx);
          els.roleplayStatusBanner.innerHTML = gotBonus
            ? "🎉 <strong>Hoàn thành xuất sắc đoạn hội thoại!</strong> Con được thưởng thêm <strong>+3 ⭐</strong> vào tổng điểm!"
            : "🎉 <strong>Hoàn thành đoạn hội thoại!</strong> (Đã nhận +3 ⭐ cho bài này trước đó).";
        } else {
          els.roleplayStatusBanner.innerHTML = "✅ <strong>Đã nghe xong toàn bộ đoạn hội thoại!</strong> Hãy thử chuyển sang <strong>Đóng vai A</strong> hoặc <strong>Đóng vai B</strong> nhé!";
        }
      }
      return;
    }

    rpState.activeTurn = nextIdx;
    drawRoleplayChat(unit, dlg);

    const turn = turns[nextIdx];
    const studentRole = rpState.mode === "roleA" ? "A" : rpState.mode === "roleB" ? "B" : null;
    const isBotTurn = !studentRole || turn.role !== studentRole;

    if (isBotTurn) {
      speakRoleplayLine(turn.en, () => {
        if (!rpState.isRunning || rpState.activeTurn !== nextIdx) return;
        rpState.timerId = setTimeout(() => {
          advanceRoleplayTurn(unit, dlg, nextIdx + 1);
        }, 800);
      });
    }
  }

  // Interactive 44-Sound IPA Chart & Grade 10 Pronunciation Quiz
  function formatIpaHighlightedWord(word, highlight) {
    const w = String(word || "");
    const h = String(highlight || "");
    if (!h) return escapeHtml(w);
    const idx = w.toLowerCase().indexOf(h.toLowerCase());
    if (idx === -1) return escapeHtml(w);
    const before = escapeHtml(w.slice(0, idx));
    const mid = escapeHtml(w.slice(idx, idx + h.length));
    const after = escapeHtml(w.slice(idx + h.length));
    return `${before}<span class="ipa-hl">${mid}</span>${after}`;
  }

  function formatQuizUnderlinedWord(word, underline) {
    const w = String(word || "");
    const u = String(underline || "");
    if (!u) return escapeHtml(w);
    const idx = w.toLowerCase().lastIndexOf(u.toLowerCase());
    if (idx === -1) return escapeHtml(w);
    const before = escapeHtml(w.slice(0, idx));
    const mid = escapeHtml(w.slice(idx, idx + u.length));
    const after = escapeHtml(w.slice(idx + u.length));
    return `${before}<span class="ipa-underline">${mid}</span>${after}`;
  }

  function renderIpaChart() {
    if (!els.ipaChartContainer) return;
    const ipaData = window.ENGLISH_IPA;
    if (!ipaData) {
      els.ipaChartContainer.innerHTML = '<div class="empty-state">Chưa nạp được dữ liệu Bảng IPA.</div>';
      return;
    }

    const groups = [
      {
        title: "1. Nguyên âm đơn (Monophthongs - 12 âm)",
        items: ipaData.monophthongs || [],
        tileClass: () => "vowel-mono",
        legendHtml: ""
      },
      {
        title: "2. Nguyên âm đôi (Diphthongs - 8 âm)",
        items: ipaData.diphthongs || [],
        tileClass: () => "vowel-diph",
        legendHtml: ""
      },
      {
        title: "3. Phụ âm (Consonants - 24 âm)",
        items: ipaData.consonants || [],
        tileClass: (item) => (item.voicing === "voiceless" ? "cons-voiceless" : "cons-voiced"),
        legendHtml: `
          <div class="ipa-legend">
            <span class="ipa-legend-pill voiceless">Vô thanh (Không rung cổ họng)</span>
            <span class="ipa-legend-pill voiced">Hữu thanh (Rung cổ họng)</span>
          </div>
        `
      }
    ];

    els.ipaChartContainer.innerHTML = "";
    groups.forEach((grp) => {
      const card = document.createElement("div");
      card.className = "ipa-group-card";
      card.innerHTML = `
        <div class="ipa-group-head">
          <h3 class="ipa-group-title">${escapeHtml(grp.title)}</h3>
          ${grp.legendHtml}
        </div>
        <div class="ipa-grid"></div>
      `;
      const grid = card.querySelector(".ipa-grid");
      grp.items.forEach((sound) => {
        const tile = document.createElement("button");
        tile.type = "button";
        tile.className = `ipa-tile ${grp.tileClass(sound)}`;
        tile.innerHTML = `
          <span class="ipa-symbol">${escapeHtml(sound.symbol)}</span>
          <span class="ipa-sample-word">${escapeHtml(sound.soundWord)}</span>
        `;
        tile.addEventListener("click", () => openIpaDetailModal(sound));
        grid.appendChild(tile);
      });
      els.ipaChartContainer.appendChild(card);
    });
  }

  function openIpaDetailModal(sound) {
    if (!els.ipaDetailModal || !els.ipaDetailBody || !sound) return;
    if (els.ipaDetailTitle) {
      els.ipaDetailTitle.textContent = `🔤 Âm ${sound.symbol} — ${sound.type}`;
    }

    els.ipaDetailBody.innerHTML = `
      <div class="ipa-modal-hero">
        <div class="ipa-modal-symbol">${escapeHtml(sound.symbol)}</div>
        <div class="ipa-tip-box">
          <div><strong>Khẩu hình miệng &amp; mẹo đọc:</strong></div>
          <div>${escapeHtml(sound.tip)}</div>
          <div style="margin-top:6px;">
            <button type="button" id="ipaHeroSpeakBtn" class="btn-mini">🔊 Nghe từ mồi "${escapeHtml(sound.soundWord)}"</button>
          </div>
        </div>
      </div>
      <div class="modal-section">
        <h3>📚 3 từ ví dụ quen thuộc</h3>
        <div id="ipaExamplesContainer" style="display:flex; flex-direction:column; gap:10px;"></div>
      </div>
    `;

    const heroSpeak = document.getElementById("ipaHeroSpeakBtn");
    if (heroSpeak) {
      heroSpeak.addEventListener("click", () => speakText(sound.soundWord, getPreferredSpeechRate()));
    }

    const exContainer = document.getElementById("ipaExamplesContainer");
    (sound.examples || []).forEach((ex) => {
      const row = document.createElement("div");
      row.className = "ipa-example-row";
      row.innerHTML = `
        <div class="ipa-example-top">
          <div>
            <span class="ipa-ex-word">${formatIpaHighlightedWord(ex.word, ex.highlight)}</span>
            <span class="vocab-ipa" style="margin-left:6px;">${escapeHtml(ex.ipa)}</span>
            <span style="margin-left:6px; color:#475569; font-weight:600;">• ${escapeHtml(ex.vi)}</span>
          </div>
          <div class="ipa-ex-actions">
            <button type="button" class="btn-mini ipa-play-norm">🔊 Chuẩn</button>
            <button type="button" class="btn-mini ipa-play-slow">🐢 Chậm (0.7x)</button>
            <button type="button" class="btn-mini ipa-mic-try" style="background:#fdf2f8; border-color:#fbcfe8; color:#be185d;">🎙️ Luyện đọc</button>
          </div>
        </div>
        <div class="speak-result hidden"></div>
      `;

      const resEl = row.querySelector(".speak-result");
      const micBtn = row.querySelector(".ipa-mic-try");
      row.querySelector(".ipa-play-norm").addEventListener("click", () => speakText(ex.word, getPreferredSpeechRate(), row));
      row.querySelector(".ipa-play-slow").addEventListener("click", () => speakText(ex.word, 0.7, row));
      micBtn.addEventListener("click", () => startPronunciationCheck(ex.word, micBtn, resEl));
      exContainer.appendChild(row);
    });

    els.ipaDetailModal.classList.remove("hidden");
    speakText(sound.soundWord, getPreferredSpeechRate());
  }

  function closeIpaDetailModal() {
    if (els.ipaDetailModal) els.ipaDetailModal.classList.add("hidden");
  }

  function startIpaQuiz() {
    const ipaData = window.ENGLISH_IPA;
    if (!ipaData || !Array.isArray(ipaData.oddOneOutQuiz) || !els.ipaQuizPanel || !els.ipaQuizList) return;

    const questions = shuffleArray(ipaData.oddOneOutQuiz).slice(0, 10);
    let answered = 0;
    let correctCount = 0;
    els.ipaQuizScore.textContent = `0/${questions.length}`;
    els.ipaQuizList.innerHTML = "";
    els.ipaQuizPanel.classList.remove("hidden");

    questions.forEach((q, idx) => {
      const card = document.createElement("div");
      card.className = "question-card";
      card.innerHTML = `
        <div class="question-meta">
          <span>Câu ${idx + 1}/${questions.length} • Chuẩn đề thi vào Lớp 10</span>
          <span>Tìm từ phát âm khác</span>
        </div>
        <div class="question-prompt">Chọn từ có phần gạch chân phát âm khác với các từ còn lại:</div>
        <div class="options-grid"></div>
        <div class="feedback-box hidden"></div>
      `;

      const grid = card.querySelector(".options-grid");
      const fb = card.querySelector(".feedback-box");
      const labels = ["A", "B", "C", "D"];

      q.options.forEach((opt, optIdx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.innerHTML = `<strong>${labels[optIdx]}.</strong> ${formatQuizUnderlinedWord(opt.word, opt.underline)}`;
        btn.addEventListener("click", () => {
          const isCorrect = optIdx === q.answerIndex;
          answered++;
          if (isCorrect) correctCount++;
          recordDailyAnswer(isCorrect);
          els.ipaQuizScore.textContent = `${correctCount}/${questions.length}`;

          grid.querySelectorAll(".option-btn").forEach((b, bIdx) => {
            b.disabled = true;
            if (bIdx === q.answerIndex) b.classList.add("selected-correct");
          });
          if (!isCorrect) btn.classList.add("selected-wrong");

          const ipaBreakdown = q.options
            .map((o, i) => `<strong>${labels[i]}.</strong> ${escapeHtml(o.word)} (${escapeHtml(o.ipa)})`)
            .join(" • ");
          fb.innerHTML = `
            <div class="feedback-box ${isCorrect ? "correct" : "wrong"}">
              <div><strong>${isCorrect ? "✅ Chính xác!" : `❌ Chưa đúng! Đáp án đúng là ${labels[q.answerIndex]}. ${escapeHtml(q.options[q.answerIndex].word)}`}</strong></div>
              <div style="margin-top:4px;">🔤 Phiên âm: ${ipaBreakdown}</div>
              <div style="margin-top:4px;">💡 <strong>Giải thích:</strong> ${escapeHtml(q.explanation)}</div>
            </div>
          `;
          fb.classList.remove("hidden");
        });
        grid.appendChild(btn);
      });

      els.ipaQuizList.appendChild(card);
    });

    els.ipaQuizPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function bindEvents() {
    if (els.mainTabLessonsBtn) {
      els.mainTabLessonsBtn.addEventListener("click", () => switchMainSection("lessons"));
    }
    if (els.mainTabTopicsBtn) {
      els.mainTabTopicsBtn.addEventListener("click", () => switchMainSection("topics"));
    }
    if (els.mainTabIpaBtn) {
      els.mainTabIpaBtn.addEventListener("click", () => switchMainSection("ipa"));
    }
    if (els.mainTabExamBtn) {
      els.mainTabExamBtn.addEventListener("click", () => switchMainSection("exam"));
    }
    if (els.ipaQuizStartBtn) els.ipaQuizStartBtn.addEventListener("click", startIpaQuiz);
    if (els.ipaQuizRestartBtn) els.ipaQuizRestartBtn.addEventListener("click", startIpaQuiz);
    if (els.ipaQuizCloseBtn && els.ipaQuizPanel) {
      els.ipaQuizCloseBtn.addEventListener("click", () => els.ipaQuizPanel.classList.add("hidden"));
    }
    if (els.closeIpaDetailBtn) els.closeIpaDetailBtn.addEventListener("click", closeIpaDetailModal);
    if (els.closeIpaDetailFooterBtn) els.closeIpaDetailFooterBtn.addEventListener("click", closeIpaDetailModal);
    if (els.ipaDetailModal) {
      els.ipaDetailModal.addEventListener("click", (e) => {
        if (e.target === els.ipaDetailModal) closeIpaDetailModal();
      });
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
          localStorage.removeItem(STORAGE_KEYS.REWARDS);
          localStorage.removeItem(STORAGE_KEYS.ROLEPLAY);
          localStorage.removeItem(STORAGE_KEYS.EXAM_HISTORY);
          localStorage.removeItem(STORAGE_KEYS.DICTATION);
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

    if (els.globalSearchInput) {
      els.globalSearchInput.addEventListener("input", () => {
        if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
        searchDebounceTimer = setTimeout(() => {
          runGlobalSearch(els.globalSearchInput.value);
        }, 120);
      });
    }
    if (els.clearSearchBtn) {
      els.clearSearchBtn.addEventListener("click", () => {
        clearGlobalSearch();
        if (els.globalSearchInput) els.globalSearchInput.focus();
      });
    }
    if (els.closeSearchViewBtn) {
      els.closeSearchViewBtn.addEventListener("click", clearGlobalSearch);
    }

    if (els.speedBtns && els.speedBtns.length) {
      els.speedBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          setPreferredSpeechRate(btn.dataset.rate);
        });
      });
    }

    if (els.practiceModeBtns && els.practiceModeBtns.length) {
      els.practiceModeBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          switchPracticeMode(btn.dataset.pmode);
          if (btn.dataset.pmode === "dictation") {
            const unit = getCurrentUnit();
            if (unit) renderDictation(unit, true);
          } else {
            clearDictationShortcut();
          }
        });
      });
    }
    if (els.dicLevelBtns && els.dicLevelBtns.length) {
      els.dicLevelBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          unitDictationLevel = Number(btn.dataset.dlevel) === 2 ? 2 : 1;
          els.dicLevelBtns.forEach((b) => b.classList.toggle("active", b === btn));
          const unit = getCurrentUnit();
          if (unit) renderDictation(unit, true);
        });
      });
    }
    if (els.topicDictationBtn) {
      els.topicDictationBtn.addEventListener("click", () => startTopicDictation(true));
    }
    if (els.topicDictationCloseBtn && els.topicDictationPanel) {
      els.topicDictationCloseBtn.addEventListener("click", () => {
        clearDictationShortcut();
        els.topicDictationPanel.classList.add("hidden");
      });
    }
    if (els.topicDictationLvlBtns && els.topicDictationLvlBtns.length) {
      els.topicDictationLvlBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          topicDictationLevel = Number(btn.dataset.tdlevel) === 2 ? 2 : 1;
          els.topicDictationLvlBtns.forEach((b) => b.classList.toggle("active", b === btn));
          startTopicDictation(true);
        });
      });
    }
    if (els.resetBuilderBtn) {
      els.resetBuilderBtn.addEventListener("click", () => {
        const unit = getCurrentUnit();
        if (unit) renderSentenceBuilder(unit.vocab || []);
      });
    }

    if (els.openExamBtn) els.openExamBtn.addEventListener("click", openExamView);
    if (els.backFromExamBtn) els.backFromExamBtn.addEventListener("click", closeExamView);
    if (els.examGradeSelect) els.examGradeSelect.addEventListener("change", renderExamUnitsChecklist);
    if (els.examModeSelect) els.examModeSelect.addEventListener("change", renderExamUnitsChecklist);
    if (els.examSelectAllUnitsBtn) {
      els.examSelectAllUnitsBtn.addEventListener("click", () => selectExamTermRange("all"));
    }
    if (els.examMidterm1Btn) {
      els.examMidterm1Btn.addEventListener("click", () => selectExamTermRange("mid1"));
    }
    if (els.examFinal1Btn) {
      els.examFinal1Btn.addEventListener("click", () => selectExamTermRange("final1"));
    }
    if (els.examMidterm2Btn) {
      els.examMidterm2Btn.addEventListener("click", () => selectExamTermRange("mid2"));
    }
    if (els.examFinal2Btn) {
      els.examFinal2Btn.addEventListener("click", () => selectExamTermRange("final2"));
    }
    if (els.examClearUnitsBtn) {
      els.examClearUnitsBtn.addEventListener("click", () => selectExamTermRange("none"));
    }
    if (els.startExamBtn) els.startExamBtn.addEventListener("click", startExamSession);
    if (els.submitExamBtn) els.submitExamBtn.addEventListener("click", () => submitExamSession(false));

    if (els.openRewardShopBtn) els.openRewardShopBtn.addEventListener("click", openRewardShop);
    if (els.closeRewardShopBtn) els.closeRewardShopBtn.addEventListener("click", closeRewardShop);
    if (els.closeRewardShopFooterBtn) els.closeRewardShopFooterBtn.addEventListener("click", closeRewardShop);
    if (els.rewardShopModal) {
      els.rewardShopModal.addEventListener("click", (e) => {
        if (e.target === els.rewardShopModal) closeRewardShop();
      });
    }
    if (els.saveRewardItemBtn) els.saveRewardItemBtn.addEventListener("click", saveRewardFormItem);
    if (els.cancelRewardEditBtn) els.cancelRewardEditBtn.addEventListener("click", resetRewardForm);

    if (els.closeIosInstallBtn && els.iosInstallModal) {
      els.closeIosInstallBtn.addEventListener("click", () => els.iosInstallModal.classList.add("hidden"));
    }
    if (els.closeIosInstallFooterBtn && els.iosInstallModal) {
      els.closeIosInstallFooterBtn.addEventListener("click", () => els.iosInstallModal.classList.add("hidden"));
    }
    if (els.iosInstallModal) {
      els.iosInstallModal.addEventListener("click", (e) => {
        if (e.target === els.iosInstallModal) els.iosInstallModal.classList.add("hidden");
      });
    }

    if (els.roleplaySelect) {
      els.roleplaySelect.addEventListener("change", () => {
        rpState.dialogueIdx = Number(els.roleplaySelect.value) || 0;
        const unit = getCurrentUnit();
        if (unit) renderRoleplay(unit);
      });
    }
    if (els.rpModeBtns && els.rpModeBtns.length) {
      els.rpModeBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          rpState.mode = btn.dataset.rpmode || "listen";
          els.rpModeBtns.forEach((b) => b.classList.toggle("active", b === btn));
          const unit = getCurrentUnit();
          if (unit) renderRoleplay(unit);
        });
      });
    }
    if (els.rpToggleViBtn) {
      els.rpToggleViBtn.addEventListener("click", () => {
        rpState.showVi = !rpState.showVi;
        els.rpToggleViBtn.classList.toggle("active", rpState.showVi);
        els.rpToggleViBtn.textContent = rpState.showVi ? "👁️ Hiện nghĩa Việt" : "🙈 Ẩn nghĩa Việt";
        const unit = getCurrentUnit();
        const dlgs = (unit && unit.dialogues) || [];
        if (dlgs[rpState.dialogueIdx]) drawRoleplayChat(unit, dlgs[rpState.dialogueIdx]);
      });
    }
    if (els.rpChallengeBtn) {
      els.rpChallengeBtn.addEventListener("click", () => {
        rpState.challenge = !rpState.challenge;
        els.rpChallengeBtn.classList.toggle("active", rpState.challenge);
        const unit = getCurrentUnit();
        const dlgs = (unit && unit.dialogues) || [];
        if (dlgs[rpState.dialogueIdx]) drawRoleplayChat(unit, dlgs[rpState.dialogueIdx]);
      });
    }
    if (els.rpRestartBtn) {
      els.rpRestartBtn.addEventListener("click", () => {
        const unit = getCurrentUnit();
        const dlgs = (unit && unit.dialogues) || [];
        if (dlgs[rpState.dialogueIdx]) startRoleplayRun(unit, dlgs[rpState.dialogueIdx]);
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

    initPwaFeatures();
  }

  // PWA Service Worker & Install Prompt
  let deferredInstallPrompt = null;

  function isStandaloneMode() {
    if (typeof window === "undefined") return false;
    return (
      (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      window.navigator.standalone === true
    );
  }

  function isIosSafari() {
    if (typeof navigator === "undefined") return false;
    const ua = navigator.userAgent || "";
    const isIos = /iphone|ipad|ipod/i.test(ua);
    const isSafari = /safari/i.test(ua) && !/crios|fxios|edgios|opios/i.test(ua);
    return isIos && isSafari;
  }

  function initPwaFeatures() {
    if (
      typeof navigator !== "undefined" &&
      "serviceWorker" in navigator &&
      typeof window !== "undefined" &&
      window.location.protocol !== "file:"
    ) {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        // Ignore registration errors gracefully
      });
    }

    if (!els.installAppBtn) return;
    if (isStandaloneMode()) {
      els.installAppBtn.classList.add("hidden");
      return;
    }

    if (isIosSafari()) {
      els.installAppBtn.classList.remove("hidden");
    }

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      if (!isStandaloneMode() && els.installAppBtn) {
        els.installAppBtn.classList.remove("hidden");
      }
    });

    window.addEventListener("appinstalled", () => {
      deferredInstallPrompt = null;
      if (els.installAppBtn) els.installAppBtn.classList.add("hidden");
    });

    els.installAppBtn.addEventListener("click", () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        deferredInstallPrompt.userChoice
          .then(() => {
            deferredInstallPrompt = null;
          })
          .catch(() => {
            deferredInstallPrompt = null;
          });
      } else if (isIosSafari() && els.iosInstallModal) {
        els.iosInstallModal.classList.remove("hidden");
      } else {
        alert(
          "📲 Để cài App, hãy mở trang web qua HTTPS hoặc localhost bằng Chrome/Edge (Android/PC) hoặc Safari (iPhone/iPad) nhé!"
        );
      }
    });
  }

  init();
})();
