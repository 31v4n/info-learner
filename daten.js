/* ===== Hier pflegst du Namen, Themen und Links ===== */
const SEITENNAME = "info-learner";
const ALLE_AUFGABEN = "quiz/index.html";

// Unterthema: [id für ?topic=, Name, optional {nur, seite, quiz, aufgaben}]
// Ohne "nur" hat ein Thema alle drei: Artikel (seite), Quiz und Aufgaben.
// nur: "seite"                  -> nur Artikel
// nur: "aufgaben"               -> nur Aufgaben
// nur: ["seite", "aufgaben"]    -> Artikel und Aufgaben, kein Quiz

const BEREICHE = [
  { id: "datenbanken", name: "Relationale Datenbanksysteme", text: " ", themen: [
    ["db-komponenten", "Komponenten von Datenbanksystemen"],
    ["relationales-modell", "Das relationale Datenbankmodell"],
    ["primaerschluessel", "Primärschlüssel"],
    ["er-diagramme", "ER-Diagramme"],
    ["uml-klassendiagramme", "UML-Klassendiagramme"],
    ["normalisierung", "Normalisierung"],
    ["diagramm-schema", "Umwandlung Diagramm <-> Schema"],
    ["sql-wissen", "SQL Wissen"],
    ["sql-spielplatz", "SQL Spielplatz", { nur: "seite" }]
  ] },
  { id: "boolesche-algebra", name: "Boolesche Algebra", text: " ", themen: [
    ["logikgatter", "Logische Gatter, Schaltnetze, Wahrheitstafeln"],
    ["latch-flipflop", "Latch und Flipflop"],
    ["bool-grundlagen", "Grundlagen der booleschen Algebra"],
    ["termvereinfachung", "Rechengesetze und Termvereinfachung"],
    ["normalformen", "Disjunktive und konjunktive Normalform"],
    ["kv-diagramme", "KV-Diagramme"]
  ] },
  { id: "kryptologie", name: "Datensicherheit und Kryptologie", text: " ",
    dateien: ["sym-asym", "hash", "ziele", "pki", "vertrauensmodelle", "asym"],
    themen: [
    ["verschluesselung", "Asymmetrische und symmetrische Verschlüsselung"],
    ["kryptoziele", "Ziele der Kryptografie"],
    ["hashfunktionen", "Die kryptologische Hashfunktion"],
    ["signaturen", "Signaturen"],
    ["vertrauensmodelle", "Vertrauensmodelle"],
    ["pki", "Public-Key-Infrastrukturen"]
  ] },
  { id: "formale-sprachen", name: "Formale Sprachen", text: " ", themen: [
    ["sprachen-grundlagen", "Grundlagen Formale Sprachen"],
    ["syntaxdiagramme", "Syntaxdiagramme"],
    ["grammatiken", "Formale Grammatiken"],
    ["ableitungen", "Ableitungen"],
    ["automaten", "Automaten"],
    ["automaten-darstellung", "Darstellungsformen eines Automaten"],
    ["regulaere-sprachen", "Reguläre Sprachen"],
    ["regulaere-zusammenhaenge", "Reguläre Ausdrücke/Grammatiken/Automaten"],
    ["kontextfrei", "Kontextfreie Sprachen"],
    ["kellerautomaten", "Kellerautomaten und kontextfreie Grammatiken"],
    // Pfad zum Trainer bitte anpassen
    ["sprachen-trainer", "Formal Languages Trainer", { nur: "aufgaben", aufgaben: "trainer/index.html" }]
  ] }
];

// Aufgaben-Dateien: pro Bereich unter "dateien" eintragen (ohne .js).
// Sie liegen in quiz/data/<Bereichs-id>/
const DATEN_ORDNER = "quiz/data/";
const DATEIEN = BEREICHE.flatMap(b => (b.dateien || []).map(name => `${b.id}/${name}`));

/* ===== Ab hier baut sich alles selbst ===== */
BEREICHE.forEach(b => {
  b.seite = `${b.id}.html`;
  b.themen = b.themen.map(([id, name, extra = {}]) => {
    const { nur, ...links } = extra;
    const standard = {
      seite: `${b.id}/${id}.html`,
      quiz: `quiz/index.html?topic=${id}`,
      aufgaben: `${ALLE_AUFGABEN}?topic=${id}`,
    };
    const thema = { id, name, bereich: b };
    const arten = nur ? [].concat(nur) : Object.keys(standard);
    arten.forEach(art => thema[art] = links[art] ?? standard[art]);
    return thema;
  });
});
const THEMEN = BEREICHE.flatMap(b => b.themen);