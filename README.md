# Shreyas Uday Govalkar — Portfolio

A premium, cinematic developer portfolio built with React, Vite, Tailwind CSS,
Framer Motion and Supabase. Every piece of content on the public site — the
profile, projects, skills, interests, links and contact details — is editable
from a full admin dashboard at `/admin`.

## Stack

- React 19 + Vite
- Tailwind CSS v4
- Framer Motion (scroll reveals, magnetic CTAs, page transitions)
- React Router
- Supabase (Postgres + Auth + Storage)
- Lucide icons

## Getting started

```bash
npm install
npm run dev
```

The site runs immediately with **no setup required**. Without Supabase
credentials it runs in **local demo mode**:

- Content is seeded from `src/data/seed.js` and persisted to `localStorage`
  so admin edits survive a refresh.
- `/admin` sign-in accepts **any email** and the password `shreyas2026`
  (override with `VITE_DEMO_ADMIN_PASSWORD` in `.env.local`).
- Image uploads are stored as data URLs in the browser instead of Supabase
  Storage.

This means the admin dashboard, every CRUD flow and every upload button are
fully clickable and functional today, without a backend.

## Connecting a real Supabase project

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor → New query**, paste the contents of
   [`supabase/schema.sql`](./supabase/schema.sql), and run it. This creates
   every table, seeds the singleton profile/settings rows, enables Row Level
   Security with public-read / admin-write policies, and creates the three
   storage buckets (`profile-images`, `project-images`, `interest-images`).
3. Copy `.env.example` to `.env.local` and fill in your project's URL and
   anon key (**Project Settings → API**):

   ```bash
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...
   ```

4. Create your admin user under **Authentication → Users → Add user**, then
   grant it write access by running in the SQL editor:

   ```sql
   insert into admin_users (user_id)
   values ('paste-the-user-uuid-here');
   ```

5. Restart `npm run dev`. The app detects the env vars automatically —
   `src/lib/store.js` switches every read/write from `localStorage` to real
   Postgres queries with **no component code changes**, and `/admin/login`
   switches from the demo password to real Supabase Auth.

The service role key is never used or exposed anywhere in this app — only
the public anon key, which is safe to ship to the browser because every
table is protected by the RLS policies in `schema.sql`.

## Project structure

```
src/
├── components/       shared UI (Nav, Footer, ProjectCard, cursor, reveals…)
│   └── sections/      Hero, About, Skills, BeyondCode, Work, Contact
├── pages/             Home, Projects, ProjectDetail, NotFound
├── layouts/           PublicLayout, AdminLayout
├── admin/
│   ├── pages/          Dashboard, Login, Profile, Projects, Skills,
│   │                   Links, Interests, Contact, Theme
│   ├── components/     ProtectedRoute
│   └── ui/             shared form primitives (TextField, Toggle, Button…)
├── lib/               supabase.js, store.js (data layer), auth.jsx, toast.jsx
├── data/              seed.js — demo-mode content, mirrors the SQL schema
└── styles/            index.css — design tokens (color, type, motion)
```

## Design system

Tokens live in `src/styles/index.css` under `@theme`:

- Background `#0a0908`, primary text `#f4f1ea`, accent `#c9a876` (warm champagne)
- Display type: Instrument Serif · UI type: Manrope · Mono/labels: JetBrains Mono
- `prefers-reduced-motion` is respected globally

Theme colors and animation intensity are also editable from `/admin/theme`
and apply at runtime via CSS custom properties.

## Scripts

```bash
npm run dev       # start dev server
npm run build     # production build to dist/
npm run preview   # preview the production build
npm run lint      # oxlint
```
