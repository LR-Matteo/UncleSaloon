/* =========================================================================
   LE REGISTRE DES MEMBRES
   C'est le seul fichier à modifier pour la page « Les Hors-la-loi ».

   - Une entrée { ... } par membre, dans l'ordre d'affichage.
   - couleur : "pique", "coeur", "trefle" ou "carreau"
   - barillet : 6 caractéristiques notées de 0 à 6 balles.
               Vous pouvez renommer une caractéristique (le texte entre
               guillemets), en ajouter ou en retirer.
   - temoignages : ce que les autres disent de lui. Autant de
               { texte: '...', auteur: '...' } que vous voulez.
   - photos  : 1 à 4 photos par membre. Déposez les fichiers dans
               assets/img/membres/ avec exactement le même nom.
               Tant qu'un fichier n'existe pas, une silhouette s'affiche.
   - Attention aux apostrophes : écrivez-les \' (ex. 'L\'Oncle')
   ========================================================================= */

window.MEMBRES = [
  {
    rang: 'A', couleur: 'pique',
    role: 'Cofondateur',
    surnom: 'Brochard',
    nom: 'Florent',
    statut: 'Fondateur',
    depuis: '2019 · membre fondateur',
    barillet: { 'Descente': 0, 'Ponctualité': 0, 'Mauvaise foi': 0, 'Charisme': 0, 'Chance au jeu': 0, 'Fiabilité': 0 },
    temoignages: [
      { texte: '[Ce que les autres disent de lui]', auteur: '[Surnom du témoin]' },
      { texte: '[Un autre témoignage]', auteur: '[Surnom du témoin]' }
    ],
    prime: '$ [000]',
    photos: [
      { src: 'assets/img/membres/1-portrait.jpg', legende: 'Portrait officiel' },
      { src: 'assets/img/membres/1-sur-le-fait.jpg', legende: 'Sur le fait' },
      { src: 'assets/img/membres/1-archive.jpg', legende: 'Archive' },
      { src: 'assets/img/membres/1-pire.jpg', legende: 'Pire photo' }
    ]
  },
  {
    rang: 'R', couleur: 'coeur',
    role: 'Cofondateur · Roi déchu',
    surnom: 'Vinaigre',
    nom: 'Nathan',
    statut: 'Fondateur',
    depuis: '2019 · membre fondateur',
    barillet: { 'Descente': 0, 'Ponctualité': 0, 'Mauvaise foi': 0, 'Charisme': 0, 'Chance au jeu': 0, 'Fiabilité': 0 },
    temoignages: [
      { texte: '[Ce que les autres disent de lui]', auteur: '[Surnom du témoin]' },
      { texte: '[Un autre témoignage]', auteur: '[Surnom du témoin]' }
    ],
    prime: '$ [000]',
    photos: [
      { src: 'assets/img/membres/2-portrait.jpg', legende: 'Portrait officiel' },
      { src: 'assets/img/membres/2-sur-le-fait.jpg', legende: 'Sur le fait' },
      { src: 'assets/img/membres/2-archive.jpg', legende: 'Archive' },
      { src: 'assets/img/membres/2-pire.jpg', legende: 'Pire photo' }
    ]
  },
  {
    rang: '10', couleur: 'trefle',
    role: 'Recrue de 2019',
    surnom: 'Matelot',
    nom: 'Matteo',
    statut: 'Recherché',
    depuis: '2019',
    barillet: { 'Descente': 0, 'Ponctualité': 0, 'Mauvaise foi': 0, 'Charisme': 0, 'Chance au jeu': 0, 'Fiabilité': 0 },
    temoignages: [
      { texte: '[Ce que les autres disent de lui]', auteur: '[Surnom du témoin]' },
      { texte: '[Un autre témoignage]', auteur: '[Surnom du témoin]' }
    ],
    prime: '$ [000]',
    photos: [
      { src: 'assets/img/membres/3-portrait.jpg', legende: 'Portrait officiel' },
      { src: 'assets/img/membres/3-sur-le-fait.jpg', legende: 'Sur le fait' },
      { src: 'assets/img/membres/3-archive.jpg', legende: 'Archive' },
      { src: 'assets/img/membres/3-pire.jpg', legende: 'Pire photo' }
    ]
  },
  {
    rang: '9', couleur: 'carreau',
    role: 'Recrue de 2020',
    surnom: 'Fantôme',
    nom: 'Enzo',
    statut: 'Recherché',
    depuis: '2020',
    barillet: { 'Descente': 0, 'Ponctualité': 0, 'Mauvaise foi': 0, 'Charisme': 0, 'Chance au jeu': 0, 'Fiabilité': 0 },
    temoignages: [
      { texte: '[Ce que les autres disent de lui]', auteur: '[Surnom du témoin]' },
      { texte: '[Un autre témoignage]', auteur: '[Surnom du témoin]' }
    ],
    prime: '$ [000]',
    photos: [
      { src: 'assets/img/membres/4-portrait.jpg', legende: 'Portrait officiel' },
      { src: 'assets/img/membres/4-sur-le-fait.jpg', legende: 'Sur le fait' },
      { src: 'assets/img/membres/4-archive.jpg', legende: 'Archive' },
      { src: 'assets/img/membres/4-pire.jpg', legende: 'Pire photo' }
    ]
  },
  {
    rang: '8', couleur: 'pique',
    role: 'Recrue de 2020',
    surnom: 'Alex',
    nom: 'Alec',
    statut: 'Recherché',
    depuis: '2020',
    barillet: { 'Descente': 0, 'Ponctualité': 0, 'Mauvaise foi': 0, 'Charisme': 0, 'Chance au jeu': 0, 'Fiabilité': 0 },
    temoignages: [
      { texte: '[Ce que les autres disent de lui]', auteur: '[Surnom du témoin]' },
      { texte: '[Un autre témoignage]', auteur: '[Surnom du témoin]' }
    ],
    prime: '$ [000]',
    photos: [
      { src: 'assets/img/membres/5-portrait.jpg', legende: 'Portrait officiel' },
      { src: 'assets/img/membres/5-sur-le-fait.jpg', legende: 'Sur le fait' },
      { src: 'assets/img/membres/5-archive.jpg', legende: 'Archive' },
      { src: 'assets/img/membres/5-pire.jpg', legende: 'Pire photo' }
    ]
  },
  {
    rang: '7', couleur: 'coeur',
    role: 'Recrue de 2021',
    surnom: 'Loulou',
    nom: 'Louis',
    statut: 'Recherché',
    depuis: '2021',
    barillet: { 'Descente': 0, 'Ponctualité': 0, 'Mauvaise foi': 0, 'Charisme': 0, 'Chance au jeu': 0, 'Fiabilité': 0 },
    temoignages: [
      { texte: '[Ce que les autres disent de lui]', auteur: '[Surnom du témoin]' },
      { texte: '[Un autre témoignage]', auteur: '[Surnom du témoin]' }
    ],
    prime: '$ [000]',
    photos: [
      { src: 'assets/img/membres/6-portrait.jpg', legende: 'Portrait officiel' },
      { src: 'assets/img/membres/6-sur-le-fait.jpg', legende: 'Sur le fait' },
      { src: 'assets/img/membres/6-archive.jpg', legende: 'Archive' },
      { src: 'assets/img/membres/6-pire.jpg', legende: 'Pire photo' }
    ]
  },
  {
    rang: '6', couleur: 'trefle',
    role: 'Recrue de 2021',
    surnom: 'Grand noir',
    nom: 'Etienne',
    statut: 'Recherché',
    depuis: '2021',
    barillet: { 'Descente': 0, 'Ponctualité': 0, 'Mauvaise foi': 0, 'Charisme': 0, 'Chance au jeu': 0, 'Fiabilité': 0 },
    temoignages: [
      { texte: '[Ce que les autres disent de lui]', auteur: '[Surnom du témoin]' },
      { texte: '[Un autre témoignage]', auteur: '[Surnom du témoin]' }
    ],
    prime: '$ [000]',
    photos: [
      { src: 'assets/img/membres/7-portrait.jpg', legende: 'Portrait officiel' },
      { src: 'assets/img/membres/7-sur-le-fait.jpg', legende: 'Sur le fait' },
      { src: 'assets/img/membres/7-archive.jpg', legende: 'Archive' },
      { src: 'assets/img/membres/7-pire.jpg', legende: 'Pire photo' }
    ]
  },
  {
    rang: '5', couleur: 'carreau',
    role: 'Recrue de 2021',
    surnom: 'Thierry',
    nom: 'Maxime',
    statut: 'Recherché',
    depuis: '2021',
    barillet: { 'Descente': 0, 'Ponctualité': 0, 'Mauvaise foi': 0, 'Charisme': 0, 'Chance au jeu': 0, 'Fiabilité': 0 },
    temoignages: [
      { texte: '[Ce que les autres disent de lui]', auteur: '[Surnom du témoin]' },
      { texte: '[Un autre témoignage]', auteur: '[Surnom du témoin]' }
    ],
    prime: '$ [000]',
    photos: [
      { src: 'assets/img/membres/8-portrait.jpg', legende: 'Portrait officiel' },
      { src: 'assets/img/membres/8-sur-le-fait.jpg', legende: 'Sur le fait' },
      { src: 'assets/img/membres/8-archive.jpg', legende: 'Archive' },
      { src: 'assets/img/membres/8-pire.jpg', legende: 'Pire photo' }
    ]
  },
  {
    rang: '4', couleur: 'pique',
    role: 'Recrue de 2021',
    surnom: 'Barthoche',
    nom: 'Barthélémy',
    statut: 'Recherché',
    depuis: '2021',
    barillet: { 'Descente': 0, 'Ponctualité': 0, 'Mauvaise foi': 0, 'Charisme': 0, 'Chance au jeu': 0, 'Fiabilité': 0 },
    temoignages: [
      { texte: '[Ce que les autres disent de lui]', auteur: '[Surnom du témoin]' },
      { texte: '[Un autre témoignage]', auteur: '[Surnom du témoin]' }
    ],
    prime: '$ [000]',
    photos: [
      { src: 'assets/img/membres/9-portrait.jpg', legende: 'Portrait officiel' },
      { src: 'assets/img/membres/9-sur-le-fait.jpg', legende: 'Sur le fait' },
      { src: 'assets/img/membres/9-archive.jpg', legende: 'Archive' },
      { src: 'assets/img/membres/9-pire.jpg', legende: 'Pire photo' }
    ]
  },
  {
    rang: '3', couleur: 'coeur',
    role: 'Recrue de 2024',
    surnom: 'Raphaël Gluksmann',
    nom: 'Maxens',
    statut: 'Recherché',
    depuis: 'Hiver 2024',
    barillet: { 'Descente': 0, 'Ponctualité': 0, 'Mauvaise foi': 0, 'Charisme': 0, 'Chance au jeu': 0, 'Fiabilité': 0 },
    temoignages: [
      { texte: '[Ce que les autres disent de lui]', auteur: '[Surnom du témoin]' },
      { texte: '[Un autre témoignage]', auteur: '[Surnom du témoin]' }
    ],
    prime: '$ [000]',
    photos: [
      { src: 'assets/img/membres/10-portrait.jpg', legende: 'Portrait officiel' },
      { src: 'assets/img/membres/10-sur-le-fait.jpg', legende: 'Sur le fait' },
      { src: 'assets/img/membres/10-archive.jpg', legende: 'Archive' },
      { src: 'assets/img/membres/10-pire.jpg', legende: 'Pire photo' }
    ]
  }
];
