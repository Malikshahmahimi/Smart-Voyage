-- Smart Voyage: foundation tables.
-- Run once in Supabase -> SQL Editor -> New query -> paste -> Run.
-- Safe to re-run: every statement checks before creating.
--
-- Access model:
--   * Row-level security is on for every table and there are NO public policies,
--     so the publishable (browser) key cannot read or write any of them.
--   * The website's server reads and writes with the secret key, which bypasses
--     row-level security, and only after checking who is asking.

-- ---------------------------------------------------------------------------
-- Admin users: who may sign in to /admin (one row per Supabase Auth user)
-- ---------------------------------------------------------------------------
create table if not exists public.admin_users (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  email       text not null,
  full_name   text,
  role        text not null default 'staff' check (role in ('owner', 'staff')),
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);
alter table public.admin_users enable row level security;

-- ---------------------------------------------------------------------------
-- Bookings from the website's booking wizard (shown as leads in the admin CRM)
-- ---------------------------------------------------------------------------
create table if not exists public.bookings (
  id              uuid primary key default gen_random_uuid(),
  pnr             text unique not null,
  status          text not null default 'new'
                  check (status in ('new', 'contacted', 'quoted', 'ticketed', 'sedan_dispatched', 'completed')),
  flight          jsonb not null,
  passengers      jsonb not null,
  sedan_transfer  jsonb,
  notes           text,
  lead_name       text,
  lead_phone      text,          -- digits only, used for Manage Booking lookups
  lead_email      text,
  quote_sent_at   timestamptz,
  ticketed_at     timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create index if not exists bookings_created_at_idx on public.bookings (created_at desc);
create index if not exists bookings_status_idx on public.bookings (status);
alter table public.bookings enable row level security;

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists bookings_touch_updated_at on public.bookings;
create trigger bookings_touch_updated_at
  before update on public.bookings
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------------------
-- Booking history: every change made from the admin CRM (who, what, when)
-- ---------------------------------------------------------------------------
create table if not exists public.booking_events (
  id           bigint generated always as identity primary key,
  booking_id   uuid not null references public.bookings (id) on delete cascade,
  admin_id     uuid references public.admin_users (user_id) on delete set null,
  admin_email  text,
  action       text not null,
  changes      jsonb not null default '{}'::jsonb,
  created_at   timestamptz not null default now()
);
create index if not exists booking_events_booking_idx on public.booking_events (booking_id, created_at desc);
alter table public.booking_events enable row level security;

-- ---------------------------------------------------------------------------
-- Enquiries (contact forms, destination pages, WhatsApp). Wired up in a later phase.
-- ---------------------------------------------------------------------------
create table if not exists public.leads (
  id           uuid primary key default gen_random_uuid(),
  source       text not null default 'website',
  name         text,
  phone        text,
  email        text,
  destination  text,
  message      text,
  status       text not null default 'new'
               check (status in ('new', 'contacted', 'quoted', 'booked', 'lost')),
  notes        text,
  created_at   timestamptz not null default now()
);
create index if not exists leads_created_at_idx on public.leads (created_at desc);
alter table public.leads enable row level security;

-- ---------------------------------------------------------------------------
-- Access: only the server (secret key = service_role) may use these tables.
-- New Supabase projects do not grant table access automatically, so it is granted here.
-- ---------------------------------------------------------------------------
grant usage on schema public to service_role;
grant select, insert, update, delete on public.admin_users, public.bookings, public.booking_events, public.leads to service_role;
revoke all on public.admin_users, public.bookings, public.booking_events, public.leads from anon, authenticated;
