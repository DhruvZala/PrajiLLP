# Praji Projects LLP – React + Vite + Tailwind

## Scripts

- `npm run dev` – start dev server
- `npm run build` – production build to `dist/`
- `npm run preview` – preview the `dist/` build locally
- `npm run lint` – run ESLint

## Tailwind CSS

- Tailwind is configured inline in Vite’s PostCSS with directives in `src/index.css`.
- Purge is automatic based on `tailwind.config.cjs` `content` globs.

## Build/Deploy

1. Install dependencies: `npm install`
2. Build: `npm run build`
3. Deploy `dist/` to static hosting (Netlify, Vercel, GitHub Pages, Nginx). `dist/index.html` is the entry.

## Notes

- Config files are CommonJS (`*.cjs`) to avoid ESM issues.
- Mobile navigation uses an off-canvas drawer with backdrop and body-scroll lock.
- Styles are composed with Tailwind. Main UI in `src/App.tsx`.
