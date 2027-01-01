// "Take me on a tour": the page scrolls itself slowly to the order form. Any scroll, touch, click or key hands it back.
// A section joins with data-tour="5 3": five seconds to get there, three seconds of rest.
import { t } from './lang.js';
export function tour({ filmSeconds = 34, goal = '#order' } = {}) {
  const $ = s => document.querySelector(s), pill = $('#pill'), text = pill.querySelector('span'), top = $('#top');
  let plan = null, time = 0, last = 0, raf = 0, on = false, set = -1, hide = 0;
  function makePlan() {
    const h = innerHeight, end = document.documentElement.scrollHeight - h, y = e => e.getBoundingClientRect().top + scrollY;
    const P = [[0, 0]], add = (seconds, to) => { const [s, from] = P.at(-1); P.push([s + seconds, Math.min(end, Math.max(from, to))]); };
    add(filmSeconds, top.offsetTop + top.offsetHeight - h);
    for (const e of document.querySelectorAll('[data-tour]')) {
      const [travel, rest = 0] = e.dataset.tour.split(' ').map(Number), tall = e.offsetHeight > h * 1.05;
      add(travel, tall ? y(e) - 70 : y(e) + e.offsetHeight / 2 - h / 2);
      if (tall) { const to = y(e) + e.offsetHeight - h; add(Math.max(3, (to - P.at(-1)[1]) / (h * .17)), to); }
      if (rest) add(rest, P.at(-1)[1]);
    }
    add(5, y($(goal)) - 70);
    // a monotone curve through the points: never jerks, never goes backwards
    const n = P.length, d = [], m = Array(n).fill(0);
    for (let i = 0; i < n - 1; i++) d[i] = (P[i + 1][1] - P[i][1]) / (P[i + 1][0] - P[i][0]);
    for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]);
    return { P, m, length: P[n - 1][0] };
  }
  function place(s) {
    const { P, m } = plan; let i = 0; while (i < P.length - 2 && s > P[i + 1][0]) i++;
    const [a, p] = P[i], [b, q] = P[i + 1], h = b - a, u = Math.min(1, Math.max(0, (s - a) / h));
    return (2 * u ** 3 - 3 * u * u + 1) * p + (u ** 3 - 2 * u * u + u) * h * m[i] + (3 * u * u - 2 * u ** 3) * q + (u ** 3 - u * u) * h * m[i + 1];
  }
  const jump = y => scrollTo({ top: y, behavior: 'instant' }), name = () => { text.textContent = t(on ? 'tourStop' : 'tourGo'); };
  function step(now) {
    raf = 0; if (!on) return; if (set >= 0 && Math.abs(scrollY - set) > 4) return stop();
    time += Math.min(.1, (now - last) / 1000); last = now;
    if (time >= plan.length) return finish();
    jump(place(time)); set = scrollY; raf = requestAnimationFrame(step);
  }
  function play(from) {
    clearTimeout(hide); plan = makePlan(); time = from; on = true; set = -1; last = performance.now();
    window.__film.fill(); pill.hidden = false; name(); cancelAnimationFrame(raf); raf = requestAnimationFrame(step);
  }
  function stop() { if (!on) return; on = false; name(); hide = setTimeout(() => { pill.hidden = true; }, 9000); }
  function finish() { jump(place(plan.length)); on = false; pill.hidden = true; const g = $(goal); g.tabIndex = -1; g.focus({ preventScroll: true }); }
  $('.tourgo').addEventListener('click', () => { jump(0); play(0); pill.focus({ preventScroll: true }); });
  pill.addEventListener('click', () => {
    if (on) return stop();
    plan = makePlan(); let a = 0, b = plan.length;                        // find the second that belongs to the present place
    for (let i = 0; i < 30; i++) { const c = (a + b) / 2; if (place(c) < scrollY) a = c; else b = c; }
    if (b > plan.length - .05) pill.hidden = true; else play(b);
  });
  const own = e => e.target.closest?.('#pill, .lang');
  for (const k of ['wheel', 'touchstart', 'pointerdown']) addEventListener(k, e => { if (on && !own(e)) stop(); }, { passive: true, capture: true });
  addEventListener('keydown', e => { if (on && !['Shift', 'Control', 'Alt', 'Meta', 'Tab'].includes(e.key) && (/^(Escape|Arrow|Page|Home|End)/.test(e.key) || !own(e))) stop(); }, true);
  const again = () => { if (on) { const part = time / plan.length; plan = makePlan(); time = part * plan.length; set = -1; } name(); };
  addEventListener('resize', again); addEventListener('lang', again); name();
  window.__tour = { get on() { return on; }, get length() { return (plan ||= makePlan()).length; }, at(s) { plan ||= makePlan(); return place(s); } };
}
