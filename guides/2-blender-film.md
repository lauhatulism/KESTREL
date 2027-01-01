# 2. The Blender film

Pictures are rendered before, and the page only shows them. This gives film quality, runs on phones, and runs on computers without graphics acceleration. Do not draw the story object in Three.js, CSS or SVG.

## Model the real thing

1. Collect five or more photos of the real object from different sides. Model from them, in real sizes.
2. Free surfaces and objects: [Poly Haven](https://polyhaven.com) (CC0). Anything else only when the licence allows commercial use. Write down name, author, licence and link.
3. **Every edge has a small bevel**, 2 to 12 mm on furniture, less on small things. Nothing is perfectly sharp.
4. **Every surface is uneven:** bump, changing roughness, slight colour changes. Plastic looks come from one flat value.
5. **Round things need smooth curves:** at least 128 points around and a smooth profile line. A profile made of straight pieces looks like a turned table leg.
6. **No copies:** leaves, coals, plates, books differ in size, angle and colour.
7. Thin things let light through: petals, paper, cloth, leaves need some translucency.
8. Liquids and glass have real thickness and a rim where they meet the wall.
9. Let things rest, hang and stack as gravity would. Nothing floats. Nothing passes through anything else.

**Do not model** people, heads or hands, and do not draw animals in code. An animal drawn in code looked like a pig in one project and like a monster after the repair. What worked was an old engraving with a free licence, and the **stranger test**: show the picture alone to someone and ask "what is this?" If the answer is not the right word at once, replace it.

## Light and camera

- One main light with a reason (window, lamp, fire), one weak fill, one light from behind for the edge. Large, soft lights. Warm against cool.
- Lens 50 to 90 mm for an object, 28 to 50 mm for a room at eye height. Slight depth of field.
- Movement with a slow start and a slow end (quintic easing). No sudden turns. Never nearer than 8 cm to anything.
- **Two cameras:** wide and tall. The phone film is not a cropped desktop film.
- Same seed in every picture, or the grain shimmers.

## Settings that worked

| Setting | Value |
|---|---|
| Engine | Cycles, graphics card (OptiX if there is one) |
| Samples | 96 to 128, adaptive, threshold 0.02 |
| Denoiser | OpenImageDenoise with albedo and normal |
| Colour | AgX, medium high contrast or Punchy |
| Background | transparent for an object, so words can pass behind it |
| Large screens | at least 2560 px wide for a full scene, 1500 px high for a cut-out object |
| Seed | fixed |
| Files | WebP, quality 72 to 80, cut to the visible part |

`starter/scripts/render.py` holds these settings. `scene.py` shows the two functions it needs: `build` and `pose`.

## Movement as numbers

Write the story as a table of picture numbers, like `ROAD` in `starter/scripts/scene.py`. One function returns every position for a picture number. So any picture can be rendered alone, in any order, and the page knows exactly when something happens.

When parts come together (stems, stones, dishes), do not guess their places. Place them one after another and push each one out of the others until the clash check is empty. Save the result with a fixed seed.

## How many pictures

A film lags when there are too few pictures, even when the page runs at 60 frames per second. In one project 180 pictures were spread over 4,570 px of scrolling: one picture every 25 px, about 11 new pictures a second when scrolling slowly. It looked broken.

- Aim for one *different position* every 4 px or so, and at least 50 a second at reading speed.
- Two ways to get there: more pictures (300 to 500 and up), and mixing the two nearest pictures on the canvas, as `starter/src/film.js` does. Mixing only hides small steps. If an object moves more than its own edge width between two pictures, render the pictures in between.
- Measure with `checks/bench.mjs`: read `newPositions`, not only `fps`.

## Render in layers

1. **Drafts:** every 10th picture, 25% size, few samples. Look at all of them as one sheet.
2. **Clash check:** `render.py -- clash`. It must list nothing unexpected, in both shapes.
3. **Stop point 2:** three full-size pictures: beginning, turning point, end. Put the best one **beside a real photo** of the same kind of thing. Ask the critic: which one is the photo, and why? Repair what gives it away. Repeat until the answer takes a moment.
4. **Measure** three pictures, multiply, and tell the user the real time before a long render.
5. **Final, thin first:** every 8th picture, put it on the page, look. Then every 4th, 2nd, and all. A mistake then costs minutes, not a night.
6. **Flicker check:** `checks/flicker.mjs` lists pictures that stand out from their neighbours.

If several agents share one computer, agree who renders. Two renders at once make both slow.

## Joining a photo and the film

When the film starts from a photo, the first picture must match its viewpoint, light and colour. Lay the draft over the photo at half transparency and correct position, angle and lens until floor lines, windows and furniture meet. The change is then not noticed.

## Label

Next to every film: "3D illustration, not a real photo", in the language of the page. Never present a modelled room, dish or work as the client's own.
