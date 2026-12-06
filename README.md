# palette-gen
Free lightweight color palette generator for designers. Upload any image, get HEX colors instantly. Smart grouping shows distinct colors, not hundreds of shades. One-click copy, RU/EN/ES, 100% offline, no signup, no limits, no tracking. Pure HTML/CSS/JS, zero dependencies.

# Palette Generator

A free, lightweight color palette generator for designers. Upload any image and instantly get a palette of HEX colors — no signup, no limits, no tracking.

## Features

- 🎨 **Extract colors from any image** — just drag and drop
- 🧠 **Smart color grouping** — shows visually distinct colors, not hundreds of near-identical shades
- 📋 **One-click copy** — click any color to copy its HEX code
- 🌍 **Multi-language** — Russian, English, Spanish
- ⚡ **Lightweight** — pure HTML/CSS/JS, no frameworks, no build step
- 🔒 **100% offline** — everything runs in your browser, no server, no uploads
- 🆓 **Free forever** — no accounts, no limits, no ads

## How to use

1. Open the site
2. Drag an image onto the dropzone (or click to select)
3. Click any color to copy its HEX code

That's it.

## Run locally

```bash
python3 -m http.server 8000

Then open http://localhost:8000

Note: don't open index.html via file:// — browsers block canvas pixel access on local files. Use a local server.

Tech stack
Vanilla HTML, CSS, JavaScript

Canvas API for image color extraction

Zero dependencies, zero build tools

Project structure
index.html   — page markup
style.css    — all styling
app.js       — logic: image loading, color extraction, i18n
