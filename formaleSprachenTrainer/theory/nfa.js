// NFA-Modell (auch ε-NFA):
//   { trans: Array<{ [symbol]: number[] }>, start: number, accept: Set<number>, names?: string[] }
// ε-Übergänge haben das Symbol EPS (= '').
export const EPS = '';
export const nameOf = (m, q) => m.names?.[q] ?? `q${q}`;

export class NfaBuilder {
  constructor() { this.trans = []; }
  state() { this.trans.push({}); return this.trans.length - 1; }
  edge(a, sym, b) {
    const t = (this.trans[a][sym] ??= []);
    if (!t.includes(b)) t.push(b);
  }
  build(start, accept) { return { trans: this.trans, start, accept: new Set(accept) }; }
}

export function closure(nfa, states) {
  const seen = new Set(states), st = [...states];
  while (st.length) {
    const q = st.pop();
    for (const r of nfa.trans[q][EPS] ?? []) if (!seen.has(r)) { seen.add(r); st.push(r); }
  }
  return [...seen].sort((a, b) => a - b);
}

export function move(nfa, set, c) {
  const out = new Set();
  for (const q of set) for (const r of nfa.trans[q][c] ?? []) out.add(r);
  return closure(nfa, [...out]);
}

export function nfaAccepts(nfa, w) {
  let cur = closure(nfa, [nfa.start]);
  for (const c of w) {
    cur = move(nfa, cur, c);
    if (!cur.length) return false;
  }
  return cur.some(q => nfa.accept.has(q));
}

const reach = (starts, next) => {
  const seen = new Set(starts), st = [...starts];
  while (st.length) for (const r of next(st.pop())) if (!seen.has(r)) { seen.add(r); st.push(r); }
  return seen;
};

// Entfernt Zustände, die nicht vom Start erreichbar oder nicht zu einem akzeptierenden Zustand führen.
// Der Startzustand bleibt immer erhalten (leere Sprache = ein Zustand ohne Übergänge).
export function trimNfa(nfa) {
  const n = nfa.trans.length;
  const fwd = reach([nfa.start], q => Object.values(nfa.trans[q]).flat());
  const pred = Array.from({ length: n }, () => []);
  nfa.trans.forEach((m, p) => Object.values(m).flat().forEach(q => pred[q].push(p)));
  const back = reach([...nfa.accept], q => pred[q]);
  const keep = [...Array(n).keys()].filter(q => (fwd.has(q) && back.has(q)) || q === nfa.start);
  const id = new Map(keep.map((q, i) => [q, i]));
  const trans = keep.map(q => {
    const o = {};
    for (const [c, ts] of Object.entries(nfa.trans[q])) {
      const t = ts.filter(x => id.has(x)).map(x => id.get(x));
      if (t.length) o[c] = t;
    }
    return o;
  });
  return {
    trans, start: id.get(nfa.start),
    accept: new Set([...nfa.accept].filter(q => id.has(q)).map(q => id.get(q))),
    names: nfa.names && keep.map(q => nfa.names[q]),
  };
}

// ε-Übergänge entfernen (gleiche Zustandsmenge): δ'(p,c) = ∪ δ(q,c) über q ∈ ε-Hülle(p).
export function removeEpsilon(nfa) {
  const trans = nfa.trans.map(() => ({}));
  const accept = new Set();
  nfa.trans.forEach((_, p) => {
    const cl = closure(nfa, [p]);
    if (cl.some(q => nfa.accept.has(q))) accept.add(p);
    for (const q of cl) for (const [c, ts] of Object.entries(nfa.trans[q])) {
      if (c === EPS) continue;
      const out = (trans[p][c] ??= []);
      for (const t of ts) if (!out.includes(t)) out.push(t);
    }
  });
  return { trans, start: nfa.start, accept, names: nfa.names };
}

// Zustände in Breitensuche-Reihenfolge ab dem Start nach q0, q1, ... umbenennen.
export function renameBfs(nfa, alphabet = []) {
  const order = [nfa.start], id = new Map([[nfa.start, 0]]);
  for (let i = 0; i < order.length; i++) {
    const m = nfa.trans[order[i]];
    const syms = [...alphabet, ...Object.keys(m).filter(c => !alphabet.includes(c)).sort()];
    for (const c of syms) for (const t of [...(m[c] ?? [])].sort((a, b) => a - b)) {
      if (!id.has(t)) { id.set(t, order.length); order.push(t); }
    }
  }
  const trans = order.map(q => {
    const o = {};
    for (const [c, ts] of Object.entries(nfa.trans[q])) o[c] = ts.map(t => id.get(t)).sort((a, b) => a - b);
    return o;
  });
  return {
    trans, start: 0,
    accept: new Set([...nfa.accept].filter(q => id.has(q)).map(q => id.get(q))),
    names: order.map((_, i) => `q${i}`),
  };
}

// Kompakte, lesbare Normalform: ohne ε, ohne Totes, nur nützliche Zustände, q0 = Start.
export const normalizeNfa = (nfa, alphabet) => renameBfs(trimNfa(removeEpsilon(nfa)), alphabet);

export const isNondeterministic = nfa =>
  nfa.trans.some(m => Object.entries(m).some(([c, ts]) => c === EPS || ts.length > 1));
