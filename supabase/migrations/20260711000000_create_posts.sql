-- ClimateNotes: posts table
--
-- This app has no authentication. Anyone can read, create, update, and
-- delete posts, so Row Level Security is enabled with fully permissive
-- policies rather than being used to restrict access.

create extension if not exists pgcrypto;

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text not null,
  cover_image_url text,
  published boolean not null default false,
  -- Optional: not used for access control, just an optional attribution field.
  author_id uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.posts is 'Public blog posts for ClimateNotes. No auth required to read or write.';

-- The home feed queries published posts ordered by recency.
create index if not exists posts_published_created_at_idx
  on public.posts (published, created_at desc);

-- Keep updated_at accurate on every row update.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists posts_set_updated_at on public.posts;
create trigger posts_set_updated_at
  before update on public.posts
  for each row
  execute function public.set_updated_at();

-- Row Level Security
alter table public.posts enable row level security;

drop policy if exists "Anyone can read posts" on public.posts;
create policy "Anyone can read posts"
  on public.posts for select
  using (true);

drop policy if exists "Anyone can create posts" on public.posts;
create policy "Anyone can create posts"
  on public.posts for insert
  with check (true);

drop policy if exists "Anyone can update posts" on public.posts;
create policy "Anyone can update posts"
  on public.posts for update
  using (true)
  with check (true);

drop policy if exists "Anyone can delete posts" on public.posts;
create policy "Anyone can delete posts"
  on public.posts for delete
  using (true);
