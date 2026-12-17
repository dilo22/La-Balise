// Lieux d'aide de La Balise. Aucun code d'affichage ici.
//
// Source : annuaire officiel de l'administration (lannuaire.service-public.gouv.fr),
// relu le 13 décembre 2026. À confirmer auprès de chaque commune avant la mise en ligne
// publique. Quand c'est fait pour un lieu, ajouter : confirme: true
//
// « position » : latitude et longitude, pour la carte (annuaire et base nationale des adresses).
// « horaires » absent : la page invite à appeler pour les connaître.
var LIEUX_RELU = "13 décembre 2026";

var LIEUX = {
  "fs-beaucaire": {
    type: "france-services", nom: "France Services La Beaucaire",
    adresse: "La Beaucaire, avenue Albert Camus, 83200 Toulon", tel: "04 94 46 46 70", position: [43.13418, 5.88218],
    horaires: ["Du lundi au jeudi : 8h30 à 12h, puis 13h30 à 17h", "Vendredi : 8h30 à 12h"]
  },
  "fs-sainte-musse": {
    type: "france-services", nom: "France Services Sainte-Musse",
    adresse: "1620 vieux chemin de Sainte-Musse, 83100 Toulon", tel: "04 94 36 47 66", position: [43.1278, 5.98625],
    horaires: ["Du lundi au vendredi : 8h30 à 12h, puis 13h30 à 17h", "Prenez rendez-vous pour moins attendre."]
  },
  "fs-la-seyne": {
    // Les horaires diffèrent entre l'annuaire, la mairie et la CAF : à demander sur place.
    type: "france-services", nom: "France Services La Seyne",
    adresse: "Résidence Berthe, bâtiment C, place Émile Adjedj, 83500 La Seyne-sur-Mer", tel: "04 94 06 97 68", position: [43.110569, 5.864089]
  },
  "fs-la-garde": {
    type: "france-services", nom: "France Services La Garde",
    adresse: "217 mail de la Planquette, 83130 La Garde", tel: "04 94 08 99 37", position: [43.129473, 6.015983],
    horaires: ["Lundi : 8h30 à 12h30, puis 13h30 à 18h30", "Mardi : 8h30 à 12h30, puis 14h à 17h30", "Mercredi : 8h30 à 13h", "Jeudi et vendredi : 8h30 à 12h30, puis 13h30 à 17h30"]
  },
  "fs-la-valette": {
    type: "france-services", nom: "France Services La Valette",
    adresse: "Bâtiment A, 168 avenue Paul Valéry, 83160 La Valette-du-Var", tel: "04 94 61 91 01", position: [43.129599, 5.989837],
    horaires: ["Lundi : 8h30 à 12h", "Mardi : 8h45 à 11h45, puis 13h30 à 18h30", "Mercredi : 8h30 à 12h, puis 13h30 à 17h", "Jeudi : 8h30 à 16h30", "Vendredi : 8h à 12h, puis 13h30 à 17h"]
  },
  "fs-hyeres": {
    type: "france-services", nom: "France Services Hyères",
    adresse: "46 chemin de l'Excelsior, 83400 Hyères", tel: "04 94 00 79 27", position: [43.124361, 6.147373],
    horaires: ["Lundi, mardi, jeudi et vendredi : 8h30 à 12h, puis 13h à 16h30", "Mercredi : 8h30 à 12h", "Mercredi de 14h à 16h : ateliers numériques, sur rendez-vous"]
  },
  "ccas-carqueiranne": { type: "ccas", nom: "CCAS de Carqueiranne", adresse: "69 avenue Jean Jaurès, 83320 Carqueiranne", tel: "04 94 12 34 30", position: [43.094561, 6.071908] },
  "ccas-la-crau": { type: "ccas", nom: "CCAS de La Crau", adresse: "Boulevard de la République, 83260 La Crau", tel: "04 94 01 56 80", position: [43.148331, 6.0738] },
  "ccas-la-garde": { type: "ccas", nom: "CCAS de La Garde", adresse: "Rue Marius Tardivier, 83130 La Garde", tel: "04 94 21 81 32", position: [43.122932, 6.010407] },
  "ccas-hyeres": { type: "ccas", nom: "CCAS de Hyères", adresse: "4 rue Soldat Bellon, 83400 Hyères", tel: "04 94 00 78 85", position: [43.118684, 6.128015] },
  "ccas-ollioules": { type: "ccas", nom: "CCAS d'Ollioules", adresse: "2 place Marius Trotobas, 83190 Ollioules", tel: "04 94 30 41 25", position: [43.138528, 5.848521] },
  "ccas-le-pradet": { type: "ccas", nom: "CCAS du Pradet", adresse: "Rue du Pensionnat, 83220 Le Pradet", tel: "04 94 08 08 58", position: [43.106123, 6.021163] },
  "ccas-le-revest": { type: "ccas", nom: "CCAS du Revest", adresse: "Place Jean Jaurès, 83200 Le Revest-les-Eaux", tel: "04 94 98 19 90", position: [43.17664, 5.925213] },
  "ccas-six-fours": { type: "ccas", nom: "CCAS de Six-Fours", adresse: "32 avenue Joseph Raynaud, 83140 Six-Fours-les-Plages", tel: "04 94 34 94 50", position: [43.091846, 5.842366] },
  "ccas-toulon": { type: "ccas", nom: "CCAS de Toulon", adresse: "100 rue des Remparts, 83000 Toulon", tel: "04 94 24 65 11", position: [43.122679, 5.936222] },
  "ccas-la-valette": { type: "ccas", nom: "CCAS de La Valette", adresse: "Impasse de la Farinette, 83160 La Valette-du-Var", tel: "04 94 61 90 90", position: [43.137929, 5.984075] },
  "ccas-saint-mandrier": { type: "ccas", nom: "CCAS de Saint-Mandrier", adresse: "Place des Résistants, 83430 Saint-Mandrier-sur-Mer", tel: "04 94 11 24 56", position: [43.077395, 5.928659] }
};

// « nom » : l'étiquette affichée sur chaque lieu. « texte » : ce qu'on y fait, en une ou deux phrases.
var TYPES_LIEUX = {
  "france-services": {
    nom: "France Services",
    texte: "On vous aide à faire vos démarches : CAF, impôts, Ameli, France Travail. C'est gratuit."
  },
  "ccas": {
    nom: "CCAS, le service social de la ville",
    texte: "CCAS veut dire « centre communal d'action sociale ». On vous dit quelles aides existent pour vous."
  },
  "mairie": {
    nom: "Mairie",
    texte: "Pour les actes de naissance, l'école, les élections et la vie de la ville. Appelez pour savoir quels papiers apporter et s'il faut un rendez-vous."
  }
};

// Une page par commune : ses lieux, puis sa mairie (MAIRIES, même clé avec « ville- »),
// puis « voisin » : quand la commune n'a pas de France Services, on indique la plus proche.
var COMMUNES = {
  "aide-carqueiranne": { nom: "Carqueiranne", lieux: ["ccas-carqueiranne"], voisin: "fs-la-garde" },
  "aide-hyeres": { nom: "Hyères", lieux: ["fs-hyeres", "ccas-hyeres"] },
  "aide-la-crau": { nom: "La Crau", lieux: ["ccas-la-crau"], voisin: "fs-la-garde" },
  "aide-la-garde": { nom: "La Garde", lieux: ["fs-la-garde", "ccas-la-garde"] },
  "aide-la-seyne": { nom: "La Seyne-sur-Mer", lieux: ["fs-la-seyne"] }, // CCAS absent de l'annuaire : adresse à demander à la mairie
  "aide-la-valette": { nom: "La Valette-du-Var", lieux: ["fs-la-valette", "ccas-la-valette"] },
  "aide-le-pradet": { nom: "Le Pradet", lieux: ["ccas-le-pradet"], voisin: "fs-la-garde" },
  "aide-le-revest": { nom: "Le Revest-les-Eaux", lieux: ["ccas-le-revest"], voisin: "fs-beaucaire" },
  "aide-ollioules": { nom: "Ollioules", lieux: ["ccas-ollioules"], voisin: "fs-beaucaire" },
  "aide-saint-mandrier": { nom: "Saint-Mandrier-sur-Mer", lieux: ["ccas-saint-mandrier"], voisin: "fs-la-seyne" },
  "aide-six-fours": { nom: "Six-Fours-les-Plages", lieux: ["ccas-six-fours"], voisin: "fs-la-seyne" },
  "aide-toulon": { nom: "Toulon", lieux: ["fs-beaucaire", "fs-sainte-musse", "ccas-toulon"] }
};

// Mairies, affichées sur la page de chaque commune. Même annuaire officiel, relu le 14 décembre 2026.
// La clé reprend celle de COMMUNES : « ville-toulon » va avec « aide-toulon ». « site » : le site de la ville.
var MAIRIES = {
  "ville-carqueiranne": {
    type: "mairie", nom: "Mairie de Carqueiranne",
    adresse: "Place de la République, 83320 Carqueiranne", tel: "04 94 01 40 40", position: [43.09489, 6.074489],
    horaires: ["Du lundi au vendredi : 8h30 à 12h, puis 13h45 à 17h30"],
    site: "https://www.carqueiranne.fr"
  },
  "ville-hyeres": {
    type: "mairie", nom: "Mairie de Hyères",
    adresse: "12 avenue Joseph Clotis, 83400 Hyères", tel: "04 94 00 78 78", position: [43.120098, 6.13017],
    horaires: ["Du lundi au vendredi : 8h30 à 17h30"],
    site: "https://hyeres.fr"
  },
  "ville-la-crau": {
    type: "mairie", nom: "Mairie de La Crau",
    adresse: "Boulevard de la République, 83260 La Crau", tel: "04 94 01 56 80", position: [43.148398, 6.073955],
    horaires: ["Du lundi au vendredi : 8h à 12h, puis 13h30 à 17h"],
    site: "https://www.villedelacrau.fr"
  },
  "ville-la-garde": {
    type: "mairie", nom: "Mairie de La Garde",
    adresse: "Rue Jean-Baptiste Lavène, 83130 La Garde", tel: "04 94 08 98 00", position: [43.123695, 6.010975],
    horaires: ["Du lundi au vendredi : 8h30 à 12h, puis 13h30 à 17h30", "Samedi : 8h30 à 12h, seulement pour l'état civil"],
    site: "https://www.ville-lagarde.fr"
  },
  "ville-la-seyne": {
    type: "mairie", nom: "Mairie de La Seyne",
    adresse: "20 quai Saturnin Fabre, 83500 La Seyne-sur-Mer", tel: "04 94 06 95 00", position: [43.101558, 5.881795],
    horaires: ["Du lundi au jeudi : 8h à 17h30", "Vendredi : 8h à 16h30"],
    site: "https://www.la-seyne.fr"
  },
  "ville-la-valette": {
    type: "mairie", nom: "Mairie de La Valette",
    adresse: "Hôtel de ville, 83160 La Valette-du-Var", tel: "04 94 61 90 90", position: [43.137579, 5.985054],
    horaires: ["Lundi : 8h30 à 17h30", "Mardi, mercredi et vendredi : 8h30 à 12h30, puis 13h30 à 17h30", "Jeudi : 8h30 à 12h30"],
    site: "https://www.lavalette83.fr"
  },
  "ville-le-pradet": {
    type: "mairie", nom: "Mairie du Pradet",
    adresse: "Parc Cravero, 83220 Le Pradet", tel: "04 94 08 69 47", position: [43.107323, 6.021054],
    horaires: ["Du lundi au vendredi : 8h30 à 12h, puis 13h30 à 17h"],
    site: "https://www.le-pradet.fr"
  },
  "ville-le-revest": {
    type: "mairie", nom: "Mairie du Revest",
    adresse: "Place Jean Jaurès, 83200 Le Revest-les-Eaux", tel: "04 94 98 19 90", position: [43.176666, 5.925439],
    horaires: ["Du lundi au vendredi : 8h30 à 12h, puis 14h à 17h30"],
    site: "https://www.lerevest83.fr"
  },
  "ville-ollioules": {
    type: "mairie", nom: "Mairie d'Ollioules",
    adresse: "7 avenue du Général de Gaulle, 83190 Ollioules", tel: "04 94 30 41 41", position: [43.139682, 5.847663],
    horaires: ["Du lundi au vendredi : 8h à 12h, puis 13h30 à 17h", "Samedi : 8h30 à 11h, seulement pour l'état civil"],
    site: "https://www.ollioules.fr"
  },
  "ville-saint-mandrier": {
    type: "mairie", nom: "Mairie de Saint-Mandrier",
    adresse: "Place des Résistants, 83430 Saint-Mandrier-sur-Mer", tel: "04 94 11 51 60", position: [43.078164, 5.928626],
    horaires: ["Du lundi au vendredi : 8h30 à 12h, puis 13h30 à 17h", "Samedi : 9h à 12h"],
    site: "https://www.ville-saintmandrier.fr"
  },
  "ville-six-fours": {
    type: "mairie", nom: "Mairie de Six-Fours",
    adresse: "Place du 18 Juin 1940, 83140 Six-Fours-les-Plages", tel: "04 94 34 93 00", position: [43.093374, 5.83994],
    horaires: ["Du lundi au vendredi : 8h30 à 16h30", "Samedi : 8h30 à 11h"],
    site: "https://www.ville-six-fours.fr"
  },
  "ville-toulon": {
    type: "mairie", nom: "Mairie de Toulon",
    adresse: "Avenue de la République, 83000 Toulon", tel: "04 94 36 30 00", position: [43.119695, 5.932755],
    horaires: ["Du lundi au vendredi : 8h30 à 12h, puis 13h à 16h30", "Samedi : 8h30 à 12h, seulement dans les mairies de quartier du Pont du Las et de Saint-Jean-du-Var"],
    site: "https://www.toulon.fr"
  }
};
