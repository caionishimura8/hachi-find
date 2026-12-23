-- Hachi Find · banco de dados (Supabase) · etapa 1: empresas + contador de visitas
-- Cole este arquivo inteiro em: Supabase → SQL Editor → New query → Run

-- 1) EMPRESAS --------------------------------------------------------------
create table if not exists public.companies (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 2 and 80),
  cat         text not null check (char_length(cat) <= 30),
  pref        text not null check (char_length(pref) <= 30),
  city_name   text check (char_length(city_name) <= 60),
  plan        smallint not null default 1 check (plan between 1 and 3),
  langs       text[] not null default '{PT}',
  descr       text check (char_length(descr) <= 1000),
  logo        text check (char_length(logo) <= 400000),
  links       jsonb not null default '[]'::jsonb check (pg_column_size(links) < 4000),
  contacts    jsonb not null default '{}'::jsonb check (pg_column_size(contacts) < 2000),
  status      text not null default 'pending' check (status in ('pending','active','rejected')),
  created_at  timestamptz not null default now()
);

alter table public.companies enable row level security;

-- qualquer pessoa vê só as empresas aprovadas (status = active)
drop policy if exists "ver empresas aprovadas" on public.companies;
create policy "ver empresas aprovadas" on public.companies
  for select to anon, authenticated using (status = 'active');

-- qualquer pessoa pode cadastrar, mas sempre como "pending" (você aprova depois)
drop policy if exists "cadastrar empresa pendente" on public.companies;
create policy "cadastrar empresa pendente" on public.companies
  for insert to anon, authenticated with check (status = 'pending');

grant select, insert on public.companies to anon, authenticated;

-- 2) CONTADOR DE VISITAS ------------------------------------------------------
create table if not exists public.site_counter (
  id int primary key default 1 check (id = 1),
  n  bigint not null default 0
);
insert into public.site_counter (id, n) values (1, 0) on conflict (id) do nothing;
alter table public.site_counter enable row level security;   -- sem policy: ninguém lê direto

create or replace function public.hit_counter() returns bigint
language sql security definer set search_path = public as
$$ update public.site_counter set n = n + 1 where id = 1 returning n $$;

create or replace function public.get_count() returns bigint
language sql security definer stable set search_path = public as
$$ select n from public.site_counter where id = 1 $$;

revoke all on function public.hit_counter() from public;
revoke all on function public.get_count()  from public;
grant execute on function public.hit_counter() to anon, authenticated;
grant execute on function public.get_count()  to anon, authenticated;
