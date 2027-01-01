// node checks/calm.mjs URL 1440x810 : reduced motion, and no script at all. Everything must still be readable.
import { open, allPictures } from './open.mjs'; import fs from 'node:fs';
const [url, size = '1440x810'] = process.argv.slice(2); fs.mkdirSync('shots', { recursive: true });
const a = await open(url, size, { reducedMotion: 'reduce' }); await allPictures(a.page);
await a.page.evaluate(() => scrollTo(0, __film.captions[2])); await a.page.waitForTimeout(600); await a.page.screenshot({ path: `shots/${size}-calm.jpg`, type: 'jpeg' });
console.log('reduced motion: caption shown', await a.page.evaluate(() => getComputedStyle(document.querySelectorAll('.cap')[2]).opacity === '1'), 'running animations', await a.page.evaluate(() => document.getAnimations().filter(x => x.playState === 'running').length), 'errors', a.errors);
const [width, height] = size.split('x').map(Number), page = await (await a.browser.newContext({ javaScriptEnabled: false, viewport: { width, height } })).newPage();
await page.goto(url); await page.screenshot({ path: `shots/${size}-noscript.jpg`, type: 'jpeg', fullPage: true }); await a.browser.close();
