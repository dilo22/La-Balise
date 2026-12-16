# La Balise

Plateforme simple et accessible pour accompagner les habitants dans le numérique.
Site statique (HTML, CSS, JavaScript) publié gratuitement avec GitHub Pages.

## Structure

```
index.html        Page d'accueil
css/              Base, navigation, accueil, tutoriels, aide et contraste
data/tutos.js     Contenu des tutoriels et rubriques
data/lieux.js     Lieux d’aide et mairies des communes
data/contours.js  Contours IGN de la carte
js/main.js        Navigation, focus et retour aux résultats
js/vues.js        Affichage des pages
js/lecteur.js     Lecteur vidéo natif
js/recherche.js   Recherche locale
js/carte.js       Carte interactive
js/reglages.js    Préférences d’affichage
assets/icons/     Icône du site
assets/fonts/     Polices locales et licences
tests/            Contrôles sans dépendances
.github/workflows/pages.yml   Déploiement automatique
```

## Tester en local

Depuis la racine du dépôt, lance les contrôles avec Node.js puis démarre le serveur local.

```
node --test tests/site.test.cjs
python3 -m http.server 8000
```

puis va sur http://localhost:8000.

## Déployer avec GitHub Pages (une seule fois)

1. Sur GitHub, ouvre le dépôt, puis **Settings** > **Pages**.
2. Dans **Build and deployment** > **Source**, choisis **GitHub Actions**.
3. C'est tout : à chaque `push` sur la branche `main`, le site est mis en ligne
   automatiquement. Tu peux suivre le déploiement dans l'onglet **Actions**.

Le site sera disponible à l'adresse :
https://dilo22.github.io/La-Balise/

> Astuce : comme le site est servi depuis `/La-Balise/`, utilise des chemins
> relatifs (`css/style.css`, pas `/css/style.css`).

## Vidéos

Sept tutoriels ont une version MP4 et WebM, une vignette créée avec le logo de La Balise et des sous-titres VTT. Les chemins sont déclarés dans `data/tutos.js`. Les fiches sans vidéo restent disponibles. Ouvrir `/#videos` sur le serveur local pour vérifier les lecteurs. Le dossier medias-prives est ignoré et n’est plus nécessaire.

## Installation et hors connexion

Le manifeste utilise le chemin relatif du site. Le service worker fonctionne sur HTTPS et en local sur 127.0.0.1 ou localhost. Garder la même adresse et le même port pour retrouver les copies enregistrées. Une adresse locale de l’ordinateur ne permet pas l’installation sur un téléphone distant.

1. Ouvrir le site avec une connexion et attendre le message en bas de page.
2. Choisir « Garder hors connexion » sous une vidéo disponible. Attendre la confirmation.
3. Couper la connexion puis recharger la page. Tester la recherche, la carte, une fiche et la lecture de la vidéo choisie. Les liens externes nécessitent Internet.
4. Utiliser « Retirer de cet appareil » pour effacer la copie du navigateur. Les fichiers téléchargés séparément restent dans le dossier de téléchargement.

Mettre à jour FILES dans sw.js si nécessaire. Pour une publication, scripts/preparer.cjs calcule automatiquement la version du cache. Fermer les anciens onglets pour laisser la nouvelle version prendre la main. Le cache des vidéos est séparé du cache de l’interface. Utiliser de nouveaux noms de fichiers si le contenu d’une vidéo change.

Tests avec Node.js 20 ou plus récent : `node --test tests/site.test.cjs tests/hors-ligne.test.cjs`.

## Préparer la publication

Exécuter `node --test tests/site.test.cjs tests/hors-ligne.test.cjs` puis `node scripts/preparer.cjs` avec un dossier dist absent ou vide. La sortie dist est réservée au site public. Seuls les médias déclarés dans les fiches sont inclus. Les dossiers de travail, les tests et les archives privées sont exclus.

GitHub Actions lance les contrôles sur develop et main. Seule main peut déployer. Avant de fusionner, confirmer les informations de l’éditeur, relire les liens Mistral et vérifier les parcours sur téléphone.
