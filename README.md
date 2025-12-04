# Editor Website Portfolio

Personal portfolio site for lucifering — a video editor and creator.

This repository contains the Vite + React + TypeScript site used to showcase video projects, clients, and a contact form connected to Supabase.

## Features

- React + TypeScript frontend built with Vite
- Tailwind-style utility classes and small custom CSS/animations
- Work showcase with video thumbnail/poster support
- Contact form that inserts into Supabase `project_inquiries`
- Social preview metadata (Open Graph / Twitter Card) in `index.html`
- Favicons and simple SVG favicon included in `public/`

## Quick start (development)

1. Install dependencies

```powershell
npm install
```

2. Start dev server

```powershell
npm run dev
```

3. Open the Local URL shown by Vite (e.g. `http://localhost:5173`)

## Build (production)

```powershell
npm run build
```

Build output is written to `dist/`. A `dist.zip` file may already be present for drag-and-drop deployments (Netlify).

## Environment variables

Create a `.env` file in the project root (this repo has `.env` in `.gitignore`) with the following keys for Supabase usage:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=public-anon-key
```

Do NOT commit secret keys to the repository. If any key is accidentally exposed, rotate it immediately in the Supabase dashboard.

## Social preview and Linktree compatibility

- The site uses Open Graph and Twitter Card meta tags in `index.html`. For Linktree or social platforms to show the preview image reliably, use an absolute URL for `og:image` and `og:url` once the site is deployed (for example `https://your-domain.com/meta.png`).
- The repo includes `public/meta.png` and `public/me.jpg` used as preview images.
- After deployment, validate previews with:
  - Facebook Sharing Debugger: https://developers.facebook.com/tools/debug/
  - Twitter Card Validator: https://cards-dev.twitter.com/validator

## Favicons

- An SVG favicon is present at `public/favicon.svg` and a PNG fallback is at `public/clients/papa-prints.png`.
- For maximum compatibility, you may generate a `favicon.ico` and PNG 16x16/32x32 files from the SVG.

## Supabase table

The contact form inserts rows into the `project_inquiries` table. Recommended schema (SQL snippet in `supabase/migrations/20251130182257_create_project_inquiries.sql`):

- `id` UUID primary key (default `gen_random_uuid()`)
- `name` text
- `email` text
- `message` text
- `created_at` timestamp

Ensure RLS and insert policies allow your desired behavior.

## Deployment

- Netlify: drag-and-drop `dist/` or connect the GitHub repo and set the build command to `npm run build` and publish directory to `dist`.
- Vercel: connect repo, set framework to Vite, and deploy.

## License

Add a license file if needed (e.g., MIT)

## Contact

If you want help setting up CI, an Edge Function for email notifications, or to generate additional favicons/preview images, tell me and I can add the files and configuration.
