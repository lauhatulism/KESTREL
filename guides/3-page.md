# 3. The page

Start from `starter/`. Keep the engine (`film.js`, `tour.js`, `lang.js`, `swap.js`, `checks/`). Replace the idea, scene, sections, colours, type and buttons.

## How the film player works, and why

| What it does | Why |
|---|---|
| Plain 2D canvas, no WebGL | Smooth on phones and on computers with graphics acceleration off |
| Every 16th picture is loaded first, then the nearest, then the rest | The film works after a moment, without a loading screen |
| Only about 20 pictures are unpacked at a time, the others are closed | Unpacked pictures are large. Hundreds at once crash a phone. |
| The picture follows the scroll softly, measured in time | Same feeling on 60 and 144 Hz screens |
| Two nearest pictures are mixed when slow | Gliding instead of stepping |
| A table turns scroll into picture number (`SCROLL`) | The film can slow down where something is said |
| A table moves the object aside (`ASIDE`) | Words never lie on the object |
| The ground colour follows the film (`GROUND`) | The whole screen takes part in the story |
| Nothing is drawn when nothing changes | No battery use while reading |

All numbers of the story are in `src/story.js`. Scrolling stays the visitor's own: no locked steps, no snapping.

## First screen

- The headline is part of the picture. In the starter one half lies behind the canvas and one half in front of it. Other ways: a word drawn as one line, a letter the object completes, words cut by an edge of the object.
- It is still one readable `h1` for search engines and screen readers.
- The header, the notice line and the first button are visible without scrolling, on a phone too.

## Sections

Take each section's content and ask: **what would hold this in the client's world, and what can a hand do with it?**

| Content | Seen working |
|---|---|
| Colours or variants | a wheel made of petals; test tiles that dip the object again |
| Prices | beads along a thread: pull, and the piece you get for that amount changes |
| Opening hours | seven flowers, open or closed; tap a day to read its hours |
| Reviews | cards on a string that turn over when touched |
| Steps of a craft | the film itself, or one slider that is the fire, the time or the pressure |
| Many services | short lists in groups, all visible at a glance, with a light hint that one can choose |
| Order or booking | a letter with gaps to fill in |
| Last screen | the story's end: the door closes, the lights go down, the object rests |

Rules:

- No two neighbouring sections share a layout. No section is only text on plain ground.
- Each section moves in its own way, or not at all. Never the same fade-up again.
- What the visitor chooses goes on: the chosen glaze is in the kiln, in the message and in the footer.
- Real photos, large, when the client has them. The biggest person is the owner.
- Everything works by touch and keyboard. Use real `button`, `input`, `select` elements and style them.

## Buttons

Each kind of button is a small object from this world: a label on a string that swings, a ribbon that ties, a seal that presses into clay, a slip of paper that turns to show the price. It must still look like something to press: clear edge, clear words, at least 44 px high on phones. No arrow glued to the text. No dot following the cursor.

## Transitions

Use the View Transitions API for changes on the page (`src/swap.js`). Name only the element that changes, and give each kind its own movement: dipping, turning over, sliding out of a sleeve. Without support or with reduced motion the change simply happens.

## Two languages

- All texts in one file, side by side. Write the second language fresh, as a native writer would, not word by word. Read it aloud. The second language is the one of the country.
- The switch must be smooth and must never flicker: load nothing new, fade nothing, let the new page cover the old one in one movement.
- Keep the visitor's place and what they have typed.
- Everything changes: menu, captions, form, message, number and date format.

## Order form that writes a message

The form is one sentence with gaps. Each gap that is filled changes something visible. The message holds only filled parts, in the chosen language. The button opens WhatsApp with the text. The page itself sends nothing and says so. Nothing is chosen in advance that the visitor did not choose. An empty name gives a friendly hint.

## Live effects (water, steam, fire)

Only when the idea needs them. Three lessons that cost days:

1. **It must really move.** Water that was "animated" changed 0.03% of the pixels in a second: nobody saw it. A good level was 4 to 13%. Measure with `checks/alive.mjs`.
2. **Transparency counted twice.** A WebGL canvas with `premultipliedAlpha: false` plus normal blending makes edges dark or lets the effect vanish. Use one or the other.
3. **It rests when off screen**, and under reduced motion it is a good still picture.

Look at it in a browser with graphics acceleration off. If it stutters, use a short film instead.

## Phone

- Its own film set, its own camera, its own order on the screen: words above, object below.
- Notice line, header and headline do not overlap. Nothing lies behind a fixed bar.
- `button, input, select { font: inherit }`, or the phone shows its own small typeface.
- `scroll-margin-top` or `scroll-padding-top`, so jumps do not end under the header.
- `svh`, not `vh`, so the browser bar does not cut the first screen.
- Look at every screen at 390 px, with the longer language.

## Tour

"Take me on a tour" scrolls the whole page slowly to the form, 60 to 100 seconds. Any scroll, touch or key stops it, and the button then offers to go on.

## Files and hosting

- `npm run build`, then `node scripts/build_single.mjs name-v1.html` makes one file that opens with a double click. Use it to show a version before anything goes online.
- A concept site says at the top and in the footer that it is not the official site, and asks search engines to stay away (meta tag, `_headers`, `robots.txt`).
- Put a version number behind picture addresses (`VERSION`), or visitors see old pictures after a new render.
