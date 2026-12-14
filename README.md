# AcKeskin.github.io

Portfolio of Ali Can Keskin, live at https://ackeskin.github.io.

Software engineer in real-time XR streaming (C++, OpenXR, WebRTC). The site covers my work, projects, side hustles and two live AI demos.

## What's on it

- **Experience**: Hololight, Simovate and earlier roles.
- **Projects**: Procedural Planets, Black Den, Canvas Deck, contexture and more. Private projects get a longer write-up since there's no code to read.
- **Side hustles**: Obsidian plugins, Minecraft mods (TAck and add-ons) and House of Coin, with download counts.
- **Ask**: live [rag-demo](https://github.com/AcKeskin/rag-demo) and [agent-demo](https://github.com/AcKeskin/agent-demo) widgets that answer questions about my work.
- **Resume**: [docs/Ali_Can_Keskin_Resume.pdf](docs/Ali_Can_Keskin_Resume.pdf).
- **House of Coin builds**: Windows, Linux and Android on the [house-of-coin release](https://github.com/AcKeskin/AcKeskin.github.io/releases/tag/house-of-coin).

## Structure

| Path | What |
| --- | --- |
| `index.html` | The whole page |
| `assets/css/site.css`, `assets/js/site.js` | Styles and scripts |
| `images/`, `videos/` | Project media |
| `docs/` | Resume PDF and graduation report |
| `scripts/update-downloads.mjs` | Refreshes plugin and mod download counts |
| `.github/workflows/update-downloads.yml` | Runs that script daily, commits only on change |

## Working on it

Plain HTML, CSS and JS, no build step. Open `index.html` in a browser to preview. Push to `main` to deploy with GitHub Pages.

To add a plugin or mod, copy a row in Side hustles and set `data-dl="obsidian:<id>"` or `data-dl="curseforge:<slug>"`. Totals update on the next run.

The resume PDF is built from a separate LaTeX source and copied into `docs/`.
