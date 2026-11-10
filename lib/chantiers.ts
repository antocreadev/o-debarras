/**
 * Carnet de route : interventions réelles publiées sur Instagram (@odebarras).
 * Textes réécrits à partir des légendes de Kevin ; chiffres repris tels quels.
 * Le nom corse n'est indiqué que lorsqu'il figure sur le panneau filmé
 * (ou qu'il est le nom officiel bilingue de la commune).
 */
export type Chantier = {
  slug: string;
  village: string;
  corse?: string;
  /** Troisième ligne du panneau : commune ou micro-région */
  commune: string;
  /** Zone, pour le filtre et la carte */
  secteur: "Pays bastiais" | "Cap Corse" | "Pays ajaccien" | "Plaine orientale" | "Balagne" | "Ouest" | "Sud";
  titre: string;
  recit: string;
  chiffres: { valeur: string; unite: string }[];
  image: string;
  /** Proportions de l'image recadrée (largeur / hauteur) */
  ratio: number;
  instagram: string;
  /** Coordonnées approximatives du village */
  carte: { lon: number; lat: number };
};

const ig = (id: string) => `https://www.instagram.com/odebarras/reel/${id}/`;
const igp = (id: string) => `https://www.instagram.com/odebarras/p/${id}/`;

export const chantiers: Chantier[] = [
  {
    slug: "ajaccio-cours-napoleon",
    village: "Ajaccio",
    corse: "Aiacciu",
    commune: "Cours Napoléon",
    secteur: "Pays ajaccien",
    titre: "Quatre-vingts ans d'accumulation, et un piano par l'escalier",
    recit:
      "Deux appartements au 4ᵉ et au 5ᵉ étage, chaque placard plein. Tout a été trié puis évacué, jusqu'au piano de 280 kg descendu à la main. Le logement est prêt à être mis en vente.",
    chiffres: [
      { valeur: "8", unite: "fourgons" },
      { valeur: "280", unite: "kg de piano" },
    ],
    image: "/chantiers/ajaccio-cours-napoleon.webp",
    ratio: 640 / 527,
    instagram: ig("DfRbzEhqyJW"),
    carte: { lon: 8.7386, lat: 41.9192 },
  },
  {
    slug: "borgo-19-camions",
    village: "Borgo",
    commune: "Haute-Corse",
    secteur: "Plaine orientale",
    titre: "Le plus gros chantier de l'année",
    recit:
      "Dix-neuf rotations de camion et un tri énorme sur place : chaque objet orienté vers la bonne filière avant de partir en déchetterie spécialisée.",
    chiffres: [
      { valeur: "19", unite: "camions" },
      { valeur: "200", unite: "m³ et plus" },
    ],
    image: "/chantiers/borgo-19-camions.webp",
    ratio: 640 / 545,
    instagram: ig("DWraJJlChG8"),
    carte: { lon: 9.426, lat: 42.554 },
  },
  {
    slug: "bastia-grenier-toits",
    village: "Bastia",
    commune: "Centre-ville",
    secteur: "Pays bastiais",
    titre: "Un grenier sur les toits, soixante ans de vie dedans",
    recit:
      "Accès par une trappe, en tenue de protection, au-dessus des toits du centre-ville. Plus de soixante ans d'accumulation sortis pièce par pièce.",
    chiffres: [{ valeur: "60", unite: "ans d'accumulation" }],
    image: "/chantiers/bastia-grenier-toits.webp",
    ratio: 1,
    instagram: igp("DKuaW2DIZCj"),
    carte: { lon: 9.4509, lat: 42.6973 },
  },
  {
    slug: "pietranera",
    village: "Pietranera",
    commune: "Commune de San-Martino-di-Lota",
    secteur: "Pays bastiais",
    titre: "Une maison laissée à l'abandon",
    recit:
      "Des années de déchets et de débris accumulés. Trois jours de travail pour tout trier, charger et rendre les lieux entièrement vides.",
    chiffres: [
      { valeur: "12", unite: "fourgons" },
      { valeur: "3", unite: "jours" },
    ],
    image: "/chantiers/pietranera.webp",
    ratio: 640 / 562,
    instagram: ig("DeEygVPIJXg"),
    carte: { lon: 9.458, lat: 42.725 },
  },
  {
    slug: "adamu-cap-corse",
    village: "Adamu",
    corse: "Paesolu di Cagnanu",
    commune: "Cap Corse",
    secteur: "Cap Corse",
    titre: "Trois étages et une cave, loin de toute déchetterie",
    recit:
      "Une maison de village sur trois niveaux. Dans le Cap, chaque aller-retour se prépare : l'équipe s'occupe de toute la logistique.",
    chiffres: [{ valeur: "80", unite: "m³ évacués" }],
    image: "/chantiers/adamu-cap-corse.webp",
    ratio: 640 / 647,
    instagram: ig("Dd4d3_QqNjK"),
    carte: { lon: 9.435, lat: 42.875 },
  },
  {
    slug: "ajaccio-general-leclerc",
    village: "Ajaccio",
    corse: "Aiacciu",
    commune: "Cours du Général-Leclerc",
    secteur: "Pays ajaccien",
    titre: "Un 3ᵉ étage, à deux heures et demie de route",
    recit:
      "Plus de 90 m³ d'objets, de meubles et d'encombrants. Plusieurs objets ont été récupérés pour une seconde vie.",
    chiffres: [
      { valeur: "90", unite: "m³ et plus" },
      { valeur: "2 h 30", unite: "de route" },
    ],
    image: "/chantiers/ajaccio-general-leclerc.webp",
    ratio: 640 / 1136,
    instagram: ig("DcQWDlzKyeM"),
    carte: { lon: 8.731, lat: 41.925 },
  },
  {
    slug: "meria",
    village: "Meria",
    commune: "Cap Corse",
    secteur: "Cap Corse",
    titre: "Une maison et ses trois caves après un achat",
    recit:
      "Plusieurs décennies d'objets accumulés. Après notre passage, les nouveaux propriétaires commencent une nouvelle étape de l'histoire de la maison.",
    chiffres: [{ valeur: "80", unite: "m³ évacués" }],
    image: "/chantiers/meria.webp",
    ratio: 640 / 853,
    instagram: ig("DbpauTmKIvb"),
    carte: { lon: 9.452, lat: 42.93 },
  },
  {
    slug: "cardo",
    village: "Cardo",
    commune: "Commune de Bastia",
    secteur: "Pays bastiais",
    titre: "Route étroite, escaliers, et un piano",
    recit:
      "Peu de place pour manœuvrer. Trois fourgons d'encombrants et un piano descendu par les escaliers, en sécurité.",
    chiffres: [
      { valeur: "3", unite: "fourgons" },
      { valeur: "1", unite: "piano" },
    ],
    image: "/chantiers/cardo.webp",
    ratio: 640 / 426,
    instagram: ig("Da2UbtTsc0m"),
    carte: { lon: 9.43, lat: 42.705 },
  },
  {
    slug: "murato",
    village: "Murato",
    corse: "Muratu",
    commune: "Nebbiu",
    secteur: "Pays bastiais",
    titre: "Une maison vide pour le jour de la signature",
    recit:
      "Une cave remise en état à Murato, puis une vieille maison à Taglio-Isolaccio à vider avant la vente. Intervention réalisée sous 48 h après l'appel.",
    chiffres: [{ valeur: "48 h", unite: "après l'appel" }],
    image: "/chantiers/murato.webp",
    ratio: 640 / 443,
    instagram: ig("DaHx3LWKjsE"),
    carte: { lon: 9.329, lat: 42.578 },
  },
  {
    slug: "cargese",
    village: "Cargèse",
    corse: "Carghjese",
    commune: "Corse-du-Sud",
    secteur: "Ouest",
    titre: "Deux jours dans un décor de carte postale",
    recit:
      "Une maison entièrement débarrassée, loin des déchetteries. Les encombrants sont triés puis évacués vers des centres agréés.",
    chiffres: [{ valeur: "2", unite: "jours" }],
    image: "/chantiers/cargese.webp",
    ratio: 640 / 850,
    instagram: ig("Dc_xmEHKs0z"),
    carte: { lon: 8.596, lat: 42.135 },
  },
  {
    slug: "gianuccio",
    village: "Gianuccio",
    corse: "Ghjanucciu",
    commune: "Commune de Monacia-d'Aullène",
    secteur: "Sud",
    titre: "Un client qui nous rappelle, à 3 h 30 de route",
    recit:
      "Deuxième intervention dans ce village isolé du Sud. La première : retirer la laine de verre des combles et la déposer dans une recyclerie spécialisée.",
    chiffres: [{ valeur: "3 h 30", unite: "de route" }],
    image: "/chantiers/gianuccio.webp",
    ratio: 640 / 849,
    instagram: ig("Dar-OOYsEGi"),
    carte: { lon: 9.02, lat: 41.53 },
  },
  {
    slug: "bastia-general-de-gaulle",
    village: "Bastia",
    commune: "Boulevard Général-de-Gaulle",
    secteur: "Pays bastiais",
    titre: "200 m² au dernier étage, des meubles livrés en Italie",
    recit:
      "Vue sur la place Saint-Nicolas, stationnement compliqué, volume important. Une partie du mobilier est partie en Italie à la demande du client, le reste a été vidé et évacué.",
    chiffres: [{ valeur: "200", unite: "m² vidés" }],
    image: "/chantiers/bastia-general-de-gaulle.webp",
    ratio: 640 / 852,
    instagram: ig("DZLAcLSqJkW"),
    carte: { lon: 9.448, lat: 42.7 },
  },
];

/** Étapes du panneau animé de la page d'accueil */
export const heroStops = [
  "bastia-grenier-toits",
  "borgo-19-camions",
  "ajaccio-cours-napoleon",
  "pietranera",
  "cardo",
].map((slug) => chantiers.find((c) => c.slug === slug)!);

/** Villages traversés, pour le bandeau de plaques */
export const villagesTraverses: { nom: string; sous?: string; commune?: string }[] = [
  { nom: "Ajaccio", sous: "Aiacciu" },
  { nom: "Bastia" },
  { nom: "Ersa", commune: "Cap Corse" },
  { nom: "Calenzana", sous: "Calinzana" },
  { nom: "Cargèse", sous: "Carghjese" },
  { nom: "Borgo" },
  { nom: "Meria", commune: "Cap Corse" },
  { nom: "Porto-Vecchio", sous: "Portivechju" },
  { nom: "Gianuccio", sous: "Ghjanucciu" },
  { nom: "Campile", commune: "Haute-Corse" },
  { nom: "Murato", sous: "Muratu" },
  { nom: "Macinaggio", commune: "Cap Corse" },
  { nom: "Moriani" },
  { nom: "Biguglia" },
  { nom: "L'Île-Rousse", sous: "L'Isula" },
  { nom: "Palombaggia", commune: "Corse-du-Sud" },
  { nom: "Lupino", commune: "Bastia" },
  { nom: "Orneto", commune: "Haute-Corse" },
];
