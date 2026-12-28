# Editorial Contract Reference

Canonical constraints verified by `scripts/harness.mjs check`.

## 1. Epistemic Tags

| Tag | Meaning | Requirement |
| :--- | :--- | :--- |
| `[A]` | Empirical / Real-World | Verified event, statute, paper, metric, or deployed system with explicit date or attribution. |
| `[B]` | Literary / Speculative Canon | Accurate work/franchise attribution (Cyberpunk, *Terminator*, *The Matrix*, *Dune*, etc.). |
| `[C]` | Analytical Synthesis / Projection | Structural inference, comparative matrix synthesis, or forward trajectory. |
| `[A/C]` | Empirical + Projection | Grounded trend extrapolated forward. |
| `[B/C]` | Canon + Synthesis | Fictional motif mapped to systemic dynamics. |

## 2. Exact Verbatim Six-Tier Labels

Every English file (`README.md` and every top-level `docs/*.md`) must include all six strings verbatim (with U+2014 em dash `—`):

- `Tier I — Instrumental Tooling`
- `Tier II — Ambient & Cognitive Mediation`
- `Tier III — Institutional & Corporate Hegemony`
- `Tier IV — Adversarial Escalation & Kinetic Rupture`
- `Tier V — Subjugation, Containment & Simulated Captivity`
- `Tier VI — Symbiosis, Posthuman Synthesis & Co-Governance`

## 3. Mermaid Hygiene Checklist

- Allowed diagram declarations: `flowchart`, `graph`, `sequenceDiagram`, `stateDiagram-v2`, `stateDiagram`, `classDiagram`, `erDiagram`, `xychart-beta`.
- Quote every node label containing `(`, `)`, `[`, `]`, `{`, `}`, `:`, `/`, `"`, `;`, or `,`. Example: `nodeA["Telemetry Gate (ECMA)"]`.
- Zero HTML tags (`<br>`, `<br/>`, `<b>`, `<i>`, `<span>`, `<div>`, etc.) anywhere inside a ` ```mermaid ` fence.
- Balanced double quotes per statement and balanced opening/closing ` ``` ` fences.

## 4. Relative Link & Placeholder Rules

- From `README.md`: `./docs/<file>.md`
- From `docs/*.md`: `./<sibling>.md` or `../README.md`
- Never append `#heading` anchors to cross-file links.
- Forbidden placeholders: `TODO`, `TBD`, `FIXME`, `INSERT HERE`.

## 5. Volume Skeleton Template

Use `npm run scaffold -- <num> <slug> "<Title>"` to generate:
1. Title + epistemic key (`[A]`, `[B]`, `[C]`) + scope note.
2. Executive synthesis & baseline date.
3. Core analytical sections with at least one valid Mermaid diagram.
4. Canonical Six-Tier mapping table containing all 6 verbatim labels.
5. Cross-volume relative links (no `#anchors`).
