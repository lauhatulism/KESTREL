// node checks/mid.mjs URL 1440x810 : freezes the changes part way (dipping, language) and the kiln at three heats -> shots/. LOOK AT THEM.
import { open, tap } from './open.mjs'; import fs from 'node:fs';
const [url, size = '1440x810'] = process.argv.slice(2), { browser, page, errors } = await open(url, size, { locale: 'en-US' }); fs.mkdirSync('shots', { recursive: true });
const shot = name => page.screenshot({ path: `shots/${size}-mid-${name}.jpg`, type: 'jpeg', quality: 88 });
const to = async s => { await page.evaluate(s => document.querySelector(s).scrollIntoView({ behavior: 'instant' }), s); await page.waitForTimeout(700); };
const freeze = async () => { await page.waitForFunction(() => document.getAnimations().some(a => /view-transition/.test(a.effect.pseudoElement || ''))); await page.evaluate(() => document.getAnimations().forEach(a => { a.pause(); a.currentTime = a.effect.getComputedTiming().endTime * .36; })); await page.waitForTimeout(150); };
const go = () => page.evaluate(() => document.getAnimations().forEach(a => a.play()));
await to('#glaze'); await page.click('.tile.iron'); await freeze(); await shot('dip'); await go(); await page.waitForTimeout(900); await shot('dipped');
await to('#fire'); for (const c of [500, 950, 1240]) { await page.fill('#heat', String(c)); await page.waitForTimeout(900); await shot('kiln-' + c); }
await to('#order'); await tap(page, '[data-l="1"]'); await freeze(); await shot('language'); await go();
console.log(size, 'errors', errors); await browser.close();
