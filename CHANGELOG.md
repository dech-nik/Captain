# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.3.2] - 2026-12-17

### Fixed

- Dropping a saved view deletes it across an area the size of the current view. The trash icon stays the same, and the view highlights before the pointer is exactly on it.

## [1.3.1] - 2026-12-14

### Fixed

- Links clicked in Radar open in the OS default browser instead of spawning a second Captain window or replacing Radar in place.

## [1.3.0] - 2026-12-14

### Added

- Saved views recognize the Radar pages and Kubernetes resources that were previously stored as generic custom resources, including Ingress, Gateway API, service-mesh routes, CloudNativePG, capacity, compare, and investigations.
- Palette cards for capacity, database, compare, and investigations.

### Fixed

- Opening a saved view restores namespace scope, resource filters, and the target cluster instead of dropping them during navigation.

## [1.2.0] - 2026-12-13

### Added

- English is the default language. Settings can switch Captain’s own interface between English and German. Radar’s embedded interface is unchanged.

## [1.1.0] - 2026-11-13

### Added

- Five-slot palette of saved views, with shortcuts and a settings section.
- Opening a saved view in place over the live Radar workspace, with that workspace blurred behind Captain overlays.
- Dragging a saved view onto the current view to open it. The card turns green over the current view and red over the bin.
- Live cluster tracking: the local proxy reports the cluster Radar is using, so Captain follows that cluster without polling.

## [1.0.0] - 2026-11-11

### Added

- Desktop launcher for Radar with native Teleport sign-in through the `tsh` CLI.
- In-app login flow covering password, security-key, and one-time-code authentication — no browser window, no Teleport Connect.
- Kubernetes cluster discovery for every cluster the signed-in Teleport user is allowed to use.
- Local proxy that bridges Radar to the machine's kubeconfig and Teleport credentials.
- Cross-platform packages: macOS (`.dmg`, `.zip`), Windows (NSIS installer), and Linux (`.AppImage`, `.deb`).
- Release pipeline that builds and publishes all platform packages on a `v*` tag push.

[1.3.2]: https://github.com/dech-nik/Captain/releases/tag/v1.3.2
[1.3.1]: https://github.com/dech-nik/Captain/releases/tag/v1.3.1
[1.3.0]: https://github.com/dech-nik/Captain/releases/tag/v1.3.0
[1.2.0]: https://github.com/dech-nik/Captain/releases/tag/v1.2.0
[1.1.0]: https://github.com/dech-nik/Captain/releases/tag/v1.1.0
[1.0.0]: https://github.com/dech-nik/Captain/releases/tag/v1.0.0
