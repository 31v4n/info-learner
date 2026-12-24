import { registerRepr } from '../core/registry.js';
import { formatGrammar, grammarToNfa, nfaToGrammar } from '../theory/grammar.js';
import { randomDfa, randomNfa } from '../theory/random.js';
import { compactNfa, dfaToNfa } from '../theory/dfa.js';
import { parseGrammar } from '../parse/grammar.js';
import { renderText } from './render.js';

registerRepr({
  id: 'rlg',
  label: 'Rechtslineare Grammatik',
  title: () => 'Rechtslineare Grammatik (Startsymbol S)',
  render: (el, v) => renderText(el, formatGrammar(v).split('\n')),
  generate(level, rng, alphabet) {
    const n = level >= 2 ? 3 : 2;
    const nfa = level >= 2 && rng.chance(0.5) ? randomNfa(rng, alphabet, n) : dfaToNfa(randomDfa(rng, alphabet, n));
    return nfaToGrammar(nfa, alphabet);
  },
  toNfa: v => grammarToNfa(v),
  fromNfa: (nfa, { alphabet }) => nfaToGrammar(compactNfa(nfa, alphabet), alphabet),
  parse: (text, { alphabet }) => parseGrammar(text, { alphabet, rightLinear: true }),
  format: formatGrammar,
  input: {
    multiline: true, rows: 5,
    placeholder: 'S -> aS | bA\nA -> bA | ε',
    hint: 'Eine Regel pro Zeile, Alternativen mit |, leeres Wort ε, Startsymbol S. Rechtslinear: Eine Variable steht nur ganz am Ende (A → abB).',
  },
  wording: { yes: 'wird von deiner Grammatik erzeugt', no: 'wird von deiner Grammatik nicht erzeugt' },
});
