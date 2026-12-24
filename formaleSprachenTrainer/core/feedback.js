// Einheitliche Rückmeldetexte für Antwort-Aufgaben.
// cmp = Ergebnis von compareLangs, target = Darstellung der Nutzerantwort.
export function verdict(cmp, target) {
  if (cmp.equal) {
    return {
      ok: true,
      message: cmp.exact
        ? 'Richtig, deine Lösung beschreibt die genau selbe Sprache'
        : `Richtig, zumindest bis ${cmp.maxLen} gibt es keinen Unterschied der beiden Sprachen (deine Eingabe ist leider so aufgebaut, dass nicht genau geprüft werden kann, ob sie die exakt selbe Sprache beschreibt.).`,
    };
  }
  const w = cmp.word === '' ? 'ε (das leere Wort)' : `„${cmp.word}“`;
  return {
    ok: false,
    message: cmp.inFirst
      ? `Deine Lösung stimmt leider nicht. Das Wort ${w} z.B. gehört eigentlich zur Sprache, aber es ${target.wording.no}.`
      : `Das Wort ${w} zum Beispiel gehört eigentlich nicht zur Sprache, aber es ${target.wording.yes}.`,
  };
}
