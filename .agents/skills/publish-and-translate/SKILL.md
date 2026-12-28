---
name: publish-and-translate
description: Runs the release checklist for The Resistance — rebuilds web/docs-bundle.js, bumps ?v=N cache busting, passes npm run check, rebases over CI docs/i18n/ commits, pushes to main, monitors translate.yml and verify.yml, and confirms GitHub Pages serves the latest build. Use before committing, pushing, or dispatching translations.
---

# Publish and Translate

Use this workflow to safely publish changes to `main` and keep GitHub Pages and static `docs/i18n/` translations synchronized.

## Procedure

1. **Rebuild and cache-bust (when applicable):**
   - If any `README.md` or `docs/*.md` changed, run `npm run build`.
   - If any file under `web/` or `index.html` changed, run `npm run bump-cache` to increment `?v=N` across local `./web/...` tags.
2. **Run the verification harness:**
   ```powershell
   npm run status && npm run check
   ```
   Do not commit or push if `npm run check` exits non-zero.
3. **Commit only intended files:**
   ```powershell
   git status --short
   git add <intended-files>
   git commit -m "<clear conventional summary>"
   ```
4. **Rebase onto `origin/main` before pushing** (`.github/workflows/translate.yml` pushes `docs/i18n/` commits directly to `main`):
   ```powershell
   git fetch origin && git pull --rebase origin main
   ```
   If the rebase brought in new `docs/i18n/` files, re-run `npm run check` before pushing. If a rebase conflict occurs, stop and resolve carefully without discarding generated CI updates blindly.
5. **Push to `main`:**
   ```powershell
   git push origin main
   ```
6. **Verify CI & Pages:**
   - Check verification workflow: `gh run list --workflow=verify.yml --limit 1`
   - Check translation workflow (triggers automatically on `README.md`, `docs/*.md`, or `scripts/translate-docs.mjs` changes, or dispatch manually with `gh workflow run translate.yml -f langs=fr,ar,zh,ru`): `gh run list --workflow=translate.yml --limit 1`
   - Check GitHub Pages deployment returns `200 OK` with the bumped `?v=N`:
     ```powershell
     Invoke-WebRequest -Uri "https://hkboujrida.github.io/theresistance/" -UseBasicParsing | Select-Object StatusCode
     ```
