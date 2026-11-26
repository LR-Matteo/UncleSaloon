# Uncle Saloon : le site

Site statique (HTML + CSS + un peu de JavaScript). Pas de compilation, pas d'installation.

## Mettre en ligne sur Netlify

1. Créez un compte sur netlify.com (sans compte, un site déposé est supprimé au bout d'une heure).
2. Ouvrez https://app.netlify.com/drop
3. Glissez **le dossier `uncle-saloon` entier** (celui qui contient `index.html`) dans la zone.
4. Le site est en ligne sur une adresse en `.netlify.app`. Renommez-la dans *Project configuration › Change project name* (ex. `uncle-saloon.netlify.app`).

**Mettre à jour** : modifiez les fichiers, puis glissez à nouveau le dossier dans l'onglet *Deploys* du projet (zone en bas de page).

## Structure

```
uncle-saloon/
├── index.html            Accueil (portes battantes, affiches, manifeste)
├── membres.html          Les Hors-la-loi (jeu de cartes + dossier)
├── histoire.html         La Ligne (frise chronologique en gares)
├── commandements.html    La Loi (proclamation)
├── 404.html              Page « Mauvaise porte »
├── _headers              Réglages Netlify (non-indexation, cache)
├── robots.txt
└── assets/
    ├── css/saloon.css    Tout le style (couleurs en haut du fichier)
    ├── js/membres-data.js   ← LES MEMBRES : à remplir
    ├── js/membres.js        (moteur de la page membres, ne pas toucher)
    └── img/
        ├── groupe-1.jpg     ← photo de groupe de l'accueil (paysage 16:9)
        ├── groupe-2.jpg     ← 2e photo de l'accueil (portrait 4:5)
        ├── membres/         ← 1-portrait.jpg, 1-sur-le-fait.jpg, 1-archive.jpg, 1-pire.jpg, 2-portrait.jpg…
        └── histoire/        ← gare-1.jpg, gare-2.jpg… (paysage 3:2)
```

## Ajouter les photos

Il suffit de déposer un fichier **avec exactement le nom prévu** dans le bon dossier : la silhouette sépia est remplacée automatiquement. Aucune ligne de code à modifier.

- Format : `.jpg`, en minuscules (`groupe-1.jpg`, pas `Groupe-1.JPG`).
- Taille : redimensionnez à **1600 px de large maximum** et visez **moins de 400 Ko** par photo (squoosh.app fait ça très bien). Une photo de téléphone brute (4 à 8 Mo) rendra le site lent.
- Un léger filtre sépia unifie les photos. Pour l'enlever : dans `saloon.css`, mettez `--filtre-photo: none;`.

## Modifier les textes

- **Membres** : tout est dans `assets/js/membres-data.js`, un bloc par personne. Pour ajouter un membre, copiez un bloc `{ … },` entier. Attention aux apostrophes : écrivez `\'` (ex. `'L\'Oncle'`).
- **Histoire** : dans `histoire.html`, une `<li class="gare">` par étape, plus une ligne par étape dans le tableau des départs en haut.
- **Commandements** : dans `commandements.html`, une `<li class="loi">` par commandement.
- **Accueil** : directement dans `index.html`.

Cherchez les **crochets `[ ]`** : chacun est un texte à remplacer.

## Bon à savoir

- Le site est **public** (toute personne qui a le lien peut le voir), mais il demande à Google de ne pas l'indexer. Un mot de passe sur Netlify demande un abonnement payant.
- Les polices viennent de Google Fonts : il faut une connexion internet pour les voir, même en ouvrant les fichiers en local.
