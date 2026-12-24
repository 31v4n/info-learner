// DEA minimieren: Der Nutzer gibt einen minimalen DEA für dieselbe Sprache an.
import { reprs } from '../core/registry.js';
import { makeLang } from '../core/lang.js';
import { compareLangs } from '../theory/compare.js';
import { analyzeMinimality, minimizeDfa } from '../theory/dfa.js';
import { verdict } from '../core/feedback.js';
import { ParseError } from '../parse/common.js';
import { registerAnswerTask } from '../ui/answer.js';

export function evaluateMinimal(lang, text) {
  const dfa = reprs.get('dfa');
  let value;
  try { value = dfa.parse(text, { alphabet: lang.alphabet }); }
  catch (e) { if (e instanceof ParseError) return { ok: false, message: '⚠ ' + e.message }; throw e; }
  const v = verdict(compareLangs(lang, makeLang(dfa, value, lang.alphabet)), dfa);
  if (!v.ok) return v;
  const a = analyzeMinimality(value);
  if (a.minimal) return { ok: true, message: `✓ Richtig: Der DEA erkennt die Sprache und ist minimal (${a.min} Zustände).` };
  return {
    ok: false,
    message: a.unreachable.length
      ? `✗ Die Sprache stimmt, aber der DEA ist nicht minimal: ${a.unreachable.join(', ')} ist vom Start aus nicht erreichbar.`
      : `✗ Die Sprache stimmt, aber der DEA ist nicht minimal: Er hat ${a.reachable} Zustände, es geht mit ${a.min}. Es gibt äquivalente Zustände, die sich verschmelzen lassen.`,
  };
}

registerAnswerTask({
  id: 'minimize',
  label: 'DEA minimieren',
  weight: 3,
  applies: lang => lang.repr.id === 'dfa' && !analyzeMinimality(lang.value).minimal,
  build: lang => ({ lang }),
  prompt: () => 'Gib einen minimalen DEA an, der dieselbe Sprache erkennt.',
  target: () => reprs.get('dfa'),
  evaluate: ({ lang }, text) => evaluateMinimal(lang, text),
  solve: ({ lang }) => minimizeDfa(lang.value),
});
