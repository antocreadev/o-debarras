import type { PageDoc } from "@/lib/pages/types";

const page: PageDoc = {
  nom: "Secteur · Sinistres et assurances",
  chemin: "secteurs/sinistres-assurances",
  modele: "secteur",
  ordre: 9,
  surtitre: "Sinistres",
  titre: "Débarras après sinistre et assurances",
  texte:
    "Face à un sinistre, chaque minute compte. Ò Débarras intervient rapidement pour débarrasser et sécuriser vos biens, en coordination avec votre assurance.",
  filAriane: "Sinistres & assurances",
  imageRepli: "/v/equipe-toit.webp",
  imageAlt: "Membres de l'équipe Ò Débarras en combinaison de protection sur un toit à Bastia",
  encadre: {
    type: "urgence",
    titre: "Urgence",
    valeur: "24 h/24",
    suffixe: "7j/7",
    texte: "Intervention d'urgence partout en Corse.",
  },
  sections: [
    {
      blockType: "intro",
      surtitre: "En situation de crise",
      titre: "Votre partenaire quand tout doit aller vite",
      accroche:
        "Un sinistre (incendie, dégât des eaux, catastrophe naturelle) est toujours un moment difficile. Au-delà du choc émotionnel, il faut agir vite pour limiter les dégâts, sécuriser les lieux et entamer les démarches avec votre assurance.",
      paragraphes: [
        {
          texte:
            "Ò Débarras est votre allié dans ces moments critiques. Nous intervenons rapidement pour débarrasser les biens endommagés, documenter l'état des lieux pour votre assurance, et préparer le terrain pour la remise en état.",
        },
      ],
      encadreIcone: "horloge",
      encadre: "Intervention d'urgence disponible 24 h/24 et 7j/7 partout en Corse",
    },
    {
      blockType: "cartes",
      style: "rangees",
      surtitre: "Situations d'intervention",
      titre: "Tous les sinistres qui demandent un débarras",
      texte: "Nous intervenons sur tous types de sinistres nécessitant un débarras professionnel.",
      elements: [
        {
          icone: "flamme",
          titre: "Incendie",
          texte:
            "Débarras après incendie avec évacuation des biens endommagés, nettoyage des résidus et préparation pour les travaux de rénovation.",
        },
        {
          icone: "goutte",
          titre: "Dégât des eaux",
          texte:
            "Intervention rapide pour évacuer les biens détériorés par l'eau et prévenir les dommages supplémentaires (moisissures, etc.).",
        },
        {
          icone: "orage",
          titre: "Catastrophes naturelles",
          texte:
            "Débarras suite à inondations, tempêtes ou autres événements climatiques avec gestion des débris et matériaux endommagés.",
        },
        {
          icone: "alerte",
          titre: "Squats et dégradations",
          texte:
            "Remise en état de biens occupés illégalement ou vandalisés, avec évacuation complète et nettoyage approfondi.",
        },
      ],
    },
    {
      blockType: "preuve",
      avantRepli: "/v/pietranera-avant.webp",
      apresRepli: "/v/pietranera-apres.webp",
      alt: "Une maison laissée à l'abandon, Pietranera",
      lieu: "Pietranera",
      titre: "Une maison laissée à l'abandon",
      texte: "Des années de déchets et de débris accumulés. Tout a été trié, chargé et évacué.",
      chiffres: [{ texte: "12 fourgons" }, { texte: "3 jours" }],
    },
    {
      blockType: "cartes",
      style: "atouts",
      colonnes: "4",
      surtitre: "Nos atouts",
      titre: "Réactifs sur place, précis pour l'assureur",
      elements: [
        {
          icone: "eclair",
          titre: "Intervention d'urgence",
          texte: "Disponibilité 7j/7 pour les situations urgentes. Intervention possible sous 24 h.",
        },
        {
          icone: "documentValide",
          titre: "Documentation complète",
          texte:
            "Photos avant/après, inventaires détaillés, certificats pour vos dossiers d'assurance et expertises.",
        },
        {
          icone: "equipe",
          titre: "Coordination avec les experts",
          texte: "Habitude de travailler avec les experts d'assurance et les professionnels du bâtiment.",
        },
        {
          icone: "bouclier",
          titre: "Assurance décennale",
          texte: "Couverture complète pour intervenir en toute sécurité sur les sinistres.",
        },
      ],
    },
    {
      blockType: "etapes",
      style: "processus",
      surtitre: "Notre processus",
      titre: "Quatre étapes, de l'appel au dossier d'assurance",
      texte: "Chaque étape est documentée pour votre dossier d'assurance et l'expertise.",
      elements: [
        {
          titre: "Appeler maintenant",
          texte:
            "Contactez-nous 24 h/24 au {telephone}. Nous évaluons la situation et planifions une intervention rapide.",
        },
        {
          titre: "État des lieux",
          texte: "Documentation photographique complète et inventaire détaillé pour votre dossier d'assurance.",
        },
        {
          titre: "Débarras sécurisé",
          texte:
            "Évacuation des biens endommagés avec tri (récupérable/non récupérable) et mise en sécurité des lieux.",
        },
        {
          titre: "Documentation finale",
          texte:
            "Remise de tous les documents nécessaires pour votre assurance : photos, inventaires, certificats.",
        },
      ],
    },
    { blockType: "autresSecteurs" },
  ],
  ctaTitre: "Un sinistre à gérer ?",
  ctaTexte:
    "Appelez-nous : nous évaluons la situation et planifions une intervention rapide, partout en Corse.",
  seoTitre: "Débarras Sinistres & Assurances en Corse | Incendie, Dégât des Eaux | Ò Débarras",
  seoDescription:
    "Intervention d'urgence pour sinistres en Corse. Débarras après incendie, dégât des eaux, catastrophes naturelles. Disponible 7j/7. Documentation complète pour assurances.",
};

export default page;
