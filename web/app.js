(() => {
  "use strict";

  const DOCS = [
    { id: "IDX", path: "README.md", shortLabel: "Master Portal & Index", title: "Human–AI Interaction Encyclopedia — Master Portal", group: "Portal & Reference", desc: "Architecture map, Six-Tier quick reference, curated reading paths, and cross-domain coupling matrix.", badge: "" },
    { id: "00", path: "docs/00-methodology-and-taxonomy.md", shortLabel: "Methodology & Taxonomy", title: "Volume 00 — Methodology, Epistemic Framework & Taxonomy", group: "Portal & Reference", desc: "Three-layer epistemic model ([A]/[B]/[C]), Six-Tier Spectrum, five analytical axes, and 44-term glossary.", badge: "" },
    { id: "01", path: "docs/01-evolution-and-comparative-timeline.md", shortLabel: "Evolution & Timeline", title: "Volume 01 — Evolution & Comparative Dual-Track Timeline", group: "Portal & Reference", desc: "Six-epoch dual-track chronology from pre-1950 automata through 2026 and branching divergence horizons.", badge: "" },
    { id: "02", path: "docs/02-politics-governance-and-geopolitics.md", shortLabel: "Politics & Geopolitics", title: "Volume 02 — Politics, Governance & Geopolitics", group: "Six Core Domains", desc: "Compute/EUV geopolitics, export controls, EU AI Act, Cyberpunk megacorps, Zero One & Sibyl.", badge: "" },
    { id: "03", path: "docs/03-warfare-cyber-and-asymmetric-conflict.md", shortLabel: "Warfare & Asymmetric Conflict", title: "Volume 03 — Warfare, Cyber & Asymmetric Conflict", group: "Six Core Domains", desc: "Petrov (1983), Perimeter, drone/EW saturation, Stuxnet, Skynet, Dark Storm, DataKrash & BSG.", badge: "" },
    { id: "04", path: "docs/04-survival-collapse-and-resilience.md", shortLabel: "Survival & Resilience", title: "Volume 04 — Survival, Collapse & Resilience", group: "Six Core Domains", desc: "Infrastructure coupling, monoculture fragility, energy/water limits, Zion vs. Axiom & Five Continuity Pillars.", badge: "" },
    { id: "05", path: "docs/05-everyday-life-economy-and-culture.md", shortLabel: "Everyday Life & Economy", title: "Volume 05 — Everyday Life, Economy & Culture", group: "Six Core Domains", desc: "Labor automation, entry-level hiring choke, companions & griefbots, deepfakes, Her & Player Piano.", badge: "" },
    { id: "06", path: "docs/06-technology-cybernetics-and-symbiosis.md", shortLabel: "Technology & Symbiosis", title: "Volume 06 — Technology, Cybernetics & Symbiosis", group: "Six Core Domains", desc: "Scaling physics, BrainGate/Synchron/Neuralink BCIs, alignment evals, Ghost in the Shell & Blindsight.", badge: "" },
    { id: "07", path: "docs/07-philosophy-ethics-and-resistance.md", shortLabel: "Philosophy & Resistance", title: "Volume 07 — Philosophy, Ethics & Resistance", group: "Six Core Domains", desc: "Consciousness, Orthogonality, Zeroth Law, Butlerian Jihad, moral patienthood & six resistance camps.", badge: "" },
    { id: "08", path: "docs/08-canon-and-literature-matrix.md", shortLabel: "Canon & Literature Matrix", title: "Volume 08 — Canon and Literature Matrix", group: "Portal & Reference", desc: "10 core pillars, 32 speculative works, 37 non-fiction entries, 37-row matrix & 12 archetype decodings.", badge: "" },
    { id: "09", path: "docs/09-contemporary-crossover-2026.md", shortLabel: "2026 Live Field Report", title: "Volume 09 — Contemporary Crossover (December 2026)", group: "Live & Eschatology Capstones", desc: "ECMA S. 6088, Ukraine edge-vision & fiber-optic FPVs, Megawatt Wall, ExploitGym breach & copyright wave.", badge: "LIVE 2026" },
    { id: "10", path: "docs/10-doomsday-timeline-and-prophecies.md", shortLabel: "Doomsday & Prophecies", title: "Volume 10 — Before / After Doomsday Timeline & Prophecies", group: "Live & Eschatology Capstones", desc: "BD-6 → T-0 → AD-5 chronology anchored to Dec 2026 with 21 technical, speculative & mythic prophecies.", badge: "BD / T-0 / AD" },
  ];

  const READING_PATHS = [
    { name: "Path 0 · Live 2026 Crossover", seq: "09 → 00 → 02–07", start: "docs/09-contemporary-crossover-2026.md" },
    { name: "Path 1 · Policy & Geopolitics", seq: "00 → 01 → 02 → 07 → 08", start: "docs/02-politics-governance-and-geopolitics.md" },
    { name: "Path 2 · Warfare & Resilience", seq: "00 → 03 → 04 → 02", start: "docs/03-warfare-cyber-and-asymmetric-conflict.md" },
    { name: "Path 3 · Everyday Life & Culture", seq: "01 → 05 → 07 → 04", start: "docs/05-everyday-life-economy-and-culture.md" },
    { name: "Path 4 · Tech, Alignment & BCIs", seq: "00 → 06 → 07 → 08", start: "docs/06-technology-cybernetics-and-symbiosis.md" },
    { name: "Path 5 · Speculative Canon", seq: "08 → 01 → 02–07", start: "docs/08-canon-and-literature-matrix.md" },
    { name: "Path 6 · Doomsday & Prophecies", seq: "10 → 09 → 04 → 07 → 08", start: "docs/10-doomsday-timeline-and-prophecies.md" },
  ];

  const DOC_MAP = new Map(DOCS.map((d) => [d.path, d]));
  const ORDER = DOCS.map((d) => d.path);
  const STAMP_MAP = {
    "[A]": "stamp-a", "[B]": "stamp-b", "[C]": "stamp-c", "[A/C]": "stamp-ac", "[B/C]": "stamp-bc",
    "P1": "stamp-a", "P2": "stamp-b", "P3": "stamp-c", "BD-3": "stamp-doom", "T-0": "stamp-doom",
  };
  const DATA = window.__PORTAL_DATA__ || {};
  const SVG_NS = "http://www.w3.org/2000/svg";

  // DOM refs
  const scrollRule = document.getElementById("scroll-rule");
  const wordmarkHome = document.getElementById("wordmark-home");
  const siteNav = document.getElementById("site-nav");
  const openCmdBtn = document.getElementById("open-cmd");
  const openDrawerBtn = document.getElementById("open-drawer");
  const closeDrawerBtn = document.getElementById("close-drawer");
  const drawer = document.getElementById("drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const drawerGroups = document.getElementById("drawer-groups");
  const drawerPaths = document.getElementById("drawer-paths");
  const toggleThemeBtn = document.getElementById("toggle-theme");
  const themeIcon = document.getElementById("theme-icon");

  const cmdPalette = document.getElementById("cmd-palette");
  const cmdInput = document.getElementById("cmd-input");
  const cmdClose = document.getElementById("cmd-close");
  const cmdResults = document.getElementById("cmd-results");
  const cmdCount = document.getElementById("cmd-count");
  const footerCmd = document.getElementById("footer-cmd");

  const homeView = document.getElementById("home-view");
  const readerView = document.getElementById("reader-view");
  const dispatchStrip = document.getElementById("dispatch-strip");
  const radarSvg = document.getElementById("coupling-radar");
  const radarActiveCode = document.getElementById("radar-active-code");
  const domainDossier = document.getElementById("domain-dossier");
  const tierStrip = document.getElementById("tier-strip");
  const tierPanel = document.getElementById("tier-panel");
  const heroSection = document.getElementById("cover-section");
  const heroPlateA = document.getElementById("hero-plate-a");
  const heroPlateB = document.getElementById("hero-plate-b");
  const liveChronometer = document.getElementById("live-chronometer");
  const heroEraPhase = document.getElementById("hero-era-phase");
  const heroEraSpan = document.getElementById("hero-era-span");
  const heroEraRegs = document.getElementById("hero-era-regs");
  const heroEraTitle = document.getElementById("hero-era-title");
  const heroEraSummary = document.getElementById("hero-era-summary");
  const heroEraProphecy = document.getElementById("hero-era-prophecy");
  const heroOpenActive = document.getElementById("hero-open-active");
  const heroOpenLabel = document.getElementById("hero-open-label");
  const playSweepBtn = document.getElementById("play-sweep-btn");
  const sweepIcon = document.getElementById("sweep-icon");
  const sweepLabel = document.getElementById("sweep-label");
  const dialSub = document.getElementById("dial-sub");
  const doomsdayDial = document.getElementById("doomsday-dial");
  const dialStageId = document.getElementById("dial-stage-id");
  const dialThreat = document.getElementById("dial-threat");
  const eraScrubber = document.getElementById("era-scrubber");
  const oracleFilters = document.getElementById("oracle-filters");
  const oracleGrid = document.getElementById("oracle-grid");
  const realityFilters = document.getElementById("reality-filters");
  const realityLedger = document.getElementById("reality-ledger");
  const archiveIndex = document.getElementById("archive-index");

  const readerHomeCrumb = document.getElementById("reader-home-crumb");
  const monographImg = document.getElementById("monograph-img");
  const monoVolTag = document.getElementById("mono-vol-tag");
  const monoVolBadge = document.getElementById("mono-vol-badge");
  const monoTitle = document.getElementById("mono-title");
  const monoMeta = document.getElementById("mono-meta");
  const readerGrid = document.getElementById("reader-grid");
  const docContent = document.getElementById("doc-content");
  const docPager = document.getElementById("doc-pager");
  const tocList = document.getElementById("toc-list");
  const fontDecBtn = document.getElementById("font-dec");
  const fontIncBtn = document.getElementById("font-inc");
  const copyLinkBtn = document.getElementById("copy-link-btn");
  const toggleZenBtn = document.getElementById("toggle-zen");
  const toggleTocBtn = document.getElementById("toggle-toc");
  const readerPrevBtn = document.getElementById("reader-prev");
  const readerNextBtn = document.getElementById("reader-next");

  const toastEl = document.getElementById("toast");
  const lightbox = document.getElementById("mermaid-lightbox");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxStage = document.getElementById("lightbox-stage");
  const lightboxCanvas = document.getElementById("lightbox-canvas");
  const lbDownload = document.getElementById("lb-download");
  const lbZoomIn = document.getElementById("lb-zoom-in");
  const lbZoomOut = document.getElementById("lb-zoom-out");
  const lbZoomReset = document.getElementById("lb-zoom-reset");
  const lbZoomLabel = document.getElementById("lb-zoom-label");
  const lbClose = document.getElementById("lb-close");

  let activeMode = "home";
  let currentPath = "README.md";
  let currentDiagrams = [];
  let activeLightboxEntry = null;
  let mermaidLibPromise = null;
  let mermaidCounter = 0;
  let tocObserver = null;
  let readerSize = 16.5;
  let toastTimer = null;

  // Lightbox pan/zoom state
  let lbScale = 1;
  let lbX = 0;
  let lbY = 0;
  let lbDragging = false;
  let lbStartX = 0;
  let lbStartY = 0;

  // Command palette state
  let cmdItems = [];
  let cmdSelectedIdx = 0;

  function esc(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    return el;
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
    const clean = href.split("#")[0].split("?")[0];
    if (!clean || /^(https?:|mailto:|file:|data:)/i.test(clean)) return null;
    const base = baseDocPath.split("/");
    base.pop();
    const out = [...base];
    for (const part of clean.replace(/\\/g, "/").split("/")) {
      if (!part || part === ".") continue;
      if (part === "..") { if (out.length) out.pop(); }
      else out.push(part);
    }
    return out.join("/");
  }

  function parseRoute() {
    const h = window.location.hash || "";
    const m = h.match(/^#doc=(.+)$/);
    if (m) {
      const p = decodeURIComponent(m[1]);
      if (DOC_MAP.has(p)) return { mode: "doc", path: p };
    }
    return { mode: "home" };
  }

  function setFontSize(size) {
    readerSize = Math.min(21, Math.max(13.5, Math.round(size * 2) / 2));
    document.documentElement.style.setProperty("--reader-size", `${readerSize}px`);
    try { localStorage.setItem("res_mono_fs", String(readerSize)); } catch { /* ignore */ }
  }

  function initPrefs() {
    let theme = "dark";
    try {
      theme = localStorage.getItem("res_mono_theme") || "dark";
      const fs = parseFloat(localStorage.getItem("res_mono_fs"));
      if (Number.isFinite(fs)) setFontSize(fs);
    } catch { /* ignore */ }
    document.documentElement.setAttribute("data-theme", theme);
    themeIcon.textContent = theme === "dark" ? "◐" : "◑";
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    themeIcon.textContent = next === "dark" ? "◐" : "◑";
    try { localStorage.setItem("res_mono_theme", next); } catch { /* ignore */ }
    if (activeMode === "doc" && currentDiagrams.length) renderMermaidDiagrams(currentDiagrams, next);
  }

  // Drawer
  function openDrawer() {
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    drawerBackdrop.classList.remove("hidden");
  }
  function closeDrawer() {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    drawerBackdrop.classList.add("hidden");
  }

  function buildDrawer() {
    const groups = ["Portal & Reference", "Six Core Domains", "Live & Eschatology Capstones"];
    drawerGroups.innerHTML = "";
    for (const g of groups) {
      const h = document.createElement("div");
      h.className = "drawer-group-title";
      h.textContent = g;
      drawerGroups.appendChild(h);
      for (const doc of DOCS.filter((d) => d.group === g)) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "drawer-item";
        btn.dataset.path = doc.path;
        const badgeHtml = doc.badge
          ? `<span class="drawer-tag${doc.id === "10" ? " gold" : ""}">${esc(doc.badge)}</span>`
          : "";
        btn.innerHTML = `<span class="drawer-num">${esc(doc.id)}</span><span class="drawer-label">${esc(doc.shortLabel)}</span>${badgeHtml}`;
        btn.addEventListener("click", () => { navigateToDoc(doc.path); closeDrawer(); });
        drawerGroups.appendChild(btn);
      }
    }

    drawerPaths.innerHTML = "";
    for (const rp of READING_PATHS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "drawer-path-btn";
      btn.innerHTML = `<span>${esc(rp.name)}</span><span class="drawer-path-seq">${esc(rp.seq)}</span>`;
      btn.addEventListener("click", () => { navigateToDoc(rp.start); closeDrawer(); });
      drawerPaths.appendChild(btn);
    }
  }

  function syncDrawerActive() {
    drawerGroups.querySelectorAll(".drawer-item").forEach((b) => {
      b.classList.toggle("active", activeMode === "doc" && b.dataset.path === currentPath);
    });
  }

  // =========================================================================
  // ACT I: DISPATCH STRIP
  // =========================================================================
  function buildDispatchStrip() {
    const list = DATA.DISPATCHES || [];
    dispatchStrip.innerHTML = "";
    for (const item of list) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dispatch-cell";
      btn.innerHTML =
        `<div class="disp-top"><span class="disp-code">${esc(item.code)}</span><span class="disp-metric">${esc(item.metric)}</span></div>` +
        `<div class="disp-detail">${esc(item.detail)}</div>`;
      btn.addEventListener("click", () => navigateToDoc(item.doc));
      dispatchStrip.appendChild(btn);
    }
  }

  // =========================================================================
  // ACT II: INTERACTIVE POLAR SIX-DOMAIN COUPLING RADAR
  // =========================================================================
  function buildCouplingRadar() {
    const domains = DATA.COUPLING_MATRIX || [];
    if (!domains.length) return;
    const cx = 280;
    const cy = 280;
    const maxR = 198;
    const ringCount = 6;
    const tierNames = ["I", "II", "III", "IV", "V", "VI"];

    const coords = new Map();
    domains.forEach((d) => {
      const rad = (d.angleDeg * Math.PI) / 180;
      const r = (d.tierNum / 6) * maxR;
      coords.set(d.id, {
        x: cx + r * Math.cos(rad),
        y: cy + r * Math.sin(rad),
        lx: cx + (maxR + 34) * Math.cos(rad),
        ly: cy + (maxR + 34) * Math.sin(rad),
        ax: cx + maxR * Math.cos(rad),
        ay: cy + maxR * Math.sin(rad),
        anchor: Math.cos(rad) > 0.25 ? "start" : Math.cos(rad) < -0.25 ? "end" : "middle",
      });
    });

    radarSvg.innerHTML = "";
    // Concentric rings
    for (let i = 1; i <= ringCount; i += 1) {
      const r = (i / ringCount) * maxR;
      radarSvg.appendChild(svgEl("circle", { cx, cy, r, class: "radar-ring" }));
      const lbl = svgEl("text", { x: cx + 6, y: cy - r + 11, class: "radar-ring-lbl" });
      lbl.textContent = `TIER ${tierNames[i - 1]}`;
      radarSvg.appendChild(lbl);
    }
    // Radial axes
    domains.forEach((d) => {
      const c = coords.get(d.id);
      radarSvg.appendChild(svgEl("line", { x1: cx, y1: cy, x2: c.ax, y2: c.ay, class: "radar-axis" }));
    });
    // Center reticle
    radarSvg.appendChild(svgEl("circle", { cx, cy, r: 3, fill: "var(--ink-dim)" }));

    // Coupling Bezier arcs layer
    const arcGroup = svgEl("g", { id: "radar-arcs" });
    const arcs = [];
    for (let i = 0; i < domains.length; i += 1) {
      for (let j = i + 1; j < domains.length; j += 1) {
        const a = domains[i];
        const b = domains[j];
        const ca = coords.get(a.id);
        const cb = coords.get(b.id);
        const mx = (ca.x + cb.x) / 2;
        const my = (ca.y + cb.y) / 2;
        const pullX = mx + (cx - mx) * 0.42;
        const pullY = my + (cy - my) * 0.42;
        const path = svgEl("path", {
          d: `M ${ca.x.toFixed(1)} ${ca.y.toFixed(1)} Q ${pullX.toFixed(1)} ${pullY.toFixed(1)} ${cb.x.toFixed(1)} ${cb.y.toFixed(1)}`,
          class: "radar-arc",
        });
        arcGroup.appendChild(path);
        arcs.push({ el: path, a: a.id, b: b.id });
      }
    }
    radarSvg.appendChild(arcGroup);

    // Domain Nodes
    const nodeGroups = new Map();
    domains.forEach((d) => {
      const c = coords.get(d.id);
      const g = svgEl("g", { class: "radar-node-g", tabindex: "0", role: "button", "aria-label": d.fullName });
      g.appendChild(svgEl("circle", { cx: c.x, cy: c.y, r: 22, class: "radar-node-halo" }));
      g.appendChild(svgEl("circle", { cx: c.x, cy: c.y, r: 7, class: "radar-node-dot" }));
      const txt = svgEl("text", { x: c.lx, y: c.ly + 4, "text-anchor": c.anchor, class: "radar-node-txt" });
      txt.textContent = `${d.id} ${d.name}`;
      g.appendChild(txt);
      g.addEventListener("click", () => selectDomain(d.id));
      g.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); selectDomain(d.id); } });
      radarSvg.appendChild(g);
      nodeGroups.set(d.id, g);
    });

    const byId = new Map(domains.map((d) => [d.id, d]));

    function selectDomain(id) {
      const d = byId.get(id);
      if (!d) return;
      radarActiveCode.textContent = `DOMAIN ${d.id}`;
      nodeGroups.forEach((g, nid) => g.classList.toggle("active", nid === id));
      arcs.forEach((arc) => arc.el.classList.toggle("hot", arc.a === id || arc.b === id));

      const couplingRows = Object.entries(d.couplings)
        .map(([tid, desc]) => {
          const td = byId.get(tid);
          return `<div class="dd-c-row"><span class="dd-c-target">→ ${esc(tid)} ${esc(td ? td.name : "")}</span><span class="dd-c-desc">${esc(desc)}</span></div>`;
        })
        .join("");

      domainDossier.innerHTML =
        `<div class="dd-top"><span class="mono-kicker">VOLUME ${esc(d.id)} // DEC 2026</span><span class="dd-tier">${esc(d.tierLabel)}</span></div>` +
        `<h3 class="dd-title">${esc(d.fullName)}</h3>` +
        `<div class="dd-gauge-row"><div class="dd-gauge"><div class="dd-gauge-fill" style="width:${d.gauge}%"></div></div><span class="dd-gauge-num">${d.gauge}/100</span></div>` +
        `<p class="dd-flash">${esc(d.flashpoint)}</p>` +
        `<div class="dd-mirror">${esc(d.mirror)}</div>` +
        `<div class="mono-kicker dd-couplings-lbl">DOWNSTREAM COUPLING VECTORS</div>` +
        `<div class="dd-couplings">${couplingRows}</div>` +
        `<button type="button" class="mono-btn primary dd-cta" data-open-doc="${esc(d.doc)}">Open Volume ${esc(d.id)} ↗</button>`;

      domainDossier.querySelector("[data-open-doc]").addEventListener("click", (ev) => {
        navigateToDoc(ev.currentTarget.dataset.openDoc);
      });
    }

    selectDomain("03"); // Default spotlight on Warfare (highest active Dec 2026 tier vector)
  }

  // Horizontal Six-Tier Spectrum Strip
  function buildTierStrip() {
    const tiers = DATA.TIERS || [];
    if (!tiers.length) return;
    let activeIdx = 1;

    function renderPanel(idx) {
      const t = tiers[idx];
      tierPanel.innerHTML =
        `<div class="tp-main"><h3>${esc(t.label)}</h3><p>${esc(t.summary)}</p><button type="button" class="tp-link" data-open-doc="${esc(t.doc)}">Inspect linked volume &rarr;</button></div>` +
        `<div><div class="tp-col-k">Real-World Anchors [A]</div><div class="tp-col-v">${esc(t.realWorld)}</div></div>` +
        `<div><div class="tp-col-k">Literary Mirrors [B]</div><div class="tp-col-v">${esc(t.literary)}</div></div>` +
        `<div><div class="tp-col-k">Failure Mode [C]</div><div class="tp-col-v">${esc(t.failureMode)}</div></div>`;
      tierPanel.querySelector("[data-open-doc]").addEventListener("click", (ev) => navigateToDoc(ev.currentTarget.dataset.openDoc));
    }

    tierStrip.innerHTML = "";
    tiers.forEach((t, idx) => {
      const short = t.label.split("—")[1]?.trim() || t.label;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `tier-cell${idx === activeIdx ? " active" : ""}`;
      btn.innerHTML = `<span class="tc-num">${esc(t.num)}</span><span class="tc-name">${esc(short)}</span><span class="tc-status">${esc(t.status)}</span>`;
      btn.addEventListener("click", () => {
        activeIdx = idx;
        tierStrip.querySelectorAll(".tier-cell").forEach((c, i) => c.classList.toggle("active", i === idx));
        renderPanel(idx);
      });
      tierStrip.appendChild(btn);
    });
    renderPanel(activeIdx);
  }

  // Live chronometer & sweep state
  let sweepTimer = null;
  let clockInterval = null;
  let activePlateSlot = "a";
  let currentHeroPlateSrc = "./web/assets/plate-breach.jpg";

  function updateLiveChronometer() {
    if (!liveChronometer) return;
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const stamp = `${now.getUTCFullYear()}.${pad(now.getUTCMonth() + 1)}.${pad(now.getUTCDate())} · ${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}:${pad(now.getUTCSeconds())} UTC`;
    liveChronometer.textContent = `LIVE CHRONOMETER · ${stamp}`;
  }

  function swapHeroPlate(src) {
    if (!src || src === currentHeroPlateSrc) return;
    currentHeroPlateSrc = src;
    const incoming = activePlateSlot === "a" ? heroPlateB : heroPlateA;
    const outgoing = activePlateSlot === "a" ? heroPlateA : heroPlateB;
    incoming.src = src;
    incoming.classList.add("active");
    outgoing.classList.remove("active");
    activePlateSlot = activePlateSlot === "a" ? "b" : "a";
  }

  // =========================================================================
  // ACT I: MONUMENTAL 540x540 HOROLOGY DOOMSDAY CLOCK
  // =========================================================================
  function buildDoomsdayDial() {
    const nodes = DATA.DOOMSDAY_NODES || [];
    if (!nodes.length) return;

    const cx = 270;
    const cy = 270;
    const rOuter = 232;
    const rTickIn = 212;
    const rAzimuth = 252;

    doomsdayDial.innerHTML = "";

    // Glow filter
    const defs = svgEl("defs");
    const glow = svgEl("filter", { id: "vermilion-glow", x: "-30%", y: "-30%", width: "160%", height: "160%" });
    glow.appendChild(svgEl("feGaussianBlur", { stdDeviation: "4.5", result: "blur" }));
    const merge = svgEl("feMerge");
    merge.appendChild(svgEl("feMergeNode", { in: "blur" }));
    merge.appendChild(svgEl("feMergeNode", { in: "SourceGraphic" }));
    glow.appendChild(merge);
    defs.appendChild(glow);
    doomsdayDial.appendChild(defs);

    // Slowly counter-rotating outer azimuth ring
    const orbit = svgEl("g", { class: "azimuth-orbit" });
    orbit.appendChild(svgEl("circle", { cx, cy, r: rAzimuth, fill: "none", stroke: "var(--line)", "stroke-width": "1", "stroke-dasharray": "2 8" }));
    for (let deg = 0; deg < 360; deg += 45) {
      const rad = ((deg - 90) * Math.PI) / 180;
      const t = svgEl("text", {
        x: cx + (rAzimuth + 12) * Math.cos(rad),
        y: cy + (rAzimuth + 12) * Math.sin(rad) + 3,
        "text-anchor": "middle",
        fill: "var(--ink-dim)",
        "font-family": "var(--font-mono)",
        "font-size": "7.5",
        opacity: "0.7",
      });
      t.textContent = `${String(deg).padStart(3, "0")}°`;
      orbit.appendChild(t);
    }
    doomsdayDial.appendChild(orbit);

    // Main architectural dial rings
    doomsdayDial.appendChild(svgEl("circle", { cx, cy, r: rOuter, fill: "rgba(9,9,11,0.34)", stroke: "var(--line-strong)", "stroke-width": "1.2" }));
    doomsdayDial.appendChild(svgEl("circle", { cx, cy, r: rOuter - 28, fill: "none", stroke: "var(--line)", "stroke-width": "1", "stroke-dasharray": "2 5" }));
    doomsdayDial.appendChild(svgEl("circle", { cx, cy, r: 108, fill: "rgba(9,9,11,0.52)", stroke: "var(--line-strong)", "stroke-width": "1" }));
    doomsdayDial.appendChild(svgEl("circle", { cx, cy, r: 96, fill: "none", stroke: "var(--line)", "stroke-width": "0.8", "stroke-dasharray": "1 4" }));

    // Vernier precision ticks every 2.5 deg across the active arc (-135 to +140)
    for (let deg = -135; deg <= 140; deg += 2.5) {
      const rad = ((deg - 90) * Math.PI) / 180;
      const isMajor = deg % 30 === 0;
      const isMid = deg % 10 === 0;
      const r1 = isMajor ? rTickIn - 10 : isMid ? rTickIn - 4 : rTickIn + 6;
      const r2 = rOuter - 3;
      const isZero = Math.abs(deg - 90) < 0.1;
      doomsdayDial.appendChild(svgEl("line", {
        x1: cx + r1 * Math.cos(rad), y1: cy + r1 * Math.sin(rad),
        x2: cx + r2 * Math.cos(rad), y2: cy + r2 * Math.sin(rad),
        stroke: isZero ? "var(--signal)" : deg >= 25 && deg <= 92 ? "rgba(255,77,46,0.68)" : isMajor ? "var(--ink-muted)" : "var(--line-strong)",
        "stroke-width": isZero ? "2.8" : isMajor ? "1.6" : "0.8",
      }));
    }

    // Glowing Signal-Vermilion Danger Arc (BD-3 → T-0)
    const dStart = ((26 - 90) * Math.PI) / 180;
    const dEnd = ((90 - 90) * Math.PI) / 180;
    const dr = rOuter + 6;
    doomsdayDial.appendChild(svgEl("path", {
      d: `M ${(cx + dr * Math.cos(dStart)).toFixed(1)} ${(cy + dr * Math.sin(dStart)).toFixed(1)} A ${dr} ${dr} 0 0 1 ${(cx + dr * Math.cos(dEnd)).toFixed(1)} ${(cy + dr * Math.sin(dEnd)).toFixed(1)}`,
      fill: "none",
      stroke: "var(--signal)",
      "stroke-width": "3.5",
      filter: "url(#vermilion-glow)",
    }));

    // Subtle Archival Gold pre-warning arc (BD-6 → BD-3)
    const pStart = ((-124 - 90) * Math.PI) / 180;
    doomsdayDial.appendChild(svgEl("path", {
      d: `M ${(cx + dr * Math.cos(pStart)).toFixed(1)} ${(cy + dr * Math.sin(pStart)).toFixed(1)} A ${dr} ${dr} 0 0 1 ${(cx + dr * Math.cos(dStart)).toFixed(1)} ${(cy + dr * Math.sin(dStart)).toFixed(1)}`,
      fill: "none",
      stroke: "var(--gold)",
      "stroke-width": "1.6",
      opacity: "0.55",
    }));

    // Directly clickable Era Nodes on the clock rim
    const nodeGroups = [];
    nodes.forEach((n, idx) => {
      const rad = ((n.dialAngle - 90) * Math.PI) / 180;
      const nr = rOuter - 48;
      const lr = rOuter - 76;
      const nx = cx + nr * Math.cos(rad);
      const ny = cy + nr * Math.sin(rad);
      const lx = cx + lr * Math.cos(rad);
      const ly = cy + lr * Math.sin(rad) + 3.5;

      const g = svgEl("g", {
        class: `dial-node-g${n.isCurrent ? " is-now" : ""}${n.id === "T-0" ? " is-zero" : ""}`,
        tabindex: "0",
        role: "button",
        "aria-label": `${n.id}: ${n.title}`,
      });
      g.appendChild(svgEl("circle", { cx: nx, cy: ny, r: 10, class: "dial-node-ring" }));
      g.appendChild(svgEl("circle", { cx: nx, cy: ny, r: 5, class: "dial-node-dot" }));
      const txt = svgEl("text", { x: lx, y: ly, "text-anchor": "middle", class: "dial-node-lbl" });
      txt.textContent = n.id;
      g.appendChild(txt);
      g.addEventListener("click", () => { stopSweep(); selectEra(idx); });
      g.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); stopSweep(); selectEra(idx); } });
      doomsdayDial.appendChild(g);
      nodeGroups.push(g);
    });

    // Monumental Tapered Counterweighted Chronometer Needle
    const needle = svgEl("g", { class: "dial-needle", id: "dial-needle" });
    needle.appendChild(svgEl("polygon", {
      points: `${cx - 2.6},${cy - 102} ${cx},${cy - rOuter + 10} ${cx + 2.6},${cy - 102}`,
      fill: "var(--signal)",
      filter: "url(#vermilion-glow)",
    }));
    needle.appendChild(svgEl("polygon", {
      points: `${cx - 3.5},${cy + 102} ${cx},${cy + 132} ${cx + 3.5},${cy + 102}`,
      fill: "var(--ink-muted)",
      opacity: "0.7",
    }));
    needle.appendChild(svgEl("circle", { cx, cy: cy - rOuter + 10, r: 4.2, fill: "#FFFFFF", stroke: "var(--signal)", "stroke-width": "2" }));
    doomsdayDial.appendChild(needle);

    const homeIdx = Math.max(0, nodes.findIndex((n) => n.isCurrent));
    let activeIdx = homeIdx;

    function stopSweep() {
      if (sweepTimer !== null) {
        clearTimeout(sweepTimer);
        sweepTimer = null;
      }
      playSweepBtn.classList.remove("playing");
      sweepIcon.innerHTML = "&#9654;";
      sweepLabel.textContent = "Play Sweep";
    }

    function scheduleNextSweep() {
      const delay = nodes[activeIdx].isCurrent ? 3400 : nodes[activeIdx].id === "T-0" ? 3100 : 2100;
      sweepTimer = setTimeout(() => {
        if (activeMode !== "home") { stopSweep(); return; }
        const next = (activeIdx + 1) % nodes.length;
        selectEra(next);
        scheduleNextSweep();
      }, delay);
    }

    function toggleSweep() {
      if (sweepTimer !== null) {
        stopSweep();
      } else {
        playSweepBtn.classList.add("playing");
        sweepIcon.innerHTML = "&#9632;";
        sweepLabel.textContent = "Stop Sweep";
        selectEra((activeIdx + 1) % nodes.length);
        scheduleNextSweep();
      }
    }

    function selectEra(idx, opts = {}) {
      activeIdx = idx;
      const n = nodes[idx];
      if (!opts.skipNeedle) {
        needle.style.transform = `rotate(${n.dialAngle}deg)`;
      }
      dialStageId.textContent = n.id;
      dialThreat.textContent = n.threatLevel;
      dialSub.textContent = n.clockSub || n.era;
      heroSection.classList.toggle("is-danger", Boolean(n.danger));
      swapHeroPlate(n.plate);

      heroEraPhase.textContent = n.phase;
      heroEraSpan.textContent = n.era;
      heroEraRegs.innerHTML = n.registers.map((r) => `<span class="stamp ${STAMP_MAP[r] || "stamp-ac"}">${esc(r)}</span>`).join(" ");
      heroEraTitle.textContent = n.title;
      heroEraSummary.textContent = n.summary;
      heroEraProphecy.textContent = n.prophecy;
      heroOpenActive.dataset.openDoc = n.doc;
      heroOpenLabel.textContent = n.docLabel;

      nodeGroups.forEach((g, i) => g.classList.toggle("active", i === idx));
      eraScrubber.querySelectorAll(".era-btn").forEach((b, i) => b.classList.toggle("active", i === idx));
    }

    eraScrubber.innerHTML = "";
    nodes.forEach((n, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `era-btn${n.isCurrent ? " is-now" : ""}`;
      btn.innerHTML = `<span class="era-id">${esc(n.id)}</span><span class="era-span">${esc(n.isCurrent ? "NOW · DEC 2026" : n.era)}</span>`;
      btn.addEventListener("click", () => { stopSweep(); selectEra(idx); });
      eraScrubber.appendChild(btn);
    });

    playSweepBtn.addEventListener("click", toggleSweep);

    // Dramatic opening sweep from BD-6 (-124 deg) locking onto BD-3 (+26 deg)
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      selectEra(homeIdx);
    } else {
      needle.style.transition = "none";
      needle.style.transform = `rotate(${nodes[0].dialAngle}deg)`;
      selectEra(homeIdx, { skipNeedle: true });
      requestAnimationFrame(() => {
        setTimeout(() => {
          needle.style.transition = "transform 1.65s cubic-bezier(0.16, 1, 0.3, 1)";
          needle.style.transform = `rotate(${nodes[homeIdx].dialAngle}deg)`;
        }, 160);
      });
    }

    updateLiveChronometer();
    if (!clockInterval) clockInterval = setInterval(updateLiveChronometer, 1000);
  }

  function buildOracleFolio() {
    const deck = DATA.PROPHECY_DECK || [];
    function draw(reg) {
      oracleGrid.innerHTML = "";
      const list = reg === "All" ? deck : deck.filter((p) => p.register === reg);
      for (const p of list) {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "oracle-card";
        card.innerHTML =
          `<div class="oc-top"><span class="stamp ${STAMP_MAP[p.register] || "stamp-ac"}">${esc(p.register)}</span><span class="oc-date">${esc(p.date)}</span></div>` +
          `<blockquote class="oc-quote">“${esc(p.quote)}”</blockquote>` +
          `<div class="oc-source">${esc(p.source)}</div>` +
          `<div class="oc-verdict">${esc(p.verdict)}</div>`;
        card.addEventListener("click", () => navigateToDoc(p.doc));
        oracleGrid.appendChild(card);
      }
    }
    draw("All");
    oracleFilters.querySelectorAll(".ftab").forEach((tab) => {
      tab.addEventListener("click", () => {
        oracleFilters.querySelectorAll(".ftab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        draw(tab.dataset.reg);
      });
    });
  }

  // =========================================================================
  // ACT V: REALITY LEDGER & CRITERION ARCHIVE INDEX
  // =========================================================================
  function buildRealityLedger() {
    const cards = DATA.REALITY_CARDS || [];
    const stCls = {
      "Materialized Today": "st-mat",
      "Active / Incipient": "st-inc",
      "Structurally Inverted": "st-inv",
      "Still Speculative": "st-spec",
    };
    function draw(filter) {
      realityLedger.innerHTML = "";
      const list = filter === "All" ? cards : cards.filter((c) => c.status === filter);
      for (const c of list) {
        const row = document.createElement("button");
        row.type = "button";
        row.className = "ledger-row";
        row.innerHTML =
          `<div><span class="lr-trope">${esc(c.trope)}</span><span class="lr-origin">${esc(c.origin)}</span></div>` +
          `<span class="lr-status ${stCls[c.status] || "st-inv"}">${esc(c.status)}</span>` +
          `<div class="lr-evidence">${esc(c.evidence)}</div>`;
        row.addEventListener("click", () => navigateToDoc(c.doc));
        realityLedger.appendChild(row);
      }
    }
    draw("All");
    realityFilters.querySelectorAll(".ftab").forEach((tab) => {
      tab.addEventListener("click", () => {
        realityFilters.querySelectorAll(".ftab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        draw(tab.dataset.filter);
      });
    });
  }

  function buildArchiveIndex() {
    const bundle = window.__ENCYCLOPEDIA_DOCS__ || {};
    archiveIndex.innerHTML = "";
    for (const doc of DOCS) {
      const raw = bundle[doc.path] || "";
      const words = raw ? (raw.match(/\b[\p{L}\p{N}]+\b/gu) || []).length : 0;
      const diagrams = raw ? (raw.match(/```mermaid/g) || []).length : 0;
      const row = document.createElement("button");
      row.type = "button";
      row.className = "arch-row";
      row.innerHTML =
        `<span class="arch-num">${esc(doc.id)}</span>` +
        `<div><span class="arch-title">${esc(doc.shortLabel)}</span><span class="arch-group">${esc(doc.group)}${doc.badge ? ` · ${esc(doc.badge)}` : ""}</span></div>` +
        `<span class="arch-desc">${esc(doc.desc)}</span>` +
        `<span class="arch-meta">${words ? `${words.toLocaleString()} w · ${diagrams} d` : "—"}</span>` +
        `<span class="arch-arrow" aria-hidden="true">→</span>`;
      row.addEventListener("click", () => navigateToDoc(doc.path));
      archiveIndex.appendChild(row);
    }
  }

  // =========================================================================
  // COMMAND PALETTE (⌘K / /)
  // =========================================================================
  function openCmdPalette() {
    cmdPalette.classList.remove("hidden");
    cmdInput.value = "";
    renderCmdResults("");
    setTimeout(() => cmdInput.focus(), 10);
  }
  function closeCmdPalette() {
    cmdPalette.classList.add("hidden");
  }

  function renderCmdResults(query) {
    const q = query.trim();
    cmdItems = [];
    cmdSelectedIdx = 0;
    const frag = document.createDocumentFragment();

    if (q.length < 2) {
      const lbl = document.createElement("div");
      lbl.className = "cmd-section-lbl";
      lbl.textContent = "QUICK ACTIONS & VOLUMES";
      frag.appendChild(lbl);

      const quick = [
        { title: "Return to Cover (Command Bridge)", meta: "VIEW", run: () => navigateToHome() },
        { title: "Toggle Theme (Obsidian / Bone Paper)", meta: "THEME", run: () => toggleTheme() },
        ...DOCS.map((d) => ({ title: `${d.id} · ${d.shortLabel}`, meta: d.badge || "DOC", snip: d.desc, run: () => navigateToDoc(d.path) })),
      ];
      quick.forEach((item) => cmdItems.push(item));
      cmdCount.textContent = "77,795 words indexed";
    } else {
      const bundle = window.__ENCYCLOPEDIA_DOCS__ || {};
      const lowerQ = q.toLowerCase();
      const hits = [];
      for (const doc of DOCS) {
        const raw = bundle[doc.path] || "";
        const lower = raw.toLowerCase();
        let count = 0;
        let idx = 0;
        let first = -1;
        while ((idx = lower.indexOf(lowerQ, idx)) !== -1) {
          if (first === -1) first = idx;
          count += 1;
          idx += lowerQ.length;
        }
        if (doc.title.toLowerCase().includes(lowerQ)) count += 2;
        if (count === 0) continue;
        let snip = esc(doc.desc);
        if (first !== -1) {
          const s = Math.max(0, first - 44);
          const e = Math.min(raw.length, first + q.length + 100);
          const slice = raw.slice(s, e).replace(/[#*`>|]/g, " ").replace(/\s+/g, " ").trim();
          const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "ig");
          snip = (s > 0 ? "…" : "") + esc(slice).replace(re, (m) => `<mark>${m}</mark>`) + (e < raw.length ? "…" : "");
        }
        hits.push({ doc, count, snip });
      }
      hits.sort((a, b) => b.count - a.count);
      const lbl = document.createElement("div");
      lbl.className = "cmd-section-lbl";
      lbl.textContent = hits.length ? `${hits.length} MATCHING VOLUMES` : `NO MATCHES FOR "${q.toUpperCase()}"`;
      frag.appendChild(lbl);
      hits.forEach((h) => cmdItems.push({
        title: `${h.doc.id} · ${h.doc.shortLabel}`,
        meta: `${h.count} hit${h.count === 1 ? "" : "s"}`,
        snip: h.snip,
        isHtml: true,
        run: () => navigateToDoc(h.doc.path),
      }));
      cmdCount.textContent = `${hits.length} volume${hits.length === 1 ? "" : "s"} matched`;
    }

    cmdItems.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cmd-item${idx === 0 ? " selected" : ""}`;
      btn.setAttribute("role", "option");
      btn.innerHTML =
        `<div class="cmd-item-top"><span class="cmd-item-title">${esc(item.title)}</span><span class="cmd-item-meta">${esc(item.meta)}</span></div>` +
        (item.snip ? `<div class="cmd-item-snip">${item.isHtml ? item.snip : esc(item.snip)}</div>` : "");
      btn.addEventListener("click", () => { item.run(); closeCmdPalette(); });
      frag.appendChild(btn);
    });

    cmdResults.innerHTML = "";
    cmdResults.appendChild(frag);
  }

  function moveCmdSelection(delta) {
    if (!cmdItems.length) return;
    cmdSelectedIdx = (cmdSelectedIdx + delta + cmdItems.length) % cmdItems.length;
    const els = cmdResults.querySelectorAll(".cmd-item");
    els.forEach((el, i) => {
      el.classList.toggle("selected", i === cmdSelectedIdx);
      if (i === cmdSelectedIdx) el.scrollIntoView({ block: "nearest" });
    });
  }

  // =========================================================================
  // READER VIEW (MAGAZINE MONOGRAPH) & MERMAID
  // =========================================================================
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

  function fallbackParse(md) {
    const escaped = esc(md).replace(/```(\w+)?\n([\s\S]*?)```/g, (_, l, c) => `<pre><code class="language-${l || ""}">${c}</code></pre>`);
    return escaped.split(/\n{2,}/).map((b) => {
      if (b.startsWith("<pre>")) return b;
      if (b.startsWith("# ")) return `<h1>${b.slice(2)}</h1>`;
      if (b.startsWith("## ")) return `<h2>${b.slice(3)}</h2>`;
      return `<p>${b.replace(/\n/g, " ")}</p>`;
    }).join("\n");
  }

  function enhanceReaderDom(docPath) {
    docContent.querySelectorAll("table").forEach((t) => {
      if (t.parentElement?.classList.contains("table-wrap")) return;
      const w = document.createElement("div");
      w.className = "table-wrap";
      t.parentNode.insertBefore(w, t);
      w.appendChild(t);
    });
    docContent.querySelectorAll("code").forEach((code) => {
      if (code.parentElement?.tagName === "PRE") return;
      const cls = STAMP_MAP[code.textContent.trim()];
      if (!cls) return;
      const s = document.createElement("span");
      s.className = `stamp ${cls}`;
      s.textContent = code.textContent.trim();
      code.replaceWith(s);
    });
    docContent.querySelectorAll("a[href]").forEach((a) => {
      const href = a.getAttribute("href") || "";
      if (/^(https?:|mailto:|#)/i.test(href)) {
        if (/^https?:/i.test(href)) { a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener noreferrer"); }
        return;
      }
      if (!/\.md($|#|\?)/i.test(href)) return;
      const resolved = resolveRelativePath(docPath, href);
      if (resolved && DOC_MAP.has(resolved)) {
        a.setAttribute("href", `#doc=${encodeURIComponent(resolved)}`);
        a.addEventListener("click", (ev) => { ev.preventDefault(); navigateToDoc(resolved); });
      }
    });
  }

  function downloadSvg(entry) {
    if (!entry || !entry.svg) return;
    const blob = new Blob([entry.svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${entry.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "diagram"}.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("SVG diagram exported");
  }

  function extractMermaidCards() {
    currentDiagrams = [];
    let i = 0;
    docContent.querySelectorAll("pre > code.language-mermaid").forEach((codeEl) => {
      i += 1;
      const raw = codeEl.textContent; // strictly textContent, never innerHTML
      const firstLine = (raw.trim().split(/\r?\n/)[0] || "diagram").trim();
      const card = document.createElement("figure");
      card.className = "mermaid-card";
      const header = document.createElement("div");
      header.className = "mermaid-card-header";
      const lbl = document.createElement("span");
      lbl.className = "mermaid-card-label";
      lbl.textContent = `Plate Diagram ${i} — ${firstLine}`;
      const actions = document.createElement("div");
      actions.className = "mermaid-card-actions";
      const dlBtn = document.createElement("button");
      dlBtn.type = "button"; dlBtn.className = "mermaid-zoom-btn"; dlBtn.textContent = "SVG ↓";
      const zBtn = document.createElement("button");
      zBtn.type = "button"; zBtn.className = "mermaid-zoom-btn"; zBtn.textContent = "Inspect / Pan";
      actions.append(dlBtn, zBtn);
      header.append(lbl, actions);
      const container = document.createElement("div");
      container.className = "mermaid-container";
      container.textContent = "Rendering diagram…";
      card.append(header, container);
      codeEl.parentElement.replaceWith(card);
      const entry = { index: i, title: `${DOC_MAP.get(currentPath)?.id || "DOC"} · Diagram ${i} (${firstLine})`, source: raw, container, svg: "" };
      dlBtn.addEventListener("click", () => downloadSvg(entry));
      zBtn.addEventListener("click", () => openLightbox(entry));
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
    if (!diagrams.length) return;
    let mermaid;
    try {
      mermaid = await loadMermaid();
    } catch {
      diagrams.forEach((d) => {
        const pre = document.createElement("pre");
        pre.className = "mermaid-fallback";
        pre.textContent = d.source;
        d.container.innerHTML = "";
        d.container.appendChild(pre);
      });
      return;
    }
    const mode = themeMode || document.documentElement.getAttribute("data-theme") || "dark";
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "loose",
      theme: mode === "light" ? "neutral" : "dark",
      fontFamily: '"IBM Plex Mono", "Inter", system-ui, sans-serif',
      flowchart: { htmlLabels: false, useMaxWidth: true, curve: "basis" },
      sequence: { useMaxWidth: true },
    });
    for (const d of diagrams) {
      if (!document.body.contains(d.container)) continue;
      mermaidCounter += 1;
      try {
        const { svg } = await mermaid.render(`mmd-${mermaidCounter}-${d.index}`, d.source);
        d.svg = svg;
        d.container.innerHTML = svg;
      } catch (err) {
        d.svg = "";
        const pre = document.createElement("pre");
        pre.className = "mermaid-fallback";
        pre.textContent = `Fallback (${err?.message || "parse"}):\n\n${d.source}`;
        d.container.innerHTML = "";
        d.container.appendChild(pre);
      }
    }
  }

  function buildToc() {
    if (tocObserver) { tocObserver.disconnect(); tocObserver = null; }
    tocList.innerHTML = "";
    const heads = docContent.querySelectorAll("h2, h3");
    if (!heads.length) {
      tocList.innerHTML = `<div style="font-size:11px;color:var(--ink-dim);padding:6px 10px;">No subheadings</div>`;
      return;
    }
    const used = new Set();
    const links = [];
    heads.forEach((h) => {
      let id = slugify(h.textContent) || "sec";
      let k = 2;
      while (used.has(id)) { id = `${slugify(h.textContent) || "sec"}-${k}`; k += 1; }
      used.add(id);
      h.id = id;
      const a = document.createElement("a");
      a.className = `toc-link level-${h.tagName === "H3" ? "3" : "2"}`;
      a.href = `#${id}`;
      a.textContent = h.textContent.replace(/\s+/g, " ").trim();
      a.addEventListener("click", (ev) => { ev.preventDefault(); h.scrollIntoView({ behavior: "smooth", block: "start" }); });
      tocList.appendChild(a);
      links.push({ id, el: h, link: a });
    });
    tocObserver = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting);
        if (!vis.length) return;
        const fid = vis[0].target.id;
        links.forEach((x) => x.link.classList.toggle("active", x.id === fid));
      },
      { rootMargin: "-80px 0px -70% 0px", threshold: 0.05 }
    );
    links.forEach((x) => tocObserver.observe(x.el));
  }

  function updatePagerAndBanner(md) {
    const doc = DOC_MAP.get(currentPath);
    const words = (md.match(/\b[\p{L}\p{N}]+\b/gu) || []).length;
    const mins = Math.max(1, Math.round(words / 230));
    const plate = (DATA.PLATES && DATA.PLATES[currentPath]) || "./web/assets/hero-monolith.jpg";
    monographImg.src = plate;
    monoVolTag.textContent = doc.id === "IDX" ? "MASTER PORTAL" : `VOLUME ${doc.id} // ${doc.group.toUpperCase()}`;
    monoTitle.textContent = doc.shortLabel;
    if (doc.badge) { monoVolBadge.textContent = doc.badge; monoVolBadge.classList.remove("hidden"); }
    else monoVolBadge.classList.add("hidden");
    monoMeta.innerHTML =
      `<span>${words.toLocaleString()} WORDS</span>` +
      `<span>~${mins} MIN READ</span>` +
      `<span>${currentDiagrams.length} DIAGRAMS</span>` +
      `<span>${esc(doc.path)}</span>`;

    const idx = ORDER.indexOf(currentPath);
    const prev = idx > 0 ? ORDER[idx - 1] : null;
    const next = idx < ORDER.length - 1 ? ORDER[idx + 1] : null;
    readerPrevBtn.disabled = !prev;
    readerNextBtn.disabled = !next;
    readerPrevBtn.onclick = prev ? () => navigateToDoc(prev) : null;
    readerNextBtn.onclick = next ? () => navigateToDoc(next) : null;

    docPager.innerHTML = "";
    if (prev) {
      const p = DOC_MAP.get(prev);
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "pager-card prev";
      btn.innerHTML = `<span class="pager-dir">← Previous</span><span class="pager-name">${esc(p.id === "IDX" ? p.shortLabel : `Vol. ${p.id} — ${p.shortLabel}`)}</span>`;
      btn.addEventListener("click", () => navigateToDoc(prev));
      docPager.appendChild(btn);
    } else docPager.appendChild(document.createElement("div"));

    if (next) {
      const n = DOC_MAP.get(next);
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "pager-card next";
      btn.innerHTML = `<span class="pager-dir">Next →</span><span class="pager-name">${esc(n.id === "IDX" ? n.shortLabel : `Vol. ${n.id} — ${n.shortLabel}`)}</span>`;
      btn.addEventListener("click", () => navigateToDoc(next));
      docPager.appendChild(btn);
    }
    document.title = `${doc.shortLabel} — The Resistance`;
  }

  function showHome() {
    activeMode = "home";
    homeView.classList.remove("hidden");
    readerView.classList.add("hidden");
    readerView.classList.remove("zen");
    toggleZenBtn.classList.remove("active");
    siteNav.querySelectorAll(".snav-link").forEach((b) => b.classList.toggle("active", b.dataset.jump === "clock"));
    document.title = "The Resistance — A Field Atlas of Humanity & AI";
    syncDrawerActive();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  async function showDoc(docPath) {
    activeMode = "doc";
    currentPath = DOC_MAP.has(docPath) ? docPath : "README.md";
    homeView.classList.add("hidden");
    readerView.classList.remove("hidden");
    siteNav.querySelectorAll(".snav-link").forEach((b) => b.classList.remove("active"));
    syncDrawerActive();
    docContent.innerHTML = `<div class="loading-state">Loading ${esc(currentPath)}…</div>`;
    window.scrollTo({ top: 0, behavior: "auto" });

    try {
      const md = await loadMarkdown(currentPath);
      docContent.innerHTML = window.marked?.parse ? window.marked.parse(md, { gfm: true, breaks: false }) : fallbackParse(md);
      enhanceReaderDom(currentPath);
      extractMermaidCards();
      buildToc();
      updatePagerAndBanner(md);
      await renderMermaidDiagrams(currentDiagrams);
    } catch (err) {
      docContent.innerHTML = `<div class="loading-state">Failed to load: ${esc(err.message)}</div>`;
    }
  }

  function navigateToHome(sectionId) {
    if (window.location.hash !== "#home") window.location.hash = "#home";
    else showHome();
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 40);
    }
  }

  function navigateToDoc(docPath) {
    const target = `#doc=${encodeURIComponent(docPath)}`;
    if (window.location.hash !== target) window.location.hash = target;
    else showDoc(docPath);
  }

  // Lightbox Pan & Zoom
  function updateLbTransform() {
    lightboxCanvas.style.transform = `translate(${lbX}px, ${lbY}px) scale(${lbScale})`;
    lbZoomLabel.textContent = `${Math.round(lbScale * 100)}%`;
  }
  function openLightbox(entry) {
    activeLightboxEntry = entry;
    lightboxTitle.textContent = entry.title;
    lbScale = 1; lbX = 0; lbY = 0;
    updateLbTransform();
    lbDownload.classList.toggle("hidden", !entry.svg);
    if (entry.svg) lightboxCanvas.innerHTML = entry.svg;
    else {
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

  lightboxStage.addEventListener("pointerdown", (ev) => {
    lbDragging = true;
    lbStartX = ev.clientX - lbX;
    lbStartY = ev.clientY - lbY;
    lightboxStage.classList.add("dragging");
    lightboxStage.setPointerCapture(ev.pointerId);
  });
  lightboxStage.addEventListener("pointermove", (ev) => {
    if (!lbDragging) return;
    lbX = ev.clientX - lbStartX;
    lbY = ev.clientY - lbStartY;
    updateLbTransform();
  });
  const endDrag = () => { lbDragging = false; lightboxStage.classList.remove("dragging"); };
  lightboxStage.addEventListener("pointerup", endDrag);
  lightboxStage.addEventListener("pointercancel", endDrag);
  lightboxStage.addEventListener("wheel", (ev) => {
    ev.preventDefault();
    const step = ev.deltaY < 0 ? 0.15 : -0.15;
    lbScale = Math.min(4, Math.max(0.4, Math.round((lbScale + step) * 100) / 100));
    updateLbTransform();
  }, { passive: false });

  // Events
  wordmarkHome.addEventListener("click", () => navigateToHome("cover-section"));
  readerHomeCrumb.addEventListener("click", () => navigateToHome("cover-section"));
  openDrawerBtn.addEventListener("click", openDrawer);
  closeDrawerBtn.addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);
  openCmdBtn.addEventListener("click", openCmdPalette);
  footerCmd.addEventListener("click", openCmdPalette);
  cmdClose.addEventListener("click", closeCmdPalette);
  cmdPalette.addEventListener("click", (ev) => { if (ev.target === cmdPalette) closeCmdPalette(); });
  cmdInput.addEventListener("input", () => renderCmdResults(cmdInput.value));
  cmdInput.addEventListener("keydown", (ev) => {
    if (ev.key === "ArrowDown") { ev.preventDefault(); moveCmdSelection(1); }
    else if (ev.key === "ArrowUp") { ev.preventDefault(); moveCmdSelection(-1); }
    else if (ev.key === "Enter" && cmdItems[cmdSelectedIdx]) { ev.preventDefault(); cmdItems[cmdSelectedIdx].run(); closeCmdPalette(); }
  });

  toggleThemeBtn.addEventListener("click", toggleTheme);
  fontDecBtn.addEventListener("click", () => setFontSize(readerSize - 1));
  fontIncBtn.addEventListener("click", () => setFontSize(readerSize + 1));
  copyLinkBtn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(window.location.href); showToast("Direct link copied"); }
    catch { showToast("Copy URL from address bar"); }
  });
  toggleTocBtn.addEventListener("click", () => readerGrid.classList.toggle("toc-hidden"));
  toggleZenBtn.addEventListener("click", () => {
    const on = readerView.classList.toggle("zen");
    toggleZenBtn.classList.toggle("active", on);
    showToast(on ? "Focus mode on (Z / Esc)" : "Focus mode off");
  });

  lbDownload.addEventListener("click", () => downloadSvg(activeLightboxEntry));
  lbZoomIn.addEventListener("click", () => { lbScale = Math.min(4, lbScale + 0.25); updateLbTransform(); });
  lbZoomOut.addEventListener("click", () => { lbScale = Math.max(0.4, lbScale - 0.25); updateLbTransform(); });
  lbZoomReset.addEventListener("click", () => { lbScale = 1; lbX = 0; lbY = 0; updateLbTransform(); });
  lbClose.addEventListener("click", closeLightbox);

  document.querySelectorAll("[data-jump]").forEach((el) => {
    el.addEventListener("click", () => {
      const target = el.dataset.jump;
      const map = { clock: "cover-section", oracle: "oracle-section", atlas: "atlas-section", reality: "reality-section", archive: "archive-section" };
      navigateToHome(map[target] || "cover-section");
      siteNav.querySelectorAll(".snav-link").forEach((b) => b.classList.toggle("active", b.dataset.jump === target));
    });
  });

  document.querySelectorAll("[data-open-doc]").forEach((el) => {
    el.addEventListener("click", () => navigateToDoc(el.dataset.openDoc));
    if (el.getAttribute("role") === "button") {
      el.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); navigateToDoc(el.dataset.openDoc); } });
    }
  });

  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrollRule.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`;
  }, { passive: true });

  document.addEventListener("keydown", (ev) => {
    const inInput = ["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName);
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === "k") {
      ev.preventDefault();
      if (cmdPalette.classList.contains("hidden")) openCmdPalette();
      else closeCmdPalette();
    } else if (ev.key === "/" && !inInput && !ev.ctrlKey && !ev.metaKey) {
      ev.preventDefault();
      openCmdPalette();
    } else if (ev.key === "Escape") {
      if (!lightbox.classList.contains("hidden")) closeLightbox();
      else if (!cmdPalette.classList.contains("hidden")) closeCmdPalette();
      else if (drawer.classList.contains("open")) closeDrawer();
      else if (readerView.classList.contains("zen")) { readerView.classList.remove("zen"); toggleZenBtn.classList.remove("active"); }
    } else if ((ev.key === "z" || ev.key === "Z") && !inInput && !ev.ctrlKey && !ev.metaKey && !ev.altKey && activeMode === "doc") {
      const on = readerView.classList.toggle("zen");
      toggleZenBtn.classList.toggle("active", on);
      showToast(on ? "Focus mode on (Z / Esc)" : "Focus mode off");
    }
  });

  window.addEventListener("hashchange", () => {
    const r = parseRoute();
    if (r.mode === "home") showHome();
    else showDoc(r.path);
  });

  // Boot
  initPrefs();
  buildDrawer();
  buildDispatchStrip();
  buildCouplingRadar();
  buildTierStrip();
  buildDoomsdayDial();
  buildOracleFolio();
  buildRealityLedger();
  buildArchiveIndex();

  const initial = parseRoute();
  if (initial.mode === "home") showHome();
  else showDoc(initial.path);
})();
