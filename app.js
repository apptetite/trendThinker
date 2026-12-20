const SIGNALS = [
  {
    id: "agentic-procurement",
    title: "Autonomous B2B Procurement Agents",
    sector: "AI & Compute",
    horizon: "Now",
    velocity: 91,
    stage: "Breakout",
    summary:
      "Mid-market finance teams are replacing manual vendor quote chasing with policy-bound software agents that negotiate renewals.",
    drivers: [
      "Standardized APIs across ERP and invoicing suites",
      "CFO mandate to trim SaaS seat sprawl by 15–25%",
      "Audit-trail approvals built into agent workflows"
    ],
    implication:
      "Software vendors will increasingly pitch machine-readable pricing tables and procurement APIs alongside human sales decks."
  },
  {
    id: "local-inference-workstations",
    title: "Desk-Side Private Inference Clusters",
    sector: "AI & Compute",
    horizon: "6-18 Months",
    velocity: 84,
    stage: "Accelerating",
    summary:
      "Regulated design, legal, and R&D studios are buying compact unified-memory workstations to keep proprietary context off public clouds.",
    drivers: [
      "High-bandwidth unified memory hardware price drops",
      "Strict IP and client NDA restrictions on cloud prompts",
      "Quantized 30B–70B models hitting task-parity thresholds"
    ],
    implication:
      "Expect hybrid AI architectures where sensitive drafting runs locally while frontier synthesis routes to cloud endpoints."
  },
  {
    id: "offline-third-places",
    title: "Phone-Free Membership Third Places",
    sector: "Consumer Culture",
    horizon: "Now",
    velocity: 79,
    stage: "Emerging Mainstream",
    summary:
      "Urban cafes, listening rooms, and reading clubs are monetizing intentional offline presence via tiered memberships and lockbox check-ins.",
    drivers: [
      "Screen fatigue and algorithmic feed burnout among Gen Z & Millennials",
      "Hospitality operators seeking predictable recurring revenue",
      "Higher dwell quality boosting food and beverage margins"
    ],
    implication:
      "Physical venues that design for distraction-free social rituals command pricing power over traditional coffee shops."
  },
  {
    id: "micro-seasonal-drops",
    title: "Pre-Order Micro-Batch Manufacturing",
    sector: "Work & Commerce",
    horizon: "6-18 Months",
    velocity: 74,
    stage: "Accelerating",
    summary:
      "Independent apparel and hardware brands are shifting from speculative inventory to 72-hour demand-validated micro-runs.",
    drivers: [
      "Working capital discipline after years of overstock write-downs",
      "On-demand regional knitting, CNC, and cut-and-sew networks",
      "Creator-led communities willing to wait 3–4 weeks for limited specs"
    ],
    implication:
      "Supply-chain software that connects storefront pre-orders straight to factory slots will outperform legacy ERP forecasting."
  },
  {
    id: "grid-flexible-compute",
    title: "Tariff-Aware Flexible Load Data Centers",
    sector: "Climate & Grid",
    horizon: "2-5 Years",
    velocity: 88,
    stage: "Structural Shift",
    summary:
      "Batch training and synthetic data workloads are co-locating with curtailment-heavy wind and solar hubs to monetize negative power prices.",
    drivers: [
      "Grid interconnection queues stretching 4+ years in primary metros",
      "Utility demand-response rebates for sub-minute load shedding",
      "Interruptible training checkpoints becoming standard in ML pipelines"
    ],
    implication:
      "Energy arbitrage is becoming a core gross-margin lever for compute providers, not just a sustainability footnote."
  },
  {
    id: "thermal-battery-retrofit",
    title: "Industrial Heat-Battery Retrofits",
    sector: "Climate & Grid",
    horizon: "2-5 Years",
    velocity: 71,
    stage: "Early Adoption",
    summary:
      "Food, paper, and beverage plants are storing off-peak electricity as 1,000°C+ thermal bricks to displace natural gas boilers.",
    drivers: [
      "Volatility in regional gas forward curves",
      "Drop-in steam compatibility without redesigning factory lines",
      "Capex payback dropping below 4 years in high-renewable grids"
    ],
    implication:
      "Process-heat decarbonization is moving from pilot grants to straightforward CFO payback spreadsheets."
  }
];

function initNavigation() {
  const toggle = document.querySelector("[data-mobile-toggle]");
  const nav = document.querySelector("[data-nav-links]");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function initSignupForms() {
  document.querySelectorAll("[data-signup-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const feedback = form.parentElement.querySelector("[data-form-feedback]");
      if (!input || !feedback) return;

      const email = input.value.trim();
      if (!email || !email.includes("@")) {
        feedback.textContent = "Please enter a valid work or personal email address.";
        feedback.style.color = "var(--accent)";
        return;
      }

      feedback.textContent = `You're on the Sunday Signal list (${email}). First briefing arrives this Sunday.`;
      feedback.style.color = "var(--signal-green)";
      input.value = "";
    });
  });
}

function renderConsoleSector(sector) {
  const container = document.querySelector("[data-console-list]");
  if (!container) return;

  const items =
    sector === "All"
      ? SIGNALS.slice(0, 3)
      : SIGNALS.filter((item) => item.sector === sector).slice(0, 3);

  container.innerHTML = items
    .map(
      (item) => `
      <article class="signal-mini">
        <div class="signal-mini-top">
          <h3>${item.title}</h3>
          <span class="badge ${item.velocity >= 85 ? "badge-hot" : "badge-blue"}">
            ${item.velocity}/100
          </span>
        </div>
        <p>${item.summary}</p>
        <div class="velocity-bar" aria-label="Momentum score ${item.velocity} out of 100">
          <div class="velocity-fill" style="width: ${item.velocity}%"></div>
        </div>
      </article>
    `
    )
    .join("");
}

function initConsoleTabs() {
  const buttons = document.querySelectorAll("[data-sector-tab]");
  if (!buttons.length) return;

  renderConsoleSector("All");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderConsoleSector(btn.dataset.sectorTab);
    });
  });
}

function initPricingToggle() {
  const toggleButtons = document.querySelectorAll("[data-billing-btn]");
  const prices = document.querySelectorAll("[data-monthly][data-annual]");
  if (!toggleButtons.length || !prices.length) return;

  toggleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.billingBtn;
      toggleButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      prices.forEach((el) => {
        const value = mode === "annual" ? el.dataset.annual : el.dataset.monthly;
        el.innerHTML = `${value}<span>/mo</span>`;
      });
    });
  });
}

function initSignalsDirectory() {
  const grid = document.querySelector("[data-signals-grid]");
  if (!grid) return;

  const searchInput = document.querySelector("[data-signal-search]");
  const sectorChips = document.querySelectorAll("[data-filter-sector]");
  const horizonChips = document.querySelectorAll("[data-filter-horizon]");
  const countLabel = document.querySelector("[data-signal-count]");
  const modal = document.querySelector("[data-signal-modal]");
  const modalBody = document.querySelector("[data-modal-body]");
  const modalClose = document.querySelector("[data-modal-close]");

  let activeSector = "All";
  let activeHorizon = "All";
  let query = "";

  function openModal(signal) {
    if (!modal || !modalBody) return;
    modalBody.innerHTML = `
      <span class="eyebrow">${signal.sector} · ${signal.horizon}</span>
      <h2 class="section-title" style="font-size: 1.9rem; margin-bottom: 0.75rem;">${signal.title}</h2>
      <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:1rem;">
        <span class="badge badge-hot">Velocity ${signal.velocity}/100</span>
        <span class="badge badge-green">Stage: ${signal.stage}</span>
      </div>
      <p style="margin-top:0; color:var(--text-muted);">${signal.summary}</p>
      <h3 style="margin-top:1.35rem; font-size:1.05rem;">Primary Drivers</h3>
      <ul class="feature-list">
        ${signal.drivers.map((d) => `<li>${d}</li>`).join("")}
      </ul>
      <div class="signal-mini" style="margin-top:1rem;">
        <div class="console-title">Strategic Implication</div>
        <p>${signal.implication}</p>
      </div>
    `;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  function render() {
    const filtered = SIGNALS.filter((item) => {
      const matchesSector = activeSector === "All" || item.sector === activeSector;
      const matchesHorizon = activeHorizon === "All" || item.horizon === activeHorizon;
      const q = query.toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.sector.toLowerCase().includes(q);
      return matchesSector && matchesHorizon && matchesQuery;
    });

    if (countLabel) {
      countLabel.textContent = `Showing ${filtered.length} of ${SIGNALS.length} tracked signals`;
    }

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="card" style="grid-column: 1 / -1;">
          <h3>No matching signals</h3>
          <p>Try clearing your search keyword or switching sector and horizon filters.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (item) => `
        <article class="card signal-card" tabindex="0" data-signal-id="${item.id}">
          <div class="signal-mini-top">
            <span class="badge badge-neutral">${item.sector}</span>
            <span class="badge ${item.velocity >= 85 ? "badge-hot" : "badge-blue"}">
              ${item.velocity}/100
            </span>
          </div>
          <h3>${item.title}</h3>
          <p>${item.summary}</p>
          <div class="signal-meta">
            <span>Horizon: ${item.horizon}</span>
            <span>${item.stage} →</span>
          </div>
        </article>
      `
      )
      .join("");

    grid.querySelectorAll("[data-signal-id]").forEach((card) => {
      const item = SIGNALS.find((s) => s.id === card.dataset.signalId);
      if (!item) return;
      card.addEventListener("click", () => openModal(item));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(item);
        }
      });
    });
  }

  sectorChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      sectorChips.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      activeSector = chip.dataset.filterSector;
      render();
    });
  });

  horizonChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      horizonChips.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      activeHorizon = chip.dataset.filterHorizon;
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      query = e.target.value.trim();
      render();
    });
  }

  render();
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initSignupForms();
  initConsoleTabs();
  initPricingToggle();
  initSignalsDirectory();
  initAdTrendScanner();
});

const TREND_LOG_KEY = "trendthinker_ad_trend_log_v1";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function loadTrendLog() {
  try {
    const raw = localStorage.getItem(TREND_LOG_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveTrendLog(entries) {
  try {
    localStorage.setItem(TREND_LOG_KEY, JSON.stringify(entries.slice(0, 50)));
  } catch {}
}

function initAdTrendScanner() {
  const modal = document.querySelector("[data-ad-trends-modal]");
  const openBtn = document.querySelector("[data-open-ad-trends]");
  if (!modal || !openBtn) return;

  const closeBtn = modal.querySelector("[data-ad-trends-close]");
  const industrySelect = modal.querySelector("[data-trend-industry]");
  const typeSelect = modal.querySelector("[data-trend-type]");
  const scanBtn = modal.querySelector("[data-run-trend-scan]");
  const statusEl = modal.querySelector("[data-trend-status]");
  const platformChipsEl = modal.querySelector("[data-platform-chips]");
  const resultsEl = modal.querySelector("[data-trend-results]");
  const viewButtons = modal.querySelectorAll("[data-trend-view]");
  const platformsView = modal.querySelector("[data-trend-platforms-view]");
  const logView = modal.querySelector("[data-trend-log-view]");
  const logCountEl = modal.querySelector("[data-trend-log-count]");
  const logListEl = modal.querySelector("[data-trend-log-list]");
  const logDetailEl = modal.querySelector("[data-trend-log-detail]");
  const exportBtn = modal.querySelector("[data-export-trend-log]");
  const clearBtn = modal.querySelector("[data-clear-trend-log]");
  const launcherBadge = document.querySelector("[data-trend-log-badge]");

  let activePlatform = "All";
  let currentScan = null;
  let selectedLogId = null;

  function updateLogCounters() {
    const log = loadTrendLog();
    if (logCountEl) logCountEl.textContent = String(log.length);
    if (launcherBadge) {
      launcherBadge.textContent = log.length
        ? log.length + " scan" + (log.length === 1 ? "" : "s") + " logged across refreshes"
        : "Live social & video trend radar with history log";
    }
  }

  function renderPlatformChips(platforms) {
    if (!platformChipsEl) return;
    const names = ["All", ...platforms.map((p) => p.platform)];
    platformChipsEl.innerHTML = names
      .map((name) => '<button type="button" class="chip ' + (activePlatform === name ? "is-active" : "") + '" data-platform-chip="' + escapeHtml(name) + '">' + escapeHtml(name) + '</button>')
      .join("");
    platformChipsEl.querySelectorAll("[data-platform-chip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePlatform = btn.dataset.platformChip;
        if (currentScan) renderScanResults(currentScan);
      });
    });
  }

  function renderScanResults(data) {
    currentScan = data;
    if (!resultsEl) return;
    renderPlatformChips(data.platforms || []);
    const visible = (data.platforms || []).filter((p) => activePlatform === "All" || p.platform === activePlatform);
    const trendType = data.trendType || "All Types";

    resultsEl.innerHTML = visible.map((p) => {
      const showTopics = trendType === "All Types" || trendType === "Hot Topics";
      const showIdeas = trendType === "All Types" || trendType === "Video Ad Formats" || trendType === "Hooks & Creative Ideas";
      const showTags = trendType === "All Types" || trendType === "Hashtags";

      const liveHtml = p.liveItems && p.liveItems.length
        ? '<ul class="trend-item-list">' + p.liveItems.map((item) =>
            '<li><a href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(item.title) + '</a>' +
            '<span class="trend-item-meta">' + escapeHtml(item.source) + (item.publishedAt ? " · " + escapeHtml(item.publishedAt.slice(0, 16).replace("T", " ")) : "") + '</span></li>'
          ).join("") + '</ul>'
        : '<p class="form-note" style="margin:0;">No live feed items returned right now; showing curated format playbook.</p>';

      const ideasHtml = '<ul class="trend-item-list">' + (p.videoIdeas || []).map((idea) => '<li>' + escapeHtml(idea) + '</li>').join("") + '</ul>';
      const tagsHtml = '<div class="hashtag-row">' + (p.hashtags || []).map((tag) => '<span class="hashtag-pill">' + escapeHtml(tag) + '</span>').join("") + '</div>';

      return '<article class="platform-card">' +
        '<div class="platform-card-head"><h3>' + escapeHtml(p.platform) + '</h3>' +
        '<span class="badge ' + (p.sourceStatus === "live" ? "badge-green" : "badge-neutral") + '">' + (p.sourceStatus === "live" ? "Live Signals" : "Playbook") + '</span></div>' +
        (showTopics ? '<div><div class="trend-subhead">Hot Topics &amp; Discussions</div>' + liveHtml + '</div>' : '') +
        (showIdeas ? '<div><div class="trend-subhead">Video Ad &amp; Hook Ideas</div>' + ideasHtml + '</div>' : '') +
        (showTags ? '<div><div class="trend-subhead">Trending Hashtags</div>' + tagsHtml + '</div>' : '') +
        '</article>';
    }).join("");
  }

  function renderLogView() {
    const log = loadTrendLog();
    if (!logListEl || !logDetailEl) return;
    if (!log.length) {
      logListEl.innerHTML = '<p class="form-note">No scans logged yet. Run a scan or refresh the page.</p>';
      logDetailEl.innerHTML = '<p class="form-note">Select a saved scan to inspect its findings.</p>';
      return;
    }
    if (!selectedLogId || !log.some((entry) => entry.id === selectedLogId)) selectedLogId = log[0].id;

    logListEl.innerHTML = log.map((entry) => {
      const dt = new Date(entry.scannedAt).toLocaleString();
      return '<button type="button" class="trend-log-entry ' + (entry.id === selectedLogId ? "is-active" : "") + '" data-log-id="' + escapeHtml(entry.id) + '">' +
        '<strong>' + escapeHtml(dt) + '</strong>' +
        '<span class="trend-item-meta">' + escapeHtml(entry.industry) + ' · ' + escapeHtml(entry.trendType) + ' · ' + entry.totalLiveItems + ' live items (' + escapeHtml(entry.trigger) + ')</span></button>';
    }).join("");

    logListEl.querySelectorAll("[data-log-id]").forEach((btn) => {
      btn.addEventListener("click", () => { selectedLogId = btn.dataset.logId; renderLogView(); });
    });

    const selected = log.find((e) => e.id === selectedLogId);
    if (!selected) return;

    logDetailEl.innerHTML = '<div style="margin-bottom:0.75rem;"><span class="eyebrow">' + escapeHtml(selected.industry) + ' · ' + escapeHtml(selected.trendType) + '</span>' +
      '<h3 style="margin-top:0.25rem;">Snapshot from ' + escapeHtml(new Date(selected.scannedAt).toLocaleString()) + '</h3></div>' +
      (selected.platforms || []).map((p) =>
        '<div style="margin-bottom:0.9rem; padding-bottom:0.75rem; border-bottom:1px solid var(--border);">' +
        '<strong>' + escapeHtml(p.platform) + '</strong>' +
        '<div class="hashtag-row" style="margin:0.35rem 0;">' + (p.hashtags || []).map((t) => '<span class="hashtag-pill">' + escapeHtml(t) + '</span>').join("") + '</div>' +
        '<ul class="trend-item-list">' + (p.liveItems || []).slice(0, 2).map((i) => '<li><a href="' + escapeHtml(i.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(i.title) + '</a></li>').join("") + '</ul></div>'
      ).join("");
  }

  async function runScan(trigger = "manual") {
    const industry = industrySelect ? industrySelect.value : "All Industries";
    const trendType = typeSelect ? typeSelect.value : "All Types";
    if (statusEl) statusEl.textContent = "Scanning live sources for " + industry + " (" + trendType + ")...";
    if (scanBtn) scanBtn.disabled = true;

    try {
      const params = new URLSearchParams({ industry, type: trendType });
      const res = await fetch("api/ad-trends?" + params.toString());
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const totalLiveItems = (data.platforms || []).reduce((acc, p) => acc + (p.liveItems ? p.liveItems.length : 0), 0);

      const log = loadTrendLog();
      const entry = {
        id: Date.now() + "-" + Math.random().toString(36).slice(2, 7),
        trigger,
        scannedAt: data.scannedAt || new Date().toISOString(),
        industry: data.industry,
        trendType: data.trendType,
        totalLiveItems,
        platforms: data.platforms
      };
      log.unshift(entry);
      saveTrendLog(log);
      selectedLogId = entry.id;
      updateLogCounters();

      if (statusEl) statusEl.textContent = "Last scanned " + new Date(entry.scannedAt).toLocaleTimeString() + " · " + totalLiveItems + " live items across " + (data.platforms || []).length + " platforms";
      renderScanResults(data);
      renderLogView();
    } catch (err) {
      if (statusEl) statusEl.textContent = "Scan error: " + err.message + ". Check Saved History Log for prior runs.";
    } finally {
      if (scanBtn) scanBtn.disabled = false;
    }
  }

  function openModal() {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    if (!currentScan) {
      const log = loadTrendLog();
      if (log.length) {
        renderScanResults(log[0]);
        if (statusEl) statusEl.textContent = "Showing latest logged scan (" + new Date(log[0].scannedAt).toLocaleTimeString() + ") · Click \"Run Live Scan\" to refresh";
      } else {
        runScan("manual");
      }
    }
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  openBtn.addEventListener("click", openModal);
  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal(); });
  if (scanBtn) scanBtn.addEventListener("click", () => runScan("manual"));
  if (industrySelect) industrySelect.addEventListener("change", () => runScan("filter"));
  if (typeSelect) typeSelect.addEventListener("change", () => runScan("filter"));

  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.dataset.trendView;
      viewButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (platformsView) platformsView.hidden = view !== "platforms";
      if (logView) logView.hidden = view !== "log";
      if (view === "log") renderLogView();
    });
  });

  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(loadTrendLog(), null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "trendthinker-ad-trend-log.json";
      a.click();
      URL.revokeObjectURL(a.href);
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      saveTrendLog([]);
      selectedLogId = null;
      updateLogCounters();
      renderLogView();
    });
  }

  updateLogCounters();
  runScan("page-refresh");
}
