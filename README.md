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
```
**On Debian/Ubuntu:**
```bash
sudo apt install libwebkit2gtk-4.1-0 python3-gi
```
**Troubleshooting: If the AppImage fails to start with a Disk quota exceeded error, your /tmp  directory may be too small. Run it with a custom temp directory:**
```bash
TMPDIR=~/tmp ./palette-gen-offline-x86_64.AppImage
```
**Run Locally (from source)**
If you want to run the web version locally:
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000

**Note: don't open index.html via file:// — browsers block canvas pixel access on local files. Use a local server.**

**Tech Stack**
Web: Vanilla HTML, CSS, JavaScript, Canvas API for image color extraction

Desktop (Linux): Python + WebKitGTK (wrapped in AppImage/tar.gz)

Dependencies: Zero external libraries for the web version.

### Support
This project is free, open source, and always will be. No ads, no tracking, no paywalls.

If it saves you time and you'd like to say thanks, you can send a small crypto donation. Every bit helps keep the project alive and motivates further development.

**Crypto addresses**

Bitcoin (BTC)
```
bc1qhzvclkls9mfhcurcxt2czmtvct73x0krhpdqw6
```
TRON (TRX / TRC-20)
```
TMrNoSRpW49Qd7LW9mtKAFC2CCPXPLgSFk
```
BNB Smart Chain (BSC) — USDT (BEP-20)
```
0x828becfa6079055f677A22e348d52c34dA47cfc5
```
Solana (SOL)
```
8CKyEt2PyVP8a2RWM1ZtLwnwnzHx9SRKJn6x1NKwebCF
```
### A note on donations
**Donations are voluntary — the tool stays free for everyone regardless**

They are not tax-deductible (this is not a registered charity)

No perks or features are locked behind donations — everything is free

Thank you for using Palette Generator!
