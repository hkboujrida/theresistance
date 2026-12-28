import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const outRoot = path.join(rootDir, "docs", "i18n");
const manifestPath = path.join(outRoot, ".manifest.json");
const indexPath = path.join(outRoot, "index.json");

const LANG_NAMES = {
  fr: { google: "fr", deepl: "FR", name: "French" },
  ar: { google: "ar", deepl: "AR", name: "Arabic" },
  zh: { google: "zh-CN", deepl: "ZH", name: "Simplified Chinese" },
  ru: { google: "ru", deepl: "RU", name: "Russian" },
};

function parseArgs(argv) {
  const opts = { langs: ["fr", "ar", "zh", "ru"], only: null, force: false, dryRun: false };
  for (const arg of argv.slice(2)) {
    if (arg.startsWith("--langs=")) {
      opts.langs = arg.slice(8).split(",").map((s) => s.trim().toLowerCase()).filter((s) => LANG_NAMES[s]);
    } else if (arg.startsWith("--only=")) {
      opts.only = arg.slice(7).replace(/\\/g, "/").trim();
    } else if (arg === "--force") {
      opts.force = true;
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    }
  }
  return opts;
}

function sha256(str) {
  return crypto.createHash("sha256").update(str, "utf8").digest("hex").slice(0, 16);
}

async function readJsonSafe(filePath, fallback) {
  try {
    return JSON.parse(await readFile(filePath, "utf8"));
  } catch {
    return fallback;
  }
}

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function translateOpenAI(text, lang) {
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      messages: [
        {
          role: "system",
          content:
            `Translate the following Markdown text from English into ${LANG_NAMES[lang].name}. ` +
            "Preserve ALL tokens like __TK0__, __TK1__, Markdown symbols (#, >, *, **, |, -), and formatting verbatim. Output ONLY the translated text.",
        },
        { role: "user", content: text },
      ],
    }),
  });
  if (!res.ok) throw new Error(`OpenAI ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return data.choices[0].message.content;
}

async function translateDeepL(text, lang) {
  const base = process.env.DEEPL_API_KEY.endsWith(":fx")
    ? "https://api-free.deepl.com/v2/translate"
    : "https://api.deepl.com/v2/translate";
  const res = await fetch(base, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `DeepL-Auth-Key ${process.env.DEEPL_API_KEY}`,
    },
    body: JSON.stringify({ text: [text], target_lang: LANG_NAMES[lang].deepl, source_lang: "EN" }),
  });
  if (!res.ok) throw new Error(`DeepL ${res.status}`);
  const data = await res.json();
  return data.translations[0].text;
}

async function translateGoogle(text, lang) {
  const tl = LANG_NAMES[lang].google;
  const url =
    `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(tl)}` +
    `&dt=t&q=${encodeURIComponent(text)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`GTX ${res.status}`);
  const data = await res.json();
  return data[0].map((seg) => (Array.isArray(seg) ? seg[0] : "")).join("");
}

async function translateMyMemory(text, lang) {
  const tl = LANG_NAMES[lang].google;
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${encodeURIComponent(tl)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`MM ${res.status}`);
  const data = await res.json();
  const out = data?.responseData?.translatedText;
  if (!out) throw new Error("MM empty");
  return out;
}

async function translateChunk(text, lang) {
  if (!text.trim()) return text;
  let lastErr;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      if (process.env.OPENAI_API_KEY) return await translateOpenAI(text, lang);
      if (process.env.DEEPL_API_KEY) return await translateDeepL(text, lang);
      try {
        return await translateGoogle(text, lang);
      } catch {
        return await translateMyMemory(text, lang);
      }
    } catch (err) {
      lastErr = err;
      await sleep(600 * (attempt + 1));
    }
  }
  console.warn(`  [warn] chunk fallback to EN (${lastErr?.message})`);
  return text;
}

function maskLine(line) {
  const tokens = [];
  const stash = (match) => {
    const key = `__TK${tokens.length}__`;
    tokens.push(match);
    return key;
  };
  let masked = line;
  // Preserve inline code spans
  masked = masked.replace(/`[^`]+`/g, stash);
  // Preserve link target URLs: ](...)
  masked = masked.replace(/\]\([^)]+\)/g, stash);
  // Preserve HTML tags
  masked = masked.replace(/<[^>]+>/g, stash);
  return { masked, tokens };
}

function unmaskLine(line, tokens) {
  let out = line;
  for (let i = 0; i < tokens.length; i += 1) {
    const re = new RegExp(`__\\s*TK\\s*${i}\\s*__`, "gi");
    out = out.replace(re, tokens[i]);
  }
  return out;
}

async function translateMarkdown(md, lang) {
  const lines = md.split(/\r?\n/);
  const output = new Array(lines.length);
  const queue = [];
  let inFence = false;

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const trimmed = line.trim();

    if (/^```/.test(trimmed)) {
      inFence = !inFence;
      output[i] = line;
      continue;
    }
    if (
      inFence ||
      !trimmed ||
      /^---+$/.test(trimmed) ||
      /^\|[\s:|-]+\|$/.test(trimmed)
    ) {
      output[i] = line;
      continue;
    }

    const { masked, tokens } = maskLine(line);
    if (!/[A-Za-z]{2,}/.test(masked.replace(/__TK\d+__/g, ""))) {
      output[i] = line;
      continue;
    }
    queue.push({ idx: i, masked, tokens });
  }

  // Batch translate queued lines (keep line count 1:1)
  const batchSize = 10;
  let batch = [];
  let chars = 0;

  async function flush(items) {
    if (!items.length) return;
    const joined = items.map((x) => x.masked).join("\n");
    const translated = await translateChunk(joined, lang);
    const outLines = translated.split(/\r?\n/);
    if (outLines.length === items.length) {
      items.forEach((x, k) => { output[x.idx] = unmaskLine(outLines[k], x.tokens); });
    } else {
      for (const x of items) {
        const single = await translateChunk(x.masked, lang);
        output[x.idx] = unmaskLine(single, x.tokens);
        await sleep(120);
      }
    }
    await sleep(160);
  }

  for (const item of queue) {
    if (batch.length >= batchSize || (batch.length > 0 && chars + item.masked.length > 1400)) {
      await flush(batch);
      batch = [];
      chars = 0;
    }
    batch.push(item);
    chars += item.masked.length + 1;
  }
  await flush(batch);

  return output.join("\n");
}

async function listSources() {
  const sources = ["README.md"];
  const files = (await readdir(path.join(rootDir, "docs")))
    .filter((f) => f.toLowerCase().endsWith(".md"))
    .sort((a, b) => a.localeCompare(b));
  for (const f of files) sources.push(`docs/${f}`);
  return sources;
}

async function main() {
  const opts = parseArgs(process.argv);
  const allSources = await listSources();
  const targets = opts.only ? allSources.filter((s) => s === opts.only) : allSources;
  if (!targets.length) {
    console.error("No matching source files found.");
    process.exit(1);
  }

  const backend = process.env.OPENAI_API_KEY
    ? `OpenAI (${process.env.OPENAI_MODEL || "gpt-4o-mini"})`
    : process.env.DEEPL_API_KEY
      ? "DeepL"
      : "Google GTX (MyMemory fallback)";
  console.log(`Backend: ${backend} | Langs: ${opts.langs.join(", ")} | Files: ${targets.length}`);

  const manifest = await readJsonSafe(manifestPath, {});
  const index = await readJsonSafe(indexPath, {});

  await mkdir(outRoot, { recursive: true });

  for (const lang of opts.langs) {
    index[lang] = Array.isArray(index[lang]) ? index[lang] : [];
    manifest[lang] = manifest[lang] || {};
    for (const rel of targets) {
      const src = await readFile(path.join(rootDir, rel), "utf8");
      const hash = sha256(src);
      if (!opts.force && manifest[lang][rel] === hash && index[lang].includes(rel)) {
        console.log(`  [skip] ${lang}/${rel} (unchanged)`);
        continue;
      }
      if (opts.dryRun) {
        console.log(`  [dry]  ${lang}/${rel} (${src.length} chars)`);
        continue;
      }
      console.log(`  [run]  ${lang}/${rel} …`);
      const translated = await translateMarkdown(src, lang);
      const dest = path.join(outRoot, lang, rel);
      await mkdir(path.dirname(dest), { recursive: true });
      await writeFile(dest, translated, "utf8");
      manifest[lang][rel] = hash;
      if (!index[lang].includes(rel)) {
        index[lang].push(rel);
        index[lang].sort((a, b) => a.localeCompare(b));
      }
      await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n", "utf8");
      await writeFile(indexPath, JSON.stringify(index, null, 2) + "\n", "utf8");
    }
  }
  console.log("Translation pass complete.");
}

main().catch((err) => {
  console.error("translate-docs failed:", err);
  process.exit(1);
});
