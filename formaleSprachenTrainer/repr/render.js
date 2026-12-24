import { EPS, nameOf } from '../theory/nfa.js';

export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Übergangstabelle für DEA und NEA (nfa-Modell; det = Zellen ohne Mengenklammern)
export function renderAutomaton(el, nfa, alphabet, det) {
  const hasEps = nfa.trans.some(m => m[EPS]);
  const cols = [...alphabet, ...(hasEps ? [EPS] : [])];
  const head = cols.map(c => `<th>${esc(c === EPS ? 'ε' : c)}</th>`).join('');
  const rows = nfa.trans.map((m, q) => {
    const startMark = q === nfa.start ? '→ ' : '';
    const stateLabel = esc(nameOf(nfa, q));
    const stateHtml = nfa.accept.has(q) ? `<u>${stateLabel}</u>` : stateLabel;
    const cells = cols.map(c => {
      const ts = m[c] ?? [];
      const txt = !ts.length ? '–' : det ? nameOf(nfa, ts[0]) : `{${ts.map(t => nameOf(nfa, t)).join(', ')}}`;
      return `<td>${esc(txt)}</td>`;
    }).join('');
    return `<tr><th class="st">${startMark}${stateHtml}</th>${cells}</tr>`;
  }).join('');
  el.innerHTML = `<table class="auto"><thead><tr><th></th>${head}</tr></thead><tbody>${rows}</tbody></table>`
    + '<p class="legend">Der Startzustand ist mit einem "→" gekennzeichnet<br> Endzustände sind <u>unterstrichen</u> <br> Ein "–" bedeutet kein Übergang</p>';
}

export const renderText = (el, lines) => {
  el.innerHTML = `<div class="big">${lines.map(esc).join('<br>')}</div>`;
};