(function () {
  var STORAGE_LANG_KEY = "captain-docs-lang";
  var STORAGE_GITHUB_KEY = "captain-docs-github-v1";
  var REPO_SLUG = "dech-nik/Captain";
  var RING_CIRCUMFERENCE = 44;

  var currentLang = "en";
  var currentArchScenario = "healthy";
  var currentDemoPalette = "prod";
  var currentDemoSlot = 0;
  var demoLocked = false;
  var activeSectionId = "overview";
  var lockedSectionId = null;

  var DEMO_PALETTES = {
    prod: [
      { cluster: "prod-eu-1", ns: "payments", view: "Pods", color: "#059669" },
      { cluster: "prod-eu-1", ns: "payments", view: "Deployments", color: "#0284c7" },
      { cluster: "prod-eu-1", ns: "ingress", view: "Services", color: "#6d28d9" },
      { cluster: "prod-us-1", ns: "checkout", view: "Events", color: "#b45309" },
      { cluster: "prod-us-1", ns: "__all__", view: "Topology", color: "#0f766e" }
    ],
    incident: [
      { cluster: "prod-eu-1", ns: "payments", view: "Events", color: "#dc2626" },
      { cluster: "prod-eu-1", ns: "payments", view: "Pods", color: "#059669" },
      { cluster: "prod-eu-1", ns: "ingress", view: "Traffic", color: "#0284c7" },
      { cluster: "staging-eu", ns: "payments", view: "Workloads", color: "#6d28d9" },
      { cluster: "prod-eu-1", ns: "kube-system", view: "Nodes", color: "#b45309" }
    ]
  };

  var ARCH_SCENARIOS = {
    healthy: {
      l1Req: "#0284c7",
      l1ReqDash: "",
      l1Res: "#059669",
      l1ResDash: "",
      l1BadgeFill: "#ecfdf5",
      l1BadgeStroke: "#a7f3d0",
      l1BadgeColor: "#047857",
      l1BadgeText: "200 OK",

      proxyFill: "#ecfdf5",
      proxyStroke: "#059669",
      proxyTitle: "#047857",
      proxySub: "#059669",
      pillFill: "#ffffff",
      pillStroke: "#a7f3d0",
      pillTextColor: "#047857",
      pillText: "200 OK · LIVE",

      l2ReqA: "#0284c7",
      l2ReqB: "#0284c7",
      l2ReqDash: "",
      l2MarkBg: "#059669",
      l2MarkSym: "✓",
      l2Res: "#059669",
      l2ResDash: "",
      l2BadgeFill: "#ecfdf5",
      l2BadgeStroke: "#a7f3d0",
      l2BadgeColor: "#047857",
      l2BadgeText: "200 OK",

      clusterStroke: "#0284c7",
      clusterDash: "",
      clusterOpacity: "1",

      authActive: false,
      authTriggerText: "idle",
      authOutText: "not needed",
      i18nKey: "arch.desc_healthy"
    },
    expired: {
      l1Req: "#0284c7",
      l1ReqDash: "",
      l1Res: "#d97706",
      l1ResDash: "4 4",
      l1BadgeFill: "#fffbeb",
      l1BadgeStroke: "#fde68a",
      l1BadgeColor: "#b45309",
      l1BadgeText: "WAIT AUTH",

      proxyFill: "#fffbeb",
      proxyStroke: "#d97706",
      proxyTitle: "#92400e",
      proxySub: "#b45309",
      pillFill: "#ffffff",
      pillStroke: "#fcd34d",
      pillTextColor: "#92400e",
      pillText: "401 EXPIRED",

      l2ReqA: "#dc2626",
      l2ReqB: "#fca5a5",
      l2ReqDash: "4 4",
      l2MarkBg: "#dc2626",
      l2MarkSym: "✕",
      l2Res: "#dc2626",
      l2ResDash: "",
      l2BadgeFill: "#fef2f2",
      l2BadgeStroke: "#fecaca",
      l2BadgeColor: "#b91c1c",
      l2BadgeText: "401 AUTH",

      clusterStroke: "#dc2626",
      clusterDash: "",
      clusterOpacity: "1",

      authActive: true,
      authTriggerText: "opens tsh",
      authOutText: "re-auth + sync",
      i18nKey: "arch.desc_expired"
    },
    rbac: {
      l1Req: "#0284c7",
      l1ReqDash: "",
      l1Res: "#d97706",
      l1ResDash: "",
      l1BadgeFill: "#fffbeb",
      l1BadgeStroke: "#fde68a",
      l1BadgeColor: "#b45309",
      l1BadgeText: "403 RBAC",

      proxyFill: "#f0f9ff",
      proxyStroke: "#0284c7",
      proxyTitle: "#0369a1",
      proxySub: "#0284c7",
      pillFill: "#ffffff",
      pillStroke: "#bae6fd",
      pillTextColor: "#0369a1",
      pillText: "PASS-THROUGH",

      l2ReqA: "#0284c7",
      l2ReqB: "#0284c7",
      l2ReqDash: "",
      l2MarkBg: "#d97706",
      l2MarkSym: "!",
      l2Res: "#d97706",
      l2ResDash: "",
      l2BadgeFill: "#fffbeb",
      l2BadgeStroke: "#fde68a",
      l2BadgeColor: "#b45309",
      l2BadgeText: "403 DENIED",

      clusterStroke: "#d97706",
      clusterDash: "",
      clusterOpacity: "1",

      authActive: false,
      authTriggerText: "skipped",
      authOutText: "no re-login",
      i18nKey: "arch.desc_rbac"
    },
    offline: {
      l1Req: "#64748b",
      l1ReqDash: "4 4",
      l1Res: "#dc2626",
      l1ResDash: "4 4",
      l1BadgeFill: "#fef2f2",
      l1BadgeStroke: "#fecaca",
      l1BadgeColor: "#b91c1c",
      l1BadgeText: "OFFLINE",

      proxyFill: "#f8fafc",
      proxyStroke: "#64748b",
      proxyTitle: "#334155",
      proxySub: "#64748b",
      pillFill: "#fef2f2",
      pillStroke: "#fecaca",
      pillTextColor: "#b91c1c",
      pillText: "UNREACHABLE",

      l2ReqA: "#dc2626",
      l2ReqB: "#cbd5e1",
      l2ReqDash: "4 4",
      l2MarkBg: "#dc2626",
      l2MarkSym: "✕",
      l2Res: "#cbd5e1",
      l2ResDash: "3 4",
      l2BadgeFill: "#fef2f2",
      l2BadgeStroke: "#fecaca",
      l2BadgeColor: "#b91c1c",
      l2BadgeText: "NO ROUTE",

      clusterStroke: "#dc2626",
      clusterDash: "5 4",
      clusterOpacity: "0.52",

      authActive: false,
      authTriggerText: "no loop",
      authOutText: "stays offline",
      i18nKey: "arch.desc_offline"
    }
  };

  function getDict(lang) {
    var all = window.CAPTAIN_TRANSLATIONS || {};
    return all[lang] || all.en || {};
  }

  function t(key) {
    var dict = getDict(currentLang);
    if (dict[key] !== undefined) return dict[key];
    var fallback = getDict("en");
    return fallback[key] !== undefined ? fallback[key] : key;
  }

  function detectInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var qLang = params.get("lang");
      if (qLang === "en" || qLang === "de") return qLang;
    } catch (_) {}

    try {
      var saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === "en" || saved === "de") return saved;
    } catch (_) {}

    var nav = (navigator.language || "en").toLowerCase();
    return nav.indexOf("de") === 0 ? "de" : "en";
  }

  function detectOS() {
    var ua = (navigator.userAgent || "").toLowerCase();
    var platform = (navigator.platform || "").toLowerCase();
    if (platform.indexOf("win") !== -1 || ua.indexOf("windows") !== -1) return "windows";
    if (platform.indexOf("linux") !== -1 || ua.indexOf("linux") !== -1) return "linux";
    return "macos";
  }

  function setLang(lang) {
    if (lang !== "en" && lang !== "de") lang = "en";
    currentLang = lang;
    var dict = getDict(lang);

    document.documentElement.lang = lang;
    if (dict["meta.title"]) document.title = dict["meta.title"];
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict["meta.description"]) {
      metaDesc.setAttribute("content", dict["meta.description"]);
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    ["en", "de"].forEach(function (code) {
      var opt = document.getElementById("lang-" + code);
      if (!opt) return;
      var active = code === lang;
      opt.classList.toggle("is-active", active);
      opt.setAttribute("aria-selected", active ? "true" : "false");
    });

    var codeLabel = document.getElementById("lang-current-code");
    if (codeLabel) {
      codeLabel.textContent = lang.toUpperCase();
    }

    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch (_) {}

    renderDemoPalette();
    selectArchScenario(currentArchScenario);
    updateCurrentSectionLabel();
    positionTocSlider();
  }

  function toggleLangMenu(forceState) {
    var dd = document.getElementById("lang-dropdown");
    var trigger = document.getElementById("lang-trigger");
    if (!dd) return;
    var shouldOpen =
      typeof forceState === "boolean" ? forceState : !dd.classList.contains("is-open");
    dd.classList.toggle("is-open", shouldOpen);
    if (trigger) trigger.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
  }

  function selectLangOption(lang) {
    setLang(lang);
    toggleLangMenu(false);
  }

  /* ── Live GitHub Stars & Release Version ─────────────────────────── */
  function formatStars(count) {
    if (typeof count !== "number" || isNaN(count)) return "";
    if (count >= 1000) return (count / 1000).toFixed(1).replace(/\.0$/, "") + "k";
    return String(count);
  }

  function applyGitHubStats(stats) {
    if (!stats) return;
    if (typeof stats.stars === "number") {
      var starEl = document.getElementById("github-stars-count");
      if (starEl) starEl.textContent = formatStars(stats.stars);
    }
    if (stats.version) {
      document.querySelectorAll("[data-live-version]").forEach(function (el) {
        el.textContent = stats.version;
      });
    }
  }

  function loadGitHubStats() {
    try {
      var cachedRaw = sessionStorage.getItem(STORAGE_GITHUB_KEY);
      if (cachedRaw) {
        var cached = JSON.parse(cachedRaw);
        if (cached && Date.now() - cached.ts < 600000) {
          applyGitHubStats(cached);
          return;
        }
      }
    } catch (_) {}

    var stats = { ts: Date.now() };
    var pRepo = fetch("https://api.github.com/repos/" + REPO_SLUG, {
      headers: { Accept: "application/vnd.github+json" }
    })
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .then(function (data) {
        if (data && typeof data.stargazers_count === "number") {
          stats.stars = data.stargazers_count;
        }
      })
      .catch(function () {});

    var pRel = fetch("https://api.github.com/repos/" + REPO_SLUG + "/releases/latest", {
      headers: { Accept: "application/vnd.github+json" }
    })
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .then(function (data) {
        if (data && data.tag_name) {
          stats.version = data.tag_name;
        }
      })
      .catch(function () {});

    Promise.all([pRepo, pRel]).then(function () {
      applyGitHubStats(stats);
      try {
        sessionStorage.setItem(STORAGE_GITHUB_KEY, JSON.stringify(stats));
      } catch (_) {}
    });
  }

  /* ── Sidebar, Accordion Groups & Sliding Active Indicator ────────── */
  function toggleDesktopSidebar() {
    var shell = document.getElementById("docs-shell");
    var collapseBtn = document.getElementById("sidebar-collapse-btn");
    var expandBtn = document.getElementById("sidebar-expand-btn");
    if (!shell) return;
    var collapsed = shell.classList.toggle("is-sidebar-collapsed");
    if (collapseBtn) collapseBtn.setAttribute("aria-expanded", collapsed ? "false" : "true");
    if (expandBtn) expandBtn.setAttribute("aria-expanded", collapsed ? "false" : "true");
    if (!collapsed) {
      setTimeout(positionTocSlider, 240);
    }
  }

  function toggleTocGroup(btn) {
    if (!btn) return;
    var group = btn.closest(".toc-group");
    if (!group) return;
    var collapsed = group.classList.toggle("is-collapsed");
    btn.setAttribute("aria-expanded", collapsed ? "false" : "true");
    positionTocSlider();
  }

  function positionTocSlider() {
    var nav = document.getElementById("toc-nav");
    var slider = document.getElementById("toc-slider");
    if (!nav || !slider) return;

    var activeLink = nav.querySelector(".toc-link.is-active");
    if (!activeLink) {
      slider.style.opacity = "0";
      return;
    }

    var parentGroup = activeLink.closest(".toc-group");
    if (parentGroup && parentGroup.classList.contains("is-collapsed")) {
      slider.style.opacity = "0";
      return;
    }

    var navRect = nav.getBoundingClientRect();
    var linkRect = activeLink.getBoundingClientRect();
    if (linkRect.height === 0) {
      slider.style.opacity = "0";
      return;
    }

    var top = linkRect.top - navRect.top;
    slider.style.transform = "translateY(" + Math.round(top) + "px)";
    slider.style.height = Math.round(linkRect.height) + "px";
    slider.style.opacity = "1";
  }

  function toggleMobileDrawer(forceState) {
    var subbar = document.getElementById("progress-subbar");
    var trigger = document.getElementById("progress-trigger");
    if (!subbar) return;
    var shouldOpen =
      typeof forceState === "boolean" ? forceState : !subbar.classList.contains("is-open");
    subbar.classList.toggle("is-open", shouldOpen);
    if (trigger) trigger.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
  }

  /* ── Reading Progress Ring & Scrollspy ───────────────────────────── */
  function updateCurrentSectionLabel() {
    var labelEl = document.getElementById("progress-current-label");
    if (!labelEl) return;
    var activeDesktop = document.querySelector('.toc-link[href="#' + activeSectionId + '"]');
    if (activeDesktop) {
      labelEl.textContent = activeDesktop.textContent.trim();
    }
  }

  function setActiveSection(id) {
    if (!id) return;
    var changed = activeSectionId !== id;
    activeSectionId = id;

    document.querySelectorAll(".toc-link").forEach(function (link) {
      var match = link.getAttribute("href") === "#" + id;
      link.classList.toggle("is-active", match);
      if (match) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    document.querySelectorAll(".mobile-toc-link").forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
    });

    if (changed) {
      updateCurrentSectionLabel();
    }
    positionTocSlider();
  }

  function updateScrollProgress() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    var docHeight =
      Math.max(
        document.documentElement.scrollHeight,
        document.body ? document.body.scrollHeight : 0
      ) - window.innerHeight;
    var fraction = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

    var ring = document.getElementById("progress-ring-fill");
    if (ring) {
      ring.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - fraction));
    }
    var pctEl = document.getElementById("progress-pct");
    if (pctEl) {
      pctEl.textContent = Math.round(fraction * 100) + "%";
    }
    var railFill = document.getElementById("sidebar-rail-fill");
    if (railFill) {
      railFill.style.width = (fraction * 100).toFixed(1) + "%";
    }

    var sections = Array.prototype.slice.call(document.querySelectorAll("section[id]"));
    if (!sections.length) return;

    if (lockedSectionId) {
      setActiveSection(lockedSectionId);
      return;
    }

    var bottomZone = Math.min(docHeight, Math.max(260, window.innerHeight * 0.7));
    var remaining = Math.max(0, docHeight - scrollTop);
    var bottomProgress = bottomZone > 0 ? Math.max(0, 1 - remaining / bottomZone) : 0;
    var offset = 130 + bottomProgress * Math.max(0, window.innerHeight - 270);

    var current = sections[0].id;
    for (var i = 0; i < sections.length; i++) {
      var rect = sections[i].getBoundingClientRect();
      if (rect.top <= offset) {
        current = sections[i].id;
      }
    }
    setActiveSection(current);
  }

  /* ── Install OS Tabs & Copy Helpers ──────────────────────────────── */
  function switchInstallTab(os) {
    ["macos", "windows", "linux"].forEach(function (name) {
      var active = name === os;
      var btn = document.getElementById("tab-btn-" + name);
      if (btn) {
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      }
      var panel = document.getElementById("tab-panel-" + name);
      if (panel) {
        panel.hidden = !active;
      }
    });
  }

  function writeClipboard(text, onSuccess) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onSuccess).catch(function () {
        fallbackCopy(text, onSuccess);
      });
    } else {
      fallbackCopy(text, onSuccess);
    }
  }

  function fallbackCopy(text, onSuccess) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      onSuccess();
    } catch (_) {}
    document.body.removeChild(ta);
  }

  function copyCode(button, targetId) {
    var code = targetId ? document.getElementById(targetId) : null;
    if (!code && button) {
      var wrap = button.closest(".code-wrap") || button.closest(".code-block");
      if (wrap) code = wrap.querySelector("code");
    }
    if (!code) return;

    writeClipboard(code.textContent.trim(), function () {
      button.textContent = t("action.copied");
      button.classList.add("is-copied");
      setTimeout(function () {
        button.textContent = t("action.copy");
        button.classList.remove("is-copied");
      }, 1500);
    });
  }

  function copyAnchor(event, id) {
    if (event) event.preventDefault();
    var target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    try {
      history.replaceState(null, "", "#" + id);
    } catch (_) {}

    var url = window.location.origin + window.location.pathname + "#" + id;
    var link = event ? event.currentTarget : null;
    writeClipboard(url, function () {
      if (!link) return;
      link.classList.add("is-copied");
      setTimeout(function () {
        link.classList.remove("is-copied");
      }, 1200);
    });
  }

  /* ── Interactive 5-Slot View Palette Demo ────────────────────────── */
  function clusterHelmSvg() {
    return (
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="7"/>' +
      '<circle cx="12" cy="12" r="2.2"/>' +
      '<path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>' +
      "</svg>"
    );
  }

  function renderDemoPalette() {
    var grid = document.getElementById("palette-demo-grid");
    var liveLabel = document.getElementById("palette-live-label");
    var lockBtn = document.getElementById("palette-lock-btn");
    var lockLabel = document.getElementById("palette-lock-label");
    if (!grid) return;

    var items = DEMO_PALETTES[currentDemoPalette] || DEMO_PALETTES.prod;
    var activeItem = items[currentDemoSlot] || items[0];

    var html = items
      .map(function (item, idx) {
        var isAll = item.ns === "__all__";
        var nsLabel = isAll ? t("palettes.demo_all_ns") : item.ns;
        var selectedCls = idx === currentDemoSlot ? " is-selected" : "";
        return (
          '<button type="button" class="mini-card' +
          selectedCls +
          '" onclick="selectDemoSlot(' +
          idx +
          ')" aria-pressed="' +
          (idx === currentDemoSlot ? "true" : "false") +
          '">' +
          '<div class="mini-card-top">' +
          '<span class="mini-cluster">' +
          clusterHelmSvg() +
          "<span>" +
          item.cluster +
          "</span></span>" +
          '<span class="mini-slot">Alt+' +
          (idx + 1) +
          "</span>" +
          "</div>" +
          '<div class="mini-ns' +
          (isAll ? " is-all" : "") +
          '">' +
          nsLabel +
          "</div>" +
          '<div class="mini-leaf"><span class="mini-leaf-dot" style="background:' +
          item.color +
          '"></span><span class="mini-leaf-label">' +
          item.view +
          "</span></div>" +
          "</button>"
        );
      })
      .join("");

    grid.innerHTML = html;

    if (liveLabel && activeItem) {
      var activeNs = activeItem.ns === "__all__" ? t("palettes.demo_all_ns") : activeItem.ns;
      liveLabel.textContent = activeItem.cluster + " / " + activeNs + " · " + activeItem.view;
    }

    var btnProd = document.getElementById("pal-btn-prod");
    var btnInc = document.getElementById("pal-btn-incident");
    if (btnProd) {
      btnProd.classList.toggle("is-active", currentDemoPalette === "prod");
      btnProd.setAttribute("aria-pressed", currentDemoPalette === "prod" ? "true" : "false");
    }
    if (btnInc) {
      btnInc.classList.toggle("is-active", currentDemoPalette === "incident");
      btnInc.setAttribute("aria-pressed", currentDemoPalette === "incident" ? "true" : "false");
    }

    if (lockBtn) {
      lockBtn.classList.toggle("is-locked", demoLocked);
      lockBtn.setAttribute("aria-pressed", demoLocked ? "true" : "false");
    }
    if (lockLabel) {
      lockLabel.textContent = demoLocked ? t("palettes.demo_locked") : t("palettes.demo_unlocked");
    }
  }

  function selectDemoPalette(name) {
    if (!DEMO_PALETTES[name]) return;
    currentDemoPalette = name;
    currentDemoSlot = 0;
    renderDemoPalette();
  }

  function selectDemoSlot(index) {
    currentDemoSlot = index;
    renderDemoPalette();
  }

  function toggleDemoLock() {
    demoLocked = !demoLocked;
    renderDemoPalette();
  }

  /* ── Interactive Architecture Diagram ────────────────────────────── */
  function setElAttr(id, attr, val) {
    var el = document.getElementById(id);
    if (!el) return;
    if (val === "" || val === null) {
      el.removeAttribute(attr);
    } else {
      el.setAttribute(attr, val);
    }
  }

  function setElText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function selectArchScenario(scenario) {
    var cfg = ARCH_SCENARIOS[scenario];
    if (!cfg) return;
    currentArchScenario = scenario;

    document.querySelectorAll(".arch-pill").forEach(function (btn) {
      var active = btn.getAttribute("data-scenario") === scenario;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    // Link 1: Radar UI <-> k8s-proxy
    setElAttr("arch-l1-req", "stroke", cfg.l1Req);
    setElAttr("arch-l1-req", "stroke-dasharray", cfg.l1ReqDash);
    setElAttr("arch-a1-req", "fill", cfg.l1Req);
    setElAttr("arch-l1-res", "stroke", cfg.l1Res);
    setElAttr("arch-l1-res", "stroke-dasharray", cfg.l1ResDash);
    setElAttr("arch-a1-res", "fill", cfg.l1Res);
    setElAttr("arch-l1-badge", "fill", cfg.l1BadgeFill);
    setElAttr("arch-l1-badge", "stroke", cfg.l1BadgeStroke);
    setElAttr("arch-l1-badge-text", "fill", cfg.l1BadgeColor);
    setElText("arch-l1-badge-text", cfg.l1BadgeText);

    // Center Node: k8s-proxy (Go)
    setElAttr("arch-node-proxy", "fill", cfg.proxyFill);
    setElAttr("arch-node-proxy", "stroke", cfg.proxyStroke);
    setElAttr("arch-proxy-title", "fill", cfg.proxyTitle);
    setElAttr("arch-proxy-sub", "fill", cfg.proxySub);
    setElAttr("arch-status-pill", "fill", cfg.pillFill);
    setElAttr("arch-status-pill", "stroke", cfg.pillStroke);
    setElAttr("arch-status-text", "fill", cfg.pillTextColor);
    setElText("arch-status-text", cfg.pillText);

    // Link 2: k8s-proxy <-> Teleport & K8s (with center status/break mark)
    setElAttr("arch-l2-req-a", "stroke", cfg.l2ReqA);
    setElAttr("arch-l2-req-a", "stroke-dasharray", cfg.l2ReqDash);
    setElAttr("arch-l2-req-b", "stroke", cfg.l2ReqB);
    setElAttr("arch-l2-req-b", "stroke-dasharray", cfg.l2ReqDash);
    setElAttr("arch-a2-req", "fill", cfg.l2ReqB);
    setElAttr("arch-l2-mark-bg", "fill", cfg.l2MarkBg);
    setElText("arch-l2-mark-symbol", cfg.l2MarkSym);
    setElAttr("arch-l2-res", "stroke", cfg.l2Res);
    setElAttr("arch-l2-res", "stroke-dasharray", cfg.l2ResDash);
    setElAttr("arch-a2-res", "fill", cfg.l2Res);
    setElAttr("arch-l2-badge", "fill", cfg.l2BadgeFill);
    setElAttr("arch-l2-badge", "stroke", cfg.l2BadgeStroke);
    setElAttr("arch-l2-badge-text", "fill", cfg.l2BadgeColor);
    setElText("arch-l2-badge-text", cfg.l2BadgeText);

    // Right Node: Teleport & K8s
    setElAttr("arch-node-cluster", "stroke", cfg.clusterStroke);
    setElAttr("arch-node-cluster", "stroke-dasharray", cfg.clusterDash);
    setElAttr("arch-cluster-group", "opacity", cfg.clusterOpacity);

    // Bottom Recovery Branch: k8s-proxy -> In-App tsh Login -> Teleport & K8s
    var authLine = cfg.authActive ? "#7c3aed" : "#cbd5e1";
    var authDash = cfg.authActive ? "" : "4 4";
    var authWidth = cfg.authActive ? "2.4" : "1.6";
    setElAttr("arch-auth-in", "stroke", authLine);
    setElAttr("arch-auth-in", "stroke-dasharray", authDash);
    setElAttr("arch-auth-in", "stroke-width", authWidth);
    setElAttr("arch-auth-in-arrow", "fill", authLine);
    setElAttr("arch-auth-trigger-text", "fill", cfg.authActive ? "#6d28d9" : "#94a3b8");
    setElText("arch-auth-trigger-text", cfg.authTriggerText);

    setElAttr("arch-auth-box", "fill", cfg.authActive ? "#f5f3ff" : "#ffffff");
    setElAttr("arch-auth-box", "stroke", cfg.authActive ? "#7c3aed" : "#cbd5e1");
    setElAttr("arch-auth-box", "stroke-width", cfg.authActive ? "2" : "1.5");
    setElAttr("arch-auth-title", "fill", cfg.authActive ? "#5b21b6" : "#64748b");
    setElAttr("arch-auth-label", "fill", cfg.authActive ? "#7c3aed" : "#94a3b8");

    setElAttr("arch-auth-out", "stroke", authLine);
    setElAttr("arch-auth-out", "stroke-dasharray", authDash);
    setElAttr("arch-auth-out", "stroke-width", authWidth);
    setElAttr("arch-auth-out-arrow", "fill", authLine);
    setElAttr("arch-auth-out-pill", "fill", cfg.authActive ? "#f5f3ff" : "#f8fafc");
    setElAttr("arch-auth-out-pill", "stroke", cfg.authActive ? "#c4b5fd" : "#e2e8f0");
    setElAttr("arch-auth-out-text", "fill", cfg.authActive ? "#5b21b6" : "#94a3b8");
    setElText("arch-auth-out-text", cfg.authOutText);

    var caption = document.getElementById("arch-caption");
    if (caption) {
      caption.innerHTML = t(cfg.i18nKey);
    }
  }

  /* ── Exports & Bootstrapping ─────────────────────────────────────── */
  window.setLang = setLang;
  window.toggleLangMenu = toggleLangMenu;
  window.selectLangOption = selectLangOption;
  window.switchInstallTab = switchInstallTab;
  window.copyCode = copyCode;
  window.copyAnchor = copyAnchor;
  window.toggleDesktopSidebar = toggleDesktopSidebar;
  window.toggleTocGroup = toggleTocGroup;
  window.toggleMobileDrawer = toggleMobileDrawer;
  window.selectDemoPalette = selectDemoPalette;
  window.selectDemoSlot = selectDemoSlot;
  window.toggleDemoLock = toggleDemoLock;
  window.selectArchScenario = selectArchScenario;

  var scrollTicking = false;
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(function () {
      updateScrollProgress();
      scrollTicking = false;
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    setLang(detectInitialLang());
    switchInstallTab(detectOS());
    updateScrollProgress();
    loadGitHubStats();

    document.querySelectorAll('.toc-link[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        var id = (link.getAttribute("href") || "").slice(1);
        if (!id) return;
        lockedSectionId = id;
        setActiveSection(id);
      });
    });

    function clearScrollLock() {
      if (lockedSectionId) {
        lockedSectionId = null;
      }
    }

    window.addEventListener("wheel", clearScrollLock, { passive: true });
    window.addEventListener("touchmove", clearScrollLock, { passive: true });
    window.addEventListener("keydown", function (e) {
      if (
        e.key === "ArrowDown" ||
        e.key === "ArrowUp" ||
        e.key === "PageDown" ||
        e.key === "PageUp" ||
        e.key === "Home" ||
        e.key === "End" ||
        e.key === " "
      ) {
        clearScrollLock();
      }
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () {
      positionTocSlider();
      updateScrollProgress();
    });

    document.addEventListener("click", function (e) {
      var subbar = document.getElementById("progress-subbar");
      if (subbar && subbar.classList.contains("is-open") && !subbar.contains(e.target)) {
        toggleMobileDrawer(false);
      }
      var langDd = document.getElementById("lang-dropdown");
      if (langDd && langDd.classList.contains("is-open") && !langDd.contains(e.target)) {
        toggleLangMenu(false);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        toggleLangMenu(false);
        toggleMobileDrawer(false);
      }
    });
  });
})();
