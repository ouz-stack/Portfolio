# Guide lot 2 — Base de données, espace admin, formulaire de contact

Fais les étapes dans l'ordre. Compte environ 30 minutes.

## 1. Créer le projet Supabase
1. Va sur **supabase.com**, connecte-toi (GitHub possible), clique **New project**.
2. Nom : `portfolio`. Choisis un **mot de passe de base de données** (note-le), et une région en **Europe**.
3. Attends 1 à 2 minutes que le projet soit prêt.

## 2. Créer les tables et remplir le contenu
1. Menu de gauche → **SQL Editor** → **New query**.
2. Ouvre `supabase/schema.sql`, copie tout, colle, clique **Run**. Message « Success » attendu.
3. Nouvelle requête → colle tout `supabase/seed.sql` → **Run**. (À faire **une seule fois** : relancer effacerait tes modifications faites dans l'admin.)
4. Vérifie dans **Table Editor** : `projects` doit contenir 14 lignes.

## 3. Créer ton compte admin (le seul autorisé)
1. **Authentication → Users → Add user → Create new user**.
2. Email : `agnealhousseynou@gmail.com` (c'est l'adresse écrite dans `is_admin()` du fichier schema.sql). Choisis un mot de passe fort. Coche **Auto Confirm User**.
3. Ensuite, désactive les inscriptions publiques : dans **Authentication**, ouvre les réglages de connexion (Sign In / Providers) et désactive **Allow new users to sign up**. Les libellés peuvent varier un peu selon la version de Supabase.

## 4. Récupérer les clés
**Project Settings → API** (ou « API Keys ») :
- **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
- clé **anon / public** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- clé **service_role** (secrète) → `SUPABASE_SERVICE_ROLE_KEY`

La clé `service_role` donne tous les pouvoirs : ne la partage jamais, ne la colle jamais dans le code ni sur GitHub.

## 5. Les emails de contact (Resend)
1. **resend.com** → crée un compte → **API Keys → Create API Key** → copie-la dans `RESEND_API_KEY`.
2. Sans domaine vérifié, Resend n'envoie qu'**à l'adresse de ton compte Resend**. Crée donc le compte avec `agnealhousseynou@gmail.com`. Quand mademba.dev sera acheté, on le vérifiera dans Resend.
3. Même sans Resend, les messages sont enregistrés en base et visibles dans l'admin.

## 6. Configurer et tester en local
1. Copie `.env.example` en `.env.local` et remplis les valeurs.
2. `npm install` puis `npm run dev`.
3. Ouvre `http://localhost:3000/admin`, connecte-toi, modifie un projet, enregistre, recharge le site.
4. Envoie un message depuis le formulaire : il apparaît dans **Admin → Messages** et dans ta boîte mail.

## Utiliser l'admin
- **Images et PDF** : bouton « Choisir un fichier » sous le champ → envoi automatique → adresse ajoutée. Les fichiers déjà dans `public/` s'écrivent `/images/nom.png`.
- **Ordre d'affichage** : champ « Ordre » (1 en premier).
- Les modifications apparaissent sur le site en moins d'une minute une fois en ligne.

## Dépannage
- « Email ou mot de passe incorrect » : vérifie que l'utilisateur existe et est confirmé (étape 3).
- « row-level security » à l'enregistrement : l'email de connexion n'est pas celui de `is_admin()`.
- Le site affiche l'ancien contenu : normal si les variables Supabase ne sont pas renseignées (il lit alors `lib/data.js`).
- Formulaire : « Envoi indisponible » = ni Supabase ni Resend ne sont configurés.
