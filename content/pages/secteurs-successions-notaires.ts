import type { PageDoc } from "@/lib/pages/types";

const page: PageDoc = {
  nom: "Secteur · Successions et notaires",
  chemin: "secteurs/successions-notaires",
  modele: "secteur",
  ordre: 5,
  surtitre: "Successions",
  titre: "Débarras de successions et notaires",
  texte:
    "Ò Débarras accompagne les familles et les notaires dans les débarras de successions avec empathie, professionnalisme et discrétion.",
  filAriane: "Successions & notaires",
  imageRepli: "/v/bastia-saint-nicolas-apres.webp",
  imageAlt: "Appartement ancien entièrement vidé par Ò Débarras, place Saint-Nicolas à Bastia",
  encadre: {
    type: "liste",
    titre: "Notre engagement",
    points: [
      { texte: "Empathie et respect" },
      { texte: "Discrétion absolue" },
      { texte: "Documentation précise" },
      { texte: "Respect des délais" },
    ],
  },
  sections: [
    {
      blockType: "intro",
      surtitre: "Notre approche",
      titre: "Un accompagnement humain dans les moments difficiles",
      accroche:
        "Le débarras d'un logement après un décès est une étape douloureuse pour les familles. Entre le deuil, les démarches administratives et les contraintes de temps, cette tâche peut sembler insurmontable.",
      paragraphes: [
        {
          texte:
            "Ò Débarras vous soulage de cette charge en prenant en main l'intégralité du processus. Notre équipe, formée à ces situations sensibles, intervient avec respect, empathie et professionnalisme pour vous permettre de vous concentrer sur l'essentiel : votre famille.",
        },
        {
          texte:
            "Nous travaillons régulièrement avec les études notariales de Corse et connaissons parfaitement les procédures et délais à respecter dans le cadre d'une succession.",
        },
      ],
    },
    {
      blockType: "cartes",
      style: "rangees",
      surtitre: "Nos services dédiés",
      titre: "Un accompagnement complet, de la visite à la vente",
      texte: "Pour les successions et les débarras après décès, une seule équipe s'occupe de tout.",
      elements: [
        {
          titre: "Débarras après décès",
          texte:
            "Nous prenons en charge l'intégralité du débarras d'un logement après un décès, avec respect et discrétion absolue.",
        },
        {
          titre: "Tri et inventaire",
          texte:
            "Tri méticuleux des biens avec identification des objets de valeur, documents importants et souvenirs familiaux.",
        },
        {
          titre: "Coordination avec les notaires",
          texte:
            "Habitude de travailler en lien avec les études notariales pour respecter les procédures de succession.",
        },
        {
          titre: "Mise en vente",
          texte:
            "Préparation du bien pour la vente : débarras complet, nettoyage approfondi, petites réparations si nécessaire.",
        },
      ],
    },
    {
      blockType: "preuve",
      avantRepli: "/v/ajaccio-napoleon-avant.webp",
      apresRepli: "/v/ajaccio-napoleon-apres.webp",
      alt: "80 ans d'accumulation, Ajaccio, cours Napoléon",
      lieu: "Ajaccio, cours Napoléon",
      titre: "80 ans d'accumulation",
      texte:
        "Deux appartements au 4ᵉ et au 5ᵉ étage. Tout a été trié et évacué, jusqu'au piano descendu par les escaliers.",
      chiffres: [{ texte: "8 fourgons" }, { texte: "Piano de 280 kg" }],
    },
    {
      blockType: "cartes",
      style: "atouts",
      colonnes: "4",
      surtitre: "Pourquoi nous faire confiance",
      titre: "Des familles et des notaires rassurés",
      elements: [
        {
          icone: "coeur",
          titre: "Empathie et respect",
          texte:
            "Nous comprenons la charge émotionnelle de ces moments et agissons avec la plus grande délicatesse.",
        },
        {
          icone: "cadenas",
          titre: "Discrétion absolue",
          texte: "Confidentialité totale sur la situation familiale et les biens découverts.",
        },
        {
          icone: "document",
          titre: "Documentation précise",
          texte: "Inventaires détaillés, photos, certificats pour faciliter les démarches notariales.",
        },
        {
          icone: "horloge",
          titre: "Respect des délais",
          texte: "Intervention rapide pour respecter les contraintes de succession et de vente.",
        },
      ],
    },
    {
      blockType: "etapes",
      style: "processus",
      surtitre: "Notre processus",
      titre: "Cinq étapes, du premier appel à la remise des clés",
      texte: "Un déroulé clair, que vous soyez la famille ou l'étude notariale en charge du dossier.",
      elements: [
        {
          titre: "Premier contact",
          texte:
            "Échange téléphonique pour comprendre votre situation et vos besoins. Prise de rendez-vous pour une visite.",
        },
        {
          titre: "Visite et devis",
          texte:
            "Visite du logement avec vous ou le notaire. Établissement d'un devis détaillé et transparent.",
        },
        {
          titre: "Tri et mise de côté",
          texte:
            "Tri méticuleux avec identification des objets de valeur, documents importants et souvenirs à conserver.",
        },
        {
          titre: "Débarras et nettoyage",
          texte:
            "Évacuation des biens avec tri pour recyclage. Nettoyage complet du logement pour le rendre présentable.",
        },
        {
          titre: "Remise des clés",
          texte:
            "Remise du logement propre et vide avec tous les documents nécessaires (inventaire, photos, certificats).",
        },
      ],
    },
    {
      blockType: "photoTexte",
      surtitre: "Une attention particulière",
      titre: "Ce qui compte pour vous est mis de côté",
      imageRepli: "/v/ajaccio-napoleon-apres.webp",
      imageAlt: "Buffet ancien conservé dans un appartement vidé, cours Napoléon à Ajaccio",
      styleElements: "icones",
      elements: [
        {
          icone: "equipe",
          titre: "Présence familiale",
          texte: "Vous pouvez être présent ou non lors du débarras, selon votre souhait.",
        },
        {
          icone: "valide",
          titre: "Objets de valeur",
          texte: "Identification et mise de côté systématique des objets précieux et souvenirs.",
        },
        {
          icone: "document",
          titre: "Documents importants",
          texte: "Recherche et conservation de tous les documents administratifs et personnels.",
        },
      ],
    },
    { blockType: "autresSecteurs" },
  ],
  ctaTitre: "Parlons de votre succession",
  ctaTexte:
    "Un premier échange, sans engagement, pour comprendre votre situation et organiser une visite. Devis gratuit, partout en Corse.",
  seoTitre: "Débarras Succession & Notaires en Corse | Après Décès | Ò Débarras",
  seoDescription:
    "Service de débarras pour successions en Corse. Débarras après décès avec respect et empathie. Tri, inventaire, coordination notaires. Discrétion absolue. Accompagnement des familles.",
};

export default page;
