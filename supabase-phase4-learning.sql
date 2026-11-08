-- TradeXP Phase 4 (run once in Supabase SQL Editor AFTER existing supabase-schema.sql).
-- Syncs practice progress, not cash balances or real-money holdings.
-- Self-service progress is not a server-authoritative reward ledger.
create table if not exists public.tradexp_learning_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  completed_lessons jsonb not null default '[]'::jsonb,
  completed_assessments jsonb not null default '[]'::jsonb,
  unlocked_modules jsonb not null default '["stock_m1"]'::jsonb,
  xp integer not null default 0 check (xp between 0 and 10000000),
  streak integer not null default 0 check (streak between 0 and 3650),
  badges jsonb not null default '[]'::jsonb,
  last_lesson_id text,
  updated_at timestamptz not null default now(),
  constraint lesson_list_array check (jsonb_typeof(completed_lessons)='array'),
  constraint assessment_list_array check (jsonb_typeof(completed_assessments)='array'),
  constraint unlocked_list_array check (jsonb_typeof(unlocked_modules)='array'),
  constraint badges_list_array check (jsonb_typeof(badges)='array')
);
alter table public.tradexp_learning_state enable row level security;
drop policy if exists "Read own TradeXP learning state" on public.tradexp_learning_state;
create policy "Read own TradeXP learning state" on public.tradexp_learning_state
  for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Insert own TradeXP learning state" on public.tradexp_learning_state;
create policy "Insert own TradeXP learning state" on public.tradexp_learning_state
  for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "Update own TradeXP learning state" on public.tradexp_learning_state;
create policy "Update own TradeXP learning state" on public.tradexp_learning_state
  for update to authenticated using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
grant select,insert,update on public.tradexp_learning_state to authenticated;
-- The JS sync module explicitly scopes its queries to auth.uid().
-- For certificate-grade XP or competitive leaderboards, move awarding to a
-- server-side verified transaction and prevent direct client XP updates.