// Konvertierung: Die gezeigte reguläre Sprache soll in eine andere Darstellung übersetzt werden.
// Die Antwort wird semantisch geprüft (gleiche Sprache), nicht Zeichen für Zeichen.
// Musterlösung über die Nabe NFA:  Quelle.toNfa -> Ziel.fromNfa.
import { reprs } from '../core/registry.js';
import { makeLang } from '../core/lang.js';
import { compareLangs } from '../theory/compare.js';
import { verdict } from '../core/feedback.js';
import { ParseError } from '../parse/common.js';
import { registerAnswerTask } from '../ui/answer.js';

const trivial = (src, tgt) => tgt.subsumes?.includes(src.id);
const targetsFor = (lang, wanted) => [...reprs.values()].filter(r =>
  r.fromNfa && r.id !== lang.repr.id && !trivial(lang.repr, r) && (wanted === 'any' || wanted === r.id));

export function evaluateAnswer(lang, target, text) {
  let value;
  try { value = target.parse(text, { alphabet: lang.alphabet }); }
  catch (e) { if (e instanceof ParseError) return { ok: false, message: '⚠ ' + e.message }; throw e; }
  return verdict(compareLangs(lang, makeLang(target, value, lang.alphabet)), target);
}

registerAnswerTask({
  id: 'convert',
  label: 'Konvertieren',
  weight: 2,
  applies: (lang, opts) => !!lang.nfa() && targetsFor(lang, opts.target).length > 0,
  build: (lang, rng, opts) => ({ lang, target: rng.pick(targetsFor(lang, opts.target)) }),
  prompt: ({ lang, target }) => `Konvertiere den/die ${lang.repr.label} in: ${target.label}. Viel Erfolg!`,
  target: inst => inst.target,
  evaluate: (inst, text) => evaluateAnswer(inst.lang, inst.target, text),
  solve: ({ lang, target }) => target.fromNfa(lang.nfa(), { alphabet: lang.alphabet }),
});
