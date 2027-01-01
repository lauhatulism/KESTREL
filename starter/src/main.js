import '@fontsource/young-serif';
import '@fontsource-variable/hanken-grotesk';
import './style.css';
import { film } from './film.js';
import { languages } from './lang.js';
import { sections } from './sections.js';
import { tour } from './tour.js';
sections(); languages(); film(document.querySelector('#top')); tour();
// "ready" starts the one entrance of the page: after the typefaces, at the latest after two seconds
Promise.race([document.fonts.ready, new Promise(done => setTimeout(done, 2000))]).then(() => document.body.classList.add('ready'));
