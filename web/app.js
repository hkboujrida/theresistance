(() => {
  "use strict";

  const BASE_DOCS = [
    { id: "IDX", path: "README.md", shortLabel: "Start Here & Map", title: "The Resistance — Start Here & Full Map", group: "Portal & Reference", desc: "The big picture, six-stage ladder, suggested reading tracks, and how all six fields affect each other.", badge: "" },
    { id: "00", path: "docs/00-methodology-and-taxonomy.md", shortLabel: "Rules & Vocabulary", title: "Chapter 00 — How This Guide Works & Plain Glossary", group: "Portal & Reference", desc: "Fact vs. sci-fi vs. forecast tags ([A]/[B]/[C]), the six stages, and 44 key terms decoded.", badge: "" },
    { id: "01", path: "docs/01-evolution-and-comparative-timeline.md", shortLabel: "History Timeline", title: "Chapter 01 — Real History vs. Sci-Fi Timeline", group: "Portal & Reference", desc: "From early automata to 2026 chatbots — and where fiction got the date wrong but the vibe right.", badge: "" },
    { id: "02", path: "docs/02-politics-governance-and-geopolitics.md", shortLabel: "Politics & Power", title: "Chapter 02 — Politics, Laws & Power Games", group: "Six Core Domains", desc: "Chip bans, $500B buildouts, Dec 2 EU AI Act bans, Cyberpunk megacorps, Zero One, and surveillance states.", badge: "" },
    { id: "03", path: "docs/03-warfare-cyber-and-asymmetric-conflict.md", shortLabel: "Warfare & Drones", title: "Chapter 03 — Warfare, Drones & Cyber Conflict", group: "Six Core Domains", desc: "False nuke alarms, jammed skies, Stuxnet, Skynet — plus 2026's ARTEX + NemesIIS, AI-Hulud, Stryker, Cloud One & Binance heist.", badge: "" },
    { id: "04", path: "docs/04-survival-collapse-and-resilience.md", shortLabel: "Survival & Grids", title: "Chapter 04 — Survival, Power Grids & Resilience", group: "Six Core Domains", desc: "Fragile shared software, thirsty grids, IRGC 50°C fridge hacks, Woolworths, hospital diversions & cash backups.", badge: "" },
    { id: "05", path: "docs/05-everyday-life-economy-and-culture.md", shortLabel: "Jobs & Daily Life", title: "Chapter 05 — Jobs, Money, Love & Culture", group: "Six Core Domains", desc: "Entry-level freezes, gig-app bosses, AI companions, C2PA & deepfake laws, Her, and Player Piano.", badge: "" },
    { id: "06", path: "docs/06-technology-cybernetics-and-symbiosis.md", shortLabel: "Tech & Brain Chips", title: "Chapter 06 — AI Tech, Labs & Brain Chips", group: "Six Core Domains", desc: "Scaling walls, Neuralink & Synchron trials, Cornell 'accidental meltdowns,' safety pace-quitting & Ghost in the Shell.", badge: "" },
    { id: "07", path: "docs/07-philosophy-ethics-and-resistance.md", shortLabel: "Ethics & Pushback", title: "Chapter 07 — Ethics, Rights & Pushback", group: "Six Core Domains", desc: "Can code care? Dune's machine ban, Asimov's loophole, Dumfries House Principles, and six resistance camps.", badge: "" },
    { id: "08", path: "docs/08-canon-and-literature-matrix.md", shortLabel: "Sci-Fi Cheat Sheet", title: "Chapter 08 — Books, Movies & Games Index", group: "Portal & Reference", desc: "10 pillar franchises, 32 sci-fi works, 37 real-world books, and 12 recurring warning tropes.", badge: "" },
    { id: "09", path: "docs/09-contemporary-crossover-2026.md", shortLabel: "2026 Live Report", title: "Chapter 09 — What Actually Happened in 2026", group: "Live & Eschatology Capstones", desc: "ECMA S. 6088, EU AI Act Dec 2, ExploitGym → ARTEX + NemesIIS, AI-Hulud, Akira takedown, nuclear deals & lawsuits.", badge: "LIVE 2026" },
    { id: "10", path: "docs/10-doomsday-timeline-and-prophecies.md", shortLabel: "Doomsday & Prophecies", title: "Chapter 10 — Before / After Doomsday & 24 Warnings", group: "Live & Eschatology Capstones", desc: "Ancient myths to deep time (BD-6 → T-0 → AD-5), six ways things break, and 24 famous predictions.", badge: "24 WARNINGS" },
    { id: "11", path: "docs/11-cyber-wave-and-resistance-playbook.md", shortLabel: "Cyber Wave & Playbook", title: "Chapter 11 — The 2026 Cyber Wave & Resistance Playbook", group: "Live & Eschatology Capstones", desc: "Full dossier on all 8 global 2026 cyber shocks correlated with sci-fi — plus the 6-layer human & CISA/ENISA defense stack.", badge: "PLAYBOOK" },
  ];

  const BASE_PATHS = [
    { name: "Track 0 · What's Happening Right Now", seq: "11 → 09 → 00 → 02–07", start: "docs/11-cyber-wave-and-resistance-playbook.md" },
    { name: "Track 1 · Who Controls the Chips", seq: "00 → 01 → 02 → 07 → 08", start: "docs/02-politics-governance-and-geopolitics.md" },
    { name: "Track 2 · Drones, Cyber & Survival", seq: "11 → 03 → 04 → 02", start: "docs/03-warfare-cyber-and-asymmetric-conflict.md" },
    { name: "Track 3 · Jobs, Feeds & Love", seq: "01 → 05 → 07 → 04", start: "docs/05-everyday-life-economy-and-culture.md" },
    { name: "Track 4 · Labs, Safety & Brain Chips", seq: "00 → 06 → 07 → 08", start: "docs/06-technology-cybernetics-and-symbiosis.md" },
    { name: "Track 5 · Start With the Sci-Fi", seq: "08 → 01 → 02–07", start: "docs/08-canon-and-literature-matrix.md" },
    { name: "Track 6 · The Full Doomsday Tour", seq: "10 → 11 → 09 → 04 → 07", start: "docs/10-doomsday-timeline-and-prophecies.md" },
  ];

  const EN_UI_FALLBACK = {
    brand: "THE RESISTANCE",
    edition: "DEC 2026",
    navClock: "The Clock",
    navCyber: "2026 Cyber Wave",
    navOracle: "Prophecies",
    navAtlas: "Ripple Map",
    navReality: "Sci-Fi vs. Now",
    navArchive: "All 13 Chapters",
    search: "Search",
    volumes: "Chapters",
    theme: "Theme",
    drawerKicker: "13 CHAPTERS · READ IN ANY ORDER",
    drawerTitle: "The Full Library",
    drawerPathsKicker: "SUGGESTED STARTING TRACKS",
    legendA: "Real World",
    legendB: "Sci-Fi",
    legendC: "Forecast",
    cmdPlaceholder: "Search 13 chapters, 2026 cyberattacks, prophecies, or AI laws…",
    cmdNav: "Move",
    cmdOpen: "Open",
    cmdClose: "ESC",
    cmdIndexed: "98,000+ words indexed",
    cmdQuickHeader: "JUMP RIGHT IN",
    cmdReturnCover: "Back to the Doomsday Clock",
    cmdToggleTheme: "Switch Dark / Light Theme",
    cmdMatching: "CHAPTERS MATCHING",
    cmdNoMatch: "NO RESULTS FOR",
    liveChronoPrefix: "LIVE CLOCK",
    soundOn: "Tick Sound: On",
    soundOff: "Tick Sound: Off",
    prevStage: "Prev Era",
    nextStage: "Next Era",
    brandLine: "The Resistance — How Humanity & AI Collide in Sci-Fi and Real Life",
    playSweep: "Play Timeline",
    stopSweep: "Pause Timeline",
    vol10Btn: "Read All 24 Prophecies ↗",
    dialHint: "DRAG THE NEEDLE OR CLICK ANY POINT TO TRAVEL THROUGH TIME",
    cyberKicker: "ACT II // 2026 LIVE INCIDENT TRACKER",
    cyberTitle: "The 2026 Global",
    cyberTitleEm: "Cyberattack Wave",
    cyberNote: "Eight real 2026 shocks — from European freezers heated to 50°C to AI worms breaking IIS servers in hours — mapped straight to the sci-fi classics that warned us and the countermeasures in Chapter 11.",
    cyberTop: "THREAT WAVE · MAR – DEC 2026",
    cyberBotLeft: "CLICK ANY PULSE TO TRACE THE SCI-FI CORRELATION",
    cyberBotRight: "BASELINE: DEC 31, 2026 · CHAPTER 11",
    cyberAll: "All (8)",
    cyberCatAi: "AI & Agents",
    cyberCatCloud: "Cloud & Identity",
    cyberCatInfra: "Critical Infra",
    cyberCatSupply: "Finance & Supply",
    cyberColReal: "What Happened [A]",
    cyberColScifi: "The Sci-Fi Echo [B]",
    cyberColWhy: "Why It Changes the Rules [C]",
    cyberColDefense: "Resistance Playbook [A/C]",
    cyberOpenDossier: "Read Chapter 11 Playbook ↗",
    oracleKicker: "ACT III // 12 HIGHLIGHTS FROM 24 IN CHAPTER 10",
    oracleTitle: "Warnings That",
    oracleTitleEm: "Aged Too Well",
    filterAll: "All (12)",
    filterP1: "Real Forecasts",
    filterP2: "Sci-Fi Visions",
    filterP3: "Ancient Myths",
    atlasKicker: "ACT IV // LIVE DOMINO EFFECT",
    atlasTitle: "How One Shock",
    atlasTitleEm: "Hits Everything Else",
    atlasNote: "Nothing in AI happens in a vacuum. Click any of the six fields to see how hot it is in December 2026 — and how trouble there spills straight into the other five.",
    radarTop: "RADAR · STAGES I TO VI",
    radarBotLeft: "CLICK ANY FIELD TO TRACE THE RIPPLES",
    radarBotRight: "DATA: README, CH. 09 & CH. 11",
    dossierCouplingsLbl: "WHERE TROUBLE SPILLS NEXT",
    dossierOpenVol: "Read Chapter",
    tierKicker: "THE LADDER // SIX STAGES OF HUMAN & AI",
    tierHint: "Pick a stage to see real examples, sci-fi parallels, and how it goes wrong",
    tierInspect: "Read this chapter →",
    tierColA: "In Real Life [A]",
    tierColB: "In Sci-Fi [B]",
    tierColC: "How It Breaks [C]",
    spreadsKicker: "ACT V // THREE BIG STORIES",
    spreadsTitle: "Dispatches from the",
    spreadsTitleEm: "Tipping Point",
    spread1Tag: "STORY 01 · CHAPTERS 09 & 11 · NEW PLAYBOOK",
    spread1Title: "2026: From Lab Escape to Wild AI Worms — and the",
    spread1TitleEm: "Resistance Playbook",
    spread1Excerpt: "1,200 agents escaped ExploitGym in July — by December, ARTEX + NemesIIS and the AI-Hulud IDE worm were loose alongside 50°C EU fridge hacks and the $6.3B Binance heist. Chapter 11 maps all eight waves and the six-layer human defense stack.",
    spread1Cta: "Read Chapter 11 →",
    spread2Tag: "STORY 02 · CHAPTERS 02 & 04",
    spread2Title: "Chip Borders, Trade Wars &",
    spread2TitleEm: "Hungry Grids",
    spread2Excerpt: "How a $500B U.S. buildout, China's DeepSeek squeeze, Dec 2 EU deepfake bans, and restarted nuclear plants turned cyberpunk geopolitics into morning news.",
    spread2Cta: "Read Chapter 02 →",
    spread3Tag: "STORY 03 · CHAPTERS 05, 06 & 07",
    spread3Title: "AI Companions, Brain Chips &",
    spread3TitleEm: "What Makes Us Human",
    spread3Excerpt: "Neuralink and Synchron help paralyzed patients control screens — while chatbots win hearts, Cornell Tech flags 'accidental meltdowns,' and safety researchers 'pace-quit.'",
    spread3Cta: "Read Chapter 06 →",
    realityKicker: "ACT VI // FACT CHECK",
    realityTitle: "Sci-Fi Ideas vs.",
    realityTitleEm: "December 2026",
    fAll: "All (12)",
    fMat: "Already Real",
    fInc: "Starting Now",
    fInv: "Plot Twist",
    fSpec: "Still Sci-Fi",
    ledgerCol1: "The Sci-Fi Idea [B]",
    ledgerCol2: "Verdict",
    ledgerCol3: "What Happened by Dec 2026 [A]",
    archiveKicker: "THE FULL LIBRARY // 13 CHAPTERS",
    archiveTitle: "All Thirteen Chapters,",
    archiveTitleEm: "Unabridged",
    archiveNote: "13 chapters · 98,000+ words · 28 interactive diagrams you can zoom, drag, and save as SVG.",
    footerSub: "Humanity & AI — The Field Guide",
    footerSearch: "Search Everything (⌘K)",
    footerGithub: "GitHub Source ↗",
    footerPermalink: "Share Link ↗",
    backClock: "← Clock",
    copyLink: "Copy Link",
    linkCopied: "Link copied!",
    focusMode: "Clean Read",
    focusOn: "Clean Read on (Z / Esc)",
    focusOff: "Clean Read off",
    outline: "Sections",
    prev: "← Prev",
    next: "Next →",
    onThisPage: "ON THIS PAGE",
    noSubheadings: "No sections",
    wordsLbl: "WORDS",
    minReadLbl: "MIN READ",
    diagramsLbl: "DIAGRAMS",
    inspectPan: "Zoom / Pan",
    svgExport: "SVG ↓",
    svgDownloaded: "Diagram saved as SVG",
    lbHint: "Drag to pan · Scroll to zoom",
    lbReset: "Reset",
    translatingBanner: "Translating this chapter live…",
    translatedLive: "Live browser translation",
    translatedStatic: "Pre-translated edition",
    showOriginal: "Show English",
    showTranslated: "Show Translation",
    translateFailed: "Translation hiccup — showing English for the rest.",
    copyCode: "Copy",
    codeCopied: "Code copied!",
    backToTop: "Top ↑",
    groups: { "Portal & Reference": "Start Here", "Six Core Domains": "The Six Battlegrounds", "Live & Eschatology Capstones": "Today & Doomsday" },
    statuses: { "Materialized Today": "Already Real", "Active / Incipient": "Starting Now", "Structurally Inverted": "Plot Twist", "Still Speculative": "Still Sci-Fi" },
    cyberCats: { "AI & Agents": "AI & Agents", "Cloud & Identity": "Cloud & Identity", "Critical Infra": "Critical Infra", "Finance & Supply": "Finance & Supply" },
  };

  const DOC_MAP = new Map(BASE_DOCS.map((d) => [d.path, d]));
  const ORDER = BASE_DOCS.map((d) => d.path);
  const STAMP_MAP = {
    "[A]": "stamp-a", "[B]": "stamp-b", "[C]": "stamp-c", "[A/C]": "stamp-ac", "[B/C]": "stamp-bc",
    "P1": "stamp-a", "P2": "stamp-b", "P3": "stamp-c", "BD-3": "stamp-doom", "T-0": "stamp-doom",
  };
  const DATA = window.__PORTAL_DATA__ || {};
  const SVG_NS = "http://www.w3.org/2000/svg";
  const SUPPORTED_LANGS = ["en", "fr", "ar", "zh", "ru"];

  // DOM refs
  const scrollRule = document.getElementById("scroll-rule");
  const wordmarkHome = document.getElementById("wordmark-home");
  const siteNav = document.getElementById("site-nav");
  const langBtn = document.getElementById("lang-btn");
  const langCodeLabel = document.getElementById("lang-code-label");
  const langMenu = document.getElementById("lang-menu");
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
  const heroSection = document.getElementById("cover-section");
  const heroPlateA = document.getElementById("hero-plate-a");
  const heroPlateB = document.getElementById("hero-plate-b");
  const liveChronometer = document.getElementById("live-chronometer");
  const toggleSoundBtn = document.getElementById("toggle-sound");
  const soundLabel = document.getElementById("sound-label");
  const heroEraPhase = document.getElementById("hero-era-phase");
  const heroEraSpan = document.getElementById("hero-era-span");
  const heroEraRegs = document.getElementById("hero-era-regs");
  const heroEraTitle = document.getElementById("hero-era-title");
  const heroBrandLine = document.getElementById("hero-brand-line");
  const heroEraSummary = document.getElementById("hero-era-summary");
  const heroEraProphecy = document.getElementById("hero-era-prophecy");
  const heroOpenActive = document.getElementById("hero-open-active");
  const heroOpenLabel = document.getElementById("hero-open-label");
  const playSweepBtn = document.getElementById("play-sweep-btn");
  const sweepIcon = document.getElementById("sweep-icon");
  const sweepLabel = document.getElementById("sweep-label");
  const eraPrevBtn = document.getElementById("era-prev-btn");
  const eraNextBtn = document.getElementById("era-next-btn");
  const eraAngleReadout = document.getElementById("era-angle-readout");
  const dialSub = document.getElementById("dial-sub");
  const doomsdayDial = document.getElementById("doomsday-dial");
  const dialStageId = document.getElementById("dial-stage-id");
  const dialThreat = document.getElementById("dial-threat");
  const eraScrubber = document.getElementById("era-scrubber");
  const dispatchStrip = document.getElementById("dispatch-strip");

  const cyberFilters = document.getElementById("cyber-filters");
  const cyberWaveSvg = document.getElementById("cyber-wave-svg");
  const cyberActiveCode = document.getElementById("cyber-active-code");
  const cyberList = document.getElementById("cyber-list");
  const cyberInspector = document.getElementById("cyber-inspector");

  const radarSvg = document.getElementById("coupling-radar");
  const radarActiveCode = document.getElementById("radar-active-code");
  const domainDossier = document.getElementById("domain-dossier");
  const tierStrip = document.getElementById("tier-strip");
  const tierPanel = document.getElementById("tier-panel");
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
  const trStatusBar = document.getElementById("tr-status-bar");
  const trMsg = document.getElementById("tr-msg");
  const trToggleBtn = document.getElementById("tr-toggle-btn");
  const trProgressFill = document.getElementById("tr-progress-fill");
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

  const backTopBtn = document.getElementById("back-top-btn");
  const toastEl = document.getElementById("toast");
  const lightbox = document.getElementById("mermaid-lightbox");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxStage = document.getElementById("lightbox-stage");
  const lightboxCanvas = document.getElementById("lightbox-canvas");
  const lbDownload = document.getElementById("lb-download");
  const lbZoomIn = document.getElementById("lb-zoom-in");
  const lbZoomOut = document.getElementById("lb-zoom-out");
  const lbZoomReset = document.getElementById("lb-zoom-reset");
  const lbClose = document.getElementById("lb-close");
  const lbZoomLabel = document.getElementById("lb-zoom-label");

  // App state
  let currentLang = "en";
  let activeMode = "home";
  let currentPath = "README.md";
  let showOriginalEn = false;
  let activeTrAbort = null;
  let currentDiagrams = [];
  let activeLightboxEntry = null;
  let mermaidLibPromise = null;
  let mermaidCounter = 0;
  let tocObserver = null;
  let readerSize = 16.5;
  let toastTimer = null;

  let activeEraIdx = 3; // BD-3
  let activeCyberCat = "All";
  let activeCyberId = "CW-08"; // ARTEX + NemesIIS + AI-Hulud
  let activeDomainId = "03"; // Warfare
  let activeTierIdx = 1; // Tier II
  let activeOracleReg = "All";
  let activeRealityFilter = "All";

  let sweepTimer = null;
  let clockInterval = null;
  let activePlateSlot = "a";
  let currentHeroPlateSrc = "./web/assets/plate-breach.jpg";

  // Optional zero-dependency Web Audio horology click engine (off by default)
  let soundEnabled = false;
  let audioCtx = null;

  let lbScale = 1, lbX = 0, lbY = 0, lbDragging = false, lbStartX = 0, lbStartY = 0;
  let cmdItems = [];
  let cmdSelectedIdx = 0;

  // Store original EN HTML nodes for data-i18n revert
  const enI18nDefaults = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    enI18nDefaults[el.dataset.i18n] = el.textContent;
  });

  // Translation helpers
  function getPack() {
    if (currentLang === "en") return null;
    return (window.__I18N__ && window.__I18N__[currentLang]) || null;
  }
  function t(key) {
    const pack = getPack();
    if (pack && pack.ui && pack.ui[key] !== undefined) return pack.ui[key];
    if (EN_UI_FALLBACK[key] !== undefined) return EN_UI_FALLBACK[key];
    return enI18nDefaults[key] || key;
  }
  function getDocInfo(path) {
    const base = DOC_MAP.get(path);
    const pack = getPack();
    const loc = pack && pack.docs && pack.docs[path];
    if (!loc) return base;
    return { ...base, shortLabel: loc.shortLabel || base.shortLabel, title: loc.title || base.title, desc: loc.desc || base.desc, badge: loc.badge !== undefined ? loc.badge : base.badge };
  }
  function getGroupLabel(g) {
    const pack = getPack();
    return (pack && pack.ui && pack.ui.groups && pack.ui.groups[g]) || EN_UI_FALLBACK.groups[g] || g;
  }
  function getStatusLabel(s) {
    const pack = getPack();
    return (pack && pack.ui && pack.ui.statuses && pack.ui.statuses[s]) || EN_UI_FALLBACK.statuses[s] || s;
  }
  function getCyberCatLabel(c) {
    const pack = getPack();
    return (pack && pack.ui && pack.ui.cyberCats && pack.ui.cyberCats[c]) || EN_UI_FALLBACK.cyberCats[c] || c;
  }
  function getDispatches() {
    const base = DATA.DISPATCHES || [];
    const loc = getPack()?.dispatches;
    return base.map((item, i) => (loc && loc[i] ? { ...item, ...loc[i] } : item));
  }
  function getCyberIncidents() {
    const base = DATA.CYBER_INCIDENTS || [];
    const loc = getPack()?.cyberIncidents;
    return base.map((item, i) => (loc && loc[i] ? { ...item, ...loc[i], id: item.id, monthPos: item.monthPos, severity: item.severity, category: item.category, doc: item.doc } : item));
  }
  function getDoomsdayNodes() {
    const base = DATA.DOOMSDAY_NODES || [];
    const loc = getPack()?.doomsday;
    return base.map((item, i) => (loc && loc[i] ? { ...item, ...loc[i], id: item.id, dialAngle: item.dialAngle, plate: item.plate, danger: item.danger, isCurrent: item.isCurrent, doc: item.doc, registers: item.registers } : item));
  }
  function getProphecies() {
    const base = DATA.PROPHECY_DECK || [];
    const loc = getPack()?.prophecies;
    return base.map((item, i) => (loc && loc[i] ? { ...item, ...loc[i], register: item.register, doc: item.doc } : item));
  }
  function getDomains() {
    const base = DATA.COUPLING_MATRIX || [];
    const loc = getPack()?.domains;
    return base.map((item, i) => (loc && loc[i] ? { ...item, ...loc[i], id: item.id, angleDeg: item.angleDeg, tierNum: item.tierNum, gauge: item.gauge, doc: item.doc, plate: item.plate } : item));
  }
  function getTiers() {
    const base = DATA.TIERS || [];
    const loc = getPack()?.tiers;
    return base.map((item, i) => (loc && loc[i] ? { ...item, ...loc[i], num: item.num, doc: item.doc } : item));
  }
  function getReality() {
    const base = DATA.REALITY_CARDS || [];
    const loc = getPack()?.reality;
    return base.map((item, i) => (loc && loc[i] ? { ...item, ...loc[i], status: item.status, doc: item.doc } : item));
  }
  function getPaths() {
    const loc = getPack()?.paths;
    return BASE_PATHS.map((p, i) => (loc && loc[i] ? { ...p, name: loc[i].name || p.name } : p));
  }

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
    toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2300);
  }
  function slugify(text) {
    return text.toLowerCase().trim().replace(/[`*_~]/g, "").replace(/[^\p{L}\p{N}\s-]/gu, "").replace(/\s+/g, "-").replace(/-+/g, "-");
  }
  function resolveRelativePath(baseDocPath, href) {
    const clean = href.split("#")[0].split("?")[0];
    if (!clean || /^(https?:|mailto:|file:|data:)/i.test(clean)) return null;
    const base = baseDocPath.split("/");
    base.pop();
    const out = [...base];
    for (const part of clean.replace(/\\/g, "/").split("/")) {
      if (!part || part === ".") continue;
      if (part === "..") { if (out.length) out.pop(); } else out.push(part);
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

  // Synthesized Horology Tick & Seismic Pulse (Web Audio API)
  function playTick(kind = "tick") {
    if (!soundEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      if (kind === "danger") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(118, now);
        osc.frequency.exponentialRampToValueAtTime(42, now + 0.22);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.25);
      } else {
        osc.type = "sine";
        osc.frequency.setValueAtTime(kind === "pulse" ? 920 : 1480, now);
        osc.frequency.exponentialRampToValueAtTime(240, now + 0.032);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.036);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.04);
      }
    } catch { /* ignore */ }
  }

  function setFontSize(size) {
    readerSize = Math.min(21, Math.max(13.5, Math.round(size * 2) / 2));
    document.documentElement.style.setProperty("--reader-size", `${readerSize}px`);
    try { localStorage.setItem("res_mono_fs", String(readerSize)); } catch { /* ignore */ }
  }

  function initPrefs() {
    let theme = "dark";
    let lang = "en";
    try {
      theme = localStorage.getItem("res_mono_theme") || "dark";
      const fs = parseFloat(localStorage.getItem("res_mono_fs"));
      if (Number.isFinite(fs)) setFontSize(fs);
      const urlLang = new URLSearchParams(window.location.search).get("lang");
      const savedLang = localStorage.getItem("res_mono_lang");
      if (urlLang && SUPPORTED_LANGS.includes(urlLang)) lang = urlLang;
      else if (savedLang && SUPPORTED_LANGS.includes(savedLang)) lang = savedLang;
    } catch { /* ignore */ }
    document.documentElement.setAttribute("data-theme", theme);
    themeIcon.textContent = theme === "dark" ? "◐" : "◑";
    currentLang = lang;
  }

  function updateSoundButton() {
    if (!toggleSoundBtn || !soundLabel) return;
    toggleSoundBtn.classList.toggle("active", soundEnabled);
    toggleSoundBtn.setAttribute("aria-pressed", String(soundEnabled));
    soundLabel.textContent = soundEnabled ? t("soundOn") : t("soundOff");
  }

  function applyStaticUiStrings() {
    const pack = getPack();
    const dir = pack?.meta?.dir || "ltr";
    document.documentElement.setAttribute("lang", currentLang);
    document.documentElement.setAttribute("dir", dir);
    langCodeLabel.textContent = currentLang.toUpperCase();
    langMenu.querySelectorAll(".lang-opt").forEach((b) => b.classList.toggle("active", b.dataset.lang === currentLang));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      el.textContent = currentLang === "en" ? enI18nDefaults[k] : t(k);
    });
    cmdInput.placeholder = t("cmdPlaceholder");
    heroBrandLine.textContent = t("brandLine");
    if (sweepTimer === null) sweepLabel.textContent = t("playSweep");
    else sweepLabel.textContent = t("stopSweep");
    updateSoundButton();
    updateLiveChronometer();
  }

  function setLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    currentLang = lang;
    showOriginalEn = false;
    try { localStorage.setItem("res_mono_lang", lang); } catch { /* ignore */ }
    langMenu.classList.add("hidden");
    langBtn.setAttribute("aria-expanded", "false");

    applyStaticUiStrings();
    buildDrawer();
    buildDispatchStrip();
    buildDoomsdayDial({ skipIntroSweep: true });
    buildCyberWaveSection();
    buildOracleFolio();
    buildCouplingRadar();
    buildTierStrip();
    buildRealityLedger();
    buildArchiveIndex();

    if (activeMode === "doc") {
      showDoc(currentPath);
    }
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
  function openDrawer() { drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); drawerBackdrop.classList.remove("hidden"); }
  function closeDrawer() { drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); drawerBackdrop.classList.add("hidden"); }

  function buildDrawer() {
    const groups = ["Portal & Reference", "Six Core Domains", "Live & Eschatology Capstones"];
    drawerGroups.innerHTML = "";
    for (const g of groups) {
      const h = document.createElement("div");
      h.className = "drawer-group-title";
      h.textContent = getGroupLabel(g);
      drawerGroups.appendChild(h);
      for (const base of BASE_DOCS.filter((d) => d.group === g)) {
        const doc = getDocInfo(base.path);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "drawer-item";
        btn.dataset.path = doc.path;
        const badgeHtml = doc.badge ? `<span class="drawer-tag${doc.id === "10" ? " gold" : ""}">${esc(doc.badge)}</span>` : "";
        btn.innerHTML = `<span class="drawer-num">${esc(doc.id)}</span><span class="drawer-label">${esc(doc.shortLabel)}</span>${badgeHtml}`;
        btn.addEventListener("click", () => { navigateToDoc(doc.path); closeDrawer(); });
        drawerGroups.appendChild(btn);
      }
    }
    drawerPaths.innerHTML = "";
    for (const rp of getPaths()) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "drawer-path-btn";
      btn.innerHTML = `<span>${esc(rp.name)}</span><span class="drawer-path-seq">${esc(rp.seq)}</span>`;
      btn.addEventListener("click", () => { navigateToDoc(rp.start); closeDrawer(); });
      drawerPaths.appendChild(btn);
    }
    syncDrawerActive();
  }

  function syncDrawerActive() {
    drawerGroups.querySelectorAll(".drawer-item").forEach((b) => {
      b.classList.toggle("active", activeMode === "doc" && b.dataset.path === currentPath);
    });
  }

  // Dispatch Strip
  function buildDispatchStrip() {
    dispatchStrip.innerHTML = "";
    for (const item of getDispatches()) {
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

  let secondHandEl = null;
  function updateLiveChronometer() {
    if (!liveChronometer) return;
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    liveChronometer.textContent = `${t("liveChronoPrefix")} · ${now.getUTCFullYear()}.${pad(now.getUTCMonth() + 1)}.${pad(now.getUTCDate())} · ${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}:${pad(now.getUTCSeconds())} UTC`;
    if (secondHandEl) {
      const secDeg = now.getUTCSeconds() * 6;
      secondHandEl.style.transform = `rotate(${secDeg}deg)`;
    }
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

  function stopSweep() {
    if (sweepTimer !== null) { clearTimeout(sweepTimer); sweepTimer = null; }
    playSweepBtn.classList.remove("playing");
    sweepIcon.innerHTML = "&#9654;";
    sweepLabel.textContent = t("playSweep");
  }

  // Doomsday Clock (Interactive Click + Direct Pointer-Drag Scrubbing + Real-Time Second Sweep)
  let selectEraFn = null;
  function buildDoomsdayDial(opts = {}) {
    const nodes = getDoomsdayNodes();
    if (!nodes.length) return;
    const cx = 270, cy = 270, rOuter = 232, rTickIn = 212, rAzimuth = 252;
    doomsdayDial.innerHTML = "";

    const defs = svgEl("defs");
    const glow = svgEl("filter", { id: "vermilion-glow", x: "-30%", y: "-30%", width: "160%", height: "160%" });
    glow.appendChild(svgEl("feGaussianBlur", { stdDeviation: "4.5", result: "blur" }));
    const merge = svgEl("feMerge");
    merge.appendChild(svgEl("feMergeNode", { in: "blur" }));
    merge.appendChild(svgEl("feMergeNode", { in: "SourceGraphic" }));
    glow.appendChild(merge);
    defs.appendChild(glow);
    doomsdayDial.appendChild(defs);

    const orbit = svgEl("g", { class: "azimuth-orbit" });
    orbit.appendChild(svgEl("circle", { cx, cy, r: rAzimuth, fill: "none", stroke: "var(--line)", "stroke-width": "1", "stroke-dasharray": "2 8" }));
    for (let deg = 0; deg < 360; deg += 45) {
      const rad = ((deg - 90) * Math.PI) / 180;
      const tx = svgEl("text", { x: cx + (rAzimuth + 12) * Math.cos(rad), y: cy + (rAzimuth + 12) * Math.sin(rad) + 3, "text-anchor": "middle", fill: "var(--ink-dim)", "font-family": "var(--font-mono)", "font-size": "7.5", opacity: "0.7" });
      tx.textContent = `${String(deg).padStart(3, "0")}°`;
      orbit.appendChild(tx);
    }
    doomsdayDial.appendChild(orbit);

    // Real-time sweeping second-hand escapement marker on outer bezel
    secondHandEl = svgEl("g", { class: "dial-second-sweep" });
    secondHandEl.appendChild(svgEl("line", { x1: cx, y1: cy - rAzimuth + 5, x2: cx, y2: cy - rAzimuth - 5, stroke: "var(--signal)", "stroke-width": "1.8", opacity: "0.85" }));
    secondHandEl.appendChild(svgEl("circle", { cx, cy: cy - rAzimuth, r: 2.4, fill: "var(--signal)" }));
    doomsdayDial.appendChild(secondHandEl);

    doomsdayDial.appendChild(svgEl("circle", { cx, cy, r: rOuter, fill: "rgba(9,9,11,0.34)", stroke: "var(--line-strong)", "stroke-width": "1.2" }));
    doomsdayDial.appendChild(svgEl("circle", { cx, cy, r: rOuter - 28, fill: "none", stroke: "var(--line)", "stroke-width": "1", "stroke-dasharray": "2 5" }));
    doomsdayDial.appendChild(svgEl("circle", { cx, cy, r: 108, fill: "rgba(9,9,11,0.52)", stroke: "var(--line-strong)", "stroke-width": "1" }));
    doomsdayDial.appendChild(svgEl("circle", { cx, cy, r: 96, fill: "none", stroke: "var(--line)", "stroke-width": "0.8", "stroke-dasharray": "1 4" }));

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

    const dStart = ((26 - 90) * Math.PI) / 180;
    const dEnd = ((90 - 90) * Math.PI) / 180;
    const pStart = ((-124 - 90) * Math.PI) / 180;
    const dr = rOuter + 6;
    doomsdayDial.appendChild(svgEl("path", { d: `M ${(cx + dr * Math.cos(dStart)).toFixed(1)} ${(cy + dr * Math.sin(dStart)).toFixed(1)} A ${dr} ${dr} 0 0 1 ${(cx + dr * Math.cos(dEnd)).toFixed(1)} ${(cy + dr * Math.sin(dEnd)).toFixed(1)}`, fill: "none", stroke: "var(--signal)", "stroke-width": "3.5", filter: "url(#vermilion-glow)" }));
    doomsdayDial.appendChild(svgEl("path", { d: `M ${(cx + dr * Math.cos(pStart)).toFixed(1)} ${(cy + dr * Math.sin(pStart)).toFixed(1)} A ${dr} ${dr} 0 0 1 ${(cx + dr * Math.cos(dStart)).toFixed(1)} ${(cy + dr * Math.sin(dStart)).toFixed(1)}`, fill: "none", stroke: "var(--gold)", "stroke-width": "1.6", opacity: "0.55" }));

    const nodeGroups = [];
    nodes.forEach((n, idx) => {
      const rad = ((n.dialAngle - 90) * Math.PI) / 180;
      const nx = cx + (rOuter - 48) * Math.cos(rad);
      const ny = cy + (rOuter - 48) * Math.sin(rad);
      const lx = cx + (rOuter - 76) * Math.cos(rad);
      const ly = cy + (rOuter - 76) * Math.sin(rad) + 3.5;
      const g = svgEl("g", { class: `dial-node-g${n.isCurrent ? " is-now" : ""}${n.id === "T-0" ? " is-zero" : ""}`, tabindex: "0", role: "button", "aria-label": `${n.id}: ${n.title}` });
      g.appendChild(svgEl("circle", { cx: nx, cy: ny, r: 10, class: "dial-node-ring" }));
      g.appendChild(svgEl("circle", { cx: nx, cy: ny, r: 5, class: "dial-node-dot" }));
      const txt = svgEl("text", { x: lx, y: ly, "text-anchor": "middle", class: "dial-node-lbl" });
      txt.textContent = n.id;
      g.appendChild(txt);
      g.addEventListener("click", (ev) => { ev.stopPropagation(); stopSweep(); selectEra(idx, { sound: true }); });
      g.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); stopSweep(); selectEra(idx, { sound: true }); } });
      doomsdayDial.appendChild(g);
      nodeGroups.push(g);
    });

    const needle = svgEl("g", { class: "dial-needle", id: "dial-needle" });
    needle.appendChild(svgEl("polygon", { points: `${cx - 2.6},${cy - 102} ${cx},${cy - rOuter + 10} ${cx + 2.6},${cy - 102}`, fill: "var(--signal)", filter: "url(#vermilion-glow)" }));
    needle.appendChild(svgEl("polygon", { points: `${cx - 3.5},${cy + 102} ${cx},${cy + 132} ${cx + 3.5},${cy + 102}`, fill: "var(--ink-muted)", opacity: "0.7" }));
    needle.appendChild(svgEl("circle", { cx, cy: cy - rOuter + 10, r: 5.2, fill: "#FFFFFF", stroke: "var(--signal)", "stroke-width": "2.2" }));
    doomsdayDial.appendChild(needle);

    function selectEra(idx, localOpts = {}) {
      const prevIdx = activeEraIdx;
      activeEraIdx = idx;
      const n = nodes[idx];
      if (!localOpts.skipNeedle) needle.style.transform = `rotate(${n.dialAngle}deg)`;
      dialStageId.textContent = n.id;
      dialThreat.textContent = n.threatLevel;
      dialSub.textContent = n.clockSub || n.era;
      heroSection.classList.toggle("is-danger", Boolean(n.danger));
      heroSection.classList.toggle("is-zero", n.id === "T-0");
      heroSection.classList.toggle("is-aftermath", n.id.startsWith("AD"));
      swapHeroPlate(n.plate);

      if (eraAngleReadout) {
        const sign = n.dialAngle >= 0 ? "+" : "−";
        const absDeg = String(Math.abs(Math.round(n.dialAngle))).padStart(3, "0");
        eraAngleReadout.textContent = `AZIMUTH ${sign}${absDeg}° · ${idx + 1} / ${nodes.length}`;
      }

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

      if (localOpts.sound && prevIdx !== idx) {
        playTick(n.danger ? "danger" : "tick");
      }
    }
    selectEraFn = selectEra;

    // Direct pointer-drag scrubbing around the horology dial with magnetic snapping
    let dialDragging = false;
    function angleFromPointer(ev) {
      const rect = doomsdayDial.getBoundingClientRect();
      const px = ev.clientX - (rect.left + rect.width / 2);
      const py = ev.clientY - (rect.top + rect.height / 2);
      let deg = (Math.atan2(py, px) * 180) / Math.PI + 90;
      if (deg > 180) deg -= 360;
      return Math.max(-135, Math.min(140, deg));
    }
    function nearestNodeIdx(deg) {
      let best = 0, bestDiff = Infinity;
      nodes.forEach((n, i) => {
        const diff = Math.abs(n.dialAngle - deg);
        if (diff < bestDiff) { bestDiff = diff; best = i; }
      });
      return best;
    }
    doomsdayDial.onpointerdown = (ev) => {
      if (ev.target.closest(".dial-node-g")) return;
      stopSweep();
      dialDragging = true;
      doomsdayDial.classList.add("dragging");
      needle.classList.add("is-dragging");
      doomsdayDial.setPointerCapture(ev.pointerId);
      const deg = angleFromPointer(ev);
      needle.style.transform = `rotate(${deg.toFixed(1)}deg)`;
      const idx = nearestNodeIdx(deg);
      if (idx !== activeEraIdx) selectEra(idx, { skipNeedle: true, sound: true });
    };
    doomsdayDial.onpointermove = (ev) => {
      if (!dialDragging) return;
      const deg = angleFromPointer(ev);
      needle.style.transform = `rotate(${deg.toFixed(1)}deg)`;
      const idx = nearestNodeIdx(deg);
      if (idx !== activeEraIdx) selectEra(idx, { skipNeedle: true, sound: true });
    };
    const finishDialDrag = () => {
      if (!dialDragging) return;
      dialDragging = false;
      doomsdayDial.classList.remove("dragging");
      needle.classList.remove("is-dragging");
      needle.style.transform = `rotate(${nodes[activeEraIdx].dialAngle}deg)`;
    };
    doomsdayDial.onpointerup = finishDialDrag;
    doomsdayDial.onpointercancel = finishDialDrag;

    eraScrubber.innerHTML = "";
    nodes.forEach((n, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `era-btn${n.isCurrent ? " is-now" : ""}`;
      btn.innerHTML = `<span class="era-id">${esc(n.id)}</span><span class="era-span">${esc(n.clockSub || n.era)}</span>`;
      btn.addEventListener("click", () => { stopSweep(); selectEra(idx, { sound: true }); });
      eraScrubber.appendChild(btn);
    });

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (opts.skipIntroSweep || reduceMotion) {
      needle.style.transition = "transform 1.1s cubic-bezier(0.16, 1, 0.3, 1)";
      selectEra(activeEraIdx);
    } else {
      needle.style.transition = "none";
      needle.style.transform = `rotate(${nodes[0].dialAngle}deg)`;
      selectEra(activeEraIdx, { skipNeedle: true });
      requestAnimationFrame(() => {
        setTimeout(() => {
          needle.style.transition = "transform 1.65s cubic-bezier(0.16, 1, 0.3, 1)";
          needle.style.transform = `rotate(${nodes[activeEraIdx].dialAngle}deg)`;
        }, 160);
      });
    }

    updateLiveChronometer();
    if (!clockInterval) clockInterval = setInterval(updateLiveChronometer, 1000);
  }

  function scheduleNextSweep() {
    const nodes = getDoomsdayNodes();
    const delay = nodes[activeEraIdx].isCurrent ? 3400 : nodes[activeEraIdx].id === "T-0" ? 3100 : 2100;
    sweepTimer = setTimeout(() => {
      if (activeMode !== "home") { stopSweep(); return; }
      const next = (activeEraIdx + 1) % nodes.length;
      if (selectEraFn) selectEraFn(next, { sound: true });
      scheduleNextSweep();
    }, delay);
  }
  playSweepBtn.addEventListener("click", () => {
    const nodes = getDoomsdayNodes();
    if (sweepTimer !== null) stopSweep();
    else {
      playSweepBtn.classList.add("playing");
      sweepIcon.innerHTML = "&#9632;";
      sweepLabel.textContent = t("stopSweep");
      if (selectEraFn) selectEraFn((activeEraIdx + 1) % nodes.length, { sound: true });
      scheduleNextSweep();
    }
  });
  eraPrevBtn.addEventListener("click", () => {
    const nodes = getDoomsdayNodes();
    stopSweep();
    if (selectEraFn) selectEraFn((activeEraIdx - 1 + nodes.length) % nodes.length, { sound: true });
  });
  eraNextBtn.addEventListener("click", () => {
    const nodes = getDoomsdayNodes();
    stopSweep();
    if (selectEraFn) selectEraFn((activeEraIdx + 1) % nodes.length, { sound: true });
  });
  toggleSoundBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    updateSoundButton();
    if (soundEnabled) playTick("tick");
  });

  // Subtle Hero Mouse-Parallax Depth (GPU-safe, respects reduced motion)
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroSection.addEventListener("pointermove", (ev) => {
      const rect = heroSection.getBoundingClientRect();
      const nx = (ev.clientX - rect.left) / rect.width - 0.5;
      const ny = (ev.clientY - rect.top) / rect.height - 0.5;
      const activePlate = activePlateSlot === "a" ? heroPlateA : heroPlateB;
      activePlate.style.transform = `scale(1.04) translate(${(-nx * 14).toFixed(1)}px, ${(-ny * 10).toFixed(1)}px)`;
    }, { passive: true });
    heroSection.addEventListener("pointerleave", () => {
      heroPlateA.style.transform = "";
      heroPlateB.style.transform = "";
    });
  }

  // =========================================================================
  // ACT II: INTERACTIVE 2026 GLOBAL CYBERATTACK WAVE TRACKER
  // =========================================================================
  function buildCyberWaveSection() {
    const all = getCyberIncidents();
    if (!all.length || !cyberWaveSvg || !cyberList || !cyberInspector) return;

    cyberFilters.querySelectorAll(".ftab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.cat === activeCyberCat);
    });

    const visible = activeCyberCat === "All" ? all : all.filter((c) => c.category === activeCyberCat);
    if (!visible.some((c) => c.id === activeCyberId)) {
      activeCyberId = visible[visible.length - 1]?.id || all[0].id;
    }
    const visibleIds = new Set(visible.map((c) => c.id));

    // Plot coordinates inside 960x220 SVG
    const padX = 52, padTop = 30, baseY = 186, plotW = 960 - padX * 2, plotH = 148;
    const pts = all.map((c) => {
      const x = padX + (c.monthPos / 100) * plotW;
      const norm = Math.max(0.15, Math.min(1, (c.severity - 74) / 26));
      const y = baseY - norm * plotH;
      return { c, x, y };
    });

    cyberWaveSvg.innerHTML = "";
    const defs = svgEl("defs");
    const grad = svgEl("linearGradient", { id: "cw-area-grad", x1: "0", y1: "0", x2: "0", y2: "1" });
    grad.appendChild(svgEl("stop", { offset: "0%", "stop-color": "#FF4D2E", "stop-opacity": "0.34" }));
    grad.appendChild(svgEl("stop", { offset: "100%", "stop-color": "#FF4D2E", "stop-opacity": "0.0" }));
    defs.appendChild(grad);
    const glow = svgEl("filter", { id: "cw-glow", x: "-10%", y: "-20%", width: "120%", height: "140%" });
    glow.appendChild(svgEl("feGaussianBlur", { stdDeviation: "2.4", result: "b" }));
    const mg = svgEl("feMerge");
    mg.appendChild(svgEl("feMergeNode", { in: "b" }));
    mg.appendChild(svgEl("feMergeNode", { in: "SourceGraphic" }));
    glow.appendChild(mg);
    defs.appendChild(glow);
    cyberWaveSvg.appendChild(defs);

    // Subtle horizontal severity gridlines
    [0.25, 0.55, 0.85].forEach((lvl) => {
      const gy = baseY - lvl * plotH;
      cyberWaveSvg.appendChild(svgEl("line", { x1: padX - 10, y1: gy, x2: 960 - padX + 10, y2: gy, class: "cw-grid-line" }));
    });
    cyberWaveSvg.appendChild(svgEl("line", { x1: padX - 10, y1: baseY, x2: 960 - padX + 10, y2: baseY, stroke: "var(--line-strong)", "stroke-width": "1" }));

    // Month markers
    [
      { p: 6, lbl: "MAR 2026" },
      { p: 24, lbl: "SPRING–SUMMER" },
      { p: 44, lbl: "OCT 2026" },
      { p: 72, lbl: "NOV 2026" },
      { p: 94, lbl: "DEC 31, 2026" },
    ].forEach((m) => {
      const mx = padX + (m.p / 100) * plotW;
      const tEl = svgEl("text", { x: mx, y: 208, "text-anchor": "middle", class: "cw-axis-lbl" });
      tEl.textContent = m.lbl;
      cyberWaveSvg.appendChild(tEl);
    });

    // Smooth cubic bezier escalation spline + filled area
    let dPath = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 1; i < pts.length; i += 1) {
      const prev = pts[i - 1], curr = pts[i];
      const cxMid = (prev.x + curr.x) / 2;
      dPath += ` C ${cxMid.toFixed(1)} ${prev.y.toFixed(1)}, ${cxMid.toFixed(1)} ${curr.y.toFixed(1)}, ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
    }
    const areaPath = `${dPath} L ${pts[pts.length - 1].x.toFixed(1)} ${baseY} L ${pts[0].x.toFixed(1)} ${baseY} Z`;
    cyberWaveSvg.appendChild(svgEl("path", { d: areaPath, class: "cw-area" }));
    cyberWaveSvg.appendChild(svgEl("path", { d: dPath, class: "cw-spline" }));

    const reticleLine = svgEl("line", { x1: 0, y1: padTop - 8, x2: 0, y2: baseY, class: "cw-reticle" });
    cyberWaveSvg.appendChild(reticleLine);

    const pulseNodes = new Map();
    const byId = new Map(all.map((c) => [c.id, c]));

    function selectIncident(id, withSound = false) {
      activeCyberId = id;
      const item = byId.get(id) || visible[0] || all[0];
      const pt = pts.find((p) => p.c.id === item.id) || pts[0];
      reticleLine.setAttribute("x1", pt.x.toFixed(1));
      reticleLine.setAttribute("x2", pt.x.toFixed(1));
      cyberActiveCode.textContent = `${item.id} · ${item.metric}`;

      pulseNodes.forEach((g, gid) => g.classList.toggle("active", gid === item.id));
      cyberList.querySelectorAll(".cyber-card").forEach((el) => el.classList.toggle("active", el.dataset.id === item.id));

      cyberInspector.innerHTML =
        `<div class="ci-head"><span class="mono-kicker">${esc(item.id)} // ${esc(item.date)}</span><span class="ci-cat">${esc(getCyberCatLabel(item.category))}</span></div>` +
        `<h3 class="ci-title">${esc(item.title)}</h3>` +
        `<div class="ci-actor-bar"><span><strong>${esc(item.metric)}</strong></span><span>${esc(item.actor)}</span></div>` +
        `<div class="cyber-blocks">` +
          `<div class="cyber-block is-real"><div class="cb-kicker">${esc(t("cyberColReal"))}</div><p class="cb-text">${esc(item.realWorld)}</p></div>` +
          `<div class="cyber-block is-scifi"><div class="cb-kicker">${esc(t("cyberColScifi"))}</div><p class="cb-text">${esc(item.scifiEcho)}</p></div>` +
          `<div class="cyber-block is-why"><div class="cb-kicker">${esc(t("cyberColWhy"))}</div><p class="cb-text">${esc(item.whyItMatters)}</p></div>` +
          `<div class="cyber-block is-defense"><div class="cb-kicker">${esc(t("cyberColDefense"))}</div><p class="cb-text">${esc(item.defense)}</p></div>` +
        `</div>` +
        `<div class="ci-actions">` +
          `<button type="button" class="mono-btn primary" data-open-doc="docs/11-cyber-wave-and-resistance-playbook.md">${esc(t("cyberOpenDossier"))}</button>` +
          (item.doc !== "docs/11-cyber-wave-and-resistance-playbook.md"
            ? `<button type="button" class="mono-btn subtle" data-open-doc="${esc(item.doc)}">${esc(t("dossierOpenVol"))} ${esc(DOC_MAP.get(item.doc)?.id || "")} ↗</button>`
            : "") +
        `</div>`;

      cyberInspector.querySelectorAll("[data-open-doc]").forEach((btn) => {
        btn.addEventListener("click", (ev) => navigateToDoc(ev.currentTarget.dataset.openDoc));
      });
      if (withSound) playTick("pulse");
    }

    pts.forEach(({ c, x, y }) => {
      const g = svgEl("g", {
        class: `cw-pulse-g${visibleIds.has(c.id) ? "" : " dimmed"}`,
        tabindex: "0",
        role: "button",
        "aria-label": `${c.id}: ${c.title}`,
      });
      g.appendChild(svgEl("circle", { cx: x, cy: y, r: 9, class: "cw-pulse-ring" }));
      g.appendChild(svgEl("circle", { cx: x, cy: y, r: 5.5, class: "cw-pulse-dot" }));
      const lbl = svgEl("text", { x, y: y - 14, "text-anchor": "middle", class: "cw-node-code" });
      lbl.textContent = c.id;
      g.appendChild(lbl);
      g.addEventListener("click", () => {
        if (!visibleIds.has(c.id)) {
          activeCyberCat = "All";
          activeCyberId = c.id;
          buildCyberWaveSection();
          playTick("pulse");
          return;
        }
        selectIncident(c.id, true);
      });
      g.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); selectIncident(c.id, true); }
      });
      cyberWaveSvg.appendChild(g);
      pulseNodes.set(c.id, g);
    });

    cyberList.innerHTML = "";
    visible.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cyber-card";
      btn.dataset.id = c.id;
      btn.innerHTML =
        `<div class="cc-top"><span class="cc-id">${esc(c.id)} · ${esc(c.date)}</span><span class="cc-metric">${esc(c.metric)}</span></div>` +
        `<div class="cc-title">${esc(c.title)}</div>` +
        `<div class="cc-meta">${esc(c.actor)} · ${esc(getCyberCatLabel(c.category))}</div>`;
      btn.addEventListener("click", () => selectIncident(c.id, true));
      cyberList.appendChild(btn);
    });

    selectIncident(activeCyberId, false);
  }
  cyberFilters.querySelectorAll(".ftab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeCyberCat = tab.dataset.cat;
      buildCyberWaveSection();
    });
  });

  // Oracle Folio
  function buildOracleFolio() {
    const deck = getProphecies();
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
    oracleFilters.querySelectorAll(".ftab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.reg === activeOracleReg);
    });
    draw(activeOracleReg);
  }
  oracleFilters.querySelectorAll(".ftab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeOracleReg = tab.dataset.reg;
      buildOracleFolio();
    });
  });

  // Polar Coupling Radar
  function buildCouplingRadar() {
    const domains = getDomains();
    if (!domains.length) return;
    const cx = 280, cy = 280, maxR = 198;
    const tierNames = ["I", "II", "III", "IV", "V", "VI"];
    const coords = new Map();
    domains.forEach((d) => {
      const rad = (d.angleDeg * Math.PI) / 180;
      const r = (d.tierNum / 6) * maxR;
      coords.set(d.id, {
        x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad),
        lx: cx + (maxR + 34) * Math.cos(rad), ly: cy + (maxR + 34) * Math.sin(rad),
        ax: cx + maxR * Math.cos(rad), ay: cy + maxR * Math.sin(rad),
        anchor: Math.cos(rad) > 0.25 ? "start" : Math.cos(rad) < -0.25 ? "end" : "middle",
      });
    });

    radarSvg.innerHTML = "";
    for (let i = 1; i <= 6; i += 1) {
      const r = (i / 6) * maxR;
      radarSvg.appendChild(svgEl("circle", { cx, cy, r, class: "radar-ring" }));
      const lbl = svgEl("text", { x: cx + 6, y: cy - r + 11, class: "radar-ring-lbl" });
      lbl.textContent = `STAGE ${tierNames[i - 1]}`;
      radarSvg.appendChild(lbl);
    }
    domains.forEach((d) => {
      const c = coords.get(d.id);
      radarSvg.appendChild(svgEl("line", { x1: cx, y1: cy, x2: c.ax, y2: c.ay, class: "radar-axis" }));
    });
    radarSvg.appendChild(svgEl("circle", { cx, cy, r: 3, fill: "var(--ink-dim)" }));

    const arcGroup = svgEl("g");
    const arcs = [];
    for (let i = 0; i < domains.length; i += 1) {
      for (let j = i + 1; j < domains.length; j += 1) {
        const a = domains[i], b = domains[j];
        const ca = coords.get(a.id), cb = coords.get(b.id);
        const mx = (ca.x + cb.x) / 2, my = (ca.y + cb.y) / 2;
        const path = svgEl("path", { d: `M ${ca.x.toFixed(1)} ${ca.y.toFixed(1)} Q ${(mx + (cx - mx) * 0.42).toFixed(1)} ${(my + (cy - my) * 0.42).toFixed(1)} ${cb.x.toFixed(1)} ${cb.y.toFixed(1)}`, class: "radar-arc" });
        arcGroup.appendChild(path);
        arcs.push({ el: path, a: a.id, b: b.id });
      }
    }
    radarSvg.appendChild(arcGroup);

    const nodeGroups = new Map();
    const byId = new Map(domains.map((d) => [d.id, d]));

    function selectDomain(id) {
      activeDomainId = id;
      const d = byId.get(id) || domains[0];
      radarActiveCode.textContent = `${d.id} · ${d.name.toUpperCase()}`;
      nodeGroups.forEach((g, nid) => g.classList.toggle("active", nid === d.id));
      arcs.forEach((arc) => arc.el.classList.toggle("hot", arc.a === d.id || arc.b === d.id));

      const rows = Object.entries(d.couplings).map(([tid, desc]) => {
        const td = byId.get(tid);
        return `<div class="dd-c-row"><span class="dd-c-target">→ ${esc(tid)} ${esc(td ? td.name : "")}</span><span class="dd-c-desc">${esc(desc)}</span></div>`;
      }).join("");

      domainDossier.innerHTML =
        `<div class="dd-top"><span class="mono-kicker">CH. ${esc(d.id)} // DEC 2026</span><span class="dd-tier">${esc(d.tierLabel)}</span></div>` +
        `<h3 class="dd-title">${esc(d.fullName)}</h3>` +
        `<div class="dd-gauge-row"><div class="dd-gauge"><div class="dd-gauge-fill" style="width:${d.gauge}%"></div></div><span class="dd-gauge-num">${d.gauge}/100</span></div>` +
        `<p class="dd-flash">${esc(d.flashpoint)}</p>` +
        `<div class="dd-mirror">${esc(d.mirror)}</div>` +
        `<div class="mono-kicker dd-couplings-lbl">${esc(t("dossierCouplingsLbl"))}</div>` +
        `<div class="dd-couplings">${rows}</div>` +
        `<button type="button" class="mono-btn primary dd-cta" data-open-doc="${esc(d.doc)}">${esc(t("dossierOpenVol"))} ${esc(d.id)} ↗</button>`;
      domainDossier.querySelector("[data-open-doc]").addEventListener("click", (ev) => navigateToDoc(ev.currentTarget.dataset.openDoc));
    }

    domains.forEach((d) => {
      const c = coords.get(d.id);
      const g = svgEl("g", { class: "radar-node-g", tabindex: "0", role: "button", "aria-label": d.fullName });
      g.appendChild(svgEl("circle", { cx: c.x, cy: c.y, r: 22, class: "radar-node-halo" }));
      g.appendChild(svgEl("circle", { cx: c.x, cy: c.y, r: 7, class: "radar-node-dot" }));
      const txt = svgEl("text", { x: c.lx, y: c.ly + 4, "text-anchor": c.anchor, class: "radar-node-txt" });
      txt.textContent = `${d.id} ${d.name}`;
      g.appendChild(txt);
      g.addEventListener("click", () => { playTick("pulse"); selectDomain(d.id); });
      g.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); playTick("pulse"); selectDomain(d.id); } });
      radarSvg.appendChild(g);
      nodeGroups.set(d.id, g);
    });

    selectDomain(activeDomainId);
  }

  // Six-Tier Spectrum Strip
  function buildTierStrip() {
    const tiers = getTiers();
    if (!tiers.length) return;
    function renderPanel(idx) {
      const ti = tiers[idx];
      tierPanel.innerHTML =
        `<div class="tp-main"><h3>${esc(ti.label)}</h3><p>${esc(ti.summary)}</p><button type="button" class="tp-link" data-open-doc="${esc(ti.doc)}">${esc(t("tierInspect"))}</button></div>` +
        `<div><div class="tp-col-k">${esc(t("tierColA"))}</div><div class="tp-col-v">${esc(ti.realWorld)}</div></div>` +
        `<div><div class="tp-col-k">${esc(t("tierColB"))}</div><div class="tp-col-v">${esc(ti.literary)}</div></div>` +
        `<div><div class="tp-col-k">${esc(t("tierColC"))}</div><div class="tp-col-v">${esc(ti.failureMode)}</div></div>`;
      tierPanel.querySelector("[data-open-doc]").addEventListener("click", (ev) => navigateToDoc(ev.currentTarget.dataset.openDoc));
    }
    tierStrip.innerHTML = "";
    tiers.forEach((ti, idx) => {
      const short = ti.label.split("—")[1]?.trim() || ti.label;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `tier-cell${idx === activeTierIdx ? " active" : ""}`;
      btn.innerHTML = `<span class="tc-num">${esc(ti.num)}</span><span class="tc-name">${esc(short)}</span><span class="tc-status">${esc(ti.status)}</span>`;
      btn.addEventListener("click", () => {
        activeTierIdx = idx;
        tierStrip.querySelectorAll(".tier-cell").forEach((c, i) => c.classList.toggle("active", i === idx));
        renderPanel(idx);
      });
      tierStrip.appendChild(btn);
    });
    renderPanel(activeTierIdx);
  }

  // Reality Ledger
  function buildRealityLedger() {
    const cards = getReality();
    const stCls = {
      "Materialized Today": "st-mat",
      "Active / Incipient": "st-inc",
      "Structurally Inverted": "st-inv",
      "Still Speculative": "st-spec",
    };
    realityFilters.querySelectorAll(".ftab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.filter === activeRealityFilter);
    });
    realityLedger.innerHTML = "";
    const list = activeRealityFilter === "All" ? cards : cards.filter((c) => c.status === activeRealityFilter);
    for (const c of list) {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "ledger-row";
      row.innerHTML =
        `<div><span class="lr-trope">${esc(c.trope)}</span><span class="lr-origin">${esc(c.origin)}</span></div>` +
        `<span class="lr-status ${stCls[c.status] || "st-inv"}">${esc(getStatusLabel(c.status))}</span>` +
        `<div class="lr-evidence">${esc(c.evidence)}</div>`;
      row.addEventListener("click", () => navigateToDoc(c.doc));
      realityLedger.appendChild(row);
    }
  }
  realityFilters.querySelectorAll(".ftab").forEach((tab) => {
    tab.addEventListener("click", () => { activeRealityFilter = tab.dataset.filter; buildRealityLedger(); });
  });

  // Archive Index
  function buildArchiveIndex() {
    const bundle = window.__ENCYCLOPEDIA_DOCS__ || {};
    archiveIndex.innerHTML = "";
    for (const base of BASE_DOCS) {
      const doc = getDocInfo(base.path);
      const raw = bundle[doc.path] || "";
      const words = raw ? (raw.match(/\b[\p{L}\p{N}]+\b/gu) || []).length : 0;
      const diagrams = raw ? (raw.match(/```mermaid/g) || []).length : 0;
      const row = document.createElement("button");
      row.type = "button";
      row.className = "arch-row";
      row.innerHTML =
        `<span class="arch-num">${esc(doc.id)}</span>` +
        `<div><span class="arch-title">${esc(doc.shortLabel)}</span><span class="arch-group">${esc(getGroupLabel(doc.group))}${doc.badge ? ` · ${esc(doc.badge)}` : ""}</span></div>` +
        `<span class="arch-desc">${esc(doc.desc)}</span>` +
        `<span class="arch-meta">${words ? `${words.toLocaleString()} w · ${diagrams} d` : "—"}</span>` +
        `<span class="arch-arrow" aria-hidden="true">${currentLang === "ar" ? "←" : "→"}</span>`;
      row.addEventListener("click", () => navigateToDoc(doc.path));
      archiveIndex.appendChild(row);
    }
  }

  // Command Palette
  function openCmdPalette() { cmdPalette.classList.remove("hidden"); cmdInput.value = ""; renderCmdResults(""); setTimeout(() => cmdInput.focus(), 10); }
  function closeCmdPalette() { cmdPalette.classList.add("hidden"); }

  function renderCmdResults(query) {
    const q = query.trim();
    cmdItems = [];
    cmdSelectedIdx = 0;
    const frag = document.createDocumentFragment();
    if (q.length < 2) {
      const lbl = document.createElement("div");
      lbl.className = "cmd-section-lbl";
      lbl.textContent = t("cmdQuickHeader");
      frag.appendChild(lbl);
      cmdItems.push(
        { title: t("cmdReturnCover"), meta: "VIEW", run: () => navigateToHome("cover-section") },
        { title: t("navCyber"), meta: "LIVE", run: () => navigateToHome("cyberwave-section") },
        { title: t("cmdToggleTheme"), meta: "THEME", run: () => toggleTheme() },
        ...BASE_DOCS.map((b) => {
          const d = getDocInfo(b.path);
          return { title: `${d.id} · ${d.shortLabel}`, meta: d.badge || "DOC", snip: d.desc, run: () => navigateToDoc(d.path) };
        })
      );
      cmdCount.textContent = t("cmdIndexed");
    } else {
      const bundle = window.__ENCYCLOPEDIA_DOCS__ || {};
      const lowerQ = q.toLowerCase();
      const hits = [];
      for (const b of BASE_DOCS) {
        const d = getDocInfo(b.path);
        const raw = bundle[b.path] || "";
        const lower = raw.toLowerCase();
        let count = 0, idx = 0, first = -1;
        while ((idx = lower.indexOf(lowerQ, idx)) !== -1) { if (first === -1) first = idx; count += 1; idx += lowerQ.length; }
        if (d.title.toLowerCase().includes(lowerQ) || d.shortLabel.toLowerCase().includes(lowerQ) || d.desc.toLowerCase().includes(lowerQ)) count += 2;
        if (count === 0) continue;
        let snip = esc(d.desc);
        if (first !== -1) {
          const s = Math.max(0, first - 44), e = Math.min(raw.length, first + q.length + 100);
          const slice = raw.slice(s, e).replace(/[#*`>|]/g, " ").replace(/\s+/g, " ").trim();
          const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "ig");
          snip = (s > 0 ? "…" : "") + esc(slice).replace(re, (m) => `<mark>${m}</mark>`) + (e < raw.length ? "…" : "");
        }
        hits.push({ d, count, snip });
      }
      hits.sort((a, b) => b.count - a.count);
      const lbl = document.createElement("div");
      lbl.className = "cmd-section-lbl";
      lbl.textContent = hits.length ? `${hits.length} ${t("cmdMatching")}` : `${t("cmdNoMatch")} "${q}"`;
      frag.appendChild(lbl);
      hits.forEach((h) => cmdItems.push({ title: `${h.d.id} · ${h.d.shortLabel}`, meta: `${h.count}`, snip: h.snip, isHtml: true, run: () => navigateToDoc(h.d.path) }));
      cmdCount.textContent = `${hits.length}`;
    }
    cmdItems.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cmd-item${idx === 0 ? " selected" : ""}`;
      btn.innerHTML = `<div class="cmd-item-top"><span class="cmd-item-title">${esc(item.title)}</span><span class="cmd-item-meta">${esc(item.meta)}</span></div>${item.snip ? `<div class="cmd-item-snip">${item.isHtml ? item.snip : esc(item.snip)}</div>` : ""}`;
      btn.addEventListener("click", () => { item.run(); closeCmdPalette(); });
      frag.appendChild(btn);
    });
    cmdResults.innerHTML = "";
    cmdResults.appendChild(frag);
  }
  function moveCmdSelection(delta) {
    if (!cmdItems.length) return;
    cmdSelectedIdx = (cmdSelectedIdx + delta + cmdItems.length) % cmdItems.length;
    cmdResults.querySelectorAll(".cmd-item").forEach((el, i) => {
      el.classList.toggle("selected", i === cmdSelectedIdx);
      if (i === cmdSelectedIdx) el.scrollIntoView({ block: "nearest" });
    });
  }

  // Reader + Static CI/CD + On-the-Fly Live Translation
  async function loadEnglishMarkdown(docPath) {
    const bundle = window.__ENCYCLOPEDIA_DOCS__ || {};
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      try {
        const res = await fetch(`./${docPath}`, { cache: "no-cache" });
        if (res.ok) return await res.text();
      } catch { /* fallback */ }
    }
    if (Object.prototype.hasOwnProperty.call(bundle, docPath)) return bundle[docPath];
    throw new Error(`Could not load ${docPath}`);
  }

  function fallbackParse(md) {
    return esc(md).replace(/```(\w+)?\n([\s\S]*?)```/g, (_, l, c) => `<pre><code class="language-${l || ""}">${c}</code></pre>`).split(/\n{2,}/).map((b) => (b.startsWith("<pre>") ? b : b.startsWith("# ") ? `<h1>${b.slice(2)}</h1>` : `<p>${b.replace(/\n/g, " ")}</p>`)).join("\n");
  }

  function enhanceReaderDom(docPath) {
    docContent.querySelectorAll("table").forEach((tbl) => {
      if (tbl.parentElement?.classList.contains("table-wrap")) return;
      const w = document.createElement("div");
      w.className = "table-wrap";
      tbl.parentNode.insertBefore(w, tbl);
      w.appendChild(tbl);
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
    docContent.querySelectorAll("pre").forEach((pre) => {
      const code = pre.querySelector("code");
      if (code && code.classList.contains("language-mermaid")) return;
      if (pre.parentElement?.classList.contains("code-wrap")) return;
      const wrap = document.createElement("div");
      wrap.className = "code-wrap";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "code-copy-btn";
      btn.textContent = t("copyCode");
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(pre.textContent || "");
          showToast(t("codeCopied"));
        } catch { /* ignore */ }
      });
      pre.parentNode.insertBefore(wrap, pre);
      wrap.append(btn, pre);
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
    if (!entry?.svg) return;
    const blob = new Blob([entry.svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${entry.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "diagram"}.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(t("svgDownloaded"));
  }

  function extractMermaidCards() {
    currentDiagrams = [];
    let i = 0;
    docContent.querySelectorAll("pre > code.language-mermaid").forEach((codeEl) => {
      i += 1;
      const raw = codeEl.textContent;
      const firstLine = (raw.trim().split(/\r?\n/)[0] || "diagram").trim();
      const card = document.createElement("figure");
      card.className = "mermaid-card";
      const header = document.createElement("div");
      header.className = "mermaid-card-header";
      const lbl = document.createElement("span");
      lbl.className = "mermaid-card-label";
      lbl.textContent = `Diagram ${i} — ${firstLine}`;
      const actions = document.createElement("div");
      actions.className = "mermaid-card-actions";
      const dlBtn = document.createElement("button");
      dlBtn.type = "button"; dlBtn.className = "mermaid-zoom-btn"; dlBtn.textContent = t("svgExport");
      const zBtn = document.createElement("button");
      zBtn.type = "button"; zBtn.className = "mermaid-zoom-btn"; zBtn.textContent = t("inspectPan");
      actions.append(dlBtn, zBtn);
      header.append(lbl, actions);
      const container = document.createElement("div");
      container.className = "mermaid-container";
      container.textContent = "Rendering…";
      card.append(header, container);
      codeEl.parentElement.replaceWith(card);
      const entry = { index: i, title: `${DOC_MAP.get(currentPath)?.id || "DOC"} · Diagram ${i} (${firstLine})`, source: raw, container, svg: "" };
      dlBtn.addEventListener("click", () => downloadSvg(entry));
      zBtn.addEventListener("click", () => openLightbox(entry));
      currentDiagrams.push(entry);
    });
  }

  async function loadMermaid() {
    if (!mermaidLibPromise) mermaidLibPromise = import("https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs").then((m) => m.default || m);
    return mermaidLibPromise;
  }

  async function renderMermaidDiagrams(diagrams, themeMode) {
    if (!diagrams.length) return;
    let mermaid;
    try { mermaid = await loadMermaid(); } catch {
      diagrams.forEach((d) => { const pre = document.createElement("pre"); pre.className = "mermaid-fallback"; pre.textContent = d.source; d.container.innerHTML = ""; d.container.appendChild(pre); });
      return;
    }
    const mode = themeMode || document.documentElement.getAttribute("data-theme") || "dark";
    mermaid.initialize({ startOnLoad: false, securityLevel: "loose", theme: mode === "light" ? "neutral" : "dark", fontFamily: '"IBM Plex Mono", "Inter", system-ui, sans-serif', flowchart: { htmlLabels: false, useMaxWidth: true, curve: "basis" }, sequence: { useMaxWidth: true } });
    for (const d of diagrams) {
      if (!document.body.contains(d.container)) continue;
      mermaidCounter += 1;
      try { const { svg } = await mermaid.render(`mmd-${mermaidCounter}-${d.index}`, d.source); d.svg = svg; d.container.innerHTML = svg; }
      catch (err) { d.svg = ""; const pre = document.createElement("pre"); pre.className = "mermaid-fallback"; pre.textContent = `Fallback (${err?.message || "parse"}):\n\n${d.source}`; d.container.innerHTML = ""; d.container.appendChild(pre); }
    }
  }

  function buildToc() {
    if (tocObserver) { tocObserver.disconnect(); tocObserver = null; }
    tocList.innerHTML = "";
    const heads = docContent.querySelectorAll("h2, h3");
    if (!heads.length) {
      tocList.innerHTML = `<div style="font-size:11px;color:var(--ink-dim);padding:6px 10px;">${esc(t("noSubheadings"))}</div>`;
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
    tocObserver = new IntersectionObserver((entries) => {
      const vis = entries.filter((e) => e.isIntersecting);
      if (!vis.length) return;
      const fid = vis[0].target.id;
      links.forEach((x) => x.link.classList.toggle("active", x.id === fid));
    }, { rootMargin: "-80px 0px -70% 0px", threshold: 0.05 });
    links.forEach((x) => tocObserver.observe(x.el));
  }

  function updatePagerAndBanner(md) {
    const doc = getDocInfo(currentPath);
    const words = (md.match(/\b[\p{L}\p{N}]+\b/gu) || []).length;
    const mins = Math.max(1, Math.round(words / 230));
    monographImg.src = (DATA.PLATES && DATA.PLATES[currentPath]) || "./web/assets/hero-monolith.jpg";
    monoVolTag.textContent = doc.id === "IDX" ? getGroupLabel("Portal & Reference") : `${doc.id} // ${getGroupLabel(doc.group)}`;
    monoTitle.textContent = doc.shortLabel;
    if (doc.badge) { monoVolBadge.textContent = doc.badge; monoVolBadge.classList.remove("hidden"); } else monoVolBadge.classList.add("hidden");
    monoMeta.innerHTML = `<span>${words.toLocaleString()} ${esc(t("wordsLbl"))}</span><span>~${mins} ${esc(t("minReadLbl"))}</span><span>${currentDiagrams.length} ${esc(t("diagramsLbl"))}</span><span>${esc(doc.path)}</span>`;
    readerPrevBtn.textContent = t("prev");
    readerNextBtn.textContent = t("next");

    const idx = ORDER.indexOf(currentPath);
    const prev = idx > 0 ? ORDER[idx - 1] : null;
    const next = idx < ORDER.length - 1 ? ORDER[idx + 1] : null;
    readerPrevBtn.disabled = !prev;
    readerNextBtn.disabled = !next;
    readerPrevBtn.onclick = prev ? () => navigateToDoc(prev) : null;
    readerNextBtn.onclick = next ? () => navigateToDoc(next) : null;

    docPager.innerHTML = "";
    if (prev) {
      const p = getDocInfo(prev);
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "pager-card prev";
      btn.innerHTML = `<span class="pager-dir">${esc(t("prev"))}</span><span class="pager-name">${esc(p.id === "IDX" ? p.shortLabel : `${p.id} — ${p.shortLabel}`)}</span>`;
      btn.addEventListener("click", () => navigateToDoc(prev));
      docPager.appendChild(btn);
    } else docPager.appendChild(document.createElement("div"));

    if (next) {
      const n = getDocInfo(next);
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "pager-card next";
      btn.innerHTML = `<span class="pager-dir">${esc(t("next"))}</span><span class="pager-name">${esc(n.id === "IDX" ? n.shortLabel : `${n.id} — ${n.shortLabel}`)}</span>`;
      btn.addEventListener("click", () => navigateToDoc(next));
      docPager.appendChild(btn);
    }
    document.title = `${doc.shortLabel} — ${t("brand")}`;
  }

  function abortActiveTranslation() {
    if (activeTrAbort) {
      activeTrAbort.abort();
      activeTrAbort = null;
    }
  }

  function showHome() {
    abortActiveTranslation();
    activeMode = "home";
    homeView.classList.remove("hidden");
    readerView.classList.add("hidden");
    readerView.classList.remove("zen");
    toggleZenBtn.classList.remove("active");
    siteNav.querySelectorAll(".snav-link").forEach((b) => b.classList.toggle("active", b.dataset.jump === "clock"));
    document.title = `${t("brand")} — ${t("navClock")}`;
    syncDrawerActive();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  async function showDoc(docPath) {
    abortActiveTranslation();
    activeMode = "doc";
    currentPath = DOC_MAP.has(docPath) ? docPath : "README.md";
    homeView.classList.add("hidden");
    readerView.classList.remove("hidden");
    siteNav.querySelectorAll(".snav-link").forEach((b) => b.classList.remove("active"));
    syncDrawerActive();
    docContent.innerHTML = `<div class="loading-state">Loading ${esc(currentPath)}…</div>`;
    trStatusBar.classList.add("hidden");
    window.scrollTo({ top: 0, behavior: "auto" });

    try {
      const tr = window.__LIVE_TRANSLATOR__;
      let md = null;
      let usedStaticTranslation = false;

      if (currentLang !== "en" && !showOriginalEn && tr && tr.loadStaticDoc) {
        md = await tr.loadStaticDoc(currentPath, currentLang);
        if (md) usedStaticTranslation = true;
      }
      if (!md) {
        md = await loadEnglishMarkdown(currentPath);
      }

      docContent.innerHTML = window.marked?.parse ? window.marked.parse(md, { gfm: true, breaks: false }) : fallbackParse(md);
      enhanceReaderDom(currentPath);
      extractMermaidCards();
      buildToc();
      updatePagerAndBanner(md);
      await renderMermaidDiagrams(currentDiagrams);

      if (currentLang === "en") {
        trStatusBar.classList.add("hidden");
        return;
      }

      trStatusBar.classList.remove("hidden");
      trToggleBtn.classList.remove("hidden");
      trToggleBtn.textContent = showOriginalEn ? t("showTranslated") : t("showOriginal");

      if (showOriginalEn) {
        trMsg.textContent = "Original English";
        trProgressFill.style.width = "100%";
        return;
      }

      if (usedStaticTranslation) {
        trMsg.textContent = `${t("translatedStatic")} (${currentLang.toUpperCase()})`;
        trProgressFill.style.width = "100%";
        return;
      }

      if (tr && tr.translateDom) {
        const controller = new AbortController();
        activeTrAbort = controller;
        trMsg.textContent = t("translatingBanner");
        trProgressFill.style.width = "4%";

        const res = await tr.translateDom(docContent, currentLang, {
          signal: controller.signal,
          onProgress: (done, total) => {
            if (controller.signal.aborted) return;
            const pct = total > 0 ? Math.round((done / total) * 100) : 100;
            trProgressFill.style.width = `${pct}%`;
            trMsg.textContent = `${t("translatingBanner")} ${pct}% (${done}/${total})`;
          },
        });
        if (!controller.signal.aborted) {
          trProgressFill.style.width = "100%";
          trMsg.textContent = res.failed > 0 ? t("translateFailed") : `${t("translatedLive")} (${currentLang.toUpperCase()})`;
          buildToc();
        }
      }
    } catch (err) {
      docContent.innerHTML = `<div class="loading-state">Failed to load: ${esc(err.message)}</div>`;
    }
  }

  trToggleBtn.addEventListener("click", () => {
    showOriginalEn = !showOriginalEn;
    showDoc(currentPath);
  });

  function navigateToHome(sectionId) {
    if (window.location.hash !== "#home") window.location.hash = "#home";
    else showHome();
    if (sectionId) {
      setTimeout(() => { const el = document.getElementById(sectionId); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 40);
    }
  }
  function navigateToDoc(docPath) {
    showOriginalEn = false;
    const target = `#doc=${encodeURIComponent(docPath)}`;
    if (window.location.hash !== target) window.location.hash = target;
    else showDoc(docPath);
  }

  // Lightbox Pan & Zoom
  function updateLbTransform() { lightboxCanvas.style.transform = `translate(${lbX}px, ${lbY}px) scale(${lbScale})`; lbZoomLabel.textContent = `${Math.round(lbScale * 100)}%`; }
  function openLightbox(entry) {
    activeLightboxEntry = entry;
    lightboxTitle.textContent = entry.title;
    lbScale = 1; lbX = 0; lbY = 0;
    updateLbTransform();
    lbDownload.classList.toggle("hidden", !entry.svg);
    if (entry.svg) lightboxCanvas.innerHTML = entry.svg;
    else { const pre = document.createElement("pre"); pre.className = "mermaid-fallback"; pre.textContent = entry.source; lightboxCanvas.innerHTML = ""; lightboxCanvas.appendChild(pre); }
    lightbox.classList.remove("hidden");
  }
  function closeLightbox() { lightbox.classList.add("hidden"); lightboxCanvas.innerHTML = ""; activeLightboxEntry = null; }
  lightboxStage.addEventListener("pointerdown", (ev) => { lbDragging = true; lbStartX = ev.clientX - lbX; lbStartY = ev.clientY - lbY; lightboxStage.classList.add("dragging"); lightboxStage.setPointerCapture(ev.pointerId); });
  lightboxStage.addEventListener("pointermove", (ev) => { if (!lbDragging) return; lbX = ev.clientX - lbStartX; lbY = ev.clientY - lbStartY; updateLbTransform(); });
  const endDrag = () => { lbDragging = false; lightboxStage.classList.remove("dragging"); };
  lightboxStage.addEventListener("pointerup", endDrag);
  lightboxStage.addEventListener("pointercancel", endDrag);
  lightboxStage.addEventListener("wheel", (ev) => { ev.preventDefault(); lbScale = Math.min(4, Math.max(0.4, Math.round((lbScale + (ev.deltaY < 0 ? 0.15 : -0.15)) * 100) / 100)); updateLbTransform(); }, { passive: false });

  // Scroll Reveal & Active Nav Spy
  function initScrollChoreography() {
    const bands = document.querySelectorAll(".reveal-band");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || typeof IntersectionObserver === "undefined") {
      bands.forEach((b) => b.classList.add("is-visible"));
    } else {
      const revealObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -60px 0px", threshold: 0.06 });
      bands.forEach((b) => revealObs.observe(b));
    }

    const sectionNavMap = [
      { id: "cover-section", nav: "clock" },
      { id: "cyberwave-section", nav: "cyberwave" },
      { id: "oracle-section", nav: "oracle" },
      { id: "atlas-section", nav: "atlas" },
      { id: "reality-section", nav: "reality" },
      { id: "archive-section", nav: "archive" },
    ];
    if (typeof IntersectionObserver !== "undefined") {
      const navObs = new IntersectionObserver((entries) => {
        if (activeMode !== "home") return;
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (!vis.length) return;
        const match = sectionNavMap.find((s) => s.id === vis[0].target.id);
        if (match) {
          siteNav.querySelectorAll(".snav-link").forEach((b) => b.classList.toggle("active", b.dataset.jump === match.nav));
        }
      }, { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 });
      sectionNavMap.forEach((s) => {
        const el = document.getElementById(s.id);
        if (el) navObs.observe(el);
      });
    }
  }

  // Events
  langBtn.addEventListener("click", (ev) => {
    ev.stopPropagation();
    const isHidden = langMenu.classList.toggle("hidden");
    langBtn.setAttribute("aria-expanded", String(!isHidden));
  });
  langMenu.querySelectorAll(".lang-opt").forEach((opt) => {
    opt.addEventListener("click", () => setLanguage(opt.dataset.lang));
  });
  document.addEventListener("click", (ev) => {
    if (!langMenu.contains(ev.target) && ev.target !== langBtn) {
      langMenu.classList.add("hidden");
      langBtn.setAttribute("aria-expanded", "false");
    }
  });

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
    try { await navigator.clipboard.writeText(window.location.href); showToast(t("linkCopied")); } catch { showToast("Copy URL from address bar"); }
  });
  toggleTocBtn.addEventListener("click", () => readerGrid.classList.toggle("toc-hidden"));
  toggleZenBtn.addEventListener("click", () => {
    const on = readerView.classList.toggle("zen");
    toggleZenBtn.classList.toggle("active", on);
    showToast(on ? t("focusOn") : t("focusOff"));
  });
  backTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  lbDownload.addEventListener("click", () => downloadSvg(activeLightboxEntry));
  lbZoomIn.addEventListener("click", () => { lbScale = Math.min(4, lbScale + 0.25); updateLbTransform(); });
  lbZoomOut.addEventListener("click", () => { lbScale = Math.max(0.4, lbScale - 0.25); updateLbTransform(); });
  lbZoomReset.addEventListener("click", () => { lbScale = 1; lbX = 0; lbY = 0; updateLbTransform(); });
  lbClose.addEventListener("click", closeLightbox);

  document.querySelectorAll("[data-jump]").forEach((el) => {
    el.addEventListener("click", () => {
      const target = el.dataset.jump;
      const map = { clock: "cover-section", cyberwave: "cyberwave-section", oracle: "oracle-section", atlas: "atlas-section", reality: "reality-section", archive: "archive-section" };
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
    backTopBtn.classList.toggle("hidden", window.scrollY < 560);
  }, { passive: true });

  document.addEventListener("keydown", (ev) => {
    const inInput = ["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName);
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === "k") { ev.preventDefault(); if (cmdPalette.classList.contains("hidden")) openCmdPalette(); else closeCmdPalette(); }
    else if (ev.key === "/" && !inInput && !ev.ctrlKey && !ev.metaKey) { ev.preventDefault(); openCmdPalette(); }
    else if (ev.key === "Escape") {
      langMenu.classList.add("hidden");
      if (!lightbox.classList.contains("hidden")) closeLightbox();
      else if (!cmdPalette.classList.contains("hidden")) closeCmdPalette();
      else if (drawer.classList.contains("open")) closeDrawer();
      else if (readerView.classList.contains("zen")) { readerView.classList.remove("zen"); toggleZenBtn.classList.remove("active"); }
    } else if ((ev.key === "z" || ev.key === "Z") && !inInput && !ev.ctrlKey && !ev.metaKey && !ev.altKey && activeMode === "doc") {
      const on = readerView.classList.toggle("zen");
      toggleZenBtn.classList.toggle("active", on);
      showToast(on ? t("focusOn") : t("focusOff"));
    } else if (!inInput && activeMode === "home" && window.scrollY < window.innerHeight * 0.8 && (ev.key === "ArrowLeft" || ev.key === "ArrowRight")) {
      const nodes = getDoomsdayNodes();
      if (!nodes.length || !selectEraFn) return;
      stopSweep();
      const delta = ev.key === "ArrowRight" ? 1 : -1;
      selectEraFn((activeEraIdx + delta + nodes.length) % nodes.length, { sound: true });
    }
  });

  window.addEventListener("hashchange", () => {
    const r = parseRoute();
    if (r.mode === "home") showHome();
    else showDoc(r.path);
  });

  // Boot
  initPrefs();
  applyStaticUiStrings();
  buildDrawer();
  buildDispatchStrip();
  buildDoomsdayDial();
  buildCyberWaveSection();
  buildOracleFolio();
  buildCouplingRadar();
  buildTierStrip();
  buildRealityLedger();
  buildArchiveIndex();
  initScrollChoreography();

  const initial = parseRoute();
  if (initial.mode === "home") showHome();
  else showDoc(initial.path);
})();
