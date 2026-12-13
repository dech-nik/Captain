(function () {
  const INSTALL_TABS = ["macos", "windows", "linux", "source"];
  const LANG_STORAGE_KEY = "captain-pages-lang";
  const translations = window.CAPTAIN_TRANSLATIONS || {};

  function resolveInitialLang() {
    try {
      const stored = localStorage.getItem(LANG_STORAGE_KEY);
      if (stored === "en" || stored === "de") return stored;
    } catch {
      // Ignore storage access restrictions
    }
    const navLang = (navigator.language || "en").toLowerCase();
    return navLang.startsWith("de") ? "de" : "en";
  }

  let currentLang = resolveInitialLang();
  let isMobileMenuOpen = false;

  function renderIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  function detectDefaultInstallTab() {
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
      const pane = document.getElementById("install-pane-" + tab);
      const btn = document.getElementById("tab-btn-" + tab);
      const isSelected = tab === activeTab;

      if (pane) pane.classList.toggle("hidden", !isSelected);
      if (btn) {
        btn.classList.toggle("active", isSelected);
        btn.setAttribute("aria-selected", String(isSelected));
      }
    });
  };

  window.copyCode = function copyCode(btn, codeId) {
    const el = document.getElementById(codeId);
    if (!el) return;

    const text = (el.innerText || el.textContent || "").trim();
    if (!text) return;

    const showCopiedState = () => {
      const dict = translations[currentLang] || translations.en || {};
      const copyTextSpan = btn.querySelector(".copy-text");
      const icon = btn.querySelector("i, svg");

      btn.classList.add("border-emerald-400/50", "text-emerald-400");
      if (copyTextSpan) {
        copyTextSpan.textContent = dict["install.copied"] || "Copied!";
      }
      if (icon) {
        const replacement = document.createElement("i");
        replacement.setAttribute("data-lucide", "check");
        replacement.className = "w-3.5 h-3.5";
        icon.replaceWith(replacement);
        renderIcons();
      }

      setTimeout(() => {
        const resetDict = translations[currentLang] || translations.en || {};
        btn.classList.remove("border-emerald-400/50", "text-emerald-400");
        if (copyTextSpan) {
          copyTextSpan.textContent = resetDict["install.copy"] || "Copy";
        }
        const currentIcon = btn.querySelector("i, svg");
        if (currentIcon) {
          const replacement = document.createElement("i");
          replacement.setAttribute("data-lucide", "copy");
          replacement.className = "w-3.5 h-3.5";
          currentIcon.replaceWith(replacement);
          renderIcons();
        }
      }, 2000);
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(showCopiedState).catch(() => {});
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
      showCopiedState();
    } finally {
      document.body.removeChild(textarea);
    }
  };

  window.toggleMobileMenu = function toggleMobileMenu(forceState) {
    const menu = document.getElementById("mobile-menu");
    const btn = document.getElementById("mobile-menu-btn");
    if (!menu || !btn) return;

    isMobileMenuOpen = typeof forceState === "boolean" ? forceState : !isMobileMenuOpen;
    menu.classList.toggle("hidden", !isMobileMenuOpen);

    const existingIcon = btn.querySelector("i, svg");
    if (existingIcon) {
      const replacement = document.createElement("i");
      replacement.id = "mobile-menu-icon";
      replacement.setAttribute("data-lucide", isMobileMenuOpen ? "x" : "menu");
      replacement.className = "w-4 h-4";
      existingIcon.replaceWith(replacement);
      renderIcons();
    }
  };

  window.setLang = function setLang(lang) {
    if (!translations[lang]) lang = "en";
    currentLang = lang;

    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access restrictions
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
    if (btnEn) btnEn.classList.toggle("active", lang === "en");
    if (btnDe) btnDe.classList.toggle("active", lang === "de");
  };

  // Scroll-triggered back-to-top button
  const backToTopBtn = document.getElementById("back-to-top");
  if (backToTopBtn) {
    window.addEventListener(
      "scroll",
      () => {
        const visible = window.scrollY > 360;
        backToTopBtn.classList.toggle("opacity-0", !visible);
        backToTopBtn.classList.toggle("pointer-events-none", !visible);
        backToTopBtn.classList.toggle("translate-y-3", !visible);
        backToTopBtn.classList.toggle("opacity-100", visible);
        backToTopBtn.classList.toggle("pointer-events-auto", visible);
        backToTopBtn.classList.toggle("translate-y-0", visible);
      },
      { passive: true }
    );
  }

  // Initialize UI
  renderIcons();
  window.switchInstallTab(detectDefaultInstallTab());
  window.setLang(currentLang);
})();
