// node checks/flicker.mjs : compares every film picture with the average of its neighbours and lists those that stand out (a light that blinks, an object that jumps)
import sharp from 'sharp'; import fs from 'node:fs';
const boxes = JSON.parse(fs.readFileSync('src/boxes.json'));
for (const s of ['w', 't']) {
  const [fw, fh] = boxes[s].size, n = boxes[s].at.length, w = 240, h = Math.round(w * fh / fw), F = [];
  for (let i = 0; i < n; i++) { const [left, top] = boxes[s].at[i]; F.push(await sharp(await sharp({ create: { width: fw, height: fh, channels: 3, background: '#9a8f84' } }).composite([{ input: `public/film/${s}/${String(i).padStart(4, '0')}.webp`, left, top }]).png().toBuffer()).resize(w, h).raw().toBuffer()); }
  const mean = F.map(b => b.reduce((a, c) => a + c, 0) / b.length), odd = Array(n).fill(0), jumps = [], blinks = [];
  for (let i = 1; i < n - 1; i++) { let d = 0; for (let j = 0; j < F[i].length; j++) d += Math.abs(F[i][j] - (F[i - 1][j] + F[i + 1][j]) / 2); odd[i] = d / F[i].length; }
  for (let i = 3; i < n - 3; i++) {
    const usual = [i - 2, i - 1, i + 1, i + 2].map(x => odd[x]).sort((a, b) => a - b)[1], m = mean[i] - (mean[i - 1] + mean[i + 1]) / 2;
    if (odd[i] > 1.6 * usual + .3) jumps.push([i, +odd[i].toFixed(2), +usual.toFixed(2)]); if (Math.abs(m) > .35) blinks.push([i, +m.toFixed(2)]);
  }
  console.log(s, n, 'pictures | jumps', JSON.stringify(jumps), '| blinks', JSON.stringify(blinks));
}
