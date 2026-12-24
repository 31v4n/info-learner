// DFA-Modell: { alphabet, n, start, accept: Set, delta: number[][] (delta[q][k], -1 = fehlt), names?: string[] }
// Fehlende Übergänge bedeuten: Wort wird verworfen (impliziter Fangzustand).
import { NfaBuilder, closure, move, nameOf, normalizeNfa } from './nfa.js';

export function nfaToDfa(nfa, alphabet) {
  const start = closure(nfa, [nfa.start]);
  const key = s => s.join(',');
  const ids = new Map([[key(start), 0]]), sets = [start], delta = [];
  for (let i = 0; i < sets.length; i++) {
    delta[i] = alphabet.map(c => {
      const t = move(nfa, sets[i], c), k = key(t);
      if (!ids.has(k)) { ids.set(k, sets.length); sets.push(t); }
      return ids.get(k);
    });
  }
  const accept = new Set();
  sets.forEach((s, i) => { if (s.some(q => nfa.accept.has(q))) accept.add(i); });
  return { alphabet, n: sets.length, start: 0, accept, delta, names: sets.map((_, i) => `q${i}`) };
}

export function dfaToNfa(d) {
  const b = new NfaBuilder();
  for (let q = 0; q < d.n; q++) b.state();
  d.delta.forEach((row, p) => row.forEach((t, k) => { if (t >= 0) b.edge(p, d.alphabet[k], t); }));
  return { ...b.build(d.start, d.accept), names: d.names };
}

export function completeDfa(d) {
  if (d.delta.every(row => row.every(t => t >= 0))) return d;
  const dead = d.n;
  return {
    ...d, n: d.n + 1,
    delta: [...d.delta.map(row => row.map(t => (t < 0 ? dead : t))), d.alphabet.map(() => dead)],
    names: [...Array.from({ length: d.n }, (_, q) => nameOf(d, q)), '⊥'],
  };
}

export function reachableDfa(d) {
  const seen = new Set([d.start]), st = [d.start];
  while (st.length) for (const t of d.delta[st.pop()]) if (t >= 0 && !seen.has(t)) { seen.add(t); st.push(t); }
  return seen;
}

// Nur erreichbare Zustände, nummeriert in Breitensuche-Reihenfolge, Namen q0, q1, ...
export function trimDfa(d) {
  const order = [d.start], id = new Map([[d.start, 0]]);
  for (let i = 0; i < order.length; i++) for (const t of d.delta[order[i]]) {
    if (t >= 0 && !id.has(t)) { id.set(t, order.length); order.push(t); }
  }
  return {
    alphabet: d.alphabet, n: order.length, start: 0,
    accept: new Set(order.filter(q => d.accept.has(q)).map(q => id.get(q))),
    delta: order.map(q => d.delta[q].map(t => (t < 0 ? -1 : id.get(t)))),
    names: order.map((_, i) => `q${i}`),
  };
}

// Minimaler vollständiger DEA (Partitionsverfeinerung).
export function minimizeDfa(dfa) {
  const d = trimDfa(completeDfa(dfa));
  let cls = Array.from({ length: d.n }, (_, q) => (d.accept.has(q) ? 1 : 0));
  for (;;) {
    const sig = new Map(), next = [];
    for (let q = 0; q < d.n; q++) {
      const s = cls[q] + ':' + d.delta[q].map(t => cls[t]).join(',');
      if (!sig.has(s)) sig.set(s, sig.size);
      next[q] = sig.get(s);
    }
    const stable = sig.size === new Set(cls).size;
    cls = next;
    if (stable) break;
  }
  const k = new Set(cls).size, rep = [];
  d.delta.forEach((_, q) => { if (rep[cls[q]] === undefined) rep[cls[q]] = q; });
  return trimDfa({
    alphabet: d.alphabet, n: k, start: cls[d.start],
    accept: new Set([...d.accept].map(q => cls[q])),
    delta: Array.from({ length: k }, (_, c) => d.delta[rep[c]].map(t => cls[t])),
  });
}

// Ist der DEA minimal (keine unerreichbaren und keine verschmelzbaren Zustände)?
// Ein fehlender Fangzustand zählt dabei nicht als Fehler.
export function analyzeMinimality(dfa) {
  const full = completeDfa(dfa);
  const seen = reachableDfa(full);
  const unreachable = [...Array(full.n).keys()].filter(q => !seen.has(q)).map(q => nameOf(full, q));
  const min = minimizeDfa(dfa).n;
  return { reachable: seen.size, min, unreachable, minimal: unreachable.length === 0 && seen.size === min };
}

// Möglichst kleine, lesbare ε-freie Form einer regulären Sprache als NEA: die kleinere von
// "normalisierter NEA" und "minimaler DEA" (jeweils ohne Fangzustand).
export function compactNfa(nfa, alphabet) {
  const size = m => [m.trans.length, m.trans.reduce((s, t) => s + Object.values(t).reduce((u, ts) => u + ts.length, 0), 0)];
  const a = normalizeNfa(nfa, alphabet);
  const b = normalizeNfa(dfaToNfa(minimizeDfa(nfaToDfa(nfa, alphabet))), alphabet);
  const [sa, ta] = size(a), [sb, tb] = size(b);
  return sa < sb || (sa === sb && ta <= tb) ? a : b;
}
