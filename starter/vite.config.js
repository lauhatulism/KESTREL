// Writes the English texts into the HTML while building, so the words are there before the script runs (and without it).
import TEXT from './src/text.js';
const safe = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const fill = html => html.replace(/(data-t="(\w+)"[^>]*>)(?=<\/)/g, (_, tag, key) => {
  if (!TEXT[key]) throw new Error('text.js has no ' + key);
  return tag + safe(TEXT[key][0]);
});
export default { plugins: [{ name: 'texts', transformIndexHtml: fill }] };
