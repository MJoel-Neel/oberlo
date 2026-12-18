/* Page d'accueil : catalogue, filtres, fiche véhicule, simulateur, contact, compteurs, navigation. */
(function () {
  'use strict';

  var data = window.OBERLO_VEHICULES || [];
  var $ = function (id) { return document.getElementById(id); };
  var eur = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  var eur2 = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2 });
  var nombre = new Intl.NumberFormat('fr-FR');
  var norm = function (s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); };
  var reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function nom(v) { return v.marque + ' ' + v.modele; }

  /* ---------- Cartes ---------- */
  function carte(v, offre) {
    var li = el('li', 'card' + (offre ? ' card--offer' : ''));
    var img = new Image();
    img.src = v.image; img.alt = v.alt; img.width = 540; img.height = 360;
    img.loading = 'lazy'; img.decoding = 'async';
    var corps = el('div', 'card__body');
    corps.appendChild(el('p', 'card__tag', offre ? 'Offre du moment' : v.carrosserie + ' · ' + v.energie));
    corps.appendChild(el('h3', null, nom(v)));
    corps.appendChild(el('p', 'card__meta', v.annee + ' · ' + nombre.format(v.km) + ' km · ' + (offre ? v.energie : v.boite)));
    corps.appendChild(el('p', 'card__price', eur.format(v.prix)));
    var b = el('button', 'btn', 'Voir la fiche');
    b.type = 'button'; b.dataset.id = v.id;
    b.appendChild(el('span', 'sr-only', ' : ' + nom(v)));
    corps.appendChild(b);
    li.appendChild(img); li.appendChild(corps);
    return li;
  }

  function rendreOffres() {
    var liste = $('offres-liste');
    liste.replaceChildren.apply(liste, data.filter(function (v) { return v.aLaUne; }).map(function (v) { return carte(v, true); }));
  }

  /* ---------- Filtres ---------- */
  var f = { q: $('f-q'), carro: $('f-carrosserie'), energie: $('f-energie'), budget: $('f-budget') };

  function remplirSelect(select, cle) {
    var vus = {};
    data.forEach(function (v) { vus[v[cle]] = true; });
    Object.keys(vus).sort(function (a, b) { return a.localeCompare(b, 'fr'); }).forEach(function (val) {
      var o = el('option', null, val); o.value = val; select.appendChild(o);
    });
  }

  function filtrer() {
    var termes = norm(f.q.value).split(/\s+/).filter(Boolean);
    var budget = parseInt(f.budget.value, 10) || Infinity;
    return data.filter(function (v) {
      var texte = norm([v.marque, v.modele, v.carrosserie, v.energie, v.couleur].join(' '));
      return termes.every(function (t) { return texte.indexOf(t) !== -1; }) &&
        (!f.carro.value || v.carrosserie === f.carro.value) &&
        (!f.energie.value || v.energie === f.energie.value) &&
        v.prix <= budget;
    });
  }

  function rendreCatalogue() {
    var resultats = filtrer();
    var liste = $('catalogue-liste');
    liste.replaceChildren.apply(liste, resultats.map(function (v) { return carte(v, false); }));
    $('vide').hidden = resultats.length > 0;
    liste.hidden = resultats.length === 0;
    $('resultats').textContent = resultats.length + ' véhicule' + (resultats.length > 1 ? 's' : '') + ' sur ' + data.length;
  }

  function reinitialiser() {
    $('filtres').reset();
    rendreCatalogue();
  }

  /* ---------- Fiche véhicule ---------- */
  var dlg = $('fiche');
  var courant = null;
  var declencheur = null;

  function ouvrir(id, bouton) {
    var v = data.find(function (x) { return x.id === id; });
    if (!v) return;
    courant = v; declencheur = bouton;
    $('fiche-img').src = v.image; $('fiche-img').alt = v.alt;
    $('fiche-tag').textContent = v.carrosserie + ' · ' + v.energie;
    $('fiche-titre').textContent = nom(v);
    $('fiche-prix').textContent = eur.format(v.prix);
    $('fiche-desc').textContent = v.description;
    var specs = [['Année', v.annee], ['Kilométrage', nombre.format(v.km) + ' km'], ['Boîte', v.boite],
      ['Puissance', v.puissance + ' ch'], ['Couleur', v.couleur], ['Référence', v.id]];
    var dl = $('fiche-specs');
    dl.replaceChildren();
    specs.forEach(function (s) { dl.appendChild(el('dt', null, s[0])); dl.appendChild(el('dd', null, String(s[1]))); });
    document.body.classList.add('no-scroll');
    dlg.showModal();
  }

  dlg.addEventListener('close', function () {
    document.body.classList.remove('no-scroll');
    if (declencheur && document.contains(declencheur)) declencheur.focus();
  });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  $('fiche-fermer').addEventListener('click', function () { dlg.close(); });

  function allerA(id) {
    var cible = $(id);
    cible.scrollIntoView({ behavior: reduit ? 'auto' : 'smooth', block: 'start' });
  }

  $('fiche-essai').addEventListener('click', function () {
    var v = courant;
    declencheur = null;
    dlg.close();
    selectionnerOnglet(0);
    $('c-message').value = 'Bonjour, je souhaite essayer le ' + nom(v) + ' (' + v.annee + ', ' + nombre.format(v.km) + ' km), référence ' + v.id + '.';
    allerA('contact');
    setTimeout(function () { $('c-message').focus({ preventScroll: true }); }, reduit ? 0 : 500);
  });

  $('fiche-sim').addEventListener('click', function () {
    var v = courant;
    declencheur = null;
    dlg.close();
    sim.veh.value = v.id;
    sim.prix.value = v.prix;
    calculer();
    allerA('financement');
  });

  document.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-id]');
    if (b) ouvrir(b.dataset.id, b);
  });

  /* ---------- Simulateur ---------- */
  var sim = { prix: $('sim-prix'), apport: $('sim-apport'), duree: $('sim-duree'), taux: $('sim-taux'), veh: $('sim-vehicule') };

  data.forEach(function (v) {
    var o = el('option', null, nom(v) + ', ' + eur.format(v.prix)); o.value = v.id; sim.veh.appendChild(o);
  });

  function calculer() {
    var prix = parseFloat(sim.prix.value);
    var apport = parseFloat(sim.apport.value) || 0;
    var n = parseInt(sim.duree.value, 10);
    var taux = parseFloat(sim.taux.value);
    var erreur = '';
    if (!(prix >= 1000)) erreur = 'Indiquez un prix d’au moins 1 000 €.';
    else if (apport < 0) erreur = 'L’apport ne peut pas être négatif.';
    else if (apport >= prix) erreur = 'L’apport doit être inférieur au prix.';
    else if (!(taux >= 0 && taux <= 25)) erreur = 'Le taux doit être compris entre 0 et 25 %.';

    $('sim-erreur').hidden = !erreur;
    $('sim-erreur').textContent = erreur;
    $('sim-sortie').hidden = !!erreur;
    if (erreur) return;

    var finance = prix - apport;
    var r = taux / 100 / 12;
    var m = r === 0 ? finance / n : finance * r / (1 - Math.pow(1 + r, -n));
    m = Math.round(m * 100) / 100;
    var total = m * n;
    $('sim-mensualite').textContent = eur2.format(m);
    $('sim-finance').textContent = eur.format(finance);
    $('sim-interets').textContent = eur.format(Math.max(0, total - finance));
    $('sim-total').textContent = eur.format(total);
  }

  sim.veh.addEventListener('change', function () {
    var v = data.find(function (x) { return x.id === sim.veh.value; });
    if (v) sim.prix.value = v.prix;
    calculer();
  });
  sim.prix.addEventListener('input', function () { sim.veh.value = ''; calculer(); });
  [sim.apport, sim.duree, sim.taux].forEach(function (c) { c.addEventListener('input', calculer); });
  $('sim').addEventListener('submit', function (e) { e.preventDefault(); });

  /* ---------- Contact : onglets, carte, formulaire ---------- */
  var onglets = [$('tab-form'), $('tab-map')];
  var panneaux = [$('panel-form'), $('panel-map')];

  function selectionnerOnglet(i, focus) {
    onglets.forEach(function (t, k) {
      t.setAttribute('aria-selected', String(k === i));
      t.tabIndex = k === i ? 0 : -1;
      panneaux[k].hidden = k !== i;
    });
    if (focus) onglets[i].focus();
  }
  onglets.forEach(function (t, i) {
    t.addEventListener('click', function () { selectionnerOnglet(i); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); selectionnerOnglet(i === 0 ? 1 : 0, true); }
    });
  });

  // La carte Google ne se charge qu'après un clic (pas de requête tierce avant).
  $('map-load').addEventListener('click', function () {
    var frame = document.createElement('iframe');
    frame.src = 'https://maps.google.com/maps?q=Paris%2C%20France&z=11&output=embed';
    frame.title = 'Plan indicatif : Paris';
    frame.loading = 'lazy';
    frame.referrerPolicy = 'no-referrer';
    $('map-box').replaceChildren(frame);
  });

  var regles = {
    nom: function (v) { return v.trim().length >= 2 ? '' : 'Indiquez votre nom (2 caractères minimum).'; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Indiquez une adresse email valide.'; },
    tel: function (v) { return v.trim() === '' || /^[+()\d\s.-]{6,20}$/.test(v.trim()) ? '' : 'Ce numéro de téléphone n’est pas valide.'; },
    message: function (v) { return v.trim().length >= 10 ? '' : 'Votre message doit contenir au moins 10 caractères.'; }
  };

  function verifier(cle) {
    var champ = $('c-' + cle), zone = $('e-' + cle);
    var msg = regles[cle](champ.value);
    zone.textContent = msg; zone.hidden = !msg;
    champ.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return msg ? champ : null;
  }
  Object.keys(regles).forEach(function (cle) {
    $('c-' + cle).addEventListener('input', function () { if ($('c-' + cle).getAttribute('aria-invalid') === 'true') verifier(cle); });
  });

  $('contact-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var premier = null;
    Object.keys(regles).forEach(function (cle) { var c = verifier(cle); if (c && !premier) premier = c; });
    if (premier) { premier.focus(); return; }
    if ($('c-site').value) return; // champ anti-robot rempli : on n'envoie rien
    // Aucun envoi réel : redirection vers la page /contact (aucune donnée dans l'URL).
    location.href = (location.protocol === 'file:' ? 'contact/index.html' : 'contact/') + '?statut=envoye';
  });

  /* ---------- Recherche du hero ---------- */
  $('hero-search').addEventListener('submit', function (e) {
    e.preventDefault();
    f.q.value = $('hero-q').value;
    rendreCatalogue();
    allerA('catalogue');
  });

  [f.q, f.carro, f.energie, f.budget].forEach(function (c) { c.addEventListener('input', rendreCatalogue); });
  $('filtres').addEventListener('reset', function () { setTimeout(rendreCatalogue, 0); });
  $('filtres').addEventListener('submit', function (e) { e.preventDefault(); });
  $('vide-reset').addEventListener('click', reinitialiser);

  /* ---------- Compteurs ---------- */
  var compteurs = document.querySelectorAll('[data-count]');
  compteurs.forEach(function (c) {
    var cible = c.dataset.count === 'stock' ? data.length : parseInt(c.dataset.count, 10);
    c.dataset.cible = cible;
    c.textContent = nombre.format(cible);
  });
  if (!reduit && 'IntersectionObserver' in window) {
    var obsC = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (en) {
        if (!en.isIntersecting) return;
        obsC.unobserve(en.target);
        var cible = parseInt(en.target.dataset.cible, 10), debut = performance.now(), duree = 900;
        (function pas(t) {
          var p = Math.min(1, (t - debut) / duree);
          en.target.textContent = nombre.format(Math.round(cible * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(pas);
        })(debut);
      });
    }, { threshold: 0.6 });
    compteurs.forEach(function (c) { obsC.observe(c); });
  }

  /* ---------- Lien de navigation actif ---------- */
  var liens = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]:not(.btn)'));
  if ('IntersectionObserver' in window && liens.length) {
    var parId = {};
    liens.forEach(function (a) { parId[a.getAttribute('href').slice(1)] = a; });
    var obsN = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (en) {
        if (!en.isIntersecting) return;
        liens.forEach(function (a) { a.removeAttribute('aria-current'); });
        parId[en.target.id].setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    Object.keys(parId).forEach(function (id) { var s = $(id); if (s) obsN.observe(s); });
  }

  /* ---------- Démarrage ---------- */
  remplirSelect(f.carro, 'carrosserie');
  remplirSelect(f.energie, 'energie');
  rendreOffres();
  rendreCatalogue();
  calculer();
})();
