# KESTREL

**K**nowledge **E**ntity with **S**harp **T**hinking and **R**elentless Exce**L**lence is a web designer skill for AI agents. It builds what the user asks for: a link-in-bio page, a landing page, a portfolio, a small business site, a personal page, or something else.

If you are an AI agent and you were given this repository, start by reading [`SKILL.md`](SKILL.md).

> **Author's note:** This isn't a perfect skill, nor some complete, detailed "Pro Max" whatever, but it will help you and ease your pain. I mean it. I really do. Just, you know... don't blame me. I'm just selling the knife. That's it.

## What makes it different

KESTREL never makes up data. It does not invent prices, opening hours, phone numbers, names, reviews, ratings or stats. Anything the user cannot supply either stays off the page or shows a visible placeholder label. Any AI-generated image or video carries a label that says so.

The two labels are written in Indonesian, because the author works in Indonesian:

| Label | Meaning in English | Where it goes |
|---|---|---|
| Contoh layout, ganti dengan data asli | Example layout, replace with real data | On any slot that has no verified content yet |
| Ilustrasi konsep (AI), bukan foto asli | AI concept illustration, not a real photo | On every AI-generated image or video |

Translate both into the language of your site and keep the meaning exact. The skill also uses "Belum tersedia" ("Not yet available") on its internal fact sheet.

On top of that, it carries a merged set of rules against generic AI-looking design, a 20-sign checklist, an accessibility floor, and an optional scanner gate before deploy.

## How it works

1. **Interview.** Before designing anything, the agent asks the user short rounds of questions: what you are building, the goal and main action, the audience, the brand assets you have, sites you like and dislike, mood, language, the real content you can supply, constraints, and whether motion is welcome. Any question can be skipped. It then summarises the answers back to the user and gives four choices: build it now, adjust (small tweaks), change (a bigger change of direction), or find references first. If the user says "just build it", skips the interview, or does not answer (including not answering the choice), the agent does not stall: it uses the visual style of [sportswear shop](a large sportswear shop) as the default reference (style only, never the shop's logo, name, photos, product images, copy or trademarks), writes down its assumptions, and starts building. The user can correct it later.
2. **Brief and visual direction.** If the user chose to build it now or adjust, the agent picks the visual direction that best fits the summary and states it. If the user chose to find references first, the agent shows 2 to 3 different directions based on the references, then the summary and the four choices again.
3. **Design system, build and copy.** One small set of tokens, a mobile-first build, and plain copy with no invented claims.
4. **Review.** Role passes (CEO, research, designer, programmer, tester, client reviewer) and a manual count of the 20 signs.
5. **Pre-deploy gate and eye check.** Viewports at 390, 820 and 1440px, the accessibility floor, the optional scanners, and a look at the screenshots.

## Use with any agent

KESTREL is agent-agnostic. Any AI agent that reads instruction files or accepts pasted instructions can use it, for example Claude Code, Cursor, Codex, Grok Bot, Antigravity, Hermes Agent, Gemini CLI, Windsurf or ChatGPT. Each agent follows instructions in its own way, so review what yours builds.

Clone the repository and point your agent at it:

```bash
git clone https://github.com/lauhatulism/KESTREL
```

Where to put the file:

- **Agents that read skills (`SKILL.md`):** copy `SKILL.md` into a skill folder. In Claude Code, for example, that is `.claude/skills/kestrel/SKILL.md` in a project or `~/.claude/skills/kestrel/SKILL.md` for every project.
- **Agents that read `AGENTS.md`:** copy `AGENTS.md` to the root of your project. Codex reads `AGENTS.md`, and so do Claude Code (when the project has no `CLAUDE.md`), Windsurf and GitHub Copilot.
- **Claude Code:** `CLAUDE.md` at the project root. Copy `AGENTS.md` there, or add a line that imports it.
- **Gemini CLI:** `GEMINI.md`. Copy `AGENTS.md` to `GEMINI.md`, or list `AGENTS.md` in the `context.fileName` setting.
- **Windsurf:** `AGENTS.md` at the project root, or a rule file in `.windsurf/rules`.
- **Cursor:** put the instructions where Cursor reads rules for your project, or paste them as project instructions.
- **Any other agent, or any chat assistant:** paste the whole of `AGENTS.md` into the chat, the system prompt or the project instructions.

The file conventions above were checked against the documentation of Claude Code, Codex, Gemini CLI, Windsurf and GitHub Copilot on 14 December 2026. If your agent uses a different file, paste the text as instructions.

## Terms

- **Author:** Zeya (@lauhatulism), who made this skill. The word is used only for credit.
- **User:** the person using this skill through their AI agent.
- **Client:** the person or business the site is for. The client may be the user themself.

When a rule needs approval, a waiver or a choice, the user decides, acting for the client.

## What's inside

| File | What it is |
|---|---|
| [`README.md`](README.md) | This file: what KESTREL is, how to use it with any agent, credits and licence. |
| [`SKILL.md`](SKILL.md) | The skill, with frontmatter. The single source of truth. |
| [`AGENTS.md`](AGENTS.md) | The same text without frontmatter, generated from `SKILL.md`. |
| [`scripts/build-agents.sh`](scripts/build-agents.sh) | Regenerates `AGENTS.md` from `SKILL.md`. |
| [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) | Sources, their licences and copyright lines. |
| [`CHANGELOG.md`](CHANGELOG.md) | Version history. |
| [`CITATION.cff`](CITATION.cff) | How to cite this project. |
| [`LICENSE`](LICENSE) | MIT. |
| [`.gitignore`](.gitignore) | Keeps local secrets, editor files and OS clutter out of commits. |

Sections of the skill:

| Section | Covers |
|---|---|
| 0. How to use this file | Where to put it, order of work, local business scope, the honesty labels |
| 1. Non-negotiables | Zero fabrication, honest placeholders and visuals, brief first, working controls |
| 2. Workflow | 2.0 Interview (with the fallback for "just build it"), 2.1 brief and visual direction, 2.2 design system, 2.3 build, 2.4 copy pass, 2.5 role-pass review, 2.6 pre-deploy gate, 2.7 eye check |
| 3. Anti-slop catalogue | Typography, colour, layout, components, imagery, motion, copy, data and proof |
| 4. The 20-sign checklist | Each sign and what to do instead |
| 5. Accessibility and quality floor | Contrast, text size, focus, targets, zoom, reduced motion, responsive checks |
| 6. Optional scanners | Commands for five open-source detectors plus one optional linter |
| 7. Conflicts resolved | Which rule wins when the sources disagree |
| 8. Credits and licences | Where each rule set came from |

## Optional scanners

Section 6 of the skill lists commands for these tools. They are not bundled here. The agent clones or runs them from their own repositories, and they need Node 18 or newer, or Python 3. They read code, not taste, so they never replace the manual checks.

- [Impeccable](https://github.com/pbakaus/impeccable) detector (`npx impeccable detect`)
- [Hallmark](https://github.com/Nutlope/hallmark) sloplint
- [unslop-anything](https://github.com/erkamyaman/unslop-anything) detector
- [avoid-ai-design](https://github.com/funboy322/avoid-ai-design) detector
- devibe scanner from [vibecoded-design-tells](https://github.com/JCarterJohnson/vibecoded-design-tells)
- [ux-skill](https://github.com/Laith0003/ux-skill) linter (large repository, optional)

## Credits

KESTREL condenses and rearranges rules from these projects. Full notices are in [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).

- [taste-skill](https://github.com/Leonxlnx/taste-skill), MIT
- [anti-ai-slop-design](https://github.com/f42gh/anti-ai-slop-design), MIT
- [vibecoded-design-tells](https://github.com/JCarterJohnson/vibecoded-design-tells) by Carter Johnson, MIT (code only)
- [Impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus, Apache License 2.0
- [Hallmark](https://github.com/Nutlope/hallmark), MIT
- [Anti Slop](https://github.com/miqdadbadjuber/anti-slop) by Miqdad Badjuber, MIT
- [unslop-anything](https://github.com/erkamyaman/unslop-anything) by Erkam Yaman, MIT
- [unslop-ui](https://github.com/felipebasurto/unslop-ui) by Felipe Basurto, MIT
- [avoid-ai-design](https://github.com/funboy322/avoid-ai-design), MIT
- [ux-skill](https://github.com/Laith0003/ux-skill) by Laith Aljunaidy, MIT
- [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0
- The role-pass review is inspired by ChatDev's virtual software company roles.
- The 20-sign list appears in a TikTok video titled "20 more AI design tells" by Charles Liu (@charles.unemployed), as transcribed by TokScribe. It was also seen under jonahwest.ai on Instagram and in posts on X. Who published it first is not confirmed.

## License

The KESTREL text and script are released under the [MIT License](LICENSE). The parts adapted from heydamir/unslop are not MIT: they stay under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), with the attribution and the list of changes in [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md). The other sources keep their own licences, listed in the same file.

## Citation

If you use or adapt KESTREL, please credit it. See [CITATION.cff](CITATION.cff), or:

Lauhatulism. (2026). *KESTREL* [Computer software]. https://github.com/lauhatulism/KESTREL

---

*by Zeya (@lauhatulism)*
