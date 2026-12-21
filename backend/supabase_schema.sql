-- Minimal schema for bike bookings.
-- Run in Supabase SQL editor.

-- Requires: bookings table referenced by backend.

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  customer_name text not null,
  phone text not null,
  bike_id integer not null,
  preferred_date date not null,
  preferred_time time not null,
  notes text,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

create index if not exists bookings_user_id_idx on public.bookings(user_id);
create index if not exists bookings_created_at_idx on public.bookings(created_at desc);

-- Store custom builder builds per user
create table if not exists public.builder_builds (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  model text not null,
  color text not null,
  wheels text not null,
  budget numeric not null,
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  created_at timestamptz not null default now()
);

create index if not exists builder_builds_user_id_idx on public.builder_builds(user_id);
create index if not exists builder_builds_created_at_idx on public.builder_builds(created_at desc);


