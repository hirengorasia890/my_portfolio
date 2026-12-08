# Hiren Gorasia: portfolio

```powershell
npm install
```

```powershell
npm run dev
```

```powershell
npm run build
```

Live at https://hirengorasia890.github.io/my_portfolio/. Every push to `main` builds and publishes it (`.github/workflows/deploy.yml`).

If the address changes, update `SITE_URL` in `vite.config.js`, so shared links still show the preview picture (`public/og.jpg`).

The build lands in `dist/`. Upload that folder to any static host. Each page also gets its own `.html` file there, so direct links work without server rules.

The site is a React app (React Router), so changing page swaps only the content: the header and the 3D particles stay on screen.

| To change | Edit |
|---|---|
| Page content | `src/pages/` |
| Page titles and descriptions | `src/site.json` |
| Header, menu, opening sequence, contact block | `src/components/` |
| Interactive demos | `src/demos/` |
| Colours for dark and light mode, layout | `src/style.css`, `src/theme.js` |
| 3D shapes and particles | `src/scene.js` |
| Page changes | `src/App.jsx` |
| Scroll animation, 3D scroll link, cursor | `src/lib/` |

Published paper (c) IEEE: do not add the PDF, its text or its figures to this site.
