# La Balise

Le volet « ON avance » du projet ON : des tutoriels gratuits, étape par étape, pour faire ses démarches sur Internet, et des lieux d'aide dans la métropole Toulon Provence Méditerranée.
Site statique (HTML, CSS, JavaScript, sans framework ni étape de construction), publié par GitHub Pages sur https://labalise.info.

Sans compte, sans cookie, sans mesure d'audience, sans service extérieur.

## Interface « Phare de nuit — Méditerranée »

L’accueil présente trois tutoriels vidéo, avec leur durée et le nombre d’étapes, puis les sept démarches et l’aide en personne. La carte et la liste des communes se répondent au survol et au clavier. Les images des étapes restent à côté du texte sur grand écran et passent dessous sur téléphone.

Le bouton **Accessibilité** permet de passer du thème nuit au thème clair, de modifier la taille et l’espacement du texte, de choisir OpenDyslexic, de renforcer le contraste, de souligner les liens et de limiter les animations. **Réinitialiser** rétablit les préférences par défaut. Le contraste renforcé donne la priorité à la lisibilité en noir et blanc.

La recherche de l’accueil couvre les tutoriels et les lieux. Celle du catalogue se limite aux tutoriels et peut se combiner avec les filtres de sujet et de vidéo. Les filtres restent en mémoire pendant la navigation. Le rechargement de la page les efface.

Les photos d’illustration sont servies localement au format WebP. Les films, leurs sous-titres et les captures pédagogiques d’origine restent distincts.

## Structure

```
index.html            La page unique : en-tête, accueil, pied de page, pages d'information (<template>)
css/site.css          Toute la mise en page, aux couleurs de la charte ON
data/tutos.js         Besoins de l'accueil (RUBRIQUES) et tutoriels (TUTOS)
data/lieux.js         Lieux d'aide, mairies et communes
data/contours.js      Contours IGN de la carte
js/main.js            Navigation entre les pages, focus, « Effacer »
js/vues.js            Construction de chaque page à partir des données
js/recherche.js       Recherche sur l'appareil (fautes, accents, synonymes)
js/lecteur.js         Commandes de la vidéo et texte de la vidéo
js/ecouter.js         « Écouter les étapes » (voix de l'appareil seulement)
js/reglages.js        Réglages d’accessibilité
js/carte.js           Carte des communes (toujours doublée par une liste)
js/icones.js          Pictos
js/hors-ligne.js      Lecture sans Internet, vidéos gardées, installation
sw.js                 Service worker
assets/               Logo et icônes officiels, polices, vidéos, sous-titres, captures des étapes
scripts/preparer.cjs  Prépare le dossier publié (dist)
scripts/medias.sh     Fabrique les images tirées des vidéos (ffmpeg)
tests/                Tests Node.js, sans dépendance
docs/                 Rapport de refonte, grille RGAA, guide pour modifier les contenus
```

## Travailler en local

```
node --test tests/*.test.cjs
python3 -m http.server 8000
```

puis ouvrir http://127.0.0.1:8000. Node.js 20 ou plus récent.

Utiliser des chemins relatifs (`css/site.css`, pas `/css/site.css`).

## Modifier les contenus

Voir [docs/guide-contenus.md](docs/guide-contenus.md) : tutoriels, vidéos, lieux d'aide, pages d'information.

## Lecture sans Internet

Le service worker garde les fichiers du site et le texte des vidéos dès la première visite. Les vidéos ne sont gardées que si la personne touche « Garder la vidéo sur cet appareil ». Il fonctionne en HTTPS et en local sur 127.0.0.1 ou localhost.

Pour tester : ouvrir une fiche avec vidéo, toucher « Garder la vidéo », attendre « C'est fait », couper la connexion, recharger, lancer la vidéo.

Un nouveau fichier JavaScript ou CSS doit être ajouté à `FILES` dans `sw.js`. Si le contenu d'une vidéo change, lui donner un nouveau nom de fichier.

## Publier

GitHub Actions (`.github/workflows/pages.yml`) lance les tests sur `develop` et `main`, puis, sur `main` seulement, `node scripts/preparer.cjs` et la publication. Le script ne publie que les fichiers déclarés, écrit les listes « À découvrir » et « Je veux… » directement dans la page publiée et donne au cache une version calculée à partir des fichiers.

Avant la mise en service publique : voir les points à valider dans [docs/rapport-refonte.md](docs/rapport-refonte.md).

## Accessibilité

Site non conforme au RGAA 4.1.2 tant qu'aucun audit n'a été fait. Ce qui a été vérifié : [docs/grille-rgaa.md](docs/grille-rgaa.md).
