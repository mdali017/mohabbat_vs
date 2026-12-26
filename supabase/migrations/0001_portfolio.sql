-- Portfolio schema: profile, projects, contact messages, admins, media storage.
-- Run once in Supabase: SQL Editor > New query > paste > Run.

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table public.profile (
  id                 int primary key default 1 check (id = 1), -- one row only
  name               text not null check (char_length(name) between 1 and 80),
  role               text not null check (char_length(role) between 1 and 120),
  headline           text not null check (char_length(headline) between 1 and 140),
  intro              text not null check (char_length(intro) between 1 and 400),
  about              text not null check (char_length(about) between 1 and 3000),
  location           text not null check (char_length(location) between 1 and 80),
  email              text not null check (char_length(email) between 3 and 200),
  available          boolean not null default true,
  github_url         text not null,
  linkedin_url       text not null,
  cv_url             text,
  updated_at         timestamptz not null default now()
);

create table public.projects (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 80),
  title       text not null check (char_length(title) between 1 and 80),
  tagline     text not null check (char_length(tagline) between 1 and 140),
  summary     text not null check (char_length(summary) between 1 and 400),
  body        text not null default '' check (char_length(body) <= 8000),
  year        int  not null check (year between 2000 and 2100),
  status      text not null default 'live' check (status in ('live', 'in_progress', 'completed')),
  stack       text[] not null default '{}',
  highlights  text[] not null default '{}',
  cover_url   text,
  live_url    text,
  repo_url    text,
  featured    boolean not null default false,
  published   boolean not null default true,
  sort_order  int not null default 100,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index projects_public_order_idx on public.projects (sort_order, year desc) where published;

create table public.messages (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 1 and 100),
  email       text not null check (char_length(email) between 3 and 200),
  topic       text not null check (char_length(topic) between 1 and 60),
  body        text not null check (char_length(body) between 1 and 4000),
  sender_hash text not null, -- salted hash of the sender's IP, never the IP itself
  read_at     timestamptz,
  created_at  timestamptz not null default now()
);

create index messages_created_idx on public.messages (created_at desc);
create index messages_sender_idx  on public.messages (sender_hash, created_at desc);

-- ---------------------------------------------------------------------------
-- Functions
-- ---------------------------------------------------------------------------

-- Is the signed-in user an admin? Security definer so policies can call it
-- without giving anyone read access to the admins table.
create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admins where user_id = (select auth.uid())
  );
$$;

create function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger profile_touch  before update on public.profile
  for each row execute function public.touch_updated_at();
create trigger projects_touch before update on public.projects
  for each row execute function public.touch_updated_at();

-- The only way to add a message. Callable by the server's secret key alone, so
-- nobody can skip the rate limit by calling the database API directly.
create function public.submit_message(
  p_name text, p_email text, p_topic text, p_body text, p_sender_hash text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_id uuid;
begin
  -- One sender at a time, so parallel requests cannot slip past the count.
  perform pg_advisory_xact_lock(hashtextextended(p_sender_hash, 0));

  if (select count(*) from public.messages
      where sender_hash = p_sender_hash
        and created_at > now() - interval '1 hour') >= 5
     or (select count(*) from public.messages
         where created_at > now() - interval '1 hour') >= 100
  then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;

  insert into public.messages (name, email, topic, body, sender_hash)
  values (p_name, p_email, p_topic, p_body, p_sender_hash)
  returning id into new_id;

  return new_id;
end;
$$;

revoke all on function public.submit_message(text, text, text, text, text) from public, anon, authenticated;
grant execute on function public.submit_message(text, text, text, text, text) to service_role;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Grants and row level security
-- ---------------------------------------------------------------------------

revoke all on public.admins, public.profile, public.projects, public.messages from anon, authenticated;

grant select on public.profile, public.projects to anon, authenticated;
grant insert, update, delete on public.projects to authenticated;
grant insert, update on public.profile to authenticated;
grant select, update, delete on public.messages to authenticated;

alter table public.admins   enable row level security; -- no policies: reachable only through is_admin()
alter table public.profile  enable row level security;
alter table public.projects enable row level security;
alter table public.messages enable row level security;

create policy "Anyone can read the profile" on public.profile
  for select to anon, authenticated using (true);
create policy "Admins can add the profile" on public.profile
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admins can edit the profile" on public.profile
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

create policy "Anyone can read published projects" on public.projects
  for select to anon, authenticated using (published or (select public.is_admin()));
create policy "Admins can add projects" on public.projects
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admins can edit projects" on public.projects
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins can delete projects" on public.projects
  for delete to authenticated using ((select public.is_admin()));

create policy "Admins can read messages" on public.messages
  for select to authenticated using ((select public.is_admin()));
create policy "Admins can mark messages" on public.messages
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins can delete messages" on public.messages
  for delete to authenticated using ((select public.is_admin()));

-- ---------------------------------------------------------------------------
-- Storage: public bucket for project covers and the CV
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880,
        array['image/webp', 'image/png', 'image/jpeg', 'image/avif', 'application/pdf'])
on conflict (id) do nothing;

create policy "Admins can list media" on storage.objects
  for select to authenticated using (bucket_id = 'media' and (select public.is_admin()));
create policy "Admins can upload media" on storage.objects
  for insert to authenticated with check (bucket_id = 'media' and (select public.is_admin()));
create policy "Admins can delete media" on storage.objects
  for delete to authenticated using (bucket_id = 'media' and (select public.is_admin()));
