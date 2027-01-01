# 4. Review, failures, delivery

A builder sees what they meant to build. So the critic is never the builder. With one agent, start a fresh session and give it only the page, the sentence and this file.

## Four stop points

Work stops until the critic has answered.

1. **The idea** in one sentence, before any code.
2. **One finished still** beside a real photo, before any long render.
3. **Rough page with the thin film**, desktop and phone, before the details.
4. **The finished page**, before it is shown to the user.

## Questions for the critic

Answer with what you see, at which place, at which screen size. "Looks good" is not an answer.

1. Cover the name. Which business is this? Could it be another one?
2. What would you tell a friend about this page tomorrow?
3. Is the first headline a piece of art, or text on a picture?
4. Name each object. Is there one that a stranger would name wrongly? Is there one without a job?
5. Does anything float, pass through something else, look like plastic, like a game, like a toy?
6. Which two sections look most alike? Change one.
7. Scroll very slowly through the film. Where does it step instead of glide?
8. Wait ten seconds without touching. Does what should be alive really move?
9. Use every control with a finger, then with the keyboard. What did not answer?
10. Read every sentence aloud in both languages. Which one would nobody say?
11. Which statement has no source?
12. Which three places are the weakest? (There are always three.)

The builder repairs the three weakest places, then the critic looks again. At least two rounds. If the same problem comes back after two repairs, change the approach instead of adjusting it a third time.

## A passing script is not a look

Scripts find overflow, errors, small text and slow frames. They do not see a cow that looks like a pig. Open every picture from `checks/shots.mjs` and look at it at full size. Never write "checked" for something only a script has seen, or for something nobody has seen.

## Failures that happened, and the repair

| What the user saw | Cause | Repair |
|---|---|---|
| "The animation is broken" | too few pictures, one every 25 px | more pictures, mix the nearest two, measure `newPositions` |
| Water that stands still | effect ran, but changed almost no pixels | compare two screenshots one second apart |
| An animal nobody recognised | drawn in code, then repaired in code | a freely licensed engraving, stranger test |
| "Looks like a template" | sections from habit: cards, three columns, fade-up | start again from the sentence, one form for each section |
| A cheap object after a night of rendering | no comparison before the long render | stop point 2 |
| Wrong facts and captions | written from memory | every statement gets a source, the researcher checks the finished page |
| A dish already chosen in the booking form | demo data left in | nothing is chosen that the visitor did not choose |
| Text about how the page was made | the agent talking about its work | delete it. The page speaks about the business only. |
| Tiny grey text on buttons | browser default typeface in `button` | `font: inherit` |
| Words hidden behind the bottom bar | phone never looked at | look at every phone screen in both languages |
| Language switch flickers | both pages faded at once | the new page covers the old one, no fading |
| "All checks passed", but it was ugly | the builder was the critic | another agent, with these questions |
| Two agents overwrote each other | same files | split by files, one owner for each |

## Check list before showing it

- [ ] `checks/use.mjs`, `bench.mjs`, `tour.mjs`, `shots.mjs` at 1440x810 and 390x844; `flicker.mjs` once
- [ ] every screenshot looked at, both languages
- [ ] text and buttons also fine at 820 and 1920 wide
- [ ] section 5 (contrast, focus, reduced motion) and the 20 signs in `SKILL.md`
- [ ] each fact traced to a source, each asset to a licence
- [ ] honesty labels visible: concept, 3D illustration, example content
- [ ] older versions kept, new version number

## Report

Result first, in simple words: what it is, the link or file, what is uncertain, what was not checked, and the one decision that is needed. No list of everything that was done.

## Going online

Only after the user has seen this version and said yes. Then open the live address and check it again there. Contacting the business is a separate step with a separate yes: exact words, recipient, channel, time.
