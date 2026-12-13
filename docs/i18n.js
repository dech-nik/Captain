window.CAPTAIN_TRANSLATIONS = {
  en: {
    "meta.title": "Captain — Documentation",
    "meta.description":
      "Documentation for Captain, a desktop launcher for Radar with native in-app Teleport sign-in via tsh, a local Kubernetes proxy, and five-slot view palettes.",

    "a11y.skip": "Skip to main content",

    "nav.releases": "Releases",
    "nav.contents": "On this page",

    "toc.group_start": "Get Started",
    "toc.group_usage": "Using Captain",
    "toc.group_reference": "Reference",
    "toc.overview": "Overview",
    "toc.prerequisites": "Prerequisites",
    "toc.installation": "Installation",
    "toc.teleport": "Teleport sign-in",
    "toc.palettes": "View palettes",
    "toc.shortcuts": "Keyboard shortcuts",
    "toc.architecture": "Architecture",
    "toc.source": "Building from source",
    "toc.licensing": "Licensing",

    "overview.lead":
      'A desktop launcher for <a href="https://github.com/skyhook-io/radar" target="_blank" rel="noopener noreferrer">Radar</a> with native in-app <a href="https://goteleport.com/" target="_blank" rel="noopener noreferrer">Teleport</a> sign-in through <code>tsh</code>.',
    "overview.install_cta": "Install Captain",
    "overview.suggest_change": "Suggest a change",
    "overview.copy_md": "Copy Markdown",
    "overview.copied_md": "Copied Markdown",
    "overview.changelog": "Changelog",
    "overview.p1":
      "Captain starts <code>radar</code> (or <code>kubectl-radar</code>) locally and signs you in to Teleport through the system <code>tsh</code> CLI. When a Teleport session is missing, expired, or revoked, Captain opens a sign-in screen directly inside the app — password, hardware security key, and one-time code stay there, with no browser window and no Teleport Connect.",
    "overview.p2":
      "After signing in, Captain loads every Kubernetes cluster your Teleport account is allowed to use and embeds Radar behind a local loopback proxy. Captain's interface is available in English and German.",

    "prereq.title": "Prerequisites",
    "prereq.intro":
      "Captain does not ship Radar or <code>tsh</code>. Both must already be installed on your machine — either on <code>PATH</code> or configured in Captain settings (<kbd>Cmd/Ctrl</kbd> + <kbd>,</kbd>).",
    "prereq.col_tool": "Tool",
    "prereq.col_why": "Purpose",
    "prereq.tsh_desc":
      "Performs the Teleport login and writes cluster access. Using the system binary keeps FIDO2 hardware-key support intact.",
    "prereq.radar_desc": "The local Kubernetes workspace that Captain embeds.",
    "prereq.kubeconfig":
      "Captain reads cluster contexts from your existing kubeconfig (<code>~/.kube/config</code> or <code>KUBECONFIG</code>).",

    "install.title": "Installation",
    "install.intro":
      'Download the package for your operating system below, or browse all versions on <a href="https://github.com/dech-nik/Captain/releases" target="_blank" rel="noopener noreferrer">GitHub Releases</a>.',
    "install.macos_steps":
      "Open the <code>.dmg</code> and drag Captain to Applications (or unzip the <code>.zip</code> and move <code>Captain.app</code> there). If macOS blocks the first launch, right-click the app, choose <strong>Open</strong>, and confirm — or clear the quarantine attribute:",
    "install.windows_steps":
      "Run the NSIS installer (<code>.exe</code>), choose an installation folder, and start Captain from the Start menu. Verify that <code>tsh</code> and <code>radar</code> are on your <code>PATH</code> (or configure custom paths in Captain settings):",
    "install.linux_steps":
      "Install the Debian package with <code>apt</code> or make the AppImage executable and run it directly:",
    "install.unsigned_note":
      "Packages are not code-signed. macOS Gatekeeper or Windows SmartScreen may ask you to confirm the first launch.",

    "action.copy": "Copy",
    "action.copied": "Copied",

    "teleport.title": "Teleport sign-in",
    "teleport.intro":
      "Captain drives your installed tsh CLI inside an integrated overlay whenever Teleport authentication is required — no browser popups and no Teleport Connect.",
    "teleport.mfa":
      "<strong>Second factors</strong> — Supports hardware security keys (YubiKey / FIDO2 with PIN), platform passkeys / Touch ID, authenticator codes (TOTP), or automatic cluster defaults.",
    "teleport.identity":
      "<strong>Saved identity</strong> — Configure a default Teleport proxy, username, and preferred MFA method under <strong>Settings → Teleport &amp; identity</strong> to avoid falling back to your local OS user.",
    "teleport.sync":
      "<strong>Automatic cluster sync</strong> — Runs <code>tsh kube login --all</code> after sign-in so every permitted Kubernetes context becomes available immediately.",
    "teleport.console":
      "<strong>Diagnostic console</strong> — Toggle the embedded interactive <code>tsh</code> terminal directly inside the sign-in screen to inspect raw CLI output.",

    "palettes.title": "View palettes",
    "palettes.intro":
      "Press <kbd>Cmd/Ctrl</kbd> + <kbd>P</kbd> to open Captain's horizontal five-slot palette over a subtly blurred Radar workspace. Try switching palettes or clicking a slot below:",
    "palettes.demo_unlocked": "Unlocked",
    "palettes.demo_locked": "Locked",
    "palettes.demo_all_ns": "All namespaces",
    "palettes.slots":
      "<strong>Five views per palette</strong> — Each card encodes the hierarchy <code>Cluster → Namespace → View</code> and is reachable instantly via <kbd>Alt</kbd> + <kbd>1–5</kbd>.",
    "palettes.drag":
      "<strong>Drag and drop</strong> — Drag a saved card onto the live view (highlights green) to open it in place, or onto the bin (highlights red) to remove it.",
    "palettes.multiple":
      "<strong>Named &amp; lockable</strong> — Switch palettes with <kbd>←</kbd> / <kbd>→</kbd> and lock curated sets against accidental changes.",

    "shortcuts.title": "Keyboard shortcuts",
    "shortcuts.intro":
      "All bindings can be recorded under <strong>Settings → Controls</strong>. Captain warns if a shortcut conflicts with Radar's reserved keys (<code>Cmd/Ctrl+K</code>, <code>Ctrl+Shift+D</code>).",
    "shortcuts.col_action": "Action",
    "shortcuts.col_default": "Default",
    "shortcuts.col_desc": "Description",
    "shortcuts.palette_name": "View palettes",
    "shortcuts.palette_desc": "Show or hide the horizontal five-slot palette",
    "shortcuts.slot_name": "Palette slots",
    "shortcuts.slot_desc": "Jump directly to slot 1–5 of the active palette",
    "shortcuts.settings_name": "Captain settings",
    "shortcuts.settings_desc": "Open or close settings (language, tools, palettes, shortcuts)",
    "shortcuts.login_name": "Teleport sign-in",
    "shortcuts.login_desc": "Start a new Teleport authentication session",
    "shortcuts.reconnect_name": "Refresh cluster",
    "shortcuts.reconnect_desc": "Reload kubeconfig and reconnect the active context",

    "arch.title": "Architecture",
    "arch.intro":
      "Radar talks only to a local Go proxy (k8s-proxy) over loopback TLS. The proxy uses your real kubeconfig and reports the active cluster live without polling. Select a scenario to inspect how Captain handles each state:",
    "arch.tab_healthy": "Active session",
    "arch.tab_expired": "Expired Teleport",
    "arch.tab_rbac": "RBAC 403",
    "arch.tab_offline": "Unreachable",
    "arch.desc_healthy":
      "<strong>Active session</strong> — Requests flow transparently over loopback TLS while <code>k8s-proxy</code> reports Radar's active cluster live to Captain without polling.",
    "arch.desc_expired":
      "<strong>Expired or revoked Teleport session</strong> — <code>k8s-proxy</code> detects the auth failure, Captain opens the in-app <code>tsh</code> sign-in overlay (FIDO2 / Passkey / TOTP), and Radar reconnects automatically.",
    "arch.desc_rbac":
      "<strong>Kubernetes permission error (403)</strong> — Passed straight back to Radar as a normal RBAC error without triggering an unnecessary Teleport login.",
    "arch.desc_offline":
      "<strong>Unreachable cluster</strong> — Stays cleanly offline instead of looping on authentication prompts.",

    "source.title": "Building from source",
    "source.intro":
      "Requires <code>Node.js 22+</code>, <code>npm 10+</code>, and <code>Go 1.26+</code> (for compiling <code>k8s-proxy</code>).",

    "license.title": "Licensing",
    "license.own":
      'Captain\'s own source code is released under <a href="https://github.com/dech-nik/Captain/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">0BSD</a> — no obligations on that code.',
    "license.deps":
      'Bundled libraries are strictly MIT, BSD, ISC, or Apache-2.0 with zero copyleft. Full license texts are kept in <a href="https://github.com/dech-nik/Captain/tree/main/licenses" target="_blank" rel="noopener noreferrer"><code>licenses/</code></a> and mapped in <a href="https://github.com/dech-nik/Captain/blob/main/THIRD-PARTY-NOTICES.md" target="_blank" rel="noopener noreferrer"><code>THIRD-PARTY-NOTICES.md</code></a>.',
    "license.external":
      "<code>tsh</code> and Radar are not included in Captain downloads. They run from your local installation, so Captain does not redistribute them.",

    "footer.copy": "Captain · 0BSD License",
    "footer.contributing": "Contributing"
  },
  de: {
    "meta.title": "Captain — Dokumentation",
    "meta.description":
      "Dokumentation für Captain, einen Desktop-Launcher für Radar mit integrierter Teleport-Anmeldung über tsh, lokalem Kubernetes-Proxy und Ansichts-Paletten.",

    "a11y.skip": "Zum Hauptinhalt springen",

    "nav.releases": "Releases",
    "nav.contents": "Auf dieser Seite",

    "toc.group_start": "Einstieg",
    "toc.group_usage": "Nutzung",
    "toc.group_reference": "Referenz",
    "toc.overview": "Überblick",
    "toc.prerequisites": "Voraussetzungen",
    "toc.installation": "Installation",
    "toc.teleport": "Teleport-Anmeldung",
    "toc.palettes": "Ansichts-Paletten",
    "toc.shortcuts": "Tastenkürzel",
    "toc.architecture": "Architektur",
    "toc.source": "Aus dem Quellcode",
    "toc.licensing": "Lizenzen",

    "overview.lead":
      'Ein Desktop-Launcher für <a href="https://github.com/skyhook-io/radar" target="_blank" rel="noopener noreferrer">Radar</a> mit integrierter <a href="https://goteleport.com/" target="_blank" rel="noopener noreferrer">Teleport</a>-Anmeldung über <code>tsh</code>.',
    "overview.install_cta": "Captain installieren",
    "overview.suggest_change": "Änderung vorschlagen",
    "overview.copy_md": "Markdown kopieren",
    "overview.copied_md": "Markdown kopiert",
    "overview.changelog": "Changelog",
    "overview.p1":
      "Captain startet <code>radar</code> (oder <code>kubectl-radar</code>) lokal und meldet dich über die installierte <code>tsh</code>-CLI bei Teleport an. Fehlt die Sitzung, ist sie abgelaufen oder widerrufen, öffnet Captain die Anmeldung direkt in der App — Passwort, Security-Key und Einmalcode bleiben dort, ganz ohne Browserfenster und ohne Teleport Connect.",
    "overview.p2":
      "Nach der Anmeldung lädt Captain alle Kubernetes-Cluster, auf die dein Teleport-Benutzer Zugriff hat, und bettet Radar hinter einem lokalen Loopback-Proxy ein. Die Oberfläche von Captain ist auf Englisch und Deutsch verfügbar.",

    "prereq.title": "Voraussetzungen",
    "prereq.intro":
      "Captain liefert Radar und <code>tsh</code> nicht mit. Beides muss bereits auf dem Rechner installiert sein — entweder im <code>PATH</code> oder in den Captain-Einstellungen hinterlegt (<kbd>Cmd/Ctrl</kbd> + <kbd>,</kbd>).",
    "prereq.col_tool": "Werkzeug",
    "prereq.col_why": "Zweck",
    "prereq.tsh_desc":
      "Führt die Teleport-Anmeldung aus und schreibt den Cluster-Zugriff. Das System-Binary behält die FIDO2-Hardware-Key-Unterstützung.",
    "prereq.radar_desc": "Die lokale Kubernetes-Oberfläche, die Captain einbettet.",
    "prereq.kubeconfig":
      "Captain liest die Cluster-Kontexte aus deiner vorhandenen Kubeconfig (<code>~/.kube/config</code> oder <code>KUBECONFIG</code>).",

    "install.title": "Installation",
    "install.intro":
      'Lade das passende Paket für dein Betriebssystem herunter oder sieh dir alle Versionen in den <a href="https://github.com/dech-nik/Captain/releases" target="_blank" rel="noopener noreferrer">GitHub Releases</a> an.',
    "install.macos_steps":
      "Die <code>.dmg</code> öffnen und Captain nach Programme ziehen (oder die <code>.zip</code> entpacken und <code>Captain.app</code> dorthin legen). Blockiert macOS den ersten Start, per Rechtsklick <strong>Öffnen</strong> wählen und bestätigen — oder das Quarantäne-Attribut entfernen:",
    "install.windows_steps":
      "Den NSIS-Installer (<code>.exe</code>) starten, Zielordner wählen und Captain über das Startmenü öffnen. Prüfe anschließend, ob <code>tsh</code> und <code>radar</code> im <code>PATH</code> liegen (oder hinterlege die Pfade in den Captain-Einstellungen):",
    "install.linux_steps":
      "Das Debian-Paket per <code>apt</code> installieren oder das AppImage ausführbar machen und direkt starten:",
    "install.unsigned_note":
      "Die Pakete sind nicht signiert. macOS Gatekeeper oder Windows SmartScreen fragen beim ersten Start gegebenenfalls nach einer Bestätigung.",

    "action.copy": "Kopieren",
    "action.copied": "Kopiert",

    "teleport.title": "Teleport-Anmeldung",
    "teleport.intro":
      "Captain steuert deine installierte tsh-CLI in einem integrierten Overlay, sobald eine Teleport-Authentifizierung nötig ist — ohne Browser-Popups und ohne Teleport Connect.",
    "teleport.mfa":
      "<strong>Zwei-Faktor-Verfahren</strong> — Unterstützt Hardware-Sicherheitsschlüssel (YubiKey / FIDO2 mit PIN), Plattform-Passkeys / Touch ID, Authenticator-Codes (TOTP) oder die automatische Server-Vorgabe.",
    "teleport.identity":
      "<strong>Gespeicherte Identität</strong> — Hinterlege Standard-Proxy, Benutzernamen und bevorzugtes MFA-Verfahren unter <strong>Einstellungen → Teleport &amp; Identität</strong>, um keinen Rückfall auf den lokalen OS-Account zu erhalten.",
    "teleport.sync":
      "<strong>Automatischer Cluster-Sync</strong> — Führt nach dem Login <code>tsh kube login --all</code> aus, damit alle berechtigten Kubernetes-Kontexte sofort bereitstehen.",
    "teleport.console":
      "<strong>Diagnose-Konsole</strong> — Im Anmeldedialog lässt sich jederzeit das eingebettete interaktive <code>tsh</code>-Terminal für die direkte CLI-Ausgabe aufklappen.",

    "palettes.title": "Ansichts-Paletten",
    "palettes.intro":
      "Mit <kbd>Cmd/Ctrl</kbd> + <kbd>P</kbd> öffnest du die horizontale 5-Slot-Palette über dem sanft weichgezeichneten Radar-Arbeitsbereich. Probiere es unten direkt aus:",
    "palettes.demo_unlocked": "Entsperrt",
    "palettes.demo_locked": "Gesperrt",
    "palettes.demo_all_ns": "Alle Namespaces",
    "palettes.slots":
      "<strong>Fünf Ansichten pro Palette</strong> — Jede Karte bildet die Hierarchie <code>Cluster → Namespace → Ansicht</code> ab und ist per <kbd>Alt</kbd> + <kbd>1–5</kbd> direkt erreichbar.",
    "palettes.drag":
      "<strong>Drag &amp; Drop</strong> — Ziehe eine gespeicherte Karte auf die Live-Ansicht (wird grün), um sie direkt zu öffnen, oder auf den Papierkorb (wird rot), um sie zu entfernen.",
    "palettes.multiple":
      "<strong>Benannt &amp; sperrbar</strong> — Wechsle Paletten mit <kbd>←</kbd> / <kbd>→</kbd> und sperre kuratierte Sets gegen versehentliche Änderungen.",

    "shortcuts.title": "Tastenkürzel",
    "shortcuts.intro":
      "Alle Tastenkürzel lassen sich unter <strong>Einstellungen → Steuerung</strong> aufnehmen. Captain warnt bei Konflikten mit reservierten Radar-Kürzeln (<code>Cmd/Ctrl+K</code>, <code>Ctrl+Shift+D</code>).",
    "shortcuts.col_action": "Aktion",
    "shortcuts.col_default": "Standard",
    "shortcuts.col_desc": "Beschreibung",
    "shortcuts.palette_name": "Ansichts-Paletten",
    "shortcuts.palette_desc": "Horizontale 5-Slot-Palette ein- oder ausblenden",
    "shortcuts.slot_name": "Paletten-Slots",
    "shortcuts.slot_desc": "Direkt zu Slot 1–5 der aktiven Palette springen",
    "shortcuts.settings_name": "Captain-Einstellungen",
    "shortcuts.settings_desc": "Einstellungen öffnen oder schließen (Sprache, Werkzeuge, Paletten, Kürzel)",
    "shortcuts.login_name": "Teleport-Anmeldung",
    "shortcuts.login_desc": "Neue Teleport-Authentifizierung starten",
    "shortcuts.reconnect_name": "Cluster erneuern",
    "shortcuts.reconnect_desc": "Kubeconfig neu laden und aktiven Kontext wiederverbinden",

    "arch.title": "Architektur",
    "arch.intro":
      "Radar spricht ausschließlich über Loopback-TLS mit dem lokalen Go-Proxy (k8s-proxy). Der Proxy nutzt deine echte Kubeconfig und meldet den aktiven Cluster live ohne Polling. Wähle ein Szenario:",
    "arch.tab_healthy": "Aktive Sitzung",
    "arch.tab_expired": "Teleport abgelaufen",
    "arch.tab_rbac": "RBAC 403",
    "arch.tab_offline": "Unerreichbar",
    "arch.desc_healthy":
      "<strong>Aktive Sitzung</strong> — Anfragen laufen transparent über Loopback-TLS, während <code>k8s-proxy</code> den aktiven Cluster aus Radar live ohne Polling an Captain meldet.",
    "arch.desc_expired":
      "<strong>Abgelaufene oder widerrufene Teleport-Sitzung</strong> — <code>k8s-proxy</code> erkennt den Auth-Fehler, Captain öffnet das <code>tsh</code>-Login-Overlay (FIDO2 / Passkey / TOTP) und verbindet Radar automatisch neu.",
    "arch.desc_rbac":
      "<strong>Kubernetes-Berechtigungsproblem (403)</strong> — Wird unverändert als normaler RBAC-Fehler in Radar angezeigt, ohne ein unnötiges Teleport-Login auszulösen.",
    "arch.desc_offline":
      "<strong>Unerreichbarer Cluster</strong> — Bleibt sauber offline, statt wiederholte Anmelde-Schleifen auszulösen.",

    "source.title": "Aus dem Quellcode",
    "source.intro":
      "Erfordert <code>Node.js 22+</code>, <code>npm 10+</code> und <code>Go 1.26+</code> (zum Bauen von <code>k8s-proxy</code>).",

    "license.title": "Lizenzen",
    "license.own":
      'Der eigene Quellcode von Captain steht unter <a href="https://github.com/dech-nik/Captain/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">0BSD</a> — ohne Pflichten für diesen Code.',
    "license.deps":
      'Mitgelieferte Bibliotheken nutzen ausschließlich MIT, BSD, ISC oder Apache-2.0 — kein Copyleft. Alle Lizenztexte liegen unter <a href="https://github.com/dech-nik/Captain/tree/main/licenses" target="_blank" rel="noopener noreferrer"><code>licenses/</code></a> und sind in <a href="https://github.com/dech-nik/Captain/blob/main/THIRD-PARTY-NOTICES.md" target="_blank" rel="noopener noreferrer"><code>THIRD-PARTY-NOTICES.md</code></a> zugeordnet.',
    "license.external":
      "<code>tsh</code> und Radar sind nicht im Download enthalten. Sie laufen aus deiner lokalen Installation, Captain gibt sie nicht weiter.",

    "footer.copy": "Captain · 0BSD-Lizenz",
    "footer.contributing": "Mitwirken"
  }
};
