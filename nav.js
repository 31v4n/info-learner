// Welche Seite ist offen? <body data-topic="..."> bzw. data-area="..." oder ?id=...
const urlId = new URLSearchParams(location.search).get("id");
const THEMA = THEMEN.find(t => t.id === (document.body.dataset.topic || urlId)) || THEMEN[0];
const BEREICH = BEREICHE.find(b => b.id === (document.body.dataset.area || urlId)) || THEMA.bereich;

const knoepfe = document.querySelectorAll(".has-sub > button");
function oeffne(knopf) {
  knoepfe.forEach(k => {
    const offen = k === knopf;
    k.setAttribute("aria-expanded", offen);
    k.nextElementSibling.hidden = !offen;
  });
}
knoepfe.forEach(k => k.addEventListener("click", () =>
  oeffne(k.getAttribute("aria-expanded") === "true" ? null : k)));
document.addEventListener("click", e => { if (!e.target.closest(".has-sub")) oeffne(null); });
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  const offen = document.querySelector('[aria-expanded="true"]');
  oeffne(null);
  offen?.focus();
});

document.title = document.title.replace("#Info", SEITENNAME);

// Platzhalter füllen: data-text="name", data-link="quiz", data-area-text, data-area-link
const fuelle = (attr, fn) => document.querySelectorAll(`[${attr}]`).forEach(el => fn(el, el.getAttribute(attr)));
fuelle("data-text", (el, k) => el.textContent = THEMA[k]);
fuelle("data-link", (el, k) => {
  // Links, die es für dieses Thema nicht gibt, ausblenden
  const box = el.parentElement.tagName === "LI" ? el.parentElement : el;
  box.hidden = !THEMA[k];
  if (THEMA[k]) el.href = THEMA[k];
});
fuelle("data-area-text", (el, k) => el.textContent = BEREICH[k]);
fuelle("data-area-link", (el, k) => el.href = BEREICH[k]);
