import { registerTask } from '../core/registry.js';
import { drawWords } from '../core/words.js';

registerTask({
  id: 'membership',
  label: 'Wortproblem',
  applies: () => true, // funktioniert mit jeder Sprachform, da nur accepts() gebraucht wird
  build: (lang, rng) => { const items = drawWords(lang, rng); return items && { items }; },
  mount(el, { items }, onFinish) {
    el.innerHTML = '<p class="q">Welche dieser Wörter gehören zur Sprache?</p>';
    let answered = 0, right = 0;
    for (const { w, truth } of items) {
      const row = document.createElement('div');
      row.className = 'row';
      row.innerHTML = '<span class="word"></span><div class="btns"><button data-a="1">Gehört dazu</button><button data-a="0">Gehört nicht dazu</button></div><div class="fb"></div>';
      const shown = w === '' ? 'ε' : w;
      row.querySelector('.word').textContent = shown;
      row.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
        const ok = (b.dataset.a === '1') === truth;
        row.querySelectorAll('button').forEach(x => (x.disabled = true));
        b.classList.add('picked');
        row.classList.add(ok ? 'ok' : 'bad');
        row.querySelector('.fb').textContent = `${ok ? '✓ Richtig.' : '✗ Falsch.'} ${shown} gehört ${truth ? '' : 'nicht '}zur Sprache.`;
        answered++; if (ok) right++;
        if (answered === items.length) onFinish(right, items.length);
      }));
      el.append(row);
    }
  },
});
