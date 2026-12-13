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
      link1: "#059669",
      link2: "#0284c7",
      proxyStroke: "#6d28d9",
      clusterStroke: "#0284c7",
      pillFill: "#ecfdf5",
      pillStroke: "#a7f3d0",
      pillTextColor: "#047857",
      pillText: "200 OK · LIVE",
      authStroke: "#cbd5e1",
      authBoxFill: "#ffffff",
      authBoxStroke: "#cbd5e1",
      authTextColor: "#64748b",
      authLabel: "tsh overlay idle · session active",
      i18nKey: "arch.desc_healthy"
    },
    expired: {
      link1: "#b45309",
      link2: "#dc2626",
      proxyStroke: "#b45309",
      clusterStroke: "#dc2626",
      pillFill: "#fef3c7",
      pillStroke: "#fcd34d",
      pillTextColor: "#92400e",
      pillText: "401 AUTH EXPIRED",
      authStroke: "#6d28d9",
      authBoxFill: "#f5f3ff",
      authBoxStroke: "#6d28d9",
      authTextColor: "#5b21b6",
      authLabel: "In-App tsh Login · FIDO2 / TOTP",
      i18nKey: "arch.desc_expired"
    },
    rbac: {
      link1: "#0284c7",
      link2: "#b45309",
      proxyStroke: "#0284c7",
      clusterStroke: "#b45309",
      pillFill: "#e0f2fe",
      pillStroke: "#7dd3fc",
      pillTextColor: "#0369a1",
      pillText: "403 RBAC PASS",
      authStroke: "#cbd5e1",
      authBoxFill: "#ffffff",
      authBoxStroke: "#cbd5e1",
      authTextColor: "#64748b",
      authLabel: "No re-login · Radar shows 403",
      i18nKey: "arch.desc_rbac"
    },
    offline: {
      link1: "#64748b",
      link2: "#dc2626",
      proxyStroke: "#64748b",
      clusterStroke: "#dc2626",
      pillFill: "#fef2f2",
      pillStroke: "#fecaca",
      pillTextColor: "#b91c1c",
      pillText: "OFFLINE STATE",
      authStroke: "#cbd5e1",
      authBoxFill: "#ffffff",
      authBoxStroke: "#cbd5e1",
      authTextColor: "#64748b",
      authLabel: "Clean offline · no login loop",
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
      var btn = document.getElementById("lang-" + code);
      if (!btn) return;
      var active = code === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch (_) {}

    renderDemoPalette();
    selectArchScenario(currentArchScenario);
    updateCurrentSectionLabel();
    positionTocSlider();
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
    var btn = document.getElementById("sidebar-toggle-btn");
    if (!shell) return;
    var collapsed = shell.classList.toggle("is-sidebar-collapsed");
    if (btn) btn.setAttribute("aria-expanded", collapsed ? "false" : "true");
    if (!collapsed) {
      setTimeout(positionTocSlider, 220);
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

    if (docHeight > 0 && scrollTop >= docHeight - 24) {
      setActiveSection(sections[sections.length - 1].id);
      return;
    }

    var current = sections[0].id;
    var offset = 120;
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

  function copyPageMarkdown(button) {
    var versionEl = document.querySelector("[data-live-version]");
    var ver = versionEl ? versionEl.textContent.trim() : "v1.2.0";
    var md =
      currentLang === "de"
        ? [
            "# Captain (" + ver + ")",
            "",
            "Desktop-Launcher für Radar (https://github.com/skyhook-io/radar) mit integrierter Teleport-Anmeldung über `tsh`.",
            "",
            "## Voraussetzungen",
            "- `tsh` (Teleport CLI) im `PATH` oder in den Captain-Einstellungen",
            "- `radar` oder `kubectl-radar` im `PATH` oder in den Captain-Einstellungen",
            "- Bestehende Kubeconfig (`~/.kube/config` oder `KUBECONFIG`)",
            "",
            "## Tastenkürzel",
            "- `Cmd/Ctrl + P` — Ansichts-Paletten ein-/ausblenden",
            "- `Alt + 1–5` — Direkt zu Slot 1–5 springen",
            "- `Cmd/Ctrl + ,` — Captain-Einstellungen",
            "- `Cmd/Ctrl + Shift + L` — Teleport-Anmeldung starten",
            "- `Cmd/Ctrl + Shift + R` — Cluster neu verbinden",
            "",
            "## Links",
            "- Dokumentation: https://dech-nik.github.io/Captain/",
            "- Repository: https://github.com/dech-nik/Captain",
            "- Releases: https://github.com/dech-nik/Captain/releases"
          ].join("\n")
        : [
            "# Captain (" + ver + ")",
            "",
            "Desktop launcher for Radar (https://github.com/skyhook-io/radar) with native in-app Teleport sign-in via `tsh`.",
            "",
            "## Prerequisites",
            "- `tsh` (Teleport CLI) on `PATH` or configured in Captain settings",
            "- `radar` or `kubectl-radar` on `PATH` or configured in Captain settings",
            "- Existing kubeconfig (`~/.kube/config` or `KUBECONFIG`)",
            "",
            "## Keyboard Shortcuts",
            "- `Cmd/Ctrl + P` — Toggle 5-slot view palettes",
            "- `Alt + 1–5` — Jump directly to slot 1–5",
            "- `Cmd/Ctrl + ,` — Captain settings",
            "- `Cmd/Ctrl + Shift + L` — Start Teleport sign-in",
            "- `Cmd/Ctrl + Shift + R` — Refresh active cluster",
            "",
            "## Links",
            "- Documentation: https://dech-nik.github.io/Captain/",
            "- Repository: https://github.com/dech-nik/Captain",
            "- Releases: https://github.com/dech-nik/Captain/releases"
          ].join("\n");

    writeClipboard(md, function () {
      if (!button) return;
      var span = button.querySelector("span");
      if (span) span.textContent = t("overview.copied_md");
      button.classList.add("is-done");
      setTimeout(function () {
        if (span) span.textContent = t("overview.copy_md");
        button.classList.remove("is-done");
      }, 1800);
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
  function selectArchScenario(scenario) {
    var cfg = ARCH_SCENARIOS[scenario];
    if (!cfg) return;
    currentArchScenario = scenario;

    document.querySelectorAll(".arch-pill").forEach(function (btn) {
      var active = btn.getAttribute("data-scenario") === scenario;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    var link1 = document.getElementById("arch-link-1");
    var arrow1 = document.getElementById("arch-arrow-1");
    var link2 = document.getElementById("arch-link-2");
    var arrow2 = document.getElementById("arch-arrow-2");
    var proxyNode = document.getElementById("arch-node-proxy");
    var clusterNode = document.getElementById("arch-node-cluster");
    var statusPill = document.getElementById("arch-status-pill");
    var statusText = document.getElementById("arch-status-text");
    var authPath = document.getElementById("arch-auth-path");
    var authBox = document.getElementById("arch-auth-box");
    var authLabel = document.getElementById("arch-auth-label");
    var caption = document.getElementById("arch-caption");

    if (link1) link1.setAttribute("stroke", cfg.link1);
    if (arrow1) arrow1.setAttribute("fill", cfg.link1);
    if (link2) link2.setAttribute("stroke", cfg.link2);
    if (arrow2) arrow2.setAttribute("fill", cfg.link2);
    if (proxyNode) proxyNode.setAttribute("stroke", cfg.proxyStroke);
    if (clusterNode) clusterNode.setAttribute("stroke", cfg.clusterStroke);

    if (statusPill) {
      statusPill.setAttribute("fill", cfg.pillFill);
      statusPill.setAttribute("stroke", cfg.pillStroke);
    }
    if (statusText) {
      statusText.setAttribute("fill", cfg.pillTextColor);
      statusText.textContent = cfg.pillText;
    }
    if (authPath) {
      authPath.setAttribute("stroke", cfg.authStroke);
      authPath.setAttribute("stroke-width", scenario === "expired" ? "2.4" : "1.8");
    }
    if (authBox) {
      authBox.setAttribute("fill", cfg.authBoxFill);
      authBox.setAttribute("stroke", cfg.authBoxStroke);
    }
    if (authLabel) {
      authLabel.setAttribute("fill", cfg.authTextColor);
      authLabel.textContent = cfg.authLabel;
    }
    if (caption) {
      caption.innerHTML = t(cfg.i18nKey);
    }
  }

  /* ── Exports & Bootstrapping ─────────────────────────────────────── */
  window.setLang = setLang;
  window.switchInstallTab = switchInstallTab;
  window.copyCode = copyCode;
  window.copyAnchor = copyAnchor;
  window.copyPageMarkdown = copyPageMarkdown;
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
    });
  });
})();
