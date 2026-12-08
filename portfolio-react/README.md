# Tanishq Goyal — Portfolio (React + Vite)

Multi-page portfolio built with React, Vite, and React Router.

## Environment Variables

Copy `.env.example` to `.env` for local overrides or configure in your Vercel project settings:

- `VITE_FORMSPREE_ENDPOINT`: Form endpoint URL for the Contact form (defaults to `https://formspree.io/f/xlgojagk` if unset).
- `VITE_CONTACT_EMAIL`: Contact email address used in `mailto:` links and the Copy Email button (defaults to `tanishq23goyal@gmail.com`).

## Local Development & Build

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Vercel SPA Routing

`vercel.json` configures a catch-all rewrite to `/index.html` so direct refreshes on routes like `/about`, `/projects`, `/experience`, `/skills-certifications`, `/resume`, and `/contact` resolve cleanly. When deploying from the monorepo, set the Vercel **Root Directory** to `portfolio-react`.
