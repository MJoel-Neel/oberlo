/*
 * Catalogue d'exemple : annonces entièrement fictives (marques, modèles et prix inventés).
 * Pour changer le catalogue, modifier uniquement ce fichier.
 * Les images se trouvent dans assets/img/vehicles/<id>.svg : remplacer un fichier
 * (ou changer le champ "image") suffit pour utiliser une vraie photo.
 */
window.OBERLO_VEHICULES = [
  {
    id: 'varenne-alba', marque: 'Varenne', modele: 'Alba', carrosserie: 'Citadine', energie: 'Essence',
    annee: 2022, km: 31400, boite: 'Manuelle', puissance: 75, couleur: 'Rouge brique', prix: 12900, aLaUne: false,
    image: 'assets/img/vehicles/varenne-alba.svg', alt: 'Citadine rouge brique, vue de profil',
    description: 'Citadine facile à garer, première main. Carnet d’entretien à jour, deux clés, pneus changés l’an dernier.'
  },
  {
    id: 'kestrel-lume', marque: 'Kestrel', modele: 'Lume', carrosserie: 'SUV', energie: 'Électrique',
    annee: 2023, km: 18200, boite: 'Automatique', puissance: 204, couleur: 'Bleu pétrole', prix: 31500, aLaUne: true,
    image: 'assets/img/vehicles/kestrel-lume.svg', alt: 'SUV électrique bleu pétrole, vue de profil',
    description: 'SUV électrique à ligne coupé. Batterie testée avec rapport de santé, câble de recharge domestique fourni.'
  },
  {
    id: 'halden-320', marque: 'Halden', modele: '320', carrosserie: 'Berline', energie: 'Diesel',
    annee: 2020, km: 78600, boite: 'Automatique', puissance: 150, couleur: 'Gris acier', prix: 19800, aLaUne: false,
    image: 'assets/img/vehicles/halden-320.svg', alt: 'Berline grise, vue de profil',
    description: 'Berline de route, confortable sur autoroute. Révision faite à 75 000 km, courroie de distribution déjà changée.'
  },
  {
    id: 'marlowe-gt', marque: 'Marlowe', modele: 'GT', carrosserie: 'Coupé', energie: 'Essence',
    annee: 2019, km: 42000, boite: 'Manuelle', puissance: 245, couleur: 'Orange brûlé', prix: 34900, aLaUne: true,
    image: 'assets/img/vehicles/marlowe-gt.svg', alt: 'Coupé orange, vue de profil',
    description: 'Coupé sportif à boîte manuelle. Échappement d’origine, aucun accident déclaré, freins avant neufs.'
  },
  {
    id: 'tessin-terra', marque: 'Tessin', modele: 'Terra', carrosserie: 'Break', energie: 'Hybride',
    annee: 2021, km: 56300, boite: 'Automatique', puissance: 140, couleur: 'Vert sapin', prix: 22400, aLaUne: false,
    image: 'assets/img/vehicles/tessin-terra.svg', alt: 'Break vert sapin avec barres de toit, vue de profil',
    description: 'Break hybride avec grand coffre et barres de toit. Consommation modérée en ville, idéal pour les familles.'
  },
  {
    id: 'brava-x4', marque: 'Brava', modele: 'X4', carrosserie: 'Pick-up', energie: 'Diesel',
    annee: 2018, km: 112000, boite: 'Manuelle', puissance: 190, couleur: 'Noir', prix: 24500, aLaUne: false,
    image: 'assets/img/vehicles/brava-x4.svg', alt: 'Pick-up noir, vue de profil',
    description: 'Pick-up double usage, benne protégée par un bac. Crochet d’attelage homologué, entretien en concession.'
  },
  {
    id: 'marlowe-spyder', marque: 'Marlowe', modele: 'Spyder', carrosserie: 'Cabriolet', energie: 'Essence',
    annee: 2017, km: 38900, boite: 'Manuelle', puissance: 184, couleur: 'Bleu nuit', prix: 27900, aLaUne: false,
    image: 'assets/img/vehicles/marlowe-spyder.svg', alt: 'Cabriolet bleu nuit, vue de profil',
    description: 'Cabriolet deux places, sellerie cuir cognac. Capote électrique révisée, garage couvert depuis l’achat.'
  },
  {
    id: 'varenne-orsay', marque: 'Varenne', modele: 'Orsay', carrosserie: 'Berline', energie: 'Hybride',
    annee: 2022, km: 29800, boite: 'Automatique', puissance: 180, couleur: 'Argent', prix: 28700, aLaUne: true,
    image: 'assets/img/vehicles/varenne-orsay.svg', alt: 'Berline hybride argent, vue de profil',
    description: 'Berline hybride récente, très économe sur trajet mixte. Garantie constructeur encore valable.'
  },
  {
    id: 'kestrel-rook', marque: 'Kestrel', modele: 'Rook', carrosserie: 'SUV', energie: 'Diesel',
    annee: 2019, km: 91400, boite: 'Manuelle', puissance: 150, couleur: 'Bordeaux', prix: 17600, aLaUne: false,
    image: 'assets/img/vehicles/kestrel-rook.svg', alt: 'SUV bordeaux avec barres de toit, vue de profil',
    description: 'SUV robuste, quatre pneus neufs. Barres de toit et crochet d’attelage inclus.'
  }
];
