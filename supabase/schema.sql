-- Run once in Supabase SQL Editor. Replace the email in is_admin() first.

create or replace function public.is_admin() returns boolean
language sql stable as $$
  select coalesce(auth.jwt() ->> 'email', '') = 'GANTI_DENGAN_EMAIL_KAMU'
$$;

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  title jsonb not null,
  category jsonb not null,
  period text not null,
  url text,
  image text,
  description jsonb not null,
  tech text[] not null default '{}',
  sort int not null default 0
);

create table public.services (
  id uuid primary key default gen_random_uuid(),
  title jsonb not null,
  description jsonb not null,
  features jsonb not null default '[]',
  price jsonb not null,
  sort int not null default 0
);

create table public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  title jsonb not null,
  category text not null,
  date date not null default current_date,
  excerpt jsonb not null,
  body jsonb not null
);

do $$
declare t text;
begin
  foreach t in array array['projects', 'services', 'articles'] loop
    -- newer Supabase projects don't auto-grant Data API access; RLS below still limits writes to the admin
    execute format('grant select on public.%I to anon, authenticated', t);
    execute format('grant insert, update, delete on public.%I to authenticated', t);
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "public read" on public.%I for select using (true)', t);
    execute format('create policy "admin write" on public.%I for all using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

insert into storage.buckets (id, name, public) values ('images', 'images', true);

create policy "admin upload" on storage.objects for insert
  with check (bucket_id = 'images' and public.is_admin());
create policy "admin update" on storage.objects for update
  using (bucket_id = 'images' and public.is_admin());
create policy "admin delete" on storage.objects for delete
  using (bucket_id = 'images' and public.is_admin());
