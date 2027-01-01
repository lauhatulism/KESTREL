// Each section is a thing from the potter's world that the visitor can use. Replace all of them with your client's world.
import { t } from './lang.js';
import { swap } from './swap.js';
import { clamp } from './film.js';
const $ = (s, root = document) => root.querySelector(s), $$ = (s, root = document) => [...root.querySelectorAll(s)];
const order = { name: '', piece: '', glaze: '', date: '' };              // nothing is chosen that the visitor did not choose
const pot = glaze => `/img/pot-${glaze}.webp`;

// 1. Test tiles: choosing one dips the vase again and carries the colour into the kiln, the order and the footer.
function glazes() {
  const list = $('.tiles'), says = $('#glaze .says'), KINDS = ['ash', 'iron', 'sky', 'snow'];
  list.innerHTML = KINDS.map(k => `<button type="button" role="radio" class="tile ${k}" data-k="${k}"><i></i><span data-t="${k}"></span></button>`).join('');
  const show = () => {
    const seen = order.glaze || 'ash';                                     // the vase needs some colour from the start
    for (const b of $$('.tile')) { b.setAttribute('aria-checked', b.dataset.k === order.glaze); b.tabIndex = b.dataset.k === seen ? 0 : -1; }
    for (const i of $$('.pot, .done')) i.src = pot(seen);
    $('#glaze').dataset.glaze = seen; $('#glaze .pot').alt = t(seen); says.textContent = order.glaze ? t(seen + 'Says') : '';
    dispatchEvent(new Event('order'));
  };
  async function choose(k) {
    if (k === order.glaze) return;
    const ready = new Image(); ready.src = pot(k); await ready.decode().catch(() => {});      // unpacked before the change, so nothing blinks
    swap('dip', () => { order.glaze = k; show(); });
  }
  list.addEventListener('click', e => { const b = e.target.closest('.tile'); if (b) choose(b.dataset.k); });
  list.addEventListener('keydown', e => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault();
    const k = KINDS[(KINDS.indexOf(e.target.dataset.k) + d + 4) % 4]; $(`[data-k=${k}]`).focus(); choose(k);
  });
  addEventListener('lang', show); addEventListener('glaze', show);          // also when the glaze is changed in the order
}

// 2. Kiln: the slider is the fire. Everything that changes follows one number.
function kiln() {
  const heat = $('#heat'), out = $('#fire output'), says = $('#fire .says'), fire = $('#fire');
  const draw = () => {
    const c = +heat.value, glow = clamp((c - 480) / 760), stage = c < 600 ? 0 : c < 950 ? 1 : c < 1200 ? 2 : 3;
    document.body.style.setProperty('--glow', glow.toFixed(3)); fire.style.setProperty('--part', ((c - 20) / 1220).toFixed(3)); fire.classList.toggle('melted', stage === 3);
    out.textContent = `${c.toLocaleString(document.documentElement.lang)} °C`; if (says.textContent !== t('f' + stage)) says.textContent = t('f' + stage);
  };
  heat.addEventListener('input', draw); addEventListener('lang', draw);
}

// 3. Order: one sentence pressed into a slab. Filled parts appear in the message, empty ones are left out.
function letter() {
  const slab = $('.slab'), form = $('#order form'), hint = $('.hint'), stamps = $$('.stamps li');
  const options = (key, kinds) => `<select name="${key}" aria-label="${t(key)}"><option value="">${t(key)}</option>${kinds.map(k => `<option value="${k}">${t(k)}</option>`).join('')}</select>`;
  function write() {
    const field = {
      name: `<input name="name" autocomplete="name" aria-label="${t('name')}" placeholder="${t('name')}" size="12">`, date: `<input name="date" type="date" aria-label="${t('date')}">`,
      piece: options('piece', ['vase', 'bowl', 'cup', 'plate']), glaze: options('glaze', ['ash', 'iron', 'sky', 'snow'])
    };
    slab.innerHTML = t('slab').replace(/\{(\w+)\}([.,]?)/g, (_, k, mark) => `<span class="slot">${field[k]}${mark}</span>`);
    for (const k in order) form.elements[k].value = order[k];
    hint.textContent = ''; marks();
  }
  function marks() { ['name', 'piece', 'glaze', 'date'].forEach((k, i) => { stamps[i].classList.toggle('in', !!order[k]); form.elements[k].classList.toggle('full', !!order[k]); }); }
  function message() {
    const day = order.date && new Date(order.date + 'T12:00').toLocaleDateString(document.documentElement.lang, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const say = { name: order.name.trim(), piece: order.piece && t(order.piece), glaze: order.glaze && t(order.glaze).toLowerCase(), date: day };
    return [say.name && 'm1', say.piece ? (say.glaze ? 'm2' : 'm2b') : say.glaze && 'm2c', say.date && 'm3'].filter(Boolean).map(k => t(k).replace(/\{(\w+)\}/g, (_, p) => say[p])).join(' ');
  }
  form.addEventListener('input', e => {
    order[e.target.name] = e.target.value; if (order.name.trim()) hint.textContent = '';
    if (e.target.name === 'glaze') dispatchEvent(new Event('glaze')); else marks();
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!order.name.trim()) { hint.textContent = t('noName'); form.elements.name.focus(); return; }
    open('https://wa.me/?text=' + encodeURIComponent(message()), '_blank', 'noopener');         // a client's page: https://wa.me/<their own number>?text=
  });
  addEventListener('lang', write); addEventListener('order', () => { if (form.elements.glaze) { form.elements.glaze.value = order.glaze; marks(); } });
  window.__order = message;
}

// The header has the colour of the section it lies on, so its words stay readable everywhere.
function header() {
  const head = $('header'), parts = $$('main > section, footer');
  const look = () => { head.style.setProperty('--y', Math.min(30, scrollY) + 'px'); const on = parts.findLast(p => p.getBoundingClientRect().top <= 110); if (on && head.dataset.on !== (on.id || 'end')) head.dataset.on = on.id || 'end'; };
  addEventListener('scroll', look, { passive: true }); addEventListener('resize', look); look();
}

export function sections() { glazes(); kiln(); letter(); header(); }
