// node checks/bench.mjs URL 1440x810 : is the film smooth?
// fps alone lies: a page can run at 60 fps and still show a new picture only 11 times a second.
// "newPositions" counts how often per second the film really looked different. Under 50 in the slow run feels like stutter.
import { open, allPictures } from './open.mjs';
const [url, size] = process.argv.slice(2), { browser, page, errors } = await open(url, size); await allPictures(page);
const run = (from, to, ms) => page.evaluate(([from, to, ms]) => new Promise(done => {
  let t0 = 0, last = 0, lag = 0, p0 = 0; const D = [];
  scrollTo({ top: from, behavior: 'instant' });
  const f = t => {
    if (!t0) { t0 = last = t; p0 = __film.positions; } else { D.push(t - last); last = t; }
    const k = (t - t0) / ms;
    if (k >= 1) { D.sort((a, b) => a - b); const s = (t - t0) / 1000; return done({ fps: Math.round(D.length / s), newPositions: Math.round((__film.positions - p0) / s), worst5pcMs: Math.round(D[D.length * .95 | 0]), longestMs: Math.round(D.at(-1)), picturesBehind: lag }); }
    scrollTo({ top: from + (to - from) * k, behavior: 'instant' }); lag = Math.max(lag, Math.abs(__film.shown - __film.want)); requestAnimationFrame(f);
  };
  setTimeout(() => requestAnimationFrame(f), 600);                         // the jump to the start is not part of the measurement
}), [from, to, ms]);
const [end, bottom] = await page.evaluate(() => { const t = document.querySelector('#top'); return [t.offsetTop + t.offsetHeight - innerHeight, document.documentElement.scrollHeight - innerHeight]; });
console.log(size);
console.log('slow reading  ', JSON.stringify(await run(end * .1, end * .45, 8000)));
console.log('whole film    ', JSON.stringify(await run(0, end, 8000)));
console.log('fast way back ', JSON.stringify(await run(end, 0, 1500)));
console.log('rest of page  ', JSON.stringify({ ...await run(end, bottom, 5000), newPositions: undefined, picturesBehind: undefined }));
console.log('errors', errors); await browser.close();
