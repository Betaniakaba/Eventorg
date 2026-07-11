-- Gathr initial schema: identity, plan and usage only.
-- Event data (participants, budgets, tasks) never touches the server.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  plan text not null default 'free' check (plan in ('free', 'basic', 'pro', 'org')),
  runs_used integer not null default 0,
  runs_limit integer not null default 10,
  current_period_start timestamptz not null default now(),
  ls_customer_id text,
  created_at timestamptz not null default now()
);

create table if not exists public.usage_log (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  agent_key text not null,
  created_at timestamptz not null default now()
);

create index if not exists usage_log_user_idx on public.usage_log (user_id, created_at desc);

-- Row Level Security: users see and touch only their own rows.
alter table public.profiles enable row level security;
alter table public.usage_log enable row level security;

create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "usage_log_select_own" on public.usage_log
  for select using (auth.uid() = user_id);

-- Quota accounting and plan changes happen via the service role,
-- which bypasses RLS; no insert/delete policies are granted to users.

-- Auto-create a profile whenever a user signs up.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
