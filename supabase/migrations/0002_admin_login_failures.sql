-- Smart Voyage: failed admin logins, so the lockout works across all Cloudflare Worker copies.
-- Run once in Supabase -> SQL Editor -> New query -> paste -> Run. Safe to re-run.
--
-- The server counts recent failures per IP address (5 in 15 minutes) and per email (10 in 15 minutes).
-- Only the server (secret key) can use this table.

create table if not exists public.admin_login_failures (
  id          bigint generated always as identity primary key,
  ip          text not null,
  email       text,
  created_at  timestamptz not null default now()
);
create index if not exists admin_login_failures_ip_idx on public.admin_login_failures (ip, created_at desc);
create index if not exists admin_login_failures_email_idx on public.admin_login_failures (email, created_at desc);
alter table public.admin_login_failures enable row level security;

grant select, insert, delete on public.admin_login_failures to service_role;
revoke all on public.admin_login_failures from anon, authenticated;
