/* =========================================================================
   LE REGISTRE DES MEMBRES
   C'est le seul fichier à modifier pour la page « Les Hors-la-loi ».

   - Une entrée { ... } par membre, dans l'ordre d'affichage.
   - couleur : "pique", "coeur", "trefle" ou "carreau"
   - photos  : 1 à 4 photos par membre. Déposez les fichiers dans
               assets/img/membres/ avec exactement le même nom.
               Tant qu'un fichier n'existe pas, une silhouette s'affiche.
   - Attention aux apostrophes : écrivez-les \' (ex. 'L\'Oncle')
   ========================================================================= */

window.MEMBRES = [
  {
    rang: 'A', couleur: 'pique',
    role: 'Le Patriarche',
    surnom: '[Surnom]',
    nom: '[Prénom Nom]',
    statut: 'Fondateur',
    crime: '[Son crime le plus célèbre au Saloon]',
    boisson: '[Sa boisson, toujours la même]',
    arme: '[Son talent ou son arme de prédilection]',
    depuis: '[Année] · membre fondateur',
    citation: '[Sa phrase culte]',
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
    role: 'Le Barman',
    surnom: '[Surnom]',
    nom: '[Prénom Nom]',
    statut: 'Recherché',
    crime: '[Son crime le plus célèbre au Saloon]',
    boisson: '[Sa boisson]',
    arme: '[Son arme fatale]',
    depuis: '[Année]',
    citation: '[Sa phrase culte]',
    prime: '$ [000]',
    photos: [
      { src: 'assets/img/membres/2-portrait.jpg', legende: 'Portrait officiel' },
      { src: 'assets/img/membres/2-sur-le-fait.jpg', legende: 'Sur le fait' },
      { src: 'assets/img/membres/2-archive.jpg', legende: 'Archive' },
      { src: 'assets/img/membres/2-pire.jpg', legende: 'Pire photo' }
    ]
  },
  {
    rang: 'D', couleur: 'trefle',
    role: 'La Gâchette',
    surnom: '[Surnom]',
    nom: '[Prénom Nom]',
    statut: 'Recherché',
    crime: '[Son crime le plus célèbre au Saloon]',
    boisson: '[Sa boisson]',
    arme: '[Son arme fatale]',
    depuis: '[Année]',
    citation: '[Sa phrase culte]',
    prime: '$ [000]',
    photos: [
      { src: 'assets/img/membres/3-portrait.jpg', legende: 'Portrait officiel' },
      { src: 'assets/img/membres/3-sur-le-fait.jpg', legende: 'Sur le fait' },
      { src: 'assets/img/membres/3-archive.jpg', legende: 'Archive' },
      { src: 'assets/img/membres/3-pire.jpg', legende: 'Pire photo' }
    ]
  },
  {
    rang: 'V', couleur: 'carreau',
    role: 'Le Joueur',
    surnom: '[Surnom]',
    nom: '[Prénom Nom]',
    statut: 'En cavale',
    crime: '[Son crime le plus célèbre au Saloon]',
    boisson: '[Sa boisson]',
    arme: '[Son arme fatale]',
    depuis: '[Année]',
    citation: '[Sa phrase culte]',
    prime: '$ [000]',
    photos: [
      { src: 'assets/img/membres/4-portrait.jpg', legende: 'Portrait officiel' },
      { src: 'assets/img/membres/4-sur-le-fait.jpg', legende: 'Sur le fait' },
      { src: 'assets/img/membres/4-archive.jpg', legende: 'Archive' },
      { src: 'assets/img/membres/4-pire.jpg', legende: 'Pire photo' }
    ]
  },
  {
    rang: '10', couleur: 'pique',
    role: 'Le Shérif autoproclamé',
    surnom: '[Surnom]',
    nom: '[Prénom Nom]',
    statut: 'Recherché',
    crime: '[Son crime le plus célèbre au Saloon]',
    boisson: '[Sa boisson]',
    arme: '[Son arme fatale]',
    depuis: '[Année]',
    citation: '[Sa phrase culte]',
    prime: '$ [000]',
    photos: [
      { src: 'assets/img/membres/5-portrait.jpg', legende: 'Portrait officiel' },
      { src: 'assets/img/membres/5-sur-le-fait.jpg', legende: 'Sur le fait' },
      { src: 'assets/img/membres/5-archive.jpg', legende: 'Archive' },
      { src: 'assets/img/membres/5-pire.jpg', legende: 'Pire photo' }
    ]
  },
  {
    rang: '9', couleur: 'coeur',
    role: 'Le Pianiste',
    surnom: '[Surnom]',
    nom: '[Prénom Nom]',
    statut: 'Recrue',
    crime: '[Son crime le plus célèbre au Saloon]',
    boisson: '[Sa boisson]',
    arme: '[Son arme fatale]',
    depuis: '[Année]',
    citation: '[Sa phrase culte]',
    prime: '$ [000]',
    photos: [
      { src: 'assets/img/membres/6-portrait.jpg', legende: 'Portrait officiel' },
      { src: 'assets/img/membres/6-sur-le-fait.jpg', legende: 'Sur le fait' },
      { src: 'assets/img/membres/6-archive.jpg', legende: 'Archive' },
      { src: 'assets/img/membres/6-pire.jpg', legende: 'Pire photo' }
    ]
  }
];
