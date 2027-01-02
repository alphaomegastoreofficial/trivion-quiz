/* =========================================================
   TRIVION
   THE ULTIMATE QUIZ EXPERIENCE
   KNOWLEDGE • CHALLENGE • VICTORY
   Developed by Alpha Omega Store

   APPLICATION ENGINE
   ========================================================= */

"use strict";

/* =========================================================
   1. GAME CONFIGURATION
========================================================= */

const CONFIG = {
  questionBank: "./data/questions.json",
  questionsPerGame: 10,
  pointsPerCorrectAnswer: 10,
  leaderboardLimit: 10,
  answerDelay: 20000,

  timers: {
    easy: 50,
    medium: 65,
    hard: 90
  },

  flexibleTimer: {
    min: 10,
    max: 180,
    step: 5,
    default: 60
  },

  categories: [
    "general",
    "science",
    "technology",
    "history",
    "geography",
    "math",
    "nature",
    "culture",
    "sports",
    "trivia",
    "economics"
  ],

  storage: {
    language: "trivion_language",
    sound: "trivion_sound",
    statistics: "trivion_statistics",
    leaderboard: "trivion_leaderboard",
    questionHistory: "trivion_question_history",
    gameMode: "trivion_game_mode",
    flexibleTimer: "trivion_flexible_timer",
    accessibility: "trivion_accessibility"
  },

  modes: ["standard", "no-limit", "flexible"]
};

/* =========================================================
   2. LANGUAGE TRANSLATIONS
========================================================= */

const TEXT = {
  id: {
    homeTitle: "Selamat Datang di TRIVION",
    homeDescription: "Uji pengetahuanmu dan jadilah juara!",
    start: "Mulai Bermain",
    categoryTitle: "Pilih Kategori",
    categoryDescription: "Pilih kategori pengetahuan untuk memulai.",
    question: "Pertanyaan",
    correct: "Benar!",
    incorrect: "Kurang tepat!",
    timeout: "Waktu habis!",
    explanation: "Penjelasan",
    correctAnswer: "Jawaban yang benar",
    resultTitle: "Hasil Permainan",
    correctAnswers: "Jawaban Benar",
    wrongAnswers: "Jawaban Salah",
    accuracy: "Akurasi",
    playAgain: "Main Lagi",
    home: "Beranda",
    leaderboard: "Papan Peringkat",
    noQuestions: "Belum ada soal yang tersedia untuk kategori ini.",
    loading: "Memuat pertanyaan...",
    loadError: "Gagal memuat bank soal. Periksa file questions.json.",
    exitConfirm: "Yakin ingin keluar dari permainan?",
    emptyLeaderboard: "Belum ada catatan permainan. Ayo mulai bermain!",
    backHome: "Kembali ke Beranda",
    exit: "Keluar",
    timeLeft: "WAKTU TERSISA",
    currentScore: "SKOR SAAT INI",
    finalScore: "SKOR AKHIR",
    points: "POIN",
    correctShort: "Benar",
    incorrectShort: "Salah",
    accuracyShort: "Akurasi",
    questionOf: "PERTANYAAN",
    totalScore: "Total Skor",
    gamesPlayed: "Permainan Dimainkan",
    bestScore: "Skor Terbaik",
    chooseChallenge: "PILIH TANTANGANMU",
    playerOverview: "Informasi Pemain",
    yourProgress: "PROGRES KAMU",
    discover: "TEMUKAN TRIVION",
    gameExperience: "Pengalaman Bermain",
    multipleCategories: "Beragam Kategori",
    multipleCategoriesDescription: "Jelajahi berbagai bidang pengetahuan.",
    timeChallenge: "Tantangan Waktu",
    timeChallengeDescription: "Pilih tantangan sesuai gaya bermainmu.",
    competition: "Kompetisi",
    competitionDescription: "Tingkatkan skor dan catatan pribadimu.",
    offline: "Permainan Offline",
    offlineDescription: "Nikmati kuis tanpa koneksi internet setelah dimuat.",
    challengeCompleted: "TANTANGAN SELESAI",
    performanceSummary: "Ringkasan performamu",
    yourAchievements: "PENCAPAIANMU",
    personalTopScores: "Catatan skor terbaikmu.",
    gameMode: "MODE PERMAINAN",
    standardMode: "Mode Standar",
    noLimitMode: "Tanpa Batas Waktu",
    flexibleMode: "Timer Fleksibel",
    flexibleDuration: "Durasi Timer",
    seconds: "detik",
    noLimitDescription: "Jawab tanpa batas waktu.",
    flexibleDescription: "Atur sendiri waktu menjawab.",
    accessibility: "AKSESIBILITAS",
    textSize: "Ukuran Teks",
    normal: "Normal",
    large: "Besar",
    extraLarge: "Sangat Besar",
    highContrast: "Kontras Tinggi",
    reducedMotion: "Kurangi Animasi",
    enabled: "Aktif",
    disabled: "Nonaktif",
    questionPoolExhausted: "Semua soal dalam kategori ini sudah dimainkan. Siklus soal baru dimulai.",
    storageSaveFailed: "Penyimpanan perangkat gagal. Ruang mungkin penuh; perubahan atau hasil permainan ini mungkin tidak tersimpan.",
    nextQuestion: "Lanjut ke Soal Berikutnya",
    liveTime: "WAKTU LANGSUNG",
    liveLocation: "LOKASI LANGSUNG",
    enableLocation: "Aktifkan Lokasi",
    disableLocation: "Hentikan Lokasi",
    locationOff: "Lokasi belum diaktifkan. Tekan tombol untuk memberi izin.",
    locationUnsupported: "Perangkat atau browser tidak mendukung lokasi.",
    locationDenied: "Izin lokasi ditolak atau lokasi tidak tersedia.",
    categories: {
      general: "Pengetahuan Umum",
      science: "Sains",
      technology: "Teknologi",
      history: "Sejarah",
      geography: "Geografi",
      math: "Matematika dan Logika",
      nature: "Alam dan Lingkungan",
      culture: "Budaya dan Seni",
      sports: "Olahraga",
      trivia: "Teka-teki dan Trivia",
      economics: "Ekonomi dan Keuangan"
    }
  },

  en: {
    homeTitle: "Welcome to TRIVION",
    homeDescription: "Test your knowledge and become a champion!",
    start: "Start Playing",
    categoryTitle: "Choose a Category",
    categoryDescription: "Choose a knowledge category to begin.",
    question: "Question",
    correct: "Correct!",
    incorrect: "Not quite!",
    timeout: "Time is up!",
    explanation: "Explanation",
    correctAnswer: "Correct answer",
    resultTitle: "Game Results",
    correctAnswers: "Correct Answers",
    wrongAnswers: "Wrong Answers",
    accuracy: "Accuracy",
    playAgain: "Play Again",
    home: "Home",
    leaderboard: "Leaderboard",
    noQuestions: "No questions are available for this category yet.",
    loading: "Loading questions...",
    loadError: "Could not load the question bank. Check questions.json.",
    exitConfirm: "Are you sure you want to leave the game?",
    emptyLeaderboard: "No game records yet. Start playing!",
    backHome: "Back to Home",
    exit: "Exit",
    timeLeft: "TIME LEFT",
    currentScore: "CURRENT SCORE",
    finalScore: "YOUR FINAL SCORE",
    points: "POINTS",
    correctShort: "Correct",
    incorrectShort: "Incorrect",
    accuracyShort: "Accuracy",
    questionOf: "QUESTION",
    totalScore: "Total Score",
    gamesPlayed: "Games Played",
    bestScore: "Best Score",
    chooseChallenge: "CHOOSE YOUR CHALLENGE",
    playerOverview: "Player Overview",
    yourProgress: "YOUR PROGRESS",
    discover: "DISCOVER TRIVION",
    gameExperience: "Game Experience",
    multipleCategories: "Multiple Categories",
    multipleCategoriesDescription: "Explore different fields of knowledge.",
    timeChallenge: "Time Challenge",
    timeChallengeDescription: "Choose a challenge that suits your play style.",
    competition: "Competition",
    competitionDescription: "Improve your score and personal records.",
    offline: "Offline Gameplay",
    offlineDescription: "Enjoy your quiz without an internet connection after loading.",
    challengeCompleted: "CHALLENGE COMPLETED",
    performanceSummary: "Your performance summary",
    yourAchievements: "YOUR ACHIEVEMENTS",
    personalTopScores: "Your personal top scores.",
    gameMode: "GAME MODE",
    standardMode: "Standard Mode",
    noLimitMode: "No Time Limit",
    flexibleMode: "Flexible Timer",
    flexibleDuration: "Timer Duration",
    seconds: "seconds",
    noLimitDescription: "Answer without a time limit.",
    flexibleDescription: "Choose your own answering time.",
    accessibility: "ACCESSIBILITY",
    textSize: "Text Size",
    normal: "Normal",
    large: "Large",
    extraLarge: "Extra Large",
    highContrast: "High Contrast",
    reducedMotion: "Reduce Motion",
    enabled: "Enabled",
    disabled: "Disabled",
    questionPoolExhausted: "All questions in this category have been played. A new question cycle has started.",
    storageSaveFailed: "Device storage failed. It may be full; this change or game result may not have been saved.",
    nextQuestion: "Continue to Next Question",
    liveTime: "LIVE TIME",
    liveLocation: "LIVE LOCATION",
    enableLocation: "Enable Location",
    disableLocation: "Stop Location",
    locationOff: "Location is off. Press the button to grant permission.",
    locationUnsupported: "This device or browser does not support location.",
    locationDenied: "Location permission was denied or location is unavailable.",
    categories: {
      general: "General Knowledge",
      science: "Science",
      technology: "Technology",
      history: "History",
      geography: "Geography",
      math: "Mathematics and Logic",
      nature: "Nature and Environment",
      culture: "Culture and Arts",
      sports: "Sports",
      trivia: "Riddles and Trivia",
      economics: "Economics and Finance"
    }
  }
};

/* =========================================================
   3. DOM HELPERS
========================================================= */

const $ = (selector, parent = document) =>
  parent.querySelector(selector);

const $$ = (selector, parent = document) =>
  Array.from(parent.querySelectorAll(selector));

const elements = {
  app: $("#app"),
  languageButton: $("#language-button"),
  languageLabel: $("#language-label"),
  soundButton: $("#sound-button"),
  soundLabel: $("#sound-label"),

  homeScreen: $("#home-screen"),
  homeTitle: $("#home-title"),
  homeDescription: $("#home-description"),
  startButton: $("#start-button"),
  startButtonLabel: $("#start-button-label"),
  totalScore: $("#total-score"),
  totalGames: $("#total-games"),
  bestScore: $("#best-score"),

  categoryScreen: $("#category-screen"),
  categoryTitle: $("#category-title"),
  categoryList: $("#category-list"),

  gameScreen: $("#game-screen"),
  exitGameButton: $("#exit-game-button"),
  questionCounter: $("#question-counter"),
  questionProgress: $("#question-progress"),
  timerDisplay: $("#timer-display"),
  currentScore: $("#current-score"),
  currentCategory: $("#current-category"),
  questionText: $("#question-text"),
  answerOptions: $("#answer-options"),
  answerFeedback: $("#answer-feedback"),
  nextQuestionButton: $("#next-question-button"),
  liveClock: $("#live-clock"),
  liveDate: $("#live-date"),
  locationStatus: $("#location-status"),
  locationToggle: $("#location-toggle"),

  resultScreen: $("#result-screen"),
  resultTitle: $("#result-title"),
  finalScore: $("#final-score"),
  correctAnswers: $("#correct-answers"),
  wrongAnswers: $("#wrong-answers"),
  accuracyRate: $("#accuracy-rate"),
  playAgainButton: $("#play-again-button"),
  homeButton: $("#home-button"),

  leaderboardScreen: $("#leaderboard-screen"),
  leaderboardList: $("#leaderboard-list"),

  footer: $("#app-footer") || $(".app-footer"),
  mainContent: $("#main-content")
};

/* =========================================================
   4. STORAGE SYSTEM
========================================================= */

function loadSetting(key, fallback) {
  try {
    const saved = localStorage.getItem(key);

    if (saved === null) return fallback;

    if (typeof fallback === "boolean") {
      return saved === "true";
    }

    return saved;
  } catch (error) {
    console.warn("Could not read setting:", error);
    return fallback;
  }
}

function saveSetting(key, value) {
  try {
    localStorage.setItem(key, String(value));
    return true;
  } catch (error) {
    console.warn("Could not save setting:", error);
    announceMessage(t("storageSaveFailed"));
    return false;
  }
}

function loadJSON(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved === null ? fallback : JSON.parse(saved);
  } catch (error) {
    console.warn("Could not read saved data:", error);
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn("Could not save data:", error);
    announceMessage(t("storageSaveFailed"));
    return false;
  }
}

function safeNumber(value) {
  const number = Number(value);

  if (!Number.isFinite(number) || number < 0) return 0;

  return Math.floor(number);
}

function getDefaultStatistics() {
  return {
    totalGames: 0,
    totalScore: 0,
    bestScore: 0
  };
}

function getAccessibilitySettings() {
  const saved = loadJSON(CONFIG.storage.accessibility, {});
  const settings = saved && typeof saved === "object" && !Array.isArray(saved)
    ? saved
    : {};

  const allowedTextSizes = ["normal", "large", "extra-large"];

  return {
    textSize: allowedTextSizes.includes(settings.textSize)
      ? settings.textSize
      : "normal",
    highContrast: settings.highContrast === true,
    reducedMotion: settings.reducedMotion === true
  };
}

function getStatistics() {
  const saved = loadJSON(
    CONFIG.storage.statistics,
    getDefaultStatistics()
  );

  if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
    return getDefaultStatistics();
  }

  return {
    totalGames: safeNumber(saved.totalGames),
    totalScore: safeNumber(saved.totalScore),
    bestScore: safeNumber(saved.bestScore)
  };
}

function isValidLeaderboardEntry(entry) {
  return Boolean(
    entry &&
    typeof entry === "object" &&
    !Array.isArray(entry) &&
    Number.isFinite(Number(entry.score)) &&
    Number(entry.score) >= 0 &&
    Number.isFinite(Number(entry.correct)) &&
    Number(entry.correct) >= 0 &&
    Number.isFinite(Number(entry.wrong)) &&
    Number(entry.wrong) >= 0 &&
    CONFIG.categories.includes(entry.category)
  );
}

function getLeaderboard() {
  const saved = loadJSON(CONFIG.storage.leaderboard, []);

  if (!Array.isArray(saved)) return [];

  return saved
    .filter(isValidLeaderboardEntry)
    .map((entry) => ({
      score: safeNumber(entry.score),
      correct: safeNumber(entry.correct),
      wrong: safeNumber(entry.wrong),
      category: entry.category,
      date: typeof entry.date === "string" ? entry.date : ""
    }))
    .sort((a, b) => b.score - a.score || b.correct - a.correct)
    .slice(0, CONFIG.leaderboardLimit);
}

/* =========================================================
   5. APPLICATION STATE
========================================================= */

const savedLanguage = loadSetting(CONFIG.storage.language, "id");
const savedMode = loadSetting(CONFIG.storage.gameMode, "standard");

const state = {
  language: ["id", "en"].includes(savedLanguage) ? savedLanguage : "id",
  soundEnabled: loadSetting(CONFIG.storage.sound, false),

  gameMode: CONFIG.modes.includes(savedMode) ? savedMode : "standard",
  flexibleDuration: clampFlexibleTimer(
    loadSetting(
      CONFIG.storage.flexibleTimer,
      CONFIG.flexibleTimer.default
    )
  ),

  accessibility: getAccessibilitySettings(),

  questions: [],
  selectedQuestions: [],
  currentQuestionIndex: 0,
  currentCategory: null,
  currentQuestion: null,

  score: 0,
  correctCount: 0,
  wrongCount: 0,

  timeLeft: 0,
  timerDeadline: null,
  timerInterval: null,
  answerTimeout: null,

  answered: false,
  gameActive: false,
  gameSession: 0,

  lastAnswer: null,
  wasTimeout: false,
  lastFeedbackCorrect: false,

  bankLoading: false,
  bankLoadPromise: null,
  nextQuestionReady: false,
  locationWatchId: null
};

function clampFlexibleTimer(value) {
  const number = Number(value);

  if (!Number.isFinite(number)) {
    return CONFIG.flexibleTimer.default;
  }

  const bounded = Math.min(
    CONFIG.flexibleTimer.max,
    Math.max(CONFIG.flexibleTimer.min, number)
  );

  return Math.round(
    bounded / CONFIG.flexibleTimer.step
  ) * CONFIG.flexibleTimer.step;
}

/* =========================================================
   6. LANGUAGE SYSTEM
========================================================= */

function t(key) {
  const dictionary = TEXT[state.language] || TEXT.id;

  return key.split(".").reduce(
    (value, part) => value?.[part],
    dictionary
  ) ?? key;
}

function localized(value, language = state.language) {
  if (typeof value === "string") return value;

  if (!value || typeof value !== "object") return "";

  return value[language] || value.id || value.en || "";
}

function updateDocumentLanguage() {
  document.documentElement.lang = state.language;
}

function updateHomeTitle() {
  if (!elements.homeTitle) return;

  const brand = $("span", elements.homeTitle);

  if (!brand) {
    elements.homeTitle.textContent = t("homeTitle");
    return;
  }

  brand.textContent = "TRIVION";

  const prefix = state.language === "id"
    ? "Selamat Datang di "
    : "Welcome to ";

  elements.homeTitle.replaceChildren(
    document.createTextNode(prefix),
    brand
  );
}

function toggleLanguage() {
  state.language = state.language === "id" ? "en" : "id";

  saveSetting(CONFIG.storage.language, state.language);
  updateStaticLanguage();
}

function updateStaticLanguage() {
  updateDocumentLanguage();
  updateHomeTitle();

  if (elements.homeDescription) {
    elements.homeDescription.textContent = t("homeDescription");
  }

  if (elements.startButtonLabel) {
    elements.startButtonLabel.textContent = t("start");
  }

  if (elements.categoryTitle) {
    elements.categoryTitle.textContent = t("categoryTitle");
  }

  if (elements.resultTitle) {
    elements.resultTitle.textContent = t("resultTitle");
  }

  if (elements.languageLabel) {
    elements.languageLabel.textContent =
      state.language === "id" ? "ID" : "EN";
  }

  if (elements.playAgainButton) {
    elements.playAgainButton.textContent = `${t("playAgain")} →`;
  }

  if (elements.homeButton) {
    elements.homeButton.textContent = t("home").toUpperCase();
  }

  if (elements.exitGameButton) {
    elements.exitGameButton.textContent = `← ${t("exit")}`;
  }

  if (elements.nextQuestionButton) {
    elements.nextQuestionButton.textContent = `→ ${t("nextQuestion")}`;
  }

  if (elements.locationToggle) {
    elements.locationToggle.textContent = state.locationWatchId === null
      ? t("enableLocation")
      : t("disableLocation");
  }

  if (elements.locationStatus && state.locationWatchId === null) {
    elements.locationStatus.textContent = t("locationOff");
  }

  updateHomeStaticText();
  updateCategoryStaticText();
  updateGameStaticText();
  updateResultStaticText();
  updateNavigationText();
  updateModePanelLanguage();
  updateAccessibilityPanelLanguage();

  updateSoundLabel();
  updateStatistics();
  renderLeaderboard();

  if (state.currentQuestion && state.gameActive) {
    updateQuestionLanguage();
  }

  if (state.currentCategory && elements.currentCategory) {
    elements.currentCategory.textContent =
      t(`categories.${state.currentCategory}`).toUpperCase();
  }
}

function updateHomeStaticText() {
  const playerHeading = $(".player-section .section-heading h2");

  if (playerHeading) playerHeading.textContent = t("playerOverview");

  const playerEyebrow = $(".player-section .section-eyebrow");

  if (playerEyebrow) playerEyebrow.textContent = t("yourProgress");

  const featureHeading = $(".features-section .section-heading h2");

  if (featureHeading) featureHeading.textContent = t("gameExperience");

  const featureEyebrow = $(".features-section .section-eyebrow");

  if (featureEyebrow) featureEyebrow.textContent = t("discover");

  const labels = [
    t("totalScore"),
    t("gamesPlayed"),
    t("bestScore")
  ];

  $$(".stat-card .stat-label").forEach((element, index) => {
    if (labels[index]) element.textContent = labels[index];
  });

  const features = [
    [t("multipleCategories"), t("multipleCategoriesDescription")],
    [t("timeChallenge"), t("timeChallengeDescription")],
    [t("competition"), t("competitionDescription")],
    [t("offline"), t("offlineDescription")]
  ];

  $$(".feature-card").forEach((card, index) => {
    const heading = $("h3", card);
    const description = $("p", card);

    if (heading && features[index]) {
      heading.textContent = features[index][0];
    }

    if (description && features[index]) {
      description.textContent = features[index][1];
    }
  });
}

function updateCategoryStaticText() {
  const eyebrow = $(".category-screen .section-eyebrow");

  if (eyebrow) eyebrow.textContent = t("chooseChallenge");

  const description = $(".category-screen .screen-heading > p:last-child");

  if (description) {
    description.textContent = t("categoryDescription");
  }

  const backButton = $(
    '.category-screen [data-screen="home-screen"]'
  );

  if (backButton) {
    backButton.textContent = `← ${t("backHome")}`;
  }

  $$("[data-category]").forEach((button) => {
    const category = button.dataset.category;
    const title = $("strong", button);
    const subtitle = $("small", button);

    if (!CONFIG.categories.includes(category)) return;

    if (title) title.textContent = t(`categories.${category}`);

    if (subtitle) {
      subtitle.textContent = category.toUpperCase();
    }
  });
}

function updateGameStaticText() {
  const timerLabel = $(".timer-card span");

  if (timerLabel) timerLabel.textContent = t("timeLeft");

  const scoreLabel = $(".score-card span");

  if (scoreLabel) scoreLabel.textContent = t("currentScore");
}

function updateResultStaticText() {
  const eyebrow = $(".result-content .section-eyebrow");

  if (eyebrow) eyebrow.textContent = t("challengeCompleted");

  const description = $(".result-content > p:not(.section-eyebrow)");

  if (description) description.textContent = t("performanceSummary");

  const finalScoreLabel = $(".final-score-card > span");

  if (finalScoreLabel) finalScoreLabel.textContent = t("finalScore");

  const finalScoreUnit = $(".final-score-card > small");

  if (finalScoreUnit) finalScoreUnit.textContent = t("points");

  const labels = [
    t("correctShort"),
    t("incorrectShort"),
    t("accuracyShort")
  ];

  $$(".result-stats > div span").forEach((element, index) => {
    if (labels[index]) element.textContent = labels[index];
  });
}

function updateNavigationText() {
  const labels = [
    t("home"),
    state.language === "id" ? "Kategori" : "Categories",
    state.language === "id" ? "Skor" : "Scores"
  ];

  $$(".bottom-navigation .nav-item").forEach((item, index) => {
    const small = $("small", item);

    if (small && labels[index]) small.textContent = labels[index];
  });

  const eyebrow = $(".leaderboard-screen .section-eyebrow");

  if (eyebrow) eyebrow.textContent = t("yourAchievements");

  const description = $(
    ".leaderboard-screen .screen-heading > p:last-child"
  );

  if (description) description.textContent = t("personalTopScores");

  const backButton = $(
    '.leaderboard-screen [data-screen="home-screen"]'
  );

  if (backButton) {
    backButton.textContent = `← ${t("backHome")}`;
  }
}

/* =========================================================
   7. SOUND SYSTEM
========================================================= */

let audioContext = null;

function playSound(type) {
  if (!state.soundEnabled) return;

  try {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return;

    if (!audioContext) audioContext = new AudioContextClass();

    if (audioContext.state === "suspended") {
      audioContext.resume().catch((error) => {
        console.warn("Could not resume audio:", error);
      });
    }

    const frequencies = {
      correct: 660,
      wrong: 220,
      click: 440,
      finish: 880
    };

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequencies[type] || 440;

    gain.gain.setValueAtTime(0.12, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      audioContext.currentTime + 0.18
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.18);
  } catch (error) {
    console.warn("Sound unavailable:", error);
  }
}

function updateSoundLabel() {
  if (elements.soundLabel) {
    elements.soundLabel.textContent =
      state.soundEnabled ? "ON" : "OFF";
  }

  if (elements.soundButton) {
    elements.soundButton.setAttribute(
      "aria-label",
      state.soundEnabled ? "Turn sound off" : "Turn sound on"
    );

    elements.soundButton.setAttribute(
      "aria-pressed",
      String(state.soundEnabled)
    );
  }
}

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;

  saveSetting(CONFIG.storage.sound, state.soundEnabled);
  updateSoundLabel();
  playSound("click");
}

/* =========================================================
   8. SCREEN NAVIGATION
========================================================= */

const SCREEN_IDS = {
  home: "home-screen",
  category: "category-screen",
  game: "game-screen",
  result: "result-screen",
  leaderboard: "leaderboard-screen"
};

function normalizeScreenName(value) {
  if (!value) return null;

  const normalized = String(value)
    .replace("-screen", "")
    .trim();

  return Object.prototype.hasOwnProperty.call(SCREEN_IDS, normalized)
    ? normalized
    : null;
}

function showScreen(screenName) {
  const normalized = normalizeScreenName(screenName);

  if (!normalized) {
    console.warn("Unknown screen:", screenName);
    return;
  }

  Object.entries(SCREEN_IDS).forEach(([name, id]) => {
    const screen = $(`#${id}`);

    if (!screen) return;

    const active = name === normalized;

    screen.hidden = !active;
    screen.classList.toggle("active", active);
  });

  $$("[data-screen]").forEach((button) => {
    const target = normalizeScreenName(button.dataset.screen);

    button.classList.toggle("active", target === normalized);
  });

  if (elements.footer) {
    elements.footer.hidden = normalized === "game";
  }

  if (elements.mainContent) {
    elements.mainContent.setAttribute(
      "data-current-screen",
      normalized
    );
  }

  if (normalized === "leaderboard") renderLeaderboard();

  const reduceMotion = state.accessibility.reducedMotion;

  window.scrollTo({
    top: 0,
    behavior: reduceMotion ? "auto" : "smooth"
  });
}

/* =========================================================
   9. QUESTION BANK VALIDATION
========================================================= */

function localizedForValidation(value) {
  if (typeof value === "string") {
    return value.trim().length > 0;
  }

  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }

  return (
    typeof value.id === "string" && value.id.trim().length > 0
  ) || (
    typeof value.en === "string" && value.en.trim().length > 0
  );
}

function validateQuestion(question) {
  if (
    !question ||
    typeof question !== "object" ||
    Array.isArray(question)
  ) {
    return false;
  }

  if (typeof question.id !== "string" || !question.id.trim()) {
    return false;
  }

  if (!CONFIG.categories.includes(question.category)) {
    return false;
  }

  if (!["easy", "medium", "hard"].includes(question.difficulty)) {
    return false;
  }

  if (!localizedForValidation(question.question)) {
    return false;
  }

  if (
    !question.options ||
    typeof question.options !== "object" ||
    Array.isArray(question.options)
  ) {
    return false;
  }

  const letters = ["A", "B", "C", "D"];

  for (const letter of letters) {
    if (!localizedForValidation(question.options[letter])) {
      return false;
    }
  }

  if (!letters.includes(question.answer)) return false;

  if (
    question.explanation !== undefined &&
    question.explanation !== null &&
    !localizedForValidation(question.explanation)
  ) {
    return false;
  }

  return true;
}

async function loadQuestionBank() {
  if (state.questions.length > 0) return true;

  if (state.bankLoadPromise) return state.bankLoadPromise;

  state.bankLoading = true;

  state.bankLoadPromise = (async () => {
    try {
      const response = await fetch(CONFIG.questionBank, {
        cache: "no-cache"
      });

      if (!response.ok) {
        throw new Error(`Question bank request failed: ${response.status}`);
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Question bank must be a JSON array.");
      }

      const validQuestions = data.filter(validateQuestion);

      const seenIds = new Set();

      state.questions = validQuestions.filter((question) => {
        if (seenIds.has(question.id)) return false;

        seenIds.add(question.id);
        return true;
      });

      if (state.questions.length === 0) {
        throw new Error("No valid questions found.");
      }

      console.info(
        `TRIVION: ${state.questions.length} valid questions loaded.`
      );

      return true;
    } catch (error) {
      console.error("Question bank error:", error);
      state.questions = [];
      return false;
    } finally {
      state.bankLoading = false;
      state.bankLoadPromise = null;
    }
  })();

  return state.bankLoadPromise;
}

/* =========================================================
   10. CATEGORY SYSTEM
========================================================= */

function openCategorySelection() {
  showScreen("category");
}

function getCategoryQuestions(category) {
  return state.questions.filter(
    (question) => question.category === category
  );
}

function ensureCategoryButtons() {
  const container = elements.categoryList ||
    $(".category-grid") ||
    $(".category-list");

  if (!container) {
    console.warn("Category container not found.");
    return;
  }

  CONFIG.categories.forEach((category) => {
    let button = $(
      `[data-category="${category}"]`,
      container
    );

    if (button) return;

    button = document.createElement("button");
    button.type = "button";
    button.className = "category-card";
    button.dataset.category = category;

    const icon = document.createElement("span");
    icon.className = "category-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = getCategoryIcon(category);

    const title = document.createElement("strong");
    title.textContent = t(`categories.${category}`);

    const subtitle = document.createElement("small");
    subtitle.textContent = category.toUpperCase();

    button.append(icon, title, subtitle);
    container.appendChild(button);
  });
}

function getCategoryIcon(category) {
  const icons = {
    general: "🌐",
    science: "🔬",
    technology: "💻",
    history: "🏛️",
    geography: "🌍",
    math: "➗",
    nature: "🌿",
    culture: "🎨",
    sports: "🏆",
    trivia: "🧩",
    economics: "📊"
  };

  return icons[category] || "❓";
}

function shuffleArray(array) {
  const shuffled = [...array];

  for (let index = shuffled.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));

    [shuffled[index], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[index]
    ];
  }

  return shuffled;
}

/* =========================================================
   11. QUESTION ANTI-REPETITION SYSTEM
========================================================= */

function getQuestionHistory() {
  const saved = loadJSON(CONFIG.storage.questionHistory, {});

  if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
    return {};
  }

  return saved;
}

function saveQuestionHistory(history) {
  saveJSON(CONFIG.storage.questionHistory, history);
}

function markQuestionAsPlayed(question) {
  if (!question || !CONFIG.categories.includes(question.category)) return;

  const history = getQuestionHistory();
  if (!Array.isArray(history[question.category])) {
    history[question.category] = [];
  }

  if (!history[question.category].includes(question.id)) {
    history[question.category].push(question.id);
    saveQuestionHistory(history);
  }
}

function selectQuestionsWithoutRepeating(category) {
  const pool = getCategoryQuestions(category);

  if (pool.length === 0) return [];

  const history = getQuestionHistory();

  if (!Array.isArray(history[category])) {
    history[category] = [];
  }

  const played = new Set(history[category]);

  let unseen = pool.filter(
    (question) => !played.has(question.id)
  );

  if (unseen.length === 0) {
    history[category] = [];
    saveQuestionHistory(history);
    unseen = [...pool];

    announceMessage(t("questionPoolExhausted"));
  }

  return shuffleArray(unseen).slice(
    0,
    Math.min(CONFIG.questionsPerGame, unseen.length)
  );
}

/* =========================================================
   12. GAME MODE AND ACCESSIBILITY PANELS
========================================================= */

function createPanel(title, id) {
  const panel = document.createElement("section");

  panel.id = id;
  panel.className = "trivion-settings-panel";
  panel.setAttribute("aria-label", title);

  panel.style.cssText = [
    "margin:20px 0",
    "padding:18px",
    "border:1px solid rgba(255,255,255,.15)",
    "border-radius:16px",
    "background:rgba(255,255,255,.04)"
  ].join(";");

  const heading = document.createElement("h3");
  heading.textContent = title;
  heading.style.marginTop = "0";

  panel.appendChild(heading);

  return panel;
}

function createOptionButton(label, value, selected, onClick) {
  const button = document.createElement("button");

  button.type = "button";
  button.textContent = label;
  button.dataset.value = value;
  button.setAttribute("aria-pressed", String(selected));

  button.style.cssText = [
    "padding:12px 14px",
    "margin:4px",
    "min-height:44px",
    "border-radius:10px",
    "border:1px solid currentColor",
    "cursor:pointer"
  ].join(";");

  button.addEventListener("click", onClick);

  return button;
}

function createSettingsPanels() {
  const screen = elements.categoryScreen;

  if (!screen) return;

  let modePanel = $("#trivion-mode-panel");

  if (!modePanel) {
    modePanel = createPanel(t("gameMode"), "trivion-mode-panel");
    screen.appendChild(modePanel);
  }

  let accessibilityPanel = $("#trivion-accessibility-panel");

  if (!accessibilityPanel) {
    accessibilityPanel = createPanel(
      t("accessibility"),
      "trivion-accessibility-panel"
    );

    screen.appendChild(accessibilityPanel);
  }

  renderModePanel();
  renderAccessibilityPanel();
}

function renderModePanel() {
  const panel = $("#trivion-mode-panel");

  if (!panel) return;

  panel.replaceChildren();

  const heading = document.createElement("h3");
  heading.textContent = t("gameMode");
  panel.appendChild(heading);

  const options = document.createElement("div");
  options.className = "trivion-mode-options";

  const modes = [
    ["standard", t("standardMode")],
    ["no-limit", t("noLimitMode")],
    ["flexible", t("flexibleMode")]
  ];

  modes.forEach(([value, label]) => {
    options.appendChild(
      createOptionButton(
        label,
        value,
        state.gameMode === value,
        () => setGameMode(value)
      )
    );
  });

  panel.appendChild(options);

  if (state.gameMode === "no-limit") {
    const description = document.createElement("p");
    description.textContent = t("noLimitDescription");
    panel.appendChild(description);
  }

  if (state.gameMode === "flexible") {
    const label = document.createElement("label");
    label.htmlFor = "trivion-flexible-timer";
    label.textContent =
      `${t("flexibleDuration")}: ${state.flexibleDuration} ${t("seconds")}`;

    const slider = document.createElement("input");
    slider.type = "range";
    slider.id = "trivion-flexible-timer";
    slider.min = CONFIG.flexibleTimer.min;
    slider.max = CONFIG.flexibleTimer.max;
    slider.step = CONFIG.flexibleTimer.step;
    slider.value = state.flexibleDuration;
    slider.style.width = "100%";

    slider.addEventListener("input", () => {
      state.flexibleDuration = clampFlexibleTimer(slider.value);

      saveSetting(
        CONFIG.storage.flexibleTimer,
        state.flexibleDuration
      );

      label.textContent =
        `${t("flexibleDuration")}: ${state.flexibleDuration} ${t("seconds")}`;
    });

    panel.append(label, slider);
  }
}

function setGameMode(mode) {
  if (!CONFIG.modes.includes(mode)) return;

  state.gameMode = mode;
  saveSetting(CONFIG.storage.gameMode, mode);

  renderModePanel();
}

function updateModePanelLanguage() {
  if ($("#trivion-mode-panel")) renderModePanel();
}

function renderAccessibilityPanel() {
  const panel = $("#trivion-accessibility-panel");

  if (!panel) return;

  panel.replaceChildren();

  const heading = document.createElement("h3");
  heading.textContent = t("accessibility");
  panel.appendChild(heading);

  const sizeLabel = document.createElement("label");
  sizeLabel.textContent = t("textSize");
  sizeLabel.htmlFor = "trivion-text-size";

  const sizeSelect = document.createElement("select");
  sizeSelect.id = "trivion-text-size";

  [
    ["normal", t("normal")],
    ["large", t("large")],
    ["extra-large", t("extraLarge")]
  ].forEach(([value, label]) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    sizeSelect.appendChild(option);
  });

  sizeSelect.value = state.accessibility.textSize || "normal";

  sizeSelect.addEventListener("change", () => {
    state.accessibility.textSize = sizeSelect.value;
    saveAccessibility();
    applyAccessibility();
  });

  panel.append(sizeLabel, sizeSelect);

  panel.appendChild(
    createAccessibilityToggle(
      "highContrast",
      t("highContrast")
    )
  );

  panel.appendChild(
    createAccessibilityToggle(
      "reducedMotion",
      t("reducedMotion")
    )
  );
}

function createAccessibilityToggle(key, label) {
  const wrapper = document.createElement("label");

  wrapper.style.cssText =
    "display:flex;align-items:center;gap:10px;margin:12px 0;";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = Boolean(state.accessibility[key]);

  checkbox.addEventListener("change", () => {
    state.accessibility[key] = checkbox.checked;
    saveAccessibility();
    applyAccessibility();
  });

  const text = document.createElement("span");
  text.textContent = label;

  wrapper.append(checkbox, text);

  return wrapper;
}

function saveAccessibility() {
  saveJSON(
    CONFIG.storage.accessibility,
    state.accessibility
  );
}

function applyAccessibility() {
  const root = document.documentElement;

  root.dataset.textSize = state.accessibility.textSize || "normal";
  root.classList.toggle(
    "trivion-high-contrast",
    Boolean(state.accessibility.highContrast)
  );

  root.classList.toggle(
    "trivion-reduced-motion",
    Boolean(state.accessibility.reducedMotion)
  );

  if (state.accessibility.reducedMotion) {
    root.style.setProperty("--trivion-motion-duration", "0.01ms");
  } else {
    root.style.removeProperty("--trivion-motion-duration");
  }
}

function updateAccessibilityPanelLanguage() {
  if ($("#trivion-accessibility-panel")) {
    renderAccessibilityPanel();
  }
}

function announceMessage(message) {
  let live = $("#trivion-live-announcer");

  if (!live) {
    live = document.createElement("div");
    live.id = "trivion-live-announcer";
    live.setAttribute("role", "status");
    live.setAttribute("aria-live", "polite");
    live.setAttribute("aria-atomic", "true");

    live.style.cssText = [
      "position:absolute",
      "width:1px",
      "height:1px",
      "padding:0",
      "margin:-1px",
      "overflow:hidden",
      "clip:rect(0,0,0,0)",
      "white-space:nowrap",
      "border:0"
    ].join(";");

    document.body.appendChild(live);
  }

  live.textContent = message;
}

/* =========================================================
   13. GAME INITIALIZATION
========================================================= */

async function startGame(category) {
  if (!CONFIG.categories.includes(category)) {
    console.error("Invalid category:", category);
    return;
  }

  const session = ++state.gameSession;

  stopTimer();
  clearAnswerTimeout();

  state.gameActive = false;
  state.answered = false;
  state.currentCategory = category;
  state.currentQuestion = null;

  state.lastAnswer = null;
  state.wasTimeout = false;

  resetAnswerButtons();
  showScreen("game");

  if (elements.questionText) {
    elements.questionText.textContent = t("loading");
  }

  if (elements.answerFeedback) {
    elements.answerFeedback.hidden = true;
    elements.answerFeedback.textContent = "";
  }

  const loaded = await loadQuestionBank();

  if (session !== state.gameSession) return;

  if (!loaded) {
    showScreen("category");
    window.alert(t("loadError"));
    return;
  }

  const availableQuestions = getCategoryQuestions(category);

  if (availableQuestions.length === 0) {
    showScreen("category");
    window.alert(t("noQuestions"));
    return;
  }

  state.selectedQuestions =
    selectQuestionsWithoutRepeating(category);

  if (state.selectedQuestions.length === 0) {
    showScreen("category");
    window.alert(t("noQuestions"));
    return;
  }

  state.currentQuestionIndex = 0;
  state.score = 0;
  state.correctCount = 0;
  state.wrongCount = 0;
  state.timeLeft = 0;
  state.gameActive = true;
  state.answered = false;

  if (elements.currentScore) {
    elements.currentScore.textContent = "0";
  }

  renderQuestion();
}

/* =========================================================
   14. QUESTION RENDERING
========================================================= */

function renderQuestion() {
  if (!state.gameActive) return;

  const question =
    state.selectedQuestions[state.currentQuestionIndex];

  if (!question) {
    finishGame();
    return;
  }

  state.currentQuestion = question;
  markQuestionAsPlayed(question);
  state.answered = false;
  state.nextQuestionReady = false;
  state.lastAnswer = null;
  state.wasTimeout = false;
  state.lastFeedbackCorrect = false;

  resetAnswerButtons();

  const questionNumber = state.currentQuestionIndex + 1;

  if (elements.questionCounter) {
    elements.questionCounter.textContent =
      `${t("questionOf")} ${questionNumber} / ${state.selectedQuestions.length}`;
  }

  if (elements.questionProgress) {
    const progress =
      (questionNumber / state.selectedQuestions.length) * 100;

    elements.questionProgress.style.width = `${progress}%`;

    elements.questionProgress.setAttribute(
      "aria-valuenow",
      String(Math.round(progress))
    );
  }

  if (elements.currentScore) {
    elements.currentScore.textContent = state.score;
  }

  if (elements.currentCategory) {
    elements.currentCategory.textContent =
      t(`categories.${state.currentCategory}`).toUpperCase();
  }

  if (elements.answerFeedback) {
    elements.answerFeedback.hidden = true;
    elements.answerFeedback.textContent = "";
    elements.answerFeedback.classList.remove("correct", "incorrect");
  }

  updateQuestionLanguage();
  startTimer(question.difficulty);
}

function updateQuestionLanguage() {
  const question = state.currentQuestion;

  if (!question) return;

  if (elements.questionText) {
    elements.questionText.textContent =
      localized(question.question);
  }

  ["A", "B", "C", "D"].forEach((answer) => {
    const button = $(
      `.answer-option[data-answer="${answer}"]`
    );

    if (!button) return;

    const textElement = $(".answer-text", button);

    if (textElement) {
      textElement.textContent =
        localized(question.options[answer]);
    }
  });

  if (state.answered) {
    updateAnswerFeedbackLanguage();
  }
}

/* =========================================================
   15. TIMER SYSTEM
========================================================= */

function getQuestionTime(difficulty) {
  if (state.gameMode === "no-limit") return null;

  if (state.gameMode === "flexible") {
    return state.flexibleDuration;
  }

  return CONFIG.timers[difficulty] || CONFIG.timers.medium;
}

function startTimer(difficulty) {
  stopTimer();

  const duration = getQuestionTime(difficulty);

  if (duration === null) {
    state.timeLeft = null;

    if (elements.timerDisplay) {
      elements.timerDisplay.textContent = "∞";
      elements.timerDisplay.classList.remove("timer-warning");
      elements.timerDisplay.setAttribute(
        "aria-label",
        state.language === "id"
          ? "Tanpa batas waktu"
          : "No time limit"
      );
    }

    return;
  }

  state.timeLeft = duration;
  state.timerDeadline = Date.now() + duration * 1000;
  updateTimerDisplay();

  // Use an absolute deadline so background-tab throttling does not extend a turn.
  state.timerInterval = window.setInterval(syncTimerWithDeadline, 250);
}

function syncTimerWithDeadline() {
  if (!state.gameActive || state.answered) {
    stopTimer();
    return;
  }

  if (state.timerDeadline === null) return;

  const remainingMs = state.timerDeadline - Date.now();
  state.timeLeft = Math.max(0, Math.ceil(remainingMs / 1000));
  updateTimerDisplay();

  if (remainingMs <= 0) {
    handleTimeout();
  }
}

function stopTimer() {
  if (state.timerInterval !== null) {
    window.clearInterval(state.timerInterval);
    state.timerInterval = null;
  }

  state.timerDeadline = null;
}

function updateTimerDisplay() {
  if (!elements.timerDisplay) return;

  if (state.timeLeft === null) {
    elements.timerDisplay.textContent = "∞";
    return;
  }

  elements.timerDisplay.textContent = state.timeLeft;

  elements.timerDisplay.classList.toggle(
    "timer-warning",
    state.timeLeft <= 10
  );

  elements.timerDisplay.setAttribute(
    "aria-label",
    `${state.timeLeft} ${t("seconds")}`
  );
}

/* =========================================================
   16. ANSWER BUTTON RESET
========================================================= */

function resetAnswerButtons() {
  $$(".answer-option").forEach((button) => {
    button.disabled = false;

    button.classList.remove(
      "correct",
      "incorrect",
      "selected"
    );

    button.removeAttribute("aria-pressed");
  });
}

/* =========================================================
   17. ANSWER SYSTEM
========================================================= */

function handleAnswer(selectedAnswer) {
  if (
    !state.gameActive ||
    state.answered ||
    !state.currentQuestion
  ) {
    return;
  }

  if (!["A", "B", "C", "D"].includes(selectedAnswer)) return;

  // A throttled background timer may not have fired yet when the app resumes.
  // Enforce the deadline in the answer path too, so a late tap cannot score.
  if (
    state.timerDeadline !== null &&
    Date.now() >= state.timerDeadline
  ) {
    handleTimeout();
    return;
  }

  state.answered = true;
  state.nextQuestionReady = true;
  state.lastAnswer = selectedAnswer;
  state.wasTimeout = false;

  stopTimer();

  const isCorrect =
    selectedAnswer === state.currentQuestion.answer;

  state.lastFeedbackCorrect = isCorrect;

  if (isCorrect) {
    state.correctCount++;
    state.score += CONFIG.pointsPerCorrectAnswer;
    playSound("correct");
  } else {
    state.wrongCount++;
    playSound("wrong");
  }

  if (elements.currentScore) {
    elements.currentScore.textContent = state.score;
  }

  updateAnswerButtons(selectedAnswer);
  showAnswerFeedback(isCorrect);
  updateAnswerExplanation();

  scheduleNextQuestion();
}

function handleTimeout() {
  if (!state.gameActive || state.answered) return;

  state.answered = true;
  state.nextQuestionReady = true;
  state.lastAnswer = null;
  state.wasTimeout = true;
  state.lastFeedbackCorrect = false;

  stopTimer();

  state.wrongCount++;

  updateAnswerButtons(null);
  showAnswerFeedback(false, true);
  updateAnswerExplanation();

  scheduleNextQuestion();
}

function updateAnswerButtons(selectedAnswer) {
  if (!state.currentQuestion) return;

  const correctAnswer = state.currentQuestion.answer;

  $$(".answer-option").forEach((button) => {
    const answer = button.dataset.answer;

    button.disabled = true;

    button.classList.remove(
      "correct",
      "incorrect",
      "selected"
    );

    if (answer === correctAnswer) {
      button.classList.add("correct");
    } else if (answer === selectedAnswer) {
      button.classList.add("incorrect");
    }

    if (answer === selectedAnswer) {
      button.classList.add("selected");
    }

    button.setAttribute(
      "aria-pressed",
      String(answer === selectedAnswer)
    );
  });
}

/* =========================================================
   18. ANSWER FEEDBACK AND BILINGUAL EXPLANATION
========================================================= */

function getFeedbackMessage() {
  if (state.wasTimeout) return t("timeout");

  return state.lastFeedbackCorrect
    ? t("correct")
    : t("incorrect");
}

function showAnswerFeedback(isCorrect, timeout = false) {
  if (!elements.answerFeedback) return;

  elements.answerFeedback.hidden = false;

  elements.answerFeedback.classList.remove(
    "correct",
    "incorrect"
  );

  elements.answerFeedback.classList.add(
    isCorrect ? "correct" : "incorrect"
  );

  const message = timeout
    ? t("timeout")
    : isCorrect
      ? t("correct")
      : t("incorrect");

  elements.answerFeedback.textContent = message;

  elements.answerFeedback.setAttribute("role", "status");
  elements.answerFeedback.setAttribute("aria-live", "polite");
}

function updateAnswerExplanation() {
  if (!elements.answerFeedback || !state.currentQuestion) return;

  const question = state.currentQuestion;
  const correctLetter = question.answer;

  const correctOption = localized(
    question.options[correctLetter],
    state.language
  );

  const explanationId = localized(question.explanation, "id");
  const explanationEn = localized(question.explanation, "en");

  const correctLabel = state.language === "id"
    ? "Jawaban benar"
    : "Correct answer";

  const explanationLabel = state.language === "id"
    ? "Penjelasan"
    : "Explanation";

  const idLabel = "Bahasa Indonesia";
  const enLabel = "English";

  const sections = [];

  sections.push(
    `${getFeedbackMessage()}\n${correctLabel}: ${correctLetter}. ${correctOption}`
  );

  if (explanationId) {
    sections.push(
      `${explanationLabel} (${idLabel}):\n${explanationId}`
    );
  }

  if (explanationEn) {
    sections.push(
      `${explanationLabel} (${enLabel}):\n${explanationEn}`
    );
  }

  elements.answerFeedback.textContent = sections.join("\n\n");

  elements.answerFeedback.classList.toggle(
    "correct",
    state.lastFeedbackCorrect
  );

  elements.answerFeedback.classList.toggle(
    "incorrect",
    !state.lastFeedbackCorrect
  );

  announceMessage(
    `${getFeedbackMessage()}. ${correctLabel}: ${correctLetter}. ${correctOption}`
  );
}

function updateAnswerFeedbackLanguage() {
  if (!state.answered || !elements.answerFeedback) return;

  updateAnswerExplanation();
}

/* =========================================================
   19. QUESTION PROGRESSION
========================================================= */

function clearAnswerTimeout() {
  if (state.answerTimeout !== null) {
    window.clearTimeout(state.answerTimeout);
    state.answerTimeout = null;
  }

  if (elements.nextQuestionButton) {
    elements.nextQuestionButton.hidden = true;
  }
}

function scheduleNextQuestion() {
  clearAnswerTimeout();

  if (!state.answered || !state.nextQuestionReady) return;

  if (elements.nextQuestionButton) {
    elements.nextQuestionButton.hidden = false;
    elements.nextQuestionButton.disabled = false;
  }

  const currentSession = state.gameSession;

  state.answerTimeout = window.setTimeout(() => {
    state.answerTimeout = null;

    if (
      currentSession !== state.gameSession ||
      !state.gameActive
    ) {
      return;
    }

    goToNextQuestion();
  }, CONFIG.answerDelay);
}

function goToNextQuestion() {
  if (!state.gameActive || !state.answered || !state.nextQuestionReady) return;

  // Lock progression before changing the index to prevent double advancement.
  state.nextQuestionReady = false;
  clearAnswerTimeout();

  state.currentQuestionIndex++;

  if (
    state.currentQuestionIndex >= state.selectedQuestions.length
  ) {
    finishGame();
    return;
  }

  renderQuestion();
}

/* =========================================================
   20. GAME RESULTS
========================================================= */

function finishGame() {
  if (!state.gameActive) return;

  stopTimer();
  clearAnswerTimeout();

  state.gameActive = false;
  state.answered = true;

  const totalQuestions = state.selectedQuestions.length;

  const accuracy = totalQuestions > 0
    ? Math.round((state.correctCount / totalQuestions) * 100)
    : 0;

  if (elements.finalScore) {
    elements.finalScore.textContent = state.score;
  }

  if (elements.correctAnswers) {
    elements.correctAnswers.textContent = state.correctCount;
  }

  if (elements.wrongAnswers) {
    elements.wrongAnswers.textContent = state.wrongCount;
  }

  if (elements.accuracyRate) {
    elements.accuracyRate.textContent = `${accuracy}%`;
  }

  saveGameResult();
  updateStatistics();
  renderLeaderboard();

  playSound("finish");
  showScreen("result");
}

/* =========================================================
   21. SAVE GAME RESULT
========================================================= */

function saveGameResult() {
  const statistics = getStatistics();

  statistics.totalGames += 1;
  statistics.totalScore += safeNumber(state.score);

  statistics.bestScore = Math.max(
    statistics.bestScore,
    safeNumber(state.score)
  );

  saveJSON(CONFIG.storage.statistics, statistics);

  const leaderboard = getLeaderboard();

  leaderboard.push({
    score: safeNumber(state.score),
    correct: safeNumber(state.correctCount),
    wrong: safeNumber(state.wrongCount),
    category: state.currentCategory,
    date: new Date().toISOString()
  });

  leaderboard.sort(
    (a, b) => b.score - a.score || b.correct - a.correct
  );

  saveJSON(
    CONFIG.storage.leaderboard,
    leaderboard.slice(0, CONFIG.leaderboardLimit)
  );
}

/* =========================================================
   22. PLAYER STATISTICS
========================================================= */

function updateStatistics() {
  const statistics = getStatistics();

  if (elements.totalScore) {
    elements.totalScore.textContent = statistics.totalScore;
  }

  if (elements.totalGames) {
    elements.totalGames.textContent = statistics.totalGames;
  }

  if (elements.bestScore) {
    elements.bestScore.textContent = statistics.bestScore;
  }
}

/* =========================================================
   23. LEADERBOARD
========================================================= */

function renderLeaderboard() {
  if (!elements.leaderboardList) return;

  const leaderboard = getLeaderboard();

  elements.leaderboardList.replaceChildren();

  if (leaderboard.length === 0) {
    const emptyMessage = document.createElement("p");

    emptyMessage.className = "empty-state";
    emptyMessage.textContent = t("emptyLeaderboard");

    elements.leaderboardList.appendChild(emptyMessage);
    return;
  }

  leaderboard.forEach((entry, index) => {
    const item = document.createElement("div");
    item.className = "leaderboard-item";

    const rank = document.createElement("span");
    rank.className = "leaderboard-rank";
    rank.textContent = `#${index + 1}`;

    const category = document.createElement("span");
    category.className = "leaderboard-category";
    category.textContent = t(`categories.${entry.category}`);

    const score = document.createElement("strong");
    score.className = "leaderboard-score";
    score.textContent = `${entry.score} ${t("points")}`;

    item.append(rank, category, score);
    elements.leaderboardList.appendChild(item);
  });
}

/* =========================================================
   24. EXIT AND RESET GAME
========================================================= */

function stopCurrentGame() {
  state.gameSession++;

  state.gameActive = false;
  state.answered = false;

  stopTimer();
  clearAnswerTimeout();
  resetAnswerButtons();
}

function exitGame() {
  if (!state.gameActive) {
    stopCurrentGame();
    showScreen("home");
    return;
  }

  if (!window.confirm(t("exitConfirm"))) return;

  stopCurrentGame();
  showScreen("home");
}

function returnHome() {
  stopCurrentGame();
  showScreen("home");
}


/* =========================================================
   LIVE CLOCK AND USER-CONTROLLED LOCATION
========================================================= */
function setupLiveClock() {
  const render = () => {
    const now = new Date();
    const locale = state.language === "id" ? "id-ID" : "en-US";
    if (elements.liveClock) {
      elements.liveClock.textContent = new Intl.DateTimeFormat(locale, {
        hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
      }).format(now);
    }
    if (elements.liveDate) {
      elements.liveDate.textContent = new Intl.DateTimeFormat(locale, {
        weekday: "long", day: "2-digit", month: "long", year: "numeric"
      }).format(now);
    }
    const timeLabel = $("#live-time-label");
    const locationLabel = $("#live-location-label");
    if (timeLabel) timeLabel.textContent = t("liveTime");
    if (locationLabel) locationLabel.textContent = t("liveLocation");
  };
  render();
  window.setInterval(render, 1000);
}

function setupLiveLocation() {
  if (elements.locationStatus) elements.locationStatus.textContent = t("locationOff");
}

function toggleLiveLocation() {
  if (state.locationWatchId !== null) {
    navigator.geolocation.clearWatch(state.locationWatchId);
    state.locationWatchId = null;
    if (elements.locationToggle) elements.locationToggle.textContent = t("enableLocation");
    if (elements.locationStatus) elements.locationStatus.textContent = t("locationOff");
    return;
  }

  if (!("geolocation" in navigator)) {
    if (elements.locationStatus) elements.locationStatus.textContent = t("locationUnsupported");
    return;
  }

  if (!window.isSecureContext) {
    if (elements.locationStatus) elements.locationStatus.textContent = state.language === "id"
      ? "Lokasi memerlukan koneksi HTTPS yang aman."
      : "Location requires a secure HTTPS connection.";
    return;
  }

  if (elements.locationStatus) {
    elements.locationStatus.textContent = state.language === "id"
      ? "Menunggu izin dan pembacaan lokasi perangkat..."
      : "Waiting for permission and device location...";
  }

  state.locationWatchId = navigator.geolocation.watchPosition(
    (position) => {
      const { latitude, longitude, accuracy } = position.coords;
      const locale = state.language === "id" ? "id-ID" : "en-US";
      const updated = new Intl.DateTimeFormat(locale, {
        hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
      }).format(new Date(position.timestamp));
      if (elements.locationStatus) {
        elements.locationStatus.textContent = state.language === "id"
          ? `Lintang: ${latitude.toFixed(5)} | Bujur: ${longitude.toFixed(5)} | Akurasi ±${Math.round(accuracy)} m | Diperbarui ${updated}`
          : `Lat: ${latitude.toFixed(5)} | Lon: ${longitude.toFixed(5)} | Accuracy ±${Math.round(accuracy)} m | Updated ${updated}`;
      }
      if (elements.locationToggle) elements.locationToggle.textContent = t("disableLocation");
    },
    () => {
      state.locationWatchId = null;
      if (elements.locationToggle) elements.locationToggle.textContent = t("enableLocation");
      if (elements.locationStatus) elements.locationStatus.textContent = t("locationDenied");
    },
    { enableHighAccuracy: true, maximumAge: 3000, timeout: 15000 }
  );
  if (elements.locationToggle) elements.locationToggle.textContent = t("disableLocation");
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    syncTimerWithDeadline();
  }
});

window.addEventListener("pagehide", () => {
  if (state.locationWatchId !== null && "geolocation" in navigator) {
    navigator.geolocation.clearWatch(state.locationWatchId);
    state.locationWatchId = null;
  }
});

/* =========================================================
   25. EVENT LISTENERS
========================================================= */

function setupEventListeners() {
  elements.startButton?.addEventListener("click", () => {
    playSound("click");
    openCategorySelection();
  });

  elements.languageButton?.addEventListener(
    "click",
    toggleLanguage
  );

  elements.soundButton?.addEventListener(
    "click",
    toggleSound
  );

  elements.exitGameButton?.addEventListener(
    "click",
    exitGame
  );

  elements.nextQuestionButton?.addEventListener("click", () => {
    goToNextQuestion();
  });

  elements.locationToggle?.addEventListener("click", toggleLiveLocation);

  elements.answerOptions?.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof Element)) return;

    const button = target.closest(".answer-option");

    if (!button || button.disabled) return;

    handleAnswer(button.dataset.answer);
  });

  elements.playAgainButton?.addEventListener("click", () => {
    playSound("click");

    if (state.currentCategory) {
      startGame(state.currentCategory);
    } else {
      openCategorySelection();
    }
  });

  elements.homeButton?.addEventListener(
    "click",
    returnHome
  );

  const categoryContainer = elements.categoryList ||
    $(".category-grid") ||
    $(".category-list") ||
    elements.categoryScreen;

  categoryContainer?.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof Element)) return;

    const button = target.closest("[data-category]");

    if (!button) return;

    const category = button.dataset.category;

    if (!CONFIG.categories.includes(category)) return;

    playSound("click");
    startGame(category);
  });

  $$("[data-screen]").forEach((button) => {
    button.addEventListener("click", () => {
      const screenName = normalizeScreenName(
        button.dataset.screen
      );

      if (!screenName || state.gameActive) return;

      playSound("click");

      if (screenName === "category") {
        openCategorySelection();
        return;
      }

      if (screenName === "home") {
        showScreen("home");
        return;
      }

      if (screenName === "leaderboard") {
        renderLeaderboard();
        showScreen("leaderboard");
      }
    });
  });
}

/* =========================================================
   26. APPLICATION INITIALIZATION
========================================================= */

function initializeApp() {
  if (!elements.app) {
    console.error(
      "TRIVION initialization failed: #app element not found."
    );

    return;
  }

  updateDocumentLanguage();

  setupLiveClock();
  setupLiveLocation();
  setupEventListeners();

  ensureCategoryButtons();
  createSettingsPanels();
  applyAccessibility();

  updateStaticLanguage();
  updateSoundLabel();
  updateStatistics();
  renderLeaderboard();

  resetAnswerButtons();
  showScreen("home");

  console.info("TRIVION initialized successfully.");
}

/* =========================================================
   27. START APPLICATION
========================================================= */

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initializeApp,
    { once: true }
  );
} else {
  initializeApp();
}

/* =========================================================
   END OF TRIVION APPLICATION
   Developed by Alpha Omega Store
   ========================================================= */
