import test from 'node:test';
import assert from 'node:assert/strict';
import { AB } from './helpers.js';
import { parseRegex } from '../parse/regex.js';
import { parseGrammar } from '../parse/grammar.js';
import { parseAutomaton } from '../parse/automaton.js';
import { ParseError } from '../parse/common.js';

const bad = (f, re) => assert.throws(f, e => e instanceof ParseError && re.test(e.message), String(re));

test('Regex-Parser: Fehler mit Position', () => {
  bad(() => parseRegex('a(b', { alphabet: AB }), /Klammer an Position 2/);
  bad(() => parseRegex('ab)', { alphabet: AB }), /Position 3.*ohne öffnende/);
  bad(() => parseRegex('*a', { alphabet: AB }), /Position 1.*Operator/);
  bad(() => parseRegex('ac', { alphabet: AB }), /Position 2.*„c“/);
  bad(() => parseRegex('   ', { alphabet: AB }), /regulären Ausdruck/);
  assert.equal(parseRegex(' a | eps ', { alphabet: AB }).t, 'alt');
});

test('Grammatik-Parser: Formate und Fehler', () => {
  assert.deepEqual(parseGrammar('S → aA; A -> b | eps |', { alphabet: AB }), { S: [['a', 'A']], A: [['b'], [], []] });
  assert.deepEqual(parseGrammar('S -> aS\nS -> ε', { alphabet: AB }), { S: [['a', 'S'], []] });
  bad(() => parseGrammar('A -> a', { alphabet: AB }), /Startsymbol/);
  bad(() => parseGrammar('S -> aB', { alphabet: AB }), /Variable B/);
  bad(() => parseGrammar('S -> c', { alphabet: AB }), /Alphabet/);
  bad(() => parseGrammar('S a', { alphabet: AB }), /Zeile 1.*keine Regel/);
  bad(() => parseGrammar('ab -> a', { alphabet: AB }), /linke Seite/);
  bad(() => parseGrammar('S -> aSb', { alphabet: AB, rightLinear: true }), /rechtslinear/);
  assert.doesNotThrow(() => parseGrammar('S -> aSb | ε', { alphabet: AB }));
});

test('Automaten-Parser: alle Schreibweisen', () => {
  const t = 'start: q0\naccept: {q1}\nq0 a -> q1\nq0,b -> q0\nq1 -a-> q1\nδ(q1,b)=q0';
  const d = parseAutomaton(t, { alphabet: AB, deterministic: true });
  assert.deepEqual(d.names, ['q0', 'q1']);
  assert.deepEqual(d.delta, [[1, 0], [1, 0]]);
  assert.deepEqual([...d.accept], [1]);
  const n = parseAutomaton('start: s\naccept: t\ns a -> s, t\nt ε -> s', { alphabet: AB });
  assert.deepEqual(n.trans[0], { a: [0, 1] });
  assert.deepEqual(n.trans[1], { '': [0] });
});

test('Automaten-Parser: DEA-Fehler', () => {
  const A = { alphabet: AB, deterministic: true };
  bad(() => parseAutomaton('q0 a -> q1', A), /Startzustand/);
  bad(() => parseAutomaton('start: q0\nq0 a -> q1, q2', A), /Zeile 2.*genau einen Zielzustand/);
  bad(() => parseAutomaton('start: q0\nq0 a -> q1\nq0 a -> q2', A), /zwei verschiedene Ziele/);
  bad(() => parseAutomaton('start: q0\nq0 ε -> q1', A), /keine ε/);
  bad(() => parseAutomaton('start: q0\nq0 c -> q1', A), /Symbol „c“/);
  bad(() => parseAutomaton('start: q0\nblabla', A), /nicht verständlich/);
  bad(() => parseAutomaton('start: q0, q1', A), /genau einen Startzustand/);
  assert.doesNotThrow(() => parseAutomaton('start: q0\nq0 a -> q1\nq0 a -> q1', A));
});
