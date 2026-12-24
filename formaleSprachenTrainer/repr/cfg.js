import { registerRepr } from '../core/registry.js';
import { formatGrammar, grammarToNfa, isRightLinear, nfaToGrammar, nullableVars, recognize } from '../theory/grammar.js';
import { compactNfa } from '../theory/dfa.js';
import { parseGrammar } from '../parse/grammar.js';
import { renderText } from './render.js';

// x, y, z = Platzhalter für Terminale. Bei Alternativen mit Rekursion steht die terminierende zuerst.
const TEMPLATES = [
  { min: 1, text: 'S→xSy|ε' },
  { min: 1, text: 'S→ε|xS|yS' },            // regulär
  { min: 2, text: 'S→x|y|ε|xSx|ySy' },
  { min: 2, text: 'S→ε|SS|xSy' },
  { min: 3, text: 'S→AB;A→ε|xAy;B→ε|yBz' },
];
const parseTemplate = text => {
  const rules = {};
  for (const part of text.split(';')) {
    const [L, R] = part.split('→');
    rules[L] = R.split('|').map(a => (a === 'ε' ? [] : [...a]));
  }
  return rules;
};

const nullCache = new WeakMap();

registerRepr({
  id: 'cfg',
  label: 'Kontextfreie Grammatik',
  title: () => 'Kontextfreie Grammatik (Startsymbol S)',
  render: (el, v) => renderText(el, formatGrammar(v).split('\n')),
  generate(level, rng, alphabet) {
    const tpl = rng.pick(TEMPLATES.filter(t => t.min <= level && (!t.text.includes('z') || alphabet.length >= 3)));
    const letters = rng.shuffle(alphabet);
    const map = { x: letters[0], y: letters[1], z: letters[2] };
    return parseTemplate([...tpl.text].map(ch => map[ch] ?? ch).join(''));
  },
  // regulär (rechtslinear) -> NFA, sonst null: dann entscheidet der Earley-Erkenner
  toNfa: v => (isRightLinear(v) ? grammarToNfa(v) : null),
  accepts(v, w) {
    if (!nullCache.has(v)) nullCache.set(v, nullableVars(v));
    return recognize(v, nullCache.get(v), w);
  },
  fromNfa: (nfa, { alphabet }) => nfaToGrammar(compactNfa(nfa, alphabet), alphabet),
  parse: (text, { alphabet }) => parseGrammar(text, { alphabet }),
  format: formatGrammar,
  subsumes: ['rlg'],
  input: {
    multiline: true, rows: 5,
    placeholder: 'S -> aSb | ε',
    hint: 'Eine Regel pro Zeile, Alternativen mit |, leeres Wort ε, Startsymbol S. Rechtslineare Eingaben werden exakt geprüft, andere nur bis Länge 7.',
  },
  wording: { yes: 'wird von deiner Grammatik erzeugt', no: 'wird von deiner Grammatik nicht erzeugt' },
});
