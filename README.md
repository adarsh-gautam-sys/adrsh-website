# Adarsh Gautam — Interactive Desktop Portfolio (`adrsh.dev`)

Personal portfolio and interactive resume website built with React 19, Vite 8, and Tailwind CSS v4.

## Features
- Interactive macOS-inspired desktop canvas with 6 freely draggable monochrome cards framed around a full-bleed portrait backdrop, plus a compact 3-column mobile grid.
- Collapsible morphing top header bar and floating glassmorphic Dock.
- 7 interactive modal windows: Project Case Studies, Open Source (`GSSoC '26`), About Me (with GitHub ASCII portrait toggle), Interactive Resume + PDF download, searchable 16-project Archive, Engineering Field Notes, and Contact.
- Self-hosted assets, strict CSP & security headers (`vercel.json`), keyboard accessibility (`Escape` dismissal, modal focus trap, semantic buttons/dialogs), and `prefers-reduced-motion` support.

## Updating Content
All personal data is isolated under `src/data/`:
- `src/data/profile.js` — bio, education, skills, certifications, links
- `src/data/projects.js` — 6 desktop cards + 16 curated repositories
- `src/data/openSource.js` — open-source stats, repositories, and merged PR highlights
- `src/data/notes.js` — engineering field notes
- `public/Adarsh_Gautam_Resume.pdf` — downloadable PDF resume
- `public/images/wallpaper.webp` — desktop backdrop (`wallpaper.jpg` kept for social `og:image`)

## Commands
```bash
npm install
npm run dev      # Local dev server (http://localhost:5173)
npm run lint     # Oxlint checks
npm test         # Node built-in test suite (data integrity + drag clamping)
npm run build    # Production static build -> dist/
```
