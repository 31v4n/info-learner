import { registerRepr } from '../core/registry.js';
import { regexToNfa, nfaToRegex, regexToString } from '../theory/regex.js';
import { normalizeNfa } from '../theory/nfa.js';
import { nfaToDfa, minimizeDfa, dfaToNfa } from '../theory/dfa.js';
import { parseRegex } from '../parse/regex.js';
import { renderText } from './render.js';

const gen = (d, rng, S) => {
  if (d <= 0 || rng.chance(0.28)) return { t: 'lit', c: rng.pick(S) };
  const r = rng.next();
  if (r < 0.35) return { t: 'cat', k: [gen(d - 1, rng, S), gen(d - 1, rng, S)] };
  if (r < 0.55) return { t: 'alt', k: [gen(d - 1, rng, S), gen(d - 1, rng, S)] };
  return { t: r < 0.75 ? 'star' : r < 0.9 ? 'plus' : 'opt', k: [gen(d - 1, rng, S)] };
};

// "(a|a)*", "(a*)*" u. ä. sind keine sinnvollen Aufgaben
const silly = r => {
  if (r.t === 'alt' && new Set(r.k.map(regexToString)).size < r.k.length) return true;
  if (['star', 'plus', 'opt'].includes(r.t) && ['star', 'plus', 'opt'].includes(r.k[0].t)) return true;
  return (r.k ?? []).some(silly);
};

registerRepr({
  id: 'regex',
  label: 'Regulärer Ausdruck',
  title: () => 'Regulärer Ausdruck',
  render: (el, v) => renderText(el, [regexToString(v)]),
  generate(level, rng, alphabet) {
    for (let t = 0; t < 1000; t++) {
      const ast = { t: 'cat', k: Array.from({ length: 2 + rng.int(2) }, () => gen(level, rng, alphabet)) };
      const n = regexToString(ast).length;
      if (n >= 4 && n <= 22 && !silly(ast)) return ast;
    }
    throw new Error('Kein Ausdruck gefunden.');
  },
  toNfa: v => regexToNfa(v),
  // Kürzere von zwei Zustandseliminierungen (aus kompaktem NEA bzw. aus minimalem DEA)
  fromNfa(nfa, { alphabet }) {
    const a = nfaToRegex(normalizeNfa(nfa, alphabet));
    const b = nfaToRegex(normalizeNfa(dfaToNfa(minimizeDfa(nfaToDfa(nfa, alphabet))), alphabet));
    return regexToString(a).length <= regexToString(b).length ? a : b;
  },
  parse: (text, ctx) => parseRegex(text, ctx),
  format: regexToString,
  input: {
    multiline: false,
    placeholder: 'z. B. (ab)*c',
    hint: S => `Erlaubt: ${S.join(', ')}  |  *  +  ?  ( )  ε  ∅`,
  },
  wording: { yes: 'passt auf deinen Ausdruck', no: 'passt nicht auf deinen Ausdruck' },
});
