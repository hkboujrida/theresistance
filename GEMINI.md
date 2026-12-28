# GEMINI.md — Antigravity Workspace Instructions

Universal editorial, web, i18n, and git rules live in [AGENTS.md](./AGENTS.md). Read that first; this file covers only Antigravity-specific workflows, skills, hooks, and delegation patterns.

## Workspace Skills (`.agents/skills/`)

Load the relevant skill before executing its workflow:

| Skill | Use When |
| :--- | :--- |
| `.agents/skills/manage-encyclopedia/SKILL.md` | Authoring, refactoring, or auditing `README.md` or `docs/*.md` (links `./references/editorial-contract.md`). |
| `.agents/skills/update-live-crossover/SKILL.md` | Refreshing December 2026+ real-world `[A]` milestones across Vol. 09, Vol. 10 (`BD-3`), `web/portal-data.js`, and `web/i18n/*.js`. |
| `.agents/skills/publish-and-translate/SKILL.md` | Building, verifying, cache-busting, rebasing, pushing, triggering `translate.yml`, and confirming GitHub Pages deployment. |

## Lifecycle Hooks (`.agents/hooks.json`)

- **`session-orientation` (`SessionStart`):** Runs `.agents/hooks/session-start.mjs` from `.agents/` and injects live repository state (English doc count, `web/docs-bundle.js` freshness, current `?v=N`, and `docs/i18n/` coverage).
- **`subpath-and-generated-guard` (`PreToolUse` on `write_file|edit_file`):** Runs `.agents/hooks/pre-write-guard.mjs`. Denies root-absolute `href="/web/`, `src="/web/`, `href="/docs/`, `src="/docs/` inside `index.html`/`web/`, and denies direct writes to generated `docs/i18n/.manifest.json`. Do not bypass it; switch to relative `./` paths or run `npm run translate`.

## Subagent Parallelization

- **Independent authored artifacts:** Fan out one subagent per volume (`docs/XX-*.md`), per language pack (`web/i18n/<lang>.js`), or per fine-art plate (`web/assets/*.jpg`), giving each subagent disjoint output paths.
- **Shared integration files:** Update `README.md`, `web/portal-data.js`, `index.html`, and run `npm run build && npm run check` centrally after subagents finish so links, counts, and `?v=N` stay synchronized.
- **CI hygiene:** Never edit `docs/i18n/` manually while `.github/workflows/translate.yml` is running; always `git fetch origin && git pull --rebase origin main` before pushing.
