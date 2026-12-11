-- =========================================================
--  Plataforma de invitaciones · configuración de Supabase
--  Pegar TODO en Supabase → SQL Editor → New query → Run
-- =========================================================

-- 1) Marca de cada emprendedora
create table if not exists public.perfiles (
  id uuid primary key references auth.users(id) on delete cascade,
  marca text default '',
  instagram text default '',
  whatsapp text default '',
  updated_at timestamptz not null default now()
);

-- 2) Invitaciones
create table if not exists public.invitaciones (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid() references auth.users(id) on delete cascade,
  slug text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{2,60}$'),
  plantilla text not null default 'paris-azul',
  datos jsonb not null default '{}'::jsonb,
  publicada boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists invitaciones_owner_idx on public.invitaciones(owner);

create or replace function public.set_updated_at() returns trigger
language plpgsql as $$ begin new.updated_at = now(); return new; end $$;
drop trigger if exists t_inv_upd on public.invitaciones;
create trigger t_inv_upd before update on public.invitaciones
  for each row execute function public.set_updated_at();

-- Permisos básicos (por si el proyecto se creó sin "Grant API access" activado)
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.perfiles, public.invitaciones to authenticated;

-- 3) Seguridad: cada emprendedora ve y edita SOLO lo suyo
alter table public.perfiles enable row level security;
alter table public.invitaciones enable row level security;

drop policy if exists "perfil propio" on public.perfiles;
create policy "perfil propio" on public.perfiles for all to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists "ver propias" on public.invitaciones;
create policy "ver propias" on public.invitaciones for select to authenticated using (owner = auth.uid());
drop policy if exists "crear propias" on public.invitaciones;
create policy "crear propias" on public.invitaciones for insert to authenticated with check (owner = auth.uid());
drop policy if exists "editar propias" on public.invitaciones;
create policy "editar propias" on public.invitaciones for update to authenticated using (owner = auth.uid()) with check (owner = auth.uid());
drop policy if exists "borrar propias" on public.invitaciones;
create policy "borrar propias" on public.invitaciones for delete to authenticated using (owner = auth.uid());

-- 4) Los invitados leen UNA invitación publicada por su link (no pueden listar las demás)
create or replace function public.invitacion_publica(p_slug text)
returns table (plantilla text, datos jsonb)
language sql stable security definer set search_path = public as $$
  select i.plantilla, i.datos from public.invitaciones i
  where i.slug = lower(p_slug) and i.publicada limit 1
$$;
revoke all on function public.invitacion_publica(text) from public;
grant execute on function public.invitacion_publica(text) to anon, authenticated;

-- 5) Fotos: carpeta pública de lectura; cada una sube solo a su carpeta
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fotos', 'fotos', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true;

drop policy if exists "fotos subir propias" on storage.objects;
create policy "fotos subir propias" on storage.objects for insert to authenticated
  with check (bucket_id = 'fotos' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "fotos ver propias" on storage.objects;
create policy "fotos ver propias" on storage.objects for select to authenticated
  using (bucket_id = 'fotos' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "fotos borrar propias" on storage.objects;
create policy "fotos borrar propias" on storage.objects for delete to authenticated
  using (bucket_id = 'fotos' and (storage.foldername(name))[1] = auth.uid()::text);
