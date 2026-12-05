import type { PageDoc } from "@/lib/pages/types";

const page: PageDoc = {
  nom: "Secteur · Agences immobilières",
  chemin: "secteurs/agences-immobilieres",
  modele: "secteur",
  ordre: 6,
  surtitre: "Immobilier",
  titre: "Débarras pour agences immobilières",
  texte:
    "Ò Débarras est le partenaire des agences immobilières corses pour préparer rapidement et efficacement les biens à la vente ou à la location.",
  filAriane: "Agences immobilières",
  imageRepli: "/v/palombaggia-apres.webp",
  imageAlt: "Maison vidée et lumineuse avec vue sur la mer à Palombaggia, prête pour les visites",
  encadre: {
    type: "chiffre",
    titre: "Réactivité",
    valeur: "48",
    suffixe: "h",
    texte: "Intervention sous 48 h pour ne pas retarder vos ventes ou locations.",
  },
  sections: [
    {
      blockType: "intro",
      surtitre: "Votre partenaire",
      titre: "Valoriser vos biens, sans perdre de temps",
      accroche:
        "Dans le secteur immobilier, le temps c'est de l'argent. Un bien encombré ou mal présenté se vend moins vite et moins cher. Un logement qui reste vide entre deux locataires représente une perte de revenus.",
      paragraphes: [
        {
          texte:
            "Ò Débarras comprend ces enjeux et propose aux agences immobilières corses un service de débarras rapide, efficace et professionnel pour optimiser la mise en vente ou en location de leurs biens.",
        },
      ],
      etiquettesTitre: "Tous types de biens, partout en Corse",
      etiquettes: [
        { texte: "Appartements" },
        { texte: "Maisons" },
        { texte: "Locaux commerciaux" },
        { texte: "Caves" },
        { texte: "Greniers" },
        { texte: "Garages" },
      ],
    },
    {
      blockType: "cartes",
      style: "rangees",
      surtitre: "Nos services dédiés",
      titre: "Des solutions complètes pour préparer vos biens",
      texte: "Avant une vente, entre deux locations ou dans l'urgence : une équipe pour chaque situation.",
      elements: [
        {
          titre: "Débarras avant vente",
          texte:
            "Préparation optimale des biens pour la vente : débarras complet, nettoyage approfondi pour valoriser le bien.",
        },
        {
          titre: "Débarras avant location",
          texte:
            "Remise en état rapide des logements entre deux locataires pour minimiser la vacance locative.",
        },
        {
          titre: "Débarras d'urgence",
          texte:
            "Intervention rapide en cas de départ précipité de locataire ou de découverte d'un logement insalubre.",
        },
        {
          titre: "Home staging",
          texte:
            "Débarras sélectif et réorganisation pour mettre en valeur le bien lors des visites (en partenariat).",
        },
      ],
    },
    {
      blockType: "preuve",
      avantRepli: "/v/meria-avant.webp",
      apresRepli: "/v/meria-apres.webp",
      alt: "Une maison et ses trois caves, Meria",
      lieu: "Meria",
      titre: "Une maison et ses trois caves",
      texte: "Plusieurs décennies d'objets, après l'achat de la maison par de nouveaux propriétaires.",
      chiffres: [{ texte: "80 m³" }],
      photoADroite: true,
    },
    {
      blockType: "cartes",
      style: "atouts",
      colonnes: "4",
      surtitre: "Pourquoi nous choisir",
      titre: "Un prestataire au rythme de votre agence",
      elements: [
        {
          icone: "horloge",
          titre: "Réactivité",
          texte: "Intervention sous 48 h pour ne pas retarder vos ventes ou locations.",
        },
        {
          icone: "etincelles",
          titre: "Valorisation",
          texte: "Nettoyage professionnel pour présenter le bien sous son meilleur jour.",
        },
        {
          icone: "courbe",
          titre: "Tarifs professionnels",
          texte: "Tarifs préférentiels pour les agences avec volume d'interventions régulier.",
        },
        {
          icone: "equipe",
          titre: "Partenariat durable",
          texte: "Relation de confiance sur le long terme avec un interlocuteur dédié.",
        },
      ],
    },
    {
      blockType: "photoTexte",
      surtitre: "Les bénéfices",
      titre: "Ce que votre agence y gagne",
      imageRepli: "/v/adamu-apres.webp",
      imageAlt: "Appartement vide aux tomettes rouges, débarrassé et prêt à être loué",
      styleElements: "numeros",
      elements: [
        {
          titre: "Vente plus rapide",
          texte:
            "Un bien vide et propre se vend en moyenne 30 % plus vite qu'un bien encombré ou mal entretenu.",
        },
        {
          titre: "Meilleur prix de vente",
          texte:
            "La présentation optimale du bien permet de justifier un prix de vente plus élevé et de réduire les négociations.",
        },
        {
          titre: "Réduction de la vacance locative",
          texte:
            "Remise en état rapide entre deux locataires pour minimiser les périodes sans revenus locatifs.",
        },
        {
          titre: "Gain de temps",
          texte:
            "Vous vous concentrez sur votre cœur de métier pendant que nous gérons le débarras et la remise en état.",
        },
      ],
    },
    { blockType: "autresSecteurs" },
  ],
  ctaTitre: "Un bien à préparer ?",
  ctaTexte:
    "Décrivez-nous le bien et vos délais : nous vous envoyons un devis gratuit et organisons l'intervention partout en Corse.",
  seoTitre: "Débarras pour Agences Immobilières en Corse | Avant Vente & Location | Ò Débarras",
  seoDescription:
    "Service de débarras rapide pour agences immobilières en Corse. Préparation biens avant vente/location. Intervention sous 48h. Valorisation et home staging. Tarifs professionnels.",
};

export default page;
