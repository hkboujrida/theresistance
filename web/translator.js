(() => {
  "use strict";

  const GOOGLE_CODES = {
    fr: "fr",
    ar: "ar",
    zh: "zh-CN",
    ru: "ru",
  };
  const MM_CODES = {
    fr: "fr",
    ar: "ar",
    zh: "zh-CN",
    ru: "ru",
  };

  const CACHE_PREFIX = "res_tr_v1_";
  const MAX_CACHE_ENTRIES = 1200;
  let staticCatalogPromise = null;

  function hashText(str) {
    let h = 5381;
    for (let i = 0; i < str.length; i += 1) {
      h = ((h << 5) + h + str.charCodeAt(i)) | 0;
    }
    return (h >>> 0).toString(36);
  }

  function cacheGet(lang, text) {
    try {
      return localStorage.getItem(`${CACHE_PREFIX}${lang}_${hashText(text)}`);
    } catch {
      return null;
    }
  }

  function cacheSet(lang, text, translated) {
    if (!translated || translated === text) return;
    try {
      if (localStorage.length > MAX_CACHE_ENTRIES) {
        const keys = [];
        for (let i = 0; i < localStorage.length; i += 1) {
          const k = localStorage.key(i);
          if (k && k.startsWith(CACHE_PREFIX)) keys.push(k);
        }
        keys.slice(0, 250).forEach((k) => localStorage.removeItem(k));
      }
      localStorage.setItem(`${CACHE_PREFIX}${lang}_${hashText(text)}`, translated);
    } catch {
      // ignore quota exceeded
    }
  }

  async function checkStaticCatalog() {
    if (!staticCatalogPromise) {
      if (window.location.protocol !== "http:" && window.location.protocol !== "https:") {
        staticCatalogPromise = Promise.resolve({});
      } else {
        staticCatalogPromise = fetch("./docs/i18n/index.json", { cache: "no-cache" })
          .then((r) => (r.ok ? r.json() : {}))
          .catch(() => ({}));
      }
    }
    return staticCatalogPromise;
  }

  async function loadStaticDoc(docPath, lang) {
    const catalog = await checkStaticCatalog();
    const list = catalog && catalog[lang];
    if (!Array.isArray(list) || !list.includes(docPath)) return null;
    try {
      const res = await fetch(`./docs/i18n/${lang}/${docPath}`, { cache: "no-cache" });
      if (!res.ok) return null;
      return await res.text();
    } catch {
      return null;
    }
  }

  async function googleTranslate(text, lang, signal) {
    const tl = GOOGLE_CODES[lang] || lang;
    const url =
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(tl)}` +
      `&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url, { signal });
    if (!res.ok) throw new Error(`GTX ${res.status}`);
    const json = await res.json();
    if (!Array.isArray(json) || !Array.isArray(json[0])) throw new Error("GTX malformed");
    return json[0].map((seg) => (Array.isArray(seg) ? seg[0] : "")).join("");
  }

  async function myMemoryTranslate(text, lang, signal) {
    const tl = MM_CODES[lang] || lang;
    const url =
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${encodeURIComponent(tl)}`;
    const res = await fetch(url, { signal });
    if (!res.ok) throw new Error(`MM ${res.status}`);
    const json = await res.json();
    const out = json && json.responseData && json.responseData.translatedText;
    if (!out) throw new Error("MM empty");
    return out;
  }

  async function translateString(text, lang, signal) {
    try {
      return await googleTranslate(text, lang, signal);
    } catch (err) {
      if (signal && signal.aborted) throw err;
      return await myMemoryTranslate(text, lang, signal);
    }
  }

  function shouldSkipNode(node) {
    let el = node.parentElement;
    while (el) {
      const tag = el.tagName;
      if (tag === "PRE" || tag === "CODE" || tag === "SCRIPT" || tag === "STYLE" || tag === "SVG" || tag === "svg") {
        return true;
      }
      if (
        el.classList &&
        (el.classList.contains("mermaid-card") ||
          el.classList.contains("mermaid-container") ||
          el.classList.contains("stamp"))
      ) {
        return true;
      }
      el = el.parentElement;
    }
    const raw = node.nodeValue || "";
    const trimmed = raw.trim();
    if (trimmed.length < 2) return true;
    // Skip pure punctuation / numbers / arrows / dividers
    if (/^[\d\s.,:;!?—–\-+*/%=()[\]{}|<>·•→←↗↓#&]+$/.test(trimmed)) return true;
    return false;
  }

  function collectTextNodes(container) {
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
    const items = [];
    let node;
    while ((node = walker.nextNode())) {
      if (shouldSkipNode(node)) continue;
      const raw = node.nodeValue;
      const lead = raw.match(/^\s*/)[0];
      const trail = raw.match(/\s*$/)[0];
      const core = raw.trim();
      items.push({ node, lead, trail, core });
    }
    return items;
  }

  function makeBatches(entries, maxChars = 900) {
    const batches = [];
    let cur = [];
    let len = 0;
    for (const item of entries) {
      const est = item.core.length + 10;
      if (cur.length > 0 && len + est > maxChars) {
        batches.push(cur);
        cur = [];
        len = 0;
      }
      cur.push(item);
      len += est;
    }
    if (cur.length > 0) batches.push(cur);
    return batches;
  }

  async function translateBatch(batch, lang, signal) {
    if (batch.length === 1) {
      const item = batch[0];
      const out = await translateString(item.core, lang, signal);
      item.node.nodeValue = `${item.lead}${out}${item.trail}`;
      cacheSet(lang, item.core, out);
      return 1;
    }

    const joined = batch.map((it, i) => `[[${i}]] ${it.core}`).join("\n");
    let rawOut;
    try {
      rawOut = await translateString(joined, lang, signal);
    } catch (err) {
      if (signal && signal.aborted) throw err;
      throw err;
    }

    const parts = new Map();
    const re = /\[\[\s*(\d+)\s*\]\]\s*/g;
    const markers = [];
    let m;
    while ((m = re.exec(rawOut)) !== null) {
      markers.push({ idx: Number.parseInt(m[1], 10), start: m.index, contentStart: re.lastIndex });
    }
    for (let i = 0; i < markers.length; i += 1) {
      const end = i + 1 < markers.length ? markers[i + 1].start : rawOut.length;
      const val = rawOut.slice(markers[i].contentStart, end).trim();
      parts.set(markers[i].idx, val);
    }

    if (parts.size === batch.length) {
      batch.forEach((item, i) => {
        const val = parts.get(i);
        if (val) {
          item.node.nodeValue = `${item.lead}${val}${item.trail}`;
          cacheSet(lang, item.core, val);
        }
      });
      return batch.length;
    }

    // Fallback: translate individual items if marker splitting misaligned
    for (const item of batch) {
      if (signal && signal.aborted) break;
      const out = await translateString(item.core, lang, signal);
      item.node.nodeValue = `${item.lead}${out}${item.trail}`;
      cacheSet(lang, item.core, out);
    }
    return batch.length;
  }

  async function translateDom(containerEl, lang, opts = {}) {
    const { signal, onProgress } = opts;
    const all = collectTextNodes(containerEl);
    const total = all.length;
    if (total === 0) return { done: 0, total: 0, failed: 0 };

    let done = 0;
    let failed = 0;
    const uncached = [];

    for (const item of all) {
      const hit = cacheGet(lang, item.core);
      if (hit) {
        item.node.nodeValue = `${item.lead}${hit}${item.trail}`;
        done += 1;
      } else {
        uncached.push(item);
      }
    }
    if (onProgress) onProgress(done, total);
    if (uncached.length === 0) return { done, total, failed: 0 };

    const batches = makeBatches(uncached, 900);
    let cursor = 0;
    const concurrency = Math.min(4, batches.length);

    async function worker() {
      while (cursor < batches.length) {
        if (signal && signal.aborted) return;
        const myIdx = cursor;
        cursor += 1;
        const batch = batches[myIdx];
        try {
          const count = await translateBatch(batch, lang, signal);
          done += count;
        } catch (err) {
          if (signal && signal.aborted) return;
          failed += batch.length;
          done += batch.length;
        }
        if (onProgress) onProgress(done, total);
      }
    }

    await Promise.all(Array.from({ length: concurrency }, () => worker()));
    return { done, total, failed };
  }

  window.__LIVE_TRANSLATOR__ = {
    checkStaticCatalog,
    loadStaticDoc,
    translateDom,
  };
})();
