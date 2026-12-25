/** Seitennavigation: baut sich aus BEREICHE in daten.js auf. */
(function () {
  "use strict";
  if (typeof BEREICHE === "undefined") {
    console.warn("Navigation: daten.js wurde nicht geladen.");
    return;
  }

  // Die Pfade in daten.js gelten ab dem Hauptverzeichnis
  const BASE = document.currentScript.dataset.base ?? "../";

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function link(text, pfad, cls) {
    const a = el("a", cls, text);
    a.href = BASE + pfad;
    return a;
  }

  const toggle = el("button", "nav-toggle");
  toggle.type = "button";
  toggle.setAttribute("aria-label", "Themen öffnen");
  toggle.setAttribute("aria-haspopup", "dialog");
  toggle.append(el("span"), el("span"), el("span"));

  const panel = el("dialog", "nav-panel");
  panel.setAttribute("aria-label", "Themen");
  const inner = el("div", "nav-inner");

  const head = el("div", "nav-head");
  const close = el("button", "nav-close", "✕");
  close.type = "button";
  close.setAttribute("aria-label", "Themen schließen");
  head.append(el("strong", null, SEITENNAME), close);

  const scroll = el("nav", "nav-scroll");
  scroll.appendChild(link("Alle Aufgaben", ALLE_AUFGABEN, "nav-all"));

  BEREICHE.forEach((b) => {
    const group = el("details", "nav-group");
    group.dataset.bereich = b.id;
    group.appendChild(el("summary", null, b.name));
    const list = el("ul");
    list.appendChild(el("li")).appendChild(link("Zum Bereich", b.seite, "nav-area"));

    b.themen.forEach((t) => {
      const li = el("li", "nav-topic");
      li.dataset.topic = t.id;
      li.appendChild(el("span", null, t.name));
      const links = el("div", "nav-links");
      if (t.seite) links.appendChild(link("Artikel", t.seite));
      if (t.quiz && t.quiz !== t.aufgaben) links.appendChild(link("Quiz", t.quiz));
      if (t.aufgaben) links.appendChild(link("Aufgaben", t.aufgaben));
      li.appendChild(links);
      list.appendChild(li);
    });
    group.appendChild(list);
    scroll.appendChild(group);
  });

  inner.append(head, scroll);
  panel.appendChild(inner);
  document.body.append(toggle, panel);

  // Aktuelles Thema erst beim Öffnen suchen: die Engine wechselt ohne Neuladen
  function markCurrent() {
    const id = new URLSearchParams(location.search).get("topic");
    scroll.querySelectorAll(".nav-topic").forEach((li) => {
      const active = li.dataset.topic === id;
      li.classList.toggle("is-current", active);
      if (active) li.closest("details").open = true;
    });
  }

  toggle.addEventListener("click", () => {
    markCurrent();
    panel.showModal(); // Esc und Fokusführung übernimmt der Browser
  });
  close.addEventListener("click", () => panel.close());
  panel.addEventListener("click", (e) => {
    if (e.target === panel) panel.close(); // Klick neben das Menü
  });
})();