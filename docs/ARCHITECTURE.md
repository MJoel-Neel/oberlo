# Architecture

Site statique : des fichiers HTML, un CSS, quelques scripts. Pas de compilation, pas de dépendance.

## Arborescence

```
oberlo/
├── index.html                  Page d'accueil (toutes les sections)
├── contact/index.html          Page /contact
├── mentions-legales/index.html Mentions légales
├── 404.html                    Page d'erreur (GitHub Pages)
├── favicon.ico                 Favicon (remplaçable)
├── robots.txt, sitemap.xml     SEO
├── package.json                Scripts npm (start, verifier), sans dépendance
├── css/style.css               Feuille de style unique
├── js/
│   ├── vehicles.data.js        Catalogue (données uniquement)
│   ├── common.js               Menu mobile, année du pied de page, message de /contact
│   └── main.js                 Logique de la page d'accueil
├── assets/
│   ├── fonts/                  Barlow (woff2) + licence
│   ├── favicon/                SVG, PNG, manifeste
│   └── img/                    hero, à propos, og-image, vehicles/*.svg
├── scripts/
│   ├── serve.mjs               Serveur local
│   └── verifier.mjs            Vérifications statiques
└── docs/                       Documentation
```

## Page d'accueil

Sections dans l'ordre : accueil (recherche), chiffres, modèles (offres + catalogue filtrable), à propos, financement (simulateur), avis, contact. Les icônes sont un sprite SVG (`<symbol>`) défini en haut de la page.

## Scripts

- `vehicles.data.js` définit `window.OBERLO_VEHICULES`. Aucun autre fichier ne contient de données de véhicule.
- `common.js` est chargé sur toutes les pages. Il ajoute la classe `js` à `<html>` (le menu repliable n'existe que si JavaScript est actif), gère le menu, l'année, et affiche le message de confirmation sur `/contact?statut=envoye`.
- `main.js` ne s'exécute que sur la page d'accueil. Ses blocs : cartes, filtres, fiche (`<dialog>`), simulateur, onglets et formulaire de contact, recherche du hero, compteurs, lien de menu actif.

Les textes viennent du fichier de données et sont insérés avec `textContent` (jamais en HTML brut).

## Flux du formulaire de contact

1. L'utilisateur envoie le formulaire ; `main.js` bloque l'envoi natif et vérifie les champs (message d'erreur par champ).
2. Si le champ anti-robot (`site_web`) est rempli, rien ne se passe.
3. Sinon redirection vers `contact/?statut=envoye`. **Aucune donnée n'est transmise ni stockée.**
4. `common.js` affiche sur cette page l'avis « formulaire validé, mais non envoyé ».

## Style

`css/style.css` est organisé en huit parties (polices, variables, base, composants, sections, fiche, pages secondaires, écrans). Couleurs et espacements sont des variables dans `:root`. Points de rupture : 960, 860, 720 et 520 px. Les tailles de texte utilisent `clamp()`.

## Sécurité

- Politique de sécurité de contenu (balise `<meta>`) : scripts, styles, images et polices limités au site ; seul Google Maps est autorisé en iframe, et seulement après un clic.
- Aucun script ni style en ligne, aucune ressource distante au chargement.
- Liens externes avec `rel="noopener"`.
- GitHub Pages ne permet pas de régler les en-têtes HTTP : la balise `<meta>` est la solution disponible.

## Ajouter une page

Copier `mentions-legales/index.html`, adapter titre, description, URL canonique et contenu, puis ajouter la page à `sitemap.xml` et à la liste `pages` de `scripts/verifier.mjs`.
