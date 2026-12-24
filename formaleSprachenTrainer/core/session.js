// Wählt Sprachform, erzeugt eine interessante Sprache und eine passende Aufgabe.
import { reprs, tasks } from './registry.js';
import { makeRng } from './rng.js';
import { makeLang } from './lang.js';

const SIGMA = ['a', 'b', 'c'];

// Aufgaben können mit `weight` (Standard 1) häufiger oder seltener gezogen werden.
function weightedPick(items, rng) {
  const total = items.reduce((s, t) => s + (t.weight ?? 1), 0);
  let x = rng.next() * total;
  for (const t of items) { x -= t.weight ?? 1; if (x < 0) return t; }
  return items[items.length - 1];
}

// opts: { kind: Darstellungs-id | 'any', level: 1..3, seed, task: Aufgaben-id | 'any', target: Darstellungs-id | 'any' }
export function nextTask({ kind = 'any', level = 1, seed, task: taskId = 'any', target = 'any' }) {
  const rng = makeRng(seed);
  const lvl = Math.max(1, Math.min(3, level | 0 || 1));
  const alphabet = SIGMA.slice(0, lvl >= 3 ? 3 : 2);
  const opts = { target };
  const pool = kind === 'any' ? [...reprs.values()] : [reprs.get(kind)].filter(Boolean);
  if (!pool.length) throw new Error(`Unbekannte Sprachform: ${kind}`);

  for (let attempt = 0; attempt < 300; attempt++) {
    const repr = rng.pick(pool);
    let lang;
    try { lang = makeLang(repr, repr.generate(lvl, rng, alphabet), alphabet); } catch { continue; }
    if (!lang.isInteresting()) continue;
    const cands = [...tasks.values()].filter(t => (taskId === 'any' || t.id === taskId) && t.applies(lang, opts));
    if (!cands.length) continue;
    const task = weightedPick(cands, rng);
    const inst = task.build(lang, rng, opts);
    if (inst) return { lang, task, inst };
  }
  const combo = `kind=${kind}, level=${lvl}, task=${taskId}, target=${target}, seed=${seed ?? 'default'}`;
  throw new Error(`Für diese Kombination (${combo}) gibt es keine Aufgabentypen.`);
}