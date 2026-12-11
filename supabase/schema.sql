-- ÉTAPE 1 : à exécuter une seule fois dans Supabase > SQL Editor.
-- Si ton adresse admin change, modifie-la dans la fonction is_admin() ci-dessous.

create table projects (
  id text primary key, position int default 0, name text not null,
  categories text[] default '{}', status text default 'Terminé', description text default '',
  tech text[] default '{}', images text[] default '{}', features text[] default '{}',
  pdf text, demo text, github text, auth text[], created_at timestamptz default now());
create table skills (id bigint generated always as identity primary key, position int default 0, title text not null, level text not null, items text[] default '{}');
create table experiences (id bigint generated always as identity primary key, position int default 0, period text, title text not null, org text, description text, file_url text, file_label text);
create table certifications (id bigint generated always as identity primary key, position int default 0, title text not null, org text, file_url text);
create table messages (id bigint generated always as identity primary key, name text, email text, subject text, message text, created_at timestamptz default now());

create function is_admin() returns boolean language sql stable as
$$ select coalesce(auth.jwt() ->> 'email', '') = 'agnealhousseynou@gmail.com' $$;

-- Contenu : lecture pour tout le monde, écriture réservée à l'admin
do $$ declare t text; begin
  foreach t in array array['projects','skills','experiences','certifications'] loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy "lecture publique" on %I for select using (true)', t);
    execute format('create policy "ecriture admin" on %I for all to authenticated using (is_admin()) with check (is_admin())', t);
  end loop;
end $$;

-- Messages : AUCUN accès public. Le serveur du site les écrit avec la clé service_role ; seul l'admin les lit.
alter table messages enable row level security;
create policy "admin messages" on messages for all to authenticated using (is_admin()) with check (is_admin());

-- Stockage des fichiers (images, PDF) : lecture publique, envoi réservé à l'admin
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict do nothing;
create policy "lecture media" on storage.objects for select using (bucket_id = 'media');
create policy "ecriture media admin" on storage.objects for all to authenticated
  using (bucket_id = 'media' and is_admin()) with check (bucket_id = 'media' and is_admin());
