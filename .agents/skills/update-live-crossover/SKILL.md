---
name: update-live-crossover
description: Refreshes real-world [A] AI developments across Volume 09, Volume 10 (BD-3), web/portal-data.js, and the four native UI packs (web/i18n/fr,ar,zh,ru.js). Use when updating the encyclopedia with new legislation, incidents, grid/energy data, labor metrics, or geopolitical milestones.
---

# Update Live Crossover

Use this workflow whenever refreshing the live real-world baseline (currently December 2026 / node `BD-3`).

## Procedure

1. **Verify primary sources first:** Use web search to confirm dates, bill numbers, metrics, and actors before editing. Record exact dates and distinguish `[A]` facts from `[C]` extrapolations.
2. **Update authored Markdown:**
   - Revise `docs/09-contemporary-crossover-2026.md` with new verified `[A]` developments and revised tier assessments.
   - Synchronize the `BD-3` snapshot and prophecy scorecard inside `docs/10-doomsday-timeline-and-prophecies.md`.
   - Preserve all 6 exact verbatim Six-Tier labels, valid Mermaid syntax (no HTML tags), and relative links without `#anchors`.
3. **Update portal structured data (`web/portal-data.js`):**
   - Refresh affected entries in `DISPATCHES` (4 items), `DOOMSDAY_NODES` (`BD-3`, 8 items total), `COUPLING_MATRIX` flashpoints (6 domains `02`–`07`), and `REALITY_CARDS` (12 items).
   - Keep exact array lengths and IDs unchanged (`BD-6`, `BD-5`, `BD-4`, `BD-3`, `BD-2/1`, `T-0`, `AD-1–3`, `AD-4–5`).
4. **Synchronize native UI localization packs:**
   - Update matching entries in `web/i18n/fr.js`, `web/i18n/ar.js`, `web/i18n/zh.js`, and `web/i18n/ru.js` (`dispatches`, `doomsday`, `domains`, `reality`).
   - Can fan out one subagent per language pack once `web/portal-data.js` is finalized.
   - Keep `ar.meta.dir === "rtl"`, em dashes in `tiers`, and zero empty strings.
5. **Rebuild, bump cache, and verify:**
   ```powershell
   npm run build && npm run bump-cache && npm run check
   ```
6. Follow `.agents/skills/publish-and-translate/SKILL.md` to rebase, push, trigger static CI translation, and confirm GitHub Pages is live.
