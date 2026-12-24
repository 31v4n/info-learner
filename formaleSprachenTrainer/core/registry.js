// Zwei Register: Darstellungen (Repräsentationen formaler Sprachen) und Aufgaben.
//
// Eine Darstellung ("repr") beschreibt, wie eine Sprache aussehen kann (Regex, DEA, NEA, Grammatik, ...):
//   id, label                      Kennung und Name für Menüs
//   title(value)                   Überschrift über der Darstellung
//   render(el, value, {alphabet})  Anzeige im DOM
//   generate(level, rng, alphabet) zufällige Instanz (value)
//   accepts(value, w, {alphabet})  Wortproblem (nur nötig, wenn toNfa fehlt oder null liefert)
//   toNfa?(value, {alphabet})      reguläre Darstellungen: Wert -> NFA  (null = nicht regulär)
//   fromNfa?(nfa, {alphabet})      NFA -> Wert  (macht die Darstellung zum Konvertierungsziel)
//   parse?(text, {alphabet})       Nutzereingabe -> Wert (wirft ParseError)   [aus parse/]
//   format?(value)                 Wert -> Text, den parse wieder einlesen kann
//   input?, wording?               Eingabefeld-Beschreibung und Rückmelde-Wortlaut (nur für Zielformen)
//   subsumes?: [ids]               Darstellungen, die hier schon enthalten sind (triviale Konvertierung)
//
// Eine Aufgabe ("task"):  id, label, applies(lang, opts), build(lang, rng, opts) -> inst | null,
//   mount(el, inst, onFinish(richtig, gesamt)).
export const reprs = new Map();
export const tasks = new Map();

export function registerRepr(r) {
  for (const f of ['id', 'label', 'title', 'render', 'generate']) {
    if (!r[f]) throw new Error(`registerRepr: „${f}“ fehlt (${r.id ?? '?'})`);
  }
  if (r.fromNfa && !(r.parse && r.format && r.input && r.wording && r.toNfa)) {
    throw new Error(`registerRepr(${r.id}): Eine Zielform braucht parse, format, input, wording und toNfa.`);
  }
  if (!r.toNfa && !r.accepts) throw new Error(`registerRepr(${r.id}): toNfa oder accepts nötig.`);
  reprs.set(r.id, r);
}

export function registerTask(t) {
  for (const f of ['id', 'applies', 'build', 'mount']) {
    if (!t[f]) throw new Error(`registerTask: „${f}“ fehlt (${t.id ?? '?'})`);
  }
  tasks.set(t.id, t);
}
