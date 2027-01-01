// Film moved by scrolling: numbered, cut-out pictures on a plain 2D canvas.
// No WebGL, so it stays smooth on computers without graphics acceleration and on phones.
import BOXES from './boxes.json';             // written by scripts/pack.py: size of the uncut picture, and where each cut-out sits in it
import { VERSION, SCROLL, CAPTIONS, ASIDE, GROUND } from './story.js';

export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ease = (x, a, b) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const phone = matchMedia('(max-width: 760px), (max-aspect-ratio: 1/1)');

// Reads a table of [at, value] pairs. soft = slow start and end between two entries.
function read(table, x, soft) {
  let i = 1; while (i < table.length - 1 && x > table[i][0]) i++;
  const [a, p] = table[i - 1], [b, q] = table[i], t = soft ? ease(x, a, b) : clamp((x - a) / (b - a));
  return Array.isArray(p) ? p.map((v, k) => v + (q[k] - v) * t) : p + (q - p) * t;
}

async function toBitmap(source) {             // a Blob (online) or a data: address (one-file version)
  if (typeof source !== 'string') return createImageBitmap(source);
  const raw = atob(source.slice(source.indexOf(',') + 1));
  return createImageBitmap(new Blob([Uint8Array.from(raw, c => c.charCodeAt(0))], { type: 'image/webp' }));
}

// Downloads the pictures nearest to the visitor first and keeps only a small window of them unpacked.
// Unpacked pictures are large: 300 of them at once would crash a phone.
function reel(changed) {
  let set = '', total = 0, files = [], bitmaps = [], unpacking = new Set(), waiting = new Set();
  let workers = 0, generation = 0, here = 0, direction = 1, all = false;
  const early = i => i % 16 === 0 || i === total - 1 || i < 3;            // a thin version of the whole film comes first
  function next() {
    let best = -1, lowest = Infinity;
    for (const i of waiting) {
      if (!all && !early(i)) continue;                                    // the rest waits until the visitor scrolls
      const ahead = (i - here) * direction;
      const cost = (early(i) ? 0 : i % 4 === 0 ? 300 : i % 2 === 0 ? 700 : 1000) + (ahead < 0 ? 150 - ahead : ahead);
      if (cost < lowest) { lowest = cost; best = i; }
    }
    return best;
  }
  async function worker(g) {
    for (let i; g === generation && (i = next()) >= 0;) {
      waiting.delete(i);
      for (let attempt = 1; attempt <= 3 && g === generation && !files[i]; attempt++) {
        try {
          const r = await fetch(`/film/${set}/${String(i).padStart(4, '0')}.webp?v=${VERSION}`);
          if (!r.ok || !/image/.test(r.headers.get('content-type'))) throw new Error(r.status);
          const blob = await r.blob();
          if (g === generation) { files[i] = blob; changed(); }
        } catch { await new Promise(done => setTimeout(done, 400 * attempt)); }
      }
    }
    if (g === generation) workers--;
  }
  const pump = () => { while (workers < 8 && next() >= 0) { workers++; worker(generation); if (workers > waiting.size) break; } };
  function unpack(i) {
    if (i < 0 || i >= total || !files[i] || bitmaps[i] || unpacking.has(i) || unpacking.size > 5) return;
    const g = generation; unpacking.add(i);
    toBitmap(files[i]).catch(() => null).then(b => {
      if (g !== generation) { b?.close(); return; }
      unpacking.delete(i); if (b) bitmaps[i] = b; changed();
    });
  }
  return {
    get loaded() { return files.filter(Boolean).length; },
    bitmap: i => bitmaps[i],
    fill() { if (!all) { all = true; pump(); } },
    open(name, count) {
      set = name; total = count; generation++; workers = 0; unpacking = new Set();
      for (const b of bitmaps) b?.close();
      bitmaps = Array(total); files = window.__FILM ? [...window.__FILM[set]] : Array(total);
      waiting = new Set(window.__FILM ? [] : Array(total).keys()); pump(); changed();
    },
    near(i, dir, keep) {
      here = i; direction = dir;
      for (let k = 0; k < total; k++) if (bitmaps[k] && k !== keep && ((k - i) * dir > 18 || (k - i) * dir < -8)) { bitmaps[k].close(); bitmaps[k] = null; }
      if (!files[i] && !bitmaps[i]) for (let d = 1; d < total; d++) { const k = [i - d, i + d].find(q => files[q]); if (k !== undefined) { unpack(k); break; } }
      for (let d = 0; d <= 14; d++) unpack(i + d * dir);
      for (let d = 1; d <= 5; d++) unpack(i - d * dir);
    },
    best(i) { for (let d = 0; d < total; d++) { if (bitmaps[i - d]) return i - d; if (bitmaps[i + d]) return i + d; } return -1; }
  };
}

export function film(section) {
  const pin = section.querySelector('.pin'), canvas = pin.querySelector('canvas'), ctx = canvas.getContext('2d');
  const captions = [...pin.querySelectorAll('.cap')], behind = pin.querySelector('.behind'), front = pin.querySelector('.front'), intro = pin.querySelector('.intro');
  const pictures = reel(() => wake()), length = SCROLL.at(-1)[0];
  let set = '', N = 1, W = 1, H = 1, box = [0, 0, 1], visible = false, raf = 0, before = 0, at = null, shown = -1, painted = '';
  section.style.height = `${(length + 1) * 100}svh`;

  const goal = () => read(SCROLL, clamp((scrollY - section.offsetTop) / pin.clientHeight, 0, length));
  function size() {
    const tall = phone.matches, name = tall ? 't' : 'w', cw = pin.clientWidth, ch = pin.clientHeight;
    W = Math.round(Math.max(tall ? 720 : 1280, Math.min(tall ? 1080 : 2560, cw * devicePixelRatio))); H = Math.round(W * ch / cw);
    canvas.width = W; canvas.height = H; painted = '';
    const [fw, fh] = BOXES[name].size, h = tall ? Math.min(H * .66, W * 1.12 * fh / fw) : H * .97;      // phone: words above, pot below
    box = [(W - h * fw / fh) / 2, H - h * (tall ? 1.03 : 1), h / fh];
    if (name !== set) { set = name; N = BOXES[name].at.length; shown = -1; pictures.open(name, N); }
  }
  function put(i, dx, alpha) {
    const [x, y, w, h] = BOXES[set].at[i], [left, top, k] = box;
    ctx.globalAlpha = alpha; ctx.drawImage(pictures.bitmap(i), left + dx + x * k, top + y * k, w * k, h * k); ctx.globalAlpha = 1;
  }
  function tick(now) {
    raf = 0; if (!visible) return;
    const dt = clamp((now - before) / 16.7, .5, 3), want = goal(), old = at ?? want; before = now;
    if (at === null || still) at = want;                                 // the picture follows the scroll softly, equally fast on 60 and 144 Hz
    else { at += (want - at) * (1 - .82 ** dt); if (Math.abs(want - at) < .02) at = want; }
    const near = clamp(Math.round(at), 0, N - 1), low = clamp(Math.floor(at), 0, N - 1);
    pictures.near(near, at < old ? -1 : 1, shown);
    // between two pictures both are drawn, so slow scrolling glides instead of stepping
    const mix = !still && pictures.bitmap(low) && pictures.bitmap(low + 1) ? Math.round((at - low) * 8) / 8 : 0;
    const first = mix ? low : pictures.best(near), dx = phone.matches ? 0 : read(ASIDE, at, true) * W;
    const key = `${first} ${mix} ${dx.toFixed(1)}`;
    if (first >= 0 && key !== painted) {
      ctx.clearRect(0, 0, W, H); put(first, dx, 1); if (mix) put(low + 1, dx, mix);
      shown = first; painted = key; api.positions++;
    }
    const [r, g, b] = read(GROUND, at, true).map(Math.round); pin.style.backgroundColor = `rgb(${r} ${g} ${b})`;
    const away = ease(at, 2, 40), fade = 1 - ease(at, 22, 44);
    behind.style.transform = `translateX(${-away * 30}vw)`; front.style.transform = `translateX(${away * 30}vw)`; behind.style.opacity = front.style.opacity = fade;
    intro.style.opacity = 1 - ease(at, 0, 12); intro.style.visibility = at < 12 ? 'visible' : 'hidden';
    captions.forEach((c, i) => c.classList.toggle('in', at >= CAPTIONS[i][0] && at <= CAPTIONS[i][1]));
    if (at !== want) wake();
  }
  function wake() { if (!raf && visible) raf = requestAnimationFrame(tick); }

  const api = window.__film = {                                           // used by the tour and by checks/
    positions: 0, fill: pictures.fill, get N() { return N; }, get loaded() { return pictures.loaded; },
    get captions() {                                                      // scroll position in the middle of each caption
      return CAPTIONS.map(([a, b]) => {
        const f = (a + b) / 2, i = SCROLL.findIndex(([, p], k) => k && p >= f && p > SCROLL[k - 1][1]), [u, p] = SCROLL[i - 1], [v, q] = SCROLL[i];
        return section.offsetTop + (u + (v - u) * (f - p) / (q - p)) * pin.clientHeight;
      });
    },
    get shown() { return shown; }, get want() { return clamp(Math.round(at ?? 0), 0, N - 1); }, get settled() { return !raf && shown === this.want; }
  };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { at = null; painted = ''; wake(); } }, { rootMargin: '10% 0px' }).observe(section);
  addEventListener('scroll', () => { if (scrollY > 8) pictures.fill(); wake(); }, { passive: true });
  addEventListener('resize', () => { size(); at = null; wake(); });
  size();
}
