-- WizarTech Solutions — database schema
-- Run this in the Supabase SQL editor.

create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  service text,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists service_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null,
  service text not null,
  device_details text,
  budget text,
  created_at timestamptz not null default now()
);

-- Row-level security: block anon reads/writes. The API routes use the
-- service role key, which bypasses RLS, so the public never touches
-- these tables directly.
alter table contact_messages enable row level security;
alter table service_requests enable row level security;
