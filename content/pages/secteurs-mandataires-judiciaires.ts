import type { PageDoc } from "@/lib/pages/types";

const page: PageDoc = {
  nom: "Secteur · Mandataires judiciaires",
  chemin: "secteurs/mandataires-judiciaires",
  modele: "secteur",
  ordre: 8,
  surtitre: "Justice",
  titre: "Débarras pour mandataires judiciaires",
  texte:
    "Ò Débarras accompagne les mandataires judiciaires dans leurs missions avec rigueur, confidentialité et respect des procédures légales.",
  filAriane: "Mandataires judiciaires",
  imageRepli: "/v/pro-apres.webp",
  imageAlt: "Bureau professionnel entièrement vidé par Ò Débarras, parquet dégagé",
  encadre: {
    type: "liste",
    titre: "Nos atouts",
    points: [
      { texte: "Connaissance juridique" },
      { texte: "Documentation rigoureuse" },
      { texte: "Confidentialité absolue" },
      { texte: "Assurances adaptées" },
    ],
  },
  sections: [
    {
      blockType: "intro",
      surtitre: "Un partenaire de confiance",
      titre: "Au service des missions de justice",
      accroche:
        "Les mandataires judiciaires font face à des situations complexes nécessitant des interventions de débarras dans un cadre légal strict : saisies immobilières, expulsions, liquidations judiciaires, tutelles, curatelles.",
      paragraphes: [
        {
          texte:
            "Ò Débarras comprend les enjeux et contraintes de ces missions. Nous intervenons avec la rigueur et la confidentialité requises, en respectant scrupuleusement les procédures judiciaires et en fournissant toute la documentation nécessaire.",
        },
        {
          texte:
            "Notre expérience avec les mandataires judiciaires corses nous permet d'anticiper vos besoins et de vous proposer un service adapté à chaque situation.",
        },
      ],
    },
    {
      blockType: "cartes",
      style: "rangees",
      surtitre: "Nos services dédiés",
      titre: "Des prestations adaptées au cadre judiciaire",
      texte:
        "Évacuation, inventaire, sécurisation et destruction de documents : chaque prestation est documentée.",
      elements: [
        {
          titre: "Débarras de biens saisis",
          texte:
            "Évacuation complète de biens immobiliers saisis dans le cadre de procédures judiciaires (saisies immobilières, expulsions).",
        },
        {
          titre: "Inventaires détaillés",
          texte:
            "Établissement d'inventaires précis et documentés (photos, descriptions) pour les besoins de la justice.",
        },
        {
          titre: "Mise en sécurité",
          texte:
            "Sécurisation des lieux après débarras pour éviter les squats et dégradations en attente de vente ou de restitution.",
        },
        {
          titre: "Destruction sécurisée",
          texte:
            "Destruction confidentielle de documents sensibles avec certificat de destruction conforme aux normes légales.",
        },
      ],
    },
    {
      blockType: "cartes",
      style: "atouts",
      colonnes: "4",
      surtitre: "Nos atouts",
      titre: "Rigueur, discrétion et traçabilité",
      elements: [
        {
          icone: "balance",
          titre: "Connaissance juridique",
          texte: "Compréhension des procédures judiciaires et respect strict des cadres légaux.",
        },
        {
          icone: "document",
          titre: "Documentation rigoureuse",
          texte: "Inventaires détaillés, photos horodatées, certificats pour vos dossiers judiciaires.",
        },
        {
          icone: "cadenas",
          titre: "Confidentialité absolue",
          texte: "Discrétion totale sur les situations et respect du secret professionnel.",
        },
        {
          icone: "bouclier",
          titre: "Assurances adaptées",
          texte: "Couverture d'assurance spécifique pour les interventions dans un cadre judiciaire.",
        },
      ],
    },
    {
      blockType: "photoTexte",
      surtitre: "Situations d'intervention",
      titre: "Chaque procédure a ses contraintes",
      imageRepli: "/v/pro-avant.webp",
      imageAlt: "Bureau encombré de mobilier et de matériel avant débarras, dans un local professionnel",
      photoADroite: true,
      paysage: true,
      styleElements: "numeros",
      elements: [
        {
          titre: "Saisies immobilières",
          texte: "Débarras complet de biens saisis pour permettre leur mise en vente dans les meilleures conditions.",
        },
        {
          titre: "Expulsions",
          texte:
            "Évacuation des biens laissés sur place après une expulsion, avec inventaire et stockage si nécessaire.",
        },
        {
          titre: "Liquidations judiciaires",
          texte:
            "Débarras de locaux professionnels dans le cadre de liquidations, avec tri et valorisation des actifs.",
        },
        {
          titre: "Tutelles et curatelles",
          texte:
            "Accompagnement dans le débarras de logements de personnes sous protection juridique, avec respect et empathie.",
        },
        {
          titre: "Successions conflictuelles",
          texte:
            "Intervention neutre et documentée dans les successions complexes nécessitant l'intervention de la justice.",
        },
      ],
    },
    {
      blockType: "etapes",
      style: "processus",
      surtitre: "Notre processus",
      titre: "Du mandat à la documentation finale",
      texte: "Cinq étapes, chacune tracée et remise à votre dossier.",
      elements: [
        {
          titre: "Réception du mandat",
          texte:
            "Réception de votre demande avec les documents juridiques nécessaires (ordonnance, jugement, etc.).",
        },
        {
          titre: "Visite et devis",
          texte: "Visite des lieux avec établissement d'un devis détaillé conforme aux procédures judiciaires.",
        },
        {
          titre: "Inventaire contradictoire",
          texte:
            "Établissement d'un inventaire détaillé avec photos horodatées, en présence d'un huissier si nécessaire.",
        },
        {
          titre: "Débarras et tri",
          texte:
            "Évacuation des biens avec tri (objets de valeur, documents, biens recyclables) et traçabilité complète.",
        },
        {
          titre: "Documentation finale",
          texte:
            "Remise de tous les documents requis : inventaires, photos, certificats, bordereaux de suivi des déchets.",
        },
      ],
    },
    {
      blockType: "cartes",
      style: "garanties",
      surtitre: "Nos garanties",
      titre: "Trois engagements pour vos dossiers",
      elements: [
        {
          icone: "horloge",
          titre: "Respect des délais",
          texte: "Intervention dans les délais imposés par les procédures judiciaires.",
        },
        {
          icone: "document",
          titre: "Traçabilité totale",
          texte: "Documentation complète de chaque étape pour vos dossiers.",
        },
        {
          icone: "bouclier",
          titre: "Assurances complètes",
          texte: "Couverture adaptée aux interventions judiciaires.",
        },
      ],
    },
    { blockType: "autresSecteurs" },
  ],
  ctaTitre: "Un mandat à exécuter ?",
  ctaTexte: "Transmettez-nous votre demande : visite des lieux et devis détaillé, partout en Corse.",
  seoTitre: "Débarras pour Mandataires Judiciaires en Corse | Saisies & Procédures | Ò Débarras",
  seoDescription:
    "Service de débarras pour mandataires judiciaires en Corse. Biens saisis, expulsions, inventaires détaillés, destruction sécurisée. Confidentialité et documentation rigoureuse.",
};

export default page;
