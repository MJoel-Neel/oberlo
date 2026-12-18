# Description du projet

## Objectif

Oberlo est un site vitrine de concession automobile, conçu comme **projet de démonstration**. Il montre une interface complète, sans serveur : un catalogue consultable, un simulateur et un formulaire. Il ne représente aucune entreprise réelle.

## Origine

Le projet part d'un gabarit de page d'accueil en cinq blocs séparés (accueil, à propos, modèles, véhicules à la une, avis) dont le HTML et le CSS étaient dupliqués, le pied de page recouvrait le contenu et le bouton « MAP » ne fonctionnait pas. Il a été repris pour devenir un vrai site : une seule page assemblée, un seul fichier de style, du contenu en français et des fonctionnalités réelles.

## Fonctionnalités

| Fonctionnalité | Détail |
|---|---|
| Catalogue | 9 véhicules fictifs générés depuis un fichier de données |
| Recherche et filtres | texte (sans tenir compte des accents), carrosserie, énergie, budget |
| Fiche véhicule | boîte de dialogue accessible (clavier, `Échap`, retour du focus) |
| Demande d'essai | pré-remplit le message du formulaire avec le véhicule choisi |
| Simulateur | mensualité, montant financé, coût du crédit, total ; contrôle des saisies |
| Formulaire de contact | vérification des champs, champ anti-robot, redirection vers `/contact` |
| Page `/contact` | explique que le formulaire est une démonstration, liens GitHub et LinkedIn |
| Carte | Google Maps chargé uniquement après un clic |
| Compteurs animés | désactivés si l'utilisateur préfère moins d'animations |
| Mentions légales | page dédiée |

## Choix de conception

- **Aucune dépendance** : ni framework, ni bibliothèque d'icônes, ni police distante. Les polices Barlow sont hébergées dans le projet, les icônes sont des SVG intégrés.
- **Formulaire honnête** : il ne prétend pas envoyer de message. Les données saisies ne quittent pas le navigateur et ne figurent pas dans l'adresse.
- **Images** : illustrations SVG dessinées pour le projet, sans marque réelle, légères et nettes à toutes les tailles.
- **Accessibilité** : structure sémantique, libellés sur tous les champs, focus visible, lien d'évitement, contrastes vérifiés, navigation au clavier.
- **SEO** : titres et descriptions par page, Open Graph, données structurées `AutoDealer`, `robots.txt`, `sitemap.xml`.

## Limites assumées

- Les données sont fictives et statiques ; il n'y a ni base de données, ni compte, ni envoi d'email.
- Le lien LinkedIn contient un emplacement à remplacer (`VOTRE-PROFIL`).
- Les mentions légales sont un modèle à compléter si le site devenait réel.
