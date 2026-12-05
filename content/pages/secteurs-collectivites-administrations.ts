import type { PageDoc } from "@/lib/pages/types";

const page: PageDoc = {
  nom: "Secteur · Collectivités",
  chemin: "secteurs/collectivites-administrations",
  modele: "secteur",
  ordre: 10,
  surtitre: "Secteur public",
  titre: "Débarras pour collectivités et administrations",
  texte:
    "Ò Débarras accompagne les collectivités locales et administrations corses dans leurs projets de débarras avec une expertise adaptée aux contraintes du secteur public.",
  filAriane: "Collectivités",
  imageRepli: "/v/ajaccio-leclerc-apres.webp",
  imageAlt: "Grande pièce vide et nettoyée après un débarras à Ajaccio",
  encadre: {
    type: "liste",
    titre: "Pour le secteur public",
    points: [
      { texte: "Procédures simplifiées" },
      { texte: "Flexibilité horaire" },
      { texte: "Assurances complètes" },
      { texte: "Équipes formées" },
    ],
  },
  sections: [
    {
      blockType: "intro",
      surtitre: "Un partenaire de confiance",
      titre: "Les exigences du secteur public, bien comprises",
      accroche:
        "Les collectivités territoriales et administrations publiques font face à des besoins spécifiques en matière de débarras : respect des procédures administratives, gestion budgétaire rigoureuse, traçabilité des opérations, et respect des normes environnementales.",
      paragraphes: [
        {
          texte:
            "Fort de notre expérience avec les acteurs publics corses, nous proposons des solutions adaptées qui répondent à ces exigences tout en garantissant efficacité et réactivité.",
        },
      ],
    },
    {
      blockType: "cartes",
      style: "rangees",
      surtitre: "Nos services dédiés",
      titre: "Des prestations adaptées aux collectivités",
      texte: "Des prestations complètes adaptées aux besoins des collectivités et administrations.",
      elements: [
        {
          titre: "Débarras de bâtiments publics",
          texte:
            "Écoles, mairies, centres sociaux, bibliothèques : nous intervenons dans tous types de bâtiments publics pour des débarras complets ou partiels.",
        },
        {
          titre: "Gestion des encombrants",
          texte:
            "Collecte et traitement des encombrants déposés par les administrés, avec tri et recyclage systématique.",
        },
        {
          titre: "Débarras d'urgence",
          texte:
            "Intervention rapide en cas de sinistre, squat, ou situation nécessitant une remise en état urgente des locaux.",
        },
        {
          titre: "Destruction d'archives",
          texte:
            "Destruction sécurisée et confidentielle des archives administratives avec certificat de destruction conforme aux normes.",
        },
      ],
    },
    {
      blockType: "cartes",
      style: "atouts",
      colonnes: "4",
      surtitre: "Pourquoi nous choisir",
      titre: "Sans perturber le service public",
      elements: [
        {
          icone: "document",
          titre: "Procédures administratives simplifiées",
          texte: "Nous connaissons les contraintes administratives et adaptons nos procédures en conséquence.",
        },
        {
          icone: "horloge",
          titre: "Flexibilité horaire",
          texte: "Interventions possibles hors horaires d'ouverture pour ne pas perturber le service public.",
        },
        {
          icone: "bouclier",
          titre: "Assurances complètes",
          texte: "Couverture d'assurance adaptée aux interventions dans les bâtiments publics.",
        },
        {
          icone: "equipe",
          titre: "Équipes formées",
          texte: "Personnel sensibilisé aux spécificités du secteur public et aux règles de sécurité.",
        },
      ],
    },
    {
      blockType: "preuve",
      avantRepli: "/v/borgo-avant.webp",
      apresRepli: "/v/borgo-apres.webp",
      alt: "Un très gros volume, Borgo",
      lieu: "Borgo",
      titre: "Un très gros volume",
      texte: "Une rotation de camions et un tri énorme sur place, chaque matière orientée vers la bonne filière.",
      chiffres: [{ texte: "19 camions" }, { texte: "Plus de 200 m³" }],
      photoADroite: true,
    },
    {
      blockType: "etapes",
      style: "processus",
      surtitre: "Notre processus",
      titre: "Une intervention cadrée, de la demande à la traçabilité",
      texte: "Quatre étapes conformes à vos procédures, documentées de bout en bout.",
      elements: [
        {
          titre: "Demande et devis",
          texte:
            "Réception de votre demande et établissement d'un devis détaillé conforme aux procédures de marchés publics.",
        },
        {
          titre: "Planification",
          texte:
            "Organisation de l'intervention en coordination avec vos services pour minimiser les perturbations.",
        },
        {
          titre: "Intervention",
          texte:
            "Débarras professionnel avec tri systématique et respect des normes de sécurité et environnementales.",
        },
        {
          titre: "Traçabilité",
          texte:
            "Remise de tous les documents nécessaires : bordereaux de suivi, certificats de recyclage, factures détaillées.",
        },
      ],
    },
    { blockType: "autresSecteurs" },
  ],
  ctaTitre: "Un projet pour votre collectivité ?",
  ctaTexte:
    "Envoyez-nous votre demande : nous établissons un devis détaillé et planifions l'intervention avec vos services.",
  seoTitre: "Débarras pour Collectivités & Administrations en Corse | Ò Débarras",
  seoDescription:
    "Service de débarras pour collectivités publiques en Corse. Bâtiments publics, encombrants, destruction archives. Procédures administratives simplifiées. Intervention flexible hors horaires.",
};

export default page;
