import type { PageDoc } from "@/lib/pages/types";

const page: PageDoc = {
  nom: "Services · Syndrome de Diogène",
  chemin: "services/diogene",
  modele: "page",
  ordre: 4,
  surtitre: "Intervention spécialisée",
  titre: "Syndrome de Diogène",
  texte: "Intervention spécialisée avec discrétion et respect pour les cas de syndrome de Diogène et syllogomanie.",
  filAriane: "Syndrome de Diogène",
  bouton: "Contact confidentiel",
  imageRepli: "/v/equipe-toit.webp",
  imageAlt: "L'équipe Ò Débarras en tenue de protection",
  encadre: {
    type: "telephone",
    titre: "Évaluation confidentielle",
    texte:
      "Un premier contact pour comprendre la situation et établir un plan d'action. Nous intervenons dans toute la Corse.",
  },
  sections: [
    {
      blockType: "cartes",
      style: "cases",
      colonnes: "2",
      surtitre: "Notre engagement",
      titre: "Une approche professionnelle et humaine",
      elements: [
        {
          icone: "coeur",
          titre: "Accompagnement personnalisé",
          texte: "Une approche humaine et bienveillante adaptée à chaque situation.",
        },
        { icone: "bouclier", titre: "Discrétion absolue", texte: "Intervention discrète et respectueuse de la vie privée." },
        { icone: "equipe", titre: "Équipe formée", texte: "Professionnels spécialement formés aux situations sensibles." },
        {
          icone: "medaille",
          titre: "Mandataires judiciaires",
          texte: "Collaboration avec les services sociaux et mandataires.",
          lien: "/secteurs/mandataires-judiciaires",
        },
      ],
    },
    {
      blockType: "intro",
      surtitre: "Comprendre",
      titre: "Comprendre le syndrome de Diogène",
      paragraphes: [
        {
          texte:
            "Le syndrome de Diogène est un trouble du comportement caractérisé par une accumulation excessive d'objets et un isolement social. Cette situation nécessite une intervention professionnelle et respectueuse.",
        },
        {
          texte:
            "Notre équipe est spécialement formée pour intervenir dans ces situations sensibles. Nous travaillons en étroite collaboration avec les services sociaux, les familles et les mandataires judiciaires pour assurer une prise en charge globale et respectueuse de la personne.",
        },
        {
          texte:
            "Chaque intervention est menée avec une discrétion absolue, dans le respect de la dignité et de l'intimité des personnes concernées. Nous comprenons la complexité émotionnelle de ces situations.",
        },
      ],
      encadreTitre: "Confidentialité & respect",
      encadre:
        "Nous garantissons une discrétion totale lors de nos interventions. Notre équipe travaille en tenue discrète et utilise des véhicules banalisés. Chaque membre de notre équipe est tenu au secret professionnel et formé à la gestion de situations sensibles.",
    },
    {
      blockType: "etapes",
      style: "frise",
      surtitre: "Notre processus",
      titre: "Notre processus d'intervention",
      texte:
        "Une intervention progressive et respectueuse, coordonnée avec les services sociaux, les familles et les mandataires judiciaires.",
      elements: [
        { titre: "Évaluation confidentielle", texte: "Premier contact pour comprendre la situation et établir un plan d'action." },
        {
          titre: "Coordination",
          texte: "Collaboration avec les services sociaux, familles et professionnels de santé si nécessaire.",
        },
        { titre: "Intervention respectueuse", texte: "Débarras progressif et organisé avec tri méticuleux des objets." },
        { titre: "Nettoyage complet", texte: "Remise en état du logement avec nettoyage approfondi et désinfection." },
      ],
    },
    {
      blockType: "galerie",
      surtitre: "Nos interventions",
      titre: "Retrouver un lieu de vie",
      texte: "Exemples d'interventions menées avec discrétion et professionnalisme. Faites glisser la poignée pour comparer.",
      boutonTexte: "Voir toutes nos réalisations",
      boutonLien: "/realisations",
      photos: [
        {
          titre: "Chambre remise en état",
          paysage: false,
          avantRepli: "/v/diogene-avant.webp",
          apresRepli: "/v/diogene-apres.webp",
          alt: "Chambre d'un logement encombré remise en état",
        },
        {
          titre: "Pièce dégagée et nettoyée",
          paysage: false,
          avantRepli: "/dio-avant.jpg",
          apresRepli: "/dio-apres.jpg",
          alt: "Pièce encombrée dégagée et nettoyée",
        },
      ],
    },
    {
      blockType: "faq",
      surtitre: "Questions fréquentes",
      titre: "Vos questions",
      texte: "Des réponses simples. Pour tout le reste, nous sommes joignables en toute confidentialité.",
      questions: [
        {
          question: "Qu'est-ce que le syndrome de Diogène ?",
          reponse:
            "Le syndrome de Diogène est un trouble comportemental caractérisé par une accumulation excessive d'objets et un défaut d'hygiène. Notre équipe est formée pour intervenir avec discrétion et respect dans ces situations complexes.",
        },
        {
          question: "Comment se déroule une intervention Diogène ?",
          reponse:
            "Notre intervention est progressive et respectueuse. Nous travaillons en collaboration avec les services sociaux et mandataires judiciaires. La discrétion absolue est garantie.",
        },
        {
          question: "Intervenez-vous dans toute la Corse ?",
          reponse:
            "Oui, nous intervenons dans toute la Corse pour les cas de syndrome de Diogène et syllogomanie. Contactez-nous au {telephone} pour une évaluation confidentielle.",
        },
      ],
    },
  ],
  ctaTitre: "Besoin d'aide ?",
  ctaTexte:
    "Contactez-nous en toute confidentialité. Nous sommes là pour vous aider avec professionnalisme et bienveillance.",
  seoTitre: "Syndrome de Diogène Corse | Intervention Spécialisée Discrète",
  seoDescription:
    "Intervention spécialisée syndrome de Diogène et syllogomanie en Corse. Équipe formée, discrétion absolue, accompagnement respectueux.",
};

export default page;
