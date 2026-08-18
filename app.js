// אפליקציית לימוד אנגלית - כיתות ג'-ד'
const STORAGE_KEY = "engLearnApp_v1";

const state = {
  screen: "home",
  categoryId: null,
  mode: null,
  session: null
};

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return { totalPoints: 0, streakDays: 0, bestStreakDays: 0, lastPlayedDate: null, categoryStars: {} };
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

let progress = loadProgress();

function touchDailyStreak() {
  const today = new Date().toISOString().slice(0, 10);
  if (progress.lastPlayedDate === today) return;
  const y = new Date();
  y.setDate(y.getDate() - 1);
  const yesterday = y.toISOString().slice(0, 10);
  progress.streakDays = progress.lastPlayedDate === yesterday ? progress.streakDays + 1 : 1;
  progress.bestStreakDays = Math.max(progress.bestStreakDays || 0, progress.streakDays);
  progress.lastPlayedDate = today;
  saveProgress();
}

function starsForPct(pct) {
  if (pct >= 0.9) return 3;
  if (pct >= 0.7) return 2;
  if (pct >= 0.5) return 1;
  return 0;
}

function addPoints(n) {
  progress.totalPoints += n;
  saveProgress();
}

function updateCategoryStars(catId, stars) {
  const current = progress.categoryStars[catId] || 0;
  if (stars > current) {
    progress.categoryStars[catId] = stars;
    saveProgress();
  }
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickRandom(arr, n) {
  return shuffle(arr).slice(0, Math.min(n, arr.length));
}

const PRAISE = [
  "כל הכבוד!", "מדהים!", "וואו, ידעת!", "אלוף/ה!", "מצוין!",
  "נהדר!", "כוכב/ת אמיתי/ת!", "פגיעה בול!", "יופי של תשובה!", "ישששש!"
];

function randomPraise() {
  return PRAISE[Math.floor(Math.random() * PRAISE.length)];
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = 0.82;
  u.pitch = 1.05;
  window.speechSynthesis.speak(u);
}

function getCategory(id) {
  return CATEGORIES.find((c) => c.id === id);
}

function starsHtml(stars, max = 3) {
  let html = "";
  for (let i = 0; i < max; i++) {
    html += `<span class="star ${i < stars ? "star-filled" : ""}">★</span>`;
  }
  return html;
}

// ---------- RENDER ----------

const app = document.getElementById("app");

function render() {
  let html = "";
  if (state.screen === "home") html = renderHome();
  else if (state.screen === "modes") html = renderModes();
  else if (state.screen === "flashcards") html = renderFlashcards();
  else if (state.screen === "match") html = renderMatch();
  else if (state.screen === "spell") html = renderSpell();
  else if (state.screen === "quiz") html = renderQuiz();
  else if (state.screen === "result") html = renderResult();

  app.innerHTML = `
    <div class="topbar">
      <div class="topbar-badge">🌟 <span>${progress.totalPoints}</span></div>
      <div class="topbar-title">${screenTitle()}</div>
      <div class="topbar-badge">🔥 <span>${progress.streakDays}</span></div>
    </div>
    <div class="screen">${html}</div>
  `;
}

function screenTitle() {
  if (state.screen === "home") return "מאיה ופיקו";
  const cat = state.categoryId ? getCategory(state.categoryId) : null;
  return cat ? `${cat.icon} ${cat.name}` : "מאיה ופיקו";
}

function renderHome() {
  const cards = CATEGORIES.map((c) => {
    const stars = progress.categoryStars[c.id] || 0;
    return `
      <button class="category-card" data-action="open-category" data-cat="${c.id}" style="--accent:${c.color}">
        <div class="category-icon">${c.icon}</div>
        <div class="category-name">${c.name}</div>
        <div class="category-stars">${starsHtml(stars)}</div>
      </button>
    `;
  }).join("");

  return `
    <div class="home-intro">בחר/י נושא כדי להתחיל לשחק ולתרגל! 🚀</div>
    <div class="category-grid">${cards}</div>
  `;
}

function renderModes() {
  const cat = getCategory(state.categoryId);
  const modes = [
    { id: "flashcards", name: "כרטיסיות", desc: "להכיר את המילים", icon: "🗂️" },
    { id: "match", name: "התאמה", desc: "לחבר בין זוגות", icon: "🧩" },
    { id: "spell", name: "איות", desc: "לכתוב את המילה", icon: "✍️" },
    { id: "quiz", name: "חידון", desc: "לענות נכון", icon: "🏆" }
  ];
  const buttons = modes
    .map(
      (m) => `
      <button class="mode-card" data-action="select-mode" data-mode="${m.id}">
        <div class="mode-icon">${m.icon}</div>
        <div class="mode-name">${m.name}</div>
        <div class="mode-desc">${m.desc}</div>
      </button>
    `
    )
    .join("");

  return `
    <button class="back-btn" data-action="go-home">→ חזרה לנושאים</button>
    <div class="mode-grid">${buttons}</div>
  `;
}

// ---------- FLASHCARDS ----------

function renderFlashcards() {
  const cat = getCategory(state.categoryId);
  if (!state.session) {
    state.session = { index: 0, flipped: false, words: cat.words };
  }
  const s = state.session;
  const w = s.words[s.index];
  return `
    <button class="back-btn" data-action="go-modes">→ חזרה לתפריט</button>
    <div class="progress-dots">
      ${s.words.map((_, i) => `<span class="dot ${i === s.index ? "dot-active" : ""}"></span>`).join("")}
    </div>
    <div class="flashcard ${s.flipped ? "flipped" : ""}" data-action="flash-flip">
      <div class="flashcard-face flashcard-front">
        <div class="flashcard-emoji">${w.emoji}</div>
        <div class="flashcard-he">${w.he}</div>
        <div class="flashcard-hint">הקש/י לגילוי המילה באנגלית</div>
      </div>
      <div class="flashcard-face flashcard-back">
        <div class="flashcard-emoji">${w.emoji}</div>
        <div class="flashcard-en" dir="ltr">${w.en}</div>
        <button class="speak-btn" data-action="flash-speak">🔊 השמע</button>
      </div>
    </div>
    <div class="flash-nav">
      <button class="nav-btn" data-action="flash-prev" ${s.index === 0 ? "disabled" : ""}>◀ הקודם</button>
      <button class="nav-btn nav-primary" data-action="flash-next">
        ${s.index === s.words.length - 1 ? "סיימתי! 🎉" : "הבא ▶"}
      </button>
    </div>
  `;
}

// ---------- MATCH ----------

function renderMatch() {
  const cat = getCategory(state.categoryId);
  if (!state.session) {
    const words = pickRandom(cat.words, 6);
    state.session = {
      words,
      left: shuffle(words.map((w, i) => ({ id: i, w }))),
      right: shuffle(words.map((w, i) => ({ id: i, w }))),
      selectedLeft: null,
      selectedRight: null,
      matched: [],
      mistakes: 0
    };
  }
  const s = state.session;

  const leftCards = s.left
    .map(
      (item) => `
      <button class="match-card ${s.matched.includes(item.id) ? "matched" : ""} ${s.selectedLeft === item.id ? "selected" : ""}"
        data-action="match-pick" data-side="left" data-id="${item.id}" ${s.matched.includes(item.id) ? "disabled" : ""}>
        <span class="match-emoji">${item.w.emoji}</span>
        <span class="match-he">${item.w.he}</span>
      </button>`
    )
    .join("");

  const rightCards = s.right
    .map(
      (item) => `
      <button class="match-card ${s.matched.includes(item.id) ? "matched" : ""} ${s.selectedRight === item.id ? "selected" : ""}"
        data-action="match-pick" data-side="right" data-id="${item.id}" ${s.matched.includes(item.id) ? "disabled" : ""}>
        <span class="match-en" dir="ltr">${item.w.en}</span>
      </button>`
    )
    .join("");

  return `
    <button class="back-btn" data-action="go-modes">→ חזרה לתפריט</button>
    <div class="match-info">חברו בין המילה העברית לאנגלית! (${s.matched.length}/${s.words.length})</div>
    <div class="match-columns">
      <div class="match-col">${leftCards}</div>
      <div class="match-col">${rightCards}</div>
    </div>
  `;
}

// ---------- SPELL ----------

function renderSpell() {
  const cat = getCategory(state.categoryId);
  if (!state.session) {
    const words = pickRandom(cat.words, Math.min(8, cat.words.length));
    state.session = { words, index: 0, correct: 0, feedback: null, combo: 0, hintsUsed: 0 };
    setTimeout(() => speak(state.session.words[0].en), 300);
  }
  const s = state.session;
  const w = s.words[s.index];
  const revealed = w.en.slice(0, s.hintsUsed);
  const blanks = w.en
    .split("")
    .map((ch, i) => (ch === " " ? " " : i < s.hintsUsed ? ch.toUpperCase() : "_"))
    .join(" ");
  const hintAvailable = s.hintsUsed < w.en.length;

  return `
    <button class="back-btn" data-action="go-modes">→ חזרה לתפריט</button>
    <div class="progress-text">שאלה ${s.index + 1} מתוך ${s.words.length} &nbsp;|&nbsp; נכונות: ${s.correct} &nbsp;|&nbsp; רצף: ${s.combo}🔥</div>
    <div class="spell-card">
      <div class="spell-emoji">${w.emoji}</div>
      <div class="spell-he">${w.he}</div>
      <div class="spell-actions">
        <button class="speak-btn" data-action="spell-speak">🔊 השמע מילה</button>
        <button class="speak-btn" data-action="spell-hint" ${s.feedback || !hintAvailable ? "disabled" : ""}>💡 עזרה</button>
      </div>
      <div class="spell-blanks" dir="ltr">${blanks}</div>
      <input type="text" id="spell-input" class="spell-input" dir="ltr" autocomplete="off" autocapitalize="off"
        placeholder="כתוב/י באנגלית..." value="${revealed}" ${s.feedback ? "disabled" : ""} />
      <div class="spell-feedback ${s.feedback ? s.feedback.type : ""}">${s.feedback ? s.feedback.msg : ""}</div>
      ${
        s.feedback
          ? `<button class="nav-btn nav-primary" data-action="spell-next">המשך ▶</button>`
          : `<button class="nav-btn nav-primary" data-action="spell-submit">בדוק ✔</button>`
      }
    </div>
  `;
}

// ---------- QUIZ ----------

function buildQuizQuestions(cat) {
  const n = Math.min(10, cat.words.length * 2);
  const questions = [];
  const pool = shuffle(cat.words);
  for (let i = 0; i < n; i++) {
    const word = pool[i % pool.length];
    const direction = i % 2 === 0 ? "en2he" : "he2en";
    const distractorsPool = cat.words.filter((w) => w.en !== word.en);
    const distractors = pickRandom(distractorsPool, Math.min(3, distractorsPool.length));
    const options = shuffle([word, ...distractors]);
    questions.push({ word, direction, options });
  }
  return questions;
}

function renderQuiz() {
  const cat = getCategory(state.categoryId);
  if (!state.session) {
    state.session = { questions: buildQuizQuestions(cat), index: 0, correct: 0, answered: null, combo: 0 };
  }
  const s = state.session;
  const q = s.questions[s.index];

  let promptHtml, optionsHtml;
  if (q.direction === "en2he") {
    promptHtml = `<div class="quiz-prompt-en" dir="ltr">${q.word.en}</div><button class="speak-btn" data-action="quiz-speak">🔊</button>`;
    optionsHtml = q.options
      .map(
        (o, i) => `<button class="quiz-option ${optionClass(s, o)}" data-action="quiz-answer" data-idx="${i}" ${s.answered ? "disabled" : ""}>
          <span class="match-emoji">${o.emoji}</span> ${o.he}
        </button>`
      )
      .join("");
  } else {
    promptHtml = `<div class="quiz-prompt-he">${q.word.emoji} ${q.word.he}</div>`;
    optionsHtml = q.options
      .map(
        (o, i) => `<button class="quiz-option ${optionClass(s, o)}" data-action="quiz-answer" data-idx="${i}" ${s.answered ? "disabled" : ""} dir="ltr">
          ${o.en}
        </button>`
      )
      .join("");
  }

  return `
    <button class="back-btn" data-action="go-modes">→ חזרה לתפריט</button>
    <div class="progress-text">שאלה ${s.index + 1} מתוך ${s.questions.length} &nbsp;|&nbsp; נכונות: ${s.correct} &nbsp;|&nbsp; רצף: ${s.combo}🔥</div>
    <div class="quiz-card">
      <div class="quiz-prompt">${promptHtml}</div>
      <div class="quiz-options">${optionsHtml}</div>
      ${s.answered ? `<div class="spell-feedback ${s.answered === q.word.en ? "feedback-correct" : "feedback-wrong"}">${s.answerFeedback}</div>` : ""}
      ${s.answered ? `<button class="nav-btn nav-primary" data-action="quiz-next">המשך ▶</button>` : ""}
    </div>
  `;

  function optionClass(session, option) {
    if (!session.answered) return "";
    const isCorrect = option.en === q.word.en;
    if (isCorrect) return "option-correct";
    if (session.answered === option.en) return "option-wrong";
    return "";
  }
}

// ---------- RESULT ----------

function renderResult() {
  const s = state.session;
  return `
    <div class="result-card">
      <div class="result-stars">${starsHtml(s.stars)}</div>
      <div class="result-title">${resultTitle(s.stars)}</div>
      <div class="result-stats">נכונות: ${s.correct} מתוך ${s.total}</div>
      <div class="result-points">+${s.pointsEarned} 🌟 נקודות</div>
      <div class="result-buttons">
        <button class="nav-btn nav-primary" data-action="replay">שחק/י שוב 🔁</button>
        <button class="nav-btn" data-action="go-modes">תפריט הנושא</button>
        <button class="nav-btn" data-action="go-home">לדף הבית</button>
      </div>
    </div>
  `;
}

function resultTitle(stars) {
  if (stars === 3) return "מושלם! כל הכבוד! 🏆";
  if (stars === 2) return "יפה מאוד! 👏";
  if (stars === 1) return "כל הכבוד, תרגול עושה שלמות! 💪";
  return "לא נורא, ננסה שוב! 😊";
}

// ---------- EVENT HANDLING ----------

app.addEventListener("click", (e) => {
  const target = e.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;

  if (action === "open-category") {
    state.categoryId = target.dataset.cat;
    state.screen = "modes";
    state.mode = null;
    state.session = null;
  } else if (action === "go-home") {
    state.screen = "home";
    state.categoryId = null;
    state.session = null;
  } else if (action === "go-modes") {
    state.screen = "modes";
    state.session = null;
  } else if (action === "select-mode") {
    state.mode = target.dataset.mode;
    state.screen = target.dataset.mode;
    state.session = null;
  } else if (action === "flash-flip") {
    state.session.flipped = !state.session.flipped;
    if (state.session.flipped) speak(state.session.words[state.session.index].en);
  } else if (action === "flash-speak") {
    speak(state.session.words[state.session.index].en);
  } else if (action === "flash-prev") {
    state.session.index = Math.max(0, state.session.index - 1);
    state.session.flipped = false;
  } else if (action === "flash-next") {
    const s = state.session;
    if (s.index === s.words.length - 1) {
      touchDailyStreak();
      addPoints(5);
      state.screen = "modes";
      state.session = null;
    } else {
      s.index++;
      s.flipped = false;
    }
  } else if (action === "match-pick") {
    handleMatchPick(target.dataset.side, parseInt(target.dataset.id, 10));
    return render();
  } else if (action === "spell-submit") {
    handleSpellSubmit();
    return render();
  } else if (action === "spell-next") {
    handleSpellNext();
    return render();
  } else if (action === "spell-hint") {
    handleSpellHint();
    return render();
  } else if (action === "spell-speak") {
    speak(state.session.words[state.session.index].en);
    return;
  } else if (action === "quiz-speak") {
    speak(state.session.questions[state.session.index].word.en);
    return;
  } else if (action === "quiz-answer") {
    handleQuizAnswer(target.dataset.idx);
    return render();
  } else if (action === "quiz-next") {
    handleQuizNext();
    return render();
  } else if (action === "replay") {
    state.screen = state.mode;
    state.session = null;
  }

  render();
  focusSpellInput();
});

app.addEventListener("keydown", (e) => {
  if (e.target && e.target.id === "spell-input" && e.key === "Enter") {
    if (!state.session.feedback) {
      handleSpellSubmit();
    } else {
      handleSpellNext();
    }
    render();
    focusSpellInput();
  }
});

function focusSpellInput() {
  const input = document.getElementById("spell-input");
  if (input) {
    input.focus();
    const len = input.value.length;
    input.setSelectionRange(len, len);
  }
}

function handleMatchPick(side, id) {
  const s = state.session;
  if (side === "left") s.selectedLeft = s.selectedLeft === id ? null : id;
  else s.selectedRight = s.selectedRight === id ? null : id;

  if (s.selectedLeft !== null && s.selectedRight !== null) {
    if (s.selectedLeft === s.selectedRight) {
      s.matched.push(s.selectedLeft);
      addPoints(10);
      speak(s.words[s.selectedLeft].en);
    } else {
      s.mistakes++;
    }
    s.selectedLeft = null;
    s.selectedRight = null;

    if (s.matched.length === s.words.length) {
      const pct = Math.max(0, (s.words.length - s.mistakes) / s.words.length);
      finishActivity(s.words.length, s.words.length, starsForPct(pct), s.words.length * 10);
    }
  }
}

function handleSpellHint() {
  const s = state.session;
  if (s.feedback) return;
  const w = s.words[s.index];
  if (s.hintsUsed < w.en.length) s.hintsUsed++;
}

function handleSpellSubmit() {
  const s = state.session;
  const input = document.getElementById("spell-input");
  const answer = (input ? input.value : "").trim().toLowerCase();
  const w = s.words[s.index];
  if (answer === w.en.toLowerCase()) {
    s.combo++;
    const bonus = Math.max(2, 10 + Math.min(s.combo * 2, 20) - s.hintsUsed * 3);
    addPoints(bonus);
    s.correct++;
    s.feedback = { type: "feedback-correct", msg: `${randomPraise()} ✅ (+${bonus})` };
  } else {
    s.combo = 0;
    s.feedback = { type: "feedback-wrong", msg: `לא נכון... המילה היא: ${w.en}` };
  }
}

function handleSpellNext() {
  const s = state.session;
  if (s.index === s.words.length - 1) {
    finishActivity(s.correct, s.words.length, starsForPct(s.correct / s.words.length), s.correct * 10);
  } else {
    s.index++;
    s.feedback = null;
    s.hintsUsed = 0;
    setTimeout(() => speak(s.words[s.index].en), 300);
  }
}

function handleQuizAnswer(idx) {
  const s = state.session;
  const q = s.questions[s.index];
  const chosen = q.options[parseInt(idx, 10)];
  s.answered = chosen.en;
  if (chosen.en === q.word.en) {
    s.correct++;
    s.combo++;
    const bonus = 10 + Math.min(s.combo * 2, 20);
    addPoints(bonus);
    s.answerFeedback = `${randomPraise()} ✅ (+${bonus})`;
  } else {
    s.combo = 0;
    const correctAnswer = q.direction === "en2he" ? q.word.he : q.word.en;
    s.answerFeedback = `לא נכון... התשובה הנכונה: ${correctAnswer}`;
  }
}

function handleQuizNext() {
  const s = state.session;
  if (s.index === s.questions.length - 1) {
    finishActivity(s.correct, s.questions.length, starsForPct(s.correct / s.questions.length), s.correct * 10);
  } else {
    s.index++;
    s.answered = null;
  }
}

function finishActivity(correct, total, stars, pointsEarned) {
  touchDailyStreak();
  updateCategoryStars(state.categoryId, stars);
  state.screen = "result";
  state.session = { correct, total, stars, pointsEarned };
}

// ---------- INIT ----------

render();
