# CLAUDE.md : La Balise

## Le projet

La Balise est le volet « ON avance » du projet **ON** (Com'Osé, proposé au Conseil de développement de la Métropole Toulon Provence Méditerranée). Les autres volets : « ON partage » (don d'appareils) et « ON apprend » (ateliers des Escales). La Balise fonctionne seule, depuis chez soi.

**But** : des tutoriels gratuits et sous-titrés qui partent de vraies questions (« Comment consulter les horaires ? »). Chaque fiche renvoie au site officiel et à une aide humaine près de chez soi.

**Public** : habitants de TPM peu à l'aise avec le numérique, souvent en précarité. Un téléphone ancien plutôt qu'un ordinateur, un forfait limité, parfois une vue faible, une dyslexie, la peur de mal faire. Concevoir pour une personne qui ne connaît aucune convention du web.

**Échéance** : soutenance 2 le mardi 5 janvier 2027, avec un prototype testé par de vrais habitants.

## Où lire avant d'agir

- `docs/rapport-refonte.md` : état du site, **décisions** déjà prises et leurs raisons (lime, recherche vocale refusée, mode borne, palettes), points à valider. Le lire avant de revenir sur un choix.
- `docs/guide-contenus.md` : format de `data/`, règles d'écriture, ajout d'une vidéo. Le lire avant de toucher un texte ou une donnée.
- `docs/grille-rgaa.md` : mettre à jour le critère concerné quand une correction change son statut.

## Fixé (changer seulement avec un accord écrit de l'équipe)

- Nom, logo officiel (`assets/icons/`, tiré du fichier fourni), couleurs de la charte ON : Nuit #14145E, Bleu TPM #1E22AA, Vert TPM #005C52, Menthe #D3EAE6, Lavande #DADBF5, Blanc. Une seule police : Public Sans. Le lime #DEF772 (« hors charte, à valider ») vit uniquement dans le logo.
- Les 7 vidéos existantes et les scénarios : on signale une erreur avérée, on garde le texte.
- Le titre du cadre « Le site officiel » : cité dans les étapes et visible dans les vidéos.
- Gratuit, sans compte, sans cookie, sans service extérieur. GitHub Pages et le domaine labalise.info. Historique Git conservé.
- Statut « non conforme » au RGAA 4.1.2 jusqu'à un audit complet par une personne qualifiée.
- Lieux, téléphones, horaires, partenariats : uniquement depuis une source officielle (annuaire service-public, commune). Logo d'un partenaire seulement avec son accord écrit.

## Construire

- Site statique, sans framework ni étape de construction. HTML natif d'abord (`button`, `details`, `fieldset`), ARIA en complément.
- Les données dans `data/`, l'affichage dans `js/vues.js`, les pages d'information dans les `<template>` de `index.html`.
- Scripts de page en ES5 (`var`, `function`) pour les vieux téléphones ; `js/hors-ligne.js` et `sw.js` peuvent utiliser du JavaScript récent, ils ne tournent qu'avec un service worker.
- CSP stricte : tout script dans `js/`, tout style dans `css/site.css`, chaque ressource servie par le site. Chemins relatifs.
- Nouveau fichier JS ou CSS : l'ajouter à `FILES` dans `sw.js`.
- Stockage sur l'appareil : clés `balise-…` pour les réglages et la vitesse. Tout nouvel usage est décrit dans « Vos données » et effacé par `effacer()` dans `js/main.js`.
- Cibles de 44 px au moins, focus visible, information jamais portée par la seule couleur, `prefers-reduced-motion` respecté, texte à 200 % et grand espacement sans défilement de côté à 320 px.
- Vérifier avec `node --test tests/*.test.cjs` (la CI les lance avant chaque publication).
- Dans un compte rendu, nommer chaque test pour ce qu'il est : test technique, simulation de parcours ou test avec des habitants.

## Priorités

1. Les 5 tutoriels pilotes complets.
2. Tests avec des habitants (20 tests, 80 % de tâches réussies) : corriger ce qui bloque.
3. Accessibilité et légèreté avant les nouveautés. Une fonction s'ajoute quand un test habitant montre qu'elle manque ; dans le doute, faire plus simple et demander.
