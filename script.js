/* =========================================================
   ASSALAM MEZZAGO - المسابقة السنوية 2026
   جميع الأقسام - منطق المسابقة
   Tutte le sezioni - logica del quiz
   ========================================================= */

(() => {
  "use strict";

  const STORAGE_KEY = "assalam-quiz-2026-all";
  const $ = (id) => document.getElementById(id);

  const els = {
    startForm: $("start-form"),
    nameInput: $("player-name"),
    nameError: $("name-error"),
    sectionOptions: $("section-options"),
    sectionDetails: $("section-details"),
    sectionSummaryAr: $("section-summary-ar"),
    sectionSummaryIt: $("section-summary-it"),
    sectionSummaryCount: $("section-summary-count"),
    savedBanner: $("saved-banner"),
    savedAr: $("saved-ar"),
    savedIt: $("saved-it"),
    btnStart: $("btn-start"),
    btnContinue: $("btn-continue"),
    btnRestartStart: $("btn-restart-start"),
    progressLabel: $("progress-label"),
    progressBar: $("progress-bar"),
    progressFill: $("progress-fill"),
    scoreLabel: $("score-label"),
    sectionBadgeAr: $("section-badge-ar"),
    sectionBadgeIt: $("section-badge-it"),
    questionCard: $("question-card"),
    questionAr: $("question-ar"),
    questionIt: $("question-it"),
    options: $("options"),
    feedback: $("feedback"),
    btnNext: $("btn-next"),
    resultName: $("result-name"),
    resultCorrect: $("result-correct"),
    resultTotal: $("result-total"),
    resultPercent: $("result-percent"),
    resultSectionAr: $("result-section-ar"),
    resultSectionIt: $("result-section-it"),
    stars: $("stars"),
    resultMessageAr: $("result-message-ar"),
    resultMessageIt: $("result-message-it"),
    btnRestart: $("btn-restart"),
    btnChangeSection: $("btn-change-section"),
    btnPrint: $("btn-print"),
    certName: $("cert-name"),
    certEventAr: $("cert-event-ar"),
    certEventIt: $("cert-event-it"),
    certStars: $("cert-stars"),
    certScore: $("cert-score"),
    certScoreIt: $("cert-score-it"),
    certTotal: $("cert-total"),
    certTotalIt: $("cert-total-it"),
    certPercent: $("cert-percent"),
    certPercentIt: $("cert-percent-it"),
    certDateAr: $("cert-date-ar"),
    certDateIt: $("cert-date-it"),
    confetti: $("confetti-canvas")
  };

  let state = createState("", 0);

  /* ---------- الحالة / Stato ---------- */

  function createState(name, sectionId) {
    return {
      name,
      sectionId,
      index: 0,
      score: 0,
      wrongOptions: [],
      solved: false,
      finished: false
    };
  }

  function getSection(sectionId) {
    return SECTIONS.find((section) => section.id === sectionId) || null;
  }

  function getPool(sectionId) {
    return sectionId === 0 ? QUESTIONS : QUESTIONS.filter((q) => q.sectionId === sectionId);
  }

  function getTotal() {
    return getPool(state.sectionId).length;
  }

  function getCurrentQuestion() {
    return getPool(state.sectionId)[state.index] || null;
  }

  function getPercent() {
    const total = getTotal();
    return total ? Math.round((state.score / total) * 100) : 0;
  }

  function getStars(percent) {
    if (percent >= 90) return 5;
    if (percent >= 75) return 4;
    if (percent >= 60) return 3;
    if (percent >= 40) return 2;
    return 1;
  }

  function getLevel(percent) {
    if (percent >= 90) {
      return {
        ar: "ما شاء الله! أداء رائع جدًا 🌟",
        it: "Mashallah! Una prestazione eccellente!"
      };
    }
    if (percent >= 60) {
      return {
        ar: "أحسنت! نتيجة جيدة، واصل التدريب 💪",
        it: "Bravo! Buon risultato, continua ad allenarti!"
      };
    }
    return {
      ar: "لا بأس، المحاولة بداية النجاح. جرّب مرة أخرى 🌱",
      it: "Non scoraggiarti: riprova e migliorerai!"
    };
  }

  function countLabel(count) {
    let ar;
    if (count === 1) ar = "سؤال واحد";
    else if (count === 2) ar = "سؤالان";
    else if (count >= 3 && count <= 10) ar = `${count} أسئلة`;
    else ar = `${count} سؤالًا`;
    const it = count === 1 ? "1 domanda" : `${count} domande`;
    return `${ar} · ${it}`;
  }

  /* ---------- اختيار القسم / Scelta della sezione ---------- */

  function createSectionOption({ value, ar, it, count, isAll }) {
    const label = document.createElement("label");
    label.className = isAll ? "section-option section-option--all" : "section-option";

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "section";
    input.value = String(value);
    input.checked = value === 0;
    input.addEventListener("change", syncSelectedSectionClass);

    const body = document.createElement("span");
    body.className = "section-option-body";

    const arSpan = document.createElement("span");
    arSpan.className = "section-option-ar";
    arSpan.textContent = ar;

    const itSpan = document.createElement("span");
    itSpan.className = "section-option-it";
    itSpan.dir = "ltr";
    itSpan.lang = "it";
    itSpan.textContent = it;

    const countSpan = document.createElement("span");
    countSpan.className = "section-option-count";
    countSpan.textContent = countLabel(count);

    body.append(arSpan, itSpan, countSpan);
    label.append(input, body);
    return label;
  }

  function renderSectionPicker() {
    els.sectionOptions.textContent = "";
    const fragment = document.createDocumentFragment();

    fragment.append(
      createSectionOption({
        value: 0,
        ar: "جميع الأقسام",
        it: "Tutte le sezioni",
        count: QUESTIONS.length,
        isAll: true
      })
    );

    for (const section of SECTIONS) {
      fragment.append(
        createSectionOption({
          value: section.id,
          ar: section.heading,
          it: section.it,
          count: section.count,
          isAll: false
        })
      );
    }

    els.sectionOptions.append(fragment);
    syncSelectedSectionClass();
  }

  function syncSelectedSectionClass() {
    for (const label of els.sectionOptions.querySelectorAll(".section-option")) {
      const input = label.querySelector("input");
      label.classList.toggle("is-selected", Boolean(input && input.checked));
    }
    updateSectionSummary();
  }

  function updateSectionSummary() {
    const sectionId = getSelectedSectionId();
    const section = getSection(sectionId);
    const count = section ? section.count : QUESTIONS.length;
    els.sectionSummaryAr.textContent = section ? section.heading : "جميع الأقسام";
    els.sectionSummaryIt.textContent = section ? section.it : "Tutte le sezioni";
    els.sectionSummaryCount.textContent = countLabel(count);
    if (els.sectionDetails) {
      els.sectionDetails.classList.toggle("section-details--filtered", sectionId !== 0);
    }
  }

  function getSelectedSectionId() {
    const checked = els.sectionOptions.querySelector('input[name="section"]:checked');
    const value = checked ? Number(checked.value) : 0;
    return value === 0 || getSection(value) ? value : 0;
  }

  function setSelectedSectionId(sectionId) {
    const target = sectionId === 0 || getSection(sectionId) ? sectionId : 0;
    for (const input of els.sectionOptions.querySelectorAll('input[name="section"]')) {
      input.checked = Number(input.value) === target;
    }
    syncSelectedSectionClass();
  }

  /* ---------- التخزين المحلي / Salvataggio locale ---------- */

  function loadSaved() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (!data || typeof data !== "object") return null;
      if (typeof data.name !== "string" || !Array.isArray(data.wrongOptions)) return null;

      const name = data.name.trim().slice(0, 40);
      if (!name) return null;

      const rawSection = Number(data.sectionId) || 0;
      if (rawSection !== 0 && !getSection(rawSection)) return null;
      const sectionId = rawSection;

      const total = getPool(sectionId).length;
      const index = Math.min(Math.max(0, Math.floor(Number(data.index) || 0)), total);
      const score = Math.min(Math.max(0, Math.floor(Number(data.score) || 0)), total);
      const wrongOptions = [
        ...new Set(
          data.wrongOptions
            .map((value) => Number(value))
            .filter((value) => Number.isInteger(value) && value >= 0 && value < 3)
        )
      ];

      return {
        name,
        sectionId,
        index,
        score,
        wrongOptions,
        solved: Boolean(data.solved),
        finished: Boolean(data.finished) || index >= total
      };
    } catch (error) {
      return null;
    }
  }

  function saveState() {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          name: state.name,
          sectionId: state.sectionId,
          index: state.index,
          score: state.score,
          wrongOptions: state.wrongOptions,
          solved: state.solved,
          finished: state.finished
        })
      );
    } catch (error) {
      /* قد يكون التخزين معطلًا (وضع التصفح الخاص) - نتجاهل بهدوء */
    }
  }

  function clearSaved() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      /* تجاهل */
    }
  }

  /* ---------- الشاشات / Schermate ---------- */

  function showScreen(id) {
    for (const screen of document.querySelectorAll(".screen")) {
      screen.hidden = screen.id !== id;
    }
  }

  function showSavedBanner(saved) {
    if (!saved) {
      els.savedBanner.hidden = true;
      els.savedAr.textContent = "";
      els.savedIt.textContent = "";
      return;
    }

    const section = getSection(saved.sectionId);
    const total = getPool(saved.sectionId).length;
    const position = Math.min(saved.index + 1, total);
    const sectionAr = section ? section.heading : "جميع الأقسام";
    const sectionIt = section ? section.it : "Tutte le sezioni";
    const detailsAr = saved.finished
      ? `النتيجة: ${saved.score} من ${total}`
      : `السؤال ${position} من ${total} · النقاط: ${saved.score}`;
    const detailsIt = saved.finished
      ? `Risultato: ${saved.score} su ${total}`
      : `Domanda ${position} di ${total} · Punti: ${saved.score}`;

    els.savedAr.textContent = `الاسم: ${saved.name} · القسم: ${sectionAr} · ${detailsAr}`;
    els.savedIt.textContent = `Nome: ${saved.name} · Sezione: ${sectionIt} · ${detailsIt}`;
    els.savedBanner.hidden = false;
  }

  function refreshStartScreen() {
    const saved = loadSaved();

    if (saved) {
      if (!els.nameInput.value) {
        els.nameInput.value = saved.name;
      }
      setSelectedSectionId(saved.sectionId);
      showSavedBanner(saved);
      els.btnStart.hidden = true;
      els.btnContinue.hidden = false;
      els.btnRestartStart.hidden = false;
    } else {
      showSavedBanner(null);
      els.btnStart.hidden = false;
      els.btnContinue.hidden = true;
      els.btnRestartStart.hidden = true;
    }
  }

  function showNameError(show) {
    els.nameError.hidden = !show;
    els.nameInput.setAttribute("aria-invalid", show ? "true" : "false");
  }

  /* ---------- المسابقة / Quiz ---------- */

  function startFresh(name, sectionId) {
    const validSection = sectionId === 0 || getSection(sectionId) ? sectionId : 0;
    clearSaved();
    state = createState(name, validSection);
    saveState();
    showScreen("screen-quiz");
    renderQuestion();
  }

  function continueSaved() {
    const saved = loadSaved();
    if (!saved) {
      refreshStartScreen();
      return;
    }
    state = saved;
    if (state.finished) {
      showResult();
    } else {
      showScreen("screen-quiz");
      renderQuestion();
    }
  }

  function restartFromStart() {
    const saved = loadSaved();
    const name = els.nameInput.value.trim() || (saved ? saved.name : "");
    if (!name) {
      showNameError(true);
      els.nameInput.focus();
      return;
    }
    showNameError(false);
    startFresh(name, getSelectedSectionId());
  }

  function animateCard() {
    els.questionCard.classList.remove("question-enter");
    // إعادة تشغيل الحركة
    void els.questionCard.offsetWidth;
    els.questionCard.classList.add("question-enter");
  }

  function renderQuestion() {
    const question = getCurrentQuestion();
    if (!question) {
      finishQuiz();
      return;
    }

    const section = getSection(question.sectionId);
    els.sectionBadgeAr.textContent = section ? section.heading : "";
    els.sectionBadgeIt.textContent = section ? section.it : "";

    els.questionAr.textContent = question.ar;
    els.questionIt.textContent = question.it;
    els.btnNext.hidden = true;
    els.options.textContent = "";

    const fragment = document.createDocumentFragment();
    question.options.forEach((option, optionIndex) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option-btn";
      button.dataset.index = String(optionIndex);

      const ar = document.createElement("span");
      ar.className = "opt-ar";
      ar.textContent = option.ar;

      const it = document.createElement("span");
      it.className = "opt-it";
      it.dir = "ltr";
      it.lang = "it";
      it.textContent = option.it;

      button.append(ar, it);
      button.addEventListener("click", () => handleAnswer(optionIndex, button));
      fragment.append(button);
    });
    els.options.append(fragment);

    const optionButtons = [...els.options.querySelectorAll(".option-btn")];

    if (state.solved) {
      markSolved(question, optionButtons);
    } else if (state.wrongOptions.length) {
      for (const wrongIndex of state.wrongOptions) {
        const button = optionButtons[wrongIndex];
        if (button) {
          button.classList.add("wrong");
          button.disabled = true;
        }
      }
      setFeedback("wrong");
    } else {
      setFeedback(null);
    }

    updateProgress();
    updateScore();
    animateCard();
  }

  function handleAnswer(optionIndex, button) {
    if (state.solved || state.finished) return;
    const question = getCurrentQuestion();
    if (!question) return;

    if (optionIndex === question.correctIndex) {
      if (state.wrongOptions.length === 0) {
        state.score += 1; // نقطة فقط إذا كانت الإجابة صحيحة من المحاولة الأولى
      }
      state.solved = true;
      saveState();
      updateScore();
      updateProgress();
      markSolved(question, [...els.options.querySelectorAll(".option-btn")]);
      launchConfetti(70);
      els.btnNext.focus({ preventScroll: true });
    } else if (!state.wrongOptions.includes(optionIndex)) {
      state.wrongOptions.push(optionIndex);
      saveState();
      button.classList.add("wrong");
      button.disabled = true;
      setFeedback("wrong");
    }
  }

  function markSolved(question, optionButtons) {
    optionButtons.forEach((button, index) => {
      button.disabled = true;
      if (index === question.correctIndex) {
        button.classList.add("correct");
      }
    });
    setFeedback("correct");
    els.btnNext.hidden = false;
  }

  function setFeedback(kind) {
    els.feedback.textContent = "";
    els.feedback.className = "feedback";
    if (!kind) return;

    const isCorrect = kind === "correct";
    els.feedback.classList.add(kind);

    const ar = document.createElement("span");
    ar.textContent = isCorrect ? "أحسنت! إجابة صحيحة ✅" : "حاول مرة أخرى ❌";

    const it = document.createElement("span");
    it.className = "it";
    it.dir = "ltr";
    it.lang = "it";
    it.textContent = isCorrect ? "Bravo! Risposta corretta!" : "Riprova!";

    els.feedback.append(ar, it);
  }

  function goNext() {
    if (!state.solved || state.finished) return;
    state.index += 1;
    state.solved = false;
    state.wrongOptions = [];

    if (state.index >= getTotal()) {
      finishQuiz();
      return;
    }
    saveState();
    renderQuestion();
  }

  function finishQuiz() {
    state.index = getTotal();
    state.finished = true;
    state.solved = true;
    saveState();
    showResult();
  }

  function updateProgress() {
    const total = getTotal();
    const position = Math.min(state.index + 1, total);
    const completed = Math.min(state.index + (state.solved ? 1 : 0), total);
    els.progressLabel.textContent = `${position} / ${total}`;
    els.progressFill.style.width = `${total ? Math.round((completed / total) * 100) : 0}%`;
    els.progressBar.setAttribute("aria-valuemax", String(total));
    els.progressBar.setAttribute("aria-valuenow", String(completed));
  }

  function updateScore() {
    els.scoreLabel.textContent = String(state.score);
  }

  /* ---------- النتيجة والشهادة / Risultato e certificato ---------- */

  function showResult() {
    const total = getTotal();
    const percent = getPercent();
    const level = getLevel(percent);
    const section = getSection(state.sectionId);

    els.resultName.textContent = state.name;
    els.resultCorrect.textContent = String(state.score);
    els.resultTotal.textContent = String(total);
    els.resultPercent.textContent = `${percent}%`;
    els.resultSectionAr.textContent = section ? section.heading : "جميع الأقسام";
    els.resultSectionIt.textContent = section ? section.it : "Tutte le sezioni";
    els.resultMessageAr.textContent = level.ar;
    els.resultMessageIt.textContent = level.it;

    renderStars(percent);
    showScreen("screen-result");
    launchConfetti(180);
  }

  function renderStars(percent) {
    const stars = getStars(percent);
    els.stars.textContent = "";
    for (let i = 0; i < 5; i += 1) {
      const star = document.createElement("span");
      star.className = i < stars ? "star filled" : "star";
      star.textContent = "★";
      els.stars.append(star);
    }
  }

  function printCertificate() {
    const total = getTotal();
    const percent = getPercent();
    const stars = getStars(percent);
    const section = getSection(state.sectionId);

    els.certName.textContent = state.name;
    els.certEventAr.textContent = section
      ? `للمشاركة في المسابقة السنوية 2026 — ${section.heading}`
      : "للمشاركة في المسابقة السنوية 2026 — جميع الأقسام";
    els.certEventIt.textContent = section
      ? `per la partecipazione al Concorso Annuale 2026 — Sezione: ${section.it}`
      : "per la partecipazione al Concorso Annuale 2026 — Tutte le sezioni";
    els.certStars.textContent = "★".repeat(stars) + "☆".repeat(5 - stars);
    els.certScore.textContent = String(state.score);
    els.certScoreIt.textContent = String(state.score);
    els.certTotal.textContent = String(total);
    els.certTotalIt.textContent = String(total);
    els.certPercent.textContent = `${percent}%`;
    els.certPercentIt.textContent = `${percent}%`;

    const now = new Date();
    try {
      els.certDateIt.textContent = now.toLocaleDateString("it-IT", {
        day: "numeric",
        month: "long",
        year: "numeric"
      });
      els.certDateAr.textContent = now.toLocaleDateString("ar-EG", {
        day: "numeric",
        month: "long",
        year: "numeric"
      });
    } catch (error) {
      const iso = now.toISOString().slice(0, 10);
      els.certDateIt.textContent = iso;
      els.certDateAr.textContent = iso;
    }

    window.print();
  }

  /* ---------- الاحتفال / Coriandoli ---------- */

  const canvas = els.confetti;
  const ctx = canvas ? canvas.getContext("2d") : null;
  const CONFETTI_COLORS = ["#1e8c4a", "#d62f2f", "#c9a227", "#7bc99a", "#f0d877", "#e88b8b"];
  let particles = [];
  let animationId = null;

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function prefersReducedMotion() {
    try {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (error) {
      return false;
    }
  }

  function launchConfetti(count) {
    if (!ctx || prefersReducedMotion()) return;
    resizeCanvas();
    const originX = canvas.width / 2;
    const originY = canvas.height * 0.32;

    for (let i = 0; i < count; i += 1) {
      particles.push({
        x: originX + (Math.random() - 0.5) * canvas.width * 0.4,
        y: originY + (Math.random() - 0.5) * 60,
        vx: (Math.random() - 0.5) * 10,
        vy: Math.random() * -9 - 2,
        size: 5 + Math.random() * 7,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rotation: Math.random() * Math.PI,
        rotationSpeed: (Math.random() - 0.5) * 0.25,
        life: 110 + Math.random() * 70,
        shape: Math.random() < 0.6 ? "rect" : "circle"
      });
    }

    if (animationId === null) {
      animationId = window.requestAnimationFrame(animateConfetti);
    }
  }

  function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter((particle) => particle.life > 0 && particle.y < canvas.height + 40);

    for (const particle of particles) {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += 0.16;
      particle.vx *= 0.995;
      particle.rotation += particle.rotationSpeed;
      particle.life -= 1;

      ctx.save();
      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.rotation);
      ctx.fillStyle = particle.color;
      if (particle.shape === "rect") {
        ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * 0.6);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, particle.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (particles.length) {
      animationId = window.requestAnimationFrame(animateConfetti);
    } else {
      animationId = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  /* ---------- الأحداث / Eventi ---------- */

  els.startForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // إذا كانت هناك مسابقة محفوظة، زر «متابعة» هو الزر الرئيسي الظاهر:
    // الضغط على Enter يكمل المسابقة المحفوظة بدلًا من مسحها.
    if (!els.btnContinue.hidden && loadSaved()) {
      continueSaved();
      return;
    }

    const name = els.nameInput.value.trim();
    if (!name) {
      showNameError(true);
      els.nameInput.focus();
      return;
    }
    showNameError(false);
    startFresh(name, getSelectedSectionId());
  });

  els.nameInput.addEventListener("input", () => showNameError(false));
  els.btnContinue.addEventListener("click", continueSaved);
  els.btnRestartStart.addEventListener("click", restartFromStart);
  els.btnNext.addEventListener("click", goNext);

  els.btnRestart.addEventListener("click", () => {
    startFresh(state.name, state.sectionId);
  });

  els.btnChangeSection.addEventListener("click", () => {
    const name = state.name;
    clearSaved();
    els.nameInput.value = name;
    if (els.sectionDetails) {
      els.sectionDetails.open = false;
    }
    setSelectedSectionId(0);
    refreshStartScreen();
    showScreen("screen-start");
  });

  els.btnPrint.addEventListener("click", printCertificate);
  window.addEventListener("resize", resizeCanvas);

  /* ---------- البداية / Avvio ---------- */

  resizeCanvas();
  renderSectionPicker();
  refreshStartScreen();
  showScreen("screen-start");
})();
