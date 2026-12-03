-- Smart Voyage: flight deal cards and their detail pages.
--   kind 'economy'  = "Today's Best Fares" on /economy        (pages at /economy/deals/<slug>)
--   kind 'business' = "Best Deals" on the Business page        (pages at /deals/<slug>)
-- Run once in Supabase -> SQL Editor -> New query -> paste -> Run. Safe to re-run.
-- Starting content is loaded afterwards with: node scripts/seed-deals.mjs

create table if not exists public.deals (
  id             uuid primary key default gen_random_uuid(),
  kind           text not null check (kind in ('economy', 'business')),
  slug           text not null check (slug ~ '^[a-z0-9-]{1,60}$'),
  sort           integer not null default 0,
  active         boolean not null default true,
  city           text not null,
  tagline        text not null default '',
  from_code      text not null default '',
  from_city      text not null default '',
  to_code        text not null default '',
  to_city        text not null default '',
  trip           text not null default 'One Way',
  cabin          text not null default 'Economy',
  image_url      text not null default '',
  badge          text not null default '',
  price          integer not null default 0,
  regular_price  integer not null default 0,
  content        jsonb not null default '{}'::jsonb,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  updated_by     text,
  unique (kind, slug)
);
create index if not exists deals_kind_idx on public.deals (kind, sort);
alter table public.deals enable row level security;

drop trigger if exists deals_touch_updated_at on public.deals;
create trigger deals_touch_updated_at
  before update on public.deals
  for each row execute function public.touch_updated_at();

-- The website reads the deals that are switched on. Hidden ones stay private.
drop policy if exists "Anyone can read live deals" on public.deals;
create policy "Anyone can read live deals" on public.deals for select to anon, authenticated using (active);

grant select on public.deals to anon, authenticated;
grant select, insert, update, delete on public.deals to service_role;
