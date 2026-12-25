const TYPEN = { quiz: "Quiz", cloze: "Lückentext", exact: "Exakte Antwort", flashcard: "Karteikarten",
                match: "Zuordnen", label: "Beschriften", list: "Aufzählung" };
const liste = document.getElementById("bereiche");
const schalter = document.querySelector(".modus");

let modus = "lernen";
try { if (localStorage.getItem("modus") === "aufgaben") modus = "aufgaben"; } catch {}
document.getElementById(`modus-${modus}`).checked = true;

function ladeStand() {
  try { return JSON.parse(localStorage.getItem("wissensPlayer.progress.v1")) || {}; }
  catch { return {}; }
}

const prozent = (a, b) => b ? Math.round(a / b * 100) : 0;
const spur = (a, b) => `<div class="spur${b && a === b ? " fertig" : ""}" aria-hidden="true"><i style="width:${prozent(a, b)}%"></i></div>`;

function zaehle(id, stand) {
  const topic = (window.QUIZ_TOPICS || []).find(t => t.id === id);
  const s = { gekonnt: 0, gesamt: 0, typen: {} };
  (topic?.items || []).forEach(item => {
    const ok = stand[id]?.[item.id || JSON.stringify(item)] ? 1 : 0;
    const typ = s.typen[item.type] ||= { gekonnt: 0, gesamt: 0 };
    typ.gekonnt += ok; typ.gesamt++;
    s.gekonnt += ok; s.gesamt++;
  });
  return s;
}

function kachel(t, s) {
  // Trainer mit eigenem Pfad erzeugen ihre Aufgaben selbst (ohne Fortschritt)
  if (!s.gesamt && !t.aufgaben.startsWith(ALLE_AUFGABEN))
    return `<div class="kachel"><h3><a href="${t.aufgaben}">${t.name}</a></h3><span>Aufgaben werden generiert</span></div>`;
  if (!s.gesamt) return `<div class="kachel leer"><h3>${t.name}</h3><span>Noch keine Aufgaben</span></div>`;
  const zeilen = Object.keys(TYPEN).filter(m => s.typen[m]).map(m => {
    const { gekonnt, gesamt } = s.typen[m];
    return `<a href="${t.aufgaben}&mode=${m}"><span>${TYPEN[m]}</span>${spur(gekonnt, gesamt)}<span>${gekonnt}/${gesamt}</span></a>`;
  }).join("");
  return `<div class="kachel">
    <h3><a href="${t.aufgaben}">${t.name}</a></h3>
    <div class="stand"><span>${s.gekonnt} von ${s.gesamt} gekonnt</span><span>${prozent(s.gekonnt, s.gesamt)} %</span></div>
    ${spur(s.gekonnt, s.gesamt)}
    <div class="typen">${zeilen}</div>
  </div>`;
}

function fortschritt(b, stand) {
  const themen = b.themen.filter(t => t.aufgaben);
  if (!themen.length) return "";
  const werte = themen.map(t => zaehle(t.id, stand));
  const gekonnt = werte.reduce((n, s) => n + s.gekonnt, 0);
  const gesamt = werte.reduce((n, s) => n + s.gesamt, 0);
  return `<article class="card">
    <div class="bereich-kopf"><h2>${b.name}</h2>${gesamt ? `<span>${gekonnt} von ${gesamt} gekonnt</span>` : ""}</div>
    ${gesamt ? spur(gekonnt, gesamt) : ""}
    <div class="kacheln">${themen.map((t, i) => kachel(t, werte[i])).join("")}</div>
    ${gesamt ? `<div class="actions"><a class="reset-btn" href="${ALLE_AUFGABEN}">Alle Aufgaben</a></div>` : ""}
  </article>`;
}

function artikel(b) {
  const themen = b.themen.filter(t => t.seite);
  if (!themen.length) return "";
  return `<article class="card">
    <h2>${b.name}</h2>
    <p>${b.text}</p>
    <ul class="crumbs">${themen.map(t => `<li><a href="${t.seite}">${t.name}</a></li>`).join("")}</ul>
    <div class="actions"><a class="reset-btn" href="${b.seite}">Themen ansehen</a></div>
  </article>`;
}

function zeichne() {
  const aufgaben = modus === "aufgaben";
  const stand = ladeStand();
  liste.classList.toggle("uebersicht", aufgaben);
  liste.innerHTML = BEREICHE.map(b => aufgaben ? fortschritt(b, stand) : artikel(b)).join("");
}
zeichne();
requestAnimationFrame(() => requestAnimationFrame(() => schalter.classList.add("bereit")));

// Aufgaben-Dateien nachladen, danach neu zeichnen
DATEIEN.forEach(name => {
  const script = document.createElement("script");
  script.src = `${DATEN_ORDNER}${name}.js`;
  script.async = false; // Reihenfolge der Liste behalten
  script.onload = zeichne;
  script.onerror = () => console.warn("Nicht gefunden:", script.src);
  document.body.appendChild(script);
});

// Nach "Zurück" den aktuellen Stand zeigen
window.addEventListener("pageshow", e => { if (e.persisted) zeichne(); });

let timer;
schalter.addEventListener("change", e => {
  modus = e.target.value;
  try { localStorage.setItem("modus", modus); } catch {}
  liste.classList.add("wechselt");
  clearTimeout(timer);
  timer = setTimeout(() => {
    zeichne();
    liste.classList.remove("wechselt");
  }, 180);
});
