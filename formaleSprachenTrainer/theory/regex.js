// Reguläre Ausdrücke: AST, Ausgabe, Thompson-Konstruktion, Zustandseliminierung.
// Knoten: {t:'empty'} {t:'eps'} {t:'lit',c} {t:'cat',k:[..]} {t:'alt',k:[..]} {t:'star'|'plus'|'opt',k:[x]}
import { EPS, NfaBuilder } from './nfa.js';

const EMPTY = { t: 'empty' }, EPSILON = { t: 'eps' };
const POST = { star: '*', plus: '+', opt: '?' };

export function regexToString(r, ctx = 0) {
  switch (r.t) {
    case 'empty': return '∅';
    case 'eps': return 'ε';
    case 'lit': return r.c;
    case 'alt': { const s = r.k.map(x => regexToString(x, 0)).join('|'); return ctx > 0 ? `(${s})` : s; }
    case 'cat': { const s = r.k.map(x => regexToString(x, 1)).join(''); return ctx > 1 ? `(${s})` : s; }
    default: {
      const x = r.k[0];
      const atomic = x.t === 'lit' || x.t === 'eps' || x.t === 'empty';
      return (atomic ? regexToString(x) : `(${regexToString(x, 0)})`) + POST[r.t];
    }
  }
}

export const nullable = r => {
  switch (r.t) {
    case 'eps': case 'star': case 'opt': return true;
    case 'lit': case 'empty': return false;
    case 'plus': return nullable(r.k[0]);
    case 'cat': return r.k.every(nullable);
    case 'alt': return r.k.some(nullable);
  }
};

/* ---- Smarte Konstruktoren (vereinfachen beim Bauen) ---- */
const flatten = (t, xs) => xs.flatMap(x => (x.t === t ? x.k : [x]));

export const lit = c => ({ t: 'lit', c });
export const EMPTY_RE = EMPTY, EPS_RE = EPSILON;

export function alt(...xs) {
  let k = flatten('alt', xs).filter(x => x.t !== 'empty');
  const seen = new Set();
  k = k.filter(x => { const s = regexToString(x); if (seen.has(s)) return false; seen.add(s); return true; });
  const hasEps = k.some(x => x.t === 'eps');
  const rest = k.filter(x => x.t !== 'eps');
  if (!rest.length) return hasEps ? EPSILON : EMPTY;
  const body = rest.length === 1 ? rest[0] : { t: 'alt', k: rest };
  return hasEps && !nullable(body) ? { t: 'opt', k: [body] } : body;
}

export function cat(...xs) {
  const k = flatten('cat', xs);
  if (k.some(x => x.t === 'empty')) return EMPTY;
  const rest = k.filter(x => x.t !== 'eps');
  return rest.length === 0 ? EPSILON : rest.length === 1 ? rest[0] : { t: 'cat', k: rest };
}

export function star(x) {
  if (x.t === 'empty' || x.t === 'eps') return EPSILON;
  if (x.t === 'star') return x;
  if (x.t === 'plus' || x.t === 'opt') return { t: 'star', k: x.k };
  return { t: 'star', k: [x] };
}

/* ---- Regex -> NFA (Thompson) ---- */
export function regexToNfa(ast) {
  const b = new NfaBuilder();
  const build = n => {
    const s = b.state(), f = b.state();
    switch (n.t) {
      case 'empty': break;
      case 'eps': b.edge(s, EPS, f); break;
      case 'lit': b.edge(s, n.c, f); break;
      case 'cat': {
        let cur = s;
        for (const k of n.k) { const m = build(k); b.edge(cur, EPS, m.s); cur = m.f; }
        b.edge(cur, EPS, f);
        break;
      }
      case 'alt':
        for (const k of n.k) { const m = build(k); b.edge(s, EPS, m.s); b.edge(m.f, EPS, f); }
        break;
      case 'star': {
        const m = build(n.k[0]);
        b.edge(s, EPS, m.s); b.edge(s, EPS, f); b.edge(m.f, EPS, m.s); b.edge(m.f, EPS, f);
        break;
      }
      case 'plus': {
        const m = build(n.k[0]);
        b.edge(s, EPS, m.s); b.edge(m.f, EPS, m.s); b.edge(m.f, EPS, f);
        break;
      }
      case 'opt': {
        const m = build(n.k[0]);
        b.edge(s, EPS, m.s); b.edge(s, EPS, f); b.edge(m.f, EPS, f);
        break;
      }
    }
    return { s, f };
  };
  const { s, f } = build(ast);
  return b.build(s, [f]);
}

/* ---- NFA -> Regex (Zustandseliminierung mit Vereinfachung) ---- */
export function nfaToRegex(nfa) {
  const n = nfa.trans.length, S = n, F = n + 1;
  const R = Array.from({ length: n + 2 }, () => Array(n + 2).fill(EMPTY));
  const add = (i, j, r) => { R[i][j] = alt(R[i][j], r); };
  nfa.trans.forEach((m, p) => {
    for (const [c, ts] of Object.entries(m)) for (const q of ts) add(p, q, c === EPS ? EPSILON : lit(c));
  });
  add(S, nfa.start, EPSILON);
  for (const f of nfa.accept) add(f, F, EPSILON);

  const alive = new Set([...Array(n).keys()]);
  const live = r => r.t !== 'empty';
  while (alive.size) {
    let best = -1, bestScore = Infinity;
    for (const k of alive) {
      let inn = 0, out = 0;
      for (const i of [...alive, S]) if (i !== k && live(R[i][k])) inn++;
      for (const j of [...alive, F]) if (j !== k && live(R[k][j])) out++;
      if (inn * out < bestScore) { bestScore = inn * out; best = k; }
    }
    const k = best;
    alive.delete(k);
    const loop = star(R[k][k]);
    for (const i of [...alive, S]) {
      if (!live(R[i][k])) continue;
      for (const j of [...alive, F]) {
        if (!live(R[k][j])) continue;
        R[i][j] = alt(R[i][j], cat(R[i][k], loop, R[k][j]));
      }
    }
  }
  return R[S][F];
}
