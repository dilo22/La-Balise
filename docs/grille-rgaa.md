# Grille de vérification RGAA 4.1.2 : La Balise

**Ce document n'est pas un audit de conformité.** Il dit, critère par critère, ce que l'équipe a contrôlé en décembre 2026 et ce qui reste à faire vérifier par une personne qualifiée. Le site est déclaré **non conforme** tant qu'un audit complet n'a pas été réalisé.

Version de référence : RGAA 4.1.2, la version officielle en vigueur (le RGAA 5 est en cours de rédaction). Les intitulés ci-dessous sont abrégés : seul le texte officiel sur accessibilite.numerique.gouv.fr fait foi.

## Contrôles de la version « Méditerranée »

Dans Chrome, axe-core a contrôlé 37 pages à 390 et 1 440 px de large et cinq pages supplémentaires dans chacun des modes clair et contraste renforcé. Aucun défaut signalé sur ces 84 affichages. Les parcours simulés couvrent aussi la recherche, les filtres, le retour du focus et la mise en évidence de la commune depuis la liste. Le déplacement de la carte au clavier reste à traiter. Ces essais ne constituent pas un audit RGAA.

## Contrôles de l’interface « Phare de nuit »

Dans Chrome, axe-core a contrôlé 24 affichages à 360 et 1 280 px, dont la fenêtre Accessibilité, la recherche et le thème clair. Aucun défaut signalé sur cet échantillon. Des simulations ont aussi couvert le retour au clavier, les filtres, la lecture et le rechargement hors connexion. Il reste à examiner le site avec des lecteurs d’écran et sur de vrais téléphones avec les publics concernés.

## Ce qui a été contrôlé

- Échantillon : accueil, une rubrique (« Prendre le bus »), deux fiches avec vidéo (« Comment consulter les horaires ? », « Comment reconnaître un faux SMS bancaire ? »), une fiche rubrique santé, la liste des tutoriels, « Être aidé », une commune (Toulon), les quatre pages d'information, la page introuvable. Les autres fiches sont construites avec le même code et testées automatiquement.
- Outils : axe-core 4 (règles WCAG 2.0, 2.1, 2.2 A et AA, et bonnes pratiques) dans Chrome, à 360 px et 1 280 px de large ; Lighthouse ; html-validate ; tests Node.js (`tests/`) ; parcours automatisés dans Chrome (clavier, recherche, vidéo, hors connexion).
- À la main : lecture des captures d'écran, réglages d'affichage (texte à 200 %, espacement, police dys, contraste renforcé) à 320 et 360 px de large.
- **Non fait** : aucun test avec un lecteur d'écran (NVDA, JAWS, VoiceOver, TalkBack), aucun test avec des personnes handicapées, aucun test sur un vrai téléphone ancien.

## Légende

- **Validé (contrôle interne)** : contrôlé par l'équipe avec les outils ci-dessus. À confirmer par l'audit.
- **Non conforme** : un défaut est connu.
- **NA** : non applicable, le site ne contient pas ce type de contenu.
- **À vérifier** : demande un contrôle humain ou un outil que nous n'avons pas utilisé.

## Synthèse

| Statut | Nombre de critères |
| --- | --- |
| Validé (contrôle interne) | 59 |
| Non conforme | 2 |
| NA | 29 |
| À vérifier | 16 |
| **Total** | **106** |

## 1. Images

| Critère | Intitulé abrégé | Statut | Remarque |
| --- | --- | --- | --- |
| 1.1 | Image porteuse d'information avec alternative | Validé (contrôle interne) | Captures des étapes : `alt` descriptif. Carte : `role="img"` et `aria-label`. axe : aucune image sans alternative. |
| 1.2 | Image de décoration ignorée | Validé (contrôle interne) | Pictos SVG en `aria-hidden="true"` ; logo de l'en-tête en `alt=""`, à côté du texte « La Balise ». |
| 1.3 | Alternative pertinente | À vérifier | Les 28 textes des captures ont été écrits en regardant les images ; à relire par l'auditeur. |
| 1.4 | CAPTCHA ou image-test | NA | Aucun CAPTCHA. |
| 1.5 | Accès alternatif au CAPTCHA | NA | Aucun CAPTCHA. |
| 1.6 | Description détaillée si nécessaire | Validé (contrôle interne) | Chaque capture illustre une étape dont le texte la décrit. La carte est doublée par la liste des communes. |
| 1.7 | Description détaillée pertinente | À vérifier | Lien entre chaque capture et son étape à relire. |
| 1.8 | Image texte remplacée par du texte stylé | À vérifier | Les captures montrent des écrans de téléphone avec du texte ; l'information est donnée en texte dans l'étape. À qualifier par l'auditeur. |
| 1.9 | Légende reliée à l'image | Validé (contrôle interne) | `figure` et `figcaption` « Image tirée de la vidéo ». |

## 2. Cadres

| Critère | Intitulé abrégé | Statut | Remarque |
| --- | --- | --- | --- |
| 2.1 | Cadre avec titre | NA | Aucun `iframe`. |
| 2.2 | Titre de cadre pertinent | NA | Aucun `iframe`. |

## 3. Couleurs

| Critère | Intitulé abrégé | Statut | Remarque |
| --- | --- | --- | --- |
| 3.1 | Information pas donnée que par la couleur | Validé (contrôle interne) | Liens soulignés ; page en cours du menu signalée par `aria-current` et un trait sous le lien ; vitesse choisie : coche et `aria-pressed`. |
| 3.2 | Contraste du texte suffisant | Validé (contrôle interne) | Toutes les paires de couleurs de la charte testées (4,5:1 au moins), en affichage normal et en contraste renforcé (`tests/site.test.cjs`). axe : aucun défaut. Le texte incrusté dans les vidéos existantes n'a pas été mesuré. |
| 3.3 | Contraste des composants d'interface | Validé (contrôle interne) | Contours des éléments à toucher à 3:1 au moins ; focus en Nuit sur blanc, blanc sur fond foncé. |

## 4. Multimédia

| Critère | Intitulé abrégé | Statut | Remarque |
| --- | --- | --- | --- |
| 4.1 | Transcription ou audiodescription | Validé (contrôle interne) | Chaque vidéo a « Lire le texte de la vidéo » (tiré des sous-titres) et les étapes écrites. |
| 4.2 | Transcription pertinente | À vérifier | Vérifier que le texte reprend aussi ce qui est montré à l'écran, pas seulement ce qui est dit. |
| 4.3 | Sous-titres synchronisés | Validé (contrôle interne) | Fichier `.vtt` pour chaque vidéo, affiché par défaut. |
| 4.4 | Sous-titres pertinents | À vérifier | Synchronisation et fidélité à contrôler vidéo par vidéo. |
| 4.5 | Audiodescription si nécessaire | Non conforme | Aucune audiodescription. À réévaluer : si la voix décrit déjà tout ce qui est montré, le critère peut devenir conforme. |
| 4.6 | Audiodescription pertinente | NA | Pas d'audiodescription pour l'instant. |
| 4.7 | Média identifiable | Validé (contrôle interne) | Titre « La vidéo » et nom accessible « Vidéo : » suivi du titre de la fiche. |
| 4.8 | Média non temporel avec alternative | Validé (contrôle interne) | La carte des communes a pour alternative la liste des communes, avec les mêmes informations. |
| 4.9 | Alternative pertinente | Validé (contrôle interne) | Liste et carte ouvrent les mêmes pages. |
| 4.10 | Son automatique contrôlable | NA | Aucun son ne démarre seul (pas de lecture automatique). |
| 4.11 | Média temporel contrôlable au clavier et au pointeur | Validé (contrôle interne) | Lecture, pause, recul de 10 s, sous-titres, son, plein écran, vitesse : de vrais boutons, testés dans Chrome. Les commandes natives restent disponibles. |
| 4.12 | Média non temporel contrôlable au clavier | Non conforme | La carte se déplace au doigt ou à la souris seulement ; les communes de la carte ne sont pas atteignables au clavier. La liste des communes donne le même service. |
| 4.13 | Média compatible avec les technologies d'assistance | À vérifier | Pas de test avec un lecteur d'écran. |

## 5. Tableaux

| Critère | Intitulé abrégé | Statut | Remarque |
| --- | --- | --- | --- |
| 5.1 à 5.8 | Tableaux de données et de mise en forme | NA | Aucun tableau dans le site (les horaires sont des listes). 8 critères. |

## 6. Liens

| Critère | Intitulé abrégé | Statut | Remarque |
| --- | --- | --- | --- |
| 6.1 | Lien explicite | Validé (contrôle interne) | Liens vers d'autres sites : nom, adresse du site, « site externe, nouvel onglet » pour les lecteurs d'écran. « Voir l'adresse sur un plan » complété par le nom du lieu (texte caché). |
| 6.2 | Lien avec intitulé | Validé (contrôle interne) | axe : aucun lien sans nom. |

## 7. Scripts

| Critère | Intitulé abrégé | Statut | Remarque |
| --- | --- | --- | --- |
| 7.1 | Script compatible avec les technologies d'assistance | À vérifier | `aria-expanded`, `aria-pressed`, `aria-current` en place ; restitution réelle non testée. |
| 7.2 | Alternative au script pertinente | NA | Le site a besoin de JavaScript ; sans lui, un message explique quoi faire. Pas d'alternative proposée. |
| 7.3 | Script contrôlable au clavier et au pointeur | Validé (contrôle interne) | Tous les boutons sont natifs. Seul le déplacement de la carte est au pointeur (voir 4.12). |
| 7.4 | Changement de contexte annoncé | Validé (contrôle interne) | Les réglages d'affichage s'appliquent tout de suite, ce qui est écrit au-dessus (« Les réglages s’appliquent immédiatement »). Les liens vers d'autres sites annoncent le nouvel onglet avant le clic. |
| 7.5 | Messages de statut restitués | À vérifier | Zones `role="status"` (résultats de recherche, état de la vidéo, réseau, effacement). Restitution non testée avec un lecteur d'écran. |

## 8. Éléments obligatoires

| Critère | Intitulé abrégé | Statut | Remarque |
| --- | --- | --- | --- |
| 8.1 | Type de document | Validé (contrôle interne) | `<!DOCTYPE html>`. |
| 8.2 | Code source valide | À vérifier | html-validate : aucune erreur de structure (seulement des remarques de style d'écriture). Le validateur du W3C n'a pas été utilisé. |
| 8.3 | Langue par défaut | Validé (contrôle interne) | `lang="fr"`. |
| 8.4 | Code de langue pertinent | Validé (contrôle interne) | Français. |
| 8.5 | Titre de page | Validé (contrôle interne) | Changé à chaque page. |
| 8.6 | Titre de page pertinent | Validé (contrôle interne) | Le titre de la page, suivi de « La Balise ». |
| 8.7 | Changement de langue indiqué | Validé (contrôle interne) | Aucun passage en langue étrangère repéré (les noms de services comme « Doctolib » sont des noms propres). |
| 8.8 | Code de langue du changement valide | NA | Pas de changement de langue. |
| 8.9 | Balises pas utilisées pour la présentation | Validé (contrôle interne) | Titres, listes et sections utilisés pour leur sens. |
| 8.10 | Changement du sens de lecture | NA | Aucun texte écrit de droite à gauche. |

## 9. Structuration de l'information

| Critère | Intitulé abrégé | Statut | Remarque |
| --- | --- | --- | --- |
| 9.1 | Titres | Validé (contrôle interne) | Un seul `h1` par page, vérifié par les tests sur toutes les pages ; niveaux sans saut (axe). |
| 9.2 | Structure du document | Validé (contrôle interne) | `header`, `nav`, `main`, `footer`. |
| 9.3 | Listes | Validé (contrôle interne) | Étapes en liste numérotée, besoins et lieux en listes. |
| 9.4 | Citations | NA | Aucune citation. |

## 10. Présentation de l'information

| Critère | Intitulé abrégé | Statut | Remarque |
| --- | --- | --- | --- |
| 10.1 | Feuilles de styles | Validé (contrôle interne) | Une seule feuille, `css/site.css`. |
| 10.2 | Contenu présent sans styles | Validé (contrôle interne) | Aucun contenu ajouté par CSS, sauf la coche décorative des listes. |
| 10.3 | Contenu compréhensible sans styles | À vérifier | À contrôler en désactivant les styles (les pictos SVG s'affichent alors en grand). |
| 10.4 | Texte lisible à 200 % | Validé (contrôle interne) | Réglage « La plus grande » (200 %) sans perte ni défilement de côté, à 320 et 360 px. |
| 10.5 | Couleurs de fond et de texte déclarées ensemble | Validé (contrôle interne) | Toujours déclarées ensemble ; mode « couleurs forcées » du système pris en compte. |
| 10.6 | Liens visibles dans le texte | Validé (contrôle interne) | Liens soulignés. |
| 10.7 | Focus visible | Validé (contrôle interne) | Contour épais de 3 px sur tous les éléments, adapté aux fonds foncés. |
| 10.8 | Contenus cachés ignorés à bon escient | Validé (contrôle interne) | Attribut `hidden` ; textes réservés aux lecteurs d'écran volontaires. |
| 10.9 | Information pas donnée que par la forme, la taille ou la position | Validé (contrôle interne) | Les consignes nomment les éléments (« dans « Le site officiel » »), sans « en haut à droite ». |
| 10.10 | Idem, mise en œuvre pertinente | Validé (contrôle interne) | Voir 10.9. |
| 10.11 | Pas de double défilement à 320 px de large ou 256 px de haut | À vérifier | 320 px de large : vérifié, aucun défilement de côté. 256 px de haut : non testé. |
| 10.12 | Espacement du texte modifiable | Validé (contrôle interne) | Le réglage « Plus d'espace » applique les valeurs du critère (lettres 0,12, mots 0,16, lignes 1,5 et plus, paragraphes 2) : aucune perte, aucun débordement. |
| 10.13 | Contenu au survol ou au focus contrôlable | NA | Aucune infobulle ni contenu qui apparaît au survol. |
| 10.14 | Contenu ajouté en CSS atteignable | Validé (contrôle interne) | Le lien « Aller au contenu » apparaît au clavier. |

## 11. Formulaires

| Critère | Intitulé abrégé | Statut | Remarque |
| --- | --- | --- | --- |
| 11.1 | Champ avec étiquette | Validé (contrôle interne) | Les recherches portent les libellés « Rechercher un tutoriel ou un lieu d’aide » et « Rechercher un tutoriel ». Les réglages comportent des libellés associés aux boutons radio et aux cases à cocher. |
| 11.2 | Étiquette pertinente | Validé (contrôle interne) | |
| 11.3 | Étiquettes cohérentes | Validé (contrôle interne) | Le libellé est identique sur l’accueil et dans le catalogue. |
| 11.4 | Étiquette accolée au champ | Validé (contrôle interne) | |
| 11.5 | Champs de même nature regroupés | Validé (contrôle interne) | Réglages en `fieldset`. |
| 11.6 | Regroupement avec légende | Validé (contrôle interne) | `legend` pour chaque réglage. |
| 11.7 | Légende pertinente | Validé (contrôle interne) | « Taille du texte » et « Apparence ». |
| 11.8 | Listes de choix regroupées | NA | Un seul groupe homogène de sujets dans le filtre du catalogue. |
| 11.9 | Intitulé de bouton pertinent | Validé (contrôle interne) | « Chercher », « Fermer les réglages ». |
| 11.10 | Contrôle de saisie | À vérifier | Le bouton Chercher de l’accueil demande au moins deux lettres. |
| 11.11 | Aide à la correction des erreurs | À vérifier | Une recherche trop courte est signalée. Si aucun résultat ne correspond, des exemples et une aide humaine sont proposés. |
| 11.12 | Données modifiables ou récupérables | NA | Aucun formulaire n'envoie de données. |
| 11.13 | Finalité du champ (remplissage automatique) | NA | Aucun champ sur la personne. |

## 12. Navigation

| Critère | Intitulé abrégé | Statut | Remarque |
| --- | --- | --- | --- |
| 12.1 | Deux systèmes de navigation | Validé (contrôle interne) | Menu principal et recherche, plus les liens du bas de page. |
| 12.2 | Menu toujours à la même place | Validé (contrôle interne) | |
| 12.3 | Plan du site pertinent | NA | Pas de plan du site (deux systèmes de navigation sont présents). |
| 12.4 | Plan du site atteignable de la même façon | NA | Pas de plan du site. |
| 12.5 | Moteur de recherche atteignable de la même façon | À vérifier | La recherche est sur l'accueil, atteint par « Accueil » dans le menu de chaque page. À qualifier par l'auditeur. |
| 12.6 | Zones de regroupement atteignables ou évitables | Validé (contrôle interne) | Repères `header`, `nav`, `main`, `footer` et lien d'évitement. |
| 12.7 | Lien d'évitement | Validé (contrôle interne) | « Aller au contenu », premier arrêt au clavier (testé). |
| 12.8 | Ordre de tabulation cohérent | Validé (contrôle interne) | Aucun `tabindex` positif. Sur mobile, la navigation précède le bouton Accessibilité au clavier, à vérifier en situation réelle. |
| 12.9 | Pas de piège au clavier | Validé (contrôle interne) | Le panneau Accessibilité se ferme avec Échap et rend le focus au bouton (testé). |
| 12.10 | Raccourcis à une touche contrôlables | NA | Aucun raccourci clavier. |
| 12.11 | Contenus additionnels atteignables au clavier | Validé (contrôle interne) | Réglages, « Lire le texte de la vidéo », « Changer de commune » : boutons et `details` natifs. |

## 13. Consultation

| Critère | Intitulé abrégé | Statut | Remarque |
| --- | --- | --- | --- |
| 13.1 | Limites de temps contrôlables | NA | Aucune limite de temps. |
| 13.2 | Pas de nouvelle fenêtre sans action | Validé (contrôle interne) | Un nouvel onglet ne s'ouvre qu'au clic sur un lien vers un autre site, annoncé avant. |
| 13.3 | Document bureautique accessible | NA | Aucun document bureautique (la vidéo téléchargeable n'en est pas un). |
| 13.4 | Version accessible équivalente | NA | Idem. |
| 13.5 | Contenu cryptique avec alternative | Validé (contrôle interne) | L’icône du bouton « Accessibilité » est décorative et masquée aux lecteurs d’écran. Aucun émoji. |
| 13.6 | Alternative pertinente | Validé (contrôle interne) | Idem. |
| 13.7 | Pas de flash | À vérifier | Aucun dans l'interface ; les vidéos n'ont pas été analysées image par image. |
| 13.8 | Contenu en mouvement contrôlable | Validé (contrôle interne) | Le faisceau s’éclaire brièvement à la prise de focus. Le réglage « Réduire les animations » et la préférence système désactivent cet effet. Les vidéos démarrent à la demande. |
| 13.9 | Consultable dans les deux orientations | À vérifier | Aucun blocage d'orientation dans le code ; mode paysage non testé sur téléphone. |
| 13.10 | Geste complexe avec alternative simple | Validé (contrôle interne) | Glisser ou pincer la carte : boutons « Recentrer », « Voir les 12 communes » et liste des communes. |
| 13.11 | Action au pointeur annulable | Validé (contrôle interne) | Les actions se font au relâchement (clic), y compris sur la carte. |
| 13.12 | Mouvement de l'appareil avec alternative | NA | Aucune fonction liée au mouvement. |

## Avant de demander l'audit

1. Corriger ou documenter les deux non-conformités : audiodescription (4.5) ou preuve que la voix décrit tout ; carte au clavier (4.12), par exemple des zones de commune atteignables au clavier.
2. Tester avec NVDA et Firefox, VoiceOver sur iPhone, TalkBack sur Android.
3. Faire relire les textes alternatifs, les sous-titres et les transcriptions.
4. Ajouter un moyen de contact dans la page Accessibilité (obligatoire pour la déclaration).
5. Publier ensuite la déclaration d'accessibilité avec le résultat de l'audit et la date.
