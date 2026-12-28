(() => {
  "use strict";

  const DOCS = [
    { id: "PORTAL", path: "README.md", shortLabel: "Master Portal & Index", title: "Human–AI Interaction Encyclopedia — Master Portal", group: "Portal & Reference", badge: "", badgeClass: "", accent: "cyan" },
    { id: "00", path: "docs/00-methodology-and-taxonomy.md", shortLabel: "Methodology & Taxonomy", title: "Volume 00 — Methodology, Epistemic Framework & Taxonomy", group: "Portal & Reference", badge: "", badgeClass: "", accent: "blue" },
    { id: "01", path: "docs/01-evolution-and-comparative-timeline.md", shortLabel: "Evolution & Timeline", title: "Volume 01 — Evolution & Comparative Dual-Track Timeline", group: "Portal & Reference", badge: "", badgeClass: "", accent: "cyan" },
    { id: "08", path: "docs/08-canon-and-literature-matrix.md", shortLabel: "Canon & Literature Matrix", title: "Volume 08 — Canon and Literature Matrix", group: "Portal & Reference", badge: "", badgeClass: "", accent: "violet" },
    { id: "02", path: "docs/02-politics-governance-and-geopolitics.md", shortLabel: "Politics & Geopolitics", title: "Volume 02 — Politics, Governance & Geopolitics", group: "Six Core Domains", badge: "", badgeClass: "", accent: "cyan" },
    { id: "03", path: "docs/03-warfare-cyber-and-asymmetric-conflict.md", shortLabel: "Warfare & Asymmetric Conflict", title: "Volume 03 — Warfare, Cyber & Asymmetric Conflict", group: "Six Core Domains", badge: "", badgeClass: "", accent: "crimson" },
    { id: "04", path: "docs/04-survival-collapse-and-resilience.md", shortLabel: "Survival & Resilience", title: "Volume 04 — Survival, Collapse & Resilience", group: "Six Core Domains", badge: "", badgeClass: "", accent: "amber" },
    { id: "05", path: "docs/05-everyday-life-economy-and-culture.md", shortLabel: "Everyday Life & Economy", title: "Volume 05 — Everyday Life, Economy & Culture", group: "Six Core Domains", badge: "", badgeClass: "", accent: "blue" },
    { id: "06", path: "docs/06-technology-cybernetics-and-symbiosis.md", shortLabel: "Technology & Symbiosis", title: "Volume 06 — Technology, Cybernetics & Symbiosis", group: "Six Core Domains", badge: "", badgeClass: "", accent: "violet" },
    { id: "07", path: "docs/07-philosophy-ethics-and-resistance.md", shortLabel: "Philosophy & Resistance", title: "Volume 07 — Philosophy, Ethics & Resistance", group: "Six Core Domains", badge: "", badgeClass: "", accent: "emerald" },
    { id: "09", path: "docs/09-contemporary-crossover-2026.md", shortLabel: "2026 Live World Crossover", title: "Volume 09 — Contemporary Crossover (December 2026)", group: "Live & Eschatology Capstones", badge: "LIVE 2026", badgeClass: "chip-live", accent: "crimson" },
    { id: "10", path: "docs/10-doomsday-timeline-and-prophecies.md", shortLabel: "Doomsday Timeline & Prophecies", title: "Volume 10 — Before / After Doomsday Timeline & Prophecies", group: "Live & Eschatology Capstones", badge: "BD / T-0 / AD", badgeClass: "chip-doom", accent: "amber" },
  ];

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
    { name: "Path 0 — Live 2026 Crossover", seq: "09 → 00 → 02–07", start: "docs/09-contemporary-crossover-2026.md" },
    { name: "Path 1 — Policy & Geopolitics", seq: "00 → 01 → 02 → 07 → 08", start: "docs/02-politics-governance-and-geopolitics.md" },
    { name: "Path 2 — Warfare & Resilience", seq: "00 → 03 → 04 → 02", start: "docs/03-warfare-cyber-and-asymmetric-conflict.md" },
    { name: "Path 3 — Everyday Life & Culture", seq: "01 → 05 → 07 → 04", start: "docs/05-everyday-life-economy-and-culture.md" },
    { name: "Path 4 — Tech, Alignment & BCIs", seq: "00 → 06 → 07 → 08", start: "docs/06-technology-cybernetics-and-symbiosis.md" },
    { name: "Path 5 — Speculative Canon", seq: "08 → 01 → 02–07", start: "docs/08-canon-and-literature-matrix.md" },
    { name: "Path 6 — Doomsday & Prophecies", seq: "10 → 09 → 04 → 07 → 08", start: "docs/10-doomsday-timeline-and-prophecies.md" },
  ];

  const DOC_MAP = new Map(DOCS.map((d) => [d.path, d]));
  const BADGE_CLASSES = {
    "[A]": "badge-a", "[B]": "badge-b", "[C]": "badge-c", "[A/C]": "badge-ac", "[B/C]": "badge-bc",
    "P1": "badge-ac", "P2": "badge-b", "P3": "badge-c", "BD-3": "badge-doom", "T-0": "badge-doom",
  };

  // DOM refs
  const appShell = document.getElementById("app-shell");
  const sidebar = document.getElementById("sidebar");
  const sidebarBackdrop = document.getElementById("sidebar-backdrop");
  const navHomeBtn = document.getElementById("nav-home-btn");
  const navGroupsEl = document.getElementById("nav-groups");
  const readingPathsEl = document.getElementById("reading-paths");
  const brandHomeBtn = document.getElementById("brand-home");
  const homeQuickBtn = document.getElementById("home-quick-btn");
  const searchInput = document.getElementById("search-input");
  const searchClear = document.getElementById("search-clear");
  const searchResults = document.getElementById("search-results");
  const activeVolId = document.getElementById("active-vol-id");
  const activeVolBadge = document.getElementById("active-vol-badge");
  const activeVolTitle = document.getElementById("active-vol-title");
  const readStats = document.getElementById("read-stats");
  const readerTools = document.getElementById("reader-tools");
  const fontDecBtn = document.getElementById("font-dec");
  const fontIncBtn = document.getElementById("font-inc");
  const copyLinkBtn = document.getElementById("copy-link-btn");
  const toggleZenBtn = document.getElementById("toggle-zen");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const toggleSidebarBtn = document.getElementById("toggle-sidebar");
  const toggleTocBtn = document.getElementById("toggle-toc");
  const toggleThemeBtn = document.getElementById("toggle-theme");
  const themeIcon = document.getElementById("theme-icon");
  const readerScroll = document.getElementById("reader-scroll");
  const readingProgress = document.getElementById("reading-progress");
  const homeView = document.getElementById("home-view");
  const readerView = document.getElementById("reader-view");
  const dossierHero = document.getElementById("dossier-hero");
  const docContent = document.getElementById("doc-content");
  const docPager = document.getElementById("doc-pager");
  const tocRail = document.getElementById("toc-rail");
  const tocList = document.getElementById("toc-list");
  const toastEl = document.getElementById("toast");

  const tierTrack = document.getElementById("tier-track");
  const tierDetail = document.getElementById("tier-detail");
  const doomsdayTrack = document.getElementById("doomsday-track");
  const doomsdayDetail = document.getElementById("doomsday-detail");
  const telemetryGrid = document.getElementById("domain-telemetry-grid");
  const realityFilters = document.getElementById("reality-filters");
  const realityGrid = document.getElementById("reality-grid");
  const volumeGallery = document.getElementById("volume-gallery");
  const signalCanvas = document.getElementById("signal-canvas");

  const lightbox = document.getElementById("mermaid-lightbox");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCanvas = document.getElementById("lightbox-canvas");
  const lbZoomLabel = document.getElementById("lb-zoom-label");
  const lbDownload = document.getElementById("lb-download");
  const lbZoomIn = document.getElementById("lb-zoom-in");
  const lbZoomOut = document.getElementById("lb-zoom-out");
  const lbZoomReset = document.getElementById("lb-zoom-reset");
  const lbClose = document.getElementById("lb-close");

  let activeMode = "home";
  let currentPath = "README.md";
  let currentDiagrams = [];
  let activeLightboxEntry = null;
  let mermaidLibPromise = null;
  let mermaidRenderCounter = 0;
  let tocObserver = null;
  let lightboxZoom = 1;
  let searchTimer = null;
  let toastTimer = null;
  let readerSize = 15.5;
  let canvasRaf = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2200);
  }

  function slugify(text) {
    return text.toLowerCase().trim().replace(/[`*_~]/g, "").replace(/[^\w\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
  }

  function resolveRelativePath(baseDocPath, href) {
    const cleanHref = href.split("#")[0].split("?")[0];
    if (!cleanHref || /^(https?:|mailto:|file:|data:)/i.test(cleanHref)) return null;
    const baseParts = baseDocPath.split("/");
    baseParts.pop();
    const resolved = [...baseParts];
    for (const part of cleanHref.replace(/\\/g, "/").split("/")) {
      if (!part || part === ".") continue;
      if (part === "..") {
        if (resolved.length > 0) resolved.pop();
      } else {
        resolved.push(part);
      }
    }
    return resolved.join("/");
  }

  function parseRouteFromHash() {
    const hash = window.location.hash || "";
    if (!hash || hash === "#" || hash === "#home") return { mode: "home" };
    const match = hash.match(/^#doc=(.+)$/);
    if (match) {
      const decoded = decodeURIComponent(match[1]);
      if (DOC_MAP.has(decoded)) return { mode: "doc", path: decoded };
    }
    return { mode: "home" };
  }

  function setFontSize(size) {
    readerSize = Math.min(20, Math.max(13, Math.round(size * 2) / 2));
    document.documentElement.style.setProperty("--reader-size", `${readerSize}px`);
    try { localStorage.setItem("res_font_size", String(readerSize)); } catch { /* ignore */ }
  }

  function initPreferences() {
    let theme = "dark";
    try {
      theme = localStorage.getItem("res_theme") || "dark";
      const fs = parseFloat(localStorage.getItem("res_font_size"));
      if (Number.isFinite(fs)) setFontSize(fs);
    } catch { /* ignore */ }
    document.documentElement.setAttribute("data-theme", theme);
    themeIcon.innerHTML = theme === "dark" ? "&#9788;" : "&#9790;";
  }

  function setTheme(theme) {
    const next = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    themeIcon.innerHTML = next === "dark" ? "&#9788;" : "&#9790;";
    try { localStorage.setItem("res_theme", next); } catch { /* ignore */ }
    if (activeMode === "doc" && currentDiagrams.length > 0) {
      renderMermaidDiagrams(currentDiagrams, next);
    }
  }

  // Ambient Neural Constellation Canvas (Command Bridge only)
  function stopCanvas() {
    if (canvasRaf !== null) {
      cancelAnimationFrame(canvasRaf);
      canvasRaf = null;
    }
  }

  function startCanvas() {
    stopCanvas();
    if (!signalCanvas || activeMode !== "home") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = signalCanvas.getContext("2d");
    if (!ctx) return;
    let width = 0;
    let height = 0;
    let nodes = [];

    function resize() {
      const rect = signalCanvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      signalCanvas.width = Math.floor(width * dpr);
      signalCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(48, Math.max(22, Math.floor(width / 28)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.8 + 1.0,
      }));
    }

    resize();
    window.addEventListener("resize", resize);

    function tick() {
      if (activeMode !== "home") {
        window.removeEventListener("resize", resize);
        stopCanvas();
        return;
      }
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const lineRgb = isLight ? "2, 132, 199" : "56, 189, 248";
      const dotRgb = isLight ? "15, 23, 42" : "167, 139, 250";

      ctx.clearRect(0, 0, width, height);
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            const alpha = (1 - dist / 135) * 0.22;
            ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }
      for (const n of nodes) {
        ctx.fillStyle = `rgba(${dotRgb}, 0.65)`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
      canvasRaf = requestAnimationFrame(tick);
    }

    canvasRaf = requestAnimationFrame(tick);
  }

  // Command Bridge Interactive Widgets
  function renderPortalWidgets() {
    const data = window.__PORTAL_DATA__;
    if (!data) return;

    // 1. Six-Tier Spectrum Explorer
    let activeTierIdx = 1; // Highlight Tier II (Dominant Today) initially
    function drawTierDetail(idx) {
      const t = data.TIERS[idx];
      tierDetail.setAttribute("data-accent", t.accent);
      tierDetail.innerHTML =
        `<div class="tier-detail-head">` +
        `<h3 class="tier-detail-title">${escapeHtml(t.label)}</h3>` +
        `<span class="nav-chip" style="background:var(--accent-soft);color:var(--accent);border:1px solid var(--accent);">${escapeHtml(t.status)}</span>` +
        `</div>` +
        `<p class="tier-detail-summary">${escapeHtml(t.summary)}</p>` +
        `<div class="tier-meta-grid">` +
        `<div class="tier-meta-box"><div class="tier-meta-k">Real-World Anchors [A]</div><div class="tier-meta-v">${escapeHtml(t.realWorld)}</div></div>` +
        `<div class="tier-meta-box"><div class="tier-meta-k">Literary Mirrors [B]</div><div class="tier-meta-v">${escapeHtml(t.literary)}</div></div>` +
        `<div class="tier-meta-box"><div class="tier-meta-k">Primary Failure Mode [C]</div><div class="tier-meta-v">${escapeHtml(t.failureMode)}</div></div>` +
        `</div>` +
        `<button type="button" class="inline-jump-btn" data-open-doc="${escapeHtml(t.doc)}">${escapeHtml(t.docLabel)} &rarr;</button>`;
      tierDetail.querySelector("[data-open-doc]").addEventListener("click", (ev) => {
        navigateToDoc(ev.currentTarget.dataset.openDoc);
      });
    }

    tierTrack.innerHTML = "";
    data.TIERS.forEach((t, idx) => {
      const shortName = t.label.split("—")[1]?.trim() || t.label;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `tier-btn${idx === activeTierIdx ? " active" : ""}`;
      btn.setAttribute("data-accent", t.accent);
      btn.setAttribute("role", "tab");
      btn.innerHTML =
        `<span class="tier-num">${escapeHtml(t.num)}</span>` +
        `<span class="tier-short">${escapeHtml(shortName)}</span>` +
        `<span class="tier-status">${escapeHtml(t.status)}</span>`;
      btn.addEventListener("click", () => {
        activeTierIdx = idx;
        tierTrack.querySelectorAll(".tier-btn").forEach((b, i) => b.classList.toggle("active", i === idx));
        drawTierDetail(idx);
      });
      tierTrack.appendChild(btn);
    });
    drawTierDetail(activeTierIdx);

    // 2. Before / After Doomsday Timeline Scrubber
    let activeDoomIdx = data.DOOMSDAY_NODES.findIndex((n) => n.isCurrent);
    if (activeDoomIdx < 0) activeDoomIdx = 0;

    function drawDoomDetail(idx) {
      const n = data.DOOMSDAY_NODES[idx];
      doomsdayDetail.setAttribute("data-accent", n.accent);
      const regBadges = n.registers
        .map((r) => `<span class="badge ${BADGE_CLASSES[r] || "badge-ac"}">${escapeHtml(r)}</span>`)
        .join(" ");
      doomsdayDetail.innerHTML =
        `<div class="scrub-detail-top">` +
        `<span class="scrub-phase">${escapeHtml(n.phase)} &nbsp;//&nbsp; ${escapeHtml(n.era)}</span>` +
        `<div>${regBadges}</div>` +
        `</div>` +
        `<h3 class="scrub-detail-title">${escapeHtml(n.id)} — ${escapeHtml(n.title)}</h3>` +
        `<p class="scrub-detail-desc">${escapeHtml(n.summary)}</p>` +
        `<div class="scrub-prophecy"><strong>Prophecy / Forecast Axis:</strong> ${escapeHtml(n.prophecy)}</div>` +
        `<button type="button" class="inline-jump-btn" data-open-doc="${escapeHtml(n.doc)}">${escapeHtml(n.docLabel)} &rarr;</button>`;
      doomsdayDetail.querySelector("[data-open-doc]").addEventListener("click", (ev) => {
        navigateToDoc(ev.currentTarget.dataset.openDoc);
      });
    }

    doomsdayTrack.innerHTML = "";
    data.DOOMSDAY_NODES.forEach((n, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `scrub-node${idx === activeDoomIdx ? " active" : ""}${n.isCurrent ? " is-current" : ""}`;
      btn.setAttribute("data-accent", n.accent);
      btn.setAttribute("role", "tab");
      btn.innerHTML =
        `<span class="scrub-dot" aria-hidden="true"></span>` +
        `<span class="scrub-id">${escapeHtml(n.id)}</span>` +
        `<span class="scrub-era">${escapeHtml(n.isCurrent ? "NOW · DEC 2026" : n.era)}</span>`;
      btn.addEventListener("click", () => {
        activeDoomIdx = idx;
        doomsdayTrack.querySelectorAll(".scrub-node").forEach((b, i) => b.classList.toggle("active", i === idx));
        drawDoomDetail(idx);
      });
      doomsdayTrack.appendChild(btn);
    });
    drawDoomDetail(activeDoomIdx);

    // 3. Domain Telemetry Grid
    telemetryGrid.innerHTML = "";
    for (const d of data.DOMAIN_TELEMETRY) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "tel-card";
      card.setAttribute("data-accent", d.accent);
      card.innerHTML =
        `<div class="tel-top"><span class="tel-vol">VOL. ${escapeHtml(d.vol)}</span><span class="tel-tier">${escapeHtml(d.tier)}</span></div>` +
        `<h3 class="tel-name">${escapeHtml(d.name)}</h3>` +
        `<div class="tel-gauge"><div class="tel-gauge-fill" style="width:${d.gauge}%;"></div></div>` +
        `<p class="tel-flash">${escapeHtml(d.flashpoint)}</p>` +
        `<div class="tel-mirror">${escapeHtml(d.mirror)}</div>`;
      card.addEventListener("click", () => navigateToDoc(d.doc));
      telemetryGrid.appendChild(card);
    }

    // 4. Filterable Fiction vs. 2026 Reality Scoreboard
    const statusClass = {
      "Materialized Today": "st-mat",
      "Active / Incipient": "st-inc",
      "Structurally Inverted": "st-inv",
      "Still Speculative": "st-spec",
    };
    function drawReality(filter) {
      realityGrid.innerHTML = "";
      const items = filter === "All" ? data.REALITY_CARDS : data.REALITY_CARDS.filter((c) => c.status === filter);
      for (const c of items) {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "reality-card";
        card.innerHTML =
          `<span class="reality-status ${statusClass[c.status] || "st-inv"}">${escapeHtml(c.status)}</span>` +
          `<div class="reality-trope">${escapeHtml(c.trope)}</div>` +
          `<div class="reality-origin">${escapeHtml(c.origin)}</div>` +
          `<div class="reality-evidence">${escapeHtml(c.evidence)}</div>`;
        card.addEventListener("click", () => navigateToDoc(c.doc));
        realityGrid.appendChild(card);
      }
    }
    drawReality("All");

    realityFilters.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        realityFilters.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        drawReality(pill.dataset.filter);
      });
    });

    // 5. Complete Volume Gallery
    const bundle = window.__ENCYCLOPEDIA_DOCS__ || {};
    volumeGallery.innerHTML = "";
    for (const docPath of READING_ORDER) {
      const doc = DOC_MAP.get(docPath);
      const raw = bundle[docPath] || "";
      const words = raw ? (raw.match(/\b[\p{L}\p{N}]+\b/gu) || []).length : 0;
      const diagrams = raw ? (raw.match(/```mermaid/g) || []).length : 0;
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "vol-tile";
      tile.setAttribute("data-accent", doc.accent);
      tile.innerHTML =
        `<div class="vol-tile-top">` +
        `<span class="vol-tile-id">${doc.id === "PORTAL" ? "PORTAL" : `VOL. ${doc.id}`}</span>` +
        (doc.badge ? `<span class="nav-chip ${doc.badgeClass}">${escapeHtml(doc.badge)}</span>` : "") +
        `</div>` +
        `<div class="vol-tile-title">${escapeHtml(doc.shortLabel)}</div>` +
        `<div class="vol-tile-meta">${words ? `${words.toLocaleString()} words · ${diagrams} diagram${diagrams === 1 ? "" : "s"}` : escapeHtml(doc.group)}</div>`;
      tile.addEventListener("click", () => navigateToDoc(doc.path));
      volumeGallery.appendChild(tile);
    }

    // Wire hero CTA buttons
    homeView.querySelectorAll("[data-open-doc]").forEach((btn) => {
      btn.addEventListener("click", () => navigateToDoc(btn.dataset.openDoc));
    });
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
          navigateToDoc(doc.path);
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
        navigateToDoc(rp.start);
        closeMobileSidebar();
      });
      readingPathsEl.appendChild(btn);
    }
  }

  function updateActiveNav() {
    navHomeBtn.classList.toggle("active", activeMode === "home");
    navGroupsEl.querySelectorAll(".nav-item").forEach((item) => {
      item.classList.toggle("active", activeMode === "doc" && item.dataset.path === currentPath);
    });
  }

  async function loadMarkdown(docPath) {
    const bundle = window.__ENCYCLOPEDIA_DOCS__ || {};
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      try {
        const res = await fetch(`./${docPath}`, { cache: "no-cache" });
        if (res.ok) return await res.text();
      } catch { /* fallback to bundle */ }
    }
    if (Object.prototype.hasOwnProperty.call(bundle, docPath)) return bundle[docPath];
    throw new Error(`Could not load ${docPath}`);
  }

  function fallbackMarkdownParse(md) {
    const escaped = escapeHtml(md);
    const withFences = escaped.replace(/```(\w+)?\n([\s\S]*?)```/g, (_, lang, code) => {
      const cls = lang ? ` class="language-${lang}"` : "";
      return `<pre><code${cls}>${code}</code></pre>`;
    });
    return withFences.split(/\n{2,}/).map((b) => {
      if (b.startsWith("<pre>")) return b;
      if (b.startsWith("# ")) return `<h1>${b.slice(2)}</h1>`;
      if (b.startsWith("## ")) return `<h2>${b.slice(3)}</h2>`;
      if (b.startsWith("### ")) return `<h3>${b.slice(4)}</h3>`;
      return `<p>${b.replace(/\n/g, " ")}</p>`;
    }).join("\n");
  }

  function parseMarkdown(md) {
    if (window.marked && typeof window.marked.parse === "function") {
      return window.marked.parse(md, { gfm: true, breaks: false });
    }
    return fallbackMarkdownParse(md);
  }

  function wrapTables() {
    docContent.querySelectorAll("table").forEach((table) => {
      if (table.parentElement && table.parentElement.classList.contains("table-wrap")) return;
      const wrap = document.createElement("div");
      wrap.className = "table-wrap";
      table.parentNode.insertBefore(wrap, table);
      wrap.appendChild(table);
    });
  }

  function enhanceEpistemicBadges() {
    docContent.querySelectorAll("code").forEach((code) => {
      if (code.parentElement && code.parentElement.tagName === "PRE") return;
      const text = code.textContent.trim();
      const cls = BADGE_CLASSES[text];
      if (!cls) return;
      const span = document.createElement("span");
      span.className = `badge ${cls}`;
      span.textContent = text;
      code.replaceWith(span);
    });
  }

  function wireInternalLinks(baseDocPath) {
    docContent.querySelectorAll("a[href]").forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (/^(https?:|mailto:|#)/i.test(href)) {
        if (/^https?:/i.test(href)) {
          link.setAttribute("target", "_blank");
          link.setAttribute("rel", "noopener noreferrer");
        }
        return;
      }
      if (!/\.md($|#|\?)/i.test(href)) return;
      const resolved = resolveRelativePath(baseDocPath, href);
      if (resolved && DOC_MAP.has(resolved)) {
        link.setAttribute("href", `#doc=${encodeURIComponent(resolved)}`);
        link.addEventListener("click", (ev) => {
          ev.preventDefault();
          navigateToDoc(resolved);
        });
      }
    });
  }

  function downloadSvg(entry) {
    if (!entry || !entry.svg) return;
    const blob = new Blob([entry.svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const safeName = entry.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    a.href = url;
    a.download = `${safeName || "diagram"}.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Downloaded SVG diagram");
  }

  function extractMermaidCards() {
    currentDiagrams = [];
    let idx = 0;
    docContent.querySelectorAll("pre > code.language-mermaid").forEach((codeEl) => {
      idx += 1;
      const pre = codeEl.parentElement;
      const rawSource = codeEl.textContent; // strictly textContent, never innerHTML
      const firstLine = (rawSource.trim().split(/\r?\n/)[0] || "diagram").trim();

      const card = document.createElement("figure");
      card.className = "mermaid-card";
      const header = document.createElement("div");
      header.className = "mermaid-card-header";
      const label = document.createElement("span");
      label.className = "mermaid-card-label";
      label.textContent = `Diagram ${idx} — ${firstLine}`;

      const actions = document.createElement("div");
      actions.className = "mermaid-card-actions";
      const dlBtn = document.createElement("button");
      dlBtn.type = "button";
      dlBtn.className = "mermaid-zoom-btn";
      dlBtn.textContent = "SVG ↓";
      const zoomBtn = document.createElement("button");
      zoomBtn.type = "button";
      zoomBtn.className = "mermaid-zoom-btn";
      zoomBtn.textContent = "Expand / Zoom";
      actions.appendChild(dlBtn);
      actions.appendChild(zoomBtn);

      header.appendChild(label);
      header.appendChild(actions);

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
        svg: "",
      };
      dlBtn.addEventListener("click", () => downloadSvg(entry));
      zoomBtn.addEventListener("click", () => openLightbox(entry));
      currentDiagrams.push(entry);
    });
  }

  async function loadMermaid() {
    if (!mermaidLibPromise) {
      mermaidLibPromise = import("https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs").then((m) => m.default || m);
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
      try {
        const { svg } = await mermaid.render(`mmd-${mermaidRenderCounter}-${d.index}`, d.source);
        d.svg = svg;
        d.container.innerHTML = svg;
      } catch (err) {
        d.svg = "";
        const wrap = document.createElement("div");
        const note = document.createElement("div");
        note.style.cssText = "font-family:var(--font-mono);font-size:11px;color:var(--amber);margin-bottom:8px;text-align:left;";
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
    if (tocObserver) { tocObserver.disconnect(); tocObserver = null; }
    tocList.innerHTML = "";
    const headings = docContent.querySelectorAll("h2, h3");
    if (headings.length === 0) {
      tocList.innerHTML = `<div style="font-size:12px;color:var(--text-dim);padding:6px 8px;">No subheadings</div>`;
      return;
    }

    const usedIds = new Set();
    const links = [];
    headings.forEach((h) => {
      let id = slugify(h.textContent) || "section";
      let n = 2;
      while (usedIds.has(id)) { id = `${slugify(h.textContent) || "section"}-${n}`; n += 1; }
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
    });

    tocObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (!visible.length) return;
        const firstId = visible[0].target.id;
        links.forEach((item) => item.link.classList.toggle("active", item.id === firstId));
      },
      { root: readerScroll, rootMargin: "0px 0px -72% 0px", threshold: 0.05 }
    );
    links.forEach((item) => tocObserver.observe(item.el));
  }

  function showHomeView() {
    activeMode = "home";
    homeView.classList.remove("hidden");
    readerView.classList.add("hidden");
    readerTools.classList.add("hidden");
    appShell.classList.add("toc-collapsed");
    appShell.classList.remove("zen-mode");
    toggleZenBtn.classList.remove("active");
    readerView.removeAttribute("data-accent");

    activeVolId.textContent = "COMMAND BRIDGE";
    activeVolBadge.textContent = "BD-3 · DEC 2026";
    activeVolBadge.className = "active-vol-badge chip-live";
    activeVolTitle.textContent = "Signal Archive & Interactive Intelligence Portal";
    readStats.textContent = "12 Vols · 77,795 Words";
    document.title = "The Resistance — Human–AI Interaction Encyclopedia";

    updateActiveNav();
    readerScroll.scrollTop = 0;
    readingProgress.style.width = "0%";
    startCanvas();
  }

  function updateReaderChrome(markdown) {
    const doc = DOC_MAP.get(currentPath);
    const words = (markdown.match(/\b[\p{L}\p{N}]+\b/gu) || []).length;
    const mins = Math.max(1, Math.round(words / 230));
    const diagramCount = currentDiagrams.length;

    readerView.setAttribute("data-accent", doc.accent);
    activeVolId.textContent = doc.id === "PORTAL" ? "PORTAL" : `VOLUME ${doc.id}`;
    activeVolTitle.textContent = doc.shortLabel;
    if (doc.badge) {
      activeVolBadge.textContent = doc.badge;
      activeVolBadge.className = `active-vol-badge ${doc.badgeClass}`;
    } else {
      activeVolBadge.className = "active-vol-badge hidden";
    }
    readStats.textContent = `${words.toLocaleString()} words · ~${mins} min`;

    dossierHero.classList.remove("hidden");
    dossierHero.innerHTML =
      `<div class="dossier-hero-inner">` +
      `<div class="dossier-kicker-row">` +
      `<span class="dossier-vol-tag">${doc.id === "PORTAL" ? "MASTER PORTAL" : `VOLUME ${doc.id}`}</span>` +
      `<span class="dossier-group">${escapeHtml(doc.group)}</span>` +
      (doc.badge ? `<span class="nav-chip ${doc.badgeClass}">${escapeHtml(doc.badge)}</span>` : "") +
      `</div>` +
      `<h2 class="dossier-title">${escapeHtml(doc.title)}</h2>` +
      `<div class="dossier-meta-row">` +
      `<span>${words.toLocaleString()} words</span>` +
      `<span>~${mins} min read</span>` +
      `<span>${diagramCount} Mermaid diagram${diagramCount === 1 ? "" : "s"}</span>` +
      `<span>${escapeHtml(doc.path)}</span>` +
      `</div></div>`;

    const orderIdx = READING_ORDER.indexOf(currentPath);
    const prevPath = orderIdx > 0 ? READING_ORDER[orderIdx - 1] : null;
    const nextPath = orderIdx < READING_ORDER.length - 1 ? READING_ORDER[orderIdx + 1] : null;
    prevBtn.disabled = !prevPath;
    nextBtn.disabled = !nextPath;
    prevBtn.onclick = prevPath ? () => navigateToDoc(prevPath) : null;
    nextBtn.onclick = nextPath ? () => navigateToDoc(nextPath) : null;

    docPager.innerHTML = "";
    if (prevPath) {
      const p = DOC_MAP.get(prevPath);
      const card = document.createElement("button");
      card.type = "button";
      card.className = "pager-card prev";
      card.innerHTML = `<span class="pager-dir">&larr; Previous</span><span class="pager-name">${escapeHtml(p.id === "PORTAL" ? p.shortLabel : `Vol. ${p.id}: ${p.shortLabel}`)}</span>`;
      card.addEventListener("click", () => navigateToDoc(prevPath));
      docPager.appendChild(card);
    } else {
      docPager.appendChild(document.createElement("div"));
    }
    if (nextPath) {
      const n = DOC_MAP.get(nextPath);
      const card = document.createElement("button");
      card.type = "button";
      card.className = "pager-card next";
      card.innerHTML = `<span class="pager-dir">Next &rarr;</span><span class="pager-name">${escapeHtml(n.id === "PORTAL" ? n.shortLabel : `Vol. ${n.id}: ${n.shortLabel}`)}</span>`;
      card.addEventListener("click", () => navigateToDoc(nextPath));
      docPager.appendChild(card);
    }
    document.title = `${doc.shortLabel} — The Resistance Encyclopedia`;
  }

  async function renderDocument(docPath) {
    stopCanvas();
    activeMode = "doc";
    currentPath = DOC_MAP.has(docPath) ? docPath : "README.md";
    homeView.classList.add("hidden");
    readerView.classList.remove("hidden");
    readerTools.classList.remove("hidden");
    if (!appShell.classList.contains("zen-mode") && !window.matchMedia("(max-width: 1180px)").matches) {
      appShell.classList.remove("toc-collapsed");
    }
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
      updateReaderChrome(md);
      await renderMermaidDiagrams(currentDiagrams);
    } catch (err) {
      docContent.innerHTML = `<div class="loading-state">Failed to load document: ${escapeHtml(err.message)}</div>`;
    }
  }

  function navigateToHome() {
    if (window.location.hash !== "#home") {
      window.location.hash = "#home";
    } else {
      showHomeView();
    }
  }

  function navigateToDoc(docPath) {
    if (!DOC_MAP.has(docPath)) return;
    const targetHash = `#doc=${encodeURIComponent(docPath)}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      renderDocument(docPath);
    }
  }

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
      let snippet = escapeHtml(doc.title);
      if (firstIdx !== -1) {
        const start = Math.max(0, firstIdx - 52);
        const end = Math.min(raw.length, firstIdx + q.length + 92);
        const slice = raw.slice(start, end).replace(/[#*`>|]/g, " ").replace(/\s+/g, " ").trim();
        const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "ig");
        snippet = (start > 0 ? "…" : "") + escapeHtml(slice).replace(re, (m) => `<mark>${m}</mark>`) + (end < raw.length ? "…" : "");
      }
      hits.push({ doc, count, snippet });
    }
    hits.sort((a, b) => b.count - a.count);
    searchResults.classList.remove("hidden");
    if (!hits.length) {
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
        `<span class="search-hit-count">${hit.count} hit${hit.count === 1 ? "" : "s"}</span></div>` +
        `<div class="search-hit-snippet">${hit.snippet}</div>`;
      btn.addEventListener("click", () => {
        navigateToDoc(hit.doc.path);
        searchResults.classList.add("hidden");
        closeMobileSidebar();
      });
      frag.appendChild(btn);
    }
    searchResults.innerHTML = "";
    searchResults.appendChild(frag);
  }

  function applyLightboxZoom() {
    lightboxCanvas.style.transform = `scale(${lightboxZoom})`;
    lbZoomLabel.textContent = `${Math.round(lightboxZoom * 100)}%`;
  }

  function openLightbox(entry) {
    activeLightboxEntry = entry;
    lightboxTitle.textContent = entry.title;
    lightboxZoom = 1;
    applyLightboxZoom();
    lbDownload.classList.toggle("hidden", !entry.svg);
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
    activeLightboxEntry = null;
  }

  function isMobile() { return window.matchMedia("(max-width: 860px)").matches; }
  function closeMobileSidebar() { sidebar.classList.remove("mobile-open"); sidebarBackdrop.classList.add("hidden"); }

  function toggleZen() {
    if (activeMode !== "doc") return;
    const on = appShell.classList.toggle("zen-mode");
    toggleZenBtn.classList.toggle("active", on);
    showToast(on ? "Focus mode on (press Z or Esc to exit)" : "Focus mode off");
  }

  // Wire UI Events
  [brandHomeBtn, navHomeBtn, homeQuickBtn].forEach((el) => {
    el.addEventListener("click", () => { navigateToHome(); closeMobileSidebar(); });
  });

  toggleSidebarBtn.addEventListener("click", () => {
    if (isMobile()) {
      const open = sidebar.classList.toggle("mobile-open");
      sidebarBackdrop.classList.toggle("hidden", !open);
    } else {
      appShell.classList.remove("zen-mode");
      toggleZenBtn.classList.remove("active");
      appShell.classList.toggle("sidebar-collapsed");
    }
  });
  sidebarBackdrop.addEventListener("click", closeMobileSidebar);

  toggleTocBtn.addEventListener("click", () => {
    if (window.matchMedia("(max-width: 1180px)").matches) {
      tocRail.classList.toggle("mobile-open");
    } else {
      appShell.classList.remove("zen-mode");
      toggleZenBtn.classList.remove("active");
      appShell.classList.toggle("toc-collapsed");
    }
  });

  toggleZenBtn.addEventListener("click", toggleZen);
  fontDecBtn.addEventListener("click", () => setFontSize(readerSize - 1));
  fontIncBtn.addEventListener("click", () => setFontSize(readerSize + 1));

  copyLinkBtn.addEventListener("click", async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      showToast("Direct link copied to clipboard");
    } catch {
      showToast("Copy URL from address bar");
    }
  });

  toggleThemeBtn.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    setTheme(cur === "dark" ? "light" : "dark");
  });

  searchInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => runSearch(searchInput.value), 110);
  });
  searchClear.addEventListener("click", () => { searchInput.value = ""; runSearch(""); searchInput.focus(); });

  document.addEventListener("click", (ev) => {
    if (!searchResults.contains(ev.target) && ev.target !== searchInput && ev.target !== searchClear) {
      searchResults.classList.add("hidden");
    }
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      if (!lightbox.classList.contains("hidden")) closeLightbox();
      else if (appShell.classList.contains("zen-mode")) toggleZen();
      searchResults.classList.add("hidden");
      closeMobileSidebar();
    } else if (ev.key === "/" && document.activeElement !== searchInput && !ev.ctrlKey && !ev.metaKey) {
      ev.preventDefault();
      searchInput.focus();
      searchInput.select();
    } else if ((ev.key === "z" || ev.key === "Z") && document.activeElement !== searchInput && !ev.ctrlKey && !ev.metaKey && !ev.altKey) {
      toggleZen();
    }
  });

  readerScroll.addEventListener("scroll", () => {
    const max = readerScroll.scrollHeight - readerScroll.clientHeight;
    readingProgress.style.width = `${max > 0 ? Math.min(100, (readerScroll.scrollTop / max) * 100) : 0}%`;
  });

  lbDownload.addEventListener("click", () => downloadSvg(activeLightboxEntry));
  lbZoomIn.addEventListener("click", () => { lightboxZoom = Math.min(3, lightboxZoom + 0.25); applyLightboxZoom(); });
  lbZoomOut.addEventListener("click", () => { lightboxZoom = Math.max(0.5, lightboxZoom - 0.25); applyLightboxZoom(); });
  lbZoomReset.addEventListener("click", () => { lightboxZoom = 1; applyLightboxZoom(); });
  lbClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (ev) => { if (ev.target === lightbox) closeLightbox(); });

  window.addEventListener("hashchange", () => {
    const route = parseRouteFromHash();
    if (route.mode === "home") showHomeView();
    else renderDocument(route.path);
  });

  // Boot
  initPreferences();
  renderSidebar();
  renderPortalWidgets();
  const initialRoute = parseRouteFromHash();
  if (initialRoute.mode === "home") showHomeView();
  else renderDocument(initialRoute.path);
})();
