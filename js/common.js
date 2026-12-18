/* Comportements communs à toutes les pages : menu mobile, année du pied de page, page /contact. */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  // Ouverture directe du fichier (file://) : un lien vers un dossier doit viser son index.html.
  if (location.protocol === 'file:') {
    document.querySelectorAll('a[href]').forEach(function (a) {
      var href = a.getAttribute('href');
      if (/^(https?:|mailto:|#)/.test(href)) return;
      var m = href.match(/^([^?#]*)([?#].*)?$/);
      if (m[1].slice(-1) === '/') a.setAttribute('href', m[1] + 'index.html' + (m[2] || ''));
    });
  }

  // Menu mobile
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('menu');
  if (burger && nav) {
    var fermer = function () {
      nav.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    };
    burger.addEventListener('click', function () {
      var ouvert = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(ouvert));
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) fermer(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { fermer(); burger.focus(); }
    });
  }

  // Année courante dans le pied de page
  document.querySelectorAll('[data-year]').forEach(function (n) { n.textContent = new Date().getFullYear(); });

  // Page /contact : message de confirmation après l'envoi du formulaire
  var envoye = document.getElementById('contact-envoye');
  var info = document.getElementById('contact-info');
  if (envoye && info && /[?&]statut=envoye(&|$)/.test(location.search)) {
    envoye.hidden = false;
    info.hidden = true;
    document.title = 'Formulaire validé | Oberlo';
  }
})();
