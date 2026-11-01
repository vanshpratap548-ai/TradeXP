-- ================================================================
-- TRADEXP PRODUCTION SUPABASE DATABASE SCHEMA & SECURITY HARDENING
-- Phase 2 Complete Migration: Profiles, Courses, Quizzes, Paper Trading,
-- Activity Tracking, Heartbeats, Feedback & Admin Audit Logs
-- File Location: /Users/vanshpratap/Trade-xp project /TradeXP/supabase-schema.sql
-- ================================================================
-- INSTRUCTIONS FOR PLATFORM OWNER:
-- 1. DO NOT RUN AUTOMATICALLY. Review the script and safety checks first.
-- 2. Open Supabase Dashboard -> SQL Editor -> New Query.
-- 3. Paste and execute this script when ready.
-- 4. To designate an owner as administrator:
--    select public.set_admin_role('your-google-email@gmail.com');
-- ================================================================

-- ================================================================
-- SECTION 1: CORE EXTENSIONS
-- ================================================================
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- ================================================================
-- SECTION 2: TABLE DEFINITIONS (IDEMPOTENT & COMPATIBLE)
-- ================================================================

-- 1. PROFILES TABLE (User metadata, role, XP and streak)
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

-- Compatibility column additions
alter table public.profiles add column if not exists email text;
alter table public.profiles add column if not exists full_name text;
alter table public.profiles add column if not exists avatar_url text;
alter table public.profiles add column if not exists role text default 'user' not null;
alter table public.profiles add column if not exists xp integer default 150 not null;
alter table public.profiles add column if not exists streak integer default 1 not null;
alter table public.profiles add column if not exists created_at timestamp with time zone default timezone('utc'::text, now()) not null;
alter table public.profiles add column if not exists updated_at timestamp with time zone default timezone('utc'::text, now()) not null;

-- 2. LEARNING PROGRESS TABLE (Bite-sized lesson completion tracking)
create table if not exists public.learning_progress (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  lesson_id text not null,
  course_id text default 'basics' not null,
  completed boolean default true not null,
  completed_at timestamp with time zone default timezone('utc'::text, now()) not null,
  constraint user_lesson_unique unique (user_id, lesson_id)
);

alter table public.learning_progress add column if not exists course_id text default 'basics' not null;
alter table public.learning_progress add column if not exists completed boolean default true not null;
alter table public.learning_progress add column if not exists completed_at timestamp with time zone default timezone('utc'::text, now()) not null;

-- 3. QUIZ ATTEMPTS TABLE (Authoritative records of assessment scores)
create table if not exists public.quiz_attempts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  module_id text not null,
  score integer not null check (score >= 0 and score <= 100),
  total_questions integer default 7 not null,
  passed boolean default false not null,
  topics_missed jsonb default '[]'::jsonb not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. PORTFOLIOS TABLE (Isolated Paper Trading Sandbox)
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

alter table public.portfolios add column if not exists currency text default 'INR_VIRTUAL' not null;
alter table public.portfolios add column if not exists is_sandbox boolean default true not null;
alter table public.portfolios add column if not exists cash_balance numeric(15, 2) default 1000000.00 not null;
alter table public.portfolios add column if not exists positions jsonb default '[]'::jsonb not null;
alter table public.portfolios add column if not exists trade_history jsonb default '[]'::jsonb not null;
alter table public.portfolios add column if not exists created_at timestamp with time zone default timezone('utc'::text, now()) not null;
alter table public.portfolios add column if not exists updated_at timestamp with time zone default timezone('utc'::text, now()) not null;

-- 5. PAPER ORDERS TABLE (Authoritative transaction log for virtual trades)
create table if not exists public.paper_orders (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  asset_id text not null,
  action text not null check (action in ('BUY', 'SELL')),
  order_type text default 'MARKET' not null check (order_type in ('MARKET', 'LIMIT', 'SL')),
  quantity integer not null check (quantity > 0 and quantity <= 500000),
  execution_price numeric(15, 2) not null check (execution_price > 0),
  total_amount numeric(15, 2) not null check (total_amount > 0),
  status text default 'EXECUTED' not null check (status in ('PENDING', 'EXECUTED', 'CANCELLED')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. USER ACTIVITY PINGS TABLE (Lightweight real-time heartbeat for online user counts)
create table if not exists public.user_activity_pings (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  session_id text not null,
  current_page text not null,
  is_active_tab boolean default true not null,
  last_ping_at timestamp with time zone default timezone('utc'::text, now()) not null,
  constraint user_session_unique unique (user_id, session_id)
);

-- 7. USER LOGIN EVENTS TABLE (Login and session security telemetry)
create table if not exists public.user_login_events (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  email text not null,
  provider text default 'google' not null,
  user_agent text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 8. FEEDBACK & BUG REPORTS TABLE (User communication inbox)
create table if not exists public.feedback_submissions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete set null,
  user_email text,
  category text default 'general' not null check (category in ('bug', 'course_feedback', 'feature_request', 'general')),
  message text not null,
  status text default 'pending' not null check (status in ('pending', 'reviewed', 'resolved')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 9. ADMIN AUDIT LOGS TABLE (Tracks privileged owner actions)
create table if not exists public.admin_audit_logs (
  id uuid default gen_random_uuid() primary key,
  admin_id uuid references auth.users(id) on delete set null,
  admin_email text not null,
  action text not null,
  target_user_id uuid,
  details jsonb default '{}'::jsonb not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ================================================================
-- SECTION 3: PERFORMANCE INDEXES
-- ================================================================
create index if not exists idx_profiles_role on public.profiles(role);
create index if not exists idx_learning_user on public.learning_progress(user_id);
create index if not exists idx_quiz_user on public.quiz_attempts(user_id);
create index if not exists idx_paper_orders_user on public.paper_orders(user_id);
create index if not exists idx_activity_last_ping on public.user_activity_pings(last_ping_at);
create index if not exists idx_feedback_status on public.feedback_submissions(status);
create index if not exists idx_login_events_user on public.user_login_events(user_id);
create index if not exists idx_audit_created on public.admin_audit_logs(created_at desc);

-- ================================================================
-- SECTION 4: ROW LEVEL SECURITY (RLS) POLICIES
-- ================================================================
alter table public.profiles enable row level security;
alter table public.learning_progress enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.portfolios enable row level security;
alter table public.paper_orders enable row level security;
alter table public.user_activity_pings enable row level security;
alter table public.user_login_events enable row level security;
alter table public.feedback_submissions enable row level security;
alter table public.admin_audit_logs enable row level security;

-- ----------------------------------------------------------------
-- PROFILES POLICIES
-- ----------------------------------------------------------------
drop policy if exists "Users can read their own profile" on public.profiles;
create policy "Users can read their own profile"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Users can update their own profile metadata" on public.profiles;
create policy "Users can update their own profile metadata"
  on public.profiles for update
  using (auth.uid() = id)
  with check (
    auth.uid() = id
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
-- LEARNING PROGRESS & QUIZ ATTEMPTS POLICIES
-- ----------------------------------------------------------------
drop policy if exists "Users can read their own learning progress" on public.learning_progress;
create policy "Users can read their own learning progress"
  on public.learning_progress for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own learning progress" on public.learning_progress;
create policy "Users can insert their own learning progress"
  on public.learning_progress for insert
  with check (auth.uid() = user_id);

drop policy if exists "Admins can view all learning progress" on public.learning_progress;
create policy "Admins can view all learning progress"
  on public.learning_progress for select
  using (coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin');

drop policy if exists "Users can read their own quiz attempts" on public.quiz_attempts;
create policy "Users can read their own quiz attempts"
  on public.quiz_attempts for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own quiz attempts" on public.quiz_attempts;
create policy "Users can insert their own quiz attempts"
  on public.quiz_attempts for insert
  with check (auth.uid() = user_id);

drop policy if exists "Admins can view all quiz attempts" on public.quiz_attempts;
create policy "Admins can view all quiz attempts"
  on public.quiz_attempts for select
  using (coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin');

-- ----------------------------------------------------------------
-- PORTFOLIOS & PAPER ORDERS POLICIES
-- ----------------------------------------------------------------
drop policy if exists "Users can read their own portfolio" on public.portfolios;
create policy "Users can read their own portfolio"
  on public.portfolios for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own portfolio" on public.portfolios;
create policy "Users can insert their own portfolio"
  on public.portfolios for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own portfolio positions" on public.portfolios;
create policy "Users can update their own portfolio positions"
  on public.portfolios for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id and is_sandbox = true and currency = 'INR_VIRTUAL');

drop policy if exists "Admins can view all portfolios" on public.portfolios;
create policy "Admins can view all portfolios"
  on public.portfolios for select
  using (coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin');

drop policy if exists "Users can read their own paper orders" on public.paper_orders;
create policy "Users can read their own paper orders"
  on public.paper_orders for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own paper orders" on public.paper_orders;
create policy "Users can insert their own paper orders"
  on public.paper_orders for insert
  with check (auth.uid() = user_id);

drop policy if exists "Admins can view all paper orders" on public.paper_orders;
create policy "Admins can view all paper orders"
  on public.paper_orders for select
  using (coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin');

-- ----------------------------------------------------------------
-- ACTIVITY PINGS & LOGIN EVENTS POLICIES
-- ----------------------------------------------------------------
drop policy if exists "Users can upsert their own heartbeat ping" on public.user_activity_pings;
create policy "Users can upsert their own heartbeat ping"
  on public.user_activity_pings for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Admins can view all activity pings" on public.user_activity_pings;
create policy "Admins can view all activity pings"
  on public.user_activity_pings for select
  using (coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin');

drop policy if exists "Users can insert their own login events" on public.user_login_events;
create policy "Users can insert their own login events"
  on public.user_login_events for insert
  with check (auth.uid() = user_id);

drop policy if exists "Admins can view all login events" on public.user_login_events;
create policy "Admins can view all login events"
  on public.user_login_events for select
  using (coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin');

-- ----------------------------------------------------------------
-- FEEDBACK & AUDIT LOGS POLICIES
-- ----------------------------------------------------------------
drop policy if exists "Anyone authenticated can insert feedback" on public.feedback_submissions;
create policy "Anyone authenticated can insert feedback"
  on public.feedback_submissions for insert
  with check (auth.uid() = user_id or auth.uid() is null);

drop policy if exists "Users can view their own feedback" on public.feedback_submissions;
create policy "Users can view their own feedback"
  on public.feedback_submissions for select
  using (auth.uid() = user_id);

drop policy if exists "Admins can view and update all feedback" on public.feedback_submissions;
create policy "Admins can view and update all feedback"
  on public.feedback_submissions for all
  using (coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin');

drop policy if exists "Admins can view audit logs" on public.admin_audit_logs;
create policy "Admins can view audit logs"
  on public.admin_audit_logs for select
  using (coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin');

-- ================================================================
-- SECTION 5: COLUMN-LEVEL PRIVILEGE HARDENING
-- ================================================================
revoke update on public.profiles from authenticated, anon, public;
revoke update on public.portfolios from authenticated, anon, public;
revoke update on public.learning_progress from authenticated, anon, public;
revoke update on public.quiz_attempts from authenticated, anon, public;
revoke update on public.paper_orders from authenticated, anon, public;

-- Grant selective non-privileged column updates
grant update (full_name, avatar_url) on public.profiles to authenticated;
grant update (positions, trade_history) on public.portfolios to authenticated;

-- Grants for selects and inserts
grant select on public.profiles to authenticated, anon;
grant select, insert on public.portfolios to authenticated;
grant select, insert on public.learning_progress to authenticated;
grant select, insert on public.quiz_attempts to authenticated;
grant select, insert on public.paper_orders to authenticated;
grant all on public.user_activity_pings to authenticated;
grant insert on public.user_login_events to authenticated;
grant select, insert on public.feedback_submissions to authenticated, anon;

-- ================================================================
-- SECTION 6: TRIGGERS & SECURITY DEFINER FUNCTIONS
-- ================================================================

-- 1. Profile Field Protection Trigger
create or replace function public.protect_profile_privileged_fields()
returns trigger as $$
begin
  if (new.role is distinct from old.role) then
    if (
      current_user != 'service_role'
      and coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') != 'admin'
    ) then
      raise exception 'Access Denied: Changing account roles directly is forbidden.';
    end if;
  end if;

  if (new.id is distinct from old.id or new.email is distinct from old.email) then
    raise exception 'Access Denied: Modifying core user identifiers is forbidden.';
  end if;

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

-- 2. Automatic User & Portfolio Provisioning on Signup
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

  -- Record first login event
  insert into public.user_login_events (user_id, email, provider)
  values (new.id, new.email, coalesce(new.raw_app_meta_data->>'provider', 'google'))
  on conflict do nothing;

  return new;
end;
$$ language plpgsql security definer
set search_path = public, auth, pg_temp;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 3. Trusted Server-Side Function: Promote User to Admin
create or replace function public.set_admin_role(user_email text)
returns text as $$
declare
  target_user_id uuid;
begin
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

  update auth.users
  set raw_app_meta_data = raw_app_meta_data || '{"role": "admin"}'::jsonb
  where id = target_user_id;

  update public.profiles
  set role = 'admin'
  where id = target_user_id;

  insert into public.admin_audit_logs (admin_email, action, target_user_id, details)
  values (
    coalesce(auth.jwt() ->> 'email', 'service_role'),
    'PROMOTE_ADMIN',
    target_user_id,
    jsonb_build_object('promoted_email', user_email, 'timestamp', now())
  );

  return 'Success: Granted administrator privileges to ' || user_email;
end;
$$ language plpgsql security definer
set search_path = public, auth, pg_temp;

-- 4. Server-Side Trusted Trade Execution Function (Protects Cash Balance & Invariants)
create or replace function public.execute_paper_trade(
  p_asset_id text,
  p_action text,
  p_quantity integer,
  p_price numeric
)
returns jsonb as $$
declare
  v_user_id uuid;
  v_cost numeric;
  v_current_cash numeric;
  v_positions jsonb;
  v_history jsonb;
  v_new_positions jsonb := '[]'::jsonb;
  v_pos record;
  v_found boolean := false;
begin
  v_user_id := auth.uid();
  if v_user_id is null then
    raise exception 'Authentication required.';
  end if;

  if p_quantity <= 0 or p_price <= 0 then
    raise exception 'Invalid trade arguments.';
  end if;

  v_cost := p_quantity * p_price;

  -- Lock portfolio row for update
  select cash_balance, positions, trade_history
  into v_current_cash, v_positions, v_history
  from public.portfolios
  where user_id = v_user_id
  for update;

  if p_action = 'BUY' then
    if v_current_cash < v_cost then
      return jsonb_build_object('success', false, 'error', 'Insufficient virtual cash balance.');
    end if;

    v_current_cash := v_current_cash - v_cost;

    -- Update or add position
    for v_pos in select * from jsonb_to_recordset(v_positions) as x(asset_id text, quantity integer, avg_price numeric, type text)
    loop
      if v_pos.asset_id = p_asset_id and v_pos.type = 'BUY' then
        v_found := true;
        v_new_positions := v_new_positions || jsonb_build_object(
          'asset_id', p_asset_id,
          'quantity', v_pos.quantity + p_quantity,
          'avg_price', ((v_pos.quantity * v_pos.avg_price) + v_cost) / (v_pos.quantity + p_quantity),
          'type', 'BUY'
        );
      else
        v_new_positions := v_new_positions || to_jsonb(v_pos);
      end if;
    end loop;

    if not v_found then
      v_new_positions := v_new_positions || jsonb_build_object(
        'asset_id', p_asset_id,
        'quantity', p_quantity,
        'avg_price', p_price,
        'type', 'BUY'
      );
    end if;

  elsif p_action = 'SELL' then
    v_current_cash := v_current_cash + v_cost;

    for v_pos in select * from jsonb_to_recordset(v_positions) as x(asset_id text, quantity integer, avg_price numeric, type text)
    loop
      if v_pos.asset_id = p_asset_id and v_pos.type = 'BUY' then
        v_found := true;
        if v_pos.quantity > p_quantity then
          v_new_positions := v_new_positions || jsonb_build_object(
            'asset_id', p_asset_id,
            'quantity', v_pos.quantity - p_quantity,
            'avg_price', v_pos.avg_price,
            'type', 'BUY'
          );
        end if;
      else
        v_new_positions := v_new_positions || to_jsonb(v_pos);
      end if;
    end loop;

    if not v_found then
      return jsonb_build_object('success', false, 'error', 'No open long position to sell.');
    end if;
  else
    raise exception 'Invalid action. Must be BUY or SELL.';
  end if;

  -- Append to history
  v_history := v_history || jsonb_build_object(
    'asset_id', p_asset_id,
    'action', p_action,
    'quantity', p_quantity,
    'price', p_price,
    'timestamp', extract(epoch from now()) * 1000
  );

  -- Update portfolio row
  update public.portfolios
  set cash_balance = v_current_cash,
      positions = v_new_positions,
      trade_history = v_history,
      updated_at = timezone('utc'::text, now())
  where user_id = v_user_id;

  -- Record order in authoritative table
  insert into public.paper_orders (user_id, asset_id, action, quantity, execution_price, total_amount)
  values (v_user_id, p_asset_id, p_action, p_quantity, p_price, v_cost);

  return jsonb_build_object('success', true, 'cash_balance', v_current_cash, 'positions', v_new_positions);
end;
$$ language plpgsql security definer
set search_path = public, auth, pg_temp;

-- 5. Revoke direct RPC execution from untrusted roles
revoke all on function public.set_admin_role(text) from public, anon, authenticated;
grant execute on function public.set_admin_role(text) to service_role;
revoke all on function public.protect_profile_privileged_fields() from public, anon, authenticated;
grant execute on function public.protect_profile_privileged_fields() to service_role;
revoke all on function public.handle_new_user() from public, anon, authenticated;
grant execute on function public.handle_new_user() to service_role;
grant execute on function public.execute_paper_trade(text, text, integer, numeric) to authenticated;
