import { registerRepr } from '../core/registry.js';
import { nameOf } from '../theory/nfa.js';
import { dfaToNfa, nfaToDfa, minimizeDfa, trimDfa } from '../theory/dfa.js';
import { randomDfa } from '../theory/random.js';
import { parseAutomaton } from '../parse/automaton.js';
import { renderAutomaton } from './render.js';

// Verdoppelt einen Zustand t: Kopie hat dieselbe Zeile und Akzeptanz; eingehende Kanten zu t
// gehen zufällig an t oder an die Kopie. Die Sprache bleibt gleich, der DEA ist nicht mehr minimal.
function withTwin(d, rng) {
  for (let t = 0; t < 200; t++) {
    const orig = rng.int(d.n), twin = d.n;
    const delta = d.delta.map(row => row.map(x => (x === orig && rng.chance(0.5) ? twin : x)));
    delta.push([...d.delta[orig]].map(x => (x === orig && rng.chance(0.5) ? twin : x)));
    const accept = new Set(d.accept);
    if (d.accept.has(orig)) accept.add(twin);
    const out = { ...d, n: d.n + 1, delta, accept, names: [...d.names, `q${d.n}`] };
    if (trimDfa(out).n === out.n) return out;
  }
  return d;
}

export function formatDfa(d) {
  const lines = [`start: ${nameOf(d, d.start)}`, `accept: ${[...d.accept].map(q => nameOf(d, q)).join(', ')}`];
  d.delta.forEach((row, p) => row.forEach((t, k) => {
    if (t >= 0) lines.push(`${nameOf(d, p)} ${d.alphabet[k]} -> ${nameOf(d, t)}`);
  }));
  return lines.join('\n');
}

registerRepr({
  id: 'dfa',
  label: 'DEA',
  title: () => 'Deterministischer endlicher Automat (DEA)',
  render: (el, v, { alphabet }) => renderAutomaton(el, dfaToNfa(v), alphabet, true),
  generate(level, rng, alphabet) {
    const n = Math.min(2 + level, 5);
    // Ab Stufe 2 oft ein Zustand doppelt vorhanden (äquivalente Zwillinge) -> echte Minimierungsaufgaben
    return level >= 2 && rng.chance(0.6) ? withTwin(randomDfa(rng, alphabet, n - 1), rng) : randomDfa(rng, alphabet, n);
  },
  toNfa: v => dfaToNfa(v),
  fromNfa: (nfa, { alphabet }) => minimizeDfa(nfaToDfa(nfa, alphabet)),
  parse: (text, { alphabet }) => parseAutomaton(text, { alphabet, deterministic: true }),
  format: formatDfa,
  input: {
    multiline: true, rows: 7,
    placeholder: 'Start: q0\nEndzustände: q0 q1\nq0 a -> q1\nq0 b -> q0\nq1 a -> q1\nq1 b -> q0',
    hint: S => `Zeile „start: …“, Zeile „accept: …“, dann je Übergang eine Zeile „q0 ${S[0]} -> q1“. Fehlende Übergänge führen ins Leere (Wort wird verworfen).`,
  },
  wording: { yes: 'wird von deinem DEA akzeptiert', no: 'wird von deinem DEA nicht akzeptiert' },
});
