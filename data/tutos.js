// Contenu des tutoriels de La Balise. Aucun code d'affichage ici.
// Mode d'emploi complet : docs/guide-contenus.md
//
// RUBRIQUES : les besoins proposés sur l'accueil, sous « Je veux… », dans cet ordre.
//   titre  : la suite de « Je veux… », avec une majuscule (« Prendre le bus »)
//   detail : une ligne pour dire ce qu'on y trouve
//   icone  : un nom de dessin de js/icones.js
//   tutos  : les fiches, dans l'ordre d'affichage. Avec une seule fiche, l'accueil ouvre directement la fiche.
//
// TUTOS : une fiche par question.
//   titre, resume  : la question et une phrase qui dit à quoi elle sert
//   photo          : nom de couverture dans assets/photos, sans .webp (par défaut, celui de la rubrique)
//   mots           : autres mots que les gens peuvent écrire dans « Chercher » (« Sécu », « Pôle emploi »)
//   video          : null, ou les fichiers de la vidéo déjà tournée :
//                    { mp4, webm, affiche, soustitres, duree (en secondes), octets (poids réel du MP4) }
//                    Les tests vérifient que « octets » correspond au fichier.
//   captures       : facultatif. Le texte qui décrit chaque image assets/captures/<id>-<n>.jpg,
//                    une par étape, dans l'ordre. Images fabriquées par scripts/medias.sh.
//   preparer, etapes, attention, autrement : le contenu de la fiche
//   officiel       : le lien vers le site officiel (nom du bouton, adresse affichée, lien)
//   relu, source   : quand et où les informations ont été vérifiées
//   voir           : autres fiches proposées en bas de page
//
// Textes à faire valider par les organismes cités avant la mise en ligne publique.
// Quand une étape dit « Le lien est sur cette page, dans « Le site officiel » », c'est le titre
// du cadre qui contient le lien officiel : la vidéo le montre. Ne pas renommer ce cadre.
var RUBRIQUES = {
  "se-deplacer": {
    titre: "Prendre le bus",
    detail: "Mistral : l'appli, le ticket, les horaires",
    icone: "bus",
    tutos: ["horaires-mistral", "ticket-mistral", "appli-mistral"]
  },
  "sante": {
    titre: "Me soigner",
    detail: "Mon compte Ameli, un rendez-vous chez le médecin",
    icone: "sante",
    tutos: ["compte-ameli", "rdv-doctolib"]
  },
  "aides": {
    titre: "Toucher mes aides",
    detail: "Les aides possibles, la prime d'activité, la CAF",
    icone: "aides",
    tutos: ["aides-droits", "prime-activite", "declaration-caf"]
  },
  "emploi": {
    titre: "Trouver un travail",
    detail: "M'inscrire à France Travail",
    icone: "travail",
    tutos: ["inscription-france-travail"]
  },
  "documents": {
    titre: "Envoyer un document",
    detail: "Scanner un papier, alléger un fichier trop lourd",
    icone: "document",
    tutos: ["scanner-document", "reduire-pdf"]
  },
  "arnaques": {
    titre: "Éviter les arnaques",
    detail: "Reconnaître un faux SMS",
    icone: "bouclier",
    tutos: ["faux-sms"]
  },
  "permis": {
    titre: "Passer le permis",
    detail: "Obtenir mon numéro NEPH",
    icone: "voiture",
    tutos: ["numero-neph"]
  }
};

var TUTOS = {
  // ---------- Prendre le bus ----------

  "appli-mistral": {
    photo: "appli-mistral",
    rubrique: "se-deplacer",
    titre: "Comment installer l'appli Mistral ?",
    resume: "Pour préparer vos trajets sur votre téléphone",
    mots: "bus, application, appli, application bus, télécharger, installer, trajet, itinéraire, transport, réseau Mistral, bateau-bus, téléphone",
    video: null,
    preparer: [
      "Votre téléphone, avec Internet",
      "Une adresse e-mail, si vous voulez aussi acheter vos tickets"
    ],
    etapes: [
      ["Ouvrez le magasin d'applis", "Il s'appelle « Play Store » sur Android, et « App Store » sur iPhone."],
      ["Cherchez « Réseau Mistral »", "Écrivez ce nom dans la recherche."],
      ["Vérifiez le nom, puis installez", "Touchez « Installer » ou « Obtenir ». L'appli est gratuite."],
      ["Ouvrez l'appli", "Vous y trouvez les horaires, les trajets et les tickets. Enregistrez vos arrêts habituels pour les retrouver sans chercher."]
    ],
    attention: {
      titre: "Vous ne trouvez pas l'appli ?",
      texte: ["Passez par le site officiel reseaumistral.com. N'installez pas une appli à partir d'un lien reçu par SMS."]
    },
    officiel: { nom: "Ouvrir le site Mistral", adresse: "reseaumistral.com", url: "https://www.reseaumistral.com/mistral-vous/lapplication-mobile" },
    relu: "13 décembre 2026"
  },

  "ticket-mistral": {
    photo: "ticket-mistral",
    rubrique: "se-deplacer",
    titre: "Comment acheter mon ticket de bus ?",
    resume: "Et le valider. Avec l'appli, ou sans l'appli",
    mots: "ticket, billet, ticket de bus, payer le bus, titre de transport, M-Ticket, payer, valider, QR code, amende, contrôle, abonnement, tarif",
    video: null,
    preparer: [
      "L'appli « Réseau Mistral » installée",
      "Votre téléphone chargé, avec Internet",
      "Votre carte bancaire"
    ],
    etapes: [
      ["Ouvrez l'appli « Réseau Mistral »", "Créez votre compte, c'est gratuit. Ensuite, connectez-vous."],
      ["Touchez « M-Tickets »", "Ce sont les tickets sur téléphone. Choisissez celui qu'il vous faut."],
      ["Touchez « Acheter », puis « Payer »", "Vous payez avec votre carte bancaire."],
      ["Dans le bus, validez votre ticket", "Retournez dans « M-Tickets » et choisissez votre ticket. Avec l'appli, visez le QR code affiché dans le bus : c'est un carré noir et blanc. Si l'appareil photo ne marche pas, tapez les chiffres écrits dessous."]
    ],
    attention: {
      titre: "Validez dès que vous montez",
      texte: [
        "Un ticket acheté mais pas validé ne compte pas. L'amende peut aller jusqu'à 122 €. Validez à chaque montée.",
        "Sans Internet ou sans batterie, le ticket sur téléphone ne marche pas. Achetez alors un ticket à bord."
      ]
    },
    autrement: {
      titre: "Acheter sans l'appli",
      liste: [
        "Dans le bus : un ticket pour 1 voyage, en espèces seulement. Billets de 5 € ou 10 € maximum.",
        "Chez un commerçant qui vend les tickets Mistral.",
        "Dans un accueil Mistral. Demandez aussi les tarifs adaptés à votre situation."
      ]
    },
    officiel: { nom: "Voir où acheter un ticket", adresse: "reseaumistral.com", url: "https://www.reseaumistral.com/ou-acheter" },
    voir: ["appli-mistral"],
    relu: "13 décembre 2026"
  },

  "horaires-mistral": {
    rubrique: "se-deplacer",
    titre: "Comment consulter les horaires ?",
    resume: "Pour savoir quand passe le prochain bus",
    mots: "horaire, heure, prochain bus, passage, arrêt, ligne, direction, attendre, retard, bateau-bus",
    video: {
      mp4: "assets/videos/horaires-mistral.mp4",
      webm: "assets/videos/horaires-mistral.webm",
      affiche: "assets/videos/horaires-mistral.jpg",
      soustitres: "assets/subtitles/horaires-mistral.vtt",
      duree: 56,
      octets: 4674829
    },
    captures: [
      "Sur La Balise, le lien « Voir les prochains passages (reseaumistral.com) », dans le cadre « Le site officiel ».",
      "Sur le site Mistral, la case « Arrêt » de la recherche d'horaires.",
      "La liste « Ligne » est ouverte : on touche le numéro de son bus.",
      "Les prochains passages : la ligne 3 vers Mourillon passe à 10 h 17."
    ],
    preparer: [
      "Votre téléphone, avec Internet",
      "Le nom de votre arrêt",
      "Le numéro de votre bus"
    ],
    etapes: [
      ["Touchez « Voir les prochains passages »", "Le lien est sur cette page, dans « Le site officiel ». Vous n'avez rien à installer."],
      ["Écrivez le nom de votre arrêt", "Touchez la case « Arrêt », puis écrivez. Touchez ensuite le nom qui s'affiche."],
      ["Touchez « Ligne »", "Puis touchez le numéro de votre bus."],
      ["Cherchez où vous allez, et lisez l'heure", "À côté de l'heure, vous voyez le nom du bout de la ligne. Touchez « Info trafic » pour savoir s'il y a des travaux."]
    ],
    attention: {
      titre: "L'erreur fréquente : la mauvaise direction",
      texte: ["Le même arrêt existe souvent des deux côtés de la rue. Vérifiez la direction écrite à l'arrêt et à l'avant du bus."]
    },
    autrement: {
      titre: "Avec l'appli « Réseau Mistral »",
      liste: ["Touchez « Horaires ».", "Choisissez votre ligne, votre arrêt et la direction."]
    },
    officiel: { nom: "Voir les prochains passages", adresse: "reseaumistral.com", url: "https://www.reseaumistral.com/se-deplacer/prochains-passages" },
    voir: ["ticket-mistral", "appli-mistral"],
    relu: "15 décembre 2026"
  },

  // ---------- Me soigner ----------

  "compte-ameli": {
    rubrique: "sante",
    titre: "Comment créer mon compte Ameli ?",
    resume: "Pour suivre vos remboursements de santé",
    mots: "Ameli, Sécu, sécurité sociale, assurance maladie, carte Vitale, remboursement, rembourser, attestation, santé, médicaments, compte",
    video: {
      mp4: "assets/videos/compte-ameli.mp4",
      webm: "assets/videos/compte-ameli.webm",
      affiche: "assets/videos/compte-ameli.jpg",
      soustitres: "assets/subtitles/compte-ameli.vtt",
      duree: 61,
      octets: 4169565
    },
    captures: [
      "Dessin d'une carte Vitale.",
      "Sur La Balise, le lien « Ouvrir le site Ameli (assure.ameli.fr) », dans le cadre « Le site officiel ».",
      "Dessin simplifié d'un RIB et d'une carte Vitale : on y voit l'IBAN et le numéro de série.",
      "Dessin simplifié de la case « Mot de passe » et du bouton « Valider »."
    ],
    preparer: [
      "Votre carte Vitale",
      "Votre RIB, celui que l'Assurance Maladie connaît déjà",
      "Une adresse e-mail à vous, que personne d'autre n'utilise pour Ameli"
    ],
    etapes: [
      ["Prenez votre carte Vitale et votre RIB", "Il faut aussi une adresse e-mail à vous."],
      ["Touchez « Ouvrir le site Ameli »", "Le lien est sur cette page, dans « Le site officiel ». Puis touchez « Créez votre compte ». Écrivez votre nom, votre numéro de sécurité sociale, votre date de naissance et votre code postal."],
      ["Recopiez les numéros demandés", "Les 7 derniers chiffres de l'IBAN sont sur votre RIB. Le numéro de série est sur la carte Vitale : à droite de la photo, ou au dos s'il n'y a pas de photo."],
      ["Choisissez un mot de passe, puis ouvrez l'e-mail reçu", "Il faut une majuscule, une minuscule, et un chiffre ou un signe comme « ! ». Touchez ensuite le lien reçu pour activer votre compte. Vous avez 7 jours."]
    ],
    attention: {
      titre: "Ça ne marche pas ?",
      texte: [
        "Vous avez déménagé sans le dire à l'Assurance Maladie ? Essayez avec votre ancien code postal.",
        "Le numéro de la carte Vitale est illisible ? Appelez le 36 46. On vous donnera un code."
      ]
    },
    officiel: { nom: "Ouvrir le site Ameli", adresse: "assure.ameli.fr", url: "https://assure.ameli.fr" },
    voir: ["rdv-doctolib"],
    source: "sur ameli.fr",
    relu: "14 décembre 2026"
  },

  "rdv-doctolib": {
    photo: "rdv-doctolib",
    rubrique: "sante",
    titre: "Comment prendre un rendez-vous sur Doctolib ?",
    resume: "Pour voir un médecin, un dentiste ou un autre soignant",
    mots: "Doctolib, rendez-vous, rdv, médecin, docteur, toubib, généraliste, dentiste, kiné, santé, consultation, malade, soigner, soin",
    video: null,
    preparer: [
      "Votre téléphone, pour recevoir un code par SMS",
      "Une adresse e-mail",
      "Le nom du médecin, ou le type de soignant que vous cherchez"
    ],
    etapes: [
      ["Ouvrez doctolib.fr", "Ou installez l'appli gratuite « Doctolib »."],
      ["Créez votre compte", "Écrivez votre nom, votre date de naissance, votre téléphone et votre e-mail. Recopiez le code reçu."],
      ["Cherchez un soignant", "Écrivez son nom, ou « médecin généraliste » et votre ville."],
      ["Touchez « Prendre rendez-vous »", "Choisissez la raison de la visite, puis le jour et l'heure."],
      ["Touchez « Confirmer le rendez-vous »", "L'heure choisie est gardée 15 minutes. Sans confirmation, le rendez-vous n'est pas pris."]
    ],
    attention: {
      titre: "Vous ne pouvez pas venir ?",
      texte: ["Annulez dès que possible, dans la partie « Rendez-vous ». Une autre personne pourra prendre la place."]
    },
    autrement: {
      titre: "Sans Doctolib, c'est possible",
      liste: [
        "Appelez directement le cabinet. Tous les médecins ne sont pas sur Doctolib.",
        "En cas d'urgence, n'attendez pas un rendez-vous : appelez le 15 ou le 112."
      ]
    },
    officiel: { nom: "Ouvrir Doctolib", adresse: "doctolib.fr", url: "https://www.doctolib.fr" },
    voir: ["compte-ameli"],
    source: "dans l'aide de Doctolib",
    relu: "14 décembre 2026"
  },

  // ---------- Toucher mes aides ----------

  "aides-droits": {
    rubrique: "aides",
    titre: "Comment savoir à quelles aides j'ai droit ?",
    resume: "Un site officiel cherche pour vous",
    mots: "aides, aide financière, droits, mes droits, simulateur, simulation, allocation, APL, aide au logement, logement, loyer, RSA, argent, sous, fric, besoin d'argent",
    video: {
      mp4: "assets/videos/aides-droits.mp4",
      webm: "assets/videos/aides-droits.webm",
      affiche: "assets/videos/aides-droits.jpg",
      soustitres: "assets/subtitles/aides-droits.vtt",
      duree: 58,
      octets: 4564922
    },
    captures: [
      "Sur La Balise, le lien « Chercher mes aides (mesdroitssociaux.gouv.fr) », dans le cadre « Le site officiel ».",
      "Sur le site officiel, le cadre « Estimer plusieurs aides » : environ 15 minutes.",
      "Une page de questions : prénom, date de naissance, puis le bouton « Valider ».",
      "Le résultat : une aide au logement estimée, et le bouton « Faire la demande »."
    ],
    preparer: [
      "Votre dernier avis d'impôt",
      "Vos dernières fiches de paie, ou vos autres revenus",
      "Le montant de votre loyer et des aides déjà reçues"
    ],
    etapes: [
      ["Touchez « Chercher mes aides »", "Le lien est sur cette page, dans « Le site officiel »."],
      ["Touchez « Estimer plusieurs aides »", "C'est gratuit, et vous n'avez pas besoin de compte. Comptez environ 15 minutes."],
      ["Répondez aux questions", "On vous demande votre famille, votre logement, votre travail et vos revenus."],
      ["Lisez votre résultat", "Le site montre les aides nationales possibles. Il ne compte pas les aides de votre ville : demandez-les au CCAS."]
    ],
    attention: {
      titre: "Ce n'est pas encore une demande",
      texte: ["Le résultat est une estimation. Pour recevoir une aide, touchez « Faire la demande ». Une France Services peut vous aider à le faire."]
    },
    officiel: { nom: "Chercher mes aides", adresse: "mesdroitssociaux.gouv.fr", url: "https://www.mesdroitssociaux.gouv.fr/simulateurs" },
    voir: ["prime-activite", "declaration-caf"],
    relu: "15 décembre 2026"
  },

  "prime-activite": {
    photo: "prime-activite",
    rubrique: "aides",
    titre: "Comment faire une simulation de prime d'activité ?",
    resume: "Une aide pour les personnes qui travaillent avec un petit salaire",
    mots: "prime, prime d'activité, salaire, travail, revenus, simulation, CAF, argent",
    video: null,
    preparer: [
      "Vos fiches de paie des derniers mois",
      "Les revenus des autres personnes de votre foyer",
      "Vos autres aides : chômage, pension, logement"
    ],
    etapes: [
      ["Ouvrez caf.fr", "Touchez « Aides et démarches », puis « Mes démarches »."],
      ["Choisissez « Prime d'activité »", "Puis lancez la simulation. C'est un essai : il ne vous engage à rien."],
      ["Dites si vous êtes déjà à la CAF", "« Allocataire » veut dire que vous recevez déjà une aide de la CAF."],
      ["Remplissez votre situation", "Votre famille, votre travail, puis vos revenus. Sur la fiche de paie, prenez la ligne « montant net social »."],
      ["Lisez le résultat", "Si vous avez peut-être droit à la prime, un montant s'affiche. Vous pouvez alors faire la demande."]
    ],
    attention: {
      titre: "L'erreur fréquente : le mauvais montant",
      texte: [
        "Ne prenez pas la somme reçue sur votre compte. Prenez le « montant net social » écrit sur la fiche de paie.",
        "Le résultat est une estimation. Seule la demande compte."
      ]
    },
    officiel: { nom: "Faire la simulation", adresse: "caf.fr", url: "https://wwwd.caf.fr/wps/portal/caffr/simulateurpa/" },
    voir: ["declaration-caf", "aides-droits"],
    source: "dans les guides de la CAF",
    relu: "14 décembre 2026"
  },

  "declaration-caf": {
    photo: "declaration-caf",
    rubrique: "aides",
    titre: "Comment faire ma déclaration trimestrielle à la CAF ?",
    resume: "Tous les 3 mois, pour la prime d'activité ou le RSA",
    mots: "CAF, papier CAF, allocations, alloc, déclaration, trimestrielle, 3 mois, RSA, prime d'activité, revenus",
    video: null,
    preparer: [
      "Votre numéro d'allocataire et votre mot de passe CAF",
      "Vos fiches de paie et vos relevés d'aides",
      "Les revenus de votre conjoint, si vous êtes en couple"
    ],
    etapes: [
      ["Connectez-vous sur caf.fr", "Touchez « Mon Compte ». Vous pouvez aussi utiliser l'appli de la CAF."],
      ["Ouvrez votre déclaration", "Trimestrielle veut dire « tous les 3 mois ». La CAF vous prévient quand c'est le moment."],
      ["Vérifiez les montants déjà écrits", "La CAF a déjà rempli vos salaires et vos allocations. Comparez avec la ligne « montant net social » de vos papiers."],
      ["Corrigez ou ajoutez ce qui manque", "Un montant est faux ? Touchez « Vous constatez une erreur ? ». Ajoutez aussi vos autres revenus, comme une pension alimentaire."],
      ["Validez, puis gardez une preuve", "À la fin, téléchargez le résumé de votre déclaration."]
    ],
    attention: {
      titre: "Déclarez même si vous n'avez rien gagné",
      texte: [
        "Sans déclaration, l'aide peut s'arrêter.",
        "Les mois affichés ne sont pas les tout derniers, c'est normal. En mars, par exemple, on déclare novembre, décembre et janvier."
      ]
    },
    officiel: { nom: "Ouvrir le site de la CAF", adresse: "caf.fr", url: "https://www.caf.fr" },
    voir: ["prime-activite"],
    source: "dans les guides de la CAF et sur service-public.gouv.fr",
    relu: "14 décembre 2026"
  },

  // ---------- Trouver un travail ----------

  "inscription-france-travail": {
    rubrique: "emploi",
    titre: "Comment m'inscrire à France Travail ?",
    resume: "L'ancien Pôle emploi. C'est gratuit.",
    mots: "France Travail, Pôle emploi, chômage, chômeur, sans emploi, allocation chômage, emploi, travail, job, boulot, taf, inscription, demandeur d'emploi, CV",
    video: {
      mp4: "assets/videos/inscription-france-travail.mp4",
      webm: "assets/videos/inscription-france-travail.webm",
      affiche: "assets/videos/inscription-france-travail.jpg",
      soustitres: "assets/subtitles/inscription-france-travail.vtt",
      duree: 57,
      octets: 3723473
    },
    captures: [
      "Dessin d'une carte Vitale.",
      "Sur La Balise, le lien « Ouvrir France Travail (francetravail.fr) », dans le cadre « Le site officiel ».",
      "Dessin simplifié de la page « Votre identité » : nom, prénom, date de naissance.",
      "Dessin simplifié du résumé « Vos réponses » et du bouton « Valider »."
    ],
    preparer: [
      "Votre pièce d'identité, ou votre titre de séjour",
      "Votre numéro de sécurité sociale",
      "Un justificatif de domicile",
      "Une adresse e-mail",
      "Votre RIB",
      "Vos anciens contrats ou fiches de paie, et votre CV si vous en avez un"
    ],
    etapes: [
      ["Préparez votre carte Vitale et votre RIB", "Le CV et les fiches de paie peuvent attendre."],
      ["Touchez « Ouvrir France Travail »", "Le lien est sur cette page, dans « Le site officiel ». Puis touchez « S'inscrire / Se réinscrire »."],
      ["Répondez aux questions", "Votre identité et votre e-mail. Vos anciens emplois et votre RIB, pour l'argent du chômage. Puis le travail que vous cherchez."],
      ["Relisez tout, puis validez", "L'inscription compte seulement quand vous avez validé. Ensuite, on vous propose un rendez-vous."]
    ],
    attention: {
      titre: "Vous touchez le RSA ?",
      texte: [
        "Vous êtes peut-être déjà inscrit : c'est automatique pour le RSA et la Mission Locale. En cas de doute, appelez le 39 49.",
        "L'inscription est gratuite. Un site qui demande de payer est une arnaque."
      ]
    },
    autrement: {
      titre: "Sans Internet",
      liste: ["Appelez France Travail au 39 49.", "Ou allez dans une France Services : on vous aide à vous inscrire."]
    },
    officiel: { nom: "Ouvrir France Travail", adresse: "francetravail.fr", url: "https://www.francetravail.fr" },
    voir: ["scanner-document", "reduire-pdf"],
    source: "sur francetravail.fr et service-public.gouv.fr",
    relu: "15 décembre 2026"
  },

  // ---------- Envoyer un document ----------

  "scanner-document": {
    rubrique: "documents",
    titre: "Comment scanner un document avec mon téléphone ?",
    resume: "Pour envoyer un papier sans photocopieuse",
    mots: "scanner, scan, numériser, photocopie, copie, photo, prendre en photo, envoyer photo, document, papier, envoyer, pièce justificative, PDF",
    video: {
      mp4: "assets/videos/scanner-document.mp4",
      webm: "assets/videos/scanner-document.webm",
      affiche: "assets/videos/scanner-document.jpg",
      soustitres: "assets/subtitles/scanner-document.vtt",
      duree: 60,
      octets: 3534458
    },
    captures: [
      "Dessin d'un papier « Attestation » posé à plat.",
      "Dessin simplifié de l'appli « Google Drive ».",
      "Dessin simplifié : le papier est bien cadré dans l'écran.",
      "Dessin simplifié du papier scanné : tout se lit."
    ],
    preparer: ["Votre téléphone", "Le papier, posé à plat", "Un endroit bien éclairé"],
    etapes: [
      ["Posez le papier à plat", "Choisissez un endroit bien éclairé."],
      ["Ouvrez l'appli qui scanne", "Téléphone Android : ouvrez « Google Drive », puis touchez l'appareil photo, en bas à droite. iPhone : ouvrez « Fichiers », touchez les trois points, puis « Scanner des documents ». Ces applis sont gratuites."],
      ["Visez le papier", "Ne bougez plus : la photo se prend souvent toute seule. S'il y a plusieurs pages, ajoutez-les à la suite."],
      ["Vérifiez que tout se lit, puis enregistrez", "Ajustez les coins si besoin. Donnez un nom clair, comme « CV Dupont ». Si on vous demande le format, choisissez PDF : presque tous les sites l'acceptent."]
    ],
    attention: {
      titre: "Faites attention à vos papiers d'identité",
      texte: ["Envoyez-les seulement sur un site officiel. Ne les envoyez jamais à quelqu'un qui les demande par SMS."]
    },
    officiel: {
      titre: "L'aide officielle",
      nom: "Voir l'aide pour Android", adresse: "support.google.com", url: "https://support.google.com/drive/answer/3145835?hl=fr&co=GENIE.Platform%3DAndroid",
      autre: { nom: "Voir l'aide pour iPhone", adresse: "support.apple.com", url: "https://support.apple.com/fr-fr/108963" }
    },
    voir: ["reduire-pdf"],
    source: "dans l'aide de Google et d'Apple",
    relu: "15 décembre 2026"
  },

  "reduire-pdf": {
    photo: "reduire-pdf",
    rubrique: "documents",
    titre: "Comment réduire la taille d'un fichier PDF ?",
    resume: "Quand un site répond « fichier trop lourd »",
    mots: "PDF, fichier, trop lourd, trop gros, taille, compresser, réduire, alléger, envoyer, pièce jointe, refusé",
    video: null,
    preparer: ["Le document à envoyer", "La taille maximale demandée par le site. Par exemple : « 2 Mo »"],
    etapes: [
      ["Enlevez les pages inutiles", "Moins de pages, c'est un fichier plus léger. Gardez seulement ce qu'on vous demande."],
      ["Sur Android : scannez à nouveau", "Dans « Google Drive », scannez le papier, puis touchez « Filtrer » et choisissez les nuances de gris. Le fichier est souvent plus léger."],
      ["Sur iPhone : ouvrez le PDF dans « Aperçu »", "Touchez le bouton à côté du nom du fichier, puis « Exporter »."],
      ["Toujours sur iPhone : allégez", "Choisissez PDF, puis activez « Optimiser les images pour l'écran ». Enregistrez."],
      ["Ouvrez le nouveau fichier", "Vérifiez que tout se lit encore, puis envoyez-le."]
    ],
    attention: {
      titre: "Protégez vos papiers",
      texte: ["Des sites proposent de réduire un PDF. Votre document part alors chez eux. N'y mettez jamais une pièce d'identité, un RIB ou une fiche de paie."]
    },
    autrement: {
      titre: "Vous n'avez pas « Aperçu » ?",
      liste: ["Cette appli existe sur les iPhone récents.", "Sinon, scannez à nouveau le papier, avec moins de pages.", "Une France Services peut aussi vous aider."]
    },
    officiel: { titre: "L'aide officielle", nom: "Voir l'aide pour iPhone", adresse: "support.apple.com", url: "https://support.apple.com/fr-fr/guide/iphone/iph61c20afe1/ios" },
    voir: ["scanner-document"],
    source: "dans l'aide d'Apple et de Google",
    relu: "14 décembre 2026"
  },

  // ---------- Éviter les arnaques ----------

  "faux-sms": {
    rubrique: "arnaques",
    titre: "Comment reconnaître un faux SMS bancaire ?",
    resume: "Les signes à repérer et ce qu'il faut faire",
    mots: "arnaque, escroquerie, fraude, faux SMS, SMS bizarre, message bizarre, message suspect, louche, faux message, banque, carte bancaire, colis, phishing, hameçonnage, piratage, lien",
    video: {
      mp4: "assets/videos/faux-sms.mp4",
      webm: "assets/videos/faux-sms.webm",
      affiche: "assets/videos/faux-sms.jpg",
      soustitres: "assets/subtitles/faux-sms.vtt",
      duree: 67,
      octets: 4442385
    },
    captures: [
      "Exemple de faux SMS : « Un paiement suspect de 489 € a été détecté. Confirmez immédiatement votre identité… », suivi d'un lien.",
      "Le même faux SMS : il vous presse, il donne un lien et il veut vos informations.",
      "Dessin de l'appli « Ma banque ».",
      "Le faux SMS est transféré au numéro 33700."
    ],
    preparer: ["Le SMS reçu. Ne l'effacez pas tout de suite.", "Votre carte bancaire : le numéro de votre banque est souvent au dos"],
    etapes: [
      ["Ne touchez à rien", "Ne touchez pas le lien. Ne répondez pas. N'appelez pas le numéro écrit dans le SMS : il peut être celui de l'escroc."],
      ["Cherchez les signes du piège", "Il vous presse. Il donne un lien ou un numéro à appeler. Il veut vos informations."],
      ["Vérifiez avec votre banque", "Ouvrez l'appli de votre banque. Ou appelez le numéro écrit au dos de votre carte."],
      ["Transférez le SMS au 33700", "C'est le numéro officiel contre les faux SMS. Puis effacez le message, et parlez-en autour de vous."]
    ],
    attention: {
      titre: "Vous avez déjà donné vos informations ?",
      texte: [
        "Appelez votre banque tout de suite. Demandez à bloquer votre carte : on dit « faire opposition ».",
        "Votre banque est fermée ? Appelez le 0 892 705 705. Cet appel est payant.",
        "Ne donnez jamais un code reçu par SMS, même à quelqu'un qui dit être votre banque."
      ]
    },
    officiel: { nom: "Être aidé après une arnaque", adresse: "17cyber.gouv.fr", url: "https://17cyber.gouv.fr" },
    source: "sur cybermalveillance.gouv.fr et service-public.gouv.fr",
    relu: "14 décembre 2026"
  },

  // ---------- Passer le permis ----------

  "numero-neph": {
    rubrique: "permis",
    titre: "Comment obtenir mon numéro NEPH ?",
    resume: "Le numéro qu'il faut pour passer le permis",
    mots: "NEPH, permis, permis de conduire, conduire, voiture, auto-école, code de la route, ANTS, France Titres, examen",
    video: {
      mp4: "assets/videos/numero-neph.mp4",
      webm: "assets/videos/numero-neph.webm",
      affiche: "assets/videos/numero-neph.jpg",
      soustitres: "assets/subtitles/numero-neph.vtt",
      duree: 60,
      octets: 4034102
    },
    captures: [
      "Dessin d'une pièce d'identité.",
      "Sur La Balise, le lien « Faire la demande (service-public.gouv.fr) », dans le cadre « Le site officiel ».",
      "Dessin simplifié de France Titres : dans « Mon espace », le bouton « Nouvelle demande ».",
      "Dessin simplifié de la liste « Vos papiers » : identité, photo, domicile, puis le bouton « Valider »."
    ],
    preparer: [
      "Votre pièce d'identité",
      "Un justificatif de domicile de moins de 6 mois",
      "Une photo d'identité, ou une photo-signature numérique faite en cabine ou chez un photographe agréé",
      "Moins de 21 ans : votre attestation de sécurité routière (ASSR 2)",
      "De 17 à 25 ans, si vous êtes français : votre papier de la Journée défense et citoyenneté",
      "Si vous êtes étranger : votre titre de séjour"
    ],
    etapes: [
      ["Préparez vos papiers", "Prenez-les en photo avec votre téléphone. Les photos doivent être nettes et entières. Une photo illisible est refusée."],
      ["Touchez « Faire la demande »", "Le lien est sur cette page, dans « Le site officiel ». Puis ouvrez France Titres. C'est le site officiel du permis. On l'appelle aussi « ANTS ». Créez un compte ou connectez-vous."],
      ["Touchez « Nouvelle demande »", "Puis choisissez « Permis de conduire ». La raison est : vous inscrire pour passer le permis."],
      ["Ajoutez vos papiers, puis validez", "Avancez page par page. Quand la demande est acceptée, vous recevez une attestation. Le numéro NEPH est écrit dessus."]
    ],
    attention: {
      titre: "L'auto-école peut le faire pour vous",
      texte: [
        "Demandez-lui avant de commencer.",
        "Faites la demande sur le site officiel. N'achetez pas un numéro NEPH sur un autre site.",
        "Cette demande ne vous inscrit pas au code : c'est une autre étape."
      ]
    },
    officiel: { nom: "Faire la demande", adresse: "service-public.gouv.fr", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/R49186" },
    voir: ["scanner-document"],
    relu: "14 décembre 2026"
  }
};
