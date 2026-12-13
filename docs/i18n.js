window.CAPTAIN_TRANSLATIONS = {
  en: {
    "meta.title": "Captain — Documentation",
    "meta.description":
      "Documentation for Captain, a desktop launcher for Radar with native in-app Teleport sign-in via tsh, a local Kubernetes proxy, and five-slot view palettes.",

    "a11y.skip": "Skip to main content",

    "nav.releases": "Releases",
    "nav.contents": "On this page",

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
    "overview.download": "Download v1.2.0",
    "overview.install_link": "Install guide",
    "overview.changelog": "Changelog",
    "overview.p1":
      "Captain starts <code>radar</code> (or <code>kubectl-radar</code>) on your machine and signs you in to Teleport through the system <code>tsh</code> CLI. When a Teleport session is missing, expired, or revoked, Captain opens a sign-in screen directly inside the app — password, hardware security key, and one-time code stay there, with no browser window and no Teleport Connect.",
    "overview.p2":
      "After signing in, Captain can load every Kubernetes cluster your Teleport account is allowed to use and embeds Radar behind a local loopback proxy. The Captain interface is available in English and German.",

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
      'Download the package for your platform from <a href="https://github.com/dech-nik/Captain/releases" target="_blank" rel="noopener noreferrer">GitHub Releases</a>. Because the app is not code-signed, your operating system may ask you to confirm the first launch.',
    "install.macos_steps":
      "Open the <code>.dmg</code> and drag Captain to Applications (or unzip the <code>.zip</code> and move <code>Captain.app</code> there). If macOS blocks the first launch, right-click the app, choose <strong>Open</strong>, and confirm — or clear the quarantine attribute:",
    "install.windows_steps":
      "Run the NSIS installer (<code>.exe</code>), choose an installation folder, and start Captain from the Start menu. Verify that <code>tsh</code> and <code>radar</code> are on your <code>PATH</code> (or configure custom paths in Captain settings):",
    "install.linux_steps":
      "Install the Debian package with <code>apt</code> or make the AppImage executable and run it directly:",

    "action.copy": "Copy",
    "action.copied": "Copied",

    "teleport.title": "Teleport sign-in",
    "teleport.intro":
      "Captain runs your system tsh CLI in an integrated session whenever Teleport authentication is required. No external browser tab or Teleport Connect instance is needed.",
    "teleport.mfa":
      "<strong>Second factors</strong> — Supports hardware security keys (YubiKey / FIDO2 with PIN), platform passkeys / Touch ID, authenticator codes (TOTP), or automatic cluster selection.",
    "teleport.identity":
      "<strong>Saved identity</strong> — Configure a default Teleport proxy address, username, and preferred MFA method under <strong>Settings → Teleport &amp; identity</strong> to avoid falling back to the local OS user.",
    "teleport.sync":
      "<strong>Automatic cluster sync</strong> — Runs <code>tsh kube login --all</code> after sign-in so every permitted Kubernetes context becomes available immediately.",
    "teleport.console":
      "<strong>Diagnostic console</strong> — Toggle the embedded interactive <code>tsh</code> terminal inside the sign-in dialog whenever you want to inspect raw CLI output.",

    "palettes.title": "View palettes",
    "palettes.intro":
      "Press <kbd>Cmd/Ctrl</kbd> + <kbd>P</kbd> to open Captain's horizontal five-slot palette directly over a subtly blurred Radar workspace.",
    "palettes.slots":
      "<strong>Five views per palette</strong> — Each card stores a cluster, namespace scope, and Radar view (workloads, topology, Helm, GitOps, issues, and more).",
    "palettes.drag":
      "<strong>Drag and drop</strong> — Drag a saved card onto the current live view (highlights green) to open it in place, or onto the bin (highlights red) to remove it.",
    "palettes.multiple":
      "<strong>Named &amp; lockable palettes</strong> — Organize views into separate palettes (such as <em>Production</em>, <em>Incident</em>, or <em>Staging</em>), switch with <kbd>←</kbd> / <kbd>→</kbd>, and lock palettes against accidental edits.",

    "shortcuts.title": "Keyboard shortcuts",
    "shortcuts.intro":
      "All shortcuts can be customized under <strong>Settings → Controls</strong>. Captain warns if a binding conflicts with Radar's reserved shortcuts (<code>Cmd/Ctrl+K</code>, <code>Ctrl+Shift+D</code>).",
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
      "Radar talks only to a local Go proxy (k8s-proxy) over loopback TLS. That proxy uses your real kubeconfig and Teleport credentials, and reports whichever cluster Radar is querying so Captain tracks the active context live without polling.",
    "arch.auth":
      "<strong>Expired or revoked Teleport credentials</strong> — Captain opens the in-app sign-in screen and reconnects Radar automatically once authenticated.",
    "arch.rbac":
      "<strong>Kubernetes permission errors</strong> — Passed through unchanged as normal RBAC errors inside Radar.",
    "arch.offline":
      "<strong>Unreachable clusters</strong> — Stay offline instead of triggering repeated login prompts.",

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
    "overview.download": "Download v1.2.0",
    "overview.install_link": "Installationsanleitung",
    "overview.changelog": "Changelog",
    "overview.p1":
      "Captain startet <code>radar</code> (oder <code>kubectl-radar</code>) lokal und meldet dich über die installierte <code>tsh</code>-CLI bei Teleport an. Fehlt die Sitzung, ist sie abgelaufen oder widerrufen, öffnet Captain die Anmeldung direkt in der App — Passwort, Security-Key und Einmalcode bleiben dort, ganz ohne Browserfenster und ohne Teleport Connect.",
    "overview.p2":
      "Nach der Anmeldung kann Captain alle Kubernetes-Cluster laden, auf die dein Teleport-Benutzer Zugriff hat, und bettet Radar hinter einem lokalen Loopback-Proxy ein. Die Oberfläche von Captain ist auf Englisch und Deutsch verfügbar.",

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
      'Lade das passende Paket von den <a href="https://github.com/dech-nik/Captain/releases" target="_blank" rel="noopener noreferrer">GitHub Releases</a> herunter. Da die App nicht signiert ist, kann dein Betriebssystem beim ersten Start nachfragen.',
    "install.macos_steps":
      "Die <code>.dmg</code> öffnen und Captain nach Programme ziehen (oder die <code>.zip</code> entpacken und <code>Captain.app</code> dorthin legen). Blockiert macOS den ersten Start, per Rechtsklick <strong>Öffnen</strong> wählen und bestätigen — oder das Quarantäne-Attribut entfernen:",
    "install.windows_steps":
      "Den NSIS-Installer (<code>.exe</code>) starten, Zielordner wählen und Captain über das Startmenü öffnen. Prüfe anschließend, ob <code>tsh</code> und <code>radar</code> im <code>PATH</code> liegen (oder hinterlege die Pfade in den Captain-Einstellungen):",
    "install.linux_steps":
      "Das Debian-Paket per <code>apt</code> installieren oder das AppImage ausführbar machen und direkt starten:",

    "action.copy": "Kopieren",
    "action.copied": "Kopiert",

    "teleport.title": "Teleport-Anmeldung",
    "teleport.intro":
      "Captain nutzt deine installierte tsh-CLI in einer integrierten Sitzung, sobald eine Teleport-Authentifizierung nötig ist. Weder Browser-Tabs noch Teleport Connect werden benötigt.",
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
      "Mit <kbd>Cmd/Ctrl</kbd> + <kbd>P</kbd> öffnest du die horizontale 5-Slot-Palette direkt über dem sanft weichgezeichneten Radar-Arbeitsbereich.",
    "palettes.slots":
      "<strong>Fünf Ansichten pro Palette</strong> — Jede Karte speichert Cluster, Namespace-Bereich und Radar-Ansicht (Workloads, Topologie, Helm, GitOps, Probleme u. v. m.).",
    "palettes.drag":
      "<strong>Drag &amp; Drop</strong> — Ziehe eine gespeicherte Karte auf die aktuelle Live-Ansicht (wird grün), um sie direkt zu öffnen, oder auf den Papierkorb (wird rot), um sie zu entfernen.",
    "palettes.multiple":
      "<strong>Benannte &amp; sperrbare Paletten</strong> — Sortiere Ansichten in eigene Paletten (z. B. <em>Produktion</em>, <em>Incident</em>, <em>Staging</em>), wechsle mit <kbd>←</kbd> / <kbd>→</kbd> und sperre Paletten gegen versehentliche Änderungen.",

    "shortcuts.title": "Tastenkürzel",
    "shortcuts.intro":
      "Alle Tastenkürzel lassen sich unter <strong>Einstellungen → Steuerung</strong> anpassen. Captain warnt bei Konflikten mit reservierten Radar-Kürzeln (<code>Cmd/Ctrl+K</code>, <code>Ctrl+Shift+D</code>).",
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
      "Radar spricht ausschließlich mit einem lokalen Go-Proxy (k8s-proxy) über Loopback-TLS. Der Proxy verwendet deine echte Kubeconfig samt Teleport-Zugangsdaten und meldet den aktuell genutzten Cluster live an Captain zurück — ganz ohne Polling.",
    "arch.auth":
      "<strong>Abgelaufene oder widerrufene Teleport-Zugangsdaten</strong> — Captain öffnet die Anmeldung in der App und verbindet Radar danach automatisch neu.",
    "arch.rbac":
      "<strong>Kubernetes-Berechtigungsprobleme</strong> — Bleiben unverändert normale RBAC-Fehler innerhalb von Radar.",
    "arch.offline":
      "<strong>Unerreichbare Cluster</strong> — Bleiben offline, statt wiederholte Login-Schleifen auszulösen.",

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
