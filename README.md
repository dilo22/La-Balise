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

Les fiches avec `video: null` restent lisibles sans média.
Pour ajouter un film, placer le MP4 dans `assets/videos/` et le VTT dans
`assets/subtitles/`, puis renseigner les deux chemins dans `data/tutos.js`.
Créer ces dossiers lors de l’ajout des premiers fichiers. Vérifier les droits
et les données visibles avant toute publication sur ce dépôt public.

## Tester les vidéos en local

Extraire le dossier `medias-prives` à côté de `index.html`. Il contient les MP4, leurs variantes WebM, les affiches JPG et les sous-titres VTT. Lancer `py -m http.server 8000 --bind 127.0.0.1` sous Windows ou `python3 -m http.server 8000 --bind 127.0.0.1` sous macOS ou Linux.
Ouvrir http://127.0.0.1:8000/medias-prives/ pour activer le mode de test.
L'adresse habituelle reste utilisable sans ces fichiers.

Le dossier est ignoré par Git. Ne pas le copier vers un hébergement public ni le servir sur un réseau partagé. Le paramètre d’aperçu ne protège pas les fichiers d’un serveur exposé. Vérifier les droits et les informations visibles avant toute publication.

## Installation et hors connexion

Le manifeste utilise le chemin relatif du site. Le service worker fonctionne sur HTTPS et en local sur 127.0.0.1 ou localhost. Garder la même adresse et le même port pour retrouver les copies enregistrées. Une adresse locale de l’ordinateur ne permet pas l’installation sur un téléphone distant.

1. Ouvrir le site avec une connexion et attendre le message en bas de page.
2. Choisir « Garder hors connexion » sous une vidéo disponible. Attendre la confirmation.
3. Couper la connexion puis recharger la page. Tester la recherche, la carte, une fiche et la lecture de la vidéo choisie. Les liens externes nécessitent Internet.
4. Utiliser « Retirer de cet appareil » pour effacer la copie du navigateur. Les fichiers téléchargés séparément restent dans le dossier de téléchargement.

Avant chaque publication, actualiser la version de SHELL dans sw.js et la liste FILES si nécessaire. Fermer les anciens onglets pour laisser la nouvelle version prendre la main. Le cache des vidéos est séparé du cache de l’interface. Utiliser de nouveaux noms de fichiers si le contenu d’une vidéo change.

Tests avec Node.js 20 ou plus récent : `node --test tests/site.test.cjs tests/hors-ligne.test.cjs`.
