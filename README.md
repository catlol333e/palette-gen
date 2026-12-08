[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
[![Donate](https://img.shields.io/badge/donate-crypto-orange.svg)](#support)

# Palette Generator

A free, lightweight color palette generator for designers. Upload any image and instantly get a palette of HEX colors — no signup, no limits, no tracking.

## Features

- 🎨 **Extract colors from any image** — just drag and drop
- 🧠 **Smart color grouping** — shows visually distinct colors, not hundreds of near-identical shades
- 📋 **One-click copy** — click any color to copy its HEX code
- 🌍 **Multi-language** — Russian, English, Spanish
- ⚡ **Lightweight** — pure HTML/CSS/JS for the web, native WebKit for the desktop
- 🔒 **100% offline** — everything runs locally, no server, no uploads
- 🆓 **Free forever** — no accounts, no limits, no ads

## Web Version

You can use the online version right now in your browser:  
**[https://catlol333e.github.io/palette-gen/](https://catlol333e.github.io/palette-gen/)**

## Download (Linux)

If you want to use the app offline without a browser, download the latest release from the **[Releases page](https://github.com/catlol333e/palette-gen/releases)**.

Two versions are available:

### 1. AppImage (recommended)
- Single file, no installation required.
- Download `palette-gen-offline-x86_64.AppImage`.
- Make it executable: `chmod +x palette-gen-offline-x86_64.AppImage`
- Run it: `./palette-gen-offline-x86_64.AppImage`

### 2. tar.gz archive
- Download `palette-gen-offline-linux.tar.gz`.
- Extract: `tar -xzvf palette-gen-offline-linux.tar.gz`
- Run: `cd PaletteOffline && ./AppRun`

### 📋 Requirements
Both offline versions use your system's native WebKit engine to keep the file size small. You need these libraries installed:

- `webkit2gtk-4.1`
- `python-gobject`

**On Arch-based distros (CachyOS, Manjaro, EndeavourOS):**
```bash
sudo pacman -S webkit2gtk-4.1 python-gobject
