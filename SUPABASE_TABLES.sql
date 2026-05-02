create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text not null default '',
  last_name text not null default '',
  email text not null default '',
  phone text not null default '',
  selected_course text not null default 'python',
  created_at timestamptz not null default now()
);

create table if not exists public.progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null,
  lesson_id text not null,
  completed boolean not null default true,
  completed_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique(user_id, course_id, lesson_id)
);

create table if not exists public.visits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  page text not null default '/',
  created_at timestamptz not null default now()
);

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.progress enable row level security;
alter table public.visits enable row level security;
alter table public.admin_users enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
drop policy if exists "profiles_insert_own" on public.profiles;
drop policy if exists "profiles_update_own" on public.profiles;
drop policy if exists "profiles_admin_select" on public.profiles;
drop policy if exists "profiles_demo_admin_select" on public.profiles;

create policy "profiles_select_own" on public.profiles
for select using (auth.uid() = id);

create policy "profiles_insert_own" on public.profiles
for insert with check (auth.uid() = id);

create policy "profiles_update_own" on public.profiles
for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "profiles_admin_select" on public.profiles
for select using (
  exists (
    select 1 from public.admin_users
    where admin_users.user_id = auth.uid()
  )
);

drop policy if exists "progress_select_own" on public.progress;
drop policy if exists "progress_insert_own" on public.progress;
drop policy if exists "progress_update_own" on public.progress;
drop policy if exists "progress_admin_select" on public.progress;
drop policy if exists "progress_demo_admin_select" on public.progress;

create policy "progress_select_own" on public.progress
for select using (auth.uid() = user_id);

create policy "progress_insert_own" on public.progress
for insert with check (auth.uid() = user_id);

create policy "progress_update_own" on public.progress
for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "progress_admin_select" on public.progress
for select using (
  exists (
    select 1 from public.admin_users
    where admin_users.user_id = auth.uid()
  )
);

drop policy if exists "visits_insert_anyone" on public.visits;
drop policy if exists "visits_select_authenticated" on public.visits;
drop policy if exists "visits_admin_select" on public.visits;

create policy "visits_insert_anyone" on public.visits
for insert with check (true);

create policy "visits_admin_select" on public.visits
for select using (
  exists (
    select 1 from public.admin_users
    where admin_users.user_id = auth.uid()
  )
);

drop policy if exists "admin_users_select_own" on public.admin_users;

create policy "admin_users_select_own" on public.admin_users
for select using (auth.uid() = user_id);

-- ADMIN АККАУНТТЫ ҚОСУ:
-- 1) Supabase Dashboard -> Authentication -> Users -> Add user арқылы admin email/password жасаңыз.
-- 2) Төмендегі email-ды өз admin email-ыңызға ауыстырып, осы SQL-ды Run басыңыз.
-- insert into public.admin_users (user_id, email)
-- select id, email from auth.users where email = 'admin@codeschool.kz'
-- on conflict (user_id) do update set email = excluded.email;

-- Admin dashboard жылдам жұмыс істеуі үшін индекстер
create index if not exists idx_visits_created_at on public.visits(created_at desc);
create index if not exists idx_visits_page on public.visits(page);
create index if not exists idx_progress_completed_at on public.progress(completed_at desc);
create index if not exists idx_progress_course_id on public.progress(course_id);
create index if not exists idx_profiles_created_at on public.profiles(created_at desc);

-- Real-time аналитика үшін Supabase Dashboard -> Database -> Replication бөлімінен
-- visits, profiles, progress кестелерін realtime publication-ға қосыңыз.
-- Егер SQL арқылы қосуды қаласаңыз, Supabase SQL Editor-де бөлек орындауға болады:
-- alter publication supabase_realtime add table public.visits;
-- alter publication supabase_realtime add table public.profiles;
-- alter publication supabase_realtime add table public.progress;
