// Contenu des tutoriels de La Balise. Aucun code d'affichage ici.
//
// Pour ajouter une vidéo tournée : remplacer « video: null » par
//   video: { mp4: "assets/videos/nom.mp4", soustitres: "assets/subtitles/nom.vtt" }
//
// « relu »   : date à laquelle les informations ont été relues sur le site officiel.
// « source » : où elles ont été relues, si ce n'est pas sur le site officiel indiqué.
// « voir »   : autres tutos utiles, proposés en bas de page.
// Textes à faire valider par les organismes cités avant la mise en ligne publique.
//
// « parcours: true » : les tutos se suivent (étape 1, 2, 3). Sinon, ce sont des questions au choix.
// Une rubrique avec un seul tuto ouvre directement ce tuto.
// Un tuto peut être cité dans plusieurs rubriques : son texte n'est écrit qu'une fois.
//
// « mots » : les mots que les gens emploient, pour la recherche (js/recherche.js).
// Ils ne sont pas affichés. Pas besoin des accents ni des mots déjà dans le titre.
var RUBRIQUES = {
  "se-deplacer": {
    titre: "Me déplacer",
    parcours: true,
    intro: "Trois étapes pour prendre le bus avec Mistral. Commencez par celle que vous voulez.",
    retour: "Les 3 étapes du bus",
    tutos: ["appli-mistral", "ticket-mistral", "horaires-mistral"]
  },
  "demarches": {
    titre: "Faire mes démarches",
    intro: "Touchez votre question.",
    retour: "Faire mes démarches",
    tutos: ["aides-droits", "prime-activite", "declaration-caf", "numero-neph", "scanner-document", "reduire-pdf"]
  },
  "sante": {
    titre: "Ma santé",
    intro: "Touchez votre question.",
    retour: "Ma santé",
    tutos: ["compte-ameli", "rdv-doctolib"]
  },
  "emploi": {
    titre: "Trouver un travail",
    intro: "Touchez votre question.",
    retour: "Trouver un travail",
    tutos: ["inscription-france-travail", "scanner-document", "reduire-pdf"]
  },
  "acheter-proteger": {
    titre: "Éviter les arnaques",
    tutos: ["faux-sms"]
  }
};

var TUTOS = {
  "appli-mistral": {
    rubrique: "se-deplacer",
    mots: "bus bateau transport application reseau trajet itineraire telecharger installer",
    court: "L'appli",
    titre: "Comment installer l'appli Mistral ?",
    resume: "Pour préparer vos trajets sur votre téléphone",
    video: null,
    preparer: [
      "Votre téléphone, avec Internet",
      "Une adresse e-mail, si vous voulez aussi acheter vos tickets"
    ],
    etapes: [
      ["Ouvrez le magasin d'applis", "Il s'appelle « Play Store » ou « App Store » sur votre téléphone."],
      ["Cherchez « Réseau Mistral »", "Écrivez ce nom en haut de l'écran, puis lancez la recherche."],
      ["Installez l'appli", "Elle est gratuite. Vérifiez bien le nom « Réseau Mistral » avant d'installer."],
      ["Cherchez un trajet", "Indiquez d'où vous partez et où vous allez. L'appli propose un chemin."],
      ["Enregistrez vos arrêts habituels", "Vous les retrouverez sans chercher la prochaine fois."]
    ],
    attention: {
      titre: "Vous ne trouvez pas l'appli ?",
      texte: ["Passez par le site officiel reseaumistral.com. N'installez pas une appli à partir d'un lien reçu par SMS."]
    },
    officiel: { nom: "Ouvrir le site Mistral", adresse: "reseaumistral.com", url: "https://www.reseaumistral.com/mistral-vous/lapplication-mobile" },
    relu: "13 décembre 2026"
  },

  "ticket-mistral": {
    rubrique: "se-deplacer",
    mots: "bus bateau transport billet titre payer valider acheter reseau tarif carte abonnement",
    court: "Le ticket",
    titre: "Comment acheter mon ticket de bus ?",
    resume: "Et le valider. Avec l'appli, ou sans l'appli",
    video: null,
    preparer: [
      "L'appli « Réseau Mistral » installée",
      "Votre téléphone chargé, avec Internet",
      "Votre carte bancaire"
    ],
    etapes: [
      ["Créez votre compte dans l'appli", "C'est gratuit. Ensuite, connectez-vous."],
      ["Ouvrez le menu « M-Tickets »", "Ce sont les tickets sur téléphone. Choisissez celui qu'il vous faut."],
      ["Touchez « Acheter », puis « Payer »", "Vous payez avec votre carte bancaire."],
      ["En montant, ouvrez votre ticket", "Retournez dans « M-Tickets » et choisissez votre ticket."],
      ["Validez-le tout de suite", "Avec l'appli, visez le QR code affiché dans le bus. C'est un carré rempli de petits points noirs. Si l'appareil photo ne marche pas, tapez les chiffres écrits dessous."]
    ],
    attention: {
      titre: "Validez dès que vous montez",
      texte: [
        "Un ticket acheté mais pas validé ne compte pas. L'amende peut aller jusqu'à 122 €.",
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
    relu: "13 décembre 2026"
  },

  "horaires-mistral": {
    rubrique: "se-deplacer",
    mots: "bus bateau transport heure arret ligne passage reseau attendre",
    court: "Les horaires",
    titre: "Comment consulter les horaires ?",
    resume: "Pour savoir quand passe le prochain bus",
    video: null,
    preparer: [
      "Votre téléphone, avec Internet",
      "Le numéro de votre ligne de bus",
      "Le nom de votre arrêt"
    ],
    etapes: [
      ["Ouvrez l'appli « Réseau Mistral »", "Sans l'appli, allez sur le site reseaumistral.com."],
      ["Touchez « Horaires »", "C'est la partie qui donne l'heure des bus et des bateaux-bus."],
      ["Choisissez votre ligne", "C'est le numéro affiché à l'avant du bus."],
      ["Choisissez votre arrêt et la direction", "La direction, c'est le nom du bout de la ligne, du côté où vous allez."],
      ["Lisez l'heure du prochain passage", "Regardez aussi s'il y a des travaux ou des changements."]
    ],
    attention: {
      titre: "L'erreur fréquente : la mauvaise direction",
      texte: ["Le même arrêt existe souvent des deux côtés de la rue. Vérifiez la direction écrite à l'arrêt et à l'avant du bus."]
    },
    officiel: { nom: "Voir les prochains passages", adresse: "reseaumistral.com", url: "https://www.reseaumistral.com/se-deplacer/prochains-passages" },
    relu: "13 décembre 2026"
  },

  // ---------- Démarches et santé ----------

  "aides-droits": {
    rubrique: "demarches",
    mots: "argent caf allocation rsa apl logement social simulateur simulation aide",
    titre: "Comment savoir à quelles aides j'ai droit ?",
    resume: "Un site officiel cherche pour vous",
    video: null,
    preparer: [
      "Votre dernier avis d'impôt",
      "Vos dernières fiches de paie, ou vos autres revenus",
      "Le montant de votre loyer et des aides déjà reçues"
    ],
    etapes: [
      ["Ouvrez mesdroitssociaux.gouv.fr", "C'est le site officiel. Il est gratuit."],
      ["Choisissez de simuler vos aides", "Simuler, c'est faire un essai pour avoir une idée. Vous n'avez pas besoin de compte."],
      ["Répondez aux questions", "On vous demande votre âge, votre famille, votre logement, votre travail et vos revenus."],
      ["Lisez la liste des aides", "Le site vérifie 58 aides en une fois, nationales et locales."],
      ["Notez celles qui vous concernent", "Pour chaque aide, regardez où faire la demande."]
    ],
    attention: {
      titre: "Ce n'est pas encore une demande",
      texte: ["Le résultat est une estimation. Pour recevoir une aide, il faut ensuite la demander. Une France Services peut vous aider à le faire."]
    },
    officiel: { nom: "Chercher mes aides", adresse: "mesdroitssociaux.gouv.fr", url: "https://www.mesdroitssociaux.gouv.fr/simulateurs" },
    voir: ["prime-activite", "declaration-caf"],
    relu: "14 décembre 2026"
  },

  "prime-activite": {
    rubrique: "demarches",
    mots: "argent caf allocation salaire simulateur aide",
    titre: "Comment faire une simulation de prime d'activité ?",
    resume: "Une aide pour les personnes qui travaillent avec un petit salaire",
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
    rubrique: "demarches",
    mots: "rsa prime revenus ressources trimestre mois declarer",
    titre: "Comment faire ma déclaration trimestrielle à la CAF ?",
    resume: "Tous les 3 mois, pour la prime d'activité ou le RSA",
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

  "compte-ameli": {
    rubrique: "sante",
    mots: "carte vitale secu securite sociale assurance maladie sante remboursement cpam",
    titre: "Comment créer mon compte Ameli ?",
    resume: "Pour suivre vos remboursements de santé",
    video: null,
    preparer: [
      "Votre carte Vitale",
      "Votre RIB, celui que l'Assurance Maladie connaît déjà",
      "Une adresse e-mail à vous, que personne d'autre n'utilise pour Ameli"
    ],
    etapes: [
      ["Ouvrez assure.ameli.fr", "Ou installez l'appli gratuite « Compte ameli »."],
      ["Touchez « Créer votre compte »", "Écrivez votre nom, votre numéro de sécurité sociale, votre date de naissance et votre code postal."],
      ["Recopiez les chiffres demandés", "Les derniers chiffres de l'IBAN sont sur votre RIB. Le numéro de série est sur la carte Vitale : à droite de la photo, ou au dos s'il n'y a pas de photo."],
      ["Choisissez un mot de passe", "Il faut une majuscule, une minuscule, et un chiffre ou un signe comme « ! »."],
      ["Ouvrez l'e-mail reçu", "Touchez le lien pour activer votre compte. Vous avez 7 jours pour le faire."]
    ],
    attention: {
      titre: "Ça ne marche pas ?",
      texte: [
        "Vous avez déménagé sans le dire à l'Assurance Maladie ? Essayez avec votre ancien code postal.",
        "Le numéro de la carte Vitale est illisible ? Appelez le 36 46. On vous donnera un code."
      ]
    },
    officiel: { nom: "Créer mon compte", adresse: "assure.ameli.fr", url: "https://assure.ameli.fr" },
    voir: ["rdv-doctolib"],
    source: "sur ameli.fr",
    relu: "14 décembre 2026"
  },

  "rdv-doctolib": {
    rubrique: "sante",
    mots: "medecin docteur dentiste sante consultation specialiste rendez vous rdv",
    titre: "Comment prendre un rendez-vous sur Doctolib ?",
    resume: "Pour voir un médecin, un dentiste ou un autre soignant",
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

  "numero-neph": {
    rubrique: "demarches",
    mots: "permis conduire code route auto ecole voiture ants",
    titre: "Comment obtenir mon numéro NEPH ?",
    resume: "Le numéro qu'il faut pour passer le permis",
    video: null,
    preparer: [
      "Votre pièce d'identité",
      "Un justificatif de domicile de moins de 6 mois",
      "Une photo d'identité, ou une photo-signature numérique faite en cabine ou chez un photographe agréé",
      "Moins de 21 ans : votre attestation de sécurité routière (ASSR 2)",
      "De 17 à 25 ans, si vous êtes français : votre papier de la Journée défense et citoyenneté",
      "Si vous êtes étranger : votre titre de séjour"
    ],
    etapes: [
      ["Prenez vos papiers en photo", "Les photos doivent être nettes et entières. Une photo illisible est refusée."],
      ["Ouvrez le site de France Titres", "C'est le site officiel du permis. On l'appelle aussi « ANTS ». Créez un compte ou connectez-vous."],
      ["Touchez « Nouvelle demande »", "Choisissez la raison : vous inscrire pour passer le permis de conduire."],
      ["Remplissez et ajoutez vos papiers", "Avancez page par page, puis validez."],
      ["Récupérez votre numéro", "Quand la demande est acceptée, vous recevez une attestation. Le numéro NEPH est écrit dessus."]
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
  },

  // ---------- Trouver un travail ----------

  "inscription-france-travail": {
    rubrique: "emploi",
    mots: "pole emploi chomage chomeur allocation inscrire",
    titre: "Comment m'inscrire à France Travail ?",
    resume: "L'ancien Pôle emploi. C'est gratuit.",
    video: null,
    preparer: [
      "Votre pièce d'identité, ou votre titre de séjour",
      "Votre numéro de sécurité sociale",
      "Un justificatif de domicile",
      "Une adresse e-mail",
      "Votre RIB",
      "Vos anciens contrats ou fiches de paie, et votre CV si vous en avez un"
    ],
    etapes: [
      ["Ouvrez francetravail.fr", "Cherchez « S'inscrire »."],
      ["Créez votre espace personnel", "Écrivez vos informations et votre adresse e-mail. Notez bien votre mot de passe."],
      ["Remplissez la demande d'allocation", "L'allocation, c'est l'argent du chômage. On vous demande vos emplois des 5 dernières années et votre RIB."],
      ["Dites quel travail vous cherchez", "Le métier, le salaire, les lieux possibles, et comment vous vous déplacez."],
      ["Vérifiez, puis validez", "Relisez tout. L'inscription compte seulement quand vous avez validé."]
    ],
    attention: {
      titre: "Il vous manque un papier ?",
      texte: [
        "Le CV et les diplômes viennent dans un deuxième temps. Commencez sans eux.",
        "L'inscription est gratuite. Un site qui demande de payer est une arnaque."
      ]
    },
    autrement: {
      titre: "Sans Internet",
      liste: ["Appelez France Travail au 39 49.", "Ou allez dans une France Services : on vous aide à vous inscrire."]
    },
    officiel: { nom: "Ouvrir France Travail", adresse: "francetravail.fr", url: "https://www.francetravail.fr" },
    voir: ["scanner-document", "reduire-pdf"],
    source: "sur service-public.gouv.fr",
    relu: "14 décembre 2026"
  },

  "scanner-document": {
    rubrique: "demarches",
    mots: "photo papier justificatif photocopie numeriser pdf envoyer",
    titre: "Comment scanner un document avec mon téléphone ?",
    resume: "Pour envoyer un papier sans photocopieuse",
    video: null,
    preparer: ["Votre téléphone", "Le papier, posé à plat", "Un endroit bien éclairé"],
    etapes: [
      ["Ouvrez l'appli qui scanne", "Téléphone Android : ouvrez « Google Drive ». iPhone : ouvrez « Fichiers ». Ces applis sont gratuites."],
      ["Lancez le scan", "Android : touchez l'appareil photo, en bas à droite. iPhone : touchez le bouton « Plus », puis « Scanner des documents »."],
      ["Placez le papier dans l'écran", "Le téléphone trouve les bords. Ne bougez plus : la photo se prend souvent toute seule."],
      ["Vérifiez que tout se lit", "Ajustez les coins si besoin. Pour un papier de plusieurs pages, ajoutez les autres pages à la suite."],
      ["Enregistrez", "Donnez un nom clair, comme « CV Dupont ». Si on vous demande le format, choisissez PDF : presque tous les sites l'acceptent."]
    ],
    attention: {
      titre: "Faites attention à vos papiers d'identité",
      texte: ["Envoyez-les seulement sur un site officiel. Ne les envoyez jamais à quelqu'un qui les demande par SMS."]
    },
    officiel: {
      titre: "L'aide officielle",
      nom: "Voir l'aide pour Android", adresse: "support.google.com", url: "https://support.google.com/drive/answer/3145835?hl=fr&amp;co=GENIE.Platform%3DAndroid",
      autre: { nom: "Voir l'aide pour iPhone", adresse: "support.apple.com", url: "https://support.apple.com/fr-fr/108963" }
    },
    voir: ["reduire-pdf"],
    source: "dans l'aide de Google et d'Apple",
    relu: "14 décembre 2026"
  },

  "reduire-pdf": {
    rubrique: "demarches",
    mots: "lourd poids compresser mo gros trop justificatif",
    titre: "Comment réduire la taille d'un fichier PDF ?",
    resume: "Quand un site répond « fichier trop lourd »",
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

  // ---------- Acheter sans arnaque ----------

  "faux-sms": {
    rubrique: "acheter-proteger",
    mots: "arnaque banque message escroc fraude piege carte vol phishing hameconnage",
    titre: "Comment reconnaître un faux SMS bancaire ?",
    resume: "Les signes à repérer et ce qu'il faut faire",
    video: null,
    preparer: ["Le SMS reçu. Ne l'effacez pas tout de suite.", "Votre carte bancaire : le numéro de votre banque est souvent au dos"],
    etapes: [
      ["Ne touchez à rien", "Ne touchez pas le lien. Ne répondez pas. N'appelez pas le numéro écrit dans le SMS : il peut être celui de l'escroc."],
      ["Cherchez les signes du piège", "Il parle d'un paiement que vous n'avez pas fait. Il vous presse. Il donne un lien ou un numéro à appeler."],
      ["Vérifiez par vous-même", "Ouvrez l'appli de votre banque, ou appelez votre banque avec le numéro que vous connaissez déjà."],
      ["Transférez le SMS au 33700", "C'est le numéro officiel pour signaler les faux SMS."],
      ["Effacez le SMS", "Et parlez-en autour de vous. Tout le monde peut se faire avoir."]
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
  }
};
