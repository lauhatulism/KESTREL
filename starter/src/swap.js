// Changes something on the page inside a view transition. kind picks the animation in style.css: html[data-swap=kind].
// Without support, or with reduced motion, the change simply happens.
import { still } from './film.js';
export function swap(kind, change) {
  if (still || !document.startViewTransition) { change(); return Promise.resolve(); }
  const root = document.documentElement; root.dataset.swap = kind;
  const run = document.startViewTransition(change);
  run.ready.catch(() => {});                                              // a second click may cut the first one short: not an error
  return run.finished.finally(() => { if (root.dataset.swap === kind) delete root.dataset.swap; });
}
