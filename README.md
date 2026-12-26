# Mohabbat Ali: portfolio

Next.js 16, React Three Fiber, Tailwind CSS 4 and Supabase.

The site works without a database: it shows the content in `src/content`. Connect Supabase to receive contact messages and to edit everything from `/admin`.

## Run it

```powershell
npm install
npm run dev
```

Open http://localhost:3200.

## Connect Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor**, paste all of `supabase/migrations/0001_portfolio.sql` and run it. Do the same with `supabase/seed.sql`.
3. Open **Authentication > Users > Add user** and create your own account with a strong password.
4. Back in **SQL Editor**, make that account the admin (put in your email):

   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'you@example.com';
   ```

5. Open **Authentication > Sign In / Providers** and turn off new sign-ups. Nobody else needs an account.
6. Copy `.env.example` to `.env.local` and fill it in. The keys are under **Project Settings > API Keys**.
7. Restart `npm run dev` and sign in at http://localhost:3200/admin.

`SUPABASE_SECRET_KEY` must never start with `NEXT_PUBLIC_` and must never be committed.

## Put it online (Vercel)

1. Push the project to GitHub and import it in Vercel.
2. Add every value from `.env.local` under **Settings > Environment Variables**. Set `NEXT_PUBLIC_SITE_URL` to the real address, for example `https://mohabbatali.com`. Canonical links, the sitemap and social previews all depend on it.
3. Deploy, then add the site to [Google Search Console](https://search.google.com/search-console) and submit `/sitemap.xml`.

## Where things are

| To change | Go to |
| --- | --- |
| Projects, headline, about text, CV | `/admin` |
| Services | `src/content/services.ts` |
| Skills beside the 3D stack | `src/content/stack.ts` |
| Colours of Night and Day | `src/app/globals.css` |
| The editor frame: explorer, tabs, terminal | `src/components/ide` |
| File names in the explorer | `src/lib/files.ts` |
| The 3D scene | `src/components/scene/stack-scene.tsx` |
| Drawn project covers | `src/components/site/project-cover.tsx` |
| The hero photo | `public/workspace.webp` (room, 2100 × 1800) and `public/engineer.webp` (person, transparent, 1500 × 1800) |
| Database rules | `supabase/migrations` |

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server on port 3200 |
| `npm run build` | Production build |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |
| `npm run seed:build` | Rewrites `supabase/seed.sql` from `src/content` |
