# Oberlo

Site de démonstration d'une concession automobile. Les annonces, les prix, les chiffres et l'avis client sont **fictifs**.

Technologies : HTML, CSS et JavaScript, sans framework ni dépendance.

## Lancer le projet

Il faut Node.js 18 ou plus (uniquement pour le petit serveur local fourni).

```bash
npm start
```

Ouvrir ensuite http://localhost:8080/. Aucun `npm install` n'est nécessaire : le projet n'a aucune dépendance.

Sans Node.js, ouvrir directement `index.html` dans un navigateur fonctionne aussi.

## Ce que fait le site

- catalogue de 9 véhicules, avec recherche, filtres (carrosserie, énergie, budget) et fiche détaillée ;
- simulateur de mensualités ;
- formulaire de contact de démonstration (il n'envoie rien : il redirige vers la page `/contact`) ;
- plan Google Maps chargé uniquement après un clic ;
- site entièrement en français, adapté au mobile.

## À personnaliser avant publication

1. **Lien LinkedIn** : remplacer `VOTRE-PROFIL` dans `index.html` et `contact/index.html`.
2. **Adresse du site** : les balises SEO utilisent `https://mjoel-neel.github.io/oberlo/`. Si l'adresse change, la remplacer dans `index.html`, `contact/index.html`, `mentions-legales/index.html`, `sitemap.xml` et `robots.txt`.
3. **Favicon** : remplacer `favicon.ico` et les fichiers de `assets/favicon/` (voir `docs/GUIDE_UTILISATION.md`).
4. **Photos** : remplacer les illustrations de `assets/img/vehicles/` par de vraies photos (voir le guide).

## Vérifier le projet

```bash
npm run verifier
```

## Documentation

- [Guide d'utilisation](docs/GUIDE_UTILISATION.md)
- [Description du projet](docs/DESCRIPTION_PROJET.md)
- [Architecture](docs/ARCHITECTURE.md)

## Licences

Code : MIT. Polices Barlow : licence SIL OFL 1.1 (`assets/fonts/LICENSE-OFL.txt`).
