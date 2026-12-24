// Neue Darstellungen oder Aufgaben: Datei anlegen und hier eine Import-Zeile ergänzen.
import './repr/regex.js';
import './repr/dfa.js';
import './repr/nfa.js';
import './repr/rlg.js';
import './repr/cfg.js';
import './tasks/membership.js';
import './tasks/convert.js';
import './tasks/minimize.js';
import { reprs, tasks } from './core/registry.js';
import { nextTask } from './core/session.js';

const $ = s => document.querySelector(s);
const val = (s, d = 'any') => $(s)?.value ?? d;
const stat = { tasks: 0, right: 0, total: 0 };
const newSeed = () => (Math.random() * 2 ** 32) >>> 0;

function renderScore() {
  const tasksEl = $('#tasks');
  const correctEl = $('#correct');
  if (tasksEl && correctEl) {
    tasksEl.textContent = stat.tasks;
    correctEl.textContent = `${stat.right} / ${stat.total}`;
  } else if ($('#score')) {
    $('#score').textContent = `${stat.tasks} Aufgaben · ${stat.right} / ${stat.total} richtig`;
  }
}

$('#kind').innerHTML = '<option value="any">alle Sprachformen</option>' +
  [...reprs.values()].map(k => `<option value="${k.id}">${k.label}</option>`).join('');
// Optionale Auswahlfelder (nur, wenn die Seite sie enthält)
if ($('#taskKind')) $('#taskKind').innerHTML = '<option value="any">alle Aufgaben</option>' +
  [...tasks.values()].map(t => `<option value="${t.id}">${t.label ?? t.id}</option>`).join('');
if ($('#target')) $('#target').innerHTML = '<option value="any">beliebige Zielform</option>' +
  [...reprs.values()].filter(r => r.fromNfa).map(r => `<option value="${r.id}">${r.label}</option>`).join('');

function load(seed) {
  $('#seed').value = seed;
  let res;
  try {
    res = nextTask({ kind: $('#kind').value, level: +$('#level').value, seed, task: val('#taskKind'), target: val('#target') });
  } catch (e) {
    $('#langTitle').textContent = '';
    $('#lang').textContent = '';
    $('#task').textContent = e.message;
    return;
  }
  const { lang, task, inst } = res;
  $('#langTitle').textContent = lang.title;
  lang.render($('#lang'));
  $('#sum').hidden = true; $('#next').hidden = true;
  task.mount($('#task'), inst, (ok, n) => {
    stat.tasks++; stat.right += ok; stat.total += n;
    renderScore();
    $('#sum').textContent = ok === n ? 'Perfekt!' : `${ok} von ${n} richtig.`;
    $('#sum').hidden = false; $('#next').hidden = false;
  });
}

$('#next').onclick = () => load(newSeed());
$('#load').onclick = () => load(+$('#seed').value >>> 0);
for (const s of ['#kind', '#level', '#taskKind', '#target']) if ($(s)) $(s).onchange = () => load(newSeed());
renderScore();
load(newSeed());