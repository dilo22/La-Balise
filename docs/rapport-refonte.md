# Refonte de La Balise : rapport

Décembre 2026. Branche Git `refonte-2026`. Ce rapport décrit l'état du site avant et après la refonte, les choix faits, les tests réalisés et ce qui reste à faire avant la mise en service publique.

## En bref

- Le site garde son nom, le **logo officiel**, les **couleurs de la charte ON**, ses **7 vidéos** intactes, ses **13 tutoriels** et ses scénarios. Il reste gratuit, sans compte, sans cookie, publié par GitHub Pages sur labalise.info.
- L'accueil part des besoins (« Je veux… Prendre le bus, Me soigner, Toucher mes aides… ») ; chaque fiche montre la vidéo, le site officiel juste avant les étapes, les étapes illustrées par des images tirées de la vidéo, et toujours une aide humaine.
- Nouveau : texte des vidéos à lire, images des étapes, vitesse de lecture, vidéo gardée sur l'appareil avec son poids réel, recherche qui comprend les mots de tous les jours, page introuvable, déclaration d'accessibilité, bouton « Effacer ».
- Contrôles techniques : 0 défaut axe-core sur 26 vues de page, Lighthouse mobile 98 à 99 en performance et 100 ailleurs, 20 tests automatiques et 23 vérifications de parcours dans Chrome, réussis.
- **Aucun test avec des habitants n'a encore eu lieu.** Le site est déclaré **non conforme** au RGAA tant qu'un audit n'est pas fait.

## Ce qui n'a pas changé

| Élément non négociable | Ce qui a été fait |
| --- | --- |
| Nom, logo officiel | Le logo de l'en-tête, l'icône d'onglet et les icônes d'installation viennent maintenant du **fichier officiel** fourni (avant : un logo redessiné). |
| Charte graphique | Nuit #14145E, Bleu TPM #1E22AA, Vert TPM #005C52, Menthe #D3EAE6, Lavande #DADBF5, Blanc. Police unique Public Sans. Pictos au trait, angles arrondis. Le vert lime, noté « hors charte, à valider » dans le dossier (p. 33), n'apparaît plus que dans le logo. |
| Vidéos existantes | Aucune vidéo modifiée, remplacée ou supprimée. Les images d'attente et les captures sont extraites des vidéos. |
| Scénarios des tutoriels | Textes repris tels quels. Aucune erreur avérée trouvée (montants, délais et numéros cohérents avec les sources citées). Deux corrections demandées par le dossier lui-même : phrase sur les mots de passe, numérotation des tutoriels retirée. |
| Gratuité, sans inscription, indépendance | Aucun compte, aucun formulaire qui envoie des données, aucun service extérieur. |
| Hébergement | GitHub Pages, même workflow, même domaine. Aucun changement DNS, aucun historique Git effacé. |

## Audit avant et après

Gravité : **bloquant** (empêche d'aller au bout), **majeur** (gêne forte ou risque), **mineur** (confort).

### Parcours et contenus

| Problème constaté avant | Gravité | Après |
| --- | --- | --- |
| L'étape 1 renvoie à « Le site officiel », mais le lien était en bas de page, après toutes les étapes. | Majeur | Le cadre « Le site officiel » est placé juste avant les étapes, sur téléphone comme sur ordinateur. |
| La tuile « Acheter sans arnaque » menait à un tutoriel sur les faux SMS. | Majeur | Besoin renommé « Éviter les arnaques ». Les 7 besoins de l'accueil disent ce qu'on y trouve. |
| Une rubrique « Papiers, CAF et santé » mélangeait trois besoins. | Mineur | Séparée en « Me soigner », « Toucher mes aides », « Envoyer un document ». |
| Pages « Ma ville » et « Être aidé » en double pour chaque commune (24 pages). | Mineur | Une page par commune : France Services, CCAS et mairie ensemble. Les anciennes adresses redirigent. |
| Tutoriels numérotés (« 1 sur 3 ») : ils suggèrent un ordre imposé. | Mineur | Numérotation retirée, consigne « Vous pouvez commencer par celle que vous voulez ». |
| « Vos mots de passe, sans les montrer » : formulation ambiguë. | Majeur | « De quoi accéder à vos comptes. Ne communiquez jamais vos mots de passe. » |
| Une adresse inconnue affichait l'accueil sans explication. | Mineur | Page « Nous n'avons pas trouvé cette page », avec trois issues. |
| « impôts », « carte grise », « retraite » : aucun résultat de recherche. | Majeur | Ces démarches sans tutoriel mènent à « Trouver de l'aide près de chez moi ». |
| Pas de déclaration d'accessibilité ni de page sur les données. | Majeur | Pages « Accessibilité : non conforme » et « Vos données » ajoutées. |

### Vidéos

| Problème constaté avant | Gravité | Après |
| --- | --- | --- |
| Pas de texte de la vidéo à lire. | Majeur | « Lire le texte de la vidéo », découpé par étape, lisible aussi sans Internet. |
| Liens « MP4 » et « VTT » sans poids : jargon, et risque pour un forfait limité. | Majeur | « Télécharger le fichier vidéo (4,7 Mo) » et « Garder la vidéo sur cet appareil (4,7 Mo) », poids réel vérifié par les tests. |
| Image d'attente dessinée avec un logo recomposé. | Mineur | Écran titre extrait de chaque vidéo (15 à 21 Ko). |
| Commandes de lecture réduites aux commandes du navigateur. | Mineur | Grands boutons : lire, reculer de 10 s, sous-titres, son, plein écran, vitesse lente, normale ou rapide. |

### Interface et charte

| Problème constaté avant | Gravité | Après |
| --- | --- | --- |
| Boutons principaux en vert lime, hors charte. | Majeur | Bleu TPM ; Menthe et Lavande pour les besoins, comme la maquette mobile du dossier. |
| Logo recomposé dans l'en-tête et les icônes. | Majeur | Logo officiel. |
| Bouton « Installer » très visible. | Mineur | Déplacé dans « Utiliser La Balise sans Internet », affiché seulement si le navigateur le propose. |
| Sept feuilles de styles, palettes pour daltonisme peu utilisées. | Mineur | Une feuille de styles. Palettes retirées (voir décisions). |
| Décalage de la page au chargement (CLS 0,088). | Mineur | CLS 0,034 : liste « Je veux… » écrite dans la page publiée. |

### Accessibilité

axe-core ne trouvait déjà aucun défaut avant la refonte : l'ancien site était soigné. Les apports sont ailleurs :

| Point | Gravité | Après |
| --- | --- | --- |
| Texte à 200 % : l'en-tête occupait tout le premier écran. | Majeur | L'en-tête grandit moins vite ; le contenu se voit dès le premier écran. |
| Grand texte et grand espacement sur 320 px : risque de débordement. | Majeur | Vérifié sur 16 pages et 6 combinaisons de réglages : aucun défilement de côté. |
| Pas de déclaration d'accessibilité. | Majeur | Déclaration « non conforme » avec ce qui est vérifié, les limites, le recours au Défenseur des droits. |
| Captures d'écran sans alternative (il n'y en avait pas). | — | 28 captures, chacune avec un texte qui dit ce qu'elle montre. |

Détail critère par critère : [grille-rgaa.md](grille-rgaa.md).

### Vie privée, sécurité, technique

| Problème constaté avant | Gravité | Après |
| --- | --- | --- |
| Police pour la dyslexie (236 Ko) téléchargée par tous les visiteurs. | Majeur | Téléchargée seulement si la personne la choisit. |
| Fichiers du site téléchargés deux fois à la première visite (`cache: 'reload'`). | Mineur | `no-cache` : vérifiés, téléchargés une fois. |
| Pas de politique de sécurité du contenu. | Majeur | CSP stricte : aucun script, style, image ou police d'un autre site ; aucun envoi de formulaire. |
| Le site officiel ouvert voyait d'où venait la personne. | Mineur | `no-referrer` sur tout le site. |
| Pas de moyen d'effacer en une fois tout ce que le site garde sur l'appareil. | Majeur | Bouton « Effacer » dans « Vos données » : réglages et vidéos gardées. |

## Décisions et justifications

- **Le vert lime retiré de l'interface.** Le dossier le classe « hors charte, à valider ». Il reste dans le logo officiel, qui n'est pas modifié. À trancher avec la personne responsable de la charte.
- **Accueil par besoins, 7 entrées.** Les catégories d'administration (« démarches », « papiers ») demandent de savoir où se range une démarche. « Je veux… Prendre le bus » part de ce que la personne veut faire, comme la maquette du dossier. Une rubrique d'un seul tutoriel ouvre directement ce tutoriel.
- **Une page par commune.** Les habitants ne distinguent pas « ma mairie » et « être aidé » : une seule page, avec la mairie, les France Services et le CCAS, et la France Services la plus proche quand la commune n'en a pas.
- **Palettes pour daltonisme retirées, contraste renforcé gardé.** Les couleurs de la charte se distinguent par leur clarté, et aucune information n'est donnée par la seule couleur. Les palettes ajoutaient trois choix à comprendre sans bénéfice démontré.
- **Pas de recherche vocale.** La reconnaissance vocale des navigateurs (Chrome notamment) envoie la voix aux serveurs de Google : contraire à l'engagement « aucune donnée transmise ». La lecture à voix haute des étapes est gardée, seulement avec les voix installées sur l'appareil.
- **Pas de mode borne.** Le fichier CLAUDE.md le prévoyait, la mission ne le demande pas. Le bouton « Effacer » couvre une partie du besoin sur un appareil partagé. À décider après les premiers tests en lieu d'accueil.
- **Une seule page HTML, sans outil de construction.** Le site reste modifiable avec un éditeur de texte, sans dépendance à installer (Node.js sert seulement aux tests et à la préparation de la publication).
- **Mises en page selon la place réelle (`@container`).** Avec un très grand texte, la page repasse d'elle-même en une colonne. Les navigateurs anciens qui ne connaissent pas cette technique affichent la version téléphone, qui fonctionne partout.

## Fonctions ajoutées, modifiées, retirées

**Ajoutées** : texte des vidéos (lisible hors connexion) ; une capture par étape ; vitesse de lecture mémorisée ; reculer de 10 s ; « Garder la vidéo » avec le poids réel ; « Écouter les étapes » (voix de l'appareil) ; « Ça a marché ? » avec orientation vers une aide humaine ; recherche par synonymes et mots familiers, avec redirection vers l'aide humaine ; page introuvable ; pages « Accessibilité », « Vos données », « Utiliser La Balise sans Internet » ; bouton « Effacer » ; « Revenir à l'affichage normal » toujours visible quand un réglage est actif ; impression de la fiche ; proposition de recharger quand une nouvelle version est publiée.

**Modifiées** : accueil (besoins, recherche, aide humaine, « Comment ça marche ? ») ; fiches (ordre vidéo, préparer, site officiel, étapes) ; pages communes ; réglages d'affichage (taille jusqu'à 200 %, espacement, police dys, contraste) ; en-tête et menu (Accueil, Tutoriels, Être aidé) ; logo et icônes ; service worker ; script de publication ; tests.

**Retirées** : palettes pour daltonisme ; pages « Ma ville » en double ; liens « MP4 » et « VTT » ; numérotation des tutoriels ; logo recomposé et images SVG des vidéos ; six feuilles de styles (remplacées par une seule).

## Performance

Mesures Lighthouse, accueil, profil mobile, serveur local (les chiffres en ligne dépendront du réseau).

| Mesure | Avant | Après |
| --- | --- | --- |
| Performance | 96 | 98 à 99 |
| Accessibilité / Bonnes pratiques / SEO | 100 / 100 / 100 | 100 / 100 / 100 |
| Premier affichage (FCP) | 1,9 s | 1,7 s |
| Plus grand élément (LCP) | 1,9 s | 1,7 à 1,8 s |
| Décalage de mise en page (CLS) | 0,088 | 0,034 |
| Poids total de la première visite | 173 Ko | 218 Ko |

Les 45 Ko de plus sont surtout les sous-titres des 7 vidéos, enregistrés pour lire le texte des vidéos sans Internet. Les fichiers du site gardés sur l'appareil pèsent 224 Ko (26 fichiers, avant compression). Les vidéos (3,5 à 4,7 Mo) ne sont téléchargées que si la personne les lance ou les garde (`preload="none"`). Les captures (15 Ko chacune) se chargent quand on fait défiler la fiche.

## Vie privée

Vérifié dans Chrome sur les 13 pages de l'échantillon : **0 cookie, 0 requête vers un autre site, stockage vide** tant qu'aucun réglage n'est choisi.

- Ce que le site garde sur l'appareil : les réglages d'affichage et la vitesse de lecture (`localStorage`, clés `balise-…`), les fichiers du site pour la lecture hors connexion, les vidéos que la personne choisit de garder. Tout est effaçable avec le bouton « Effacer » de la page « Vos données ».
- La recherche et « Ça a marché ? » se passent sur l'appareil : rien n'est envoyé ni gardé.
- Hébergement : GitHub enregistre l'adresse IP des visiteurs pour la sécurité de son service. C'est écrit dans « Vos données ». La Balise n'y a pas accès.
- Polices, icônes et images hébergées sur le site. Aucune mesure d'audience, aucune publicité, aucun outil de suivi.
- Les tests automatiques vérifient qu'aucun fichier ne charge une ressource d'un autre site, ne pose de cookie ou n'utilise d'outil de mesure.

## Sécurité

- Politique de sécurité du contenu (CSP) stricte dans la page : scripts, styles, images, polices et vidéos du site seulement ; aucun script écrit dans la page ; aucun formulaire ne peut envoyer de données.
- Les textes des données et ce que tape la personne sont échappés avant l'affichage : ils ne peuvent pas devenir du code.
- Chaque lien vers un autre site : bouton distinct, adresse du site affichée, message « Vous allez quitter La Balise », `rel="noopener noreferrer"`. Jamais de lien raccourci.
- Le site ne demande jamais de mot de passe, de code ni de coordonnées bancaires, et le rappelle dans les fiches concernées. Il dit en bas de chaque page qu'il n'est pas un site de l'administration.
- Aucune bibliothèque extérieure dans le site. HTTPS imposé par GitHub Pages (redirection HTTP vérifiée).
- Limite : GitHub Pages ne permet pas d'interdire l'affichage du site dans le cadre d'un autre site (`frame-ancestors` ne fonctionne pas dans une balise `meta`).

## Tests

### Tests techniques (réalisés)

| Test | Outil | Résultat |
| --- | --- | --- |
| Contenus, liens internes, anciennes adresses, liens externes, vidéos (poids, sous-titres, captures), recherche (14 cas), contrastes de la charte, vie privée | `node --test tests/site.test.cjs` | 12 / 12 |
| Service worker, dossier publié complet, hors connexion, avance dans une vidéo gardée | `node --test tests/hors-ligne.test.cjs` | 8 / 8 |
| Accessibilité automatique, 13 pages × 2 largeurs | axe-core 4 | 0 défaut |
| Défilement de côté, cibles de moins de 44 px, requêtes extérieures, cookies | Chrome automatisé | aucun |
| Grand texte et espacement, 16 pages × 6 combinaisons, 320 et 360 px | Chrome automatisé | aucun débordement |
| Parcours : clavier, recherche avec faute, sans résultat, réglages, vidéo, vitesse, sous-titres, texte, « Ça a marché ? », vidéo gardée puis lue **sans Internet**, fiche sans Internet, « Effacer », anciennes adresses, page introuvable, erreurs JavaScript | Chrome automatisé | 23 / 23 |
| Performance et bonnes pratiques | Lighthouse | voir plus haut |
| Validité du code | html-validate | aucune erreur de structure |

Ces tests ont été faits dans Chrome sur ordinateur, en simulant un écran de téléphone. **Pas de test sur un vrai téléphone, ni sur Safari (iPhone), ni avec un lecteur d'écran.**

### Simulations de parcours (réalisées par l'équipe, pas par les personnes)

Parcourus sur le site en se mettant à la place des profils du dossier. Ce ne sont pas des tests utilisateurs : ils montrent qu'un chemin existe, pas qu'il est compris.

| Profil (dossier) | Tâche | Chemin | Touchers | Point de vigilance |
| --- | --- | --- | --- | --- |
| Odette, 72 ans, La Garde | Voir l'heure du prochain bus | Je veux… Prendre le bus › Comment consulter les horaires ? | 2 | Agrandir le texte : « Aa Affichage » en haut, 2 touchers. Le mot « Affichage » sera-t-il compris ? |
| Karim, 54 ans, Toulon, demandeur d'emploi | S'inscrire à France Travail | Je veux… Trouver un travail (ouvre directement la fiche) | 1 | Pour une aide : « Être aidé › Toulon › Appeler », 3 touchers. |
| Nadia, 37 ans, forfait épuisé vers le 18 | Envoyer un justificatif | Je veux… Envoyer un document › Comment scanner un document avec mon téléphone ? | 2 | Rien n'est téléchargé avant « Lire la vidéo » ; poids affiché ; étapes et captures lisibles sans la vidéo. |
| Lucas, 20 ans | Trouver son numéro NEPH | Chercher « neph » › 1 réponse | 1 + saisie | — |
| Michel, 63 ans, lecture difficile | Suivre une fiche | « Aa Affichage » › Plus d'espace, lettres dys ; vidéo en vitesse lente ; « Écouter les étapes » | — | « Écouter » n'apparaît que si le téléphone a une voix française installée. |
| Thomas, 38 ans, inquiet pour ses données | Savoir ce que le site garde | Bas de page › Vos données | 1 | — |

### Tests avec des habitants (non réalisés)

Le dossier prévoit 20 tests avec des habitants et 80 % de tâches réussies pour les 5 tutoriels pilotes. Proposition de protocole, à faire valider par l'équipe :

1. Recruter via les France Services et les Escales, avec l'accord des personnes, sans recueillir de données personnelles au-delà du profil (âge approximatif, aisance avec le téléphone).
2. Sur le téléphone de la personne, cinq tâches : voir l'heure d'un bus ; trouver où se faire aider dans sa commune ; reconnaître un faux SMS ; agrandir le texte ; revenir à l'accueil.
3. Noter pour chaque tâche : réussie seule, réussie avec un indice, non réussie ; le moment du blocage ; les mots utilisés par la personne (pour enrichir la recherche).
4. Corriger ce qui bloque avant d'ajouter quoi que ce soit.

## Limites connues et points à valider

**À valider par l'équipe ou les partenaires**

- Éditeur du site (« Elen Poudoulec Communication, pour l'agence Com'Osé », repris de l'ancien site) et moyen de contact : à confirmer et à compléter dans « Qui sommes-nous ? » et « Accessibilité » avant la mise en service publique.
- Textes des tutoriels : pas encore validés par la CAF, l'Assurance Maladie, France Travail, le réseau Mistral, etc.
- Lieux d'aide : relus dans l'annuaire officiel le 13 décembre 2026, à confirmer auprès des communes. Le CCAS de La Seyne-sur-Mer n'est pas dans l'annuaire. Les horaires de la France Services de La Seyne diffèrent selon les sources (la page invite à appeler).
- Dates et lieux des Escales : à ajouter (la page dit « seront annoncés ici »).
- Vert lime : hors charte selon le dossier, gardé seulement dans le logo.

**Limites techniques**

- Les étapes 1 et 2 de plusieurs vidéos montrent l'**ancienne** interface de La Balise. Le cadre s'appelle toujours « Le site officiel » et le bouton porte le même nom : la consigne reste juste, mais l'aspect diffère. À reprendre lors d'un prochain tournage.
- Pas d'audiodescription (RGAA 4.5) ; carte des communes non utilisable au clavier (RGAA 4.12), la liste des communes donne le même service.
- Liens à vérifier à la main : carqueiranne.fr et la-seyne.fr refusent les vérifications automatiques (403), les pages Mistral répondent 202.
- Lecture hors connexion : demande HTTPS et un navigateur récent ; testée dans Chrome seulement. Sur iPhone, Safari peut effacer les fichiers gardés après plusieurs semaines sans visite.
- `frame-ancestors` impossible sur GitHub Pages (voir Sécurité).
- Les mises en page à deux colonnes demandent un navigateur de 2023 ou plus récent ; les autres affichent la version téléphone.

## Publier la refonte

Le travail est sur la branche locale `refonte-2026`. Rien n'a été poussé sur GitHub ni publié.

1. Relire ce rapport et regarder le site en local : `python3 -m http.server 8000` dans le dossier, puis http://127.0.0.1:8000.
2. Pousser la branche, ouvrir une demande de fusion vers `main`. Le workflow lance les tests.
3. Fusionner : GitHub Pages publie sur labalise.info. Les visiteurs qui ont l'ancienne version voient « Afficher la nouvelle version de La Balise ».
4. Vérifier sur un vrai téléphone : accueil, une fiche avec vidéo, « Être aidé », mode avion après avoir gardé une vidéo.

Revenir en arrière : republier le commit précédent de `main` (rien n'est effacé dans l'historique).
