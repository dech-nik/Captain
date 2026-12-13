window.CAPTAIN_TRANSLATIONS = {
  en: {
    "meta.title": "Captain – Desktop Launcher for Radar with In-App Teleport Sign-In",
    "meta.description":
      "Captain is a cross-platform desktop launcher for Radar with native in-app Teleport sign-in via tsh, a local Go Kubernetes proxy, and five-slot view palettes.",

    "a11y.skip": "Skip to main content",

    "nav.features": "Features",
    "nav.how": "How it works",
    "nav.install": "Install",

    "hero.badge": "Desktop Launcher for Radar + Teleport",
    "hero.title":
      'Kubernetes clusters<br /><span class="gradient-text">without the Teleport friction.</span>',
    "hero.subtitle":
      "Captain launches Radar on your machine and signs you in to Teleport through tsh right inside the app — password, hardware key, and one-time code stay in one place.",
    "hero.download": "Download v1.2.0",
    "hero.install": "Install & Setup",
    "hero.stat_os": "macOS · Win · Linux",
    "hero.stat_palettes": "View Palettes",
    "hero.stat_license": "Zero Copyleft",
    "hero.stat_bilingual": "Bilingual UI",

    "motivation.title": 'Why <span class="gradient-text">Captain?</span>',
    "motivation.p1":
      "Working with Radar across Teleport-protected Kubernetes clusters usually means jumping back to the terminal whenever a certificate expires, juggling browser popups, or running Teleport Connect on the side.",
    "motivation.p2":
      "Captain wraps Radar in a focused desktop workspace backed by your real kubeconfig and system tsh binary. When a session is missing, expired, or revoked, Captain prompts right inside the app — keeping password, hardware key, and one-time code in one screen — and reconnects Radar as soon as you're back in.",

    "features.title": "Built for daily cluster work",
    "features.subtitle":
      "Everything needed to run Radar smoothly behind Teleport — without bloat.",
    "feature.auth.title": "In-App Teleport Sign-In",
    "feature.auth.desc":
      "Password, YubiKey / FIDO2 with PIN, Touch ID / passkey, and TOTP stay inside Captain. No browser window and no Teleport Connect.",
    "feature.proxy.title": "Local Go Proxy",
    "feature.proxy.desc":
      "Radar talks only to a local loopback proxy using your real kubeconfig. Kubernetes RBAC errors stay RBAC errors; unreachable clusters stay offline.",
    "feature.palettes.title": "Five-Slot View Palettes",
    "feature.palettes.desc":
      "Save cluster → namespace → resource views in named palettes over a blurred Radar view. Drag onto the live view to open, or jump via Alt+1–5.",
    "feature.sync.title": "Automatic Cluster Sync",
    "feature.sync.desc":
      "Loads every Kubernetes cluster your Teleport account can access after sign-in and tracks Radar's active cluster live without polling.",
    "feature.controls.title": "Embedded Console & Shortcuts",
    "feature.controls.desc":
      "Optional interactive tsh diagnostic console during login plus customizable shortcuts with Radar collision warnings.",
    "feature.packaging.title": "Cross-Platform & 0BSD",
    "feature.packaging.desc":
      "Native builds for macOS, Windows, and Linux with English & German UI. Own code under 0BSD with strictly permissive dependencies.",

    "how.title": "How it works",
    "how.subtitle":
      "Radar talks only to a local proxy — keeping credentials, hardware keys, and cluster states clean.",
    "how.step1.title": "Embedded Radar UI",
    "how.step1.desc":
      "Captain launches your local radar binary and embeds it with live overlays, blurred backdrops, and five-slot view palettes.",
    "how.step2.title": "Local Go Proxy",
    "how.step2.desc":
      "Bridges Radar to your real kubeconfig over loopback TLS, tracks the active cluster, and detects expired Teleport sessions.",
    "how.step3.title": "System tsh & Kubeconfig",
    "how.step3.desc":
      "Uses your installed tsh CLI for FIDO2 hardware keys, passkeys, and TOTP, then syncs clusters and reconnects Radar.",
    "how.semantics.title": "Predictable error handling",
    "how.semantics.auth":
      '<strong class="text-zinc-200">Expired or revoked Teleport session</strong> — Captain opens the in-app login screen and reconnects Radar automatically.',
    "how.semantics.rbac":
      '<strong class="text-zinc-200">Kubernetes permission error</strong> — Stays a normal RBAC permission error inside Radar.',
    "how.semantics.offline":
      '<strong class="text-zinc-200">Unreachable cluster</strong> — Stays offline instead of triggering a false sign-in loop.',

    "shortcuts.title": "Default shortcuts",
    "shortcuts.palette": "Toggle five-slot view palettes",
    "shortcuts.slots": "Jump to saved palette slot",
    "shortcuts.settings": "Open Captain settings",
    "shortcuts.login": "Start Teleport sign-in",
    "shortcuts.reconnect": "Refresh cluster connection",

    "install.title": "Install in minutes",
    "install.subtitle":
      "Download the package for your platform from GitHub Releases or run Captain from source.",
    "prereq.required": "Required",
    "prereq.tsh":
      "Performs Teleport sign-in and writes cluster access. Using the system binary keeps hardware-key support intact.",
    "prereq.radar":
      "The Kubernetes workspace Captain embeds (radar or kubectl-radar on PATH or set in Captain settings).",
    "install.tab_source": "From Source",
    "install.macos_desc":
      "Open the .dmg and drag Captain to Applications (or unzip the .zip). Because the app is not code-signed, right-click → Open on first launch or remove the quarantine attribute:",
    "install.windows_desc":
      "Run the NSIS installer (.exe), choose your installation folder, and launch Captain from the Start menu. Since the binary is unsigned, confirm Windows SmartScreen on first launch.",
    "install.source_desc":
      "Prerequisites: Node.js ≥ 22, npm 10+, and Go 1.26+ (for the local Kubernetes proxy).",
    "install.copy": "Copy",
    "install.copied": "Copied!",
    "install.releases_note":
      'All packages and release notes are available on <a href="https://github.com/dech-nik/Captain/releases" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:underline">GitHub Releases</a>.',

    "footer.tagline":
      '<strong class="text-zinc-200 font-semibold">Captain</strong> — Radar desktop launcher with native Teleport sign-in.',
    "footer.releases": "Releases",
    "footer.license": "0BSD License",
    "footer.repo": "Repository"
  },
  de: {
    "meta.title": "Captain – Desktop-Launcher für Radar mit Teleport-Anmeldung in der App",
    "meta.description":
      "Captain ist ein plattformübergreifender Desktop-Launcher für Radar mit integrierter Teleport-Anmeldung über tsh, lokalem Go-Proxy und Ansichts-Paletten.",

    "a11y.skip": "Zum Hauptinhalt springen",

    "nav.features": "Funktionen",
    "nav.how": "So funktioniert es",
    "nav.install": "Installation",

    "hero.badge": "Desktop-Launcher für Radar + Teleport",
    "hero.title":
      'Kubernetes-Cluster<br /><span class="gradient-text">ohne Teleport-Reibung.</span>',
    "hero.subtitle":
      "Captain startet Radar lokal und meldet dich über tsh direkt in der App bei Teleport an — Passwort, Security-Key und Einmalcode bleiben an einem Ort.",
    "hero.download": "Download v1.2.0",
    "hero.install": "Installation & Setup",
    "hero.stat_os": "macOS · Win · Linux",
    "hero.stat_palettes": "Ansichts-Paletten",
    "hero.stat_license": "Kein Copyleft",
    "hero.stat_bilingual": "Zweisprachige UI",

    "motivation.title": 'Warum <span class="gradient-text">Captain?</span>',
    "motivation.p1":
      "Wer Radar mit Teleport-geschützten Kubernetes-Clustern nutzt, landet bei abgelaufenen Zertifikaten ständig wieder im Terminal, in Browser-Popups oder in Teleport Connect.",
    "motivation.p2":
      "Captain bettet Radar in einen fokussierten Desktop-Arbeitsbereich mit deiner echten Kubeconfig und deinem lokalen tsh-Binary ein. Fehlt die Sitzung, ist sie abgelaufen oder widerrufen, fragt Captain direkt in der App nach — Passwort, Hardware-Key und Einmalcode bleiben in einem Fenster — und verbindet Radar danach automatisch neu.",

    "features.title": "Gebaut für den Cluster-Alltag",
    "features.subtitle":
      "Alles, was man für Radar hinter Teleport braucht — kompakt und ohne Ballast.",
    "feature.auth.title": "Teleport-Anmeldung in der App",
    "feature.auth.desc":
      "Passwort, YubiKey / FIDO2 mit PIN, Touch ID / Passkey und TOTP bleiben in Captain. Kein Browserfenster und kein Teleport Connect.",
    "feature.proxy.title": "Lokaler Go-Proxy",
    "feature.proxy.desc":
      "Radar spricht nur mit einem lokalen Loopback-Proxy über deine echte Kubeconfig. RBAC-Fehler bleiben RBAC-Fehler; unerreichbare Cluster bleiben offline.",
    "feature.palettes.title": "5-Slot Ansichts-Paletten",
    "feature.palettes.desc":
      "Speichere Cluster → Namespace → Ressourcen-Ansichten in benannten Paletten über dem weichgezeichneten Radar. Per Drag auf die aktive Ansicht oder per Alt+1–5 öffnen.",
    "feature.sync.title": "Automatischer Cluster-Sync",
    "feature.sync.desc":
      "Lädt nach der Anmeldung alle berechtigten Kubernetes-Cluster aus Teleport und verfolgt den aktiven Cluster in Radar live ohne Polling.",
    "feature.controls.title": "Integrierte Konsole & Kürzel",
    "feature.controls.desc":
      "Optional aufklappbare tsh-Diagnosekonsole beim Login sowie frei belegbare Tastenkürzel mit Konfliktwarnung zu Radar.",
    "feature.packaging.title": "Plattformübergreifend & 0BSD",
    "feature.packaging.desc":
      "Fertige Pakete für macOS, Windows und Linux auf Deutsch & Englisch. Eigener Code unter 0BSD, ausschließlich permissive Bibliotheken.",

    "how.title": "So funktioniert es",
    "how.subtitle":
      "Radar spricht nur mit einem lokalen Proxy — Zugangsdaten, Security-Keys und Cluster-Status bleiben sauber getrennt.",
    "how.step1.title": "Eingebettete Radar-UI",
    "how.step1.desc":
      "Captain startet dein lokales radar-Binary und erweitert es um weichgezeichnete Overlays und 5-Slot Ansichts-Paletten.",
    "how.step2.title": "Lokaler Go-Proxy",
    "how.step2.desc":
      "Verbindet Radar per Loopback-TLS mit deiner echten Kubeconfig, meldet den aktiven Cluster und erkennt abgelaufene Teleport-Sitzungen.",
    "how.step3.title": "System-tsh & Kubeconfig",
    "how.step3.desc":
      "Nutzt deine installierte tsh-CLI für FIDO2-Hardware-Keys, Passkeys und TOTP, synchronisiert Cluster und verbindet Radar neu.",
    "how.semantics.title": "Klare Fehlerbehandlung",
    "how.semantics.auth":
      '<strong class="text-zinc-200">Fehlende oder abgelaufene Teleport-Sitzung</strong> — Captain öffnet den Login in der App und verbindet Radar automatisch neu.',
    "how.semantics.rbac":
      '<strong class="text-zinc-200">Kubernetes-Berechtigungsproblem</strong> — Bleibt ein normales RBAC-Berechtigungsproblem in Radar.',
    "how.semantics.offline":
      '<strong class="text-zinc-200">Unerreichbarer Cluster</strong> — Bleibt offline, statt eine sinnlose Login-Schleife auszulösen.',

    "shortcuts.title": "Standard-Tastenkürzel",
    "shortcuts.palette": "5-Slot Ansichts-Paletten ein-/ausblenden",
    "shortcuts.slots": "Direkt zu Paletten-Slot springen",
    "shortcuts.settings": "Captain-Einstellungen öffnen",
    "shortcuts.login": "Teleport-Anmeldung starten",
    "shortcuts.reconnect": "Cluster-Verbindung erneuern",

    "install.title": "In wenigen Minuten installiert",
    "install.subtitle":
      "Lade das Paket für dein System von den GitHub Releases herunter oder starte Captain aus dem Quellcode.",
    "prereq.required": "Erforderlich",
    "prereq.tsh":
      "Führt die Teleport-Anmeldung aus und schreibt den Cluster-Zugriff. Das System-Binary behält die Hardware-Key-Unterstützung.",
    "prereq.radar":
      "Die Kubernetes-Oberfläche, die Captain einbettet (radar oder kubectl-radar im PATH oder in den Captain-Einstellungen).",
    "install.tab_source": "Aus Quellcode",
    "install.macos_desc":
      "Die .dmg öffnen und Captain nach Programme ziehen (oder die .zip entpacken). Da die App nicht signiert ist, beim ersten Start per Rechtsklick → Öffnen bestätigen oder Quarantäne entfernen:",
    "install.windows_desc":
      "Den NSIS-Installer (.exe) starten, Zielordner wählen und Captain über das Startmenü öffnen. Da die Datei nicht signiert ist, beim ersten Start SmartScreen bestätigen.",
    "install.source_desc":
      "Voraussetzungen: Node.js ≥ 22, npm 10+ und Go 1.26+ (für den lokalen Kubernetes-Proxy).",
    "install.copy": "Kopieren",
    "install.copied": "Kopiert!",
    "install.releases_note":
      'Alle Pakete und Release Notes findest du in den <a href="https://github.com/dech-nik/Captain/releases" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:underline">GitHub Releases</a>.',

    "footer.tagline":
      '<strong class="text-zinc-200 font-semibold">Captain</strong> — Desktop-Launcher für Radar mit nativer Teleport-Anmeldung.',
    "footer.releases": "Releases",
    "footer.license": "0BSD-Lizenz",
    "footer.repo": "Repository"
  }
};
