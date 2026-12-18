# Guide d'utilisation

## Installation

Rien à installer : le projet n'a aucune dépendance. Récupérer le dossier (clone Git ou archive ZIP décompressée).

## Lancement

**Avec Node.js 18 ou plus (recommandé)**

```bash
cd oberlo
npm start
```

Le site est alors disponible sur http://localhost:8080/. Pour un autre port : `node scripts/serve.mjs 3000`. Arrêt : `Ctrl+C`.

**Sans Node.js** : ouvrir `index.html` dans un navigateur. Tout fonctionne, y compris la page `/contact` (les liens vers les dossiers sont adaptés automatiquement en ouverture directe).

## Utiliser le site

- **Menu** : liens vers les sections. Sur mobile, le bouton à trois barres ouvre le menu. `Échap` le referme.
- **Recherche** : le champ de l'accueil filtre le catalogue (marque, modèle, carrosserie, énergie, couleur).
- **Filtres** : carrosserie, énergie, budget maximum. « Réinitialiser » efface tout.
- **Fiche** : le bouton « Voir la fiche » ouvre les détails. Depuis la fiche, « Demander un essai » pré-remplit le message de contact, « Simuler le financement » envoie le prix au simulateur.
- **Simulateur** : prix, apport, durée, taux. Le calcul est une mensualité constante classique. Il est indicatif.
- **Contact** : le formulaire vérifie les champs puis redirige vers `/contact`. **Rien n'est envoyé ni enregistré.** La page `/contact` renvoie vers GitHub et LinkedIn. L'onglet « Plan » charge Google Maps seulement après un clic.

## Modifier le contenu

### Les véhicules

Tout le catalogue est dans `js/vehicles.data.js`. Ajouter, modifier ou retirer un objet suffit : les cartes, les filtres, le simulateur et le compteur « véhicules en stock » se mettent à jour. Un véhicule avec `aLaUne: true` apparaît dans « Les offres du moment ».

Champs : `id` (unique, sans espace), `marque`, `modele`, `carrosserie`, `energie`, `annee`, `km`, `boite`, `puissance`, `couleur`, `prix`, `aLaUne`, `image`, `alt`, `description`.

### Les photos

Les images actuelles sont des illustrations SVG. Pour une vraie photo : la déposer dans `assets/img/vehicles/` (format 3:2, 1080 × 720 px conseillé, WebP ou JPEG), puis changer le champ `image` du véhicule. Penser à adapter `alt`.

### Le favicon

Remplacer ces fichiers en gardant les noms :

| Fichier | Taille |
|---|---|
| `favicon.ico` | 16, 32 et 48 px |
| `assets/favicon/favicon.svg` | vectoriel |
| `assets/favicon/apple-touch-icon.png` | 180 × 180 px |
| `assets/favicon/favicon-192.png` et `favicon-512.png` | 192 et 512 px |

L'image de partage `assets/img/og-image.png` (1200 × 630 px) se remplace de la même façon.

### Liens et SEO

- LinkedIn : remplacer `VOTRE-PROFIL` dans `index.html` et `contact/index.html`.
- Adresse du site : voir le README, section « À personnaliser ».
- Couleurs et espacements : variables au début de `css/style.css`.

## Vérifications

```bash
npm run verifier
```

Contrôle la présence des fichiers, les liens et ancres, les `id` en double, les attributs `alt`, le JSON-LD, la syntaxe des scripts, le catalogue et les références CSS. Retourne un code d'erreur en cas d'échec.

## Publication sur GitHub Pages

1. Pousser le projet sur GitHub.
2. Réglages du dépôt, onglet Pages, source : branche `main`, dossier `/ (root)`.
3. Le site est publié sur `https://<utilisateur>.github.io/<dépôt>/`.

Le site n'a pas besoin de serveur : il peut aussi être déposé sur tout hébergement statique.
