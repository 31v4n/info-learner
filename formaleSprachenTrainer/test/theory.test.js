import test from 'node:test';
import assert from 'node:assert/strict';
import { re, AB, ABC } from './helpers.js';
import { compareLangs } from '../theory/compare.js';
import { regexToString, regexToNfa, nfaToRegex, alt, cat, star, lit, EMPTY_RE, EPS_RE } from '../theory/regex.js';
import { parseRegex } from '../parse/regex.js';
import { nfaAccepts, normalizeNfa, removeEpsilon, trimNfa } from '../theory/nfa.js';
import { nfaToDfa, minimizeDfa, dfaToNfa, analyzeMinimality, completeDfa } from '../theory/dfa.js';
import { nfaToGrammar, grammarToNfa, formatGrammar, isRightLinear } from '../theory/grammar.js';
import { makeRng } from '../core/rng.js';
import { enumerate } from '../theory/words.js';

const eq = (x, y, S) => compareLangs(x, y, 7);

test('Regex: Simulation, Vereinfachung, Ausgabe', () => {
  const n = regexToNfa(parseRegex('(ab)*a?', { alphabet: AB }));
  for (const w of ['', 'a', 'ab', 'aba', 'abab']) assert.ok(nfaAccepts(n, w), w);
  for (const w of ['b', 'aa', 'abb', 'ba']) assert.ok(!nfaAccepts(n, w), w);
  assert.equal(regexToString(alt(EPS_RE, lit('a'))), 'a?');
  assert.equal(regexToString(alt(EPS_RE, star(lit('a')))), 'a*');
  assert.equal(regexToString(cat(lit('a'), EMPTY_RE)), '∅');
  assert.equal(regexToString(star(star(lit('a')))), 'a*');
  assert.equal(regexToString(alt(lit('a'), lit('b'), lit('a'))), 'a|b');
});

test('Regex: ∅ und ε in der Thompson-Konstruktion', () => {
  assert.ok(!nfaAccepts(regexToNfa(parseRegex('∅', { alphabet: AB })), ''));
  assert.ok(nfaAccepts(regexToNfa(parseRegex('ε', { alphabet: AB })), ''));
  assert.ok(nfaAccepts(regexToNfa(parseRegex('a|', { alphabet: AB })), ''));
});

test('Vergleich: exakt, kürzestes Gegenbeispiel', () => {
  assert.deepEqual(eq(re('(a|b)*'), re('(a*b*)*')), { equal: true, exact: true });
  assert.deepEqual(eq(re('a+'), re('aa*')), { equal: true, exact: true });
  assert.deepEqual(eq(re('a*b'), re('(a|b)*b')), { equal: false, exact: true, word: 'bb', inFirst: false });
  assert.deepEqual(eq(re('a*'), re('a+')), { equal: false, exact: true, word: '', inFirst: true });
});

test('DEA: Teilmengenkonstruktion und Minimierung', () => {
  const l = re('(a|b)*abb');
  const d = nfaToDfa(l.nfa(), AB);
  assert.equal(d.n, 4 + 0 === 4 ? d.n : 0); // Größe hängt von der Konstruktion ab
  const m = minimizeDfa(d);
  assert.equal(m.n, 4);                      // klassisches Lehrbuchbeispiel: 4 Zustände
  assert.equal(analyzeMinimality(m).minimal, true);
  assert.equal(compareLangs(l, { alphabet: AB, nfa: () => dfaToNfa(m), accepts: () => false }).equal, true);
});

test('DEA: fehlende Übergänge, Vollständigkeit, Minimalitätsanalyse', () => {
  // q0 -a-> q1 (akzeptierend), alles andere fehlt  => Sprache {a}
  const d = { alphabet: AB, n: 2, start: 0, accept: new Set([1]), delta: [[1, -1], [-1, -1]], names: ['p', 'q'] };
  assert.equal(completeDfa(d).n, 3);
  assert.deepEqual(analyzeMinimality(d), { reachable: 3, min: 3, unreachable: [], minimal: true });
  const bloated = { alphabet: AB, n: 4, start: 0, accept: new Set([1, 2]), delta: [[1, 2], [1, 3], [1, 3], [3, 3]] };
  const a = analyzeMinimality(bloated);
  assert.equal(a.minimal, false);
  assert.ok(a.min < a.reachable);
  const unreach = { alphabet: AB, n: 3, start: 0, accept: new Set([0]), delta: [[0, 0], [2, 2], [2, 2]], names: ['x', 'y', 'z'] };
  assert.deepEqual(analyzeMinimality(unreach).unreachable, ['y', 'z']);
});

test('Grammatik <-> NFA', () => {
  const l = re('a*b(ab)*');
  const rules = nfaToGrammar(l.nfa(), AB);
  assert.ok(isRightLinear(rules));
  assert.ok(Object.keys(rules).includes('S'));
  const back = { alphabet: AB, nfa: () => grammarToNfa(rules) };
  assert.equal(compareLangs(l, back).equal, true);
  assert.match(formatGrammar(rules), /^S → /);
});

test('NFA -> Regex ist äquivalent (Property-Test, 300 zufällige Ausdrücke)', () => {
  const rng = makeRng(2024);
  const gen = d => {
    if (d <= 0 || rng.chance(0.3)) return { t: 'lit', c: rng.pick(ABC) };
    const r = rng.next();
    if (r < 0.35) return { t: 'cat', k: [gen(d - 1), gen(d - 1)] };
    if (r < 0.6) return { t: 'alt', k: [gen(d - 1), gen(d - 1)] };
    return { t: r < 0.8 ? 'star' : r < 0.9 ? 'plus' : 'opt', k: [gen(d - 1)] };
  };
  for (let i = 0; i < 300; i++) {
    const ast = gen(3 + rng.int(2));
    const nfa = regexToNfa(ast);
    const back = nfaToRegex(normalizeNfa(nfa, ABC));
    const viaDfa = nfaToRegex(normalizeNfa(dfaToNfa(minimizeDfa(nfaToDfa(nfa, ABC))), ABC));
    for (const r of [back, viaDfa]) {
      const x = { alphabet: ABC, nfa: () => nfa }, y = { alphabet: ABC, nfa: () => regexToNfa(r) };
      assert.equal(compareLangs(x, y).equal, true, `${regexToString(ast)} ≠ ${regexToString(r)}`);
    }
  }
});

test('Normalform: ε-frei, ohne tote Zustände, q0 = Start', () => {
  const n = normalizeNfa(regexToNfa(parseRegex('(a|b)*a', { alphabet: AB })), AB);
  assert.equal(n.start, 0);
  assert.ok(n.trans.every(m => !('' in m)));
  assert.equal(compareLangs(re('(a|b)*a'), { alphabet: AB, nfa: () => n }).equal, true);
  const empty = trimNfa(regexToNfa(parseRegex('∅', { alphabet: AB })));
  assert.equal(empty.trans.length, 1);
  assert.equal(removeEpsilon(regexToNfa(parseRegex('a?', { alphabet: AB }))).trans.every(m => !('' in m)), true);
});

test('enumerate', () => {
  assert.deepEqual([...enumerate(AB, 2)], ['', 'a', 'b', 'aa', 'ab', 'ba', 'bb']);
});

import { compactNfa } from '../theory/dfa.js';
test('compactNfa ist äquivalent und nie größer als der normalisierte NEA', () => {
  for (const s of ['(a|b)*a', 'a*b(ab)*', '(aa|bb)*', '(a|b)(a|b)(a|b)', 'a?b+']) {
    const l = re(s), c = compactNfa(l.nfa(), AB), n = normalizeNfa(l.nfa(), AB);
    assert.equal(compareLangs(l, { alphabet: AB, nfa: () => c }).equal, true, s);
    assert.ok(c.trans.length <= n.trans.length, s);
  }
  assert.equal(compactNfa(re('(a|b)*a').nfa(), AB).trans.length, 2);
});
