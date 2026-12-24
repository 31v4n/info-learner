# Formale-Sprachen-Trainer v3

Neue Architektur: **Sprache = abstrakt**, Regex / DEA / NEA / Grammatik sind austauschbare **Darstellungen**.
Aufgaben arbeiten nur mit der Sprache, nie mit einer bestimmten Darstellung.

```
Nutzereingabe ──parse/──▶ Wert ──repr/──▶ Sprachinstanz (core/lang.js) ◀── tasks/
 (Text)        (reine         (Darstellung)  accepts · nfa() · classified()   (Wortproblem, Konvertieren, …)
               Parser)                              │
                                                    ▼
                                            theory/ (reine Mathematik, kein DOM)
                              NFA · DFA · Regex · Grammatik · Earley · Vergleich
```

| Ordner | Aufgabe |
|---|---|
| `theory/` | Algorithmen: NFA/DFA, Teilmengenkonstruktion, Minimierung, Thompson, Zustandseliminierung, Grammatik ⇄ NFA, Earley, exakter Sprachvergleich mit kürzestem Gegenbeispiel. Kennt weder DOM noch Registry. |
| `parse/` | Eingabe-Parser (`text → Wert`), werfen nur `ParseError` mit lesbarer Meldung (Position/Zeile). |
| `repr/` | Darstellungen: `regex`, `dfa`, `nfa`, `rlg` (rechtslineare Grammatik), `cfg` (kontextfrei). |
| `tasks/` | Aufgaben: `membership`, `convert`, `minimize`. |
| `core/` | Registry, Session (`nextTask`), Sprachinstanz, Zufall, Wörter, Rückmeldetexte. |
| `ui/answer.js` | Gemeinsames Antwort-Widget (Prüfen / Aufgeben / Musterlösung). |

## Konvertieren: Nabe-Speiche statt n²
Jede reguläre Darstellung implementiert nur `toNfa` und `fromNfa`. Damit sind alle Richtungen
(Regex, DEA, NEA, rechtslinear, kontextfrei) untereinander möglich, ohne je ein Paar einzeln zu programmieren.
Die Antwort wird **semantisch** geprüft (gleiche Sprache, exakt, mit kürzestem Gegenbeispiel), nicht Zeichen für Zeichen.
Nicht reguläre kontextfreie Sprachen bekommen nur das Wortproblem; wird eine nicht rechtslineare Grammatik als Antwort getippt, prüft der Earley-Erkenner bis Länge 7 (als „kein Beweis“ gekennzeichnet).

## Neue Darstellung hinzufügen (z. B. linkslineare Grammatik)
1. Parser in `parse/` (falls das Format neu ist).
2. `repr/xyz.js` mit `registerRepr({...})`. Felder stehen im Kopf von `core/registry.js`. Mindestens `id, label, title, render, generate` und `toNfa` oder `accepts`. Mit `fromNfa, parse, format, input, wording` wird sie automatisch auch Konvertierungsziel.
3. Eine Import-Zeile in `main.js`. Fertig: Menüs, Wortproblem und alle Konvertierungen erscheinen von selbst.

## Neue Aufgabe hinzufügen
Eingabe-Aufgaben (Nutzer tippt etwas): `registerAnswerTask({ id, label, weight?, applies, build, prompt, target, evaluate, solve })`
(Beispiele: `tasks/convert.js`, `tasks/minimize.js`). Andere Aufgaben: `registerTask({ id, applies, build, mount })` wie `tasks/membership.js`.
Ideen: Äquivalenz zweier Sprachen, Komplement, Pumping-Lemma, Wort ableiten.

## Einbinden in dein Projekt
* **Ersetzt** deine bisherigen `kinds/regex.js`, `kinds/dfa.js`, `kinds/grammar.js` sowie `core/registry.js`, `core/session.js`, `core/words.js` (und `core/rng.js`, falls vorhanden).
* `tasks/membership.js` ist deine Datei mit nur einer Zusatzzeile (`label`).
* `main.js` nutzt dieselben Element-IDs wie bisher (`#kind #level #seed #load #next #langTitle #lang #task #sum #score`).
  Optional (werden nur befüllt, wenn vorhanden): `#taskKind` (Aufgabenart) und `#target` (Zielform).
* Nützliche CSS-Klassen: `.row .ok .bad .fb .hint .solution .big table.auto .legend .btns`. `style.css` und `index.html` sind nur eine Demo.
* Tests: `npm test` (Node ≥ 18, 25 Tests, keine Abhängigkeiten).

## Grenzen
Nicht enthalten: Kellerautomaten, linkslineare Grammatiken, Zustandsdiagramme als Grafik (Automaten werden als Tabelle gezeigt;
ein SVG-Renderer passt in `repr/render.js`).
