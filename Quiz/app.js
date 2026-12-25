/**
 * Wissens-Player: Engine
 * Inhalte kommen aus data/*.js (window.QUIZ_TOPICS), die Engine kennt keine Themen.
 *
 * Einstiege:
 *   /quiz/                                   Übersicht
 *   /quiz/?topic=kalter-krieg                Thema, Modus wählbar
 *   /quiz/?topic=kalter-krieg&mode=cloze     Thema, Modus vorgewählt
 *   /quiz/?topic=kalter-krieg&mode=cloze&lock=1   Modus fest, Auswahl ausgeblendet
 *   Stub-Seite mit <main id="quiz-root" data-topic=".." data-mode="..">
 */
(function () {
  "use strict";

  const TOPICS = (window.QUIZ_TOPICS = window.QUIZ_TOPICS || []);

  // Bildpfade gelten relativ zur Datendatei, die das Thema anmeldet.
  // Dafür muss app.js VOR den data/*.js eingebunden sein.
  TOPICS.push = function (...topics) {
    const script = document.currentScript;
    if (script && script.src) {
      topics.forEach((topic) => topic.items.forEach((item) => {
        if (item.image) item.image = new URL(item.image, script.src).href;
      }));
    }
    return Array.prototype.push.apply(this, topics);
  };
  const MODES = ["quiz", "cloze", "exact", "flashcard", "match", "label", "list"];
	const TYPE_LABELS = {
	  quiz: "Quiz",
	  cloze: "Lückentext",
	  exact: "Exakte Antwort",
	  flashcard: "Karteikarte",
	  match: "Zuordnen",
	  label: "Beschriften",
	  list: "Aufzählung"
	};
  const APP_TITLE = "Wissens-Player";

  const root = document.getElementById("quiz-root");
  let titleEl, controlsEl, appEl;
  const state = { cfg: null, topic: null, mode: "all", queue: [], index: 0, results: [] };

  /* ---------- Helfer ---------- */

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function normalize(str) {
    return String(str || "").trim().toLowerCase().replace(/\s+/g, " ");
  }

  function countType(topic, type) {
    return topic.items.filter((i) => i.type === type).length;
  }
  
  /* ---------- Fortschritt ---------- */

	const STORE_KEY = "wissensPlayer.progress.v1";

	function loadProgress() {
	  try {
		return JSON.parse(localStorage.getItem(STORE_KEY)) || {};
	  } catch {
		return {};
	  }
	}

	// Ohne item.id dient der Inhalt als Schlüssel
	const itemKey = (item) => item.id || JSON.stringify(item);

	function saveResult(topicId, item, result) {
	  const data = loadProgress();
	  data[topicId] = data[topicId] || {};
	  data[topicId][itemKey(item)] =
		result.correct === true || result.selfRating === "Gut";
	  try {
		localStorage.setItem(STORE_KEY, JSON.stringify(data));
	  } catch (e) {
		console.warn("Fortschritt konnte nicht gespeichert werden", e);
	  }
	}

	function solvedCount(topic) {
	  const saved = loadProgress()[topic.id] || {};
	  return topic.items.filter((i) => saved[itemKey(i)]).length;
	}

  /* ---------- Aufbau der Seite (Orbs, Header, Karte) ---------- */

  function mount() {
    const orbs = el("div", "bg-orbs");
    orbs.setAttribute("aria-hidden", "true");
    for (let i = 1; i <= 4; i++) orbs.appendChild(el("div", "orb orb-" + i));
    document.body.insertBefore(orbs, root);

    const header = el("header", "top-bar");
    titleEl = el("h1", null, APP_TITLE);
    controlsEl = el("div", "bar");
    header.append(titleEl, controlsEl);

    appEl = el("section", "card");
    root.append(header, appEl);
  }

  /* ---------- Konfiguration & Routing ---------- */

  function readConfig() {
    const q = new URLSearchParams(location.search);
    const ds = root.dataset;
    let mode = ds.mode || q.get("mode") || "all";
    if (mode !== "all" && !MODES.includes(mode)) mode = "all";
    return {
      topicId: ds.topic || q.get("topic") || null,
      mode: mode,
      topicFixed: ds.topic !== undefined, // Stub-Seite: kein Zurück zur Übersicht
      modeFixed: ds.mode !== undefined || (q.get("lock") === "1" && mode !== "all")
    };
  }

  function route() {
    const cfg = readConfig();
    state.cfg = cfg;
    state.mode = cfg.mode;

    if (!cfg.topicId) return renderOverview();

    state.topic = TOPICS.find((t) => t.id === cfg.topicId) || null;
    if (!state.topic) return renderOverview("Das Thema „" + cfg.topicId + "“ gibt es nicht. Wähle ein Thema aus der Liste.");

    renderControls();
    startSession();
  }

  function navigate(search) {
    if (search === "?") search = "";
    history.pushState(null, "", location.pathname + search);
    route();
  }

  function currentSearch() {
    const q = new URLSearchParams(location.search);
    if (!state.cfg.topicFixed) q.set("topic", state.topic.id);
    if (state.mode === "all") q.delete("mode");
    else q.set("mode", state.mode);
    const s = q.toString();
    return s ? "?" + s : "";
  }

  function setMode(mode) {
    state.mode = mode;
    history.replaceState(null, "", location.pathname + currentSearch());
    startSession();
  }

  // Interne Links ohne Seitenreload (Strg/Cmd-Klick öffnet weiter normal einen neuen Tab)
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-nav]");
    if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(new URL(a.href).search);
  });
  window.addEventListener("popstate", route);

  function navLink(label, params, cls) {
    const a = el("a", "chip" + (cls ? " " + cls : ""), label);
    a.href = "?" + new URLSearchParams(params);
    a.setAttribute("data-nav", "");
    return a;
  }

  /* ---------- Übersicht ---------- */

  function renderOverview(notice) {
    state.topic = null;
    titleEl.textContent = APP_TITLE;
    document.title = APP_TITLE;
    controlsEl.innerHTML = "";
    appEl.innerHTML = "";

    appEl.appendChild(el("h2", null, "Thema wählen"));
    if (notice) appEl.appendChild(el("p", "hint", notice));
    if (!TOPICS.length) {
      appEl.appendChild(el("p", "hint", "Es sind noch keine Themen geladen."));
      return;
    }

    const list = el("div", "topic-list");
    TOPICS.forEach((t) => {
      const card = el("div", "topic-card");
      card.appendChild(el("strong", null, t.title));
      const done = solvedCount(t);
		const total = t.items.length;
		card.appendChild(el("div", "sub", done + " von " + total + " Aufgaben gekonnt"));

		const prog = el("div", "progress");
		const bar = el("div", "progress-bar");
		bar.style.width = (total ? Math.round((done / total) * 100) : 0) + "%";
		prog.appendChild(bar);
		card.appendChild(prog);

      const chips = el("div", "chips");
      chips.appendChild(navLink("Alle Aufgaben!", { topic: t.id }, "chip-main"));
      MODES.forEach((m) => {
        const n = countType(t, m);
        if (n) chips.appendChild(navLink(TYPE_LABELS[m] + " (" + n + ")", { topic: t.id, mode: m }));
      });
      card.appendChild(chips);
      list.appendChild(card);
    });
    appEl.appendChild(list);
  }

  /* ---------- Kopfbereich eines Themas ---------- */

  function renderControls() {
    const t = state.topic;
    titleEl.textContent = t.title;
    document.title = t.title + " – " + APP_TITLE;
    controlsEl.innerHTML = "";

    if (!state.cfg.topicFixed) {
      const back = el("a", "chip", "Zur Aufgabenübersicht");
      back.href = location.pathname;
      back.setAttribute("data-nav", "");
      controlsEl.appendChild(back);
    }

    if (state.cfg.modeFixed) {
      controlsEl.appendChild(el("span", "sub", "Modus: " + (TYPE_LABELS[state.mode] || state.mode)));
      return;
    }

    const label = el("label");
    label.appendChild(el("span", "sub", "Modus: "));
    const sel = el("select");
    sel.setAttribute("aria-label", "Modus wählen");
    const all = el("option", null, "Alle gemischt (" + t.items.length + ")");
    all.value = "all";
    sel.appendChild(all);
    MODES.forEach((m) => {
      const n = countType(t, m);
      const o = el("option", null, TYPE_LABELS[m] + " (" + n + ")");
      o.value = m;
      o.disabled = n === 0;
      sel.appendChild(o);
    });
    sel.value = state.mode;
    sel.addEventListener("change", () => setMode(sel.value));
    label.appendChild(sel);
    controlsEl.appendChild(label);
  }

  /* ---------- Renderer-Registry ---------- */

  function addPrompt(container, text) {
    container.appendChild(el("div", "q", text));
  }

  function showFeedback(container, isCorrect, text) {
    const box = el("div", "row " + (isCorrect ? "ok" : "bad"));
    box.setAttribute("role", "status");
    box.style.marginTop = "12px";
    box.appendChild(el("strong", null, isCorrect ? "Richtig!" : "Nicht ganz."));
    if (text) box.appendChild(el("div", "fb", text));
    container.appendChild(box);
  }

  const Renderers = {
    quiz(item, container, onComplete) {
      addPrompt(container, item.prompt);
      const list = el("div");
      item.options.forEach((optText, idx) => {
        const btn = el("button", "quiz-btn", optText);
        btn.type = "button";
        btn.addEventListener("click", () => {
          const isCorrect = idx === item.answer;
          list.querySelectorAll("button").forEach((b, i) => {
            b.disabled = true;
            if (i === item.answer) b.classList.add("ok");
          });
          if (!isCorrect) btn.classList.add("bad");
          btn.classList.add("picked");
          showFeedback(container, isCorrect, item.explanation);
          onComplete({ correct: isCorrect, selfRating: null, userAnswer: optText });
        });
        list.appendChild(btn);
      });
      container.appendChild(list);
    },

    cloze(item, container, onComplete) {
      addPrompt(container, item.prompt);
      const textWrap = el("div", "cloze-text");
      const inputs = [];
      const checkBtn = el("button", "primary", "Lücken prüfen");
      checkBtn.type = "button";

      item.segments.forEach((seg) => {
        if (typeof seg === "string") {
          textWrap.appendChild(document.createTextNode(seg));
          return;
        }
        const inp = el("input", "cloze-input");
        inp.type = "text";
        inp.placeholder = seg.placeholder || "...";
        inp.autocomplete = "off";
        inp.addEventListener("keydown", (e) => {
          if (e.key === "Enter" && !checkBtn.disabled) checkBtn.click();
        });
        textWrap.appendChild(inp);
        inputs.push({ el: inp, accepted: seg.accepted });
      });
      container.appendChild(textWrap);

      checkBtn.addEventListener("click", () => {
        let allOk = true;
        const userAnswers = [];
        inputs.forEach(({ el: inp, accepted }) => {
          userAnswers.push(inp.value || "—");
          const ok = accepted.some((a) => normalize(a) === normalize(inp.value));
          inp.disabled = true;
          inp.classList.add(ok ? "ok" : "bad");
          if (!ok) {
            allOk = false;
            inp.title = "Richtig: " + accepted[0];
          }
        });
        checkBtn.disabled = true;
        const text = allOk
          ? item.explanation || "Alle Lücken richtig ausgefüllt!"
          : "Mögliche Lösungen: " + inputs.map((i) => i.accepted[0]).join(", ") + ". " + (item.explanation || "");
        showFeedback(container, allOk, text);
        onComplete({ correct: allOk, selfRating: null, userAnswer: userAnswers.join(" / ") });
      });
      container.appendChild(checkBtn);
    },

    exact(item, container, onComplete) {
      addPrompt(container, item.prompt);
      const form = el("form", "exact-form");
      const inp = el("input");
      inp.type = "text";
      inp.placeholder = "Antwort eingeben …";
      inp.autocomplete = "off";
      const submitBtn = el("button", null, "Prüfen");
      submitBtn.type = "submit";
      form.append(inp, submitBtn);
      container.appendChild(form);

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = inp.value;
        const isCorrect = item.accepted.some((a) => normalize(a) === normalize(val));
        inp.disabled = true;
        submitBtn.disabled = true;
        const text = isCorrect
          ? item.explanation || "Exakt richtig!"
          : "Richtig wäre: " + item.accepted[0] + ". " + (item.explanation || "");
        showFeedback(container, isCorrect, text);
        onComplete({ correct: isCorrect, selfRating: null, userAnswer: val || "—" });
      });
      setTimeout(() => inp.focus(), 50);
    },

    flashcard(item, container, onComplete) {
      container.appendChild(el("div", "flash-front", item.front));
      const back = el("div", "flash-back", item.back);
      back.hidden = true;
      container.appendChild(back);

      const revealBtn = el("button", "primary", "Antwort anzeigen");
      revealBtn.type = "button";
      container.appendChild(revealBtn);

      const rateWrap = el("div", "rate-btns");
      rateWrap.hidden = true;
      [
        { key: "Nochmal", cls: "r-bad" },
        { key: "Schwer", cls: "r-hard" },
        { key: "Gut", cls: "r-good" }
      ].forEach(({ key, cls }) => {
        const btn = el("button", cls, key);
        btn.type = "button";
        btn.addEventListener("click", () => {
          rateWrap.querySelectorAll("button").forEach((b) => (b.disabled = true));
          btn.classList.add("picked");
          onComplete({ correct: null, selfRating: key, userAnswer: key });
        });
        rateWrap.appendChild(btn);
      });
      container.appendChild(rateWrap);

      revealBtn.addEventListener("click", () => {
        revealBtn.hidden = true;
        back.hidden = false;
        rateWrap.hidden = false;
      });
    }
  };
  
  Object.assign(Renderers, window.QUIZ_EXTRA_TYPES({ el, normalize, addPrompt, showFeedback }));

  /* ---------- Session ---------- */

  function startSession() {
    const items = state.topic.items;
    state.queue = state.mode === "all" ? [...items] : items.filter((i) => i.type === state.mode);
    state.index = 0;
    state.results = [];
    renderCurrent();
  }

  function renderCurrent() {
    appEl.innerHTML = "";

    if (!state.queue.length) {
      appEl.appendChild(el("p", "hint", "Für diesen Modus gibt es in diesem Thema noch keine Aufgaben. Wähle oben einen anderen Modus."));
      return;
    }
    if (state.index >= state.queue.length) return renderSummary();

    const item = state.queue[state.index];
    const pct = Math.round((state.index / state.queue.length) * 100);

    const head = el("div", "card-head");
    head.append(
      el("span", "badge", TYPE_LABELS[item.type] || item.type),
      el("span", "sub", "Frage " + (state.index + 1) + " von " + state.queue.length)
    );
    const prog = el("div", "progress");
    const bar = el("div", "progress-bar");
    bar.style.width = pct + "%";
    prog.appendChild(bar);
    appEl.append(head, prog);

    const body = el("div");
    appEl.appendChild(body);

    const renderer = Renderers[item.type];
    if (!renderer) {
      body.textContent = "Unbekannter Fragetyp: " + item.type;
      return;
    }

    const nextBtn = el(
      "button",
      "primary mt-12",
      state.index + 1 < state.queue.length ? "Nächste Frage" : "Auswertung anzeigen"
    );
    nextBtn.type = "button";
    nextBtn.hidden = true;
    nextBtn.addEventListener("click", () => {
      state.index++;
      renderCurrent();
    });

    renderer(item, body, (result) => {
      state.results.push({ item, ...result });
	  saveResult(state.topic.id, item, result); // neu
      nextBtn.hidden = false;
    });
    appEl.appendChild(nextBtn);
  }

  function renderSummary() {
	  const graded = state.results.filter((r) => r.correct !== null);
	  const okCount = graded.filter((r) => r.correct).length;
	  const cards = state.results.filter((r) => r.selfRating !== null);

	  const sum = el("div", "sum");
	  sum.appendChild(el("h2", null, "Auswertung: " + state.topic.title));
	  const line = el("div");
	  if (graded.length) {
		line.appendChild(el("strong", null, okCount + " / " + graded.length));
		line.appendChild(document.createTextNode(" automatisch geprüfte Fragen richtig."));
	  }
	  if (cards.length) {
		if (graded.length) line.appendChild(el("br"));
		line.appendChild(el("strong", null, String(cards.length)));
		line.appendChild(document.createTextNode(" Karteikarte(n) per Selbstcheck bewertet."));
	  }
	  sum.appendChild(line);
	  appEl.appendChild(sum);

	  state.results.forEach((r) => {
		const status = r.correct === true ? "ok" : r.correct === false ? "bad" : "";
		const row = el("div", "row " + status);
		const label = r.selfRating ? "Selbstcheck: " + r.selfRating : r.correct ? "Richtig" : "Falsch";
		const text = el("div");
		text.style.flex = "1 1 200px";
		text.appendChild(el("strong", null, r.item.front || r.item.prompt));
		row.append(el("span", "badge", TYPE_LABELS[r.item.type]), text, el("div", "sub", label));
		appEl.appendChild(row);
	  });

	  const actions = el("div", "actions mt-12");

	  const restart = el("button", "primary", "Nochmal üben");
	  restart.type = "button";
	  restart.addEventListener("click", startSession);

	  const backToIndex = el("button", "secondary", "Zurück zur Übersicht");
	  backToIndex.type = "button";
	  backToIndex.addEventListener("click", () => {
		window.location.href = "index.html";
	  });

	  actions.append(restart, backToIndex);
	  appEl.appendChild(actions);
	}

  /* ---------- Start ---------- */

  // Erst starten, wenn alle Datendateien geladen sind.
  document.addEventListener("DOMContentLoaded", () => {
    mount();
    route();
  });
})();