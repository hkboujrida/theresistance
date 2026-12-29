import { readFile, writeFile, readdir, stat } from "node:fs/promises";
import { spawn } from "node:child_process";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const CANONICAL_TIERS = [
  "Tier I — Instrumental Tooling",
  "Tier II — Ambient & Cognitive Mediation",
  "Tier III — Institutional & Corporate Hegemony",
  "Tier IV — Adversarial Escalation & Kinetic Rupture",
  "Tier V — Subjugation, Containment & Simulated Captivity",
  "Tier VI — Symbiosis, Posthuman Synthesis & Co-Governance",
];

const ALLOWED_MERMAID_TYPES = new Set([
  "flowchart",
  "graph",
  "sequenceDiagram",
  "stateDiagram-v2",
  "stateDiagram",
  "classDiagram",
  "erDiagram",
  "xychart-beta",
]);

const I18N_LANGS = ["fr", "ar", "zh", "ru"];
const PLACEHOLDER_RE = /\b(TODO|TBD|FIXME)\b|INSERT HERE/i;
const HTML_TAG_RE = /<\/?(?:br|b|i|em|strong|span|div|p|u|small|sub|sup|code|a|ul|ol|li|h[1-6]|table|tr|td|th|hr)\b[^>]*>/i;

async function exists(p) {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}

async function getEnglishDocs() {
  const files = ["README.md"];
  const docsDir = path.join(rootDir, "docs");
  if (await exists(docsDir)) {
    const entries = await readdir(docsDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isFile() && entry.name.toLowerCase().endsWith(".md")) {
        files.push(`docs/${entry.name}`);
      }
    }
  }
  return files.sort((a, b) => {
    if (a === "README.md") return -1;
    if (b === "README.md") return 1;
    return a.localeCompare(b);
  });
}

async function listJsFiles(dir) {
  const out = [];
  if (!(await exists(dir))) return out;
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...(await listJsFiles(full)));
    } else if (entry.isFile() && /\.(?:m?js)$/i.test(entry.name)) {
      out.push(full);
    }
  }
  return out.sort();
}

function runNode(args, opts = {}) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, args, {
      cwd: rootDir,
      stdio: opts.inherit ? "inherit" : ["ignore", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";
    if (!opts.inherit) {
      child.stdout.on("data", (d) => (stdout += d));
      child.stderr.on("data", (d) => (stderr += d));
    }
    child.on("close", (code) => resolve({ code: code ?? 1, stdout, stderr }));
    child.on("error", (err) => resolve({ code: 1, stdout, stderr: err.message }));
  });
}

async function readBundleState(docFiles) {
  const bundlePath = path.join(rootDir, "web", "docs-bundle.js");
  if (!(await exists(bundlePath))) {
    return { ok: false, reason: "web/docs-bundle.js is missing (run npm run build)" };
  }
  const src = await readFile(bundlePath, "utf8");
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(src, ctx);
  const bundled = ctx.window.__ENCYCLOPEDIA_DOCS__;
  if (!bundled || typeof bundled !== "object") {
    return { ok: false, reason: "window.__ENCYCLOPEDIA_DOCS__ missing from web/docs-bundle.js" };
  }
  const bundledKeys = Object.keys(bundled).sort();
  const expectedKeys = [...docFiles].sort();
  if (JSON.stringify(bundledKeys) !== JSON.stringify(expectedKeys)) {
    return {
      ok: false,
      reason: `bundle file list mismatch (bundled ${bundledKeys.length}, disk ${expectedKeys.length})`,
    };
  }
  for (const rel of docFiles) {
    const disk = (await readFile(path.join(rootDir, rel), "utf8")).replace(/\r\n/g, "\n");
    const bundledText = String(bundled[rel] ?? "").replace(/\r\n/g, "\n");
    if (bundledText !== disk) {
      return { ok: false, reason: `${rel} differs from web/docs-bundle.js (run npm run build)` };
    }
  }
  return { ok: true, count: bundledKeys.length, meta: ctx.window.__ENCYCLOPEDIA_META__ || null };
}

function parseFences(markdown) {
  const lines = markdown.split(/\r?\n/);
  const blocks = [];
  let inFence = false;
  let fenceChar = "";
  let fenceLen = 0;
  let lang = "";
  let startLine = 0;
  let body = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!inFence) {
      const m = line.match(/^\s*(`{3,}|~{3,})\s*([^\s`~]*)/);
      if (m) {
        inFence = true;
        fenceChar = m[1][0];
        fenceLen = m[1].length;
        lang = (m[2] || "").toLowerCase();
        startLine = i + 1;
        body = [];
      }
    } else {
      const closeRe = new RegExp(`^\\s*${fenceChar}{${fenceLen},}\\s*$`);
      if (closeRe.test(line)) {
        blocks.push({ lang, startLine, endLine: i + 1, lines: body });
        inFence = false;
        body = [];
      } else {
        body.push(line);
      }
    }
  }
  return { blocks, unclosed: inFence, unclosedAt: startLine };
}

function checkMermaidBlock(block, rel, errors) {
  const nonEmpty = block.lines.map((l, idx) => ({ text: l.trim(), lineNo: block.startLine + 1 + idx })).filter((x) => x.text && !x.text.startsWith("%%"));
  if (!nonEmpty.length) {
    errors.push(`${rel}:${block.startLine}: empty Mermaid block`);
    return;
  }

  const first = nonEmpty[0].text;
  const headerToken = first.split(/\s+/)[0];
  if (!ALLOWED_MERMAID_TYPES.has(headerToken)) {
    errors.push(`${rel}:${nonEmpty[0].lineNo}: unsupported Mermaid diagram type "${headerToken}"`);
  }

  const isFlowchart = headerToken === "flowchart" || headerToken === "graph";
  for (const { text, lineNo } of nonEmpty) {
    if (HTML_TAG_RE.test(text)) {
      errors.push(`${rel}:${lineNo}: raw HTML tag inside Mermaid block: ${text.slice(0, 80)}`);
    }

    // Balanced double quotes per line
    const quoteMatches = text.match(/(?<!\\)"/g);
    if (quoteMatches && quoteMatches.length % 2 !== 0) {
      errors.push(`${rel}:${lineNo}: unbalanced double quotes in Mermaid line: ${text.slice(0, 80)}`);
    }

    // Unquoted special-char node labels in flowcharts/graphs
    if (isFlowchart && !text.startsWith("subgraph ") && !text.startsWith("classDef ") && !text.startsWith("class ") && !text.startsWith("style ") && !text.startsWith("linkStyle ") && !text.startsWith("click ") && text !== "end") {
      // Check node definitions like ID[...], ID(...), ID{...} after removing quoted strings inside labels
      const labelPatterns = [
        /\b[A-Za-z0-9_]+\s*\(\[([^\]]+)\]\)/g,
        /\b[A-Za-z0-9_]+\s*\[\(([^)]+)\)\]/g,
        /\b[A-Za-z0-9_]+\s*\[\[([^\]]+)\]\]/g,
        /\b[A-Za-z0-9_]+\s*\(\(([^)]+)\)\)/g,
        /\b[A-Za-z0-9_]+\s*\{\{([^}]+)\}\}/g,
        /\b[A-Za-z0-9_]+\s*\[([^\]"]+)\]/g,
        /\b[A-Za-z0-9_]+\s*\{([^}"]+)\}/g,
      ];
      // Mask already-quoted labels so we don't match inner brackets inside "..."
      const masked = text.replace(/"[^"]*"/g, '""');
      for (const re of labelPatterns) {
        let m;
        while ((m = re.exec(masked)) !== null) {
          const inner = m[1].trim();
          if (inner === '""' || inner === "") continue;
          // Skip shape-prefix markers like /text/ or \text\ or >text]
          const unwrapped = inner.replace(/^[/\\>]+|[/\\]+$/g, "").trim();
          if (/["(){}[\]:/;]/.test(unwrapped)) {
            errors.push(`${rel}:${lineNo}: unquoted special characters in Mermaid label "${inner.slice(0, 60)}"`);
          }
        }
      }
    }
  }
}

function stripCodeFromMarkdown(markdown) {
  const lines = markdown.split(/\r?\n/);
  const out = [];
  let inFence = false;
  let fenceChar = "";
  let fenceLen = 0;

  for (const line of lines) {
    if (!inFence) {
      const m = line.match(/^\s*(`{3,}|~{3,})/);
      if (m) {
        inFence = true;
        fenceChar = m[1][0];
        fenceLen = m[1].length;
        out.push("");
        continue;
      }
      // Strip inline code spans while keeping line count intact
      out.push(line.replace(/`[^`]*`/g, ""));
    } else {
      const closeRe = new RegExp(`^\\s*${fenceChar}{${fenceLen},}\\s*$`);
      if (closeRe.test(line)) inFence = false;
      out.push("");
    }
  }
  return out;
}

function findEmptyStrings(val, prefix = "") {
  const hits = [];
  if (typeof val === "string") {
    // Only docs.<path>.badge is intentionally optional (empty for non-featured volumes).
    if (/^[a-z]{2}\.docs\..+\.badge$/.test(prefix)) return hits;
    if (val.trim() === "") hits.push(prefix);
  } else if (Array.isArray(val)) {
    val.forEach((item, idx) => hits.push(...findEmptyStrings(item, `${prefix}[${idx}]`)));
  } else if (val && typeof val === "object") {
    for (const [k, v] of Object.entries(val)) {
      hits.push(...findEmptyStrings(v, prefix ? `${prefix}.${k}` : k));
    }
  }
  return hits;
}

async function cmdStatus() {
  const docFiles = await getEnglishDocs();
  let totalWords = 0;
  let totalMermaid = 0;
  for (const rel of docFiles) {
    const content = await readFile(path.join(rootDir, rel), "utf8");
    const words = content.match(/[A-Za-z0-9\u00C0-\u024F]+/g);
    totalWords += words ? words.length : 0;
    totalMermaid += parseFences(content).blocks.filter((b) => b.lang === "mermaid").length;
  }

  const bundle = await readBundleState(docFiles);
  let cacheVer = "none";
  try {
    const html = await readFile(path.join(rootDir, "index.html"), "utf8");
    const versions = [...new Set([...html.matchAll(/\.\/web\/[^"'?\s]+\?v=(\d+)/g)].map((m) => m[1]))];
    cacheVer = versions.length ? `?v=${versions.join(",")}` : "none";
  } catch {
    // Ignore
  }

  let i18nStatus = "missing";
  const indexPath = path.join(rootDir, "docs", "i18n", "index.json");
  if (await exists(indexPath)) {
    const idx = JSON.parse(await readFile(indexPath, "utf8"));
    i18nStatus = Object.entries(idx)
      .map(([lang, files]) => `${lang}:${Array.isArray(files) ? files.length : 0}/${docFiles.length}`)
      .join("  ");
  }

  console.log("The Resistance — Project Status");
  console.log("--------------------------------");
  console.log(`English volumes : ${docFiles.length} (${totalWords.toLocaleString()} words, ${totalMermaid} Mermaid diagrams)`);
  console.log(`docs-bundle.js  : ${bundle.ok ? `IN SYNC (${bundle.count} files)` : `STALE — ${bundle.reason}`}`);
  console.log(`Cache version   : ${cacheVer}`);
  console.log(`Native UI packs : ${I18N_LANGS.join(", ")} (web/i18n/*.js)`);
  console.log(`Static docs/i18n: ${i18nStatus}`);
}

async function cmdCheck() {
  const errors = [];
  const docFiles = await getEnglishDocs();

  // Suite 1: English Docs, Mermaid, Links, Placeholders, Six-Tier Taxonomy
  console.log(`[1/5] Checking ${docFiles.length} English Markdown files...`);
  let mermaidCount = 0;
  for (const rel of docFiles) {
    const abs = path.join(rootDir, rel);
    const content = await readFile(abs, "utf8");
    const { blocks, unclosed, unclosedAt } = parseFences(content);
    if (unclosed) {
      errors.push(`${rel}:${unclosedAt}: unclosed code fence`);
    }
    for (const block of blocks) {
      if (block.lang === "mermaid") {
        mermaidCount++;
        checkMermaidBlock(block, rel, errors);
      }
    }

    // Check links & placeholders outside code blocks/spans
    const strippedLines = stripCodeFromMarkdown(content);
    const dir = path.dirname(abs);
    for (let i = 0; i < strippedLines.length; i++) {
      const line = strippedLines[i];
      if (PLACEHOLDER_RE.test(line)) {
        errors.push(`${rel}:${i + 1}: placeholder marker found: ${line.trim().slice(0, 80)}`);
      }
      const linkRe = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
      let m;
      while ((m = linkRe.exec(line)) !== null) {
        const rawTarget = m[1].trim();
        if (/^(?:https?:|mailto:|data:)/i.test(rawTarget) || rawTarget.startsWith("#")) continue;
        if (rawTarget.includes("#")) {
          errors.push(`${rel}:${i + 1}: cross-file #anchor link disallowed: ${rawTarget}`);
          continue;
        }
        const resolved = path.resolve(dir, decodeURIComponent(rawTarget));
        if (!(await exists(resolved))) {
          errors.push(`${rel}:${i + 1}: broken relative link: ${rawTarget}`);
        }
      }
    }

    // Exact verbatim Six-Tier labels
    for (const tier of CANONICAL_TIERS) {
      if (!content.includes(tier)) {
        errors.push(`${rel}: missing exact canonical Six-Tier label "${tier}"`);
      }
    }
  }
  console.log(`      Checked ${docFiles.length} docs, ${mermaidCount} Mermaid blocks.`);

  // Suite 2: Web & JS syntax, subpath safety, assets, bundle sync
  console.log("[2/5] Checking JS syntax, subpath safety, assets & docs-bundle.js...");
  const jsFiles = [
    ...(await listJsFiles(path.join(rootDir, "web"))),
    ...(await listJsFiles(path.join(rootDir, "scripts"))),
    ...(await listJsFiles(path.join(rootDir, ".agents", "hooks"))),
  ];
  for (const file of jsFiles) {
    const res = await runNode(["--check", file]);
    if (res.code !== 0) {
      errors.push(`Syntax error in ${path.relative(rootDir, file).replace(/\\/g, "/")}: ${res.stderr.trim()}`);
    }
  }

  const webTargets = ["index.html", "web/app.js", "web/portal-data.js", "web/translator.js", "web/styles.css"];
  const rootAbsRe = /(?:href|src)\s*=\s*["']\/(?:web|docs)\/|["'`]\/(?:web|docs)\//gi;
  const assetRefRe = /\.\/web\/assets\/([A-Za-z0-9._-]+)/g;
  const checkedAssets = new Set();

  for (const rel of webTargets) {
    const abs = path.join(rootDir, rel);
    if (!(await exists(abs))) {
      errors.push(`Missing required web file: ${rel}`);
      continue;
    }
    const content = await readFile(abs, "utf8");
    const lines = content.split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (rel !== "web/styles.css") {
        // Ignore obvious regex literals or comment warnings mentioning "/web/" if none occur in attributes/paths
        const strippedComments = line.replace(/\/\/.*$/, "").replace(/<!--.*?-->/g, "");
        const m = strippedComments.match(rootAbsRe);
        if (m) {
          errors.push(`${rel}:${i + 1}: root-absolute /web/ or /docs/ path (${m[0]}) — must be relative ./`);
        }
      }
      let am;
      assetRefRe.lastIndex = 0;
      while ((am = assetRefRe.exec(line)) !== null) {
        checkedAssets.add(am[1]);
      }
    }
  }
  for (const asset of checkedAssets) {
    const assetPath = path.join(rootDir, "web", "assets", asset);
    if (!(await exists(assetPath))) {
      errors.push(`Missing referenced asset: web/assets/${asset}`);
    }
  }

  const bundleState = await readBundleState(docFiles);
  if (!bundleState.ok) {
    errors.push(`web/docs-bundle.js: ${bundleState.reason}`);
  }
  console.log(`      Checked ${jsFiles.length} JS/MJS files, ${checkedAssets.size} image assets.`);

  // Suite 3: Native i18n parity via Node VM
  console.log("[3/5] Checking native i18n parity (fr, ar, zh, ru)...");
  try {
    const ctx = { window: {} };
    vm.createContext(ctx);
    vm.runInContext(await readFile(path.join(rootDir, "web", "portal-data.js"), "utf8"), ctx);
    for (const lang of I18N_LANGS) {
      vm.runInContext(await readFile(path.join(rootDir, "web", "i18n", `${lang}.js`), "utf8"), ctx);
    }

    const portal = ctx.window.__PORTAL_DATA__;
    const packs = ctx.window.__I18N__ || {};
    const expectedDocs = Object.keys(portal.PLATES).sort();
    const expectedDoomsdayIds = portal.DOOMSDAY_NODES.map((n) => n.id);
    const expectedDomainIds = portal.COUPLING_MATRIX.map((d) => d.id);
    const expectedCyberIds = (portal.CYBER_INCIDENTS || []).map((c) => c.id);

    const refUiKeys = [...new Set(I18N_LANGS.flatMap((l) => Object.keys(packs[l]?.ui || {})))].sort();
    const refGroupKeys = [...new Set(I18N_LANGS.flatMap((l) => Object.keys(packs[l]?.ui?.groups || {})))].sort();
    const refStatusKeys = [...new Set(I18N_LANGS.flatMap((l) => Object.keys(packs[l]?.ui?.statuses || {})))].sort();
    const refCyberCatKeys = [...new Set(I18N_LANGS.flatMap((l) => Object.keys(packs[l]?.ui?.cyberCats || {})))].sort();

    if (refUiKeys.length !== 144) {
      errors.push(`i18n schema: expected 144 union ui keys, found ${refUiKeys.length}`);
    }
    if (refGroupKeys.length !== 3 || refStatusKeys.length !== 4 || refCyberCatKeys.length !== 4) {
      errors.push(`i18n schema: expected 3 groups, 4 statuses, and 4 cyberCats, found ${refGroupKeys.length}, ${refStatusKeys.length}, and ${refCyberCatKeys.length}`);
    }

    for (const lang of I18N_LANGS) {
      const p = packs[lang];
      if (!p) {
        errors.push(`web/i18n/${lang}.js: missing window.__I18N__.${lang}`);
        continue;
      }
      if (lang === "ar" && p.meta?.dir !== "rtl") {
        errors.push(`web/i18n/ar.js: expected meta.dir === "rtl", got "${p.meta?.dir}"`);
      }

      const uiKeys = Object.keys(p.ui || {}).sort();
      const missingUi = refUiKeys.filter((k) => !uiKeys.includes(k));
      if (missingUi.length) errors.push(`web/i18n/${lang}.js: missing ui keys: ${missingUi.join(", ")}`);

      const gKeys = Object.keys(p.ui?.groups || {}).sort();
      const sKeys = Object.keys(p.ui?.statuses || {}).sort();
      const cKeys = Object.keys(p.ui?.cyberCats || {}).sort();
      if (JSON.stringify(gKeys) !== JSON.stringify(refGroupKeys)) {
        errors.push(`web/i18n/${lang}.js: ui.groups keys mismatch`);
      }
      if (JSON.stringify(sKeys) !== JSON.stringify(refStatusKeys)) {
        errors.push(`web/i18n/${lang}.js: ui.statuses keys mismatch`);
      }
      if (JSON.stringify(cKeys) !== JSON.stringify(refCyberCatKeys)) {
        errors.push(`web/i18n/${lang}.js: ui.cyberCats keys mismatch`);
      }

      const expectLen = (field, count) => {
        if (!Array.isArray(p[field]) || p[field].length !== count) {
          errors.push(`web/i18n/${lang}.js: ${field} expected length ${count}, got ${Array.isArray(p[field]) ? p[field].length : typeof p[field]}`);
        }
      };
      expectLen("dispatches", 4);
      expectLen("cyberIncidents", 8);
      expectLen("doomsday", 8);
      expectLen("prophecies", 12);
      expectLen("domains", 6);
      expectLen("tiers", 6);
      expectLen("reality", 12);
      expectLen("paths", 7);

      if (Array.isArray(p.cyberIncidents)) {
        const cIds = p.cyberIncidents.map((c) => c.id);
        if (JSON.stringify(cIds) !== JSON.stringify(expectedCyberIds)) {
          errors.push(`web/i18n/${lang}.js: cyberIncidents IDs mismatch (${cIds.join(", ")})`);
        }
      }

      if (Array.isArray(p.doomsday)) {
        const ids = p.doomsday.map((d) => d.id);
        if (JSON.stringify(ids) !== JSON.stringify(expectedDoomsdayIds)) {
          errors.push(`web/i18n/${lang}.js: doomsday IDs mismatch (${ids.join(", ")})`);
        }
      }

      if (Array.isArray(p.domains)) {
        const domIds = p.domains.map((d) => d.id);
        if (JSON.stringify(domIds) !== JSON.stringify(expectedDomainIds)) {
          errors.push(`web/i18n/${lang}.js: domain IDs mismatch (${domIds.join(", ")})`);
        }
        for (let i = 0; i < p.domains.length; i++) {
          const refTargets = Object.keys(portal.COUPLING_MATRIX[i]?.couplings || {}).sort();
          const curTargets = Object.keys(p.domains[i]?.couplings || {}).sort();
          if (curTargets.length !== 5 || JSON.stringify(curTargets) !== JSON.stringify(refTargets)) {
            errors.push(`web/i18n/${lang}.js: domain ${p.domains[i]?.id} couplings mismatch (${curTargets.join(",")})`);
          }
        }
      }

      if (Array.isArray(p.tiers)) {
        for (let i = 0; i < p.tiers.length; i++) {
          if (typeof p.tiers[i]?.label !== "string" || !p.tiers[i].label.includes("—")) {
            errors.push(`web/i18n/${lang}.js: tiers[${i}].label missing "—" delimiter`);
          }
        }
      }

      const docKeys = Object.keys(p.docs || {}).sort();
      if (JSON.stringify(docKeys) !== JSON.stringify(expectedDocs)) {
        errors.push(`web/i18n/${lang}.js: docs keys mismatch (${docKeys.length} vs ${expectedDocs.length})`);
      }

      const empties = findEmptyStrings(p, lang);
      if (empties.length) {
        errors.push(`web/i18n/${lang}.js: ${empties.length} empty string(s), e.g. ${empties.slice(0, 5).join(", ")}`);
      }
    }
    console.log(`      Verified ${I18N_LANGS.length} packs (${refUiKeys.length} ui keys, ${expectedDocs.length} doc maps).`);
  } catch (err) {
    errors.push(`i18n VM parity check failed: ${err.message}`);
  }

  // Suite 4: Static CI/CD translations
  console.log("[4/5] Checking static docs/i18n/ outputs...");
  const i18nIndexPath = path.join(rootDir, "docs", "i18n", "index.json");
  let checkedStatic = 0;
  if (await exists(i18nIndexPath)) {
    try {
      const idx = JSON.parse(await readFile(i18nIndexPath, "utf8"));
      for (const [lang, files] of Object.entries(idx)) {
        if (!Array.isArray(files)) {
          errors.push(`docs/i18n/index.json: entry for "${lang}" must be an array`);
          continue;
        }
        for (const rel of files) {
          const translatedPath = path.join(rootDir, "docs", "i18n", lang, rel);
          if (!(await exists(translatedPath))) {
            errors.push(`docs/i18n/index.json: missing translated file docs/i18n/${lang}/${rel}`);
            continue;
          }
          checkedStatic++;
          const txt = await readFile(translatedPath, "utf8");
          const parsed = parseFences(txt);
          if (parsed.unclosed) {
            errors.push(`docs/i18n/${lang}/${rel}:${parsed.unclosedAt}: unclosed fence in translated doc`);
          }
          if (/__TK\d+__/.test(txt)) {
            errors.push(`docs/i18n/${lang}/${rel}: leaked placeholder token (__TK<n>__)`);
          }
        }
      }
    } catch (err) {
      errors.push(`docs/i18n/index.json invalid JSON: ${err.message}`);
    }
  }
  console.log(`      Checked ${checkedStatic} static translated Markdown file(s).`);

  // Suite 5: Customizations & CI/CD hygiene
  console.log("[5/5] Checking .agents/ customizations & .github/workflows/...");
  for (const jsonRel of ["package.json", ".agents/hooks.json"]) {
    const abs = path.join(rootDir, jsonRel);
    try {
      JSON.parse(await readFile(abs, "utf8"));
    } catch (err) {
      errors.push(`${jsonRel}: invalid JSON (${err.message})`);
    }
  }

  const skillsDir = path.join(rootDir, ".agents", "skills");
  let skillCount = 0;
  if (await exists(skillsDir)) {
    const entries = await readdir(skillsDir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const skillMd = path.join(skillsDir, entry.name, "SKILL.md");
      if (!(await exists(skillMd))) {
        errors.push(`.agents/skills/${entry.name}: missing SKILL.md`);
        continue;
      }
      skillCount++;
      const text = await readFile(skillMd, "utf8");
      const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
      if (!fm) {
        errors.push(`.agents/skills/${entry.name}/SKILL.md: missing YAML frontmatter`);
        continue;
      }
      const nameMatch = fm[1].match(/^name:\s*(.+)$/m);
      const descMatch = fm[1].match(/^description:\s*(.+)$/m);
      const skillName = nameMatch ? nameMatch[1].trim().replace(/^["']|["']$/g, "") : "";
      const skillDesc = descMatch ? descMatch[1].trim().replace(/^["']|["']$/g, "") : "";
      if (!/^[a-z0-9-]+$/.test(skillName)) {
        errors.push(`.agents/skills/${entry.name}/SKILL.md: invalid frontmatter name "${skillName}" (must be lowercase hyphenated)`);
      }
      if (!skillDesc) {
        errors.push(`.agents/skills/${entry.name}/SKILL.md: missing non-empty frontmatter description`);
      }
    }
  }

  const wfDir = path.join(rootDir, ".github", "workflows");
  let wfCount = 0;
  if (await exists(wfDir)) {
    const entries = (await readdir(wfDir)).filter((f) => /\.ya?ml$/i.test(f));
    for (const file of entries) {
      wfCount++;
      const txt = await readFile(path.join(wfDir, file), "utf8");
      const lines = txt.split(/\r?\n/);
      let inOn = false;
      let eventIndent = -1;
      let currentEvent = "";
      let hasPaths = false;
      let hasPathsIgnore = false;

      const flushEvent = () => {
        if (currentEvent && hasPaths && hasPathsIgnore) {
          errors.push(`.github/workflows/${file}: event "${currentEvent}" defines both paths: and paths-ignore:`);
        }
        hasPaths = false;
        hasPathsIgnore = false;
      };

      for (const line of lines) {
        if (/^\s*#/.test(line) || !line.trim()) continue;
        if (/^on:\s*$/.test(line)) {
          inOn = true;
          eventIndent = -1;
          currentEvent = "";
          continue;
        }
        if (inOn && /^[A-Za-z0-9_-]+:/.test(line)) {
          flushEvent();
          inOn = false;
          continue;
        }
        if (!inOn) continue;

        const indent = line.match(/^(\s*)/)[1].length;
        const keyMatch = line.match(/^\s*([A-Za-z0-9_-]+):/);
        if (!keyMatch) continue;
        if (eventIndent === -1 || indent <= eventIndent) {
          flushEvent();
          eventIndent = indent;
          currentEvent = keyMatch[1];
        } else if (indent > eventIndent) {
          if (keyMatch[1] === "paths") hasPaths = true;
          if (keyMatch[1] === "paths-ignore") hasPathsIgnore = true;
        }
      }
      flushEvent();
    }
  }
  console.log(`      Checked ${skillCount} skill(s), ${wfCount} workflow(s).`);

  if (errors.length) {
    console.error(`\nFAILED with ${errors.length} error(s):`);
    for (const err of errors) console.error(`  - ${err}`);
    process.exit(1);
  }
  console.log("\nPASS — all 5 verification suites succeeded.");
}

async function cmdBuild() {
  const res = await runNode(["web/build-bundle.mjs"], { inherit: true });
  process.exit(res.code);
}

async function cmdBumpCache() {
  const htmlPath = path.join(rootDir, "index.html");
  const html = await readFile(htmlPath, "utf8");
  const matches = [...html.matchAll(/(\.\/web\/[^"'?\s]+)\?v=(\d+)/g)];
  if (!matches.length) {
    console.error("No ?v=N cache-busting query strings found in index.html");
    process.exit(1);
  }
  const currentMax = Math.max(...matches.map((m) => Number.parseInt(m[2], 10)));
  const next = currentMax + 1;
  const updated = html.replace(/(\.\/web\/[^"'?\s]+)\?v=\d+/g, `$1?v=${next}`);
  await writeFile(htmlPath, updated, "utf8");
  console.log(`Bumped ${matches.length} asset URL(s) in index.html: ?v=${currentMax} -> ?v=${next}`);
}

async function cmdScaffoldVolume(args) {
  const [numRaw, slugRaw, ...titleParts] = args;
  const title = titleParts.join(" ").trim();
  if (!numRaw || !slugRaw || !title) {
    console.error('Usage: node scripts/harness.mjs scaffold-volume <num> <slug> "<Title>"');
    process.exit(1);
  }
  const num = String(numRaw).padStart(2, "0");
  const slug = slugRaw.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
  const fileName = `${num}-${slug}.md`;
  const target = path.join(rootDir, "docs", fileName);
  if (await exists(target)) {
    console.error(`File already exists: docs/${fileName}`);
    process.exit(1);
  }

  const content = `# Volume ${num} — ${title}

> **Epistemic Tag Key:** \`[A]\` Empirical / Verified Real-World · \`[B]\` Literary & Speculative Canon · \`[C]\` Analytical Synthesis & Projection · \`[A/C]\` / \`[B/C]\` Hybrid.  
> **Baseline:** December 2026 (\`BD-3\`).  
> **Navigation:** [README Index](../README.md) · [Vol. 00 Taxonomy](./00-methodology-and-taxonomy.md) · [Vol. 09 Crossover](./09-contemporary-crossover-2026.md) · [Vol. 10 Doomsday & Prophecies](./10-doomsday-timeline-and-prophecies.md)

---

## 1. Executive Synthesis

Summarize the core thesis for **${title}** with explicit epistemic tags (\`[A]\`, \`[B]\`, \`[C]\`).

\`\`\`mermaid
flowchart LR
  Input["Empirical Signals (A)"] --> Synthesis["Structural Synthesis (C)"]
  Canon["Speculative Canon (B)"] --> Synthesis
  Synthesis --> Horizon["Policy & Survival Horizon"]
\`\`\`

---

## 2. Canonical Six-Tier Mapping

| Tier | Core Mechanism | Evidence & Canon |
| :--- | :--- | :--- |
| ${CANONICAL_TIERS[0]} | Deterministic execution under direct human command. | [A] Industrial baselines; [B] early service robotics. |
| ${CANONICAL_TIERS[1]} | Ambient mediation reshaping labor, attention, and belief. | [A] Recommender and LLM mediation; [B] cognitive-interface fiction. |
| ${CANONICAL_TIERS[2]} | Institutional hegemony, compute enclosure, and governance regimes. | [A] Sovereign hardware/cloud policy; [B] cyberpunk megacorps. |
| ${CANONICAL_TIERS[3]} | Autonomous escalation, cyber-physical rupture, and conflict. | [A] Edge-vision warfare and breach signals; [B] machine-war canon. |
| ${CANONICAL_TIERS[4]} | Containment, pacification, or simulated captivity horizons. | [C] Precursor lock-in dynamics; [B] simulated-captivity canon. |
| ${CANONICAL_TIERS[5]} | Verified symbiosis, neuro-integration, and co-governance paths. | [A] Early clinical BCIs; [C] aligned posthuman synthesis. |

---

## 3. Historical & Real-World Anchors

Document verified developments (\`[A]\`) with exact dates and primary citations.

---

## 4. Literary & Speculative Canon Parallels

Compare relevant works (\`[B]\`) against institutional dynamics (\`[C]\`).

---

## 5. Cross-Volume Integration

- Return to [Encyclopedia Hub](../README.md).
- Compare methodology in [Volume 00](./00-methodology-and-taxonomy.md).
- Track December 2026 signals in [Volume 09](./09-contemporary-crossover-2026.md).
`;

  await writeFile(target, content, "utf8");
  console.log(`Created docs/${fileName}`);
  console.log("Next steps:");
  console.log(`  1. Replace section prose with grounded [A]/[B]/[C] content.`);
  console.log(`  2. Link ./docs/${fileName} from README.md.`);
  console.log(`  3. Register docs/${fileName} in web/portal-data.js (PLATES) and web/i18n/{fr,ar,zh,ru}.js (docs).`);
  console.log(`  4. Run: npm run build && npm run bump-cache && npm run check`);
}

async function cmdTranslate(args) {
  const res = await runNode(["scripts/translate-docs.mjs", ...args], { inherit: true });
  process.exit(res.code);
}

async function cmdServe() {
  const res = await runNode(["web/serve.mjs"], { inherit: true });
  process.exit(res.code);
}

const [, , cmd, ...rest] = process.argv;
switch (cmd) {
  case "status":
    await cmdStatus();
    break;
  case "check":
    await cmdCheck();
    break;
  case "build":
    await cmdBuild();
    break;
  case "bump-cache":
    await cmdBumpCache();
    break;
  case "scaffold-volume":
    await cmdScaffoldVolume(rest);
    break;
  case "translate":
    await cmdTranslate(rest);
    break;
  case "serve":
    await cmdServe();
    break;
  default:
    console.log("Usage: node scripts/harness.mjs <command>");
    console.log("Commands: status | check | build | bump-cache | scaffold-volume <num> <slug> \"<Title>\" | translate | serve");
    process.exit(cmd ? 1 : 0);
}
