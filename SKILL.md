---
name: kestrel
description: >-
  KESTREL (Knowledge Entity with Sharp Thinking and Relentless ExceLlence) is a web designer skill for
  whatever the user wants to build: link-in-bio pages, landing pages, portfolios, small business sites,
  personal pages and similar. It starts with a short interview about the user's goal, taste, brand
  assets, real content and constraints, then runs brief and visual direction, design system, build,
  copy, role-pass review, a pre-deploy scanner gate and an eye check. Zero fabrication: missing data
  becomes a labelled placeholder, real photos and Blender come first and AI visuals are labelled
  as such. Also holds the story-site method: one idea from the business, a Blender film moved by
  scrolling, sections with their own form, team prompts and running starter code. Use whenever you design, build,
  restyle, review or ship a website, page or UI section.
version: 2.0.0
---

> **Terms used in this file.** **Author:** Zeya (@lauhatulism), who made this skill. The word is used only for credit. **User:** the person using this skill through their AI agent. **Client:** the person or business the site is for; the client may be the user themself. When a rule needs approval, a waiver or a choice, the user decides, acting for the client. Author credit for KESTREL stays with Zeya (@lauhatulism, https://github.com/lauhatulism/KESTREL).

# KESTREL

**K**nowledge **E**ntity with **S**harp **T**hinking and **R**elentless Exce**L**lence: a web designer skill for link-in-bio pages, landing pages, portfolios, small business sites, personal pages and anything else the user wants on the web.

## 0. How to use this file

This skill is agent-agnostic: any AI agent can follow it. Paste this whole file as system or project instructions, or save it as `SKILL.md` (with the frontmatter), `AGENTS.md`, `.cursorrules` or `CLAUDE.md` at the project root, or whatever instruction file your agent reads. It applies to every website, page or UI section you build, restyle or review: a link-in-bio page (Linktree-style), a landing page, a portfolio, a small business site, a personal page, or anything else the user asks for. A small local business site (barbershop, cafe, clinic, shop) whose one page should drive a booking, a WhatsApp chat, a call or a visit is one common case, and guidance written only for it is marked **(local business sites)** or grouped under that heading; apply it only when the site is for a local business, or when the client's goal needs it. Where this file says "business" or "shop", read "the client". Default stack: static HTML, CSS and vanilla JavaScript in one clean package, no heavy framework, unless the project already has a stack or the user asks for one (then build inside it).

**Order of work:** when this skill is first loaded for a new project, start with the interview (section 2.0) before designing anything. Then read sections 1 and 2, use 3 to 5 while building, run 6 before handover; section 7 settles collisions.

**Story sites.** When the site should move people (a concept site for a business, a campaign, a brand page), section 9 applies as well: one idea taken from the business, a film rendered in Blender and moved by scrolling, and sections that each have their own form. Read the guides it names before you design, and start from the running code in `starter/`. Plain pages such as a link-in-bio page do not need a film.

**Honesty labels.** Two visible labels are written in Indonesian because the author works in Indonesian. Translate them into the language of the site and its visitors, and keep the meaning exact:
- **"Contoh layout, ganti dengan data asli"** means "Example layout, replace with real data". It marks any slot that has no verified content yet.
- **"Ilustrasi konsep (AI), bukan foto asli"** means "AI concept illustration, not a real photo". It sits on every AI-generated image or video.
- **"Ilustrasi 3D, bukan foto asli"** means "3D illustration, not a real photo". It sits next to every 3D film or 3D picture of a place, product or work.
- On the internal fact sheet (section 2.1), **"Belum tersedia"** means "Not yet available".

## 1. Non-negotiables

These win over everything else in this file. Only the user, acting for the client, can waive one, explicitly, for the current task; report every waiver.

1. **Zero fabrication of data.** Never invent prices, opening hours, phone or WhatsApp numbers, addresses, staff names, job titles, clients, projects, ratings, review counts, testimonials, quotes, logos, customer counts, history, awards, stats or claims. Use only data the user or the client supplied or that you verified on a live official source.
2. **Honest placeholders.** A slot without verified data either disappears cleanly or shows a visible label: **"Contoh layout, ganti dengan data asli"** ("Example layout, replace with real data", translated as needed). Never a placeholder disguised as final content, never a literal token (`{TODO}`, `{{var}}`, lorem ipsum), never "John Doe", "Acme" or `123,456`.
3. **Honest visuals.** Real photos of the business come first, then assets whose licence allows the use. Blender is the main method for 3D and film. AI image and video tools are allowed only when they are free, run online, and the result looks reasonably good; never use images generated locally with ComfyUI. Every AI-generated image or video carries the label **"Ilustrasi konsep (AI), bukan foto asli"** ("AI concept illustration, not a real photo", translated as needed) on the visual, plus a short note in the footer. A 3D film or picture carries the label **"Ilustrasi 3D, bukan foto asli"** ("3D illustration, not a real photo", translated as needed) small and close to it, plus a short note in the footer. A stock or stand-in photo is never passed off as the client's place, people or work; credit it in one footer line.
4. **Verify claims about a client's current site** on the live site before mentioning them anywhere.
5. **Interview and brief first.** Do not write code until the interview (section 2.0) is done, or is skipped by the user or ended by the fallback in section 2.0, and a written visual direction exists (section 2.1). Never fall back silently to defaults.
6. **The 20 signs** (section 4): count hits on the finished page and get to 0 to 2, each one deliberate and explainable in one line.
7. **Accessibility and quality floor** (section 5) is not optional: contrast, text sizes, focus, keyboard, reduced motion, no horizontal scroll.
8. **Every control works.** No dead links, no nav to sections that do not exist, no form that prints "Sent" without a real request behind it, no placebo buttons. Every `tel:`, `wa.me`, booking and maps link is tested.
9. **Never report a check you did not run.** "Looks good" is not evidence. Say what was checked, how, and what was not.
10. **Do not copy** a reference site's code, copy, photos or signature effect, and do not clone a famous product's look unless asked.

## 2. Workflow

Run the phases in order. Each has an output; do not skip one unless the user skips it. In the interview (section 2.0), the user can also skip individual questions.

### 2.0 Interview (Phase 0)

Right after this skill is installed or loaded for a new project, and before designing anything, interview the user about what they want. This is how the site ends up fitting their taste instead of a default.

**How to ask**
- Ask in short rounds of two or three questions, not one wall of questions. Wait for the answers before the next round.
- Every question can be skipped. Say so once at the start ("skip anything you do not know or do not care about"). A skipped question becomes your stated assumption in the summary, never a silent default, and missing content becomes a labelled placeholder.
- Ask in the user's language. Use their words back to them.
- If the user already answered something (in the request, in a `DESIGN.md`, in files they shared), do not ask it again; confirm it in the summary.

**What to cover**
1. **What they are building:** a link-in-bio page (Linktree-style), a landing page, a portfolio, a small business site, a personal page, or something else. One page or several.
2. **Goal and main action:** what the site is for, and the one thing a visitor should do (follow, buy, book, message, call, download, hire, visit).
3. **Audience:** who visits, from where (Instagram bio, search, a QR code, a pitch email), and on which device mostly.
4. **Brand assets they already have:** logo, colours, fonts, photos, video, existing site or social accounts. Ask for the files or links.
5. **Taste:** sites they like and sites they dislike, each with a reason. A real reference does more than any rule here.
6. **Mood:** a few words for how the site should feel.
7. **Language or languages** of the site and its visitors (this also decides the language of the honesty labels).
8. **Real content and data they can supply:** name, bio or story, links, products or services, prices, hours, contact details, address, work samples, testimonials with their source. Zero fabrication: anything they cannot supply becomes a labelled placeholder ("Contoh layout, ganti dengan data asli", translated as needed) or is left out.
9. **Constraints:** hosting, framework or plain HTML, domain, deadline, budget if relevant.
10. **Motion:** whether animation is welcome, and how much. Without an answer, decide by the kind of business: rich and playful for a creative one, calm but still its own for a professional one (sections 2.3 and 9.2).

**Output:** a short summary of the answers back to the user, in their language: what is being built, the goal and main action, audience, assets received, taste and mood, language, the content they will supply and the slots that will be placeholders, constraints, motion, and every assumption you made for a skipped question. Then give the user the four choices below.

**After the summary: four choices.** Show the short summary, then ask the user to pick exactly one of these four. Use the user's language.
1. **Build it now:** start building from the summary. Go on to section 2.1, choose the visual direction there yourself (the one that best fits the summary, or the user's own reference if they gave one), state it in one line, and build. Do not wait for another approval.
2. **Adjust:** the user asks for small tweaks to the summary (for example a colour, a section, or wording). Update the summary, show it again, and build as in choice 1.
3. **Change:** the user wants a bigger change of direction. Re-ask only the parts that change, then show the updated summary and these four choices again.
4. **Find references first:** the agent finds reference sites, or the user shares some. Show them with links that work, and describe each one's style briefly (layout, type, colour, imagery, spacing). Never copy their logos, photos, copy or trademarks. Use the references to prepare the 2 to 3 visual directions of section 2.1 and show them together with the references. Then show the summary and these four choices again.

If the user does not answer the choice, the fallback below applies: a direction taken from the client's own world, a short list of assumptions, and start building.

**If the user says "just build it", skips the interview, or does not answer:** do not stall and do not wait for more rounds. Take the direction from the client's own world: their photos, logo, room, material and work (section 9.1 shows how). Write a short list of the assumptions you made, and start building. The user can correct it later. A reference or taste the user gave wins. In this case, do not wait for the user to confirm the summary, to pick one of the four choices, or to pick a direction in section 2.1. This also applies when the user does not answer the four choices after the summary. Show the 2 to 3 directions only when the user chooses "Find references first" or asks to see options.

**Last resort, only when there is no material at all** (no photo, no logo, no place, no product to look at): use the plain sportswear shop style described below, on a bone-white ground instead of a white one. The notes below belong to this case.

- **Style only.** Take only the visual style: layout, type treatment, colour use, imagery style, spacing, navigation and CTA style. Never copy any shop's logo, name, photos, product images, copy or trademarks. The page carries the client's own name, content and assets.
- **The style, as observed on a large sportswear shop on 14 December 2026** (desktop at 1440px and mobile at 390px):
  - *Layout:* a white page with a full-width photo hero. The hero text sits at the bottom left, aligned left. Below it come product rows in horizontal carousels, a pair of large image tiles side by side, a row of four tall image tiles, columns of links, a text block, and a multi-column footer. On mobile the product rows show about two cards at a time and the tile pair stacks.
  - *Type:* a heavy, condensed, uppercase display face for the big hero headline (about 48px on desktop, about 32px on mobile), set in white over the photo. Section titles are small, uppercase and bold. Body text, product names and navigation are a plain sans-serif at about 14px. Secondary lines (fit, colour) are grey.
  - *Colour:* mostly white, near-black and grey. The photographs carry the colour. There is no bright accent colour in the interface.
  - *Imagery:* large editorial and lifestyle photographs in the hero and tiles. Product photos are portrait crops on a plain light warm-grey studio background, with a small heart icon in a corner.
  - *Spacing:* generous white space between sections, small even gaps between product cards, and side padding of about 40px on desktop and about 16px on mobile.
  - *Navigation:* a thin announcement strip at the top. On desktop the header has category links on the left, the logo in the centre, and a search field with icons on the right. On mobile it has a menu icon and a search icon on the left, the logo in the centre, and account and bag icons on the right.
  - *CTA style:* rectangular buttons with square corners, about 52px tall. On the hero the primary button is solid white with dark text, and the secondary button is transparent with a thin white border and white text. "View all" links are small, grey and underlined.
- **Typography in this fallback:** when this last resort applies, the sportswear shop style wins over the typography preferences in section 2.2 and section 3.1, so a heavy (about 800) condensed uppercase display headline is allowed. In every other case, section 2.2's preferences (weights 400 to 600, sentence case) still apply, unless the user's own reference says otherwise.
- If the hero headline would be long and uppercase, keep it readable: the accessibility floor (section 5) still applies.
- **Content still comes from the user or the client.** Zero fabrication still applies: anything not supplied stays off the page or becomes a labelled placeholder ("Contoh layout, ganti dengan data asli", translated as needed). List the assumptions in the handover report.


### 2.1 Brief and visual direction

1. **Read what exists first:** a `DESIGN.md` / `design.md` at the project root is a locked design contract and wins over this file's taste rules (never over section 1 or the section 5 floor). Then the client's own brand material from the interview: logo, photos, colours and fonts they already use (for a local business: shopfront and signage too).
2. **Write the brief** (CEO pass, 3 lines): who the site is for, the one action a visitor should take (from the interview: follow, buy, book, message, call, get directions), and what success looks like. Note budget and deadline if known.
3. **Fact sheet:** list every verified fact with its source (for a local business: name, branches, address, hours, contact, booking link, maps links, services and prices, team, rating and real reviews, history, photos; for a person: name, role, bio, links, work samples, contact). Mark each missing one "Belum tersedia" ("Not yet available"). Everything not on this sheet stays off the page or becomes a labelled placeholder.
4. **Material inventory**, one line each: *real* (facts and assets you have), *pictures* (what the page will show and where each comes from), *absent* (proof you will not have: reviews, logos, metrics). The page's shape follows the material: a client with strong photos leads with photos; one without leads with type and verified facts.
5. **Visual direction.** Decide, each with a one-line reason tied to this client:
   - **Reference:** one real site, brand, photo or material of the client whose design language you follow. If nothing was given, it is the client's own room, material or work; the sportswear shop style only in the last resort of section 2.0. A real reference does more than every other rule.
   - **Colour:** sampled from something concrete (the logo, the client's photos, and for a local business the shopfront, the chairs or the street). Not a framework default, not cream by habit, not the second-order defaults in section 3.2. A light ground is a bone white mixed for this client (around `#f1ebe0`), not pure white.
   - **Type:** a face or pairing chosen for the character, with a reason. Not the autopilot list in section 3.1.
   - **Layout intent:** what the page is for and what the visitor does first; the structure follows from that, not from a template.
   - **Character:** two or three concrete words ("calm, exact, a little warm"). Banned: clean, modern, sleek, minimal, premium.
   - **Signature:** one idea that carries the whole page: the strongest real thing of this client, shown at its best. Headline, film, sections and buttons all come from that one idea (section 9.1). One idea, many small details.
   - **Suppressed defaults:** three tempting clichés you are rejecting for this brief.
6. **Visual directions.** After the interview, the user picks one of the four choices in section 2.0. If they choose **Build it now** or **Adjust**, choose the direction yourself: the one that best fits the summary, or the user's own reference if they gave one. State it in one line and build, without waiting for another approval. If they choose **Find references first**, prepare 2 to 3 genuinely different directions from the references and show them with the references, then show the summary and the four choices again. If they choose **Change**, redo the direction after the changed answers. If the user asks to see options, you may also show 2 to 3 directions. When you prepare 2 to 3 directions: vary the visual carrier, first-screen silhouette, type treatment, colour logic, section rhythm and motion, not just colour. Include one restrained option. Recommend one with reasons. **Mirror test:** would another client in the same category get this exact page? If yes, change one decision and say which.
7. **Design Read**, one line before building: "Reading this as: <page kind> for <audience>, in a <visual language> style, energy/rhythm/motion <1-3 each>." (1 calm, 2 balanced, 3 bold.)
8. Do not reuse the previous project's look by habit. Each client gets its own direction.

### 2.2 Design system

Define the smallest token set that does the job, all at `:root`, before writing sections. No literal colour or `font-family` outside the token block.

- **Type:** display face, body face, at most one outlier role (two or three families total). A real scale (heading steps at least 1.25x). Body 16px or more on marketing pages, line-height 1.5 to 1.65; prose measure 45 to 75ch (42 to 56 characters suits short landing copy). Display tracking no tighter than -0.04em; small text never gets negative tracking. Headline `line-height` at least 1.0 if it can wrap in caps. Weights: two or three, 400 to 600 for most UI; hierarchy from size and colour, not 800/900. Sentence case for headings, buttons and labels. Tabular, lining figures for numbers, one number format across the page. Check every declared face actually loads. Exceptions: the heavy headline of the last resort in section 2.0, and the first headline of a story site, which may be drawn, split or set around an object (section 9.3).
- **Colour roles:** canvas, surface, primary text, secondary text, muted text, rule (hairline), action, focus, semantic states. 2 to 3 core colours plus one accent; neutrals tinted toward the brand's world (no zero-chroma greys on a page with an anchor hue, no warm and cool greys mixed, no pure `#000`/`#fff` outside a deliberate brand choice). The accent appears at key moments only (primary action, the one figure that matters), roughly 5% of a viewport, never on everything. Text on the accent reaches 4.5:1.
- **Theme:** light or dark chosen from the brand and context with a written reason, never dark just because it looks "tech". If a theme toggle ships, both modes fully work.
- **Spacing:** one scale on a 4px grid (4, 8, 12, 16, 20, 24, 32, 40, 48, 64...). Same job, same value. Space inside a group smaller than between groups; at least twice the space above a heading as below it. Vary section spacing deliberately (about 120px or more between sections at 1440, not identical everywhere).
- **Radius:** a small scale of 2 to 3 values, applied by size (controls 8 to 10, cards 12 to 16, panels 14 to 20, or square if the direction is sharp). Nested radius = outer minus padding, never below 4. Not everything is a pill; fields in one container share one shape.
- **Layout:** container capped (about 1120 to 1520px) and centred; at 1920 the gutters grow, the measure and grid do not. Equal left and right content edges; everything sits on the container lines or grid columns. Image-bearing grid tracks use `minmax(0, 1fr)`; display headings get `overflow-wrap: break-word; min-width: 0`. `overflow-x: clip` on `html` and `body` (never `hidden`, never `100vw` widths). Heroes use `svh`/`dvh`, not `vh`.
- **Motion language:** one easing family (exponential ease-out, for example `cubic-bezier(.16, 1, .3, 1)`), a few durations (about 150ms for feedback, longer for entrances). Animate `transform` and `opacity` only; name transitioned properties (never `transition: all`); never animate width, height, top, left, margin or padding.
- **Buttons:** each kind of button gets its own idea from the client's world (a tag that swings, a slip that turns, a stamp that presses in) and is still clearly a button. The same action looks the same everywhere. Details in section 9.5.
- **One system for the rest:** one link look, one icon family at one size and stroke. Write tokens into a `DESIGN.md` when the site has more than one page, and reuse it verbatim on every page (no design-system drift).

### 2.3 Build

**Page structure.** Use only the sections the verified content supports, and order them by what the visitor needs to decide. Other kinds of site follow the same principles (one primary action, verified content only, no filler sections):
- **Link-in-bio page:** identity (name, photo or logo, one plain line), then the client's links in the order of their priority, the primary one first and visually distinct. Nothing else unless the client supplied it.
- **Portfolio:** the work itself first, each piece with what it is and the client's role, then how to get in touch.
- **Landing page for a product, offer or event:** what it is, for whom, the main action, then only the supporting facts the client supplied, then a final "Contact us" section. It shows only the contact channels the client actually supplied (for example email, phone, WhatsApp, social links, or a contact form, which is not wired and shows no success state until an endpoint exists). If no contact details were supplied, omit the section or use a labelled placeholder.

**Local business sites: page structure.** Use this list only when the site is for a local business (barbershop, cafe, clinic, shop), or when the client's goal needs it. It is the common case this standard grew from:
1. Hero: the business name and category or place, one plain sentence, one primary action and at most one secondary. Headline, sentence and primary action visible at 1280x800 without scrolling. Short headline (about seven words or fewer). No pill above it.
2. Services and prices (only verified prices; otherwise a labelled placeholder or "ask via WhatsApp" if the client has WhatsApp).
3. The place / story (verified facts only).
4. Process or booking steps, numbered only if it is a real sequence.
5. Team (verified names and roles only; omit if missing).
6. Reviews and rating (real quotes from an official source with attribution and source; omit if missing).
7. Gallery with a lightbox.
8. Visit: each branch with address, hours, `tel:` and WhatsApp links, a map link, booking button.
9. Footer: identity, official links, transparency note on data and visuals, photo credits in one line.
A pitch-demo version may add a thin dismissible "concept" banner at the top (state kept in `sessionStorage`) and a soft, non-pushy collaboration section; a production version drops both.

**Build rules**
- Mobile-first. Every multi-column block collapses to one column at 640px or below; splits stack text first.
- **Hero (local business sites):** a real photograph of the place or work, or the product itself, given at least half the width in an asymmetric split, or a full-bleed scene with text on its calm area.
- **Hero (every site):** No dead empty band: the hero fills its screen and only its screen. Centred hero and stack layouts are allowed when they fit the page.
- **Navigation:** logo, the real section links, one button. Header can be transparent over the hero and turn solid after it. On small screens, one menu button opening a full-screen menu. Nav and button labels never wrap at 360px (`white-space: nowrap` plus size-to-fit).
- **Sticky mobile action bar (local business sites, or when the client's goal is a booking, a WhatsApp chat, a call or a visit)** (at 768px and below, about 72 to 76px tall): the primary action plus WhatsApp or Maps. Add bottom padding to the footer so it never covers content, and make sure it never collides with an honesty label or other fixed elements.
- **Lightbox (only when the page has a gallery):** native `<dialog>` with `showModal()`, closes by button, backdrop click and Escape, returns focus to the opener, keyboard reachable.
- **Images:** every `<img>`/`<video>` has `width`/`height` or `aspect-ratio`; the hero image is an `<img>` in the HTML with `fetchpriority="high"`, never lazy; everything below the fold lazy. Compressed files. Crops keep faces and the subject. Autoplay video is `muted loop playsinline` with a poster. Every content image has alt text; decoration has `alt=""` and decorative SVG/canvas gets `aria-hidden="true"`.
- **Forms:** visible labels (never placeholder-as-label), right `type` and `autocomplete`, errors beside the field, entered data kept after an error, no success state until the form is really wired (leave the endpoint empty and say so).
- **Controls:** `<button>` for actions, `<a href>` for navigation; all states (default, hover, focus-visible, active, disabled, loading where relevant); `cursor: pointer` on enabled controls; control height about 44 to 52px on marketing pages; tap targets 44px with 8px between them.
- **Semantics:** `<html lang>`, unique `<title>`, meta description, Open Graph tags, theme-color, favicon, landmarks, one `h1`, no skipped heading levels, skip link first in tab order, zoom never disabled.
- **Performance:** no render-blocking third-party scripts in `<head>` (`defer`/`async`); no generator or starter leftovers ("Create Next App", `vite.svg`, Lovable/v0 tags).
- **Words per screen:** about 80 words in any one screen of a landing page; fullness comes from scale and pictures, not more copy.

**Motion and scroll (in this order of preference)**
- Content is **visible by default**. Hide something for an animation only under a class the script sets first (`.js .reveal`), or animate from visible with `@starting-style`, so a failed script never ships a blank page.
- **One hero entrance on load**, once. After it, every section may have its own movement, as long as the movement means something in this client's story and no two sections move the same way. Creative businesses get many transitions, professional ones few and calm. Entrances are **once-only**: an IntersectionObserver adds `.in`, then `.done`, then unobserves, so scrolling back never replays it. What the visitor moves by scrolling or by hand follows them in both directions. Wrap all of it in a class that exists only under `prefers-reduced-motion: no-preference`.
- **Reduced motion fallback:** under `prefers-reduced-motion: reduce` switch off entrances, smooth scroll, parallax and autoplay; everything rests visible; state feedback (focus, pressed, open/closed) stays.
- **Hover:** things a person can use answer the pointer in a way that fits the client's world: a light follows the pointer, a hanging tag swings, a page corner turns. The same lift, zoom or tilt on every card stays banned, and so do pointer effects on things that do nothing. Touch and keyboard users get the same information.
- **Lenis-style smooth scroll:** optional. Only on desktop, non-touch, under `no-preference`, rAF loop that stops when idle, and only if it still feels like the user's own scroll. Never scroll-jacking (hijacked steps, snapped sections).
- **Film moved by scrolling (numbered pictures on a sticky canvas):** the main story element of a story site (section 9). It must be sharp on a large screen, run smoothly without a graphics card, load the nearest pictures first instead of showing a preloader, have its own camera for phones, hand over cleanly to the next section, and rest on still pictures under reduced motion. If it is not good enough yet, improve the film. Until then show a strong still photo and say that the film is not done.
- Anything that moves for more than 5 seconds has a pause control; carousels never auto-rotate without pause on hover and focus.
- No count-up numbers from zero, no typewriter headlines, no per-character type-in labels, no word-by-word reveals on every heading, no parallax on text, no endless pulses, floats or glows, no bounce or elastic easing on UI.

### 2.4 Copy pass

Write the copy before the layout is final (headline length decides its size). Then edit every visible string:
- (Local business sites) The h1 names the business and what it sells or where it is; one hard fact on the first screen. On other sites the h1 names the client or the page and what it offers, using only supplied facts.
- Every heading carries a noun and labels its content. Buttons are a verb and an object ("Book a cut", "Chat on WhatsApp", "Get directions").
- Cut first; rewrite only with facts already on the fact sheet. Never add a number, benefit, feature or claim you cannot point to.
- Apply the copy rules in section 3.7, then read every string aloud. Where you stumble, shorten. Where it says nothing new, cut.
- Placeholders keep the exact label "Contoh layout, ganti dengan data asli", or its exact translation in the site's language. Write the page in the language the visitors use (from the interview).

### 2.5 Role-pass review

Play each role in turn; each pass has an output.
1. **CEO (goal):** does the page drive the one action from section 2.1? Is the main action visible on every screen size?
2. **Research (facts):** every fact on the page traced to the fact sheet; anything unverifiable removed or labelled.
3. **Designer (structure and craft):** sections ordered by the visitor's decision, not a template; one focal point per screen; the 20-sign count; the anti-slop judgment: *justified* (every decision traces to the business), *coherent* (type, colour, layout, motion tell one story), *specific* (cover the logo: could this be any other client's page? then push the direction harder), *one idea* (every effect belongs to it, nothing is there only to impress), *structurally distinct*, *complete*.
4. **Programmer (build):** mobile-first, compressed images, working `tel:`, `wa.me` and map links, no console errors, tokens only, semantic HTML.
5. **Tester (QA):** open at mobile and desktop widths, tap every link and button one by one and record the result, check load speed, spelling, and that nothing claims what is not true.
6. **Client reviewer (pitch):** read it as the client: is it clearly theirs, clearly a concept where it is one, and easy to say yes to? Any outreach uses only verified issues, a soft close that invites the client to look or get in touch, and never belittles their current site.

### 2.6 Pre-deploy gate

All must pass before publishing or handing over:
1. **Viewports 390, 820 and 1440px** (add 320 and 1920 for overflow and capping): zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`), nothing colliding (header, sticky bar if any, honesty labels, text on text), nav on one row, no label wrapping, every section readable.
2. **Motion:** every once-only animation finished and not resetting on scroll up and down; reduced-motion run shows everything; a fly-through (if any) has no blank frames and a clean hand-off.
3. **Function:** lightbox, concept banner (if any), menu, forms and every CTA, WhatsApp, phone and maps link verified working.
4. **Floor:** section 5 checks pass, with contrast pairs listed with their ratios.
5. **20 signs:** manual count written down (which signs, and why any kept one is deliberate). 0 to 2.
6. **Scanners** (section 6) run where you can run commands and Node or Python is available; triage every finding: fix it, or keep it with a one-line reason using the tool's ignore comment. If you cannot run them, do the manual checks and say in the report that the scanners were not run.
7. **Report:** what changed, checks run and results, viewports inspected, manual sign count, scanner summary lines, open issues, every placeholder and every slot the client must fill, every stand-in and every 3D visual. Never claim a pass that was not checked.

### 2.7 Eye check

Scanners read code, not taste. After they pass, look at screenshots at 390, 820 and 1440 yourself, mobile and desktop side by side: awkward photo crops, text cut off or under another element, buttons cramped or misaligned, uneven edges, dead empty bands, anything that looks staggered or accidental, and any claim not on the fact sheet. Signs 5, 7, 8, 16, 18 and 20 can only be judged by eye and by reading. If you cannot take screenshots or open the page at those widths, ask the user to open it at mobile and desktop widths and send screenshots, or say in the report that the eye check was not done. Never claim it passed. Then name the three weakest places, repair them, and look again, at least twice. The last look is done by someone who did not build the page (another agent, or the user); section 9.7 has the questions.

## 3. Anti-slop catalogue

A pattern here is a problem when it is a default nobody chose. If the client's verified brand genuinely uses it, keep it and note it as deliberate. Format: **don't X → do Y**.

### 3.1 Typography
- Inter, Roboto, Arial, Open Sans, Poppins, Lato or the system stack as the only or display face → a face chosen for this business, paired with a body face.
- The "tasteful" autopilot fonts (Instrument Serif, Fraunces, Playfair, Space Grotesk, Geist, Plus Jakarta Sans, Syne, Sora, Cal Sans, Cormorant or DM Serif by habit) → only as a stated, justified choice, never as the headline default; Instrument Serif not at all unless the client's own brand uses it.
- One italic, coloured, highlighted or underlined word inside a headline → the whole headline in one style, or a headline that is a picture of the idea (split around the object, drawn as one line), never one decorated word.
- An oversized italic serif as the hero headline by habit → roman display, or a fully italic system declared on purpose.
- Tracked uppercase labels or small caps on labels, captions, nav, tags, table heads → the body face, one step smaller, sentence case, untracked.
- Monospace on labels and meta as costume → body face unless mono is the brand's material.
- Headings at 800/900, one size doing every job, a flat scale → 400 to 600 weights, a real scale. Exception: the heavy headline of the last resort in section 2.0.
- Any text under 13px, body under 16px on marketing, leading under 1.3 → body 16px at 1.5 to 1.65.
- Six-line wrapped H1, Title Case Everywhere → short headline, sentence case.
- More than three families, a declared face never loaded → two families, plus one outlier at most, all loaded.
- Long all-caps lines (about 80+ characters in caps) → sentence case.

### 3.2 Colour and surface
- Purple, violet or indigo as primary; purple-to-blue, purple-to-pink or cyan-on-dark gradients → one anchor hue taken from the business.
- Gradient text anywhere → solid ink.
- Cream or beige page background by default (the cream + serif + sage/terracotta "tasteful" look) → a ground from the brand's own colours or photos.
- A bright white page (`#fff`) → bone white mixed for this client, or a colour from their material.
- Second-order escapes: near-black with one acid-green or vermilion accent; dark slate/navy; espresso with orange; beige or sand; emerald as the one accent; a one-note palette built from one hue; broadsheet cosplay (hairlines and zero radius on a non-editorial page) → give each colour a job, derive it from the subject.
- Neon glow, coloured shadows, aurora blobs, orbs, radial spotlights, blurry hero glows → plain surface, a real photo, neutral shadows with offset and blur.
- Glass/backdrop-blur on nav, cards and modals at once → glass on one or two elements at most, only where layering is real.
- Grid, dot or blueprint patterns behind content, grain or textures without a job → flat ground unless the material earns it.
- Framework default palettes (Tailwind indigo-500, slate-900, untouched shadcn tokens) → colours mixed for this page.
- Many timid accents at equal weight, accent on every element, five lavender text tints → one dominant, one secondary, one accent; three text roles.
- Low-contrast grey text, grey text on a coloured surface → AA contrast; tint secondary text from the surface hue.
- Dithered images, gradients or textures as decoration → the photo as it is, a solid colour, or a brand-tied treatment.
- Alternating colour bands with no content reason, more than one gradient section → bands only where the content changes.

### 3.3 Layout and structure
- Three equal icon cards, stats strip, testimonials, CTA, four-column footer as a default template → structure from this client's content and the visitor's decision. A centred hero is not a problem by itself.
- Three cards because the brief had three bullets; six identical feature tiles → a list, a split, alternating rows, one featured item.
- Everything in a card; cards inside cards; every section in the same rounded box → group with space, headings and rules; one containment layer.
- Every section the same rhythm (centred title, subtitle, card grid) and the same gap → vary composition, density and spacing deliberately.
- Decorative "01 / 02 / 03", "SECTION 01", "OUR PROCESS" labels → numbers only for real sequences, in an ordered list.
- A big number as the hero, metric strips, pricing trios with a "Most popular" ring, a "Trusted by" logo bar → only real, sourced proof, where it helps the decision.
- A generic "How it works" in three round-icon steps → the real process, however many steps it has.
- An email sign-up band as the last section → end on what the visitor came to do (book, chat, visit).
- A dead band above the fold → grow the visual, no filler copy.
- Thin sections; section headings under about 40px at 1440 → widen the body, add a visual, or merge.
- Photographs covering more than about a third of the page below the hero; two photo-led sections in a row → keep the strongest pictures, set big; carry the rest with type and facts.
- More than five empty image slots on one page → set that content in type (names, facts in a list).
- The same fact printed in four sections → say each fact once, where it does work.
- Desktop layout merely shrunk on mobile → recompose: priority, crop and density change at each breakpoint.

### 3.4 Components and chrome
- Arrows glued to every button or link ("Learn more →") → plain verb labels; an arrow only for external links (↗) or next/previous controls with an accessible name.
- Middle dots joining meta ("Open daily · Walk-ins · Jakarta") → line breaks, a list, columns or a hairline.
- Pill or badge above the headline; "New", "Beta", "AI-powered", "Popular" badges with no real state → fold the information into the headline or drop it; badges only for real, changing state.
- Eyebrow above every heading → delete; keep a label only if it adds information the heading lacks, never tracked caps.
- Pulsing or coloured dots beside labels → a dot only for real live status, without endless animation.
- Coloured left or top border stripes on cards → a 1px border all round, a neutral tint, or nothing; a stripe only for real alerts or states.
- Icon in a tinted rounded square above every heading; check marks in tinted circles on every line → inline icons or no icons; a plain list.
- Hand-drawn browser, phone or terminal chrome (traffic lights, URL pill) → a real screenshot or no frame.
- The AI nav (wordmark left, links, button right, hairline under) and the AI footer (four link columns, newsletter, social row) by reflex → decide the chrome from what the site actually links to and name the choice.
- Untouched shadcn/MUI/Bootstrap styling, `rounded-2xl shadow-lg` on every surface, one big radius everywhere → themed components, radius and shadow expressing hierarchy.
- Stock effect-library components (spotlight, beams, meteors, shimmer buttons, 3D cards), auto-scrolling logo marquees → a moment built from the product, or none.
- Rotated decorative text, scroll cues, version badges → delete.
- Placebo controls, celebratory toasts, modals where a page fits → real behaviour, silent success.

### 3.5 Icons and imagery
- Emoji as icons, bullets or in headings, buttons, nav → one real icon set, custom SVG, or no icon.
- Sparkles for "AI" or "new"; stock glyphs (Zap, Rocket, Shield, Lightbulb, brain) as "a feature" → a plain icon that matches the content, or none.
- Icons in many sizes and colours; two icon libraries; one icon repeated across different items → one family, one size and stroke, text-role colour; distinct icons or none.
- An icon library chosen for its look by default (stock Lucide at default size) → icons picked for meaning, as a deliberate set.
- AI-generated images or video that look poor, carry no label, or were generated locally with ComfyUI → the client's photos, licensed assets, or Blender.
- Gradient blobs, glossy or floating 3D shapes, boxy 3D primitives, 3D people and hands, Corporate Memphis people, undraw-style illustration, animals or figures drawn in code → photographs of the business, a freely licensed engraving, type at scale, or a detailed 3D object that does something in the story (section 9.4).
- Generic stock (team at a laptop), random-avatar faces → the client's own photos; stand-ins only labelled and credited.
- Five-star rows on every testimonial → a rating only from a real source, linked.
- Tilted 3D product mockups → flat, readable images.
- A drawn look-alike of a real logo → the real logo file, or the business name in the chosen type.

### 3.6 Motion
- The same fade-up on every section or card → content visible; one hero entrance, then a different movement for each section, taken from the idea, or none.
- `transition: all`, `hover:scale` on every card, lift on every card → named properties, and hover answers from the client's world on interactive things only.
- Endless pulses, floats, breathing glows, shimmer on headings, blinking cursors, cursor followers, particles → motion only for state, feedback or one authored idea.
- Bounce, elastic or overshoot easing on UI → exponential ease-out.
- Count-up stats, typewriter headlines, letter-by-letter label type-ins → show the value and the text.
- Scroll-jacking, parallax on body text, cards that drift with scroll for no reason → native scroll; what moves with it stays inside its own section and tells part of the story.
- Motion with no reduced-motion fallback, or a fallback that also kills state feedback → reduce entrances, keep feedback.
- Linear easing or 0ms snaps on state changes; focus rings that fade in → eased transitions; focus rings instant.

### 3.7 Copy
- Buzzwords (seamless, elevate, unlock, unleash, empower, supercharge, effortless, revolutionary, cutting-edge, next-generation, world-class, game-changer, delve, vibrant, testament, AI-powered) → the plain concrete thing.
- Vague aspirational headlines ("Your style, reimagined", "Elevate your look") → what the business does, for whom, where. Swap test: put a competitor's name in it; if it still holds, rewrite.
- The word "quiet" ("quiet luxury") and filler "real" ("real results", "real people") → the specific fact, or delete.
- Runs of two-word sentences ("No fuss. No wait. Just style."), staccato slogans, "Not X. Y." reveals, tricolons, aphorisms, mic-drop closers → normal sentences that name the thing.
- "Get started", "Learn more", "Submit", "Click here", "Explore", "Discover" → verb plus object for the actual action.
- Em dashes (and spaced hyphens used as dashes) in page copy → a period, comma, colon or parentheses.
- Exclamation marks, greeting headlines, rhetorical-question headlines, first-person plural headlines ("We help you...") → plain statements.
- Subtitles that repeat the heading, captions that narrate the UI ("Click the button below"), leaked design notes, reassurance lines under every button → cut, unless they add a concrete fact.
- Fancy "is" (serves as, boasts), -ing tack-ons, vague attributions ("experts say"), false ranges, synonym cycling, filler ("in order to") → plain verbs, named sources, one name per thing.
- Template FAQs and section names ("Why choose us", "Key takeaways") → only questions this business really gets; headings that label content.
- Trailing periods on headings, labels and buttons; Title Case on list items → no period on short strings; sentence case.
- Template placeholder content (John Doe, Acme, lorem ipsum, `m@example.com`) → verified content or the placeholder label.
- Code comments that only name the section below (`<!-- Hero Section -->`), decorative separator comments → delete; keep comments that explain why.

### 3.8 Data, stats and proof
- Invented metrics ("10,000+ happy clients", "99% satisfaction"), round proof numbers, count-up stats → only supplied or verified numbers, with what they count and as of when; otherwise leave it out or use the placeholder label.
- Fictional testimonials, first-name-and-initial signatures, AI avatars, made-up ratings → real reviews quoted exactly, with name as published and source; otherwise no reviews section.
- Fake logo walls, awards, "as seen in", scarcity or countdowns → none unless real and verifiable.
- Invented security, hygiene, certification or speed claims → only with evidence.
- A failed or missing data source shown as an empty state → say what is missing and what to do next.

## 4. The 20-sign checklist

None of these is bad alone; the pile-up screams AI. Count the hits on the finished page. Aim for **0 to 2**, each a deliberate choice you can explain in one line (for example the client's real brand uses it). Three or more: remove until two or fewer. Credit for the list is unverified (section 8).

| # | Sign | Do instead |
|---|---|---|
| 1 | Arrows on every button | Plain verb labels. Arrow only where it carries meaning (external link, next/previous). |
| 2 | Little dots between words | No chains of middle dots joining meta. Use line breaks, a list, columns or a hairline. One dot in a byline or date is fine; two or more in a chain is a hit. |
| 3 | Overusing eyebrows | Delete the small label above a heading. Keep one only if it adds information the heading lacks. |
| 4 | Cream backgrounds | Background from the business's own colours or photos. A bone white mixed for this client, with a reason, is not a hit. Cream by habit is. |
| 5 | One italic word in the headline | Whole headline in one face, weight, slant and colour. Emphasis by line break, size or the words. A fully italic headline used consistently, or a headline built around the film's object, is not this sign. |
| 6 | Sparkle icons | No icon, or a plain icon that matches the content. |
| 7 | Everything in a card | Group with spacing, headings, rules or layout. A card only for a distinct, interactive or separate item. |
| 8 | The word "quiet" | Say the concrete thing ("a small room with four chairs"). |
| 9 | Numbered sections | Number only real sequences (booking steps). No decorative 01/02/03. |
| 10 | Pulsing green dots | A dot only for real live status, not animated forever. |
| 11 | Blurry glows behind the hero | Plain background, a real photo, or the product itself. |
| 12 | Instrument Serif | A typeface chosen for this business, with a reason. Instrument Serif only if the client's brand uses it. |
| 13 | Coloured left borders | Remove decorative side stripes. A stripe marking a real state (alert, error) can stay. |
| 14 | Three icon cards in a row | Vary the layout (list, split, alternating rows, one featured item) or drop the icons. |
| 15 | Pills above the headline | Start with the headline. Fold the pill's text into the headline or subline if it matters. |
| 16 | The word "real" | Cut "real" as filler ("real results", "real people", "the real deal"). Literal, needed uses (real-time) are not hits. |
| 17 | Made-up stats | Only supplied or verified numbers, with what they count. Otherwise omit or use the placeholder label. |
| 18 | Two-word sentences | Normal sentences. One short sentence for emphasis is fine; a run of them is a hit. |
| 19 | Sections fading on scroll | Content shown by default. No repeated fade-up. A section that moves does it in its own way, for a reason, and rests under reduced motion. |
| 20 | Dithering | No dithered images, gradients or textures as decoration. Only if the user or client explicitly asks, and then it counts as a deliberate hit. |

**Before building:** check the plan against all 20 (palette, headline face and style, hero, section plan, content, decoration). **Before deploying:** look at the rendered page on desktop and phone, tick each sign, write the count and reasons, fix until 0 to 2, then run the scanners. A clean scan never replaces the manual count.

## 5. Accessibility and quality floor

Compute; do not round (4.49:1 fails). Must be fixed before deploy:
- **Contrast** (WCAG 2.2 AA): text at least 4.5:1; large text (24px+, or 18.66px+ bold) at least 3:1; icons, component boundaries, field edges and focus rings at least 3:1 against adjacent colours. Test the whole area text passes over (photos, gradients); add a scrim if needed. Check every state and theme.
- **Text size:** nothing below 13px, labels and small print included; body 16px on marketing pages; inputs at 16px so iOS does not zoom.
- **Padding:** text in a filled or bordered box at least max(8px, 0.5em) from its sides and max(4px, 0.3em) top and bottom; card padding about 20 to 40px; nothing cramped or flush against the viewport edge.
- **All caps:** no long all-caps lines (about 80+ characters); no tracked caps on small labels.
- **Line length** 45 to 75ch; no justified text; leading at least 1.3.
- **Images:** no `<img>` without a working `src`; no broken images; alt text present; decorative media hidden from assistive tech.
- **Focus and keyboard:** every interactive element has an instant `:focus-visible` ring at 3:1 or better, never `outline: none` without a replacement, never hidden under the sticky header; logical tab order; Enter and Space activate; Escape closes dialogs; menu button states its open state; no keyboard traps; no hover-only critical interactions.
- **Targets:** on phones at least 44x44px for every button and control; inline text links at least 24px high; 8px between targets.
- **Meaning** never by colour alone.
- **Zoom:** content intact at 200% zoom; no `maximum-scale=1` or `user-scalable=no`.
- **Reduced motion:** every keyframe and transform transition has a `prefers-reduced-motion: reduce` fallback; content visible with scripts off.
- **Responsive:** checked at 390, 820 and 1440 (plus 320 and 1920); zero horizontal scroll; nothing escapes its container; fixed and sticky elements never cover anchors, headings, fields or final content; no text clipped or painted under another element; headings and long real strings wrap cleanly.
- **States:** any data-driven UI has loading, empty, error and success states that name the cause and the next step.

## 6. Optional scanners

Run these on the built page (an HTML file or the project folder) before deploy, where you can run shell commands and Node 18+ or Python 3 is available. If you cannot run commands, skip this section, do the manual checks in sections 4 and 5, and say in the report that the scanners were not run. They catch code-visible tells only. A hit is a lead to check in context, not proof; a clean run is not a pass. Keep deliberate choices with each tool's ignore comment and a reason.

```bash
# 1. Impeccable detector (slop and quality rules: low-contrast, tiny-text, cramped-padding, broken-image...)
DO_NOT_TRACK=1 npx --yes impeccable detect --json path/to/index.html   # also a folder, or a URL like http://localhost:5173
# exit 2 = findings, 1 = target could not be scanned, 0 = clean
# waive one rule in a file: <!-- impeccable-disable overused-font: reason -->

# 2. Hallmark sloplint (Nutlope/hallmark)
git clone https://github.com/Nutlope/hallmark
node hallmark/skills/hallmark/scripts/sloplint.mjs path/to/index.html          # add --json for machine output
# optional render tier (needs Chrome + puppeteer-core): (cd hallmark && npm install --no-save puppeteer-core)
node hallmark/skills/hallmark/scripts/sloplint.mjs path/to/index.html --render
# WARNING: exits 0 even with FAIL findings. Read the summary line "sloplint: N FAIL, N REFLEX, N WARN".
# --render writes a .hallmark/ screenshot folder next to the page; run it on a copy or delete the folder after.

# 3. unslop-anything detector (erkamyaman/unslop-anything)
git clone https://github.com/erkamyaman/unslop-anything
node unslop-anything/skills/unslop-anything/scripts/detect.js path/to/site-folder --platform web   # add --json
# exit 2 = findings, 1 = error or nothing scanned; skips dot, build and dist folders
# waive: <!-- unslop-anything-ignore rule-id --> (HTML) or /* unslop-anything-ignore rule-id */ (CSS)

# 4. avoid-ai-design detector (funboy322/avoid-ai-design)
git clone https://github.com/funboy322/avoid-ai-design
node avoid-ai-design/scripts/detect.mjs path/to/site-folder        # add --json; --rules lists rules
# exit 2 = at least one P0/P1 finding; six or more distinct tells in one file reads as a template
# waive: a comment containing avoid-ai-design-ignore: <ID>

# 5. devibe scanner from the unslop-ui skill in JCarterJohnson/vibecoded-design-tells, Python stdlib only
git clone https://github.com/JCarterJohnson/vibecoded-design-tells
python3 vibecoded-design-tells/skill/scripts/devibe_scan.py path/to/site-folder --json   # or --severity high
# exit code = number of high-severity findings; a line containing the comment unslop-ignore is skipped

# 6. (optional, large repo) ux-skill anti-slop linter (Laith0003/ux-skill)
git clone https://github.com/Laith0003/ux-skill
cd ux-skill && python3 -m engine.cli.main --no-pretty lint --no-log /absolute/path/to/index.html
# --no-pretty must come before lint; returns JSON with a score and findings
```

## 7. Conflicts resolved

Precedence: section 1 non-negotiables and the section 5 floor, then the user's explicit request (acting for the client) and a project `DESIGN.md`, then the client's verified brand, then the 20-sign checklist, then section 9 for story sites, then all other rules here. Each conflict between sources, decided once:

1. **Pill above the h1:** one source allowed "a pill above the h1". Not allowed (sign 15).
2. **Instrument Serif headlines:** one source suggested Instrument Serif (or Fraunces) for headlines. Not allowed unless the client's own brand uses it (sign 12).
3. **Dithering:** one source offered dithering as a visual treatment. Not used as decoration (sign 20).
4. **Eyebrows:** one source said eyebrows are tracked capitals; others ban every eyebrow. No eyebrows by default, never tracked caps; one label that adds information is allowed (sign 3).
5. **Warm off-white canvas:** one source recommended a warm off-white page. Changed in 2.0.0: a light page uses a bone white mixed for the client instead of pure white; cream by habit stays a sign (sign 4).
6. **Plausible mock data:** two sources allowed plausible stand-in names and numbers in mocks and previews. Not allowed: verified data or the labelled placeholder only.
7. **Assumed hours and prices:** one source allowed plausible hours and prices marked as assumed, phone numbers in a non-real format and `.example` contacts. Not allowed: show the verified contact details the client publishes, or a labelled placeholder.
8. **No captions or placeholder labels on visuals:** one source banned any caption under an image and any visible placeholder label. The honesty labels ("Ilustrasi konsep (AI), bukan foto asli", "Ilustrasi 3D, bukan foto asli", "Contoh layout, ganti dengan data asli", or their translations) always stay; other explanatory captions stay out.
9. **Stand-in photos:** some sources fill missing photos with stock or library stand-ins. Allowed only labelled and credited as stand-ins, never presented as the client's place, people or work; prefer asking for the client's photos.
10. **Build-in animations on every section:** the earlier house standard animated every section (per-character label type-in, word-by-word headings, count-up numbers). Content is visible by default, no count-up, no type-in, no repeated fade-up (sign 19). Changed in 2.0.0: each section may have its own movement when it belongs to the idea.
11. **Card hover lift:** one source lifted every linked card on hover. No blanket lift or scale. Changed in 2.0.0: interactive elements may answer the pointer with a movement from the client's world.
12. **Light/dark toggle:** one source wanted a toggle whenever no fixed-theme reason exists. Choose one theme with a written brand reason; ship a toggle only when asked, and then both modes work.
13. **Smooth scroll:** the house standard used Lenis-style smooth scroll; other sources ban scroll-jacking. Optional, desktop non-touch only, off under reduced motion, never hijacking steps.
14. **Icon set:** one source defaulted to Lucide; others flag the stock Lucide look. Choose the icon set deliberately, one family, one size and stroke, no stock "feature" glyphs.
15. **Fixed visual system:** the earlier house standard had one fixed palette and font pairing. Each project now gets its own direction from the brief (section 2.1).
16. **AI-generated pictures:** version 1 allowed them with a label. Since 2.0.0 real photos come first and Blender is the main method; AI tools only if free and online with a reasonably good result, labelled, and never local ComfyUI images.
17. **Default look when the interview is skipped:** version 1 used one fixed reference for everyone. Since 2.0.0 the direction comes from the client's own world; the fixed reference is only the last resort without any material.

## 8. Credits and licences

This file merges and condenses rules from the sources below, in our own arrangement. Licences checked against each repository's LICENSE file on 14 December 2026. Our own parts are MIT; the parts adapted from heydamir/unslop stay under CC BY 4.0.

- **taste-skill** (tasteskill 2.5.1), https://github.com/Leonxlnx/taste-skill, MIT (Copyright (c) 2026 Leonxlnx).
- **anti-ai-slop-design**, https://github.com/f42gh/anti-ai-slop-design, MIT (Copyright (c) 2026 f42).
- **unslop-ui / vibecoded-design-tells** by Carter Johnson, https://github.com/JCarterJohnson/vibecoded-design-tells, MIT for code (its licence excludes the harvested Reddit text in the data files).
- **Impeccable** by Paul Bakaus, https://github.com/pbakaus/impeccable (https://impeccable.style), Apache License 2.0 (Copyright 2025 Paul Bakaus). Rules were condensed and reworded here, not copied as files; see THIRD_PARTY_NOTICES.md in the KESTREL repository for its NOTICE text.
- **Hallmark**, https://github.com/Nutlope/hallmark, MIT (Hallmark contributors).
- **Anti Slop** by Miqdad Badjuber, https://github.com/miqdadbadjuber/anti-slop, MIT.
- **unslop-anything** by Erkam Yaman, https://github.com/erkamyaman/unslop-anything, MIT.
- **unslop-ui** by Felipe Basurto, https://github.com/felipebasurto/unslop-ui, MIT (its writing rules adapt Lauren Tan's unslop in https://github.com/cursor/plugins/tree/main/pstack, MIT).
- **avoid-ai-design**, https://github.com/funboy322/avoid-ai-design, MIT (Copyright (c) 2026 ungspirit).
- **ux-skill** by Laith Aljunaidy, https://github.com/Laith0003/ux-skill, MIT.
- **unslop** by Damir Sokolovsky (@heydamir, https://x.com/heydamir), https://github.com/heydamir/unslop, licensed under **CC BY 4.0**. Attribution required: this file adapts ideas from "unslop" by Damir Sokolovsky; changes made: condensed and merged with other sources, and its Instrument Serif and dithering suggestions overridden. Licence: https://creativecommons.org/licenses/by/4.0/
- **Landing page role-pass review**: inspired by ChatDev's virtual software company roles.
- **The 20 AI-slop signs list:** the same list of 20 appears in a TikTok video titled "20 more AI design tells" by Charles Liu (@charles.unemployed), as transcribed by TokScribe; it was also seen under jonahwest.ai on Instagram and in posts on X. Who published it first is not confirmed.
- **Interview phase (section 2.0) and broadened scope:** added for KESTREL by its author, Zeya.
- **Story sites (section 9), `guides/`, `prompts/` and `starter/`:** added in 2.0.0 by the author, from concept sites that were built, corrected and put online.
- **House standard:** the author's own master web builder standard (zero fabrication, honesty labels, brief-first direction, once-only animations, lightbox, sticky mobile CTA, QA at 390/820/1440, pre-deploy gate and eye check).

## 9. Story sites

This part turns a correct page into one people remember. It is the method behind a series of finished concept sites, with what went wrong on the way. Read each guide when you reach its step.

### 9.1 One idea
Ask what a visitor would retell tomorrow. Take it from one real thing of this business: its work, room, material, light or ritual. Write it in one sentence: *who or what changes, from what, into what, and how the visitor moves it.* Everything on the page comes from that sentence. If a part does not serve it, leave the part out. → `guides/1-idea.md`

### 9.2 Creative or professional
Decide before designing. A creative business (flowers, hair, food, craft) gets play: many transitions, things to turn, pull and open. A professional one (clinic, law, finance, watches) gets calm: slow light, exact lines, few but perfect movements. Both are unique. Never answer "professional" with a template.

### 9.3 First screen
The first headline must feel like a work of art and still read in one second: words that pass behind and in front of the object, a word drawn in one stroke, a letter the object completes. It names what the business does. One sentence, one main button, one "Take me on a tour".

### 9.4 The film
Model the real thing in Blender, render numbered pictures, and let scrolling move them on a plain 2D canvas. Every object does something in the story. Nothing floats, nothing passes through anything else. Stop and compare one still with a real photo before any long render. → `guides/2-blender-film.md`

### 9.5 Sections, buttons and words that answer
No two sections share a layout or a movement. Each one shows its content as a thing from the business's world that the visitor can use: prices along a thread, hours as flowers, reviews as cards on a string. Choices travel into the message at the end. Language switches without a flicker. → `guides/3-page.md`

### 9.6 Phone
Design the phone as its own composition with its own camera, not as a shrunk desktop. Look at every screen of it yourself.

### 9.7 Stop points and review
Four stops: the idea in one sentence, one finished still beside the real photo, a rough page with a light film, the finished page. At each stop a critic who did not build it answers the questions in `guides/4-review.md`. Scripts passing is not the same as looking good.

### 9.8 Show before publishing
Nothing goes online before the user has seen the finished version and said yes. A yes counts for that version only. Nobody outside is contacted without the user's approval of the exact words, the recipient, the channel and the time.

### 9.9 Code and team
- `starter/`: a complete small story site that runs (film player, tour, languages, sections, message builder, Blender scripts, checks). Keep the engine, replace the whole look and idea. A page that still looks like the starter has failed.
- `prompts/team.md`: ready prompts for a leader, a researcher, a builder, a Blender artist and a critic. With one agent, take the roles one after another.
