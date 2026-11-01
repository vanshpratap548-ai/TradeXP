-- ================================================================
-- TRADEXP SUPABASE PRODUCTION DATABASE SCHEMA & SECURITY HARDENING
-- Final Pre-Deployment Migration Script (Idempotent & Safe)
-- File Location: /Users/vanshpratap/Trade-xp project /TradeXP/supabase-schema.sql
-- ================================================================

-- ----------------------------------------------------------------
-- 1. PROFILES TABLE (User metadata, XP, and streak)
-- ----------------------------------------------------------------
create table if not exists public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  email text not null,
  full_name text,
  avatar_url text,
  role text default 'user' not null,
  xp integer default 150 not null,
  streak integer default 1 not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Backward-compatible column additions
alter table public.profiles add column if not exists email text;
alter table public.profiles add column if not exists full_name text;
alter table public.profiles add column if not exists avatar_url text;
alter table public.profiles add column if not exists role text default 'user' not null;
alter table public.profiles add column if not exists xp integer default 150 not null;
alter table public.profiles add column if not exists streak integer default 1 not null;
alter table public.profiles add column if not exists created_at timestamp with time zone default timezone('utc'::text, now()) not null;
alter table public.profiles add column if not exists updated_at timestamp with time zone default timezone('utc'::text, now()) not null;

-- Idempotent constraint enforcement
do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'profiles_role_check') then
    alter table public.profiles add constraint profiles_role_check check (role in ('user', 'admin'));
  end if;
  if not exists (select 1 from pg_constraint where conname = 'profiles_xp_check') then
    alter table public.profiles add constraint profiles_xp_check check (xp >= 0 and xp <= 10000000);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'profiles_streak_check') then
    alter table public.profiles add constraint profiles_streak_check check (streak >= 0 and streak <= 3650);
  end if;
end $$;

-- ----------------------------------------------------------------
-- 2. LEARNING PROGRESS TABLE (Lesson completion & quiz scores)
-- ----------------------------------------------------------------
create table if not exists public.learning_progress (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  lesson_id text not null,
  course_id text default 'basics' not null,
  completed boolean default true not null,
  quiz_score integer default 100 not null,
  completed_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.learning_progress add column if not exists course_id text default 'basics' not null;
alter table public.learning_progress add column if not exists completed boolean default true not null;
alter table public.learning_progress add column if not exists quiz_score integer default 100 not null;
alter table public.learning_progress add column if not exists completed_at timestamp with time zone default timezone('utc'::text, now()) not null;

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'learning_score_check') then
    alter table public.learning_progress add constraint learning_score_check check (quiz_score >= 0 and quiz_score <= 100);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'user_lesson_unique') then
    alter table public.learning_progress add constraint user_lesson_unique unique (user_id, lesson_id);
  end if;
end $$;

-- ----------------------------------------------------------------
-- 3. PORTFOLIOS TABLE (Isolated Paper Trading Sandbox)
-- ----------------------------------------------------------------
create table if not exists public.portfolios (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null unique,
  currency text default 'INR_VIRTUAL' not null,
  is_sandbox boolean default true not null,
  cash_balance numeric(15, 2) default 1000000.00 not null,
  positions jsonb default '[]'::jsonb not null,
  trade_history jsonb default '[]'::jsonb not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.portfolios add column if not exists currency text default 'INR_VIRTUAL' not null;
alter table public.portfolios add column if not exists is_sandbox boolean default true not null;
alter table public.portfolios add column if not exists cash_balance numeric(15, 2) default 1000000.00 not null;
alter table public.portfolios add column if not exists positions jsonb default '[]'::jsonb not null;
alter table public.portfolios add column if not exists trade_history jsonb default '[]'::jsonb not null;
alter table public.portfolios add column if not exists created_at timestamp with time zone default timezone('utc'::text, now()) not null;
alter table public.portfolios add column if not exists updated_at timestamp with time zone default timezone('utc'::text, now()) not null;

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'portfolios_sandbox_check') then
    alter table public.portfolios add constraint portfolios_sandbox_check check (is_sandbox = true and currency = 'INR_VIRTUAL');
  end if;
  if not exists (select 1 from pg_constraint where conname = 'portfolios_balance_check') then
    alter table public.portfolios add constraint portfolios_balance_check check (cash_balance >= -5000000.00 and cash_balance <= 100000000.00);
  end if;
end $$;

-- ================================================================
-- ROW LEVEL SECURITY (RLS) ACTIVATION
-- ================================================================
alter table public.profiles enable row level security;
alter table public.learning_progress enable row level security;
alter table public.portfolios enable row level security;

-- ----------------------------------------------------------------
-- REMOVE ALL LEGACY / OVERLY PERMISSIVE POLICIES
-- ----------------------------------------------------------------
drop policy if exists "Users can update their own profile" on public.profiles;
drop policy if exists "Users can update their own profile non-privileged fields" on public.profiles;
drop policy if exists "Users can read their own profile" on public.profiles;
drop policy if exists "Admins can view all profiles" on public.profiles;
drop policy if exists "Admins can update all profiles" on public.profiles;

drop policy if exists "Users can update their own learning progress" on public.learning_progress;
drop policy if exists "Users can read their own learning progress" on public.learning_progress;
drop policy if exists "Users can insert their own learning progress" on public.learning_progress;
drop policy if exists "Admins can view all learning progress" on public.learning_progress;

drop policy if exists "Users can update their own portfolio" on public.portfolios;
drop policy if exists "Users can update their own portfolio positions" on public.portfolios;
drop policy if exists "Users can read their own portfolio" on public.portfolios;
drop policy if exists "Users can insert their own portfolio" on public.portfolios;
drop policy if exists "Admins can view all portfolios" on public.portfolios;
drop policy if exists "Admins can update all portfolios" on public.portfolios;

-- ----------------------------------------------------------------
-- PRODUCTION-GRADE RLS POLICIES: PROFILES
-- ----------------------------------------------------------------
create policy "Users can read their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile metadata"
  on public.profiles for update
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    and role = (select p.role from public.profiles p where p.id = auth.uid())
  );

create policy "Admins can view all profiles"
  on public.profiles for select
  using (coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin');

create policy "Admins can update all profiles"
  on public.profiles for update
  using (coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin');

-- ----------------------------------------------------------------
-- PRODUCTION-GRADE RLS POLICIES: LEARNING PROGRESS
-- ----------------------------------------------------------------
create policy "Users can read their own learning progress"
  on public.learning_progress for select
  using (auth.uid() = user_id);

create policy "Users can insert their own learning progress"
  on public.learning_progress for insert
  with check (auth.uid() = user_id);

create policy "Admins can view all learning progress"
  on public.learning_progress for select
  using (coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin');

-- ----------------------------------------------------------------
-- PRODUCTION-GRADE RLS POLICIES: PORTFOLIOS
-- ----------------------------------------------------------------
create policy "Users can read their own portfolio"
  on public.portfolios for select
  using (auth.uid() = user_id);

create policy "Users can insert their own portfolio"
  on public.portfolios for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own portfolio positions"
  on public.portfolios for update
  using (auth.uid() = user_id)
  with check (
    auth.uid() = user_id 
    and is_sandbox = true 
    and currency = 'INR_VIRTUAL'
  );

create policy "Admins can view all portfolios"
  on public.portfolios for select
  using (coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin');

create policy "Admins can update all portfolios"
  on public.portfolios for update
  using (coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin');

-- ================================================================
-- COLUMN-LEVEL PRIVILEGE HARDENING (DEFENSE-IN-DEPTH)
-- ================================================================
-- Revoke blind UPDATE privileges from authenticated/anon roles
revoke update on public.profiles from authenticated, anon, public;
revoke update on public.portfolios from authenticated, anon, public;
revoke update on public.learning_progress from authenticated, anon, public;

-- Grant selective column-level UPDATE on non-financial/non-privilege fields only
grant update (full_name, avatar_url) on public.profiles to authenticated;
grant update (positions, trade_history) on public.portfolios to authenticated;

-- Table-level SELECT and INSERT grants
grant select on public.profiles to authenticated, anon;
grant select on public.portfolios to authenticated;
grant select on public.learning_progress to authenticated;
grant insert on public.learning_progress to authenticated;

-- ================================================================
-- DATABASE TRIGGERS & SECURITY FUNCTIONS
-- ================================================================

-- ----------------------------------------------------------------
-- TRIGGER 1: Protect Privileged Profile Fields
-- ----------------------------------------------------------------
create or replace function public.protect_profile_privileged_fields()
returns trigger as $$
begin
  -- Restrict role mutation to service_role or server-verified admins
  if (new.role is distinct from old.role) then
    if (
      current_user != 'service_role'
      and coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') != 'admin'
    ) then
      raise exception 'Security Violation: Modifying user roles directly is forbidden.';
    end if;
  end if;

  -- Restrict core identity modification
  if (new.id is distinct from old.id or new.email is distinct from old.email) then
    raise exception 'Security Violation: Modifying user identity is forbidden.';
  end if;

  -- Prevent arbitrary XP / streak manipulation from client queries
  if (new.xp is distinct from old.xp or new.streak is distinct from old.streak) then
    if (
      current_user != 'service_role'
      and coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') != 'admin'
    ) then
      new.xp = old.xp;
      new.streak = old.streak;
    end if;
  end if;

  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language plpgsql security definer
set search_path = public, auth, pg_temp;

drop trigger if exists on_profile_before_update on public.profiles;
create trigger on_profile_before_update
  before update on public.profiles
  for each row execute procedure public.protect_profile_privileged_fields();

-- ----------------------------------------------------------------
-- TRIGGER 2: Automatic User & Portfolio Provisioning on Signup
-- ----------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url, role, xp, streak)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'avatar_url', new.raw_user_meta_data->>'picture', ''),
    'user',
    150,
    1
  )
  on conflict (id) do update set
    email = excluded.email,
    full_name = coalesce(excluded.full_name, public.profiles.full_name),
    avatar_url = coalesce(excluded.avatar_url, public.profiles.avatar_url),
    updated_at = timezone('utc'::text, now());

  insert into public.portfolios (user_id, currency, is_sandbox, cash_balance, positions, trade_history)
  values (new.id, 'INR_VIRTUAL', true, 1000000.00, '[]'::jsonb, '[]'::jsonb)
  on conflict (user_id) do nothing;

  return new;
end;
$$ language plpgsql security definer
set search_path = public, auth, pg_temp;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ----------------------------------------------------------------
-- TRUSTED ADMIN PROMOTION FUNCTION (RESTRICTED TO SERVICE_ROLE ONLY)
-- ----------------------------------------------------------------
create or replace function public.set_admin_role(user_email text)
returns text as $$
declare
  target_user_id uuid;
begin
  -- Strictly block non-superusers / non-service_role callers
  if (
    current_user != 'service_role' 
    and coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') != 'admin'
  ) then
    raise exception 'Access Denied: Only server administrators can invoke set_admin_role.';
  end if;

  select id into target_user_id from auth.users where email = lower(trim(user_email));
  if target_user_id is null then
    return 'Error: No user account found with email ' || user_email;
  end if;

  -- 1. Stamp 'admin' in auth.users app_metadata (Signed server JWT claim)
  update auth.users
  set raw_app_meta_data = raw_app_meta_data || '{"role": "admin"}'::jsonb
  where id = target_user_id;

  -- 2. Sync to public.profiles table
  update public.profiles
  set role = 'admin'
  where id = target_user_id;

  return 'Success: Granted administrator privileges to ' || user_email;
end;
$$ language plpgsql security definer
set search_path = public, auth, pg_temp;

-- Revoke all public / client execution
revoke all on function public.set_admin_role(text) from public, anon, authenticated;
grant execute on function public.set_admin_role(text) to service_role;
revoke all on function public.protect_profile_privileged_fields() from public, anon, authenticated;
grant execute on function public.protect_profile_privileged_fields() to service_role;
revoke all on function public.handle_new_user() from public, anon, authenticated;
grant execute on function public.handle_new_user() to service_role;
