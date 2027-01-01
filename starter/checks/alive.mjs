// node checks/alive.mjs URL SCROLLPX : does something really move on its own (water, steam, fire) without scrolling?
// Two pictures one second apart. Under 0.5% of the pixels nobody notices it; 4 to 13% was a good level for water.
import { open } from './open.mjs'; import sharp from 'sharp';
const [url, y = 0, size] = process.argv.slice(2), { browser, page } = await open(url, size);
await page.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), +y); await page.waitForTimeout(2500);
const look = async () => sharp(await page.screenshot()).removeAlpha().raw().toBuffer();
const a = await look(); await page.waitForTimeout(1000); const b = await look(); let moved = 0;
for (let i = 0; i < a.length; i += 3) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 12) moved++;
console.log('moved in one second:', (moved / (a.length / 3) * 100).toFixed(2) + '%'); await browser.close();
