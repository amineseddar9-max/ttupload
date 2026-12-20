create table if not exists files (
  id text primary key, name text not null, size bigint not null, mime text,
  owner_token text not null, status text not null default 'pending',
  is_public boolean not null default false, created_at timestamptz not null default now());
alter table files enable row level security; -- no policies: only the server key can touch it
insert into storage.buckets (id, name, public) values ('files','files',false) on conflict do nothing;
