# johnography.github.io

John Sullivan's technical portfolio, a single-page React app built with Vite.

## Develop

```bash
npm install
npm run dev
```

`npm run dev` serves `src/index.html` with hot reload.

## Build and deploy

```bash
npm run build
```

The build writes `dist/bundle.js`, `dist/bundle.css`, and `dist/assets/`. GitHub Pages serves the repo root, and the root `index.html` loads those files, so commit `dist/` along with your source changes and push to `master`.
