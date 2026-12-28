---
name: manage-encyclopedia
description: Authors, refactors, scaffolds, and audits encyclopedia Markdown volumes (README.md and docs/00-*.md through docs/XX-*.md) while preserving the canonical Six-Tier taxonomy, epistemic tags, Mermaid hygiene, and relative link rules. Use whenever creating, editing, reviewing, or auditing encyclopedia volumes.
---

# Manage Encyclopedia

Use this workflow when creating, editing, or auditing `README.md` or any authored volume in `docs/*.md`.

## Procedure

1. Read [references/editorial-contract.md](./references/editorial-contract.md) for exact canonical Six-Tier labels, epistemic tag rules, Mermaid checklist, and volume structure.
2. Run `npm run status` to confirm current volume count, bundle freshness, and `?v=N` cache version.
3. For a brand-new volume, run:
   ```powershell
   npm run scaffold -- <num> <slug> "<Title>"
   ```
   Do not hand-author blank boilerplate from scratch.
4. Keep existing volume content untouched unless explicitly asked to revise it. When editing prose or tables:
   - Ground every claim with `[A]`, `[B]`, `[C]`, `[A/C]`, or `[B/C]`.
   - Ensure all **6 exact verbatim Six-Tier labels** appear in every authored English volume.
   - Use relative links only (`./docs/...` from `README.md`, `./NN-...md` or `../README.md` from `docs/`), with **zero** cross-file `#anchors`.
   - Restrict Mermaid diagrams to supported types, quote special-character labels, and include **zero** raw HTML tags (`<br>`, `<b>`, etc.).
   - Leave zero placeholders (`TODO`, `TBD`, `FIXME`, `INSERT HERE`).
5. Never hand-edit `web/docs-bundle.js` or `docs/i18n/**`.
6. When adding a new volume, also register it in `README.md`, `web/portal-data.js` (`PLATES`), and all 4 packs in `web/i18n/{fr,ar,zh,ru}.js` (`docs`).
7. Rebuild and validate:
   ```powershell
   npm run build && npm run check
   ```
   Fix every reported error before handing off or committing.
