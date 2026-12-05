import type { PageDoc } from "@/lib/pages/types";

const page: PageDoc = {
  nom: "Nos valeurs",
  chemin: "valeurs",
  modele: "page",
  ordre: 11,
  surtitre: "Nos valeurs",
  titre: "Les valeurs qui nous guident",
  texte:
    "Chez Ò Débarras, nos valeurs ne sont pas de simples mots. Elles sont le fondement de notre engagement quotidien envers nos clients et notre île, la Corse.",
  imageRepli: "/v/equipe-toit.webp",
  imageAlt: "L'équipe Ò Débarras en tenue de protection sur un chantier",
  filAriane: "Nos valeurs",
  bouton: "Devis gratuit",
  sections: [
    {
      blockType: "valeurs",
      surtitre: "Nos valeurs fondamentales",
      titre: "Quatre valeurs, à chaque intervention",
      texte:
        "Ponctualité, rapidité, discrétion et respect : ce que vous pouvez attendre de notre équipe, chez vous comme dans vos locaux.",
      imageRepli: "/v/adamu-apres.webp",
      imageAlt: "Une pièce vidée et rendue propre par Ò Débarras, à Adamu dans le Cap Corse",
      elements: [
        {
          icone: "horloge",
          titre: "Ponctualité",
          texte:
            "Le respect de vos horaires est notre priorité. Nous nous engageons à intervenir aux créneaux convenus et à respecter les délais annoncés. Votre temps est précieux, nous en sommes conscients.",
          engagement: "Intervention dans les 48 h suivant votre demande",
        },
        {
          icone: "eclair",
          titre: "Rapidité",
          texte:
            "Nos équipes sont formées pour travailler efficacement sans compromettre la qualité. Nous optimisons chaque intervention pour vous libérer rapidement de vos encombrants tout en assurant un travail soigné.",
          engagement: "Débarras complet en une seule intervention dans 95 % des cas",
        },
        {
          icone: "cadenas",
          titre: "Discrétion",
          texte:
            "Nous comprenons que certaines situations sont délicates. Notre équipe fait preuve d'une discrétion absolue, que ce soit pour des débarras après décès, des situations de syndrome de Diogène ou simplement par respect de votre vie privée.",
          engagement: "Confidentialité totale garantie par contrat",
        },
        {
          icone: "coeur",
          titre: "Respect",
          texte:
            "Le respect est au cœur de notre métier : respect des personnes, des biens, des lieux et de l'environnement. Nous traitons chaque intervention avec empathie et professionnalisme, quelle que soit la situation.",
          engagement: "Approche humaine et bienveillante dans toutes nos interventions",
        },
      ],
    },
    {
      blockType: "manifeste",
      surtitre: "Anti-gaspi",
      citation: "Nous ne sommes pas une association. Nous sommes une entreprise. Une entreprise engagée.",
      imageRepli: "/v/ig-DMFFVsPI3jG.webp",
      imageAlt: "Un fourgon Ò Débarras chargé de meubles et d'objets lors d'un débarras",
      elements: [
        { icone: "mains", titre: "Donner", texte: "Les meubles, objets et vêtements en bon état sont remis à des associations." },
        { icone: "recyclage", titre: "Recycler", texte: "Chaque matière est orientée vers la bonne filière, jusqu'à la recyclerie spécialisée." },
        { icone: "camion", titre: "Évacuer", texte: "Le reste part en déchetterie agréée. Les lieux sont rendus propres." },
      ],
    },
    {
      blockType: "engagements",
      surtitre: "Engagements",
      titre: "Nos engagements forts",
      texte:
        "Au-delà de nos valeurs fondamentales, nous prenons des engagements concrets qui font la différence dans la qualité de nos services.",
      avantRepli: "/v/borgo-avant.webp",
      apresRepli: "/v/borgo-apres.webp",
      lieu: "Borgo",
      legende: "Une rotation de camions et un tri énorme sur place, chaque matière orientée vers la bonne filière.",
      icone1: "recyclage",
      titre1: "Tri et recyclage des déchets",
      texte1:
        "Nous nous engageons à trier systématiquement tous les objets et matériaux collectés. Notre objectif : maximiser le recyclage et la valorisation, minimiser l'enfouissement.",
      puces1: [
        { texte: "Partenariats avec des centres de tri certifiés" },
        { texte: "Don aux associations locales (Emmaüs, Secours Populaire)" },
        { texte: "Recyclage des métaux, plastiques, bois et textiles" },
        { texte: "Traitement spécialisé des déchets dangereux (amiante, produits chimiques)" },
      ],
      lienTexte1: "Voir nos réalisations",
      lien1: "/realisations",
      image2Repli: "/v/diogene-apres.webp",
      image2Alt: "Un logement vidé avec discrétion par Ò Débarras",
      icone2: "bouclier",
      titre2: "Discrétion et respect de la confidentialité",
      texte2:
        "Votre vie privée est sacrée. Nous garantissons une confidentialité absolue sur toutes nos interventions, avec des protocoles stricts pour la gestion des documents et informations sensibles.",
      puces2: [
        { texte: "Destruction sécurisée des documents confidentiels" },
        { texte: "Respect des normes RGPD pour les données personnelles" },
        { texte: "Équipes formées au secret professionnel" },
        { texte: "Certificats de destruction sur demande" },
      ],
      cartes: [
        {
          icone: "medaille",
          titre: "Professionnalisme et qualité",
          texte:
            "Nous investissons continuellement dans la formation de nos équipes et l'amélioration de nos processus pour vous offrir un service irréprochable.",
          puces: [
            { texte: "Équipes formées et expérimentées" },
            { texte: "Matériel professionnel adapté" },
            { texte: "Assurance responsabilité civile professionnelle" },
            { texte: "Suivi qualité après chaque intervention" },
          ],
        },
        {
          icone: "equipe",
          titre: "Accompagnement personnalisé",
          texte:
            "Chaque situation est unique. Nous prenons le temps d'écouter vos besoins spécifiques et d'adapter notre intervention en conséquence.",
          puces: [
            { texte: "Écoute attentive de vos besoins" },
            { texte: "Conseils personnalisés" },
            { texte: "Flexibilité dans l'organisation" },
            { texte: "Disponibilité et réactivité" },
          ],
        },
      ],
    },
  ],
  seoTitre: "Nos Valeurs | Ò Débarras Corse | Ponctualité, Respect, Écologie",
  seoDescription:
    "Les valeurs d'Ò Débarras : ponctualité, rapidité, discrétion, respect, écologie. Service de débarras humain et responsable en Corse.",
};

export default page;
