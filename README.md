# The Year We Lived — 2026 → 2027

A cinematic + playful + emotional interactive year-rewind website built with React, Vite, Tailwind CSS and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: **Vite**.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.

The included `vercel.json` enables SPA route fallback.

## Deploy to Render (static site)

- New → Static Site → connect the GitHub repository.
- Build command: `npm install && npm run build`
- Publish directory: `dist`

## Content and fact-checking

The timeline currently contains a mixture of broad 2026 story prompts and clearly labelled everyday-life / playful moments. It is a prototype, not a fully sourced historical archive. Before publishing a definitive year-in-review, replace or verify every real-world event card using reliable sources and add source URLs to the relevant month data.

## Customise

Edit `src/data.js` to change month themes, cards, moods and links. No backend or API key is required.
