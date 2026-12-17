# Modifier les contenus de La Balise

Ce guide sert à la personne qui met à jour les tutoriels, les lieux d'aide et les pages d'information.
Il n'y a pas d'outil d'administration : on modifie des fichiers texte, puis on vérifie avec les tests.

## Avant de commencer

- Travaillez sur une branche, jamais directement sur `main` : tout ce qui arrive sur `main` est publié sur labalise.info.
- Pour voir le site sur votre ordinateur : dans le dossier du dépôt, lancez `python3 -m http.server 8000`, puis ouvrez http://127.0.0.1:8000.
- Après chaque modification, lancez les tests : `node --test tests/*.test.cjs`. Ils doivent tous être verts avant la publication.

## Où se trouve chaque texte

| Ce que vous voulez changer | Fichier |
| --- | --- |
| Un tutoriel (titre, étapes, lien officiel, encadré « attention ») | `data/tutos.js`, partie `TUTOS` |
| Les besoins de l'accueil (« Je veux… ») et leur ordre | `data/tutos.js`, partie `RUBRIQUES` |
| Une adresse, un téléphone, des horaires | `data/lieux.js` |
| « Qui sommes-nous ? », « Vos données », « Accessibilité », « Utiliser La Balise sans Internet » | `index.html`, dans les balises `<template id="modele-…">` |
| Le texte de l'accueil (question, recherche, aide humaine) | `index.html`, section `id="accueil"` |
| Les couleurs et la mise en page | `css/site.css` (une seule feuille de styles) |

## Couvertures et sélection de l’accueil

- Les trois liens « À découvrir » et leurs intitulés courts se trouvent dans `selection()` de `js/vues.js`. Le premier lien occupe la grande vignette. Utilisez les identifiants de fiches qui ont une vidéo. Le site calcule la durée affichée et le nombre d’étapes à partir des fiches.
- Les photos du phare et les couvertures ont été créées avec ImageGen. Chaque tutoriel a une photo différente dans `assets/photos/` au format WebP 704 × 396 px.
- Pour ajouter une couverture, indiquez son nom sans extension dans le champ `photo` de la fiche dans `data/tutos.js`. Sans ce champ, le site utilise le nom de la rubrique. Le script de publication copie les fichiers référencés.
- La scène d’entraide de l’accueil est une illustration générée avec ImageGen, enregistrée dans `assets/photos/entraide.webp` (900 × 600 px). Elle ne représente aucun lieu d’accueil identifié. Sa copie pour la publication est déclarée dans `scripts/preparer.cjs`.
- Le bouton de lecture dépend de la présence d’une vidéo. Les autres cartes portent la mention « Fiche écrite ».
- Les affiches vidéo d’origine en JPEG restent disponibles pour les copies hors connexion. Conservez-les avec les captures, les films et les sous-titres.

## Règles d'écriture

Ce sont les règles de la charte éditoriale du dossier de conception :

- Vouvoyer. Des phrases courtes. Un verbe d'action au début de chaque étape (« Touchez », « Écrivez »).
- Pas de jargon. Si un mot technique est indispensable, l'expliquer dans la même phrase.
- Rassurer sans infantiliser. Montrer l'erreur fréquente et comment s'en sortir.
- Ne jamais numéroter les tutoriels (« Tutoriel 1, 2, 3 ») : la personne commence par celui qu'elle veut.
- Ne jamais écrire de promesse absolue (« 100 % sûr », « garanti »).
- Les mots de passe : « Assurez-vous de pouvoir accéder à vos comptes. Ne communiquez jamais vos mots de passe. »
- Chaque fiche se termine par « Encore bloqué ? Venez à une Escale ou trouvez de l'aide sur La Balise. » (c'est automatique).
- Tournage et captures avec des comptes et des données **fictifs** uniquement.

## Modifier un tutoriel

Chaque fiche de `TUTOS` a la même forme. Exemple raccourci :

```js
"ticket-mistral": {
  rubrique: "se-deplacer",                       // le besoin où la fiche est rangée
  titre: "Comment acheter mon ticket de bus ?",  // la question, telle qu'une personne la pose
  resume: "Et le valider. Avec l'appli, ou sans l'appli",
  mots: "ticket, billet, payer le bus, M-Ticket", // les mots que les gens tapent dans « Chercher »
  video: null,                                    // pas encore de vidéo
  preparer: ["Votre téléphone chargé, avec Internet", "Votre carte bancaire"],
  etapes: [
    ["Ouvrez l'appli « Réseau Mistral »", "Créez votre compte, c'est gratuit."],
    ["Touchez « M-Tickets »", "Ce sont les tickets sur téléphone."]
  ],
  attention: { titre: "Validez dès que vous montez", texte: ["Un ticket acheté mais pas validé ne compte pas."] },
  autrement: { titre: "Acheter sans l'appli", liste: ["Dans le bus, en espèces."] }, // facultatif
  officiel: { nom: "Voir où acheter un ticket", adresse: "reseaumistral.com", url: "https://www.reseaumistral.com/ou-acheter" },
  voir: ["appli-mistral"],                        // fiches proposées en bas de page
  relu: "13 décembre 2026"                        // date de la dernière vérification sur le site officiel
},
```

Points d'attention :

- **Mettez à jour `relu`** chaque fois que vous vérifiez la fiche sur le site officiel.
- **`mots`** : ajoutez les mots que les habitants utilisent vraiment, y compris familiers ou mal écrits (« la sécu », « toubib », « papier CAF »). Les accents, les majuscules et les petites fautes sont déjà gérés.
- **Le cadre « Le site officiel »** est cité dans les étapes et montré dans les vidéos. Ne changez pas ce titre.
- **`officiel.url`** : uniquement le site de l'organisme (adresse en `https://`). Jamais de lien raccourci.
- **Ajouter une fiche** : ajoutez-la dans `TUTOS`, puis ajoutez sa clé dans la liste `tutos` de sa rubrique. Les tests refusent une fiche rangée nulle part.
- Les textes doivent être validés par les organismes cités avant la mise en ligne publique.

## Ajouter ou remplacer une vidéo

Les vidéos existantes ne sont jamais modifiées par le site. Pour une nouvelle vidéo `<id>` :

1. Déposez `assets/videos/<id>.mp4` (H.264, environ 500 kbit/s, moins de 100 Mo) et, si possible, `assets/videos/<id>.webm`.
2. Déposez les sous-titres `assets/subtitles/<id>.vtt`. Chaque étape commence par une phrase « Étape 1. », « Étape 2. »… La dernière phrase est « Encore bloqué ? Venez à une Escale ou trouvez de l'aide sur La Balise. »
3. Lancez `bash scripts/medias.sh` (il faut ffmpeg). Il fabrique l'image d'attente `assets/videos/<id>.jpg` et une capture par étape `assets/captures/<id>-<n>.jpg`, prise 3 secondes après « Étape n. ». Regardez les images : si une capture tombe mal, changez l'instant dans les sous-titres.
4. Dans la fiche, remplissez `video` : `{ mp4, webm, affiche, soustitres, duree, octets }`. `duree` est en secondes. `octets` est le poids exact du MP4 (`stat -c %s assets/videos/<id>.mp4`) : il est affiché aux personnes avant le téléchargement, et les tests vérifient qu'il est juste.
5. Remplissez `captures` : une phrase par image, qui dit ce qu'on y voit (« La liste « Ligne » est ouverte : on touche le numéro de son bus »).
6. Si le contenu d'une vidéo change, donnez-lui un nouveau nom de fichier : les téléphones qui ont gardé l'ancienne la reliraient sinon.

## Modifier un lieu d'aide

Dans `data/lieux.js` :

- `LIEUX` : les France Services et les CCAS. `MAIRIES` : une mairie par commune.
- Chaque lieu a `nom`, `adresse`, `tel`, `position` (latitude, longitude, pour la carte) et, si on les connaît, `horaires`. Sans horaires, la page invite à appeler.
- `COMMUNES` : pour chacune des 12 communes, les lieux à afficher, et `voisin` quand la commune n'a pas de France Services.
- **N'inventez rien.** Une adresse, un téléphone ou des horaires viennent de l'annuaire officiel (lannuaire.service-public.gouv.fr) ou de la commune. Mettez à jour `LIEUX_RELU`.
- Quand une commune a confirmé ses informations, ajoutez `confirme: true` au lieu.
- Aucun logo de partenaire sans accord écrit.

## Pages d'information

Elles sont écrites en HTML dans `index.html`, dans les balises `<template id="modele-a-propos">`, `modele-confidentialite`, `modele-accessibilite` et `modele-hors-ligne`. Gardez un seul titre `<h1>` par page.

- **Accessibilité** : le statut « non conforme » ne change qu'après un audit RGAA complet fait par une personne qualifiée. Le lien « Accessibilité : non conforme » du bas de page change alors aussi.
- **Vos données** : si vous ajoutez une fonction qui garde quelque chose sur l'appareil, décrivez-la ici, et vérifiez que le bouton « Effacer » l'efface (`js/main.js`, fonction `effacer`).
- **Contact** : à ajouter dans la page Accessibilité avant la mise en service publique.

## Publier

1. `node --test tests/*.test.cjs` : tout doit être vert.
2. Fusionnez la branche dans `main`. GitHub Actions relance les tests, prépare le dossier `dist` (`scripts/preparer.cjs`) et publie sur labalise.info.
3. Ouvrez le site sur un téléphone et vérifiez la page modifiée.

Le script de préparation ne publie que les fichiers déclarés. Un nouveau fichier JavaScript ou CSS doit être ajouté à la liste `FILES` de `sw.js`, sinon il ne sera pas publié (les tests le signalent).
