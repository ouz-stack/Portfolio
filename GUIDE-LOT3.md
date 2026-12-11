# Guide lot 3 — Galerie Dakar 2026 et loader

## 1. Créer la table de la galerie (une seule fois)
Supabase → **SQL Editor** → **New query** → colle tout `supabase/lot3.sql` → **Run**.

## 2. Ajouter tes photos JOJ
1. Lance le site (`npm run dev`), va sur `/admin`, connecte-toi, ouvre l'onglet **Galerie Dakar 2026**.
2. **Ajouter plusieurs photos** : sélectionne toutes tes photos d'un coup. Elles sont réduites automatiquement (1920 px maximum) puis envoyées.
3. Pour chaque photo, clique **Modifier** et renseigne :
   - **Titre** et **Légende** (affichés dans la barre d'infos sous le carrousel) ;
   - **Catégorie** : texte libre. Les boutons de filtre se créent tout seuls à partir des catégories utilisées (ils apparaissent dès qu'il y en a au moins deux).
   - **Ordre** : 1 s'affiche en premier.
4. Recharge le site : la section **Dakar 2026** affiche le carrousel, les miniatures et le plein écran (clic sur la grande photo, flèches du clavier, Échap pour fermer).

## Autre option : mettre les photos dans le code
Copie-les dans `public/images/joj/` et ajoute-les dans `lib/data.js`, tableau `gallery` :
`{ src: '/images/joj/photo-1.jpg', title: 'Titre', caption: 'Légende', cat: 'Catégorie' }`
Ce tableau ne sert que tant que la base est vide.

## Textes à personnaliser
`lib/data.js` → objet `dakar` : titre et phrase d'introduction de la section.

## Bon à savoir
- Garde des photos personnelles uniquement (que tu as prises toi-même).
- Supabase gratuit offre un espace de stockage limité : les photos réduites à 1920 px restent légères.
