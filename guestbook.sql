-- The guestbook table. Only the website's server, using the secret key, can read or add messages.
create table if not exists public.tharchaw_memories (
  id uuid primary key,
  name text not null check (char_length(name) between 1 and 80),
  message text not null check (char_length(message) between 1 and 3000),
  created_at timestamptz not null default now()
);
alter table public.tharchaw_memories enable row level security;
revoke all on public.tharchaw_memories from anon, authenticated;
grant select, insert on public.tharchaw_memories to service_role;
