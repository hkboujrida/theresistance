# CONTRIBUTING.md — Maintainer Runbooks

All changes must satisfy [AGENTS.md](./AGENTS.md) and pass `npm run check` before pushing to `main`.

## Prerequisites

- **Node.js 20+** (CI uses Node 22). Zero `npm install` needed — the repository has zero dependencies.
- **Git** and optionally **GitHub CLI (`gh`)** for inspecting CI runs and Pages deployments.

---

## Runbook 1: Local Preview & Pre-Push Checklist

```powershell
# 1. Inspect current repository health
npm run status

# 2. Rebuild bundle if any Markdown file changed
npm run build

# 3. Increment ?v=N if any web/ file or index.html asset reference changed
npm run bump-cache

# 4. Run full verification gate
npm run check

# 5. Preview locally at http://127.0.0.1:8765/
npm run serve
```

Before pushing to `main`:

```powershell
git add <changed-files>
git commit -m "Describe the change clearly"
git fetch origin && git pull --rebase origin main
# Re-run check if the rebase pulled docs/i18n/ commits from GitHub Actions
npm run check
git push origin main
```

---

## Runbook 2: Add a New Encyclopedia Volume

1. Scaffold the compliant Markdown skeleton:
   ```powershell
   npm run scaffold -- 11 orbital-compute-treaties "Orbital Compute Treaties & Sovereign Autonomy"
   ```
   This creates `docs/11-orbital-compute-treaties.md` with epistemic legend, canonical verbatim Six-Tier labels, and placeholder-free structure.
2. Fill in prose using `[A]`, `[B]`, `[C]`, `[A/C]`, `[B/C]` tags and valid quoted Mermaid diagrams (zero HTML tags inside Mermaid).
3. Link the new volume from `README.md` (relative `./docs/11-...md`, no `#anchor`).
4. Add its entry to:
   - `web/portal-data.js` (`PLATES` mapping to an existing `./web/assets/*.jpg` plate),
   - `web/i18n/{fr,ar,zh,ru}.js` (`docs` key with localized metadata) — keep parity across all 4 packs.
5. Run `npm run build && npm run bump-cache && npm run check`.
6. Commit, rebase, push. `.github/workflows/translate.yml` will auto-translate the new file into `docs/i18n/` on `main`.

---

## Runbook 3: Refresh the Live Crossover (Vol. 09 & `BD-3`)

1. Verify every new empirical claim (`[A]`) from primary sources before editing. Record the exact date.
2. Update `docs/09-contemporary-crossover-2026.md` and the `BD-3` snapshot in `docs/10-doomsday-timeline-and-prophecies.md`.
3. Mirror headline telemetry changes in:
   - `web/portal-data.js` (`DISPATCHES`, `DOOMSDAY_NODES`, `COUPLING_MATRIX` flashpoints, `REALITY_CARDS`),
   - `web/i18n/{fr,ar,zh,ru}.js` (`dispatches`, `doomsday`, `domains`, `reality`).
4. Keep the 4-card `DISPATCHES`, 8-node `DOOMSDAY_NODES`, and 6-domain `COUPLING_MATRIX` counts aligned.
5. Run `npm run build && npm run bump-cache && npm run check`.

---

## Runbook 4: Add a Sixth Language

1. Create `web/i18n/<code>.js` exporting `window.__I18N__.<code>` cloned from `web/i18n/fr.js` so all 118 `ui` keys and every array/map matches exact parity (`meta.dir`: `"rtl"` if right-to-left).
2. Wire the `<script defer src="./web/i18n/<code>.js?v=N"></script>` tag and `<button class="lang-opt" data-lang="<code>">` option into `index.html`.
3. Load any required Google Font families in `index.html` and typography rules in `web/styles.css`.
4. Add the language entry to `LANG_NAMES` in `scripts/translate-docs.mjs` and the `LANGS` default in `.github/workflows/translate.yml`.
5. Add `<code>` to the `langs` array in `scripts/harness.mjs` so parity checking automatically guards it.
6. Run `npm run bump-cache && npm run check`.
7. Smoke-test static translation:
   ```powershell
   node scripts/translate-docs.mjs --langs=<code> --only=README.md --dry-run
   ```

---

## Runbook 5: Generate or Replace Editorial Art Plates

- Save images inside `web/assets/` as `.jpg`.
- Resize to a maximum width of **1600 px** and compress at **JPEG quality 86** (keep assets lightweight for GitHub Pages cold loads).
- Never delete an asset still referenced by `web/portal-data.js` (`PLATES` / `COUPLING_MATRIX`), `index.html` (`og:image`), or `web/app.js` — `npm run check` fails on missing asset paths.
- Run `npm run bump-cache && npm run check` before pushing.

---

## Runbook 6: Manual Translation Dispatch & Verification

```powershell
# Translate specific language or doc locally (no API key needed; uses GTX + MyMemory fallback)
node scripts/translate-docs.mjs --langs=fr,ar --only=README.md

# Or dispatch on GitHub Actions
gh workflow run translate.yml -f langs=fr,ar,zh,ru
gh run list --workflow=translate.yml --limit 3
gh run list --workflow=verify.yml --limit 3
```

Optional repository secrets (`OPENAI_API_KEY` or `DEEPL_API_KEY`) automatically upgrade `scripts/translate-docs.mjs` without workflow edits.
