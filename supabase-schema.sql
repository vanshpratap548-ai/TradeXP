-- ================================================================
-- TRADEXP SUPABASE PRODUCTION DATABASE SCHEMA & RLS SECURITY
-- File Location: /Users/vanshpratap/Trade-xp project /TradeXP/supabase-schema.sql
-- ================================================================

-- 1. PROFILES TABLE (Stores user account metadata, XP, and streak)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  full_name text,
  avatar_url text,
  role text default 'user' check (role in ('user', 'admin')),
  xp integer default 150,
  streak integer default 1,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. LEARNING PROGRESS TABLE (Tracks completed lessons, courses, and quiz scores)
create table if not exists public.learning_progress (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  lesson_id text not null,
  course_id text default 'basics',
  completed boolean default true,
  quiz_score integer default 100,
  completed_at timestamp with time zone default timezone('utc'::text, now()) not null,
  constraint user_lesson_unique unique (user_id, lesson_id)
);

-- 3. PORTFOLIOS TABLE (Isolates Paper Trading Portfolios per Authenticated User)
create table if not exists public.portfolios (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null unique,
  cash_balance numeric(15, 2) default 1000000.00 not null,
  positions jsonb default '[]'::jsonb not null,
  trade_history jsonb default '[]'::jsonb not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ================================================================

-- Enable RLS on all tables
alter table public.profiles enable row level security;
alter table public.learning_progress enable row level security;
alter table public.portfolios enable row level security;

-- PROFILES POLICIES
create policy "Users can read their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Admins can view all profiles"
  on public.profiles for select
  using (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');

create policy "Admins can update all profiles"
  on public.profiles for update
  using (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');

-- LEARNING PROGRESS POLICIES
create policy "Users can read their own learning progress"
  on public.learning_progress for select
  using (auth.uid() = user_id);

create policy "Users can insert their own learning progress"
  on public.learning_progress for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own learning progress"
  on public.learning_progress for update
  using (auth.uid() = user_id);

create policy "Admins can view all learning progress"
  on public.learning_progress for select
  using (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');

-- PORTFOLIOS POLICIES
create policy "Users can read their own portfolio"
  on public.portfolios for select
  using (auth.uid() = user_id);

create policy "Users can insert their own portfolio"
  on public.portfolios for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own portfolio"
  on public.portfolios for update
  using (auth.uid() = user_id);

create policy "Admins can view all portfolios"
  on public.portfolios for select
  using (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');

-- ================================================================
-- AUTOMATIC USER PROVISIONING TRIGGER (On Google OAuth Signup)
-- ================================================================

create or replace function public.handle_new_user()
returns trigger as $$
begin
  -- 1. Insert or update public.profiles
  insert into public.profiles (id, email, full_name, avatar_url, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'avatar_url', new.raw_user_meta_data->>'picture', ''),
    'user'
  )
  on conflict (id) do update set
    email = excluded.email,
    full_name = coalesce(excluded.full_name, public.profiles.full_name),
    avatar_url = coalesce(excluded.avatar_url, public.profiles.avatar_url),
    updated_at = timezone('utc'::text, now());

  -- 2. Initialize default virtual portfolio (₹10,00,000 Sandbox)
  insert into public.portfolios (user_id, cash_balance, positions, trade_history)
  values (new.id, 1000000.00, '[]'::jsonb, '[]'::jsonb)
  on conflict (user_id) do nothing;

  return new;
end;
$$ language plpgsql security definer;

-- Drop trigger if already exists
drop trigger if exists on_auth_user_created on auth.users;

-- Create trigger on auth.users
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ================================================================
-- HELPER FUNCTION: PROMOTE USER TO ADMIN (Server-Enforced Role)
-- Example usage in SQL Editor:
-- select public.set_admin_role('your-google-email@gmail.com');
-- ================================================================

create or replace function public.set_admin_role(user_email text)
returns text as $$
declare
  target_user_id uuid;
begin
  select id into target_user_id from auth.users where email = user_email;
  if target_user_id is null then
    return 'User not found with email: ' || user_email;
  end if;

  -- 1. Set role inside auth.users app_metadata (Server JWT claim, unforgeable by client)
  update auth.users
  set raw_app_meta_data = raw_app_meta_data || '{"role": "admin"}'::jsonb
  where id = target_user_id;

  -- 2. Update public.profiles table
  update public.profiles
  set role = 'admin'
  where id = target_user_id;

  return 'Successfully granted admin role to ' || user_email;
end;
$$ language plpgsql security definer;
