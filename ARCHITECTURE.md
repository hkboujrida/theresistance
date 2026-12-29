# ARCHITECTURE.md — System & Content Architecture

**The Resistance** is structured as a zero-build static monograph backed by a lightweight Node 20+ ESM verification and translation harness.

## 1. Directory Tree & Ownership

```text
theresistance/
├── README.md                          # Volume hub, executive synthesis, Six-Tier overview [authored]
├── index.html                         # Single-page Obsidian Monograph entry point [authored]
├── package.json                       # Zero-dependency npm script surface [authored]
├── .nojekyll                          # Disables Jekyll on GitHub Pages [infra]
├── AGENTS.md / GEMINI.md              # Universal & Antigravity governance rules [authored]
├── ARCHITECTURE.md / CONTRIBUTING.md  # System overview & maintainer runbooks [authored]
├── docs/
│   ├── 00-methodology-and-taxonomy.md .. 11-cyber-wave-and-resistance-playbook.md  # Authored canon
│   └── i18n/                          # CI/CD static translations (do not hand-edit)
│       ├── .manifest.json             # Per-file SHA-256 translation cache manifest [generated]
│       ├── index.json                 # Available translated docs per language [generated]
│       └── {fr,ar,zh,ru}/README.md    # Translated Markdown volumes [generated]
├── web/
│   ├── app.js                         # Interactive portal, reader, palette, lightbox [authored]
│   ├── styles.css                     # Obsidian/Bone Paper themes, RTL/CJK/Cyrillic typography [authored]
│   ├── portal-data.js                 # Structured clock, radar, prophecy, ledger, tier data [authored]
│   ├── translator.js                  # On-the-fly reader translator (Google GTX + MyMemory) [authored]
│   ├── build-bundle.mjs               # Compiles README.md + docs/*.md -> web/docs-bundle.js [tooling]
│   ├── docs-bundle.js                 # Offline/instant browser bundle of English docs [generated]
│   ├── serve.mjs                      # Local static HTTP server (127.0.0.1:8765) [tooling]
│   ├── favicon.svg                    # Vector icon [authored]
│   ├── assets/                        # Fine-art plates (max 1600px JPEG q86) [authored]
│   │   ├── hero-monolith.jpg
│   │   ├── plate-breach.jpg
│   │   ├── plate-doomsday.jpg
│   │   └── plate-symbiosis.jpg
│   └── i18n/                          # Native UI localization packs (window.__I18N__.<lang>) [authored]
│       ├── fr.js
│       ├── ar.js                      # dir: "rtl"
│       ├── zh.js
│       └── ru.js
├── scripts/
│   ├── harness.mjs                    # Unified CLI: status, check, build, bump-cache, scaffold-volume [tooling]
│   └── translate-docs.mjs             # Incremental Markdown translator (OpenAI / DeepL / GTX / MyMemory) [tooling]
├── .agents/
│   ├── hooks.json                     # Antigravity lifecycle hooks registry [tooling]
│   ├── hooks/
│   │   ├── session-start.mjs          # SessionStart orientation injector
│   │   └── pre-write-guard.mjs        # PreToolUse subpath & .manifest.json guard
│   └── skills/                        # Progressive-disclosure workspace skills
│       ├── manage-encyclopedia/
│       ├── update-live-crossover/
│       └── publish-and-translate/
└── .github/workflows/
    ├── verify.yml                     # CI quality gate (runs harness check on push/PR)
    └── translate.yml                  # Auto-translates README.md & docs/*.md into docs/i18n/
```

## 2. Obsidian Monograph Web Architecture

```mermaid
flowchart LR
  MD["README.md + docs/00-11.md"] --> Bundle["web/build-bundle.mjs"]
  Bundle --> DocsJS["web/docs-bundle.js"]
  Data["web/portal-data.js"] --> App["web/app.js"]
  DocsJS --> App
  Packs["web/i18n/fr,ar,zh,ru.js"] --> App
  Trans["web/translator.js"] --> App
  StaticI18N["docs/i18n/index.json + *.md"] --> Trans
  HTML["index.html + web/styles.css"] --> App
  Assets["web/assets/*.jpg"] --> App
  App --> Pages["GitHub Pages (/theresistance/)"]
```

- **Opening Stage (`100svh`):** Kinetic `540×540` SVG **Doomsday Horizon Chronometer** sweeping `BD-6 → BD-3` (December 29, 2026) with direct pointer-drag needle scrubbing, real-time second sweep, era steppers, optional Web Audio mechanical tick sound, cross-fading raster plates, and automated era playback.
- **Interactive Exhibits:** Act II **2026 Global Cyberattack Wave Tracker** (filterable 8-incident SVG threat wave + 4-part Real/Sci-Fi/Why/Defense correlation inspector), Act III **Prophecy Oracle Folio** (filterable 12-card P1/P2/P3 highlight deck from 24 warnings), Act IV **Six-Domain Coupling Radar** (polar projection locking downstream vectors across domains `02`–`07`), Act V **Editorial Feature Spreads**, Act VI **Split-Folio Reality Ledger**, and **13-Volume Archive Index**.
- **Global Shell:** Fixed architectural top bar, Slide-Over Volumes Drawer, `⌘K` / `/` Command Palette over all bundled English volumes, Obsidian dark / Bone Paper light themes, and pan-and-zoom Mermaid Lightbox.
- **CDN Runtime Dependencies Only:** `marked.min.js` (Markdown parser), `mermaid` (lazy-loaded on reader diagrams), and Google Fonts (`Instrument Serif`, `Cormorant Garamond`, `Inter`, `IBM Plex Mono`, `Amiri`, `IBM Plex Sans Arabic`, `Noto Sans SC`, `Noto Serif SC`). No build step or `node_modules/`.

## 3. Three-Layer Multilingual Architecture

1. **Layer 1 — Native UI Packs (`web/i18n/{fr,ar,zh,ru}.js`):** Synchronous JS payloads attached to `window.__I18N__.<lang>` translating every button, header, clock node, 2026 cyber wave card, prophecy card, coupling radar tooltip, taxonomy tier, reality ledger entry, doc title, and reading path instantly with zero network latency. Arabic sets `dir="rtl"` while locking `svg`, `pre`, `code`, `.mermaid-card`, `.hero-clock-wrap`, `.radar-frame`, and `.cyber-wave-frame` to `direction: ltr`.
2. **Layer 2 — On-the-Fly Reader Translator (`web/translator.js`):** When a reader opens a volume in a non-English language and no static CI translation is listed in `docs/i18n/index.json`, the browser translates Markdown blocks client-side via CORS-enabled `translate.googleapis.com` (`client=gtx`) with `api.mymemory.translated.net` fallback while shielding fenced code/Mermaid blocks and links.
3. **Layer 3 — CI/CD Static Translations (`scripts/translate-docs.mjs` + `.github/workflows/translate.yml`):** Incremental SHA-256-cached translator triggered on `main` pushes touching `README.md`, `docs/*.md`, or `scripts/translate-docs.mjs` (plus manual `workflow_dispatch`). Auto-selects `OPENAI_API_KEY` → `DEEPL_API_KEY` → free Google GTX → MyMemory fallback, preserves Mermaid/links via `__TK<n>__` placeholders, updates `docs/i18n/index.json` and `docs/i18n/.manifest.json`, and commits back with `[skip ci]`.

## 4. Dual CI/CD Pipelines & GitHub Pages

- **GitHub Pages:** Legacy branch deploy from `main` at `/` with `.nojekyll` and HTTPS enforced at `https://hkboujrida.github.io/theresistance/`. All URLs must therefore stay relative (`./web/...`, `./docs/...`).
- **`.github/workflows/verify.yml`:** Runs `node scripts/harness.mjs check` on Node 22 for every `push` to `main` and every `pull_request`.
- **`.github/workflows/translate.yml`:** Runs incremental Markdown translation on Node 22 with `contents: write` and `concurrency: translate-docs` so rapid pushes cancel stale translation jobs.

## 5. Harness Command Map (`package.json` → `scripts/harness.mjs`)

| Command | Purpose |
| :--- | :--- |
| `npm run status` | Prints English volume count, word count, `web/docs-bundle.js` freshness, `?v=N`, and `docs/i18n/` coverage. |
| `npm run check` / `npm test` | Runs all 5 integrity suites (docs/Mermaid/taxonomy, web JS/paths/assets/bundle, i18n VM parity, `docs/i18n/` hygiene, skills/hooks/workflows). |
| `npm run build` | Executes `web/build-bundle.mjs` to regenerate `web/docs-bundle.js`. |
| `npm run bump-cache` | Increments `?v=N` query strings on local `./web/...` references in `index.html`. |
| `npm run serve` | Starts `web/serve.mjs` on `http://127.0.0.1:8765/`. |
| `npm run translate` | Runs `scripts/translate-docs.mjs` (supports `-- --langs=fr,ar --only=README.md --dry-run --force`). |
| `npm run scaffold -- <num> <slug> "<Title>"` | Creates a compliant `docs/<num>-<slug>.md` template with canonical Six-Tier labels and epistemic header. |
