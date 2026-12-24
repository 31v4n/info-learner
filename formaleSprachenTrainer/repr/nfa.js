import { registerRepr } from '../core/registry.js';
import { EPS, nameOf } from '../theory/nfa.js';
import { compactNfa } from '../theory/dfa.js';
import { randomNfa } from '../theory/random.js';
import { parseAutomaton } from '../parse/automaton.js';
import { renderAutomaton } from './render.js';

export function formatNfa(n) {
  const lines = [`start: ${nameOf(n, n.start)}`, `accept: ${[...n.accept].map(q => nameOf(n, q)).join(', ')}`];
  n.trans.forEach((m, p) => {
    for (const [c, ts] of Object.entries(m)) lines.push(`${nameOf(n, p)} ${c === EPS ? 'ε' : c} -> ${ts.map(t => nameOf(n, t)).join(', ')}`);
  });
  return lines.join('\n');
}

registerRepr({
  id: 'nfa',
  label: 'NEA',
  title: () => 'Nichtdeterministischer endlicher Automat (NEA)',
  render: (el, v, { alphabet }) => renderAutomaton(el, v, alphabet, false),
  generate: (level, rng, alphabet) => randomNfa(rng, alphabet, Math.min(2 + level, 4), level >= 3),
  toNfa: v => v,
  fromNfa: (nfa, { alphabet }) => compactNfa(nfa, alphabet),
  parse: (text, { alphabet }) => parseAutomaton(text, { alphabet, deterministic: false }),
  format: formatNfa,
  subsumes: ['dfa'],
  input: {
    multiline: true, rows: 7,
    placeholder: 'start: q0\naccept: q2\nq0 a -> q0, q1\nq1 b -> q2\nq2 ε -> q0',
    hint: S => `Wie beim DEA, aber mehrere Ziele („q0 ${S[0]} -> q1, q2“) und ε-Übergänge („q0 ε -> q1“) sind erlaubt.`,
  },
  wording: { yes: 'wird von deinem NEA akzeptiert', no: 'wird von deinem NEA nicht akzeptiert' },
});
