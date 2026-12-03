-- Smart Voyage: destination cards ("Popular destinations" on the Business page) and their detail pages.
-- Run once in Supabase -> SQL Editor -> New query -> paste -> Run. Safe to re-run.
-- Starting content is loaded afterwards with: node scripts/seed-destinations.mjs

-- Region tabs (Europe, Asia, ...)
create table if not exists public.destination_regions (
  key         text primary key check (key ~ '^[a-z0-9-]{1,40}$'),
  label       text not null,
  sort        integer not null default 0,
  created_at  timestamptz not null default now()
);
alter table public.destination_regions enable row level security;

-- One row per destination card / detail page
create table if not exists public.destinations (
  id             uuid primary key default gen_random_uuid(),
  slug           text unique not null check (slug ~ '^[a-z0-9-]{1,60}$'),
  region         text not null references public.destination_regions (key) on update cascade,
  sort           integer not null default 0,
  active         boolean not null default true,
  city           text not null,
  image_url      text not null default '',
  badge          text not null default '',
  price          integer not null default 0,
  regular_price  integer not null default 0,
  content        jsonb not null default '{}'::jsonb,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  updated_by     text
);
create index if not exists destinations_region_idx on public.destinations (region, sort);
alter table public.destinations enable row level security;

drop trigger if exists destinations_touch_updated_at on public.destinations;
create trigger destinations_touch_updated_at
  before update on public.destinations
  for each row execute function public.touch_updated_at();

-- The website reads regions and the destinations that are switched on. Hidden ones stay private.
drop policy if exists "Anyone can read regions" on public.destination_regions;
create policy "Anyone can read regions" on public.destination_regions for select to anon, authenticated using (true);
drop policy if exists "Anyone can read live destinations" on public.destinations;
create policy "Anyone can read live destinations" on public.destinations for select to anon, authenticated using (active);

grant select on public.destination_regions, public.destinations to anon, authenticated;
grant select, insert, update, delete on public.destination_regions, public.destinations to service_role;

-- Public image bucket for photos uploaded from the admin page (5 MB, JPEG/PNG/WebP).
-- Only the website's server (secret key) uploads; anyone can view.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-images', 'site-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;
