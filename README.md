# La Balise

Plateforme simple et accessible pour accompagner les habitants dans le numérique.
Site statique (HTML, CSS, JavaScript) publié gratuitement avec GitHub Pages.

## Structure

```
index.html        Page d'accueil
css/style.css     Styles
js/main.js        Affichage des pages
js/tutos.js       Textes des tutoriels (à modifier ici)
js/recherche.js   Recherche par mots, sur l'appareil
js/lieux.js       Lieux d'aide par commune (à modifier ici)
js/carte.js       Dessin de la carte (sans service extérieur)
js/contours.js    Contours des communes (IGN, licence ouverte)
js/reglages.js    Réglages d'affichage (taille, lecture, couleurs, contraste)
videos/           Vidéos des tutoriels
subs/             Sous-titres (.vtt)
fonts/            Polices
.github/workflows/pages.yml   Déploiement automatique
```

## Tester en local

Ouvre `index.html` dans ton navigateur, ou lance un petit serveur
(nécessaire pour le service worker) :

```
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

GitHub refuse les fichiers de plus de 100 Mo. Compresse les vidéos (MP4 H.264)
avant de les ajouter, ou utilise Git LFS.
