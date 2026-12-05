import type { PageDoc } from "@/lib/pages/types";

const page: PageDoc = {
  nom: "Secteur · Administrateurs d'immeubles",
  chemin: "secteurs/administrateurs-immeubles",
  modele: "secteur",
  ordre: 7,
  surtitre: "Copropriétés",
  titre: "Débarras pour administrateurs d'immeubles",
  texte:
    "Ò Débarras accompagne les syndics et administrateurs de biens dans la gestion des débarras en copropriété avec réactivité et professionnalisme.",
  filAriane: "Administrateurs d'immeubles",
  imageRepli: "/v/cave-apres.webp",
  imageAlt: "Cave voûtée en pierre entièrement vidée et balayée par Ò Débarras",
  encadre: {
    type: "liste",
    titre: "Pour les syndics",
    points: [
      { texte: "Interventions planifiées" },
      { texte: "Respect des résidents" },
      { texte: "Tri et recyclage" },
      { texte: "Tarifs dégressifs" },
    ],
  },
  sections: [
    {
      blockType: "intro",
      surtitre: "Votre partenaire",
      titre: "Un partenaire pour la gestion de vos copropriétés",
      accroche:
        "Les administrateurs de biens et syndics de copropriété font face à des besoins récurrents en matière de débarras : parties communes encombrées, caves et greniers à vider, appartements à remettre en état entre deux locataires.",
      paragraphes: [
        {
          texte:
            "Ò Débarras propose un service adapté aux contraintes de la gestion immobilière : réactivité, flexibilité horaire, respect des résidents, et tarifs compétitifs pour les interventions régulières.",
        },
        {
          texte:
            "Nous intervenons dans toute la **Corse** sur tous types de copropriétés, du petit immeuble résidentiel aux grandes résidences.",
        },
      ],
    },
    {
      blockType: "cartes",
      style: "rangees",
      surtitre: "Nos services dédiés",
      titre: "Des prestations complètes pour vos immeubles",
      texte: "Des parties communes aux logements, ponctuellement ou selon un calendrier fixé avec vous.",
      elements: [
        {
          titre: "Débarras de parties communes",
          texte:
            "Évacuation des encombrants dans les halls, couloirs, caves communes, locaux vélos pour maintenir la propreté de l'immeuble.",
        },
        {
          titre: "Débarras de caves et greniers",
          texte: "Nettoyage des caves et greniers privatifs ou communs, avec tri et recyclage systématique.",
        },
        {
          titre: "Débarras après départ de locataire",
          texte: "Remise en état rapide des appartements entre deux locataires pour le compte des propriétaires.",
        },
        {
          titre: "Gestion des encombrants",
          texte: "Organisation de collectes régulières d'encombrants pour les résidents de la copropriété.",
        },
      ],
    },
    {
      blockType: "preuve",
      avantRepli: "/v/grenier-equipe-avant.webp",
      apresRepli: "/v/grenier-equipe-apres.webp",
      alt: "Grenier sous toiture vidé par l'équipe Ò Débarras",
      titre: "Un grenier rendu à son volume",
      texte:
        "Tout a été trié et évacué, les lieux sont rendus propres : le résultat que nous visons dans chaque cave et chaque grenier.",
    },
    {
      blockType: "cartes",
      style: "atouts",
      colonnes: "4",
      surtitre: "Pourquoi nous choisir",
      titre: "Pensé pour la gestion d'immeubles",
      elements: [
        {
          icone: "horloge",
          titre: "Interventions planifiées",
          texte: "Organisation d'interventions régulières ou ponctuelles selon les besoins de la copropriété.",
        },
        {
          icone: "equipe",
          titre: "Respect des résidents",
          texte: "Interventions discrètes et respectueuses de la tranquillité des copropriétaires.",
        },
        {
          icone: "recyclage",
          titre: "Tri et recyclage",
          texte: "Engagement environnemental avec tri systématique et valorisation des déchets.",
        },
        {
          icone: "courbe",
          titre: "Tarifs dégressifs",
          texte: "Tarifs préférentiels pour les contrats annuels et interventions régulières.",
        },
      ],
    },
    {
      blockType: "photoTexte",
      surtitre: "Situations courantes",
      titre: "Les demandes que nous traitons le plus souvent",
      texte: "Quelle que soit la situation, nous intervenons vite et laissons les lieux propres.",
      styleElements: "numeros",
      elements: [
        {
          titre: "Encombrement des parties communes",
          texte:
            "Des résidents laissent des objets dans les couloirs, halls ou locaux communs. Intervention rapide pour dégager les espaces.",
        },
        {
          titre: "Caves et greniers abandonnés",
          texte:
            "Des caves ou greniers sont laissés à l'abandon par d'anciens propriétaires ou locataires. Débarras complet avec recherche du propriétaire si nécessaire.",
        },
        {
          titre: "Départ précipité de locataire",
          texte:
            "Un locataire part en laissant ses affaires. Remise en état rapide de l'appartement pour le remettre en location.",
        },
        {
          titre: "Préparation d'assemblée générale",
          texte: "Nettoyage des parties communes avant une AG pour présenter la copropriété sous son meilleur jour.",
        },
        {
          titre: "Travaux en copropriété",
          texte: "Débarras nécessaire avant des travaux de rénovation dans les parties communes ou privatives.",
        },
      ],
    },
    { blockType: "autresSecteurs" },
  ],
  ctaTitre: "Une copropriété à débarrasser ?",
  ctaTexte:
    "Intervention ponctuelle ou passages réguliers : parlons de vos immeubles. Devis gratuit et sans engagement.",
  seoTitre: "Débarras pour Administrateurs d'Immeubles & Syndics en Corse | Ò Débarras",
  seoDescription:
    "Service de débarras pour syndics et administrateurs de biens en Corse. Gestion parties communes, caves, greniers. Interventions planifiées et tarifs dégressifs pour copropriétés.",
};

export default page;
