/* =====================================================================
   EP SERVICE : TOUS LES TEXTES ET LES INFORMATIONS DU SITE
   ---------------------------------------------------------------------
   C'est le seul fichier à modifier pour changer un texte, un horaire,
   un numéro, une adresse, une question ou une photo de la galerie.
   Règles :
     - on ne touche qu'à ce qui est entre guillemets "..." ;
     - on garde les guillemets et la virgule en fin de ligne ;
     - pour écrire un guillemet dans un texte, on utilise « et » ;
     - [À COMPLÉTER] signale une information qui manque encore.
   Après modification : enregistrer, puis actualiser la page (touche F5).
   ===================================================================== */
window.EP = {

  /* ---------- L'entreprise ---------- */
  entreprise: {
    nom: "EP SERVICE",
    responsable: "Enzo Patrizio",
    statut: "EI (entrepreneur individuel)",
    siret: "SIRET en attente",
    telephone: "07 69 85 16 48",          // tel qu'il est affiché
    telephoneLien: "+33769851648",        // le même, au format international, sans espace
    whatsapp: "33769851648",              // numéro qui reçoit les demandes par WhatsApp : indicatif 33, sans le 0 ni espace
    email: "enzopatrizio692@icloud.com",
    rue: "98 rue du Cimetière",
    codePostal: "69290",
    ville: "Craponne",
    zone: "Lyon et alentours",
    horaires: "Lundi au samedi, 7 h à 18 h",
    // Détail des horaires (section Contact). Pour les données de recherche Google : jours en anglais, heures sur 24 h.
    horairesDetail: [
      { jours: "Lundi au samedi", heures: "7 h à 18 h" },
      { jours: "Dimanche", heures: "Fermé" },
    ],
    ouverture: { jours: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], de: "07:00", a: "18:00" },
    adresseSite: "[À COMPLÉTER]",         // l'adresse du site une fois en ligne, par exemple https://www.mon-site.fr
  },

  /* ---------- Accueil ---------- */
  accueil: {
    // Le grand titre, une ligne par élément (4 lignes).
    titre: ["Du mur", "à abattre", "à la haie", "à tailler."],
    texte: "Démolition, terrassement, évacuation des gravats et des végétaux, entretien des espaces verts : à Lyon et dans ses alentours.",
    boutonDevis: "Demander un devis",
    boutonAppel: "Appeler le",
    boutonAppelCourt: "Appeler",
    lienSuite: "Voir les services",
  },

  /* ---------- Services : une section par prestation ----------
     visuel : "photo" (avec le bloc photo en dessous), ou une composition tirée du logo :
              "briques", "gravats" ou "feuilles". Dès qu'une vraie photo existe, passer à "photo".
     mot    : le grand mot en filigrane derrière les compositions.
     Dans un bloc photo : cadrage = partie de la photo à montrer (horizontal puis vertical, en %) ;
     format: "entier" = la photo est montrée en entier, dans un cadre à ses proportions (sinon elle est recadrée en bandeau). */
  services: {
    titre: ["Nos prestations", "pour vos travaux."],
    texte: "Démolition, terrassement, évacuation et espaces verts : cinq prestations, à demander séparément ou ensemble.",
    liste: [
      {
        id: "demolition",
        nom: "Démolition",
        accroche: "Faire tomber ce qui ne sert plus.",
        texte: "Un mur, une cloison, un abri de jardin ou une dalle à faire disparaître : EP SERVICE démolit et laisse la place libre pour la suite de vos travaux.",
        points: ["Murs, cloisons et dalles", "Abris, annexes et petites constructions", "Gravats évacués en fin de chantier"],
        bouton: "Demander un devis de démolition",
        visuel: "briques", mot: "Abattre",
      },
      {
        id: "terrassement",
        nom: "Terrassement",
        accroche: "Préparer le terrain, tracer les accès.",
        texte: "Décaisser, niveler, mettre en forme : le sol est préparé pour recevoir une allée, une cour ou un aménagement. Les allées en gravier de cette page ont été réalisées par EP SERVICE.",
        points: ["Allées et cours en gravier", "Mise à niveau du terrain", "Préparation avant aménagement"],
        bouton: "Demander un devis de terrassement",
        visuel: "photo",
        photo: { fichier: "bordure-gravier-maison", tailles: [480, 800, 1200], largeur: 1200, hauteur: 1340, format: "entier", alt: "Bande de gravier clair le long du mur d'une maison, bordée par une pelouse et un arbuste." },
      },
      {
        id: "evacuation",
        nom: "Évacuation",
        accroche: "Débarrasser, charger, emporter.",
        texte: "Gravats, déblais, encombrants : ce qui reste après un chantier ou un débarras est chargé puis emporté. Vous retrouvez un terrain dégagé.",
        points: ["Gravats et déblais de chantier", "Encombrants", "Chargement et transport"],
        bouton: "Demander un devis d'évacuation",
        visuel: "gravats", mot: "Évacuer",
      },
      {
        id: "espaces-verts",
        nom: "Entretien des espaces verts",
        accroche: "Un extérieur net, saison après saison.",
        texte: "Taille des haies, tonte, débroussaillage, remise en état d'un jardin : EP SERVICE entretient vos extérieurs, pour une intervention ou dans la durée.",
        points: ["Taille de haies et d'arbustes", "Tonte et débroussaillage", "Remise en état de jardins"],
        bouton: "Demander un devis d'entretien",
        visuel: "photo",
        photo: { fichier: "haie-taillee", tailles: [384, 576], largeur: 576, hauteur: 1024, format: "entier", alt: "Grande haie taillée au cordeau sous un ciel bleu, une échelle posée contre elle, devant une pelouse." },
      },
      {
        id: "vegetaux",
        nom: "Évacuation des végétaux",
        accroche: "Les déchets verts ne restent pas chez vous.",
        texte: "Branches, tailles de haies, tontes, feuilles : après un entretien ou un débroussaillage, les végétaux sont ramassés et emportés.",
        points: ["Branches et tailles de haies", "Tontes et feuilles", "Ramassage après intervention"],
        bouton: "Demander un devis d'évacuation des végétaux",
        visuel: "feuilles", mot: "Ramasser",
      },
    ],
  },

  /* ---------- Réalisations (galerie) ----------
     Pour ajouter une photo : la copier dans le dossier site/medias/photos, puis ajouter une ligne ici.
     Exemple :  { type: "photo", fichier: "ma-photo.jpg", categorie: "demolition", legende: "Mur abattu", alt: "Description de la photo" },
     La catégorie doit reprendre un « id » de la liste des filtres.                                       */
  realisations: {
    titre: ["Le travail,", "en images."],
    texte: "Des chantiers réalisés par EP SERVICE. Touchez une image pour l'ouvrir en grand.",
    filtres: [
      { id: "tout", nom: "Tout" },
      { id: "terrassement", nom: "Terrassement" },
      { id: "espaces-verts", nom: "Espaces verts" },
    ],
    liste: [
      { type: "video", fichier: "jardin-haie", affiche: "haie-taillee", tailles: [384, 576], largeur: 576, hauteur: 1024, categorie: "espaces-verts", legende: "Haie taillée et jardin entretenu", alt: "Vidéo : une grande haie taillée, une pelouse, puis une terrasse et une piscine." },
      { type: "photo", fichier: "allee-gravier-portail", tailles: [480, 800, 1200], largeur: 1200, hauteur: 1600, categorie: "terrassement", legende: "Allée en gravier jusqu'au portail", alt: "Allée en gravier menant à un portail blanc, bordée de cyprès." },
      { type: "photo", fichier: "bordure-gravier-maison", tailles: [480, 800, 1200], largeur: 1200, hauteur: 1340, categorie: "terrassement", legende: "Bande de gravier le long de la maison", alt: "Bande de gravier clair le long du mur d'une maison, bordée par une pelouse et un arbuste." },
      { type: "photo", fichier: "allee-gravier-haie", tailles: [480, 800, 1200], largeur: 1200, hauteur: 1600, categorie: "terrassement", legende: "Allée en gravier bordée d'une haie", alt: "Longue allée en gravier le long d'une haie de cyprès." },
    ],
  },

  /* ---------- Méthode ---------- */
  methode: {
    titre: ["Du premier appel", "au terrain dégagé."],
    texte: "Quatre étapes, toujours dans le même ordre.",
    etapes: [
      { nom: "Contact", texte: "Vous appelez ou vous remplissez le formulaire. Vous décrivez le chantier, avec des photos si vous en avez." },
      { nom: "Visite", texte: "EP SERVICE se déplace pour voir les lieux, les accès et ce qu'il y a à faire." },
      { nom: "Devis", texte: "Vous recevez un devis écrit. Rien ne commence sans votre accord." },
      { nom: "Intervention", texte: "Le chantier est réalisé à la date convenue, puis les gravats et les végétaux sont évacués." },
    ],
  },

  /* ---------- Zone d'intervention ---------- */
  zone: {
    titre: ["À Craponne,", "et tout autour de Lyon."],
    texte: "EP SERVICE est installé à Craponne et intervient dans tout Lyon et ses alentours.",
    titreCommunes: "Quelques communes proches",
    communes: ["Lyon", "Craponne", "Tassin-la-Demi-Lune", "Francheville", "Écully", "Sainte-Foy-lès-Lyon", "Charbonnières-les-Bains", "Marcy-l'Étoile", "Grézieu-la-Varenne", "Brindas", "Chaponost", "Oullins", "Saint-Genis-Laval", "Villeurbanne", "Caluire-et-Cuire", "Bron", "Vénissieux", "Brignais", "Dardilly", "Vaugneray"],
    note: "Votre commune n'est pas dans la liste ? Appelez : la réponse est immédiate.",
    bouton: "Appeler le",
    repere: "EP SERVICE, Craponne",
  },

  /* ---------- Questions fréquentes ---------- */
  faq: {
    titre: ["Les questions", "qu'on nous pose."],
    liste: [
      { q: "Dans quelles communes intervenez-vous ?", r: "Dans tout Lyon et ses alentours. L'entreprise est installée à Craponne. En cas de doute sur votre commune, un appel au 07 69 85 16 48 suffit." },
      { q: "Comment obtenir un devis ?", r: "Par téléphone ou avec le formulaire de cette page. Après un premier échange, une visite sur place permet de voir le chantier, puis vous recevez un devis écrit." },
      { q: "Faut-il envoyer des photos ?", r: "Ce n'est pas obligatoire, mais quelques photos du mur, du terrain ou du jardin aident à préparer la visite. Vous pouvez les joindre à votre message WhatsApp ou à votre e-mail." },
      { q: "Pouvez-vous démolir et évacuer lors du même chantier ?", r: "Oui. La démolition, le terrassement, l'évacuation des gravats et des végétaux et l'entretien des espaces verts peuvent être demandés séparément ou ensemble." },
      { q: "Quand peut-on vous joindre ?", r: "Du lundi au samedi, de 7 h à 18 h, au 07 69 85 16 48. Le formulaire reste disponible à toute heure." },
      { q: "Le devis et la visite sont-ils gratuits ?", r: "[À COMPLÉTER : à confirmer par Enzo Patrizio]" },
    ],
  },

  /* ---------- Contact ---------- */
  contact: {
    titre: ["Parlons", "de votre chantier."],
    texte: "Un appel est le plus rapide. Sinon, laissez votre demande : EP SERVICE vous rappelle.",
    // Messages affichés une fois la demande prête (le formulaire ouvre WhatsApp ou la messagerie du visiteur).
    pretTitre: "Votre message est prêt.",
    pretWhatsapp: "WhatsApp s'est ouvert avec votre demande déjà rédigée. Il reste à appuyer sur « Envoyer ».",
    pretEmail: "Votre messagerie s'est ouverte avec votre demande déjà rédigée. Il reste à appuyer sur « Envoyer ».",
    rappelPhotos: "Pensez à joindre vos photos au message avant de l'envoyer.",
  },

  /* ---------- Pied de page ---------- */
  pied: {
    texte: "Démolition, terrassement, évacuation et entretien des espaces verts, à Lyon et dans ses alentours.",
  },
};
