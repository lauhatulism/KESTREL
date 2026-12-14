# Changelog

All notable changes to KESTREL are listed here.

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
- Author decisions: interview fallback. If the user says "just build it", skips the interview, or does not answer, the agent does not stall. It uses the visual style of https://row.gymshark.com/ as the default reference (style only, never Gymshark's logo, name, photos, product images, copy or trademarks), writes a short list of its assumptions, and starts building. The user can correct it later. Zero fabrication still applies. Section 2.0 describes the style as observed on 14 December 2026.
- Author decisions: centred layouts. Removed the rules that discouraged centred hero or stack layouts: in section 2.3, "Centered stacks only for a short hero with no visual. Long headlines align left."; in section 3.3, "Centered hero" from the list of template patterns, and "Hero with everything on one centred axis, or" with its fix "break one alignment". Section 2.3 now says centred hero and stack layouts are allowed when they fit the page. No item in the 20-sign checklist was about centred layouts, so the numbering is unchanged.
- Author decisions: terms. The "Owner: Zeya" note is replaced by three defined terms: Author (Zeya, @lauhatulism, who made this skill, used only for credit), User (the person using this skill through their AI agent) and Client (the person or business the site is for, which may be the user). Every "owner" in `SKILL.md` now uses the right term. The user, acting for the client, waives non-negotiables and approves choices.
- Author decision: in section 2.3, the "Landing page for a product, offer or event" structure now ends with a "Contact us" section that shows only the contact channels the client supplied, or is omitted or uses a labelled placeholder if none were supplied. The link-in-bio and portfolio structures are unchanged apart from the term "owner" becoming "client".
- Author decision: agent-agnostic. `SKILL.md` says it is agent-agnostic and adds "or whatever instruction file your agent reads". The pre-deploy gate, the eye check and section 6 now say what to do when the agent cannot run commands, run scanners or take screenshots: do the manual checks, ask the user for screenshots, and say in the report what was not run. `README.md` replaces "Who it is for" and "Install" with "Use with any agent", listing file conventions checked against the docs of Claude Code, Codex, Gemini CLI, Windsurf and GitHub Copilot, and "or paste as project instructions" where a convention was not verified. The README "Make it yours" note about the owner line is replaced by a "Terms" section.
- `AGENTS.md` regenerated from `SKILL.md`.
