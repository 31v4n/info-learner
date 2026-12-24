// Grammatik:  "S -> aS | b | ε"   (Pfeil -> oder →, Regeln per Zeile oder ';', ε / eps / leer = leeres Wort)
import { fail } from './common.js';
import { isVar, nonRightLinearReason } from '../theory/grammar.js';

export function parseGrammar(text, { alphabet, rightLinear = false }) {
  const rules = {};
  let any = false;
  text.replace(/→/g, '->').split('\n').forEach((raw, li) => {
    for (const part of raw.split(';')) {
      const line = part.trim();
      if (!line) continue;
      any = true;
      const where = `Zeile ${li + 1}`;
      const sides = line.split('->');
      if (sides.length !== 2) fail(`${where}: „${line}“ ist keine Regel (erwartet: A -> Alternativen).`);
      const L = sides[0].trim();
      if (!/^[A-Z]$/.test(L)) fail(`${where}: Die linke Seite „${L}“ muss genau eine Variable (Großbuchstabe) sein.`);
      for (const a of sides[1].split('|')) {
        const t = a.replace(/\s+/g, '');
        const alt = t === '' || t === 'ε' || t === 'eps' ? [] : [...t];
        for (const s of alt) {
          if (s === 'ε') fail(`${where}: ε darf nur allein als Alternative stehen.`);
          if (!isVar(s) && !alphabet.includes(s)) {
            fail(`${where}: Das Terminal „${s}“ gehört nicht zum Alphabet {${alphabet.join(', ')}}.`);
          }
        }
        (rules[L] ??= []).push(alt);
      }
    }
  });
  if (!any) fail('Bitte gib eine Grammatik ein.');
  if (!rules.S) fail('Bitte füge zu deiner Grammatik noch eine Regel für das Startsymbol S hinzu.');
  for (const A in rules) for (const alt of rules[A]) for (const s of alt) {
    if (isVar(s) && !rules[s]) fail(`Die Variable ${s} wird benutzt, hat aber keine Regel.`);
  }
  if (rightLinear) {
    const why = nonRightLinearReason(rules);
    if (why) fail(why);
  }
  return rules;
}
