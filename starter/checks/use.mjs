// node checks/use.mjs URL 1440x810 : uses the page like a visitor: glaze, kiln, order, language. Opens no WhatsApp and sends nothing.
import { open, tap } from './open.mjs';
const [url, size] = process.argv.slice(2), { browser, page, errors } = await open(url, size, { locale: 'en-US' });
const say = (what, ok, more = '') => console.log(ok ? 'OK    ' : 'FAILED', what, more);
await page.evaluate(() => { window.open = u => { window.__opened = u; }; });
await page.click('.tile.sky'); await page.waitForTimeout(1400);
say('glaze travels to the order and the footer', await page.evaluate(() => document.querySelector('[name=glaze]').value === 'sky' && /sky/.test(document.querySelector('footer .pot').src)));
await page.focus('.tile.sky'); await page.keyboard.press('ArrowRight'); await page.waitForTimeout(1400);
say('arrow keys choose a glaze', await page.evaluate(() => document.querySelector('.tile.snow').ariaChecked === 'true'));
await page.fill('#heat', '1240'); say('kiln reaches the last stage', await page.evaluate(() => document.querySelector('#fire').classList.contains('melted')), await page.textContent('#fire output'));
await page.click('#order .seal'); say('no name: a hint, nothing opens', await page.evaluate(() => document.querySelector('.hint').textContent && !window.__opened && document.activeElement.name === 'name'));
await page.fill('[name=name]', 'Test Name'); await page.click('#order .seal');
say('only filled parts are in the message', !/\{|undefined|NaN/.test(await page.evaluate(() => __order())), await page.evaluate(() => __order()));
await page.selectOption('[name=piece]', 'bowl'); await page.fill('[name=date]', '2030-05-17'); await page.click('#order .seal');
say('full message', /Test Name.*bowl.*snow.*2030/.test(await page.evaluate(() => decodeURIComponent(window.__opened))), await page.evaluate(() => decodeURIComponent(window.__opened)));
const before = await page.evaluate(() => document.querySelector('#order').getBoundingClientRect().top);
await tap(page, '[data-l="1"]'); await page.waitForTimeout(1200);
// a few lines more or less above the middle are normal: the browser keeps what is in view in place
const moved = Math.round(await page.evaluate(() => document.querySelector('#order').getBoundingClientRect().top) - before);
say(`language switch keeps the place (moved ${moved} px) and what was written`, Math.abs(moved) < 105 && await page.inputValue('[name=name]') === 'Test Name', await page.evaluate(() => __order()));
say('no empty text', await page.evaluate(() => [...document.querySelectorAll('[data-t]')].every(e => e.textContent && e.textContent !== 'undefined')));
say('no errors', !errors.length, errors); await browser.close();
