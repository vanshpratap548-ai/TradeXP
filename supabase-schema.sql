-- ================================================================
-- TRADEXP SUPABASE PRODUCTION DATABASE SCHEMA & SECURITY HARDENING
-- File Location: /Users/vanshpratap/Trade-xp project /TradeXP/supabase-schema.sql
-- ================================================================
-- COMPLIANCE & SECURITY AUDIT SUMMARY:
-- 1. Explicit SEARCH_PATH set on all SECURITY DEFINER functions (CWE-426 mitigation).
-- 2. Idempotent deployment: all policies, triggers, and functions use DROP IF EXISTS.
-- 3. Privileged role escalation prevention on public.profiles via BEFORE UPDATE trigger.
-- 4. set_admin_role() strictly revoked from PUBLIC, anon, and authenticated users.
-- 5. Paper trading balance & quiz scores constrained against numeric manipulation.
-- ================================================================

-- ----------------------------------------------------------------
-- 1. PROFILES TABLE (Stores user account metadata, XP, and streak)
-- ----------------------------------------------------------------
create table if not exists public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  email text not null,
  full_name text,
  avatar_url text,
  role text default 'user' not null check (role in ('user', 'admin')),
  xp integer default 150 not null check (xp >= 0 and xp <= 10000000),
  streak integer default 1 not null check (streak >= 0 and streak <= 3650),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ----------------------------------------------------------------
-- 2. LEARNING PROGRESS TABLE (Tracks lesson completion & quiz scores)
-- ----------------------------------------------------------------
create table if not exists public.learning_progress (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  lesson_id text not null,
  course_id text default 'basics' not null,
  completed boolean default true not null,
  quiz_score integer default 100 not null check (quiz_score >= 0 and quiz_score <= 100),
  completed_at timestamp with time zone default timezone('utc'::text, now()) not null,
  constraint user_lesson_unique unique (user_id, lesson_id)
);

-- ----------------------------------------------------------------
-- 3. PORTFOLIOS TABLE (Isolated Paper Trading Sandbox)
-- ----------------------------------------------------------------
-- NOTE: Paper trading capital is educational sandbox data only.
-- It carries zero real financial value, cannot be withdrawn or redeemed.
create table if not exists public.portfolios (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null unique,
  currency text default 'INR_VIRTUAL' not null check (currency = 'INR_VIRTUAL'),
  is_sandbox boolean default true not null check (is_sandbox = true),
  cash_balance numeric(15, 2) default 1000000.00 not null check (cash_balance >= -5000000.00 and cash_balance <= 100000000.00),
  positions jsonb default '[]'::jsonb not null,
  trade_history jsonb default '[]'::jsonb not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ================================================================
-- ROW LEVEL SECURITY (RLS) ACTIVATION
-- ================================================================
alter table public.profiles enable row level security;
alter table public.learning_progress enable row level security;
alter table public.portfolios enable row level security;

-- ----------------------------------------------------------------
-- RLS POLICIES: PROFILES
-- ----------------------------------------------------------------
drop policy if exists "Users can read their own profile" on public.profiles;
create policy "Users can read their own profile"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Users can update their own profile non-privileged fields" on public.profiles;
create policy "Users can update their own profile non-privileged fields"
  on public.profiles for update
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    -- Prevents client from mutating role directly via RLS check
    and role = (select p.role from public.profiles p where p.id = auth.uid())
  );

drop policy if exists "Admins can view all profiles" on public.profiles;
create policy "Admins can view all profiles"
  on public.profiles for select
  using (coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin');

drop policy if exists "Admins can update all profiles" on public.profiles;
create policy "Admins can update all profiles"
  on public.profiles for update
  using (coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin');

-- ----------------------------------------------------------------
-- RLS POLICIES: LEARNING PROGRESS
-- ----------------------------------------------------------------
drop policy if exists "Users can read their own learning progress" on public.learning_progress;
create policy "Users can read their own learning progress"
  on public.learning_progress for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own learning progress" on public.learning_progress;
create policy "Users can insert their own learning progress"
  on public.learning_progress for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own learning progress" on public.learning_progress;
create policy "Users can update their own learning progress"
  on public.learning_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Admins can view all learning progress" on public.learning_progress;
create policy "Admins can view all learning progress"
  on public.learning_progress for select
  using (coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin');

-- ----------------------------------------------------------------
-- RLS POLICIES: PORTFOLIOS
-- ----------------------------------------------------------------
drop policy if exists "Users can read their own portfolio" on public.portfolios;
create policy "Users can read their own portfolio"
  on public.portfolios for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own portfolio" on public.portfolios;
create policy "Users can insert their own portfolio"
  on public.portfolios for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own portfolio" on public.portfolios;
create policy "Users can update their own portfolio"
  on public.portfolios for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Admins can view all portfolios" on public.portfolios;
create policy "Admins can view all portfolios"
  on public.portfolios for select
  using (coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin');

-- ================================================================
-- DATABASE TRIGGERS & HARDENED SECURITY FUNCTIONS
-- ================================================================

-- ----------------------------------------------------------------
-- TRIGGER 1: Protect privileged profile fields (Role & XP escalation guard)
-- ----------------------------------------------------------------
create or replace function public.protect_profile_privileged_fields()
returns trigger as $$
begin
  -- 1. Restrict role changes to service_role or server-verified admins
  if (new.role is distinct from old.role) then
    if (
      current_user != 'service_role'
      and coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') != 'admin'
    ) then
      raise exception 'Access Denied: Modifying user roles directly is forbidden.';
    end if;
  end if;

  -- 2. Restrict ID or email alteration
  if (new.id is distinct from old.id or new.email is distinct from old.email) then
    raise exception 'Access Denied: Core identity identifiers cannot be modified.';
  end if;

  -- 3. Rate-limit arbitrary XP spikes from client updates (max 500 XP increment per transaction)
  if (new.xp > old.xp + 500) then
    if (
      current_user != 'service_role'
      and coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') != 'admin'
    ) then
      new.xp = old.xp + 500; -- clamp to maximum allowable lesson reward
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
  -- 1. Insert or update public.profiles with safe defaults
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

  -- 2. Initialize default virtual sandbox portfolio (₹10,00,000 Sandbox)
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
-- SECURE FUNCTION: Assign Server-Enforced Admin Role
-- ----------------------------------------------------------------
create or replace function public.set_admin_role(user_email text)
returns text as $$
declare
  target_user_id uuid;
begin
  -- Restrict execution: caller must be service_role or already an admin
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

  -- 1. Stamp 'admin' role in auth.users app_metadata (Signed server JWT claim)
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

-- ----------------------------------------------------------------
-- CRITICAL PERMISSION LOCKDOWN (Revoke RPC execution from Public/Anon/Users)
-- ----------------------------------------------------------------
revoke all on function public.set_admin_role(text) from public, anon, authenticated;
grant execute on function public.set_admin_role(text) to service_role;
revoke all on function public.protect_profile_privileged_fields() from public, anon, authenticated;
grant execute on function public.protect_profile_privileged_fields() to service_role;
revoke all on function public.handle_new_user() from public, anon, authenticated;
grant execute on function public.handle_new_user() to service_role;
