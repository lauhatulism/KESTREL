// Two languages. Every text sits in text.js as key: [English, Indonesian] and is placed with data-t="key".
import TEXT from './text.js';
import { swap } from './swap.js';
let now = /^id/i.test(navigator.language) ? 1 : 0;
try { const kept = localStorage.getItem('lang'); if (kept !== null) now = +kept; } catch {}
export const t = key => TEXT[key][now];
function apply() {
  document.documentElement.lang = now ? 'id' : 'en';
  for (const e of document.querySelectorAll('[data-t]')) e.textContent = t(e.dataset.t);
  for (const e of document.querySelectorAll('[data-label]')) e.setAttribute('aria-label', t(e.dataset.label));
  for (const b of document.querySelectorAll('.lang button')) b.setAttribute('aria-pressed', +b.dataset.l === now);
  dispatchEvent(new Event('lang'));
}
export function languages() {
  document.querySelector('.lang').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || +b.dataset.l === now) return;
    // texts differ in length, so the page would jump: keep the element in the middle of the screen where it is
    const anchor = document.elementFromPoint(innerWidth / 2, innerHeight / 2)?.closest('section, footer'), top = anchor?.getBoundingClientRect().top;
    swap('language', () => {
      now = +b.dataset.l; try { localStorage.setItem('lang', now); } catch {}
      apply(); if (anchor) scrollBy({ top: anchor.getBoundingClientRect().top - top, behavior: 'instant' });
    });
  });
  apply();
}
