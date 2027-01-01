// node checks/tour.mjs URL 1440x810 : the whole tour, then every way to stop and continue it. Takes as long as the tour.
import { open, allPictures } from './open.mjs';
const [url, size] = process.argv.slice(2);
async function whole() {
  const { browser, page, errors } = await open(url, size); await allPictures(page); await page.click('.tourgo');
  console.log(size, JSON.stringify(await page.evaluate(() => new Promise(done => {
    let last = performance.now(), t0 = last, y = scrollY, back = 0, big = 0, behind = 0; const D = [];
    const f = t => {
      D.push(t - last); last = t; if (scrollY < y - 1) back++; big = Math.max(big, scrollY - y); y = scrollY; behind = Math.max(behind, Math.abs(__film.shown - __film.want));
      if (__tour.on) return requestAnimationFrame(f); D.sort((a, b) => a - b);
      done({ seconds: Math.round((t - t0) / 1000), fps: Math.round(D.length * 1000 / (t - t0)), worst5pcMs: Math.round(D[D.length * .95 | 0]), wentBack: back, biggestStepPx: Math.round(big), picturesBehind: behind, endedAt: document.activeElement.id });
    };
    requestAnimationFrame(f);
  }))), 'errors', errors); await browser.close();
}
async function stops() {
  const { browser, page, touch } = await open(url, size); await allPictures(page);
  const state = () => page.evaluate(() => ({ on: __tour.on, y: Math.round(scrollY) }));
  const ways = [touch ? ['touch', () => page.touchscreen.tap(180, 300)] : ['wheel', () => page.mouse.wheel(0, 120)], ['Escape', () => page.keyboard.press('Escape')], ['arrow', () => page.keyboard.press('ArrowDown')], ['button', () => page.click('#pill')]];
  for (const [name, act] of ways) {
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await page.waitForTimeout(700); await page.click('.tourgo'); await page.waitForTimeout(3000);
    const a = await state(); await act(); await page.waitForTimeout(700); const b = await state(); await page.waitForTimeout(500); const c = await state(); await page.click('#pill'); await page.waitForTimeout(1500); const d = await state();
    console.log('stop by', name, a.on && !b.on && b.y === c.y && d.on && d.y > c.y ? 'OK' : 'FAILED', JSON.stringify([a, b, c, d])); await page.keyboard.press('Escape');
  }
  await browser.close();
}
await Promise.all([whole(), stops()]);
