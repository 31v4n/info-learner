// Kontextfreie Grammatiken: rules = { A: [[sym, ...], ...] }, ε = leeres Array,
// Variablen = Großbuchstaben, Terminale = Kleinbuchstaben, Startsymbol S.
import { EPS, NfaBuilder, normalizeNfa } from './nfa.js';

export const isVar = s => /^[A-Z]$/.test(s);

export function nonRightLinearReason(rules) {
  for (const A in rules) for (const alt of rules[A]) {
    if (alt.some((s, i) => isVar(s) && i < alt.length - 1)) {
      return `Regel „${A} → ${alt.join('')}“: In einer rechtslinearen Grammatik darf eine Variable nur ganz am Ende der rechten Seite stehen.`;
    }
  }
  return null;
}
export const isRightLinear = rules => nonRightLinearReason(rules) === null;

// Rechtslineare Grammatik -> NFA (ein Zustand je Variable plus ein Endzustand).
export function grammarToNfa(rules) {
  if (!isRightLinear(rules)) throw new Error('Grammatik ist nicht rechtslinear.');
  const b = new NfaBuilder(), v = {};
  for (const A in rules) v[A] = b.state();
  const F = b.state();
  for (const A in rules) for (const alt of rules[A]) {
    const last = alt.length && isVar(alt[alt.length - 1]) ? alt[alt.length - 1] : null;
    let cur = v[A];
    for (const c of last ? alt.slice(0, -1) : alt) { const nx = b.state(); b.edge(cur, c, nx); cur = nx; }
    b.edge(cur, EPS, last ? v[last] : F);
  }
  return b.build(v.S, [F]);
}

// NFA -> rechtslineare Grammatik: ein Zustand = eine Variable, Startzustand = S.
const VARS = ['S', ...'ABCDEFGHIJKLMNOPQRTUVWXYZ'];
export function nfaToGrammar(nfa, alphabet) {
  const m = normalizeNfa(nfa, alphabet);
  if (m.trans.length > VARS.length) throw new Error('Zu viele Zustände für eine Grammatik.');
  const rules = {};
  m.trans.forEach((t, p) => {
    const alts = [];
    for (const c of alphabet) for (const q of t[c] ?? []) alts.push([c, VARS[q]]);
    if (m.accept.has(p)) alts.push([]);
    rules[VARS[p]] = alts;
  });
  return rules;
}

export function formatGrammar(rules) {
  const vars = ['S', ...Object.keys(rules).filter(A => A !== 'S').sort()].filter(A => rules[A]);
  return vars.map(A => `${A} → ` + (rules[A].length
    ? rules[A].map(a => (a.length ? a.join('') : 'ε')).join(' | ') : '∅')).join('\n');
}

/* ---- Earley-Erkenner (beliebige kontextfreie Grammatik) ---- */
export const nullableVars = rules => {
  const n = new Set();
  for (let ch = true; ch;) {
    ch = false;
    for (const A in rules) if (!n.has(A) && rules[A].some(p => p.every(s => n.has(s)))) { n.add(A); ch = true; }
  }
  return n;
};

export function recognize(rules, nul, w) {
  if (!rules.S) return false;
  const N = w.length;
  const chart = Array.from({ length: N + 1 }, () => ({ list: [], seen: new Set() }));
  const add = (i, it) => {
    const k = `${it.A},${it.p},${it.d},${it.o}`;
    if (!chart[i].seen.has(k)) { chart[i].seen.add(k); chart[i].list.push(it); }
  };
  rules.S.forEach((_, p) => add(0, { A: 'S', p, d: 0, o: 0 }));
  for (let i = 0; i <= N; i++) {
    const c = chart[i].list;
    for (let j = 0; j < c.length; j++) {
      const it = c[j], s = rules[it.A][it.p][it.d];
      if (s === undefined) {
        const L = chart[it.o].list;
        for (let k = 0; k < L.length; k++) if (rules[L[k].A][L[k].p][L[k].d] === it.A) add(i, { ...L[k], d: L[k].d + 1 });
      } else if (rules[s]) {
        rules[s].forEach((_, p) => add(i, { A: s, p, d: 0, o: i }));
        if (nul.has(s)) add(i, { ...it, d: it.d + 1 });
      } else if (i < N && w[i] === s) add(i + 1, { ...it, d: it.d + 1 });
    }
  }
  return chart[N].list.some(it => it.A === 'S' && it.o === 0 && it.d === rules.S[it.p].length);
}
