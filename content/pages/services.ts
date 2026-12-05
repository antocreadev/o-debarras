import type { PageDoc } from "@/lib/pages/types";

const page: PageDoc = {
  nom: "Services (page générale)",
  chemin: "services",
  modele: "page",
  ordre: 1,
  surtitre: "Nos services",
  titre: "Des solutions complètes de débarras en Corse",
  texte:
    "Ò Débarras vous accompagne dans tous vos projets de débarras avec professionnalisme, efficacité et discrétion. De la simple évacuation de meubles aux situations les plus complexes, nous avons la solution adaptée à vos besoins.",
  filAriane: "Services",
  bouton: "Devis gratuit",
  imageRepli: "/v/hero-paysage.jpg",
  imageAlt: "Camion d'Ò Débarras chargé de meubles et d'encombrants",
  encadre: { type: "services" },
  sections: [
    {
      blockType: "services",
      surtitre: "Trois services",
      titre: "Une réponse adaptée à chaque situation",
      texte: "Particuliers, situations sensibles ou professionnels : chaque intervention a sa méthode, la même équipe et le même soin.",
      boutonTexte: "Découvrir ce service",
      services: [
        {
          titre: "Débarras pour les Particuliers",
          lien: "/services/particuliers",
          imageRepli: "/v/particulier-apres.webp",
          imageAlt: "Chambre entièrement vidée par Ò Débarras chez un particulier",
          paysage: false,
          texte:
            "Nous intervenons chez les particuliers pour tous types de débarras : appartements, maisons, caves, greniers, garages. Notre équipe prend en charge l'intégralité du processus, du tri au transport, en passant par le recyclage responsable.",
          puces: [
            { texte: "Intervention rapide sous 48h" },
            { texte: "Devis gratuit et sans engagement" },
            { texte: "Tri et recyclage systématique" },
            { texte: "Nettoyage après débarras" },
            { texte: "Respect de votre intimité" },
          ],
        },
        {
          titre: "Syndrome de Diogène & Syllogomanie",
          lien: "/services/diogene",
          imageRepli: "/v/diogene-apres.webp",
          imageAlt: "Pièce remise en état après une intervention discrète",
          paysage: false,
          texte:
            "Nous sommes spécialisés dans la prise en charge des situations complexes liées au syndrome de Diogène et à la syllogomanie. Notre approche est empreinte de respect, de discrétion et de professionnalisme pour accompagner les personnes concernées et leurs proches.",
          puces: [
            { texte: "Équipe formée et sensibilisée" },
            { texte: "Discrétion absolue garantie" },
            { texte: "Accompagnement psychologique possible" },
            { texte: "Intervention progressive et respectueuse" },
            { texte: "Coordination avec les services sociaux" },
          ],
        },
        {
          titre: "Débarras pour les Professionnels",
          lien: "/services/professionnels",
          imageRepli: "/v/pro-apres.webp",
          imageAlt: "Bureau professionnel vidé et rendu propre par Ò Débarras",
          paysage: true,
          texte:
            "Nous accompagnons les entreprises, commerces, bureaux et locaux professionnels dans leurs projets de débarras. Que ce soit pour un déménagement, une fermeture, une rénovation ou une simple réorganisation, nous adaptons nos services à vos contraintes professionnelles.",
          puces: [
            { texte: "Intervention hors horaires d'ouverture" },
            { texte: "Gestion des archives et destruction sécurisée" },
            { texte: "Débarras de matériel informatique" },
            { texte: "Certificats de destruction" },
            { texte: "Respect des normes RGPD" },
          ],
        },
      ],
    },
    {
      blockType: "cartes",
      style: "cases",
      colonnes: "3",
      surtitre: "Ce que nous prenons en charge",
      titre: "Que débarrassons-nous ?",
      texte:
        "Notre mission est de débarrasser tous types de logements et locaux en Corse, en prenant en charge une variété d'objets avec professionnalisme et discrétion.",
      elements: [
        { icone: "canape", titre: "Mobiliers et bibelots", texte: "Tous types de meubles et objets décoratifs" },
        { icone: "ordinateur", titre: "Électroménager & Informatique", texte: "Appareils électriques et électroniques" },
        { icone: "livre", titre: "Livres & Archives", texte: "Documentation, livres, archives professionnelles" },
        { icone: "vetement", titre: "Linge & Textiles", texte: "Vêtements, rideaux, tissus d'ameublement" },
        { icone: "arbre", titre: "Gravats & Déchets verts", texte: "Matériaux de construction, végétaux" },
      ],
      finTitre: "Autre chose ?",
      finTexte: "Décrivez-nous ce qu'il faut évacuer, nous vous dirons comment nous pouvons le prendre en charge.",
      finLienTexte: "Nous écrire",
      finLien: "/contact",
    },
    {
      blockType: "etapes",
      style: "frise",
      surtitre: "Mode d'emploi",
      titre: "Comment demander un débarras ?",
      texte: "Cinq étapes simples, du premier appel aux lieux rendus propres. Le devis est gratuit et sans engagement.",
      boutonTexte: "Demander un devis",
      boutonLien: "/contact",
      elements: [
        {
          titre: "Contactez-nous",
          texte:
            "Appelez-nous au {telephone} ou remplissez notre [formulaire de contact](/contact) en ligne. Décrivez brièvement votre situation.",
        },
        {
          titre: "Visite d'évaluation",
          texte: "Nous organisons une visite gratuite pour évaluer le volume à débarrasser et les spécificités de l'intervention.",
        },
        {
          titre: "Recevez votre devis",
          texte: "Nous vous remettons un devis détaillé et transparent, sans frais cachés. Le devis est gratuit et sans engagement.",
        },
        {
          titre: "Planification de l'intervention",
          texte: "Une fois le devis accepté, nous fixons ensemble une date d'intervention qui vous convient.",
        },
        {
          titre: "Débarras et nettoyage",
          texte: "Notre équipe effectue le débarras complet, trie les objets pour le recyclage et nettoie les lieux après l'intervention.",
        },
      ],
    },
    {
      blockType: "engagement",
      surtitre: "Environnement",
      titre: "Trier, recycler, valoriser",
      texte:
        "Chez Ò Débarras, nous sommes profondément engagés dans une démarche éco-responsable. Chaque intervention est l'occasion de trier, recycler et valoriser un maximum d'objets et de matériaux.",
      elements: [
        {
          icone: "recyclage",
          titre: "Tri systématique",
          texte: "Nous séparons les objets réutilisables, recyclables et les déchets ultimes pour optimiser leur traitement.",
        },
        {
          icone: "recyclage",
          titre: "Partenariats locaux",
          texte: "Nous travaillons avec des associations et recycleries corses pour donner une seconde vie aux objets.",
        },
        {
          icone: "recyclage",
          titre: "Traçabilité",
          texte: "Nous vous fournissons des certificats de traitement et de recyclage pour une transparence totale.",
        },
      ],
    },
  ],
  seoTitre: "Services de Débarras Corse | Particuliers & Professionnels",
  seoDescription:
    "Tous nos services de débarras en Corse : particuliers, professionnels, syndrome de Diogène. Tri, recyclage, devis gratuit 48h.",
};

export default page;
