# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Static HTML/CSS resume — no framework, no build step for the page itself. All content lives directly in `index.html`. A small Node script (`generate-pdf.js`, Puppeteer) renders the page to `CV.pdf`.

## Running locally

Serve the folder locally (fonts and image are loaded relatively):

```bash
npx serve .
# or
python -m http.server 8080
```

## Architecture

- **`index.html`** — the complete resume content and markup. Edit this to change any text.
- **`style.css`** — two-column A4 layout. Dark navy sidebar (`#1c2b36`), white content area. Print styles in `@media print` clamp `html/body` to `297mm` with `overflow: hidden` to prevent Firefox from generating a blank second page.

## Assets

- `fonts/` — Inter Regular/Medium/Bold woff2, self-hosted (no CDN)
- `image.jpg` — profile photo
- Icons — Font Awesome 6 free via cdnjs (`fa-solid`, `fa-brands`)

## PDF export

- **Automatic:** every push to `main` runs `.github/workflows/generate-pdf.yml` (`npm run generate-pdf`) and publishes `CV.pdf` as the GitHub release `latest`.
- **Locally:** `npm install && npm run generate-pdf` writes `CV.pdf` (gitignored).
- **By hand:** `Ctrl+P` → Margins: **None** → Print to PDF. Use Chrome/Edge for best results. Firefox works but use "Save to PDF" not "Microsoft Print to PDF". The `@page { margin: 0 }` rule and `print-color-adjust: exact` ensure the dark sidebar prints correctly.
