# CLAUDE.md : La Balise

Ce fichier donne le contexte du projet à Claude Code. Lis-le avant toute modification.

## Le projet en bref

La Balise est le volet « ON avance » du projet **ON** (initiative Com'Osé, proposée au
Conseil de développement de la Métropole Toulon Provence Méditerranée, TPM).
Les deux autres volets sont « ON partage » (don et remise d'appareils) et
« ON apprend » (ateliers des Escales, Carnet de bord, Vigies).

**But** : des vidéos courtes, gratuites et sous-titrées pour apprendre le numérique
du quotidien, à partir de vraies questions (« Comment prendre le bus avec Mistral ? »),
pas des cours d'informatique. Chaque vidéo renvoie au site officiel et à une aide humaine.

**Public** : habitants de TPM peu à l'aise avec le numérique, souvent en précarité
économique. Ils ont surtout un téléphone (jamais supposer un ordinateur), un forfait
de données limité, parfois une vue faible, une dyslexie ou des difficultés de lecture.
La Balise sert aussi sur une tablette d'accueil (mode borne) dans les lieux partenaires.

**Échéance** : soutenance 2 le mardi 5 janvier 2027. Il faut un prototype **testé
avec de vrais habitants**, pas une plateforme complète.

## Référence

Le prototype validé est `La Balise.html` (Drive : Semaine 2 > 3-On avance > Prototype).
C'est la référence pour le contenu, le ton et les fonctions. On le reconstruit
proprement dans ce dépôt, sans le copier tel quel.

## Parcours clés

1. **Accueil** : une seule question, « Que voulez-vous faire ? », puis des grandes
   tuiles illustrées (Me déplacer, Faire mes démarches, Ma santé, Trouver un travail,
   Éviter les arnaques, Ma ville), et une bande pour l'aide humaine. Sur téléphone,
   tout doit tenir sur un écran. Plus un champ « Chercher » (« Parler » : plus tard).
2. **Vidéo** : regarder, sous-titres, grand écran, « Lire les étapes », ce qu'il faut
   avoir avec soi, lien vers le site officiel, « Garder sur mon téléphone »,
   « Cette vidéo vous a aidé ? ».
3. **Parcours guidés** en 3 étapes (ex. Mistral : l'appli, le ticket, les horaires).
4. **« Je suis bloqué » / Être aidé** : « Qu'est-ce qui vous bloque ? », puis lieux
   d'aide près de chez moi (France Services, CCAS, conseillers numériques, Escales)
   et ateliers gratuits.
5. **À propos** : qui porte La Balise, les 4 engagements, qui valide quoi.

Toute vidéo se termine par : « Encore bloqué ? Venez à une Escale ou trouvez de
l'aide sur La Balise. »

## Accessibilité (non négociable)

- Viser le RGAA / WCAG 2.1 AA. HTML sémantique, `lang="fr"`, titres dans l'ordre,
  tout utilisable au clavier, focus bien visible, libellés sur chaque bouton.
- Réglages d'affichage, mémorisés en `localStorage` : taille du texte jusqu'à 200 %,
  lecture espacée / adaptée dys, palettes pour daltonisme, contraste renforcé.
  Un bouton « Revenir à l'affichage normal » toujours visible quand un réglage est actif.
- Lecture vocale (« Écouter ») et recherche vocale (« Parler ») avec les API du navigateur.
- Sous-titres `.vtt` sur toutes les vidéos et texte de la vidéo disponible.
- Grandes zones tactiles (au moins 44 × 44 px), pas d'information portée par la
  couleur seule, respecter `prefers-reduced-motion`.
- **Mode borne** : écran simplifié, bouton « Terminer · Nouvel usager » qui efface
  tout, alerte « Vous êtes toujours là ? » après inactivité.
- **Encadrés anti-arnaque** dans les tutos concernés (faux SMS, sites qui font payer
  une démarche gratuite, on ne donne jamais ses coordonnées bancaires par SMS).

## Ton et rédaction

- Vouvoiement, phrases courtes, un verbe d'action par bouton (« Regarder la vidéo »).
- Zéro jargon informatique. Si un mot technique est indispensable, l'expliquer.
- Rassurant, jamais infantilisant. Montrer les erreurs fréquentes et comment s'en sortir.
- Outils gratuits uniquement, jamais de solution payante ou d'abonnement.
- Indiquer la date de dernière vérification de chaque tuto.
- Tournage et captures avec des comptes et données **fictifs** uniquement.

## Contraintes techniques

- **Site statique** HTML, CSS et JavaScript sans framework ni étape de build.
  Publié par GitHub Pages à chaque push sur `main` (`.github/workflows/pages.yml`).
- Servi sous `/La-Balise/` : **chemins relatifs** uniquement (`css/style.css`).
- **Vie privée** : aucun cookie, aucun traceur, aucune mesure d'audience, aucun compte,
  aucun appel à un service extérieur (police hébergée dans `assets/fonts/`, pas de CDN).
  Rien n'est envoyé : seuls les réglages restent sur l'appareil (`localStorage`,
  clés préfixées `balise-`).
- **Sobriété** : environ 200 Ko à l'ouverture. Vidéos chargées seulement quand on
  les regarde, MP4 H.264 légers, moins de 100 Mo par fichier.
- Fonctionne hors ligne grâce à un service worker (tester avec `python3 -m http.server`).
- Couleurs de la charte : bleu `#1E22AA`, vert `#005C52`, lime `#DEF772`, marine `#14164F`.
  Les chartes validées avec Mme Ruiz ne changent pas.
- Les lieux, horaires et démarches locales sont à vérifier auprès des communes.
  Aucun logo de partenaire sans accord écrit.

## Structure du dépôt

```
index.html        Page unique (l'application)
css/style.css     Styles
js/main.js        Affichage des pages
js/recherche.js   Recherche locale (mots-clés dans data/tutos.js)
assets/videos/           Vidéos des tutoriels (MP4)
assets/subtitles/             Sous-titres (.vtt)
assets/fonts/            Polices hébergées localement
.github/workflows/pages.yml   Déploiement GitHub Pages
```

Garder cette structure simple. Les données des tutos (titres, catégories, étapes,
liens officiels) restent séparées du code d'affichage.

## Priorités

1. **5 tutoriels pilotes** complets (script, vidéo, sous-titres, étapes, fiche papier),
   en commençant par Mistral et les papiers.
2. **Tests avec des habitants** : corriger ce qui bloque avant d'ajouter quoi que ce soit.
3. Accessibilité et légèreté avant les nouveautés.

**Ne pas empiler les fonctions.** Une fonction n'est ajoutée que si un test habitant
montre qu'elle manque. Dans le doute, faire plus simple et demander.
