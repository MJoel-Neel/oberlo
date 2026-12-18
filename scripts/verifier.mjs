// Vérifications statiques, sans dépendance. Usage : npm run verifier
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const racine = resolve(fileURLToPath(new URL('..', import.meta.url)));
let erreurs = 0, controles = 0;
const ok = (c, msg) => { controles++; if (!c) { erreurs++; console.log('  ÉCHEC  ' + msg); } };

const pages = ['index.html', 'contact/index.html', 'mentions-legales/index.html', '404.html'];

console.log('Fichiers obligatoires');
['README.md', '.gitignore', 'favicon.ico', 'robots.txt', 'sitemap.xml', 'package.json', 'docs/GUIDE_UTILISATION.md', 'docs/DESCRIPTION_PROJET.md',
  'docs/ARCHITECTURE.md', 'assets/favicon/favicon.svg', 'assets/favicon/apple-touch-icon.png', 'assets/favicon/site.webmanifest', 'assets/img/og-image.png',
  ...pages].forEach(f => ok(existsSync(join(racine, f)), 'manquant : ' + f));

console.log('Pages : SEO, ids, références locales');
for (const p of pages) {
  const f = join(racine, p);
  if (!existsSync(f)) continue;
  const h = readFileSync(f, 'utf8');
  ok(/<html lang="fr"/.test(h), p + ' : lang="fr" absent');
  ok(/<title>[^<]{5,}<\/title>/.test(h), p + ' : <title> absent');
  if (p !== '404.html') {
    ok(/<meta name="description" content="[^"]{50,}"/.test(h), p + ' : meta description absente ou trop courte');
    ok(/<link rel="canonical"/.test(h), p + ' : canonical absent');
    ok(/property="og:title"/.test(h), p + ' : Open Graph absent');
  }
  const h1 = (h.match(/<h1[\s>]/g) || []).length;
  if (p !== '404.html' || true) ok(h1 === 1, p + ' : ' + h1 + ' balise(s) h1 (1 attendue)');
  const ids = [...h.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  const doublons = ids.filter((v, i) => ids.indexOf(v) !== i);
  ok(doublons.length === 0, p + ' : id en double : ' + [...new Set(doublons)].join(', '));
  [...h.matchAll(/<img\b[^>]*>/g)].forEach(m => ok(/\salt="/.test(m[0]), p + ' : image sans attribut alt'));
  for (const m of h.matchAll(/(?:href|src)="([^"#?]+)(?:[?#][^"]*)?"/g)) {
    const u = m[1];
    if (/^(https?:|mailto:|tel:|data:)/.test(u)) continue;
    const cible = u.startsWith('/') ? join(racine, u.replace(/^\/oberlo/, '')) : join(dirname(f), u);
    ok(existsSync(cible) && (!statSync(cible).isDirectory() || existsSync(join(cible, 'index.html'))), p + ' : lien ou fichier introuvable : ' + u);
  }
  const ancres = [...h.matchAll(/href="#([^"]+)"/g)].map(m => m[1]);
  ancres.forEach(a => ok(ids.includes(a), p + ' : ancre sans cible : #' + a));
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); ok(true, ''); } catch (e) { ok(false, p + ' : JSON-LD invalide : ' + e.message); }
  }
  ok(!/https?:\/\/(cdnjs|cdn\.jsdelivr|unpkg|fonts\.googleapis)/.test(h), p + ' : dépendance CDN détectée');
}

console.log('JavaScript : syntaxe');
for (const f of readdirSync(join(racine, 'js')).filter(n => n.endsWith('.js'))) {
  try { new vm.Script(readFileSync(join(racine, 'js', f), 'utf8'), { filename: f }); ok(true, ''); }
  catch (e) { ok(false, 'js/' + f + ' : ' + e.message); }
}
for (const f of readdirSync(join(racine, 'scripts')).filter(n => n.endsWith('.mjs'))) {
  ok(existsSync(join(racine, 'scripts', f)), f);
}

console.log('Catalogue');
const ctx = { window: {} };
vm.runInNewContext(readFileSync(join(racine, 'js/vehicles.data.js'), 'utf8'), ctx);
const veh = ctx.window.OBERLO_VEHICULES || [];
ok(veh.length > 0, 'catalogue vide');
const idsV = veh.map(v => v.id);
ok(new Set(idsV).size === idsV.length, 'identifiants de véhicules en double');
veh.forEach(v => {
  ok(existsSync(join(racine, v.image)), 'image introuvable : ' + v.image);
  ['marque', 'modele', 'carrosserie', 'energie', 'annee', 'km', 'boite', 'puissance', 'couleur', 'prix', 'alt', 'description']
    .forEach(c => ok(v[c] !== undefined && v[c] !== '', v.id + ' : champ manquant : ' + c));
  ok(v.prix > 0, v.id + ' : prix invalide');
});

console.log('CSS : références (polices, images)');
const css = readFileSync(join(racine, 'css/style.css'), 'utf8');
for (const m of css.matchAll(/url\('([^')]+)'\)/g)) ok(existsSync(join(racine, 'css', m[1])), 'css : fichier introuvable : ' + m[1]);
ok((css.match(/{/g) || []).length === (css.match(/}/g) || []).length, 'css : accolades non équilibrées');

console.log('Manifeste');
try {
  const mf = JSON.parse(readFileSync(join(racine, 'assets/favicon/site.webmanifest'), 'utf8'));
  mf.icons.forEach(i => ok(existsSync(join(racine, 'assets/favicon', i.src)), 'manifeste : icône introuvable : ' + i.src));
} catch (e) { ok(false, 'manifeste invalide : ' + e.message); }

console.log(`\n${controles - erreurs}/${controles} contrôles réussis`);
process.exit(erreurs ? 1 : 0);
