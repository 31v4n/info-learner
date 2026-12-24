// Automaten-Tabelle (DEA und NEA):
//   start: q0
//   accept: q1, q2
//   q0 a -> q1        (auch:  q0,a -> q1   q0 -a-> q1   δ(q0,a)=q1   NEA: q0 a -> q1, q2   ε-Übergang: q0 ε -> q1)
// deterministic=true liefert ein DFA-Objekt (theory/dfa.js), sonst ein NFA-Objekt (theory/nfa.js).
import { fail } from './common.js';
import { EPS } from '../theory/nfa.js';

const list = s => s.replace(/[{}()]/g, ' ').split(/[\s,;]+/).filter(x => x && x !== '-' && x !== '∅');
const STATE = /^\w+$/;

export function parseAutomaton(text, { alphabet, deterministic = false }) {
  let start = null;
  const accepting = [], edges = [];
  text.replace(/→/g, '->').split('\n').forEach((raw, li) => {
    const line = raw.trim();
    if (!line || line.startsWith('#')) return;
    const where = `Zeile ${li + 1}`;
    let m;
    if ((m = line.match(/^(?:start|startzustand)\s*[:=]\s*(.*)$/i))) {
      const ids = list(m[1]);
      if (ids.length !== 1) fail(`${where}: Es muss genau einen Startzustand geben (z. B. „start: q0“).`);
      start = ids[0];
      return;
    }
    if ((m = line.match(/^(?:accept|akzeptierend|final|ende?|endzust[aä]nde?)\s*[:=]\s*(.*)$/i))) {
      accepting.push(...list(m[1]));
      return;
    }
    m = line.match(/^(\w+)\s*-+\s*(\S+?)\s*-+>\s*(.+)$/)
      || line.match(/^(?:δ|delta|d)\s*\(\s*(\w+)\s*,\s*(\S+?)\s*\)\s*(?:=|->)\s*(.+)$/i)
      || line.match(/^(\w+)\s*[,\s]\s*(\S+?)\s*(?:->|=)\s*(.+)$/);
    if (!m) fail(`${where}: „${line}“ ist nicht verständlich. Bitte nutze das Format: „q0 a -> q1“, „Startzustand: q0“ oder „Endzustände: q1, q2“.`);
    const p = m[1];
    const sym = /^(ε|eps|λ)$/i.test(m[2]) ? EPS : m[2];
    const targets = list(m[3]);
    if (!targets.length) fail(`${where}: Dein Übergang hat kein Zielzustand!`);
    if (sym === EPS) {
      if (deterministic) fail(`${where}: In einem DEA gibt es keine ε-Übergänge.`);
    } else if (!alphabet.includes(sym)) {
      fail(`${where}: Das Symbol „${sym}“ gehört nicht zum Alphabet {${alphabet.join(', ')}}.`);
    }
    if (deterministic && targets.length > 1) {
      fail(`${where}: Ein DEA hat für (${p}, ${sym}) genau einen Zielzustand, du hast aber ${targets.length} angegeben.`);
    }
    for (const t of targets) edges.push({ p, c: sym, q: t, where });
  });

  if (start === null) fail('Es fehlt der Startzustand. Schreibe z. B. „start: q0“ in eine eigene Zeile.');
  const names = [];
  const id = n => {
    if (!STATE.test(n)) fail(`„${n}“ ist kein gültiger Zustandsname. Bitte nutze nur Buchstaben, Ziffern oder einen Unterstrich.`);
    let i = names.indexOf(n);
    if (i < 0) { i = names.length; names.push(n); }
    return i;
  };
  const s0 = id(start);
  const E = edges.map(e => ({ ...e, p: id(e.p), q: id(e.q) }));
  const acc = new Set(accepting.map(id));
  const n = names.length;

  if (deterministic) {
    const delta = Array.from({ length: n }, () => alphabet.map(() => -1));
    for (const e of E) {
      const k = alphabet.indexOf(e.c);
      if (delta[e.p][k] !== -1 && delta[e.p][k] !== e.q) {
        fail(`${e.where}: Für (${names[e.p]}, ${e.c}) gibt es zwei verschiedene Ziele. Das wäre kein DEA.`);
      }
      delta[e.p][k] = e.q;
    }
    return { alphabet, n, start: s0, accept: acc, delta, names };
  }
  const trans = Array.from({ length: n }, () => ({}));
  for (const e of E) {
    const t = (trans[e.p][e.c] ??= []);
    if (!t.includes(e.q)) t.push(e.q);
  }
  return { trans, start: s0, accept: acc, names };
}
