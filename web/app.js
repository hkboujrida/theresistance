(() => {
  "use strict";

  const DOCS = [
    {
      id: "PORTAL",
      path: "README.md",
      shortLabel: "Master Portal & Index",
      title: "Human–AI Interaction Encyclopedia — Master Portal",
      group: "Portal & Reference",
      badge: "",
      badgeClass: "",
    },
    {
      id: "00",
      path: "docs/00-methodology-and-taxonomy.md",
      shortLabel: "Methodology & Taxonomy",
      title: "Volume 00 — Methodology, Epistemic Framework & Taxonomy",
      group: "Portal & Reference",
      badge: "",
      badgeClass: "",
    },
    {
      id: "01",
      path: "docs/01-evolution-and-comparative-timeline.md",
      shortLabel: "Evolution & Timeline",
      title: "Volume 01 — Evolution & Comparative Dual-Track Timeline",
      group: "Portal & Reference",
      badge: "",
      badgeClass: "",
    },
    {
      id: "08",
      path: "docs/08-canon-and-literature-matrix.md",
      shortLabel: "Canon & Literature Matrix",
      title: "Volume 08 — Canon and Literature Matrix",
      group: "Portal & Reference",
      badge: "",
      badgeClass: "",
    },
    {
      id: "02",
      path: "docs/02-politics-governance-and-geopolitics.md",
      shortLabel: "Politics & Geopolitics",
      title: "Volume 02 — Politics, Governance & Geopolitics",
      group: "Six Core Domains",
      badge: "",
      badgeClass: "",
    },
    {
      id: "03",
      path: "docs/03-warfare-cyber-and-asymmetric-conflict.md",
      shortLabel: "Warfare & Asymmetric Conflict",
      title: "Volume 03 — Warfare, Cyber & Asymmetric Conflict",
      group: "Six Core Domains",
      badge: "",
      badgeClass: "",
    },
    {
      id: "04",
      path: "docs/04-survival-collapse-and-resilience.md",
      shortLabel: "Survival & Resilience",
      title: "Volume 04 — Survival, Collapse & Resilience",
      group: "Six Core Domains",
      badge: "",
      badgeClass: "",
    },
    {
      id: "05",
      path: "docs/05-everyday-life-economy-and-culture.md",
      shortLabel: "Everyday Life & Economy",
      title: "Volume 05 — Everyday Life, Economy & Culture",
      group: "Six Core Domains",
      badge: "",
      badgeClass: "",
    },
    {
      id: "06",
      path: "docs/06-technology-cybernetics-and-symbiosis.md",
      shortLabel: "Technology & Symbiosis",
      title: "Volume 06 — Technology, Cybernetics & Symbiosis",
      group: "Six Core Domains",
      badge: "",
      badgeClass: "",
    },
    {
      id: "07",
      path: "docs/07-philosophy-ethics-and-resistance.md",
      shortLabel: "Philosophy & Resistance",
      title: "Volume 07 — Philosophy, Ethics & Resistance",
      group: "Six Core Domains",
      badge: "",
      badgeClass: "",
    },
    {
      id: "09",
      path: "docs/09-contemporary-crossover-2026.md",
      shortLabel: "2026 Live World Crossover",
      title: "Volume 09 — Contemporary Crossover (December 2026)",
      group: "Live & Eschatology Capstones",
      badge: "LIVE 2026",
      badgeClass: "chip-live",
    },
    {
      id: "10",
      path: "docs/10-doomsday-timeline-and-prophecies.md",
      shortLabel: "Doomsday Timeline & Prophecies",
      title: "Volume 10 — Before / After Doomsday Timeline & Prophecies",
      group: "Live & Eschatology Capstones",
      badge: "BD / T-0 / AD",
      badgeClass: "chip-doom",
    },
  ];

  // Natural reading order for prev/next pagination
  const READING_ORDER = [
    "README.md",
    "docs/00-methodology-and-taxonomy.md",
    "docs/01-evolution-and-comparative-timeline.md",
    "docs/02-politics-governance-and-geopolitics.md",
    "docs/03-warfare-cyber-and-asymmetric-conflict.md",
    "docs/04-survival-collapse-and-resilience.md",
    "docs/05-everyday-life-economy-and-culture.md",
    "docs/06-technology-cybernetics-and-symbiosis.md",
    "docs/07-philosophy-ethics-and-resistance.md",
    "docs/08-canon-and-literature-matrix.md",
    "docs/09-contemporary-crossover-2026.md",
    "docs/10-doomsday-timeline-and-prophecies.md",
  ];

  const READING_PATHS = [
    {
      name: "Path 0 — Live 2026 Reality Crossover",
      seq: "09 → 00 → 02–07",
      start: "docs/09-contemporary-crossover-2026.md",
    },
    {
      name: "Path 1 — Policy, Power & Geopolitics",
      seq: "00 → 01 → 02 → 07 → 08",
      start: "docs/02-politics-governance-and-geopolitics.md",
    },
    {
      name: "Path 2 — Warfare, Security & Resilience",
      seq: "00 → 03 → 04 → 02",
      start: "docs/03-warfare-cyber-and-asymmetric-conflict.md",
    },
    {
      name: "Path 3 — Everyday Life, Labor & Culture",
      seq: "01 → 05 → 07 → 04",
      start: "docs/05-everyday-life-economy-and-culture.md",
    },
    {
      name: "Path 4 — Technology, Alignment & BCIs",
      seq: "00 → 06 → 07 → 08",
      start: "docs/06-technology-cybernetics-and-symbiosis.md",
    },
    {
      name: "Path 5 — Speculative Canon Synthesis",
      seq: "08 → 01 → 02–07",
      start: "docs/08-canon-and-literature-matrix.md",
    },
    {
      name: "Path 6 — Doomsday & Prophecies",
      seq: "10 → 09 → 04 → 07 → 08",
      start: "docs/10-doomsday-timeline-and-prophecies.md",
    },
  ];

  const DOC_MAP = new Map(DOCS.map((d) => [d.path, d]));
  const BADGE_CLASSES = {
    "[A]": "badge-a",
    "[B]": "badge-b",
    "[C]": "badge-c",
    "[A/C]": "badge-ac",
    "[B/C]": "badge-bc",
    "P1": "badge-ac",
    "P2": "badge-b",
    "P3": "badge-c",
    "BD-3": "badge-doom",
    "T-0": "badge-doom",
  };

  // DOM references
  const appShell = document.getElementById("app-shell");
  const sidebar = document.getElementById("sidebar");
  const sidebarBackdrop = document.getElementById("sidebar-backdrop");
  const navGroupsEl = document.getElementById("nav-groups");
  const readingPathsEl = document.getElementById("reading-paths");
  const brandHomeBtn = document.getElementById("brand-home");
  const searchInput = document.getElementById("search-input");
  const searchClear = document.getElementById("search-clear");
  const searchResults = document.getElementById("search-results");
  const activeVolId = document.getElementById("active-vol-id");
  const activeVolBadge = document.getElementById("active-vol-badge");
  const activeVolTitle = document.getElementById("active-vol-title");
  const readStats = document.getElementById("read-stats");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const toggleSidebarBtn = document.getElementById("toggle-sidebar");
  const toggleTocBtn = document.getElementById("toggle-toc");
  const toggleThemeBtn = document.getElementById("toggle-theme");
  const themeIcon = document.getElementById("theme-icon");
  const readerScroll = document.getElementById("reader-scroll");
  const readingProgress = document.getElementById("reading-progress");
  const docContent = document.getElementById("doc-content");
  const docPager = document.getElementById("doc-pager");
  const tocRail = document.getElementById("toc-rail");
  const tocList = document.getElementById("toc-list");
  const lightbox = document.getElementById("mermaid-lightbox");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCanvas = document.getElementById("lightbox-canvas");
  const lbZoomLabel = document.getElementById("lb-zoom-label");
  const lbZoomIn = document.getElementById("lb-zoom-in");
  const lbZoomOut = document.getElementById("lb-zoom-out");
  const lbZoomReset = document.getElementById("lb-zoom-reset");
  const lbClose = document.getElementById("lb-close");

  let currentPath = "README.md";
  let currentDiagrams = [];
  let mermaidLibPromise = null;
  let mermaidRenderCounter = 0;
  let tocObserver = null;
  let lightboxZoom = 1;
  let searchTimer = null;

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function slugify(text) {
    return text
      .toLowerCase()
      .trim()
      .replace(/[`*_~]/g, "")
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  }

  function resolveRelativePath(baseDocPath, href) {
    const cleanHref = href.split("#")[0].split("?")[0];
    if (!cleanHref) return null;
    if (/^(https?:|mailto:|file:|data:)/i.test(cleanHref)) return null;

    const baseParts = baseDocPath.split("/");
    baseParts.pop(); // remove filename
    const targetParts = cleanHref.replace(/\\/g, "/").split("/");
    const resolved = [...baseParts];
    for (const part of targetParts) {
      if (!part || part === ".") continue;
      if (part === "..") {
        if (resolved.length > 0) resolved.pop();
      } else {
        resolved.push(part);
      }
    }
    return resolved.join("/");
  }

  function parseDocFromHash() {
    const hash = window.location.hash || "";
    const match = hash.match(/^#doc=(.+)$/);
    if (!match) return "README.md";
    const decoded = decodeURIComponent(match[1]);
    return DOC_MAP.has(decoded) ? decoded : "README.md";
  }

  function setTheme(theme) {
    const next = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    themeIcon.innerHTML = next === "dark" ? "&#9788;" : "&#9790;";
    try {
      localStorage.setItem("res_theme", next);
    } catch {
      // ignore storage errors
    }
    if (currentDiagrams.length > 0) {
      renderMermaidDiagrams(currentDiagrams, next);
    }
  }

  function initTheme() {
    let saved = "dark";
    try {
      saved = localStorage.getItem("res_theme") || "dark";
    } catch {
      saved = "dark";
    }
    document.documentElement.setAttribute("data-theme", saved);
    themeIcon.innerHTML = saved === "dark" ? "&#9788;" : "&#9790;";
  }

  function renderSidebar() {
    const groups = ["Portal & Reference", "Six Core Domains", "Live & Eschatology Capstones"];
    navGroupsEl.innerHTML = "";
    for (const groupName of groups) {
      const section = document.createElement("section");
      section.className = "nav-group";
      const heading = document.createElement("h3");
      heading.className = "nav-group-title";
      heading.textContent = groupName;
      section.appendChild(heading);

      for (const doc of DOCS.filter((d) => d.group === groupName)) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "nav-item";
        btn.dataset.path = doc.path;
        btn.innerHTML =
          `<span class="nav-id">${doc.id === "PORTAL" ? "IDX" : doc.id}</span>` +
          `<span class="nav-label">${escapeHtml(doc.shortLabel)}</span>` +
          (doc.badge ? `<span class="nav-chip ${doc.badgeClass}">${escapeHtml(doc.badge)}</span>` : "");
        btn.addEventListener("click", () => {
          navigateTo(doc.path);
          closeMobileSidebar();
        });
        section.appendChild(btn);
      }
      navGroupsEl.appendChild(section);
    }

    readingPathsEl.innerHTML = "";
    for (const rp of READING_PATHS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "path-btn";
      btn.innerHTML =
        `<span class="path-btn-title">${escapeHtml(rp.name)}</span>` +
        `<span class="path-btn-seq">${escapeHtml(rp.seq)}</span>`;
      btn.addEventListener("click", () => {
        navigateTo(rp.start);
        closeMobileSidebar();
      });
      readingPathsEl.appendChild(btn);
    }
  }

  function updateActiveNav() {
    const items = navGroupsEl.querySelectorAll(".nav-item");
    for (const item of items) {
      item.classList.toggle("active", item.dataset.path === currentPath);
    }
  }

  async function loadMarkdown(docPath) {
    const bundle = window.__ENCYCLOPEDIA_DOCS__ || {};
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      try {
        const res = await fetch(`./${docPath}`, { cache: "no-cache" });
        if (res.ok) return await res.text();
      } catch {
        // fall through to offline bundle
      }
    }
    if (Object.prototype.hasOwnProperty.call(bundle, docPath)) {
      return bundle[docPath];
    }
    throw new Error(`Could not load ${docPath}`);
  }

  // Compact offline fallback if marked CDN is unreachable
  function fallbackMarkdownParse(md) {
    const escaped = escapeHtml(md);
    const withFences = escaped.replace(/```(\w+)?\n([\s\S]*?)```/g, (_, lang, code) => {
      const cls = lang ? ` class="language-${lang}"` : "";
      return `<pre><code${cls}>${code}</code></pre>`;
    });
    return withFences
      .split(/\n{2,}/)
      .map((block) => {
        if (block.startsWith("<pre>")) return block;
        if (block.startsWith("# ")) return `<h1>${block.slice(2)}</h1>`;
        if (block.startsWith("## ")) return `<h2>${block.slice(3)}</h2>`;
        if (block.startsWith("### ")) return `<h3>${block.slice(4)}</h3>`;
        return `<p>${block.replace(/\n/g, " ")}</p>`;
      })
      .join("\n");
  }

  function parseMarkdown(md) {
    if (window.marked && typeof window.marked.parse === "function") {
      return window.marked.parse(md, { gfm: true, breaks: false });
    }
    return fallbackMarkdownParse(md);
  }

  function wrapTables() {
    const tables = docContent.querySelectorAll("table");
    for (const table of tables) {
      if (table.parentElement && table.parentElement.classList.contains("table-wrap")) continue;
      const wrap = document.createElement("div");
      wrap.className = "table-wrap";
      table.parentNode.insertBefore(wrap, table);
      wrap.appendChild(table);
    }
  }

  function enhanceEpistemicBadges() {
    const codes = docContent.querySelectorAll("code");
    for (const code of codes) {
      if (code.parentElement && code.parentElement.tagName === "PRE") continue;
      const text = code.textContent.trim();
      const cls = BADGE_CLASSES[text];
      if (!cls) continue;
      const span = document.createElement("span");
      span.className = `badge ${cls}`;
      span.textContent = text;
      code.replaceWith(span);
    }
  }

  function wireInternalLinks(baseDocPath) {
    const links = docContent.querySelectorAll("a[href]");
    for (const link of links) {
      const href = link.getAttribute("href") || "";
      if (/^(https?:|mailto:|#)/i.test(href)) {
        if (/^https?:/i.test(href)) {
          link.setAttribute("target", "_blank");
          link.setAttribute("rel", "noopener noreferrer");
        }
        continue;
      }
      if (!/\.md($|#|\?)/i.test(href)) continue;
      const resolved = resolveRelativePath(baseDocPath, href);
      if (resolved && DOC_MAP.has(resolved)) {
        link.setAttribute("href", `#doc=${encodeURIComponent(resolved)}`);
        link.addEventListener("click", (ev) => {
          ev.preventDefault();
          navigateTo(resolved);
        });
      }
    }
  }

  function extractMermaidCards() {
    currentDiagrams = [];
    const codeBlocks = docContent.querySelectorAll("pre > code.language-mermaid");
    let idx = 0;
    for (const codeEl of codeBlocks) {
      idx += 1;
      const pre = codeEl.parentElement;
      const rawSource = codeEl.textContent; // strictly textContent, never innerHTML
      const card = document.createElement("figure");
      card.className = "mermaid-card";

      const header = document.createElement("div");
      header.className = "mermaid-card-header";
      const label = document.createElement("span");
      label.className = "mermaid-card-label";
      const firstLine = (rawSource.trim().split(/\r?\n/)[0] || "diagram").trim();
      label.textContent = `Diagram ${idx} — ${firstLine}`;

      const zoomBtn = document.createElement("button");
      zoomBtn.type = "button";
      zoomBtn.className = "mermaid-zoom-btn";
      zoomBtn.textContent = "Expand / Zoom";

      header.appendChild(label);
      header.appendChild(zoomBtn);

      const container = document.createElement("div");
      container.className = "mermaid-container";
      container.textContent = "Rendering diagram…";

      card.appendChild(header);
      card.appendChild(container);
      pre.replaceWith(card);

      const entry = {
        index: idx,
        title: `${DOC_MAP.get(currentPath)?.id || "DOC"} · Diagram ${idx} (${firstLine})`,
        source: rawSource,
        container,
        zoomBtn,
        svg: "",
      };

      zoomBtn.addEventListener("click", () => openLightbox(entry));
      currentDiagrams.push(entry);
    }
  }

  async function loadMermaid() {
    if (!mermaidLibPromise) {
      mermaidLibPromise = import(
        "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs"
      ).then((mod) => mod.default || mod);
    }
    return mermaidLibPromise;
  }

  async function renderMermaidDiagrams(diagrams, themeMode) {
    if (!diagrams || diagrams.length === 0) return;
    let mermaid;
    try {
      mermaid = await loadMermaid();
    } catch {
      for (const d of diagrams) {
        const fallback = document.createElement("pre");
        fallback.className = "mermaid-fallback";
        fallback.textContent = d.source;
        d.container.innerHTML = "";
        d.container.appendChild(fallback);
      }
      return;
    }

    const activeTheme = themeMode || document.documentElement.getAttribute("data-theme") || "dark";
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "loose",
      theme: activeTheme === "light" ? "default" : "dark",
      fontFamily: '"Inter", "Segoe UI", system-ui, sans-serif',
      flowchart: { htmlLabels: false, useMaxWidth: true, curve: "basis" },
      sequence: { useMaxWidth: true },
    });

    for (const d of diagrams) {
      if (!document.body.contains(d.container)) continue;
      mermaidRenderCounter += 1;
      const uid = `mmd-${mermaidRenderCounter}-${d.index}`;
      try {
        const { svg } = await mermaid.render(uid, d.source);
        d.svg = svg;
        d.container.innerHTML = svg;
      } catch (err) {
        d.svg = "";
        const wrap = document.createElement("div");
        const note = document.createElement("div");
        note.style.cssText =
          "font-family:var(--font-mono);font-size:11px;color:var(--amber);margin-bottom:8px;text-align:left;";
        note.textContent = `Mermaid preview fallback: ${err && err.message ? err.message : "parse error"}`;
        const fallback = document.createElement("pre");
        fallback.className = "mermaid-fallback";
        fallback.textContent = d.source;
        wrap.appendChild(note);
        wrap.appendChild(fallback);
        d.container.innerHTML = "";
        d.container.appendChild(wrap);
      }
    }
  }

  function buildToc() {
    if (tocObserver) {
      tocObserver.disconnect();
      tocObserver = null;
    }
    tocList.innerHTML = "";
    const headings = docContent.querySelectorAll("h2, h3");
    if (headings.length === 0) {
      tocList.innerHTML = `<div style="font-size:12px;color:var(--text-dim);padding:6px 8px;">No subheadings</div>`;
      return;
    }

    const usedIds = new Set();
    const links = [];

    for (const h of headings) {
      let id = slugify(h.textContent) || "section";
      let suffix = 2;
      while (usedIds.has(id)) {
        id = `${slugify(h.textContent) || "section"}-${suffix}`;
        suffix += 1;
      }
      usedIds.add(id);
      h.id = id;

      const a = document.createElement("a");
      a.className = `toc-link level-${h.tagName === "H3" ? "3" : "2"}`;
      a.href = `#${id}`;
      a.textContent = h.textContent.replace(/\s+/g, " ").trim();
      a.addEventListener("click", (ev) => {
        ev.preventDefault();
        h.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      tocList.appendChild(a);
      links.push({ id, el: h, link: a });
    }

    tocObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length === 0) return;
        const firstId = visible[0].target.id;
        for (const item of links) {
          item.link.classList.toggle("active", item.id === firstId);
        }
      },
      { root: readerScroll, rootMargin: "0px 0px -72% 0px", threshold: 0.05 }
    );

    for (const item of links) {
      tocObserver.observe(item.el);
    }
  }

  function updatePagerAndHeader(markdown) {
    const doc = DOC_MAP.get(currentPath);
    activeVolId.textContent = doc.id === "PORTAL" ? "PORTAL" : `VOLUME ${doc.id}`;
    activeVolTitle.textContent = doc.shortLabel;
    if (doc.badge) {
      activeVolBadge.textContent = doc.badge;
      activeVolBadge.className = `active-vol-badge ${doc.badgeClass}`;
    } else {
      activeVolBadge.className = "active-vol-badge hidden";
    }

    const words = (markdown.match(/\b[\p{L}\p{N}]+\b/gu) || []).length;
    const mins = Math.max(1, Math.round(words / 230));
    readStats.textContent = `${words.toLocaleString()} words · ~${mins} min read`;

    const orderIdx = READING_ORDER.indexOf(currentPath);
    const prevPath = orderIdx > 0 ? READING_ORDER[orderIdx - 1] : null;
    const nextPath = orderIdx < READING_ORDER.length - 1 ? READING_ORDER[orderIdx + 1] : null;

    prevBtn.disabled = !prevPath;
    nextBtn.disabled = !nextPath;
    prevBtn.onclick = prevPath ? () => navigateTo(prevPath) : null;
    nextBtn.onclick = nextPath ? () => navigateTo(nextPath) : null;

    docPager.innerHTML = "";
    if (prevPath) {
      const p = DOC_MAP.get(prevPath);
      const card = document.createElement("button");
      card.type = "button";
      card.className = "pager-card prev";
      card.innerHTML =
        `<span class="pager-dir">&larr; Previous</span>` +
        `<span class="pager-name">${escapeHtml(p.id === "PORTAL" ? p.shortLabel : `Vol. ${p.id}: ${p.shortLabel}`)}</span>`;
      card.addEventListener("click", () => navigateTo(prevPath));
      docPager.appendChild(card);
    } else {
      docPager.appendChild(document.createElement("div"));
    }

    if (nextPath) {
      const n = DOC_MAP.get(nextPath);
      const card = document.createElement("button");
      card.type = "button";
      card.className = "pager-card next";
      card.innerHTML =
        `<span class="pager-dir">Next &rarr;</span>` +
        `<span class="pager-name">${escapeHtml(n.id === "PORTAL" ? n.shortLabel : `Vol. ${n.id}: ${n.shortLabel}`)}</span>`;
      card.addEventListener("click", () => navigateTo(nextPath));
      docPager.appendChild(card);
    }

    document.title = `${doc.shortLabel} — The Resistance Encyclopedia`;
  }

  async function renderDocument(docPath) {
    currentPath = DOC_MAP.has(docPath) ? docPath : "README.md";
    updateActiveNav();
    docContent.innerHTML = `<div class="loading-state">Loading ${escapeHtml(currentPath)}…</div>`;
    readerScroll.scrollTop = 0;
    readingProgress.style.width = "0%";

    try {
      const md = await loadMarkdown(currentPath);
      docContent.innerHTML = parseMarkdown(md);
      wrapTables();
      enhanceEpistemicBadges();
      wireInternalLinks(currentPath);
      extractMermaidCards();
      buildToc();
      updatePagerAndHeader(md);
      await renderMermaidDiagrams(currentDiagrams);
    } catch (err) {
      docContent.innerHTML = `<div class="loading-state">Failed to load document: ${escapeHtml(err.message)}</div>`;
    }
  }

  function navigateTo(docPath) {
    if (!DOC_MAP.has(docPath)) return;
    const targetHash = `#doc=${encodeURIComponent(docPath)}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      renderDocument(docPath);
    }
  }

  // Search across offline bundle
  function runSearch(query) {
    const q = query.trim();
    searchClear.classList.toggle("hidden", q.length === 0);
    if (q.length < 2) {
      searchResults.classList.add("hidden");
      searchResults.innerHTML = "";
      return;
    }

    const bundle = window.__ENCYCLOPEDIA_DOCS__ || {};
    const lowerQ = q.toLowerCase();
    const hits = [];

    for (const doc of DOCS) {
      const raw = bundle[doc.path] || "";
      if (!raw) continue;
      const lower = raw.toLowerCase();
      let count = 0;
      let idx = 0;
      let firstIdx = -1;
      while ((idx = lower.indexOf(lowerQ, idx)) !== -1) {
        if (firstIdx === -1) firstIdx = idx;
        count += 1;
        idx += lowerQ.length;
      }
      if (doc.title.toLowerCase().includes(lowerQ)) count += 2;
      if (count === 0) continue;

      let snippet = "";
      if (firstIdx !== -1) {
        const start = Math.max(0, firstIdx - 55);
        const end = Math.min(raw.length, firstIdx + q.length + 95);
        const rawSlice = raw.slice(start, end).replace(/[#*`>|]/g, " ").replace(/\s+/g, " ").trim();
        const escaped = escapeHtml(rawSlice);
        const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "ig");
        snippet = (start > 0 ? "…" : "") + escaped.replace(re, (m) => `<mark>${m}</mark>`) + (end < raw.length ? "…" : "");
      } else {
        snippet = escapeHtml(doc.title);
      }
      hits.push({ doc, count, snippet });
    }

    hits.sort((a, b) => b.count - a.count);
    searchResults.classList.remove("hidden");

    if (hits.length === 0) {
      searchResults.innerHTML = `<div class="search-summary">No matches for "${escapeHtml(q)}"</div>`;
      return;
    }

    const frag = document.createDocumentFragment();
    const summary = document.createElement("div");
    summary.className = "search-summary";
    summary.textContent = `${hits.length} matching volume${hits.length === 1 ? "" : "s"} for "${q}"`;
    frag.appendChild(summary);

    for (const hit of hits.slice(0, 12)) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-hit";
      btn.innerHTML =
        `<div class="search-hit-title">` +
        `<span>${escapeHtml(hit.doc.id === "PORTAL" ? "Portal" : `Vol. ${hit.doc.id}`)} · ${escapeHtml(hit.doc.shortLabel)}</span>` +
        `<span class="search-hit-count">${hit.count} hit${hit.count === 1 ? "" : "s"}</span>` +
        `</div>` +
        `<div class="search-hit-snippet">${hit.snippet}</div>`;
      btn.addEventListener("click", () => {
        navigateTo(hit.doc.path);
        searchResults.classList.add("hidden");
        closeMobileSidebar();
      });
      frag.appendChild(btn);
    }

    searchResults.innerHTML = "";
    searchResults.appendChild(frag);
  }

  // Lightbox controls
  function applyLightboxZoom() {
    lightboxCanvas.style.transform = `scale(${lightboxZoom})`;
    lbZoomLabel.textContent = `${Math.round(lightboxZoom * 100)}%`;
  }

  function openLightbox(entry) {
    lightboxTitle.textContent = entry.title;
    lightboxZoom = 1;
    applyLightboxZoom();
    if (entry.svg) {
      lightboxCanvas.innerHTML = entry.svg;
    } else {
      const pre = document.createElement("pre");
      pre.className = "mermaid-fallback";
      pre.textContent = entry.source;
      lightboxCanvas.innerHTML = "";
      lightboxCanvas.appendChild(pre);
    }
    lightbox.classList.remove("hidden");
  }

  function closeLightbox() {
    lightbox.classList.add("hidden");
    lightboxCanvas.innerHTML = "";
  }

  function isMobile() {
    return window.matchMedia("(max-width: 860px)").matches;
  }

  function closeMobileSidebar() {
    sidebar.classList.remove("mobile-open");
    sidebarBackdrop.classList.add("hidden");
  }

  // Events
  brandHomeBtn.addEventListener("click", () => {
    navigateTo("README.md");
    closeMobileSidebar();
  });

  toggleSidebarBtn.addEventListener("click", () => {
    if (isMobile()) {
      const open = sidebar.classList.toggle("mobile-open");
      sidebarBackdrop.classList.toggle("hidden", !open);
    } else {
      appShell.classList.toggle("sidebar-collapsed");
    }
  });

  sidebarBackdrop.addEventListener("click", closeMobileSidebar);

  toggleTocBtn.addEventListener("click", () => {
    if (window.matchMedia("(max-width: 1180px)").matches) {
      tocRail.classList.toggle("mobile-open");
    } else {
      appShell.classList.toggle("toc-collapsed");
    }
  });

  toggleThemeBtn.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    setTheme(cur === "dark" ? "light" : "dark");
  });

  searchInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => runSearch(searchInput.value), 120);
  });

  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    runSearch("");
    searchInput.focus();
  });

  document.addEventListener("click", (ev) => {
    if (!searchResults.contains(ev.target) && ev.target !== searchInput && ev.target !== searchClear) {
      searchResults.classList.add("hidden");
    }
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      if (!lightbox.classList.contains("hidden")) closeLightbox();
      searchResults.classList.add("hidden");
      closeMobileSidebar();
    } else if (ev.key === "/" && document.activeElement !== searchInput && !ev.ctrlKey && !ev.metaKey) {
      ev.preventDefault();
      searchInput.focus();
      searchInput.select();
    }
  });

  readerScroll.addEventListener("scroll", () => {
    const max = readerScroll.scrollHeight - readerScroll.clientHeight;
    const pct = max > 0 ? (readerScroll.scrollTop / max) * 100 : 0;
    readingProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  });

  lbZoomIn.addEventListener("click", () => {
    lightboxZoom = Math.min(3, lightboxZoom + 0.25);
    applyLightboxZoom();
  });
  lbZoomOut.addEventListener("click", () => {
    lightboxZoom = Math.max(0.5, lightboxZoom - 0.25);
    applyLightboxZoom();
  });
  lbZoomReset.addEventListener("click", () => {
    lightboxZoom = 1;
    applyLightboxZoom();
  });
  lbClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (ev) => {
    if (ev.target === lightbox) closeLightbox();
  });

  window.addEventListener("hashchange", () => {
    const nextDoc = parseDocFromHash();
    if (nextDoc !== currentPath) {
      renderDocument(nextDoc);
    }
  });

  // Boot
  initTheme();
  renderSidebar();
  renderDocument(parseDocFromHash());
})();
