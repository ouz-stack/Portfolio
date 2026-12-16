-- LOT 3 : à exécuter une seule fois dans Supabase > SQL Editor (après schema.sql et seed.sql).
create table gallery (
  id bigint generated always as identity primary key, position int default 0,
  title text, caption text, category text, image_url text not null, created_at timestamptz default now());
alter table gallery enable row level security;
create policy "lecture publique" on gallery for select using (true);
create policy "ecriture admin" on gallery for all to authenticated using (is_admin()) with check (is_admin());
np