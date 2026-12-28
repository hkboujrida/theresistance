import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..", "..");

async function consumeStdin() {
  try {
    const chunks = [];
    for await (const chunk of process.stdin) chunks.push(chunk);
    return Buffer.concat(chunks).toString("utf8");
  } catch {
    return "";
  }
}

async function main() {
  await consumeStdin();

  const docFiles = ["README.md"];
  try {
    const entries = await readdir(path.join(rootDir, "docs"));
    for (const f of entries.filter((n) => n.toLowerCase().endsWith(".md")).sort()) {
      docFiles.push(`docs/${f}`);
    }
  } catch {
    // Ignore missing docs directory
  }

  let bundleStatus = "missing";
  try {
    const bundleSrc = await readFile(path.join(rootDir, "web", "docs-bundle.js"), "utf8");
    const ctx = { window: {} };
    vm.createContext(ctx);
    vm.runInContext(bundleSrc, ctx);
    const bundled = ctx.window.__ENCYCLOPEDIA_DOCS__ || {};
    const keys = Object.keys(bundled);
    let inSync = keys.length === docFiles.length;
    if (inSync) {
      for (const rel of docFiles) {
        const disk = (await readFile(path.join(rootDir, rel), "utf8")).replace(/\r\n/g, "\n");
        const bundledText = String(bundled[rel] ?? "").replace(/\r\n/g, "\n");
        if (bundledText !== disk) {
          inSync = false;
          break;
        }
      }
    }
    bundleStatus = inSync ? "in sync" : "STALE (run npm run build)";
  } catch {
    bundleStatus = "unreadable";
  }

  let cacheVer = "none";
  try {
    const html = await readFile(path.join(rootDir, "index.html"), "utf8");
    const versions = [...new Set([...html.matchAll(/\.\/web\/[^"'?\s]+\?v=(\d+)/g)].map((m) => m[1]))];
    cacheVer = versions.length ? `?v=${versions.join(",")}` : "none";
  } catch {
    // Ignore
  }

  let i18nSummary = "none";
  try {
    const idx = JSON.parse(await readFile(path.join(rootDir, "docs", "i18n", "index.json"), "utf8"));
    i18nSummary = Object.entries(idx)
      .map(([lang, files]) => `${lang}:${Array.isArray(files) ? files.length : 0}`)
      .join(", ");
  } catch {
    // Ignore
  }

  const msg =
    `The Resistance repo state — ` +
    `English volumes: ${docFiles.length} | ` +
    `docs-bundle.js: ${bundleStatus} | ` +
    `cache-bust: ${cacheVer} | ` +
    `docs/i18n coverage: ${i18nSummary}. ` +
    `See AGENTS.md for editorial, subpath, i18n parity, and rebase-before-push rules. Run \`npm run check\` to verify.`;

  process.stdout.write(
    JSON.stringify({
      injectSteps: [
        {
          systemMessage: {
            systemMessage: msg,
          },
        },
      ],
    })
  );
}

main().catch(() => {
  process.stdout.write(JSON.stringify({}));
});
