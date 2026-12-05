import type { PageDoc } from "@/lib/pages/types";

const page: PageDoc = {
  nom: "Services · Professionnels",
  chemin: "services/professionnels",
  modele: "page",
  ordre: 3,
  surtitre: "Services professionnels",
  titre: "Débarras professionnels",
  texte: "Solutions adaptées aux entreprises et collectivités. Débarras de locaux commerciaux, bureaux, entrepôts.",
  filAriane: "Professionnels",
  bouton: "Devis professionnel",
  imageRepli: "/v/pro-apres.webp",
  imageAlt: "Bureau vidé et rendu propre par Ò Débarras",
  sections: [
    {
      blockType: "cartes",
      style: "locaux",
      surtitre: "Nos services professionnels",
      titre: "Tous types de locaux",
      texte: "Des solutions sur mesure pour chaque type d'activité.",
      elements: [
        { icone: "immeuble", titre: "Locaux commerciaux", texte: "Débarras de boutiques, restaurants, hôtels et autres commerces." },
        { icone: "mallette", titre: "Bureaux", texte: "Évacuation de mobilier et équipements de bureaux professionnels." },
        { icone: "entrepot", titre: "Entrepôts", texte: "Vidage et nettoyage d'entrepôts industriels et zones de stockage." },
        { icone: "mairie", titre: "Collectivités", texte: "Services adaptés aux administrations et collectivités locales." },
      ],
    },
    {
      blockType: "galerie",
      surtitre: "Nos réalisations professionnelles",
      titre: "Des locaux rendus vides et propres",
      texte: "Découvrez quelques exemples de nos interventions en milieu professionnel. Faites glisser la poignée pour comparer.",
      boutonTexte: "Voir toutes nos réalisations",
      boutonLien: "/realisations",
      photos: [
        {
          titre: "Local professionnel",
          paysage: true,
          avantRepli: "/v/pro-avant.webp",
          apresRepli: "/v/pro-apres.webp",
          alt: "Bureaux d'un local professionnel débarrassés",
        },
        {
          titre: "Local associatif",
          paysage: false,
          avantRepli: "/asso-avant.jpg",
          apresRepli: "/asso-apres.jpg",
          alt: "Local associatif vidé et nettoyé",
        },
      ],
    },
    {
      blockType: "texteEncadre",
      surtitre: "Partenaire de vos projets",
      titre: "Un partenaire rodé aux contraintes professionnelles",
      paragraphes: [
        {
          texte:
            "Nous accompagnons les entreprises, commerces et collectivités dans leurs projets de débarras et de réaménagement. Que ce soit pour une fermeture, un déménagement, une rénovation ou un simple besoin de libérer de l'espace, nous proposons des solutions professionnelles adaptées à votre activité.",
        },
        {
          texte:
            "Notre équipe est rodée aux contraintes professionnelles : respect des délais, intervention en dehors des heures d'ouverture si nécessaire, discrétion et efficacité maximale pour minimiser l'impact sur votre activité.",
        },
        {
          texte:
            "Nous travaillons régulièrement avec des [agences immobilières](/secteurs/agences-immobilieres), des [administrateurs de biens](/secteurs/administrateurs-immeubles), des [notaires](/secteurs/successions-notaires) et des [mandataires judiciaires](/secteurs/mandataires-judiciaires) pour des missions de débarras de locaux professionnels et associatifs.",
        },
      ],
      encadreTitre: "Avantages pour les professionnels",
      puces: [
        { texte: "Intervention rapide et planifiée selon vos contraintes" },
        { texte: "Devis détaillé et transparent adapté aux professionnels" },
        { texte: "Possibilité d'intervention en dehors des heures d'ouverture" },
        { texte: "Assurance responsabilité civile professionnelle" },
        { texte: "Facturation avec mention légale pour déduction fiscale" },
      ],
      elements: [
        {
          icone: "boutique",
          titre: "Entreprises & commerces",
          texte:
            "Fermeture de magasin, rénovation, changement d'activité : nous gérons l'évacuation complète de vos locaux professionnels.",
        },
        {
          icone: "mairie",
          titre: "Collectivités",
          texte:
            "Services adaptés aux mairies, écoles, hôpitaux et autres établissements publics avec respect des procédures administratives.",
          lien: "/secteurs/collectivites-administrations",
        },
      ],
    },
    {
      blockType: "faq",
      surtitre: "Questions fréquentes",
      titre: "Vos questions",
      texte: "Horaires, certificats, types de locaux : l'essentiel avant votre devis.",
      questions: [
        {
          question: "Proposez-vous des interventions hors horaires d'ouverture ?",
          reponse:
            "Oui, nous pouvons intervenir en dehors des horaires d'ouverture pour minimiser l'impact sur votre activité professionnelle. Contactez-nous pour organiser une intervention adaptée.",
        },
        {
          question: "Délivrez-vous des certificats de destruction ?",
          reponse:
            "Oui, nous délivrons des certificats de destruction pour tous les documents et matériels sensibles. Nous respectons les normes RGPD pour la destruction d'archives.",
        },
        {
          question: "Quels types de locaux professionnels débarrassez-vous ?",
          reponse:
            "Nous intervenons pour tous types de locaux : boutiques, restaurants, hôtels, bureaux, entrepôts, administrations et collectivités locales.",
        },
      ],
    },
  ],
  ctaTitre: "Projet de débarras professionnel ?",
  ctaTexte: "Contactez-nous pour discuter de votre projet et obtenir un devis adapté.",
  seoTitre: "Débarras Professionnels Corse | Locaux, Bureaux, Entrepôts",
  seoDescription:
    "Service de débarras professionnels en Corse. Locaux commerciaux, bureaux, entrepôts. Destruction archives RGPD, certificats. Tarifs pros.",
};

export default page;
