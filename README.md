# Smart Voyage

Business Class, First Class and Economy flight deals — https://smartvoyage.in

Built with **Next.js** (App Router, TypeScript), hosted on **Cloudflare** through the OpenNext adapter — the same setup as the MobX website.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Bookings and admin logins use **Supabase** (project `smart-voyage`, Mumbai). Copy `.env.example` to
`.env.local` (never committed) and fill in `SUPABASE_SECRET_KEY` from Supabase → Project Settings → API Keys.
The project URL and publishable key are built into `lib/supabase.ts`, so they are optional.

## Database

Tables are created by the SQL files in `supabase/migrations/`. Run each one once, in order, in
Supabase → SQL Editor. Row-level security is on everywhere with no public policies: the browser key cannot read
bookings, leads or admins. Only the website's server can, using the secret key.

| Table | What it holds |
|---|---|
| `bookings` | booking requests from the website (the admin CRM's leads) |
| `booking_events` | history of every admin change: who, what, when |
| `admin_users` | who may sign in to `/admin` (`owner` or `staff`, can be deactivated) |
| `leads` | enquiries from forms and destination pages (used from Phase 3) |

## Admin logins

Each person signs in to `/admin` with their own email and password.

1. Supabase → Authentication → Users → **Add user** (tick *Auto Confirm User*).
2. SQL Editor:
   ```sql
   insert into public.admin_users (user_id, email, role)
   select id, email, 'staff' from auth.users where email = 'their@email.com';
   ```
3. To remove someone: `update public.admin_users set active = false where email = '...';` (takes effect at once).

Passwords are reset from Supabase → Authentication → Users.

## Pages

| Address | What it is | Old file |
|---|---|---|
| `/` | Business Class home page | `premium.html` |
| `/economy` | Economy fares | `economy.html` |
| `/admin` | Admin CRM (login required) | `admin.html` |

Old addresses (`/premium.html`, `/economy.html`, `/admin.html`) redirect to the new ones.

## Project layout

```
app/
  (premium)/          Business Class page + its layout and styles
  (economy)/economy/  Economy page
  (admin)/admin/      Admin page
  api/                search, bookings, admin login and leads
components/
  premium/  economy/  admin/   one file per page section
  shared/                       sections used on more than one page (Hajj offer)
lib/
  premium/  economy/  admin/   page interactions, one file per feature
  shared/                       interactions shared between pages
  server/                       server-only code: admin login, bookings, flight search
  supabase.ts                   Supabase clients (browser key / server secret key)
supabase/migrations/            database tables (run in the Supabase SQL Editor)
styles/       page stylesheets (unchanged from the old site)
public/images images and the hero video
data/         preset flights used by the search
legacy/       the old static site, kept for side-by-side comparison until launch
```

Each page is static HTML rendered by React; its interactions (search, booking wizard, carousels, animations)
start from a small client component (`PremiumScripts`, `EconomyScripts`, `AdminScripts`).

## Comparing with the old site

`node legacy/server.js` serves the old site (set `PORT` to run it next to the new one).
`legacy/images` is a local link to `public/images` (create it with `mklink /J legacy\images public\images`).

## Before deploying to Cloudflare

```bash
npx wrangler secret put SUPABASE_SECRET_KEY
npm run deploy
```
