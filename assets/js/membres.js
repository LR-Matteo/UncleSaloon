/* Uncle Saloon — page « Les Hors-la-loi »
   Construit le jeu de cartes et le dossier à partir de window.MEMBRES
   (défini dans membres-data.js). Pas besoin de toucher à ce fichier. */
(function () {
  'use strict';

  var membres = window.MEMBRES || [];
  var SYMBOLES = { pique: '♠', coeur: '♥', trefle: '♣', carreau: '♦' };
  var ROUGES = { coeur: true, carreau: true };
  var $ = function (id) { return document.getElementById(id); };

  var courant = 0;
  var photoCourante = 0;

  /* Ajoute une image à un emplacement .photo ; si le fichier n'existe pas,
     l'image se retire et la silhouette reste visible. */
  function poserImage(conteneur, src, alt, paresseux) {
    var ancienne = conteneur.querySelector('img');
    if (ancienne) ancienne.remove();
    if (!src) return;
    var img = document.createElement('img');
    img.alt = alt || '';
    if (paresseux) img.loading = 'lazy';
    img.addEventListener('error', function () { img.remove(); });
    img.src = src;
    conteneur.appendChild(img);
  }

  function symbole(m) { return SYMBOLES[m.couleur] || '♠'; }

  function construireCartes() {
    var liste = $('cartes');
    liste.textContent = '';
    membres.forEach(function (m, i) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'carte' + (ROUGES[m.couleur] ? ' carte--rouge' : '');
      b.style.setProperty('--penche', ((i % 2 ? 1 : -1) * (1 + (i % 3))) + 'deg');
      b.setAttribute('aria-pressed', 'false');
      b.setAttribute('aria-label', m.role + ', ' + m.surnom + ', carte ' + m.rang + symbole(m));

      var coin = document.createElement('span');
      coin.className = 'carte__coin';
      coin.setAttribute('aria-hidden', 'true');
      var c1 = document.createElement('span'); c1.textContent = m.rang + symbole(m);
      var c2 = document.createElement('span'); c2.textContent = symbole(m);
      coin.append(c1, c2);

      var ph = document.createElement('span');
      ph.className = 'photo';
      var premiere = (m.photos && m.photos[0]) || {};
      poserImage(ph, premiere.src, '', true);

      var role = document.createElement('span');
      role.className = 'carte__role';
      role.textContent = m.role;

      var nom = document.createElement('span');
      nom.className = 'carte__nom';
      nom.textContent = m.surnom;

      b.append(coin, ph, role, nom);
      b.addEventListener('click', function () {
        choisir(i, 0, true);
        $('dossier').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      });
      li.appendChild(b);
      liste.appendChild(li);
    });
    $('nb-fiches').textContent = membres.length;
  }

  function afficherPhoto(m, k) {
    photoCourante = k;
    var photos = m.photos || [];
    var p = photos[k] || {};
    $('d-tag').textContent = 'Photo ' + (k + 1) + '/' + Math.max(photos.length, 1) + ' · ' + (p.legende || '');
    poserImage($('d-photo'), p.src, m.surnom + ' : ' + (p.legende || 'photo'), false);
    var vignettes = $('d-vignettes').querySelectorAll('.vignette');
    vignettes.forEach(function (v, j) { v.setAttribute('aria-pressed', j === k ? 'true' : 'false'); });
  }

  /* Le barillet : une ligne par caractéristique, 6 chambres,
     autant de balles que la note (0 à 6). */
  function construireBarillet(m) {
    var liste = $('d-barillet');
    liste.textContent = '';
    var notes = m.barillet || {};
    Object.keys(notes).forEach(function (nom) {
      var note = Math.max(0, Math.min(6, parseInt(notes[nom], 10) || 0));
      var li = document.createElement('li');
      var libelle = document.createElement('span');
      libelle.className = 'barillet__nom';
      libelle.textContent = nom;
      var balles = document.createElement('span');
      balles.className = 'balles';
      balles.setAttribute('role', 'img');
      balles.setAttribute('aria-label', note + ' balle' + (note > 1 ? 's' : '') + ' sur 6');
      for (var b = 0; b < 6; b++) {
        var balle = document.createElement('span');
        balle.className = 'balle' + (b < note ? ' balle--pleine' : '');
        balles.appendChild(balle);
      }
      li.append(libelle, balles);
      liste.appendChild(li);
    });
    liste.parentNode.hidden = !liste.children.length;
  }

  /* Les témoignages : ce que les autres membres disent de lui. */
  function construireTemoignages(m) {
    var zone = $('d-temoignages');
    zone.textContent = '';
    (m.temoignages || []).forEach(function (t) {
      if (!t || !t.texte) return;
      var fig = document.createElement('figure');
      fig.className = 'temoignage';
      var bq = document.createElement('blockquote');
      var p = document.createElement('p');
      p.textContent = '« ' + t.texte + ' »';
      bq.appendChild(p);
      fig.appendChild(bq);
      if (t.auteur) {
        var cap = document.createElement('figcaption');
        cap.textContent = '— ' + t.auteur;
        fig.appendChild(cap);
      }
      zone.appendChild(fig);
    });
    zone.parentNode.hidden = !zone.children.length;
  }

  function choisir(i, k, majAdresse) {
    if (!membres.length) return;
    courant = Math.max(0, Math.min(i, membres.length - 1));
    var m = membres[courant];

    $('d-num').textContent = String(courant + 1).padStart(3, '0');
    $('d-statut').textContent = m.statut || '';
    $('d-role').textContent = m.role || '';
    $('d-surnom').textContent = m.surnom || '';
    $('d-nom').textContent = m.nom || '';
    $('d-depuis').textContent = m.depuis || '';
    $('d-prime').textContent = m.prime || '';
    construireBarillet(m);
    construireTemoignages(m);
    var carte = $('d-carte');
    carte.textContent = m.rang + symbole(m);
    carte.style.color = ROUGES[m.couleur] ? 'var(--sang)' : 'var(--nuit)';

    // vignettes
    var zone = $('d-vignettes');
    zone.textContent = '';
    (m.photos || []).forEach(function (p, j) {
      var v = document.createElement('button');
      v.type = 'button';
      v.className = 'vignette';
      v.setAttribute('aria-label', 'Afficher : ' + (p.legende || 'photo ' + (j + 1)));
      var ph = document.createElement('span');
      ph.className = 'photo';
      poserImage(ph, p.src, '', true);
      var l = document.createElement('span');
      l.className = 'vignette__legende';
      l.textContent = (p.legende || '').split(' ')[0];
      v.append(ph, l);
      v.addEventListener('click', function () { afficherPhoto(m, j); });
      zone.appendChild(v);
    });
    zone.hidden = (m.photos || []).length < 2;
    afficherPhoto(m, k || 0);

    // carte active
    document.querySelectorAll('#cartes .carte').forEach(function (b, j) {
      b.setAttribute('aria-pressed', j === courant ? 'true' : 'false');
    });

    if (majAdresse && history.replaceState) {
      history.replaceState(null, '', '#membre-' + (courant + 1));
    }
  }

  function depuisAdresse() {
    var m = /^#membre-(\d+)$/.exec(location.hash);
    return m ? parseInt(m[1], 10) - 1 : 0;
  }

  construireCartes();
  choisir(depuisAdresse(), 0, false);
  window.addEventListener('hashchange', function () { choisir(depuisAdresse(), 0, false); });
})();
