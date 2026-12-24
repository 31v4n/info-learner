// Zufällige Automaten für die Aufgabengeneratoren.
import { trimNfa, isNondeterministic } from './nfa.js';
import { trimDfa } from './dfa.js';

const qnames = n => Array.from({ length: n }, (_, i) => `q${i}`);

// Zusammenhängender DEA: alle Zustände erreichbar, nicht alle akzeptierend.
export function randomDfa(rng, alphabet, n) {
  for (let t = 0; t < 1000; t++) {
    const delta = Array.from({ length: n }, () => alphabet.map(() => rng.int(n)));
    const accept = new Set();
    for (let q = 0; q < n; q++) if (rng.chance(0.4)) accept.add(q);
    if (!accept.size) accept.add(rng.int(n));
    const d = { alphabet, n, start: 0, accept, delta, names: qnames(n) };
    if (accept.size < n && trimDfa(d).n === n) return d;
  }
  throw new Error('Kein zufälliger DEA gefunden.');
}

// Zusammenhängender, wirklich nichtdeterministischer NFA (alle Zustände nützlich).
export function randomNfa(rng, alphabet, n, withEps = false) {
  for (let t = 0; t < 2000; t++) {
    const trans = Array.from({ length: n }, () => ({}));
    for (let p = 0; p < n; p++) for (const c of alphabet) {
      const r = rng.next(), k = r < 0.3 ? 0 : r < 0.8 ? 1 : 2;
      const ts = rng.shuffle([...Array(n).keys()]).slice(0, k);
      if (ts.length) trans[p][c] = ts;
    }
    if (withEps) for (let e = 1 + rng.int(2); e > 0; e--) {
      const p = rng.int(n), q = rng.int(n);
      if (p !== q) (trans[p][''] ??= []).includes(q) || trans[p][''].push(q);
    }
    const accept = new Set([rng.int(n)]);
    if (rng.chance(0.35)) accept.add(rng.int(n));
    const nfa = { trans, start: 0, accept, names: qnames(n) };
    if (trimNfa(nfa).trans.length === n && isNondeterministic(nfa)) return nfa;
  }
  throw new Error('Kein zufälliger NEA gefunden.');
}
