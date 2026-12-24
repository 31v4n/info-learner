// Eine Sprachinstanz: Darstellung + Wert + Alphabet. Alles, was Aufgaben über die Sprache wissen
// müssen (Wortproblem, NFA, Beispielwörter), läuft über dieses Objekt, nie über die Darstellung direkt.
import { nfaAccepts } from '../theory/nfa.js';
import { enumerate } from '../theory/words.js';

export const CLASSIFY_LEN = 6;

export function makeLang(repr, value, alphabet) {
  const ctx = { alphabet };
  let nfa, cls;
  const lang = {
    repr, value, alphabet,
    title: repr.title(value),
    render: el => repr.render(el, value, ctx),
    // NFA, falls die Sprache regulär darstellbar ist (sonst null)
    nfa() {
      if (nfa === undefined) nfa = repr.toNfa ? (repr.toNfa(value, ctx) ?? null) : null;
      return nfa;
    },
    accepts(w) {
      const n = lang.nfa();
      return n ? nfaAccepts(n, w) : repr.accepts(value, w, ctx);
    },
    // alle Wörter bis CLASSIFY_LEN, nach Zugehörigkeit sortiert
    classified() {
      if (!cls) {
        cls = { members: [], nonMembers: [] };
        for (const w of enumerate(alphabet, CLASSIFY_LEN)) (lang.accepts(w) ? cls.members : cls.nonMembers).push(w);
      }
      return cls;
    },
    isInteresting() {
      const c = lang.classified();
      return c.members.length > 0 && c.nonMembers.length > 0;
    },
  };
  return lang;
}
