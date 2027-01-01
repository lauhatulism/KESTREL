# Changelog

All notable changes to KESTREL are listed here.

## [2.0.0] - 2027-01-02

### Added
- `SKILL.md` section 9, Story sites: one idea from the business, creative or professional, first screen, Blender film, sections that answer, phone, stop points, show before publishing.
- `guides/`: four guides (idea, Blender film, page, review and failures).
- `prompts/team.md`: start text, prompts for leader, researcher, builder, Blender artist and critic, templates for brief and delivery.
- `starter/`: a small example site that runs, with film player, tour, two languages, order form, Blender scripts and checks.
- `README.md`: how to use the skill in Antigravity.

### Changed (author decision: where old and new rules collide, the new one wins)
- AI-generated pictures: allowed with a label → still labelled, but only from free online tools with a reasonably good result, never generated locally with ComfyUI. Real photos come first, Blender is the main method, and 3D carries its own label.
- Skipped interview: one sportswear shop style for everyone → direction from the client's own world. That style only as the last resort without any material, and on bone white.
- Motion: at most one or two moments on the page → each section may have its own movement when it belongs to the idea; many for creative businesses, few for professional ones.
- Scroll film: optional, better a still → the main element of a story site, with quality numbers.
- Hover: one plain signal → an answer from the client's world on things that can be used. The same lift on every card stays banned.
- Buttons: one primary and one secondary style, one shape → each kind of button has its own idea and is still clearly a button.
- Headline: one style only → may be built around the object. One decorated word stays banned.
- Light pages: off-white only as an exception → bone white mixed for the client, never bright white. Cream by habit stays a sign.
- 3D objects: banned → detailed objects with a job in the story are allowed. Floating, glossy or boxy shapes, people, hands and animals drawn in code stay banned.
- Review: one look, one round of repairs, stop → name the three weakest places, repair, at least twice, and the last look is by someone who did not build it.
- Smallest text: 11 to 12 px → 13 px. Touch targets on phones: 44 px preferred → required.

- Business names: no real business is named as an example or style reference any more. Credits to the sources stay.

Everything else from 1.0.0 stays.

## [1.0.0] - 2026-12-14

### Added
- `SKILL.md`: the KESTREL web designer skill, merged from the author's earlier web design standard and the sources listed in `THIRD_PARTY_NOTICES.md`.
- Section 2.0, Interview (Phase 0): before designing anything, the agent asks short, skippable rounds of questions about what is being built, the goal and main action, audience, brand assets, taste, mood, language, real content, constraints and motion, then summarises the answers.
- Scope covers link-in-bio pages, landing pages, portfolios, small business sites and personal pages. Local business guidance stays as one case.
- English explanations of the Indonesian honesty labels, with a note that they can be translated.
- An owner line at the top that names the author and tells users to put their own name there.
- `AGENTS.md`, generated from `SKILL.md` by `scripts/build-agents.sh`.
- `README.md`, `LICENSE`, `THIRD_PARTY_NOTICES.md`, `CHANGELOG.md` and `CITATION.cff`.

### Changed
- Pre-upload review (14 December 2026): in `README.md`, the acronym line now comes right after the title, followed by the note for AI agents. The file list now includes `README.md` and `.gitignore`.
- Pre-upload review: in section 2 of `SKILL.md`, the sentence about skipping phases was reworded so it is clear that the owner can skip a phase, and can also skip individual interview questions. `AGENTS.md` was regenerated.
- Pre-upload review: added `.gitignore`.
- Author decisions (14 December 2026), local business scope: rules written for local business sites are now labelled **(local business sites)** or grouped under "Local business sites: page structure", and apply only when the site is for a local business or the client's goal needs them. This covers the local business page structure (branches, hours, maps), the hero photo rule, the sticky mobile action bar, the lightbox (only when the page has a gallery) and the h1 rule. The rules themselves are kept. Universal rules (accessibility, performance, honesty, zero fabrication) stay universal.
- Author decisions: interview fallback. If the user says "just build it", skips the interview, or does not answer, the agent does not stall. It uses the visual style of a large sportswear shop as the default reference (style only, never its logo, name, photos, product images, copy or trademarks), writes a short list of its assumptions, and starts building. The user can correct it later. Zero fabrication still applies. Section 2.0 describes the style as observed on 14 December 2026.
- Author decisions: centred layouts. Removed the rules that discouraged centred hero or stack layouts: in section 2.3, "Centered stacks only for a short hero with no visual. Long headlines align left."; in section 3.3, "Centered hero" from the list of template patterns, and "Hero with everything on one centred axis, or" with its fix "break one alignment". Section 2.3 now says centred hero and stack layouts are allowed when they fit the page. No item in the 20-sign checklist was about centred layouts, so the numbering is unchanged.
- Author decisions: terms. The "Owner: Zeya" note is replaced by three defined terms: Author (Zeya, @lauhatulism, who made this skill, used only for credit), User (the person using this skill through their AI agent) and Client (the person or business the site is for, which may be the user). Every "owner" in `SKILL.md` now uses the right term. The user, acting for the client, waives non-negotiables and approves choices.
- Author decision: in section 2.3, the "Landing page for a product, offer or event" structure now ends with a "Contact us" section that shows only the contact channels the client supplied, or is omitted or uses a labelled placeholder if none were supplied. The link-in-bio and portfolio structures are unchanged apart from the term "owner" becoming "client".
- Author decision: agent-agnostic. `SKILL.md` says it is agent-agnostic and adds "or whatever instruction file your agent reads". The pre-deploy gate, the eye check and section 6 now say what to do when the agent cannot run commands, run scanners or take screenshots: do the manual checks, ask the user for screenshots, and say in the report what was not run. `README.md` replaces "Who it is for" and "Install" with "Use with any agent", listing file conventions checked against the docs of Claude Code, Codex, Gemini CLI, Windsurf and GitHub Copilot, and "or paste as project instructions" where a convention was not verified. The README "Make it yours" note about the owner line is replaced by a "Terms" section.
- `AGENTS.md` regenerated from `SKILL.md`.
- Author decision: when the interview fallback applies (the user says "just build it", skips the interview, or does not answer), the sportswear shop default style wins over the typography preferences in sections 2.2 and 3.1, so a heavy (about 800) condensed uppercase display headline is allowed. When the user answers the interview, weights 400 to 600 and sentence case still apply, unless the user's own reference says otherwise. Written in sections 2.0, 2.2 and 3.1.
- Author decision: after the interview, the "Ask them to correct it" step is replaced by four choices shown with the summary: build it now, adjust, change, or find references first. "Change" and "Find references first" end by showing the summary and the four choices again. The 2 to 3 directions in section 2.1 are now prepared and shown inside "Find references first" (or when the user asks to see options); for "Build it now" and "Adjust" the agent chooses the direction and builds. If the user does not answer the choice, the sportswear shop fallback applies. README updated to match.
- Polish before publishing: in README "How it works" step 1, a repeated "does not answer" was removed. In the README file table, "how to install it" became "how to use it with any agent". In sign 13, "Colored" became "Coloured". The devibe scanner credit now names the unslop-ui skill in JCarterJohnson/vibecoded-design-tells. The CITATION.cff author name is now Lauhatulism.
