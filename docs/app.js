(function () {
  const INSTALL_TABS = ["macos", "windows", "linux"];
  const LANG_STORAGE_KEY = "captain-docs-lang";
  const translations = window.CAPTAIN_TRANSLATIONS || {};

  function resolveInitialLang() {
    try {
      const stored = localStorage.getItem(LANG_STORAGE_KEY);
      if (stored === "en" || stored === "de") return stored;
    } catch {
      // Ignore storage restrictions
    }
    const navLang = (navigator.language || "en").toLowerCase();
    return navLang.startsWith("de") ? "de" : "en";
  }

  let currentLang = resolveInitialLang();
  let isMobileTocOpen = false;

  function detectPlatformTab() {
    const platform = (
      (navigator.userAgentData && navigator.userAgentData.platform) ||
      navigator.platform ||
      navigator.userAgent ||
      ""
    ).toLowerCase();

    if (platform.includes("win")) return "windows";
    if (platform.includes("linux")) return "linux";
    return "macos";
  }

  window.switchInstallTab = function switchInstallTab(activeTab) {
    if (!INSTALL_TABS.includes(activeTab)) return;

    INSTALL_TABS.forEach((tab) => {
      const panel = document.getElementById("tab-panel-" + tab);
      const btn = document.getElementById("tab-btn-" + tab);
      const selected = tab === activeTab;

      if (panel) panel.hidden = !selected;
      if (btn) {
        btn.classList.toggle("is-active", selected);
        btn.setAttribute("aria-selected", String(selected));
      }
    });
  };

  window.copyCode = function copyCode(btn, codeId) {
    const el = document.getElementById(codeId);
    if (!el) return;

    const text = (el.innerText || el.textContent || "").trim();
    if (!text) return;

    const showFeedback = () => {
      const dict = translations[currentLang] || translations.en || {};
      btn.classList.add("is-copied");
      btn.textContent = dict["action.copied"] || "Copied";

      setTimeout(() => {
        const resetDict = translations[currentLang] || translations.en || {};
        btn.classList.remove("is-copied");
        btn.textContent = resetDict["action.copy"] || "Copy";
      }, 1800);
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(showFeedback).catch(() => {});
      return;
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      showFeedback();
    } finally {
      document.body.removeChild(textarea);
    }
  };

  window.toggleMobileToc = function toggleMobileToc(forceState) {
    const drawer = document.getElementById("mobile-toc-drawer");
    const btn = document.getElementById("mobile-toc-btn");
    if (!drawer || !btn) return;

    isMobileTocOpen = typeof forceState === "boolean" ? forceState : !isMobileTocOpen;
    drawer.classList.toggle("is-open", isMobileTocOpen);
    btn.setAttribute("aria-expanded", String(isMobileTocOpen));
  };

  window.setLang = function setLang(lang) {
    if (!translations[lang]) lang = "en";
    currentLang = lang;

    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage restrictions
    }

    document.documentElement.lang = lang;

    const dict = translations[lang];
    if (dict["meta.title"]) {
      document.title = dict["meta.title"];
    }

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict["meta.description"]) {
      metaDesc.setAttribute("content", dict["meta.description"]);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    const btnEn = document.getElementById("lang-en");
    const btnDe = document.getElementById("lang-de");
    if (btnEn) btnEn.classList.toggle("is-active", lang === "en");
    if (btnDe) btnDe.classList.toggle("is-active", lang === "de");
  };

  function setupScrollSpy() {
    const sections = Array.from(document.querySelectorAll(".doc-section[id]"));
    const tocLinks = Array.from(document.querySelectorAll(".sidebar .toc-link"));
    if (!sections.length || !tocLinks.length || typeof IntersectionObserver === "undefined") {
      return;
    }

    const setActive = (id) => {
      tocLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-72px 0px -65% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  window.switchInstallTab(detectPlatformTab());
  window.setLang(currentLang);
  setupScrollSpy();
})();
