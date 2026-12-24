import test from 'node:test';
import assert from 'node:assert/strict';
import { reprs, tasks, AB, ABC } from './helpers.js';
import { nextTask } from '../core/session.js';
import { makeLang } from '../core/lang.js';
import { makeRng } from '../core/rng.js';
import { compareLangs } from '../theory/compare.js';
import { drawWords } from '../core/words.js';
import { evaluateAnswer } from '../tasks/convert.js';

const REGISTERED = ['regex', 'dfa', 'nfa', 'rlg', 'cfg'];

test('alle Darstellungen registriert', () => {
  assert.deepEqual([...reprs.keys()].sort(), [...REGISTERED].sort());
  assert.deepEqual([...tasks.keys()].sort(), ['convert', 'membership', 'minimize']);
});

test('Round-Trip: format -> parse ergibt dieselbe Sprache (alle Zielformen, viele Seeds)', () => {
  for (const repr of reprs.values()) {
    if (!repr.format) continue;
    for (let seed = 1; seed <= 60; seed++) {
      const rng = makeRng(seed), S = seed % 2 ? AB : ABC, level = 1 + (seed % 3);
      const v = repr.generate(level, rng, S);
      const text = repr.format(v);
      const v2 = repr.parse(text, { alphabet: S });
      const cmp = compareLangs(makeLang(repr, v, S), makeLang(repr, v2, S));
      assert.ok(cmp.equal, `${repr.id} Seed ${seed}:\n${text}`);
    }
  }
});

test('Konvertierung: jede Quelle -> jedes Ziel, Ergebnis ist äquivalent (Nabe NFA)', () => {
  for (const src of reprs.values()) for (const tgt of reprs.values()) {
    if (!tgt.fromNfa || src.id === tgt.id) continue;
    for (let seed = 1; seed <= 25; seed++) {
      const S = seed % 2 ? AB : ABC, rng = makeRng(seed * 7);
      const lang = makeLang(src, src.generate(1 + (seed % 3), rng, S), S);
      if (!lang.nfa()) continue;
      const out = tgt.fromNfa(lang.nfa(), { alphabet: S });
      const viaText = tgt.parse(tgt.format(out), { alphabet: S });
      const cmp = compareLangs(lang, makeLang(tgt, viaText, S));
      assert.ok(cmp.equal && cmp.exact, `${src.id}→${tgt.id} Seed ${seed}`);
    }
  }
});

test('Ende-zu-Ende: Aufgaben über viele Seeds, Musterlösung besteht die eigene Prüfung', () => {
  const seen = { membership: 0, convert: 0, minimize: 0 };
  const pairs = new Set();
  for (let seed = 1; seed <= 600; seed++) {
    const level = 1 + (seed % 3);
    const { lang, task, inst } = nextTask({ kind: 'any', level, seed });
    seen[task.id]++;
    assert.ok(lang.title && typeof lang.render === 'function');
    if (task.id === 'membership') {
      assert.ok(inst.items.length >= 2);
      for (const { w, truth } of inst.items) assert.equal(lang.accepts(w), truth);
    } else {
      const target = task.target(inst);
      pairs.add(`${lang.repr.id}→${target.id}`);
      const text = target.format(task.solve(inst));
      const r = task.evaluate(inst, text);
      assert.ok(r.ok, `${task.id} Seed ${seed}: ${r.message}\n${text}`);
    }
  }
  for (const k of Object.keys(seen)) assert.ok(seen[k] > 12, `${k} zu selten: ${seen[k]}`);
  assert.ok(pairs.size >= 15, `nur ${pairs.size} Konvertierungspaare: ${[...pairs]}`);
});

test('Falsche Antworten werden mit kürzestem Gegenbeispiel abgelehnt', () => {
  let checked = 0;
  for (let seed = 1; seed <= 200 && checked < 40; seed++) {
    const { lang, task, inst } = nextTask({ kind: 'any', level: 2, seed, task: 'convert' });
    const target = task.target(inst);
    // Absichtlich falsch: Sprache des Nutzers = Komplement-ähnlich, wir nehmen eine fixe Gegenprobe
    const wrong = { regex: 'ε', dfa: 'start: q0\naccept: q0', nfa: 'start: q0\naccept: q0', rlg: 'S -> ε', cfg: 'S -> ε' }[target.id];
    const r = task.evaluate(inst, wrong);
    const only = lang.classified().members.some(w => w !== '') ;
    if (only) { assert.equal(r.ok, false, `${target.id}: ${r.message}`); assert.match(r.message, /✗/); checked++; }
  }
  assert.ok(checked >= 20);
});

test('Eingabefehler liefern ⚠ statt Absturz', () => {
  const { lang, task, inst } = nextTask({ kind: 'regex', level: 1, seed: 5, task: 'convert', target: 'dfa' });
  assert.equal(task.target(inst).id, 'dfa');
  assert.match(task.evaluate(inst, 'Quatsch').message, /^⚠/);
  assert.match(task.evaluate(inst, '').message, /^⚠/);
});

test('Minimieren: nicht minimaler DEA wird erkannt, minimaler akzeptiert', () => {
  const { lang, task, inst } = nextTask({ kind: 'dfa', level: 3, seed: 11, task: 'minimize' });
  const dfa = reprs.get('dfa');
  const self = dfa.format(lang.value);               // die Aufgabe selbst ist nicht minimal
  const r1 = task.evaluate(inst, self);
  assert.equal(r1.ok, false);
  assert.match(r1.message, /nicht minimal/);
  assert.ok(task.evaluate(inst, dfa.format(task.solve(inst))).ok);
});

test('Zielform erzwingen, nicht erlaubte Kombination wird übersprungen', () => {
  for (let seed = 1; seed <= 40; seed++) {
    const { lang, task, inst } = nextTask({ kind: 'any', level: 2, seed, task: 'convert', target: 'regex' });
    assert.equal(task.target(inst).id, 'regex');
    assert.notEqual(lang.repr.id, 'regex');
  }
  // DEA -> NEA ist trivial und wird nie gestellt, rlg -> cfg ebenfalls
  for (let seed = 1; seed <= 80; seed++) {
    const { lang, task, inst } = nextTask({ kind: 'dfa', level: 2, seed, task: 'convert' });
    assert.notEqual(task.target(inst).id, 'nfa');
  }
});

test('Nicht reguläre Sprachen: nur Wortproblem; Antwort als CFG wird bis Länge 7 geprüft', () => {
  const cfg = reprs.get('cfg');
  let found = 0;
  for (let seed = 1; seed <= 100; seed++) {
    const rng = makeRng(seed);
    const lang = makeLang(cfg, cfg.generate(2, rng, AB), AB);
    if (lang.nfa()) continue;
    found++;
    assert.ok(drawWords(lang, makeRng(1)) === null || drawWords(lang, makeRng(1)).length >= 2);
    const ctx = { alphabet: AB };
    const self = makeLang(cfg, cfg.parse(cfg.format(lang.value), ctx), AB);
    const c = compareLangs(lang, self);
    assert.deepEqual([c.equal, c.exact], [true, false]);
  }
  assert.ok(found > 5);
  // regex-Sprache a* mit nicht rechtslinearer Grammatik: Näherung
  const lang = makeLang(reprs.get('regex'), reprs.get('regex').parse('a*', { alphabet: AB }), AB);
  const ok = evaluateAnswer(lang, cfg, 'S -> SS | a | ε');
  assert.equal(ok.ok, true); assert.match(ok.message, /kein Beweis/);
  assert.equal(evaluateAnswer(lang, cfg, 'S -> aSb | ε').ok, false);
});

test('Gleicher Seed, gleiche Aufgabe', () => {
  const a = nextTask({ kind: 'any', level: 2, seed: 99 }), b = nextTask({ kind: 'any', level: 2, seed: 99 });
  assert.equal(a.lang.title, b.lang.title);
  assert.equal(a.task.id, b.task.id);
  assert.equal(a.lang.repr.format?.(a.lang.value), b.lang.repr.format?.(b.lang.value));
});
