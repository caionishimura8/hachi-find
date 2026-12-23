-- Hachi Find · banco de dados (Supabase) · etapa 2: perfis de usuário (login)
-- Cole este arquivo inteiro em: Supabase → SQL Editor → New query → Run

create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  name        text not null default '' check (char_length(name) <= 80),
  phone       text check (char_length(phone) <= 30),
  country     text check (char_length(country) <= 10),
  birth       date,
  game        jsonb not null default '{"points":0,"badges":[],"trips":[],"checkins":0}'::jsonb
              check (pg_column_size(game) < 200000),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- cada pessoa só enxerga e altera o PRÓPRIO perfil
drop policy if exists "ver meu perfil" on public.profiles;
create policy "ver meu perfil" on public.profiles
  for select to authenticated using (auth.uid() = id);

drop policy if exists "criar meu perfil" on public.profiles;
create policy "criar meu perfil" on public.profiles
  for insert to authenticated with check (auth.uid() = id);

drop policy if exists "editar meu perfil" on public.profiles;
create policy "editar meu perfil" on public.profiles
  for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

grant select, insert, update on public.profiles to authenticated;

-- atualiza a data de edição
create or replace function public.touch_profile() returns trigger
language plpgsql as $$ begin new.updated_at = now(); return new; end $$;
drop trigger if exists trg_touch_profile on public.profiles;
create trigger trg_touch_profile before update on public.profiles
  for each row execute function public.touch_profile();

-- cria o perfil automaticamente quando alguém se cadastra
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare m jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
begin
  begin
    insert into public.profiles (id, name, phone, country, birth)
    values (new.id,
            left(coalesce(m->>'name',''), 80),
            left(nullif(m->>'phone',''), 30),
            left(nullif(m->>'country',''), 10),
            nullif(m->>'birth','')::date);
  exception when others then
    insert into public.profiles (id) values (new.id) on conflict do nothing;
  end;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
