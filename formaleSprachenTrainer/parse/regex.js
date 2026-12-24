// Regulärer Ausdruck:  alt = cat ('|' cat)* ;  cat = rep* ;  rep = atom ('*'|'+'|'?')* ;
// atom = Buchstabe | '(' alt ')' | ε | ∅      (ε auch als "eps", leere Alternative = ε)
import { fail } from './common.js';

export function parseRegex(text, { alphabet }) {
  if (!text.trim()) fail('Bitte gib einen regulären Ausdruck ein.');
  const epsWord = !['e', 'p', 's'].some(c => alphabet.includes(c));
  const toks = [];
  for (let i = 0; i < text.length;) {
    const ch = text[i];
    if (/\s/.test(ch)) { i++; continue; }
    if (epsWord && text.startsWith('eps', i)) { toks.push({ c: 'ε', pos: i + 1 }); i += 3; continue; }
    toks.push({ c: ch === 'λ' ? 'ε' : ch, pos: i + 1 });
    i++;
  }
  let i = 0;
  const peek = () => toks[i]?.c;

  const alt = () => {
    const k = [cat()];
    while (peek() === '|') { i++; k.push(cat()); }
    return k.length === 1 ? k[0] : { t: 'alt', k };
  };
  const cat = () => {
    const k = [];
    while (i < toks.length && peek() !== '|' && peek() !== ')') k.push(rep());
    return k.length === 0 ? { t: 'eps' } : k.length === 1 ? k[0] : { t: 'cat', k };
  };
  const rep = () => {
    let n = atom();
    while (peek() === '*' || peek() === '+' || peek() === '?') {
      n = { t: peek() === '*' ? 'star' : peek() === '+' ? 'plus' : 'opt', k: [n] };
      i++;
    }
    return n;
  };
  const atom = () => {
    const t = toks[i];
    if (!t) fail('Der Ausdruck endet unerwartet.');
    if (t.c === '(') {
      i++;
      const n = alt();
      if (peek() !== ')') fail(`Zur Klammer an Position ${t.pos} fehlt die schließende Klammer.`);
      i++;
      return n;
    }
    i++;
    if (t.c === 'ε') return { t: 'eps' };
    if (t.c === '∅') return { t: 'empty' };
    if ('*+?'.includes(t.c)) fail(`Position ${t.pos}: Der Operator „${t.c}“ braucht etwas davor, worauf er sich bezieht.`);
    if (!alphabet.includes(t.c)) {
      fail(`Position ${t.pos}: „${t.c}“ ist nicht erlaubt (Buchstaben: ${alphabet.join(', ')}; Operatoren: | * + ? ( ) ε ∅).`);
    }
    return { t: 'lit', c: t.c };
  };

  const ast = alt();
  if (i < toks.length) fail(`Position ${toks[i].pos}: Schließende Klammer ohne öffnende.`);
  return ast;
}
