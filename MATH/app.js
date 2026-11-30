(function () {
  "use strict";

  const TEST_SIZE = 20;
  const LETTERS = ["A", "B", "C", "D"];

  let exercises = [];
  let exById = new Map();
  let adminPin = "";
  let isAdmin = false;

  let state = {
    solvedIds: [],
    history: [],
    activeTest: null,
    theme: "light",
    cooldowns: {},
    creditLog: [],
    budget: {
      hours_left: 0,
      minutes_left: 0,
      seconds_left: 0,
      earned_today_minutes: 0,
      daily_cap_minutes: 120,
      remaining_daily_earn_minutes: 120,
      minutes_per_correct: 15,
    },
    config: {
      minutesPerCorrect: 15,
      dailyCapMinutes: 120,
      wrongCooldownSeconds: 60,
    },
  };

  // Quick practice state
  let quickCurrent = null; // exercise object
  let quickSelectedIdx = null;
  let quickResult = null; // last submission result
  let quickCooldownTimer = null;

  let timerInterval = null;
  let budgetPollInterval = null;
  let expandAllBankSolutions = false;
  let currentSubView = "dashboard"; // dashboard | quick | runner | results

  // --- API Helper ---
  async function api(path, options = {}) {
    const headers = { ...(options.headers || {}) };
    if (options.body && !headers["Content-Type"]) {
      headers["Content-Type"] = "application/json";
    }
    if (adminPin) {
      headers["X-Admin-Pin"] = adminPin;
    }
    const res = await fetch(path, { ...options, headers });
    const text = await res.text();
    let data = {};
    try {
      data = text ? JSON.parse(text) : {};
    } catch (_) {
      data = { error: text || `HTTP ${res.status}` };
    }
    if (!res.ok) {
      const err = new Error(data.error || `Request failed (${res.status})`);
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  }

  // --- Formatting Helpers ---
  function isSolved(id) {
    return state.solvedIds.includes(id);
  }

  function formatDuration(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function formatCreditSeconds(totalSeconds) {
    const sec = Math.max(0, Math.round(totalSeconds));
    const hrs = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const remSec = sec % 60;
    if (hrs > 0) {
      return mins > 0 ? `${hrs}h ${mins}m` : `${hrs}h`;
    }
    if (mins > 0) {
      return `${mins}m`;
    }
    if (remSec > 0) {
      return `${remSec}s`;
    }
    return "0m";
  }

  function formatScore(val) {
    return (Math.round(val * 100) / 100).toFixed(2).replace(/\.00$/, "");
  }

  function renderMath(el) {
    if (typeof window.renderMathInElement === "function" && el) {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
        ],
        throwOnError: false,
      });
    }
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
  }

  // --- Data Loading ---
  async function loadAllFromServer() {
    try {
      const [st, exRes] = await Promise.all([api("/api/state"), api("/api/exercises")]);
      document.getElementById("server-error-banner").style.display = "none";
      state = { ...state, ...st };
      isAdmin = Boolean(st.isAdmin && adminPin);
      exercises = Array.isArray(exRes.exercises) ? exRes.exercises : [];
      exById = new Map(exercises.map((ex) => [ex.id, ex]));
      applyTheme();
      initTopicDropdowns();
      updateAdminButtonUI();
      renderAll();
    } catch (err) {
      console.error("Failed to load server state:", err);
      document.getElementById("server-error-banner").style.display = "block";
    }
  }

  async function refreshBudgetQuietly() {
    try {
      const b = await api("/api/budget");
      state.budget = b;
      renderCreditWidgets();
    } catch (_) {
      // Ignore transient poll errors
    }
  }

  function initTopicDropdowns() {
    const topics = [...new Set(exercises.map((ex) => ex.topic))];

    const bankSel = document.getElementById("bank-topic-filter");
    const prevBank = bankSel.value;
    bankSel.innerHTML = `<option value="all">All Topics (${exercises.length})</option>`;
    topics.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t;
      const count = exercises.filter((ex) => ex.topic === t).length;
      opt.textContent = `${t} (${count})`;
      bankSel.appendChild(opt);
    });
    if ([...bankSel.options].some((o) => o.value === prevBank)) bankSel.value = prevBank;

    const quickSel = document.getElementById("quick-topic-select");
    const prevQuick = quickSel.value;
    quickSel.innerHTML = `<option value="all">All Topics</option>`;
    topics.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t;
      opt.textContent = t;
      quickSel.appendChild(opt);
    });
    if ([...quickSel.options].some((o) => o.value === prevQuick)) quickSel.value = prevQuick;

    document.getElementById("bank-badge").textContent = String(exercises.length);
  }

  // --- Tabs & Subviews ---
  function switchTab(tabName) {
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    document.querySelectorAll(".view").forEach((view) => {
      view.classList.toggle("active", view.id === `view-${tabName}`);
    });
    if (tabName === "bank") renderBank();
    if (tabName === "history") {
      loadAllFromServer().then(() => renderHistory());
    }
    if (tabName === "test") renderDashboard();
  }

  function showTestSubView(which) {
    currentSubView = which;
    document.getElementById("test-dashboard").style.display = which === "dashboard" ? "grid" : "none";
    document.getElementById("quick-practice").style.display = which === "quick" ? "block" : "none";
    document.getElementById("test-runner").style.display = which === "runner" ? "block" : "none";
    document.getElementById("test-results").style.display = which === "results" ? "block" : "none";

    if (which !== "runner" && timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    if (which !== "quick" && quickCooldownTimer) {
      clearInterval(quickCooldownTimer);
      quickCooldownTimer = null;
    }
  }

  // --- Credit Widgets ---
  function renderCreditWidgets() {
    const b = state.budget || {};
    const secLeft = Number(b.seconds_left || 0);
    const hoursLeft = Number(b.hours_left || 0);
    const earnedToday = Number(b.earned_today_minutes || 0);
    const dailyCap = Number(b.daily_cap_minutes || 120);
    const remDaily = Number(b.remaining_daily_earn_minutes || 0);
    const perQ = Number(b.minutes_per_correct || 15);

    const formatted = formatCreditSeconds(secLeft);

    // Header chip
    const headerChip = document.getElementById("header-credit-chip");
    document.getElementById("header-credit-time").textContent = `${formatted} left`;
    headerChip.classList.toggle("credit-zero", secLeft <= 0);
    headerChip.classList.toggle("credit-good", secLeft > 0);

    // Dashboard wallet banner
    const bigEl = document.getElementById("dash-credit-time");
    bigEl.textContent = formatted;
    bigEl.classList.toggle("is-zero", secLeft <= 0);
    bigEl.classList.toggle("is-good", secLeft > 0);

    document.getElementById("dash-credit-hours").textContent = `(${hoursLeft.toFixed(2)} hours available)`;

    const pctDaily = dailyCap > 0 ? Math.min(100, Math.round((earnedToday / dailyCap) * 100)) : 0;
    document.getElementById("dash-daily-text").textContent = `${Math.round(earnedToday)} / ${dailyCap} min`;
    document.getElementById("dash-daily-fill").style.width = `${pctDaily}%`;
    document.getElementById("dash-daily-remaining").textContent =
      remDaily > 0 ? `${Math.round(remDaily)} min left to earn today` : "Daily earning cap reached!";

    const qDone = Math.floor(earnedToday / perQ);
    const qCap = Math.floor(dailyCap / perQ);
    document.getElementById("dash-daily-questions").textContent = `${qDone} / ${qCap} problems`;

    const hintEl = document.getElementById("dash-credit-hint");
    if (remDaily <= 0) {
      hintEl.innerHTML = `You reached today's <strong>${dailyCap / 60}h earning cap</strong>! You can still study for practice, and tomorrow you can earn another ${dailyCap / 60}h.`;
    } else {
      hintEl.innerHTML = `Solve <strong>1 problem</strong> correctly to earn <strong>+${perQ} min</strong> of gaming time (capped at <strong>${dailyCap / 60}h / day</strong>).`;
    }

    // Admin modal stats if open
    const adminBal = document.getElementById("admin-balance-val");
    if (adminBal) adminBal.textContent = `${formatted} (${Math.round(secLeft / 60)} min)`;
    const adminDaily = document.getElementById("admin-daily-val");
    if (adminDaily) adminDaily.textContent = `${Math.round(earnedToday)} / ${dailyCap} min`;
  }

  // --- Dashboard ---
  function renderDashboard() {
    renderCreditWidgets();

    const total = exercises.length;
    const solvedCount = state.solvedIds.length;
    const unsolvedCount = Math.max(0, total - solvedCount);
    const pct = total ? Math.round((solvedCount / total) * 100) : 0;

    document.getElementById("header-solved-count").textContent = `${solvedCount} / ${total}`;
    document.getElementById("dash-unsolved").textContent = unsolvedCount;
    document.getElementById("dash-progress-fill").style.width = `${pct}%`;
    document.getElementById("dash-solved-pct").textContent = `${pct}% mastered`;
    document.getElementById("dash-solved-num").textContent = `${solvedCount} / ${total} solved`;

    const quickBtn = document.getElementById("start-quick-btn");
    const startBtn = document.getElementById("start-test-btn");
    const resumeBtn = document.getElementById("resume-test-btn");
    const notice = document.getElementById("pool-notice");

    if (unsolvedCount === 0 && total > 0) {
      quickBtn.disabled = true;
      startBtn.disabled = true;
      startBtn.textContent = "All 100 Exercises Solved!";
      notice.textContent = "All exercises have been solved! Ask Admin to reset progress if you want another round.";
    } else if (unsolvedCount < TEST_SIZE && total > 0) {
      quickBtn.disabled = false;
      startBtn.disabled = false;
      startBtn.textContent = `Start Test (${unsolvedCount} Remaining)`;
      notice.textContent = `Fewer than 20 unsolved exercises remain — your next test will include all ${unsolvedCount} remaining exercises.`;
    } else {
      quickBtn.disabled = false;
      startBtn.disabled = false;
      startBtn.textContent = "Start 20-Question Test";
      notice.textContent = "";
    }

    resumeBtn.style.display = state.activeTest ? "inline-flex" : "none";

    // Topic breakdown
    const topicMap = new Map();
    for (const ex of exercises) {
      if (!topicMap.has(ex.topic)) topicMap.set(ex.topic, { total: 0, solved: 0 });
      const entry = topicMap.get(ex.topic);
      entry.total += 1;
      if (isSolved(ex.id)) entry.solved += 1;
    }

    const breakdownEl = document.getElementById("topic-breakdown");
    breakdownEl.innerHTML = "";
    for (const [topic, counts] of topicMap.entries()) {
      const tPct = Math.round((counts.solved / counts.total) * 100);
      const row = document.createElement("div");
      row.className = "topic-row";
      row.innerHTML = `
        <div class="topic-row-top">
          <span>${topic}</span>
          <span>${counts.solved} / ${counts.total}</span>
        </div>
        <div class="topic-bar">
          <div class="topic-bar-inner" style="width:${tPct}%"></div>
        </div>
      `;
      breakdownEl.appendChild(row);
    }
  }

  // --- Quick Practice (1-by-1) ---
  async function openQuickPractice() {
    showTestSubView("quick");
    await loadNextQuickQuestion(false);
  }

  async function loadNextQuickQuestion(excludeCurrent = true) {
    if (quickCooldownTimer) {
      clearInterval(quickCooldownTimer);
      quickCooldownTimer = null;
    }
    const topic = document.getElementById("quick-topic-select").value;
    const excludeId = excludeCurrent && quickCurrent ? quickCurrent.id : null;

    const container = document.getElementById("quick-question-container");
    container.innerHTML = `<div class="card"><p class="muted">Loading next problem...</p></div>`;

    try {
      const res = await api("/api/quick/next", {
        method: "POST",
        body: JSON.stringify({ topic, excludeId }),
      });
      if (res.budget) {
        state.budget = res.budget;
        renderCreditWidgets();
      }
      document.getElementById("quick-remaining-pill").textContent = `${res.remainingUnsolved} unsolved`;

      if (!res.exercise) {
        quickCurrent = null;
        container.innerHTML = `
          <div class="card">
            <h3>No unsolved exercises left in this topic!</h3>
            <p class="muted">Choose another topic above or return to the dashboard.</p>
          </div>
        `;
        return;
      }

      quickCurrent = res.exercise;
      quickSelectedIdx = null;
      quickResult = null;
      renderQuickQuestion(res.cooldownRemainingSeconds || 0);
    } catch (err) {
      container.innerHTML = `<div class="card alert-card"><p>${err.message}</p></div>`;
    }
  }

  function renderQuickQuestion(initialCooldownSec = 0) {
    const ex = quickCurrent;
    if (!ex) return;

    const container = document.getElementById("quick-question-container");
    const answeredCorrectly = quickResult && quickResult.correct;
    const cardClass = answeredCorrectly
      ? "card-correct"
      : quickResult && !quickResult.correct
      ? "card-wrong"
      : "";

    let feedbackHtml = "";
    if (answeredCorrectly) {
      let creditLine = "";
      if (quickResult.earnedMinutes > 0) {
        creditLine = `🎮 <strong>+${quickResult.earnedMinutes} minutes</strong> added to your gaming budget! (Now: <strong>${formatCreditSeconds(state.budget.seconds_left)}</strong>)`;
      } else if (quickResult.cappedToday) {
        creditLine = `✅ Solved! You already reached today's <strong>${state.budget.daily_cap_minutes / 60}h daily earning cap</strong> — great discipline!`;
      } else {
        creditLine = `✅ Correct!`;
      }
      feedbackHtml = `
        <div class="feedback-banner is-correct">
          <div style="margin-bottom:6px;">${creditLine}</div>
          <div class="explanation-box" style="margin-top:10px;">
            <strong>Resolution (${LETTERS[quickResult.correctIndex]}):</strong> ${quickResult.explanation}
          </div>
        </div>
      `;
    } else if (initialCooldownSec > 0) {
      feedbackHtml = `
        <div class="feedback-banner is-cooldown" id="quick-cooldown-banner">
          ⏳ <strong>Cooldown active:</strong> Please wait <strong id="quick-cd-sec">${initialCooldownSec}s</strong> before retrying this problem, or click <em>Skip / Another Problem</em>.
        </div>
      `;
    }

    container.innerHTML = `
      <article class="card question-card ${cardClass}">
        <div class="q-header">
          <div class="q-meta">
            <span class="q-number">Problem #${ex.id}</span>
            <span class="badge badge-topic">${ex.topic}</span>
            <span class="q-source">${ex.source}</span>
          </div>
          <span class="badge badge-correct">+${state.config.minutesPerCorrect} min if correct</span>
        </div>
        <div class="q-body">${ex.question}</div>
        ${ex.svg ? `<div class="q-figure">${ex.svg}</div>` : ""}
        <div class="options-grid">
          ${ex.options
            .map((opt, optIdx) => {
              let cls = "";
              if (answeredCorrectly) {
                if (optIdx === quickResult.correctIndex) cls = "opt-correct";
              } else if (quickSelectedIdx === optIdx) {
                cls = "selected";
              }
              return `
                <button type="button" class="option-btn quick-opt-btn ${cls}" data-opt="${optIdx}" ${answeredCorrectly || initialCooldownSec > 0 ? "disabled" : ""}>
                  <span class="option-letter">${LETTERS[optIdx]}</span>
                  <span class="option-content">${opt}</span>
                </button>
              `;
            })
            .join("")}
        </div>
        ${feedbackHtml}
        <div class="quick-actions-bar">
          ${
            answeredCorrectly
              ? `<span class="muted small">Exercise marked as solved!</span>
                 <button type="button" class="btn btn-primary btn-lg" id="quick-next-btn">Next Problem →</button>`
              : `<span class="muted small">Select an option and submit to verify on the server.</span>
                 <button type="button" class="btn btn-primary" id="quick-submit-btn" ${quickSelectedIdx === null || initialCooldownSec > 0 ? "disabled" : ""}>Check Answer</button>`
          }
        </div>
      </article>
    `;

    container.querySelectorAll(".quick-opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (answeredCorrectly) return;
        quickSelectedIdx = Number(btn.dataset.opt);
        container.querySelectorAll(".quick-opt-btn").forEach((b) => {
          b.classList.toggle("selected", Number(b.dataset.opt) === quickSelectedIdx);
        });
        const subBtn = document.getElementById("quick-submit-btn");
        if (subBtn) subBtn.disabled = false;
      });
    });

    const submitBtn = document.getElementById("quick-submit-btn");
    if (submitBtn) {
      submitBtn.addEventListener("click", submitQuickAnswer);
    }

    const nextBtn = document.getElementById("quick-next-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => loadNextQuickQuestion(true));
    }

    renderMath(container);

    if (initialCooldownSec > 0 && !answeredCorrectly) {
      startQuickCooldownCountdown(initialCooldownSec);
    }
  }

  function startQuickCooldownCountdown(seconds) {
    if (quickCooldownTimer) clearInterval(quickCooldownTimer);
    let rem = seconds;
    quickCooldownTimer = setInterval(() => {
      rem -= 1;
      const secEl = document.getElementById("quick-cd-sec");
      if (rem <= 0) {
        clearInterval(quickCooldownTimer);
        quickCooldownTimer = null;
        quickResult = null;
        renderQuickQuestion(0);
      } else if (secEl) {
        secEl.textContent = `${rem}s`;
      }
    }, 1000);
  }

  async function submitQuickAnswer() {
    if (!quickCurrent || quickSelectedIdx === null) return;
    const submitBtn = document.getElementById("quick-submit-btn");
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Checking...";
    }

    try {
      const res = await api("/api/quick/answer", {
        method: "POST",
        body: JSON.stringify({ id: quickCurrent.id, chosenIndex: quickSelectedIdx }),
      });

      if (res.budget) {
        state.budget = res.budget;
        renderCreditWidgets();
      }

      if (res.correct) {
        quickResult = res;
        if (Array.isArray(res.solvedIds)) state.solvedIds = res.solvedIds;
        // Update local exercise cache with newly unlocked solution
        const cached = exById.get(quickCurrent.id);
        if (cached) {
          cached.solved = true;
          cached.correctIndex = res.correctIndex;
          cached.explanation = res.explanation;
        }
        renderDashboard();
        renderQuickQuestion(0);
      } else {
        quickResult = res;
        quickSelectedIdx = null;
        const cd = Number(res.cooldownSeconds || state.config.wrongCooldownSeconds || 60);
        renderQuickQuestion(cd);
        const banner = document.getElementById("quick-cooldown-banner");
        if (banner) {
          banner.classList.remove("is-cooldown");
          banner.classList.add("is-wrong");
          banner.innerHTML = `❌ <strong>Not quite right!</strong> Take a moment to re-check your math. Cooldown: <strong id="quick-cd-sec">${cd}s</strong> (or click <em>Skip / Another Problem</em>).`;
        }
      }
    } catch (err) {
      if (err.status === 429 && err.data && err.data.cooldownRemainingSeconds) {
        renderQuickQuestion(err.data.cooldownRemainingSeconds);
      } else {
        alert(err.message);
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Check Answer";
        }
      }
    }
  }

  // --- 20-Question Test Generator & Runner ---
  async function startNewTest() {
    try {
      const res = await api("/api/test/start", {
        method: "POST",
        body: JSON.stringify({ size: TEST_SIZE }),
      });
      state.activeTest = res.activeTest;
      openTestRunner();
    } catch (err) {
      alert(err.message);
    }
  }

  function saveActiveTestAnswers() {
    if (!state.activeTest) return;
    api("/api/test/save", {
      method: "POST",
      body: JSON.stringify({ answers: state.activeTest.answers }),
    }).catch(() => {});
  }

  function openTestRunner() {
    if (!state.activeTest) return;
    showTestSubView("runner");

    const qIds = state.activeTest.questionIds;
    document.getElementById("runner-total").textContent = qIds.length;

    const navEl = document.getElementById("question-nav");
    const listEl = document.getElementById("test-questions-list");
    navEl.innerHTML = "";
    listEl.innerHTML = "";

    qIds.forEach((id, idx) => {
      const ex = exById.get(id);
      if (!ex) return;

      const navBtn = document.createElement("button");
      navBtn.type = "button";
      navBtn.className = "qnav-btn";
      navBtn.id = `qnav-${id}`;
      navBtn.textContent = idx + 1;
      navBtn.addEventListener("click", () => {
        document.getElementById(`test-q-${id}`)?.scrollIntoView({ behavior: "smooth" });
      });
      navEl.appendChild(navBtn);

      const card = document.createElement("article");
      card.className = "card question-card";
      card.id = `test-q-${id}`;

      const selectedIdx = state.activeTest.answers[String(id)] ?? state.activeTest.answers[id] ?? null;

      card.innerHTML = `
        <div class="q-header">
          <div class="q-meta">
            <span class="q-number">Question ${idx + 1} of ${qIds.length}</span>
            <span class="badge badge-topic">${ex.topic}</span>
            <span class="q-source">${ex.source} · #${ex.id}</span>
          </div>
          <div class="q-actions">
            <button class="btn btn-ghost btn-sm clear-ans-btn" type="button" data-qid="${id}">Clear</button>
          </div>
        </div>
        <div class="q-body">${ex.question}</div>
        ${ex.svg ? `<div class="q-figure">${ex.svg}</div>` : ""}
        <div class="options-grid">
          ${ex.options
            .map(
              (opt, optIdx) => `
            <button type="button" class="option-btn ${selectedIdx === optIdx ? "selected" : ""}" data-qid="${id}" data-opt="${optIdx}">
              <span class="option-letter">${LETTERS[optIdx]}</span>
              <span class="option-content">${opt}</span>
            </button>
          `
            )
            .join("")}
        </div>
      `;
      listEl.appendChild(card);
    });

    listEl.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = String(btn.dataset.qid);
        const opt = Number(btn.dataset.opt);
        const current = state.activeTest.answers[qid] ?? null;
        if (current === opt) {
          delete state.activeTest.answers[qid];
        } else {
          state.activeTest.answers[qid] = opt;
        }
        saveActiveTestAnswers();
        refreshRunnerSelection(qid);
      });
    });

    listEl.querySelectorAll(".clear-ans-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = String(btn.dataset.qid);
        delete state.activeTest.answers[qid];
        saveActiveTestAnswers();
        refreshRunnerSelection(qid);
      });
    });

    updateRunnerCounters();
    renderMath(listEl);

    if (timerInterval) clearInterval(timerInterval);
    const updateTimer = () => {
      if (!state.activeTest) return;
      document.getElementById("test-timer").textContent = formatDuration(Date.now() - state.activeTest.startTime);
    };
    updateTimer();
    timerInterval = setInterval(updateTimer, 1000);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function refreshRunnerSelection(qid) {
    const selected = state.activeTest.answers[String(qid)] ?? null;
    const card = document.getElementById(`test-q-${qid}`);
    if (card) {
      card.querySelectorAll(".option-btn").forEach((btn) => {
        btn.classList.toggle("selected", Number(btn.dataset.opt) === selected);
      });
    }
    updateRunnerCounters();
  }

  function updateRunnerCounters() {
    if (!state.activeTest) return;
    const qIds = state.activeTest.questionIds;
    let answered = 0;
    qIds.forEach((id) => {
      const val = state.activeTest.answers[String(id)] ?? state.activeTest.answers[id];
      const isAns = val !== undefined && val !== null;
      if (isAns) answered++;
      document.getElementById(`qnav-${id}`)?.classList.toggle("answered", isAns);
    });
    document.getElementById("test-answered-count").textContent = `${answered} / ${qIds.length} answered`;
  }

  async function submitTest() {
    if (!state.activeTest) return;
    try {
      const res = await api("/api/test/submit", {
        method: "POST",
        body: JSON.stringify({ answers: state.activeTest.answers }),
      });

      state.solvedIds = res.solvedIds || state.solvedIds;
      state.history = res.history || state.history;
      state.budget = res.budget || state.budget;
      state.activeTest = null;

      // Refresh exercises so newly solved solutions become available in Bank
      const exRes = await api("/api/exercises");
      exercises = exRes.exercises || exercises;
      exById = new Map(exercises.map((ex) => [ex.id, ex]));

      renderDashboard();
      renderTestResults(res);
    } catch (err) {
      alert(err.message);
    }
  }

  function renderTestResults(result) {
    showTestSubView("results");

    document.getElementById("res-score").textContent = formatScore(result.score);
    document.getElementById("res-max").textContent = result.maxScore;
    document.getElementById("res-correct").textContent = result.correctCount;
    document.getElementById("res-wrong").textContent = result.wrongCount;
    document.getElementById("res-blank").textContent = result.blankCount;
    document.getElementById("res-time").textContent = formatDuration(result.elapsedMs);

    document.getElementById("res-solved-msg").textContent =
      result.newlySolvedCount > 0
        ? `${result.newlySolvedCount} newly solved exercise(s) marked as Solved.`
        : "No new exercises were solved in this attempt.";

    const creditEl = document.getElementById("res-credit-msg");
    if (result.earnedMinutes > 0) {
      creditEl.textContent = `🎮 Earned +${result.earnedMinutes} minutes of gaming time! (New balance: ${formatCreditSeconds(state.budget.seconds_left)})`;
    } else if (result.cappedToday && result.creditEligibleCount > 0) {
      creditEl.textContent = `Daily 2h earning cap already reached — great job practicing anyway!`;
    } else {
      creditEl.textContent = `No gaming credits earned on this test (net positive score required).`;
    }

    const reviewEl = document.getElementById("results-review-list");
    reviewEl.innerHTML = "";

    result.details.forEach((item, idx) => {
      const ex = exById.get(item.id);
      if (!ex) return;
      const card = document.createElement("article");
      const statusClass =
        item.status === "correct" ? "card-correct" : item.status === "wrong" ? "card-wrong" : "";
      card.className = `card question-card ${statusClass}`;

      const badgeHtml =
        item.status === "correct"
          ? `<span class="badge badge-correct">Correct (+1 pt)</span>`
          : item.status === "wrong"
          ? `<span class="badge badge-wrong">Wrong (−0.25 pt)</span>`
          : `<span class="badge badge-neutral">Unanswered (0 pt)</span>`;

      const hasSolution = item.correctIndex !== undefined && item.explanation;

      card.innerHTML = `
        <div class="q-header">
          <div class="q-meta">
            <span class="q-number">Question ${idx + 1}</span>
            ${badgeHtml}
            <span class="badge badge-topic">${ex.topic}</span>
            <span class="q-source">${ex.source} · #${ex.id}</span>
          </div>
        </div>
        <div class="q-body">${ex.question}</div>
        ${ex.svg ? `<div class="q-figure">${ex.svg}</div>` : ""}
        <div class="options-grid">
          ${ex.options
            .map((opt, optIdx) => {
              let cls = "";
              if (hasSolution && optIdx === item.correctIndex) cls = "opt-correct";
              else if (optIdx === item.chosen && item.status === "wrong") cls = "opt-wrong";
              return `
                <button type="button" class="option-btn ${cls}" disabled>
                  <span class="option-letter">${LETTERS[optIdx]}</span>
                  <span class="option-content">${opt}</span>
                </button>
              `;
            })
            .join("")}
        </div>
        ${
          hasSolution
            ? `<div class="explanation-box"><strong>Resolution (${LETTERS[item.correctIndex]}):</strong> ${item.explanation}</div>`
            : `<div class="locked-solution-box">🔒 Solution stays locked until you solve this exercise correctly.</div>`
        }
      `;
      reviewEl.appendChild(card);
    });

    renderMath(reviewEl);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // --- Exercise Bank ---
  function renderBank() {
    const query = document.getElementById("bank-search").value.trim().toLowerCase();
    const topicFilter = document.getElementById("bank-topic-filter").value;
    const statusFilter = document.getElementById("bank-status-filter").value;

    const filtered = exercises.filter((ex) => {
      if (topicFilter !== "all" && ex.topic !== topicFilter) return false;
      const solved = isSolved(ex.id);
      if (statusFilter === "solved" && !solved) return false;
      if (statusFilter === "unsolved" && solved) return false;
      if (query) {
        const haystack = `${ex.id} ${ex.topic} ${ex.source} ${ex.question}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    document.getElementById("bank-showing-count").textContent = `Showing ${filtered.length} of ${exercises.length} exercises`;
    document.getElementById("bank-lock-note").textContent = isAdmin
      ? "🔓 Admin Mode: All solutions & manual checkboxes unlocked."
      : "🔒 Solutions unlock once you solve each exercise.";

    const listEl = document.getElementById("bank-list");
    listEl.innerHTML = "";

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="card"><p class="muted">No exercises match the current filters.</p></div>`;
      return;
    }

    filtered.forEach((ex) => {
      const solved = isSolved(ex.id);
      const hasSolution = ex.correctIndex !== undefined && ex.explanation !== undefined;
      const card = document.createElement("article");
      card.className = `card question-card ${solved ? "card-correct" : ""}`;

      const adminCheckboxHtml = isAdmin
        ? `<label class="solved-checkbox-label ${solved ? "is-solved" : ""}">
             <input type="checkbox" class="bank-solved-toggle" data-qid="${ex.id}" ${solved ? "checked" : ""} />
             <span>Solved</span>
           </label>`
        : solved
        ? `<span class="badge badge-correct">✓ Solved</span>`
        : `<span class="badge badge-neutral">Unsolved</span>`;

      const solBtnHtml = hasSolution
        ? `<button type="button" class="btn btn-ghost btn-sm toggle-sol-btn">
             ${expandAllBankSolutions ? "Hide Solution" : "Show Solution"}
           </button>`
        : "";

      card.innerHTML = `
        <div class="q-header">
          <div class="q-meta">
            <span class="q-number">#${ex.id}</span>
            <span class="badge badge-topic">${ex.topic}</span>
            <span class="q-source">${ex.source}</span>
          </div>
          <div class="q-actions">
            ${adminCheckboxHtml}
            ${solBtnHtml}
          </div>
        </div>
        <div class="q-body">${ex.question}</div>
        ${ex.svg ? `<div class="q-figure">${ex.svg}</div>` : ""}
        <div class="options-grid">
          ${ex.options
            .map(
              (opt, idx) => `
            <button type="button" class="option-btn ${hasSolution && expandAllBankSolutions && idx === ex.correctIndex ? "opt-correct" : ""}" disabled>
              <span class="option-letter">${LETTERS[idx]}</span>
              <span class="option-content">${opt}</span>
            </button>
          `
            )
            .join("")}
        </div>
        ${
          hasSolution
            ? `<div class="explanation-box" style="display:${expandAllBankSolutions ? "block" : "none"};">
                 <strong>Answer (${LETTERS[ex.correctIndex]}):</strong> ${ex.explanation}
               </div>`
            : `<div class="locked-solution-box">🔒 Solve this exercise in <strong>Quick Practice</strong> or a <strong>Practice Test</strong> to unlock its solution.</div>`
        }
      `;

      if (hasSolution) {
        const solBtn = card.querySelector(".toggle-sol-btn");
        const expBox = card.querySelector(".explanation-box");
        solBtn.addEventListener("click", () => {
          const showing = expBox.style.display === "block";
          expBox.style.display = showing ? "none" : "block";
          solBtn.textContent = showing ? "Show Solution" : "Hide Solution";
          card.querySelectorAll(".option-btn")[ex.correctIndex].classList.toggle("opt-correct", !showing);
        });
      }

      if (isAdmin) {
        const cb = card.querySelector(".bank-solved-toggle");
        cb.addEventListener("change", async () => {
          try {
            const res = await api("/api/admin/solved", {
              method: "POST",
              body: JSON.stringify({ action: "set", id: ex.id, solved: cb.checked }),
            });
            state.solvedIds = res.solvedIds;
            cb.closest(".solved-checkbox-label").classList.toggle("is-solved", cb.checked);
            card.classList.toggle("card-correct", cb.checked);
            renderDashboard();
          } catch (err) {
            cb.checked = !cb.checked;
            alert(err.message);
          }
        });
      }

      listEl.appendChild(card);
    });

    renderMath(listEl);
  }

  // --- History & Credit Log ---
  function renderHistory() {
    const logEl = document.getElementById("credit-log-list");
    logEl.innerHTML = "";
    const logs = state.creditLog || [];
    if (logs.length === 0) {
      logEl.innerHTML = `<p class="muted">No credit activity recorded yet. Solve a math problem to earn your first 15 minutes!</p>`;
    } else {
      logs.forEach((entry) => {
        const dateStr = new Date(entry.time).toLocaleString();
        const deltaSec = Number(entry.deltaSeconds || 0);
        const deltaMin = (deltaSec / 60).toFixed(deltaSec % 60 === 0 ? 0 : 1);
        const cls = deltaSec > 0 ? "pos" : deltaSec < 0 ? "neg" : "zero";
        const sign = deltaSec > 0 ? "+" : "";
        const typeBadge =
          entry.type === "earn"
            ? `<span class="badge badge-correct">Earned</span>`
            : entry.type === "spend"
            ? `<span class="badge badge-wrong">Gaming</span>`
            : `<span class="badge badge-topic">Admin</span>`;

        const row = document.createElement("div");
        row.className = "history-row";
        row.innerHTML = `
          <div>
            ${typeBadge} <strong>${entry.reason}</strong>
            <div class="muted small">${dateStr}</div>
          </div>
          <div style="text-align:right;">
            <div class="log-delta ${cls}">${deltaSec !== 0 ? `${sign}${deltaMin} min` : "—"}</div>
            <div class="muted small">Balance: ${formatCreditSeconds(entry.balanceSeconds || 0)}</div>
          </div>
        `;
        logEl.appendChild(row);
      });
    }

    const listEl = document.getElementById("history-list");
    listEl.innerHTML = "";
    if (!state.history || state.history.length === 0) {
      listEl.innerHTML = `<p class="muted">No practice tests submitted yet.</p>`;
      return;
    }

    state.history.forEach((h, i) => {
      const dateStr = new Date(h.date).toLocaleString();
      const earnedBadge =
        h.earnedMinutes > 0
          ? `<span class="badge badge-topic">+${h.earnedMinutes} min</span>`
          : "";
      const row = document.createElement("div");
      row.className = "history-row";
      row.innerHTML = `
        <div>
          <strong>Test #${state.history.length - i}</strong>
          <div class="muted small">${dateStr} · Time: ${formatDuration(h.elapsedMs || 0)}</div>
        </div>
        <div>
          <span class="badge badge-correct">${h.correct} correct</span>
          <span class="badge badge-wrong">${h.wrong} wrong</span>
          <span class="badge badge-neutral">${h.blank} blank</span>
          ${earnedBadge}
        </div>
        <div>
          <strong>Score: ${formatScore(h.score)} / ${h.totalQuestions}</strong>
        </div>
      `;
      listEl.appendChild(row);
    });
  }

  function renderAll() {
    renderDashboard();
    renderBank();
    renderHistory();
  }

  // --- Admin Modal ---
  function updateAdminButtonUI() {
    const btn = document.getElementById("admin-btn");
    btn.textContent = isAdmin ? "🔓" : "🔒";
    btn.title = isAdmin ? "Admin Mode UNLOCKED (click to manage)" : "Admin Controls (Locked)";
    btn.classList.toggle("admin-active", isAdmin);
    document.getElementById("admin-locked-view").style.display = isAdmin ? "none" : "block";
    document.getElementById("admin-unlocked-view").style.display = isAdmin ? "block" : "none";
  }

  function openAdminModal() {
    document.getElementById("admin-pin-error").textContent = "";
    document.getElementById("admin-status-msg").textContent = "";
    updateAdminButtonUI();
    renderCreditWidgets();
    document.getElementById("admin-modal").style.display = "flex";
    if (!isAdmin) {
      document.getElementById("admin-pin-input").value = "";
      document.getElementById("admin-pin-input").focus();
    }
  }

  function closeAdminModal() {
    document.getElementById("admin-modal").style.display = "none";
  }

  async function adminBudgetAction(payload) {
    const statusEl = document.getElementById("admin-status-msg");
    statusEl.textContent = "Saving...";
    try {
      const note = document.getElementById("admin-note-input").value.trim();
      const res = await api("/api/admin/budget", {
        method: "POST",
        body: JSON.stringify({ ...payload, note }),
      });
      state.budget = res.budget;
      state.creditLog = res.creditLog || state.creditLog;
      document.getElementById("admin-note-input").value = "";
      renderCreditWidgets();
      renderHistory();
      statusEl.textContent = "Updated!";
    } catch (err) {
      statusEl.textContent = err.message;
    }
  }

  // --- Event Wiring ---
  function bindEvents() {
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.getElementById("theme-toggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      api("/api/theme", {
        method: "POST",
        body: JSON.stringify({ theme: state.theme }),
      }).catch(() => {});
    });

    document.getElementById("start-quick-btn").addEventListener("click", openQuickPractice);
    document.getElementById("quick-back-btn").addEventListener("click", () => {
      showTestSubView("dashboard");
      renderDashboard();
    });
    document.getElementById("quick-skip-btn").addEventListener("click", () => loadNextQuickQuestion(true));
    document.getElementById("quick-topic-select").addEventListener("change", () => loadNextQuickQuestion(false));

    document.getElementById("start-test-btn").addEventListener("click", startNewTest);
    document.getElementById("resume-test-btn").addEventListener("click", openTestRunner);
    document.getElementById("new-test-after-btn").addEventListener("click", startNewTest);

    document.getElementById("back-dashboard-btn").addEventListener("click", () => {
      showTestSubView("dashboard");
      renderDashboard();
    });

    document.getElementById("abandon-test-btn").addEventListener("click", () => {
      showTestSubView("dashboard");
      renderDashboard();
    });

    const handleSubmit = () => {
      if (!state.activeTest) return;
      const total = state.activeTest.questionIds.length;
      const answered = Object.values(state.activeTest.answers).filter((v) => v !== null && v !== undefined).length;
      if (answered < total) {
        const ok = window.confirm(
          `You have answered ${answered} of ${total} questions (${total - answered} blank = 0 pts).\nSubmit and grade the test now?`
        );
        if (!ok) return;
      }
      submitTest();
    };

    document.getElementById("submit-test-btn").addEventListener("click", handleSubmit);
    document.getElementById("submit-test-bottom-btn").addEventListener("click", handleSubmit);

    document.getElementById("bank-search").addEventListener("input", renderBank);
    document.getElementById("bank-topic-filter").addEventListener("change", renderBank);
    document.getElementById("bank-status-filter").addEventListener("change", renderBank);

    document.getElementById("toggle-all-solutions-btn").addEventListener("click", (e) => {
      expandAllBankSolutions = !expandAllBankSolutions;
      e.target.textContent = expandAllBankSolutions ? "Hide Unlocked Solutions" : "Expand Unlocked Solutions";
      renderBank();
    });

    document.getElementById("refresh-log-btn").addEventListener("click", () => loadAllFromServer());

    // Admin Modal Events
    document.getElementById("admin-btn").addEventListener("click", openAdminModal);
    document.getElementById("admin-close-btn").addEventListener("click", closeAdminModal);
    document.getElementById("admin-modal").addEventListener("click", (e) => {
      if (e.target.id === "admin-modal") closeAdminModal();
    });

    document.getElementById("admin-pin-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const pinInput = document.getElementById("admin-pin-input").value.trim();
      const errEl = document.getElementById("admin-pin-error");
      errEl.textContent = "";
      try {
        await api("/api/admin/verify", {
          method: "POST",
          body: JSON.stringify({ pin: pinInput }),
        });
        adminPin = pinInput;
        isAdmin = true;
        await loadAllFromServer();
        updateAdminButtonUI();
      } catch (err) {
        errEl.textContent = err.message || "Invalid PIN";
      }
    });

    document.getElementById("admin-lock-btn").addEventListener("click", async () => {
      adminPin = "";
      isAdmin = false;
      updateAdminButtonUI();
      closeAdminModal();
      await loadAllFromServer();
    });

    document.querySelectorAll(".admin-add-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mins = Number(btn.dataset.min);
        adminBudgetAction({ action: "add", minutes: mins });
      });
    });

    document.getElementById("admin-zero-btn").addEventListener("click", () => {
      if (!window.confirm("Set gaming budget to 0 minutes?")) return;
      adminBudgetAction({ action: "set", minutes: 0 });
    });

    document.getElementById("admin-set-min-btn").addEventListener("click", () => {
      const val = Number(document.getElementById("admin-set-min-input").value);
      if (Number.isNaN(val) || val < 0) {
        alert("Enter a valid non-negative number of minutes.");
        return;
      }
      adminBudgetAction({ action: "set", minutes: val });
      document.getElementById("admin-set-min-input").value = "";
    });

    document.getElementById("admin-reset-cap-btn").addEventListener("click", () => {
      adminBudgetAction({ action: "reset_daily_cap" });
    });

    document.getElementById("admin-reset-solved-btn").addEventListener("click", async () => {
      if (!window.confirm("Reset all 100 solved checkmarks? (Current gaming credits are kept.)")) return;
      try {
        await api("/api/admin/solved", {
          method: "POST",
          body: JSON.stringify({ action: "reset_all" }),
        });
        await loadAllFromServer();
        document.getElementById("admin-status-msg").textContent = "All exercises reset!";
      } catch (err) {
        alert(err.message);
      }
    });

    document.getElementById("admin-clear-history-btn").addEventListener("click", async () => {
      if (!window.confirm("Clear test history?")) return;
      try {
        await api("/api/admin/clear_history", { method: "POST", body: "{}" });
        await loadAllFromServer();
        document.getElementById("admin-status-msg").textContent = "Test history cleared.";
      } catch (err) {
        alert(err.message);
      }
    });

    document.getElementById("admin-export-btn").addEventListener("click", async () => {
      try {
        const data = await api("/api/admin/export");
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "math-practice-backup.json";
        a.click();
        URL.revokeObjectURL(url);
      } catch (err) {
        alert(err.message);
      }
    });
  }

  // --- Init ---
  bindEvents();
  loadAllFromServer();
  budgetPollInterval = setInterval(refreshBudgetQuietly, 15000);
})();
