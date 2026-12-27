<p align="center">
  <a href="https://github.com/jeremykenedy/ion-vault#gh-light-mode-only"><picture><source media="(max-width: 600px) and (prefers-reduced-motion: reduce)" srcset="art/banner-mobile-still-light.eb7b5d722e86.svg"><source media="(prefers-reduced-motion: reduce)" srcset="art/banner-still-light.68fbf2ece613.svg"><source media="(max-width: 600px)" srcset="art/banner-mobile-light.240430e514e7.svg"><img src="art/banner-light.28c7c5a02109.svg#gh-light-mode-only" alt="Ion Vault" width="800"></picture></a>
  <a href="https://github.com/jeremykenedy/ion-vault#gh-dark-mode-only"><picture><source media="(max-width: 600px) and (prefers-reduced-motion: reduce)" srcset="art/banner-mobile-still-dark.8854e0958d17.svg"><source media="(prefers-reduced-motion: reduce)" srcset="art/banner-still-dark.b253fd04d14f.svg"><source media="(max-width: 600px)" srcset="art/banner-mobile-dark.74d90edac1e2.svg"><img src="art/banner-dark.82456bb40549.svg#gh-dark-mode-only" alt="Ion Vault" width="800"></picture></a>
</p>

<p align="center">A flight through a polished steel tunnel.</p>

<p align="center"><strong><a href="https://github.com/jeremykenedy/fire-tv-toolkit#desktop-app">Install with Fire TV Toolkit</a></strong><br>Download Toolkit for macOS, Windows or Linux, connect your TV and open <a href="https://github.com/jeremykenedy/fire-tv-toolkit/blob/main/docs/DESKTOP.md#install-all-screensavers">Screensavers</a>.</p>

<p align="center">
  <a href="https://github.com/jeremykenedy/ion-vault/actions/workflows/ci.yml"><img src="https://github.com/jeremykenedy/ion-vault/actions/workflows/ci.yml/badge.svg" alt="Build and coverage"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-Apache_2.0-blue.svg" alt="Apache 2.0"></a>
</p>
<p align="center">
  <a href="https://github.com/jeremykenedy"><img src="https://img.shields.io/github/followers/jeremykenedy?label=Follow" alt="Follow on GitHub"></a>
  <a href="https://github.com/jeremykenedy/ion-vault/stargazers"><img src="https://img.shields.io/github/stars/jeremykenedy/ion-vault?label=Star" alt="Star on GitHub"></a>
  <a href="https://github.com/sponsors/jeremykenedy"><img src="https://img.shields.io/badge/Sponsor-GitHub-pink.svg" alt="Sponsor on GitHub"></a>
</p>

[Download Ion Vault 1.1.0](https://github.com/jeremykenedy/ion-vault/releases/tag/v1.1.0) and choose **Preview animation** to try it on your TV. If you enjoy it, please star this repository on GitHub.

[![Ion Vault 1.1.0 steel tunnel on Google TV API 34](art/screenshots/preview-1.1.0-api34.png)](docs/CONFIGURATION.md)

## Table of contents

- [Features](#features)
- [Requirements](#requirements)
- [Installation](#installation)
- [Fire TV Toolkit](#fire-tv-toolkit)
- [Documentation](#documentation)
- [License](#license)

## Features

| Feature | What you can do | Guide |
| --- | --- | --- |
| Tunnel geometry | Fly through an octagonal, square or round passage. | [Profiles](docs/CONFIGURATION.md) |
| Surface and light | Choose material, reflections, rails and moving light patterns. | [Materials](docs/CONFIGURATION.md) |
| Camera | Adjust pace, direction, path, width and field of view. | [Flight controls](docs/CONFIGURATION.md) |
| Atmosphere | Set palette, brightness and fog. | [Lighting](docs/CONFIGURATION.md) |
| Performance | Choose rendering resolution and frame rate target. | [Quality](docs/CONFIGURATION.md) |

## Requirements

Android 6.0 (API 23) or newer with OpenGL ES 2.0. The installer needs Python 3 and ADB with an authorized TV connection. See the [device checks](docs/VERIFICATION.md) for measured results.

## Installation

Download [the APK and checksum](https://github.com/jeremykenedy/ion-vault/releases/tag/v1.1.0). From a checkout of this repository, the guided installer can also download and check the latest release.

```sh
python3 install.py --serial YOUR_TV_IP:5555
```

Open **Ion Vault** and choose **Preview animation**. Press Back to return. Use your TV's screensaver picker to make Ion Vault active. Installing it leaves the current screensaver and sleep timer in place.

Repeat the installer command to update without deleting preferences. Select another screensaver before uninstalling with `python3 install.py --serial YOUR_TV_IP:5555 --uninstall`. The installer does not change screensaver selection or TV timers. Uninstalling removes this app's preferences.

## Fire TV Toolkit

[Fire TV Toolkit](https://github.com/jeremykenedy/fire-tv-toolkit) provides guided ADB setup, screensaver installation, launcher choices, TV timers and supported settings protection.

```sh
git clone https://github.com/jeremykenedy/fire-tv-toolkit.git
cd fire-tv-toolkit
node setup.js
```

Use a Toolkit version that lists `ion-vault`. The install command also updates an existing copy. Select a different screensaver before removal.

```sh
firetv-screensavers --install=ion-vault --yes
firetv-set-screensaver --set=ion-vault --yes
firetv-screensavers --uninstall=ion-vault --yes --force
```

Fire TV UI discovers an installed protected DreamService and opens its app-owned settings. If your download catalog omits Ion Vault, use the standalone installer above.

## Documentation

- [Controls and screenshots](docs/CONFIGURATION.md)
- [Device checks](docs/VERIFICATION.md)
- [Build and tests](docs/BUILDING.md)
- [Integration guide](docs/INTEGRATION.md)
- [Current release notes](docs/v1.1.0.md)
- [Previous release notes](docs/v1.0.0.md)

## License

Ion Vault is licensed under the [Apache License 2.0](LICENSE). See [NOTICE](NOTICE).
