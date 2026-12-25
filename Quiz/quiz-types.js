/* Zusatz-Aufgabentypen: match, label, list. Vor der Engine laden. */
window.QUIZ_EXTRA_TYPES = function ({ el, normalize, addPrompt, showFeedback }) {

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function button(cls, text) {
    const b = el("button", cls, text);
    b.type = "button";
    return b;
  }

  function textInput(cls, label) {
    const i = el("input", "cloze-input " + cls);
    i.type = "text";
    i.autocomplete = "off";
    i.setAttribute("aria-label", label);
    return i;
  }

  function mark(node, ok) {
    node.disabled = true;
    node.classList.add(ok ? "ok" : "bad");
  }

  function finish(container, onComplete, ok, explanation, solution, userAnswer) {
    const text = ok ? explanation || "Alles richtig!" : solution + " " + (explanation || "");
    showFeedback(container, ok, text);
    onComplete({ correct: ok, selfRating: null, userAnswer });
  }

  return {
    /* { type: "match", prompt, pairs: [{ term, definition }], explanation } */
    match(item, container, onComplete) {
      addPrompt(container, item.prompt);
      container.appendChild(el("p", "hint", "Erst links einen Begriff, dann rechts die Definition antippen."));
      const grid = el("div", "match-grid");
      const left = el("div", "match-col");
      const right = el("div", "match-col");
      grid.append(left, right);

      const links = new Map(); // Begriff-Button -> Definition-Button
      let active = null;
      const checkBtn = button("primary mt-12", "Zuordnung prüfen");
      checkBtn.disabled = true;

      const terms = shuffle(item.pairs).map((p) => ({ pair: p, btn: button("quiz-btn match-btn", p.term) }));
      const defs = shuffle(item.pairs).map((p) => ({ pair: p, btn: button("quiz-btn match-btn", p.definition) }));

      function refresh() {
        [...terms, ...defs].forEach(({ btn }) => {
          delete btn.dataset.nr;
          btn.classList.remove("picked");
        });
        terms.forEach(({ btn }, i) => {
          const d = links.get(btn);
          if (d) btn.dataset.nr = d.dataset.nr = i + 1;
          btn.setAttribute("aria-pressed", String(btn === active));
          if (btn === active) btn.classList.add("picked");
        });
        checkBtn.disabled = links.size < terms.length;
      }

      terms.forEach(({ btn }) => {
        left.appendChild(btn);
        btn.addEventListener("click", () => {
          links.delete(btn); // erneutes Antippen löst die Verbindung
          active = active === btn ? null : btn;
          refresh();
        });
      });
      defs.forEach(({ btn }) => {
        right.appendChild(btn);
        btn.addEventListener("click", () => {
          if (!active) return;
          links.forEach((d, t) => { if (d === btn) links.delete(t); });
          links.set(active, btn);
          active = null;
          refresh();
        });
      });

      checkBtn.addEventListener("click", () => {
        let allOk = true;
        const answers = terms.map(({ pair, btn }) => {
          const chosen = defs.find((d) => d.btn === links.get(btn));
          const ok = chosen.pair.definition === pair.definition;
          if (!ok) allOk = false;
          mark(btn, ok);
          mark(chosen.btn, ok);
          return pair.term + " → " + chosen.pair.definition;
        });
        checkBtn.disabled = true;
        const solution = "Richtig: " + item.pairs.map((p) => p.term + " → " + p.definition).join("; ") + ".";
        finish(container, onComplete, allOk, item.explanation, solution, answers.join(" / "));
      });
      container.append(grid, checkBtn);
    },

    /* { type: "label", prompt, image, alt, labels: [{ x, y, accepted: [] }], explanation }
       x und y sind Prozent der Bildbreite bzw. -höhe (Mittelpunkt der Box). */
    label(item, container, onComplete) {
      addPrompt(container, item.prompt);
      const scroll = el("div", "label-scroll");
      const stage = el("div", "label-stage");
      const img = el("img");
      img.src = item.image;
      img.alt = item.alt || "Zu beschriftendes Bild";
      stage.appendChild(img);

      const inputs = item.labels.map((l, i) => {
        const inp = textInput("label-input", "Beschriftung " + (i + 1));
        inp.style.left = l.x + "%";
        inp.style.top = l.y + "%";
        inp.placeholder = String(i + 1);
        stage.appendChild(inp);
        return inp;
      });

      // Mit ?coords=1 in der URL: Klick ins Bild zeigt die Koordinaten an
      if (new URLSearchParams(location.search).get("coords") === "1") {
        img.addEventListener("click", (e) => {
          const r = img.getBoundingClientRect();
          const x = (((e.clientX - r.left) / r.width) * 100).toFixed(1);
          const y = (((e.clientY - r.top) / r.height) * 100).toFixed(1);
          prompt("Koordinaten kopieren:", "{ x: " + x + ", y: " + y + ', accepted: [""] }');
        });
      }

      const checkBtn = button("primary mt-12", "Beschriftung prüfen");
      checkBtn.addEventListener("click", () => {
        let allOk = true;
        item.labels.forEach((l, i) => {
          const ok = l.accepted.some((a) => normalize(a) === normalize(inputs[i].value));
          if (!ok) allOk = false;
          mark(inputs[i], ok);
        });
        checkBtn.disabled = true;
        const solution = "Richtig: " + item.labels.map((l, i) => i + 1 + " = " + l.accepted[0]).join(", ") + ".";
        const user = inputs.map((i) => i.value || "—").join(" / ");
        finish(container, onComplete, allOk, item.explanation, solution, user);
      });
      scroll.appendChild(stage);
      container.append(scroll, checkBtn);
    },

    /* { type: "list", prompt, answers: [["Variante A", "Variante B"], ...], explanation } */
    list(item, container, onComplete) {
      addPrompt(container, item.prompt);
      const wrap = el("div", "list-answers");
      const checkBtn = button("primary mt-12", "Antworten prüfen");
      const inputs = item.answers.map((_, i) => {
        const inp = textInput("list-input", "Antwort " + (i + 1));
        inp.placeholder = "Antwort " + (i + 1);
        inp.addEventListener("keydown", (e) => {
          if (e.key === "Enter" && !checkBtn.disabled) checkBtn.click();
        });
        wrap.appendChild(inp);
        return inp;
      });

      checkBtn.addEventListener("click", () => {
        const open = new Set(item.answers); // jede Lösung zählt nur einmal
        inputs.forEach((inp) => {
          const hit = [...open].find((acc) => acc.some((a) => normalize(a) === normalize(inp.value)));
          if (hit) open.delete(hit);
          mark(inp, Boolean(hit));
        });
        checkBtn.disabled = true;
        const solution = "Es fehlte: " + [...open].map((a) => a[0]).join(", ") + ".";
        const user = inputs.map((i) => i.value || "—").join(" / ");
        finish(container, onComplete, open.size === 0, item.explanation, solution, user);
      });
      container.append(wrap, checkBtn);
    }
  };
};
