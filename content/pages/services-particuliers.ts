import type { PageDoc } from "@/lib/pages/types";

const page: PageDoc = {
  nom: "Services · Particuliers",
  chemin: "services/particuliers",
  modele: "page",
  ordre: 2,
  surtitre: "Services particuliers",
  titre: "Débarras pour particuliers",
  texte: "Nous prenons en charge tous vos encombrants avec professionnalisme. Débarras de maisons, appartements, caves, greniers.",
  filAriane: "Particuliers",
  bouton: "Devis gratuit",
  imageRepli: "/v/cave-apres.webp",
  imageAlt: "Cave voûtée vidée et balayée par Ò Débarras",
  encadre: {
    type: "liste",
    titre: "Pourquoi nous choisir ?",
    points: [
      { texte: "Devis gratuit et sans engagement" },
      { texte: "Intervention rapide dans toute la Corse" },
      { texte: "Respect de l'environnement et recyclage" },
    ],
  },
  sections: [
    {
      blockType: "cartes",
      style: "grille",
      colonnes: "4",
      surtitre: "Nos services",
      titre: "Du grenier à la maison entière",
      texte: "Des solutions adaptées à tous vos besoins de débarras.",
      elements: [
        {
          icone: "maison",
          titre: "Maisons & Appartements",
          texte: "Débarras complet de votre logement, avec tri et évacuation de tous les encombrants.",
        },
        { icone: "carton", titre: "Caves & Greniers", texte: "Nettoyage et vidage de vos espaces de stockage encombrés." },
        { icone: "entrepot", titre: "Garages", texte: "Libérez de l'espace en évacuant tout ce qui encombre votre garage." },
        {
          icone: "equipe",
          titre: "Succession",
          texte: "Accompagnement professionnel lors du débarras d'une succession.",
          lien: "/secteurs/successions-notaires",
        },
      ],
    },
    {
      blockType: "photoTexte",
      surtitre: "Notre approche",
      titre: "Chaque situation est unique",
      imageRepli: "/v/equipe-toit.webp",
      imageAlt: "L'équipe Ò Débarras en tenue de protection sur un chantier",
      paragraphes: [
        {
          texte:
            "Que vous ayez besoin de vider une maison entière, de débarrasser une cave encombrée ou de libérer un grenier, notre équipe professionnelle intervient rapidement et efficacement.",
        },
        {
          texte:
            "Nous comprenons que chaque situation est unique. C'est pourquoi nous adaptons notre intervention à vos besoins spécifiques, tout en respectant vos biens et votre espace.",
        },
        {
          texte:
            "Notre service comprend le tri, l'évacuation, et le recyclage dans le respect de l'environnement. **Nous nous occupons de tout, de A à Z.**",
        },
      ],
    },
    {
      blockType: "galerie",
      surtitre: "Nos réalisations",
      titre: "Avant, après",
      texte: "Découvrez quelques exemples de nos interventions. Faites glisser la poignée pour comparer.",
      boutonTexte: "Voir toutes nos réalisations",
      boutonLien: "/realisations",
      photos: [
        {
          titre: "Logement nettoyé",
          paysage: false,
          avantRepli: "/v/particulier-avant.webp",
          apresRepli: "/v/particulier-apres.webp",
          alt: "Logement de particulier débarrassé",
        },
        {
          titre: "Cave transformée",
          paysage: true,
          avantRepli: "/v/cave-avant.webp",
          apresRepli: "/v/cave-apres.webp",
          alt: "Cave voûtée vidée et balayée",
        },
        {
          titre: "Grenier encombré",
          paysage: false,
          avantRepli: "/v/grenier-avant.webp",
          apresRepli: "/v/grenier-apres.webp",
          alt: "Grenier débarrassé",
        },
        {
          titre: "Garage libéré",
          paysage: false,
          avantRepli: "/v/garage-avant.webp",
          apresRepli: "/v/garage-apres.webp",
          alt: "Garage entièrement vidé",
        },
      ],
    },
    {
      blockType: "faq",
      surtitre: "Questions fréquentes",
      titre: "Vos questions",
      texte: "L'essentiel à savoir avant de demander votre devis.",
      questions: [
        {
          question: "Quels types de débarras proposez-vous pour les particuliers ?",
          reponse:
            "Nous intervenons pour tous types de débarras : maisons, appartements, caves, greniers, garages. Nous prenons en charge également les débarras de succession et après décès.",
        },
        {
          question: "Quel est le délai d'intervention ?",
          reponse:
            "Nous intervenons rapidement, généralement sous 48h. Contactez-nous au {telephone} pour un devis gratuit et sans engagement.",
        },
        {
          question: "Le tri et le recyclage sont-ils inclus ?",
          reponse:
            "Oui, nous effectuons un tri systématique et un recyclage responsable de tous les objets évacués. Le nettoyage après débarras est également inclus.",
        },
      ],
    },
  ],
  ctaTitre: "Besoin d'un débarras ?",
  ctaTexte: "Contactez-nous dès aujourd'hui pour un devis gratuit et sans engagement.",
  seoTitre: "Débarras Particuliers Corse | Maisons, Appartements, Caves",
  seoDescription:
    "Service de débarras particuliers en Corse. Intervention 48h pour maisons, appartements, caves, greniers. Débarras succession, tri recyclage. Devis gratuit.",
};

export default page;
