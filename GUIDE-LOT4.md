# Guide lot 4 — Français/Anglais et chatbot IA

## 1. Ajouter les colonnes anglaises (une seule fois)
Supabase → **SQL Editor** → **New query** → colle tout `supabase/lot4.sql` → **Run**.
(Ordre complet si tu repars de zéro : `schema.sql`, `seed.sql`, `lot3.sql`, puis `lot4.sql`.)

## 2. Le bouton FR / EN
- Il est dans le menu en haut. Le choix est mémorisé dans le navigateur du visiteur.
- Les textes fixes (accueil, à propos, formation, boutons, formulaire…) sont dans `lib/ui.js` et `lib/en.js`.
- Le contenu de l'admin a maintenant des champs « (anglais) » : nom, description, titre, période… **Si un champ anglais est vide, le site affiche le français.** Quand tu ajoutes un projet, remplis donc aussi sa version anglaise.

## 3. Le chatbot : trois façons de le faire fonctionner

**A. Sans clé (rien à configurer).** Il répond avec des réponses de secours construites à partir de ton contenu (projets, compétences, contact, salutations…). C'est simple mais moins souple qu'une vraie IA.

**B. Avec Gemini (offre gratuite possible).**
1. Va sur **aistudio.google.com** → **Get API key** → copie la clé.
2. Dans `.env.local` : `GEMINI_API_KEY=ta_clé`
3. **Le nom du modèle** : Google renomme et retire ses modèles très souvent (c'est ce qui avait cassé ton ancien chatbot : les modèles 1.5, 2.0 et 2.5 sont retirés ou redirigés). Le projet utilise `gemini-4-hydrogen`, que la documentation Google indiquait disponible en offre gratuite au moment où j'écris. Vérifie la liste dans AI Studio et, si besoin, change `GEMINI_MODEL` dans `.env.local`.

**C. Avec Claude (payant, crédit à prépayer).** Clé sur console.anthropic.com, puis dans `.env.local` : `AI_PROVIDER=anthropic` et `ANTHROPIC_API_KEY=ta_clé`.

## 4. Comment ça marche, et ce que ça change
- La clé reste **sur le serveur** : jamais visible par les visiteurs, plus de problème de CORS.
- Si l'IA est indisponible (quota dépassé, modèle retiré, panne), le chatbot **bascule tout seul sur les réponses de secours** : il ne reste jamais muet. Le terminal affiche alors `chat IA indisponible : …` avec la raison.
- L'IA ne connaît que ton portfolio (profil, projets, compétences, expériences, contact). Elle lit le contenu à jour de la base. Elle répond dans la langue du visiteur.
- Limites : 500 caractères par message et 20 messages par visiteur toutes les 10 minutes.

## 5. Tester
`npm install` puis `npm run dev`. Ouvre le site, clique la bulle en bas à droite, écris « Salam Aleykoum », « Quels sont tes projets ? », puis bascule en EN et pose la même question.

## À savoir
- Les étiquettes de compétences (ex. « Cas d'utilisation », « Vente ») restent en français pour l'instant ; les titres de catégories sont traduits.
- Au déploiement sur Vercel, les mêmes variables seront à recopier dans les réglages du projet.
