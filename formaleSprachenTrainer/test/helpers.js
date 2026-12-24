import '../repr/regex.js'; import '../repr/dfa.js'; import '../repr/nfa.js'; import '../repr/rlg.js'; import '../repr/cfg.js';
import '../tasks/membership.js'; import '../tasks/convert.js'; import '../tasks/minimize.js';
export { reprs, tasks } from '../core/registry.js';
import { makeLang } from '../core/lang.js';
import { parseRegex } from '../parse/regex.js';
import { regexToNfa } from '../theory/regex.js';
export const AB = ['a', 'b'], ABC = ['a', 'b', 'c'];
// Sprachobjekt direkt aus einer Regex-Zeichenkette (für Tests)
export const re = (s, S = AB) => makeLang({ title: () => '', render() {}, toNfa: v => regexToNfa(v) }, parseRegex(s, { alphabet: S }), S);
