-- ============================================================================
-- Shreyas Uday Govalkar — Portfolio database schema
-- Run this in the Supabase SQL editor (Project → SQL Editor → New query).
-- Safe to re-run: uses IF NOT EXISTS / DROP POLICY IF EXISTS guards.
-- ============================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- profiles  (single row, id = 1)
-- ---------------------------------------------------------------------------
create table if not exists profiles (
  id bigint primary key default 1,
  name text not null default 'Shreyas Uday Govalkar',
  headline text not null default 'Full-Stack Developer · Creative Technologist · Vibe Coder',
  bio text,
  short_description text,
  profile_image text,
  resume_url text,
  location text default 'India',
  availability boolean not null default true,
  availability_message text default 'Available for work',
  portfolio_description text,
  updated_at timestamptz not null default now(),
  constraint single_row check (id = 1)
);

-- ---------------------------------------------------------------------------
-- projects
-- ---------------------------------------------------------------------------
create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text,
  long_description text,
  problem text,
  solution text,
  features text[] default '{}',
  challenges text,
  outcome text,
  image_url text,
  screenshots text[] default '{}',
  technologies text[] default '{}',
  category text,
  year text,
  live_url text,
  github_url text,
  featured boolean not null default false,
  sort_order integer not null default 999,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- skills
-- ---------------------------------------------------------------------------
create table if not exists skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text,
  icon text,
  sort_order integer not null default 999,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- interests ("Beyond Code")
-- ---------------------------------------------------------------------------
create table if not exists interests (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  icon text,
  text text,
  image_url text,
  sort_order integer not null default 999,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- social_links  (single row, id = 1)
-- ---------------------------------------------------------------------------
create table if not exists social_links (
  id bigint primary key default 1,
  github text,
  linkedin text,
  instagram text,
  youtube text,
  twitter text,
  discord text,
  custom jsonb not null default '[]',
  updated_at timestamptz not null default now(),
  constraint single_row check (id = 1)
);

-- ---------------------------------------------------------------------------
-- site_settings  (single row, id = 1) — contact + theme
-- ---------------------------------------------------------------------------
create table if not exists site_settings (
  id bigint primary key default 1,
  hiring_email text,
  contact_email text,
  location text,
  availability_message text,
  theme jsonb not null default '{
    "background": "#0a0908",
    "text": "#f4f1ea",
    "accent": "#c9a876",
    "mode": "dark",
    "animation_intensity": "normal"
  }',
  updated_at timestamptz not null default now(),
  constraint single_row check (id = 1)
);

-- ---------------------------------------------------------------------------
-- admin_users — allow-list of auth.users emails permitted to write.
-- Populate via: insert into admin_users (user_id) values ('<auth-uid>');
-- ---------------------------------------------------------------------------
create table if not exists admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- seed defaults (id=1 singleton rows), idempotent
-- ---------------------------------------------------------------------------
insert into profiles (id, name, headline, bio, short_description, location, availability, availability_message, portfolio_description)
values (1, 'Shreyas Uday Govalkar', 'Full-Stack Developer · Creative Technologist · Vibe Coder',
  'I''m a passionate developer who enjoys building modern web experiences, exploring new technologies and turning ideas into real-world products.',
  'I build interactive digital experiences, modern web applications and ideas that turn into products.',
  'India', true, 'Available for work',
  'A developer portfolio built around design, functionality and purpose.')
on conflict (id) do nothing;

insert into social_links (id) values (1) on conflict (id) do nothing;
insert into site_settings (id, hiring_email, contact_email, location, availability_message)
values (1, 'hello@shreyasgovalkar.dev', 'hello@shreyasgovalkar.dev', 'India', 'Available for work')
on conflict (id) do nothing;

-- ============================================================================
-- Row Level Security
-- Public (anon + authenticated): READ ONLY on content tables.
-- Admin (authenticated user present in admin_users): full CRUD.
-- ============================================================================

alter table profiles enable row level security;
alter table projects enable row level security;
alter table skills enable row level security;
alter table interests enable row level security;
alter table social_links enable row level security;
alter table site_settings enable row level security;
alter table admin_users enable row level security;

create or replace function is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from admin_users where user_id = auth.uid()
  );
$$;

-- profiles
drop policy if exists "profiles_public_read" on profiles;
create policy "profiles_public_read" on profiles for select using (true);
drop policy if exists "profiles_admin_write" on profiles;
create policy "profiles_admin_write" on profiles for all using (is_admin()) with check (is_admin());

-- projects
drop policy if exists "projects_public_read" on projects;
create policy "projects_public_read" on projects for select using (true);
drop policy if exists "projects_admin_write" on projects;
create policy "projects_admin_write" on projects for all using (is_admin()) with check (is_admin());

-- skills
drop policy if exists "skills_public_read" on skills;
create policy "skills_public_read" on skills for select using (true);
drop policy if exists "skills_admin_write" on skills;
create policy "skills_admin_write" on skills for all using (is_admin()) with check (is_admin());

-- interests
drop policy if exists "interests_public_read" on interests;
create policy "interests_public_read" on interests for select using (true);
drop policy if exists "interests_admin_write" on interests;
create policy "interests_admin_write" on interests for all using (is_admin()) with check (is_admin());

-- social_links
drop policy if exists "links_public_read" on social_links;
create policy "links_public_read" on social_links for select using (true);
drop policy if exists "links_admin_write" on social_links;
create policy "links_admin_write" on social_links for all using (is_admin()) with check (is_admin());

-- site_settings
drop policy if exists "settings_public_read" on site_settings;
create policy "settings_public_read" on site_settings for select using (true);
drop policy if exists "settings_admin_write" on site_settings;
create policy "settings_admin_write" on site_settings for all using (is_admin()) with check (is_admin());

-- admin_users — never publicly readable/writable; manage via SQL editor only
drop policy if exists "admin_users_self_read" on admin_users;
create policy "admin_users_self_read" on admin_users for select using (user_id = auth.uid());

-- ============================================================================
-- Storage buckets: profile-images, project-images, interest-images
-- Public read, authenticated-admin write.
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('profile-images', 'profile-images', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('interest-images', 'interest-images', true)
on conflict (id) do nothing;

drop policy if exists "storage_public_read" on storage.objects;
create policy "storage_public_read" on storage.objects for select
  using (bucket_id in ('profile-images', 'project-images', 'interest-images'));

drop policy if exists "storage_admin_write" on storage.objects;
create policy "storage_admin_write" on storage.objects for insert
  with check (bucket_id in ('profile-images', 'project-images', 'interest-images') and is_admin());

drop policy if exists "storage_admin_update" on storage.objects;
create policy "storage_admin_update" on storage.objects for update
  using (bucket_id in ('profile-images', 'project-images', 'interest-images') and is_admin());

drop policy if exists "storage_admin_delete" on storage.objects;
create policy "storage_admin_delete" on storage.objects for delete
  using (bucket_id in ('profile-images', 'project-images', 'interest-images') and is_admin());
