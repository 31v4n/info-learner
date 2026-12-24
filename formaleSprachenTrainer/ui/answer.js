// Gemeinsames Antwort-Widget für alle Aufgaben, bei denen der Nutzer etwas eintippt
// (Prüfen / Aufgeben / Musterlösung). Neue Aufgaben nutzen registerAnswerTask.
import { registerTask } from '../core/registry.js';

export function mountAnswer(el, { prompt, target, alphabet, evaluate, solve, onFinish }) {
  const multi = !!target.input.multiline;
  el.innerHTML = '';
  const q = Object.assign(document.createElement('p'), { className: 'q', textContent: prompt });
  const row = Object.assign(document.createElement('div'), { className: 'row' });
  const field = document.createElement(multi ? 'textarea' : 'input');
  if (multi) { field.rows = target.input.rows ?? 5; field.cols = 44; } else { field.type = 'text'; field.size = 36; }
  field.spellcheck = false;
  field.placeholder = target.input.placeholder ?? '';
  const btns = Object.assign(document.createElement('div'), { className: 'btns' });
  const check = Object.assign(document.createElement('button'), { type: 'button', className: 'check', textContent: 'Prüfen' });
  const give = Object.assign(document.createElement('button'), { type: 'button', className: 'giveup', textContent: 'Aufgeben' });
  btns.append(check, give);
  const fb = Object.assign(document.createElement('div'), { className: 'fb' });
  const sol = Object.assign(document.createElement('div'), { className: 'solution', hidden: true });
  const h = target.input.hint;
  const hint = Object.assign(document.createElement('p'), { className: 'hint', textContent: typeof h === 'function' ? h(alphabet) : (h ?? '') });
  row.append(field, btns, fb, sol, hint);
  el.append(q, row);

  let done = false;
  const finish = ok => {
    done = true;
    [check, give, field].forEach(x => (x.disabled = true));
    onFinish(ok ? 1 : 0, 1);
  };
  const run = () => {
    if (done) return;
    let r;
    try { r = evaluate(field.value); } catch (e) { r = { ok: false, message: '⚠ Interner Fehler: ' + e.message }; }
    fb.textContent = r.message;
    row.classList.toggle('ok', !!r.ok);
    row.classList.toggle('bad', !r.ok);
    if (r.ok) finish(true);
  };
  check.addEventListener('click', run);
  give.addEventListener('click', () => {
    if (done) return;
    fb.textContent = 'Aufgegeben. Eine mögliche Lösung:';
    row.classList.add('bad');
    try { solve(sol); sol.hidden = false; } catch { fb.textContent = 'Aufgegeben.'; }
    finish(false);
  });
  field.addEventListener('keydown', e => {
    if (e.key === 'Enter' && (!multi || e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); }
  });
}

// spec: id, label, applies(lang, opts), build(lang, rng, opts) -> inst ({ lang, ... }),
//       prompt(inst) -> Text,  target(inst) -> Darstellung der Antwort,
//       evaluate(inst, text) -> { ok, message },  solve(inst) -> Wert in der Zieldarstellung
export function registerAnswerTask(spec) {
  registerTask({
    ...spec,
    mount(el, inst, onFinish) {
      const target = spec.target(inst), alphabet = inst.lang.alphabet;
      mountAnswer(el, {
        prompt: spec.prompt(inst), target, alphabet, onFinish,
        evaluate: text => spec.evaluate(inst, text),
        solve: s => target.render(s, spec.solve(inst), { alphabet }),
      });
    },
  });
}
