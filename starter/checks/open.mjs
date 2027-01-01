// Real Chrome with an empty profile and graphics acceleration off: the hardest honest case. Shared by all checks.
import { chromium } from 'playwright';
export async function open(url, size = '1440x810', options = {}) {
  const [width, height] = size.split('x').map(Number), touch = width < 760;
  const args = ['--disable-gpu', '--disable-gpu-compositing'];
  const browser = await chromium.launch({ channel: 'chrome', args }).catch(() => chromium.launch({ args }));      // no Chrome: Playwright's own browser
  const page = await (await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: touch, deviceScaleFactor: touch ? 2 : 1, ...options })).newPage();
  const errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => m.type() === 'error' && errors.push(m.text().slice(0, 200)));
  await page.goto(url); await page.waitForSelector('body.ready');
  return { browser, page, errors, touch };
}
export const allPictures = page => page.waitForFunction(() => (__film.fill(), __film.loaded === __film.N), null, { timeout: 120000 });
// A click like a person's. page.click() may scroll the page first when the element sits in a sticky header, which looks like a bug of the page.
export async function tap(page, selector) { const b = await page.locator(selector).boundingBox(); await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); }
