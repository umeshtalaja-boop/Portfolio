# Smit Limbasiya, portfolio

Personal portfolio: backend systems, generative AI, forecasting and machine learning projects.

Built with React 19, Vite, Tailwind CSS v4, React Router and Motion. Deployed on Vercel.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # serves the built site
```

## Edit content

- Projects, skills, education and links: `src/data.ts`
- Resumes: edit `resume/*.html`, then run `npm run resume` (needs Chrome or Edge) to rebuild the PDFs in `public/resume/`.

## Deploy

Vercel builds the `main` branch with `npm run build` and serves `dist/`. `vercel.json` sends every page route to `index.html` and redirects the old site's URLs (`/experience`, `/projects/<id>`, the old resume PDF) to their new places.
