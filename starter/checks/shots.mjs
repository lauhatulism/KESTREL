// node checks/shots.mjs URL 390x844 : pictures of every screen in both languages -> shots/. LOOK AT THEM. Also lists what a script can see.
import { open, allPictures } from './open.mjs'; import fs from 'node:fs';
const [url, size = '1440x810'] = process.argv.slice(2); fs.mkdirSync('shots', { recursive: true });
await Promise.all([0, 1].map(async l => {
  const { browser, page, errors } = await open(url, size, { locale: l ? 'id-ID' : 'en-US' }); await allPictures(page); await page.waitForTimeout(900);
  const stops = await page.evaluate(() => {
    const out = [['film-start', 0], ['film-leaving', innerHeight * .8], ...__film.captions.map((y, i) => ['film-caption' + (i + 1), y])];
    document.querySelectorAll('#top ~ section, footer').forEach((e, i) => { const y = e.getBoundingClientRect().top + scrollY; for (let k = 0; k === 0 || k * innerHeight * .85 < e.offsetHeight - innerHeight * .2; k++) out.push([`${i + 1}-${e.id || e.tagName}-${k}`, y + k * innerHeight * .85]); });
    return out;
  });
  for (const [name, y] of stops) { await page.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), y); await page.waitForTimeout(1100); await page.screenshot({ path: `shots/${size}-${l ? 'id' : 'en'}-${name}.jpg`, type: 'jpeg', quality: 88 }); }
  const seen = await page.evaluate(touch => {
    const shown = e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden', all = [...document.querySelectorAll('body *')].filter(shown), name = e => e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : '');
    return {
      sidewaysPx: document.documentElement.scrollWidth - innerWidth,
      smallText: [...new Set(all.filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim()) && parseFloat(getComputedStyle(e).fontSize) < 13).map(name))],
      smallTargets: touch ? [...new Set(all.filter(e => e.matches('button, select, input, .seal, header a') && Math.min(e.offsetHeight, e.offsetWidth) < 44).map(e => `${name(e)} ${e.offsetWidth}x${e.offsetHeight}`))] : 'phone only',
      brokenImages: [...document.images].filter(i => i.complete && !i.naturalWidth).map(i => i.src)
    };
  }, size.split('x')[0] < 760);
  console.log(size, l ? 'ID' : 'EN', stops.length, 'pictures', JSON.stringify(seen), 'errors', errors); await browser.close();
}));
