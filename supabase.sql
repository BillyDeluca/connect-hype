-- Rode este arquivo inteiro no Supabase: SQL Editor > New query > Run
create table if not exists docs (
  col  text  not null,
  id   text  not null,
  data jsonb not null default '{}',
  primary key (col, id)
);
alter table docs enable row level security;
drop policy if exists "logados leem e gravam" on docs;
create policy "logados leem e gravam" on docs for all to authenticated using (true) with check (true);
alter publication supabase_realtime add table docs;

insert into storage.buckets (id, name, public) values ('fotos', 'fotos', true) on conflict (id) do nothing;
drop policy if exists "logados enviam fotos" on storage.objects;
create policy "logados enviam fotos" on storage.objects for insert to authenticated with check (bucket_id = 'fotos');
drop policy if exists "logados apagam fotos" on storage.objects;
create policy "logados apagam fotos" on storage.objects for delete to authenticated using (bucket_id = 'fotos');
