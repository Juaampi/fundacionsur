create extension if not exists pgcrypto;

create table if not exists class_contents (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  category text not null,
  date date not null default now(),
  file_url text not null,
  file_path text,
  image_url text,
  image_path text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists class_contents_updated_at on class_contents;
create trigger class_contents_updated_at
before update on class_contents
for each row
execute function set_updated_at();
