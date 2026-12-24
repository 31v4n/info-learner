// Alle Wörter bis zur Länge max, kürzeste zuerst (innerhalb einer Länge in Alphabet-Reihenfolge).
export function* enumerate(alphabet, max) {
  let level = [''];
  yield '';
  for (let n = 1; n <= max; n++) {
    level = level.flatMap(w => alphabet.map(c => w + c));
    yield* level;
  }
}
