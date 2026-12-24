// Sprachvergleich. Sind beide Seiten reguläre Sprachen (NFA vorhanden), ist der Test exakt
// (Produktsuche über Teilmengenzustände, kürzestes Gegenbeispiel). Sonst: alle Wörter bis maxLen.
import { closure, move } from './nfa.js';
import { enumerate } from './words.js';

// null = gleich, sonst { word, inFirst } mit kürzestem Wort, das nur zu einer Sprache gehört.
export function findDifference(n1, n2, alphabet) {
  const acc = (n, set) => set.some(q => n.accept.has(q));
  const key = (a, b) => a.join(',') + '|' + b.join(',');
  const a0 = closure(n1, [n1.start]), b0 = closure(n2, [n2.start]);
  const queue = [{ a: a0, b: b0, w: '' }], seen = new Set([key(a0, b0)]);
  for (let i = 0; i < queue.length; i++) {
    const { a, b, w } = queue[i];
    const x = acc(n1, a), y = acc(n2, b);
    if (x !== y) return { word: w, inFirst: x };
    for (const c of alphabet) {
      const a2 = move(n1, a, c), b2 = move(n2, b, c);
      if (!a2.length && !b2.length) continue;
      const k = key(a2, b2);
      if (!seen.has(k)) { seen.add(k); queue.push({ a: a2, b: b2, w: w + c }); }
    }
  }
  return null;
}

export const MAX_LEN = 7;

// a, b: Sprachobjekte (core/lang.js) mit alphabet, nfa(), accepts(w).
// Ergebnis: { equal, exact, word?, inFirst?, maxLen }
export function compareLangs(a, b, maxLen = MAX_LEN) {
  const alphabet = a.alphabet, na = a.nfa(), nb = b.nfa();
  if (na && nb) {
    const d = findDifference(na, nb, alphabet);
    return d ? { equal: false, exact: true, word: d.word, inFirst: d.inFirst } : { equal: true, exact: true };
  }
  for (const w of enumerate(alphabet, maxLen)) {
    const x = a.accepts(w);
    if (x !== b.accepts(w)) return { equal: false, exact: false, word: w, inFirst: x, maxLen };
  }
  return { equal: true, exact: false, maxLen };
}
