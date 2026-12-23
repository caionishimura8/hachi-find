-- Hachi Find · etapa 2: fotos, endereço, curtidas, comentários e visitas por empresa
-- Cole este arquivo inteiro em: Supabase → SQL Editor → New query → Run (pode rodar mais de uma vez)

-- 1) Fotos e endereço na empresa (planos 2 e 3)
alter table public.companies add column if not exists photos  jsonb not null default '[]'::jsonb;
alter table public.companies add column if not exists address text;
alter table public.companies drop constraint if exists companies_photos_size;
alter table public.companies add  constraint companies_photos_size check (pg_column_size(photos) < 1800000);
alter table public.companies drop constraint if exists companies_address_len;
alter table public.companies add  constraint companies_address_len check (address is null or char_length(address) <= 160);

-- 2) Visitas por empresa (ninguém lê a tabela direto; só pelas funções abaixo)
create table if not exists public.company_views (
  company_id uuid primary key references public.companies(id) on delete cascade,
  n bigint not null default 0
);
alter table public.company_views enable row level security;

-- 3) Curtidas (precisa estar logado; cada pessoa curte 1 vez)
create table if not exists public.company_likes (
  company_id uuid not null references public.companies(id) on delete cascade,
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (company_id, user_id)
);
alter table public.company_likes enable row level security;
drop policy if exists "ver minhas curtidas" on public.company_likes;
create policy "ver minhas curtidas" on public.company_likes for select to authenticated using (auth.uid() = user_id);
drop policy if exists "curtir" on public.company_likes;
create policy "curtir" on public.company_likes for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "descurtir" on public.company_likes;
create policy "descurtir" on public.company_likes for delete to authenticated using (auth.uid() = user_id);
grant select, insert, delete on public.company_likes to authenticated;

-- 4) Comentários (qualquer um lê; precisa estar logado para comentar)
create table if not exists public.company_comments (
  id         bigserial primary key,
  company_id uuid not null references public.companies(id) on delete cascade,
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  author     text not null check (char_length(author) between 1 and 40),
  body       text not null check (char_length(body) between 1 and 500),
  created_at timestamptz not null default now()
);
create index if not exists company_comments_company on public.company_comments(company_id, created_at desc);
alter table public.company_comments enable row level security;
drop policy if exists "ver comentarios" on public.company_comments;
create policy "ver comentarios" on public.company_comments for select to anon, authenticated using (true);
drop policy if exists "comentar" on public.company_comments;
create policy "comentar" on public.company_comments for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "apagar meu comentario" on public.company_comments;
create policy "apagar meu comentario" on public.company_comments for delete to authenticated using (auth.uid() = user_id);
grant select on public.company_comments to anon, authenticated;
grant insert, delete on public.company_comments to authenticated;
grant usage, select on sequence public.company_comments_id_seq to authenticated;

-- 5) Funções: soma visita e devolve os números da empresa
create or replace function public.hit_company(cid uuid) returns bigint
language sql security definer set search_path = public as
$$
  insert into public.company_views(company_id, n)
  select id, 1 from public.companies where id = cid and status = 'active'
  on conflict (company_id) do update set n = public.company_views.n + 1
  returning n
$$;

create or replace function public.company_stats(cid uuid) returns json
language sql security definer stable set search_path = public as
$$
  select json_build_object(
    'views',    coalesce((select n from public.company_views where company_id = cid), 0),
    'likes',    (select count(*) from public.company_likes where company_id = cid),
    'comments', (select count(*) from public.company_comments where company_id = cid),
    'liked',    exists(select 1 from public.company_likes where company_id = cid and user_id = auth.uid())
  )
$$;

revoke all on function public.hit_company(uuid)   from public;
revoke all on function public.company_stats(uuid) from public;
grant execute on function public.hit_company(uuid)   to anon, authenticated;
grant execute on function public.company_stats(uuid) to anon, authenticated;
