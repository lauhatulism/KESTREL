# Starter: a small story site that runs

One lump of clay. Scroll, and a glazed vase sinks back into a lump and is thrown again. The pottery is made up.

**Use the engine, not the look.** A client's page that still resembles this one has failed. What to keep and what to replace:

| Keep | Replace completely |
|---|---|
| `src/film.js` film player | `src/story.js` numbers of the story |
| `src/tour.js` guided tour | `src/text.js` all words |
| `src/lang.js`, `src/swap.js` languages and changes | `src/sections.js` the things in each section |
| `checks/` | `src/style.css` colours, type, buttons, layout |
| `scripts/render.py`, `pack.py`, `build_single.mjs` | `scripts/scene.py` the 3D scene, `index.html` the page |

## Run it

Needs Node 20 or newer. The pictures are already in `public/`.

```bash
npm install
npm run build
npm run preview      # http://localhost:5195
```

`npm run dev` shows changes while you work.

## Make your own film

The pictures in `public/film` are a **test film** drawn by `scripts/test_film.py` without Blender, so that the page runs at once. It is not the quality for a client.

```bash
blender -b --factory-startup -P scripts/render.py -- draft w 0-179 25 24 10    # every tenth picture, small
blender -b --factory-startup -P scripts/render.py -- clash w 0-179 10 4 5      # nothing may pass through anything else
blender -b --factory-startup -P scripts/render.py -- final w 0-179 100 128 8   # every eighth, then 4, 2, 1
blender -b --factory-startup -P scripts/render.py -- final t 0-179 100 128 8   # the phone has its own camera
python scripts/pack.py                                                          # cut, compress, write src/boxes.json
```

`pack.py` needs the complete film (pictures 0000 to the last one) in `raw/w` and `raw/t`, and single pictures in `raw/stills`. After a new film raise `VERSION` in `src/story.js`.

## Check it

Start `npm run preview`, then in a second window:

```bash
U=http://localhost:5195
node checks/use.mjs $U 1440x810      # uses every control like a visitor, in both languages
node checks/bench.mjs $U 1440x810    # smooth? read newPositions, not only fps
node checks/tour.mjs $U 1440x810     # the tour and every way to stop it
node checks/shots.mjs $U 1440x810    # pictures of every screen -> shots/  LOOK AT THEM
node checks/mid.mjs $U 1440x810      # the changes, frozen part way    LOOK AT THEM
node checks/calm.mjs $U 1440x810     # reduced motion, and no script
node checks/flicker.mjs              # pictures that stand out from their neighbours
node checks/alive.mjs $U 9000        # only if something should move on its own
```

Run each again with `390x844`. The checks open Chrome with graphics acceleration off.

`use.mjs`, `mid.mjs` and the scroll position for `alive.mjs` belong to this example: write them again for your page.

## Show it before it goes online

```bash
node scripts/build_single.mjs concept-name-v1.html    # one file, opens with a double click
```

## What was tested

On 2 January 2027, on Windows 11 with Chrome, graphics acceleration off: everything in "Run it", "Check it" and "Show it", at 1440x810 and 390x844, and screenshots of the single file at 1920x1080. 60 frames and 57 different film positions a second.

**Not tested:** a real phone, other browsers, and the Blender render itself. For `render.py` and `scene.py` only the scene, the movement and the clash check were run (Blender 5.3.1); no finished picture was rendered with them.
