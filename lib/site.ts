export const site = {
  name: "Ò Débarras",
  phoneDisplay: "07 84 71 73 01",
  phoneHref: "tel:+33784717301",
  email: "odebarras2b@gmail.com",
  instagram: "https://www.instagram.com/odebarras/",
  instagramHandle: "@odebarras",
  facebook: "https://www.facebook.com/people/ò-débarras/61580426932164/",
  googleReviews: "https://share.google/9YV6aX2d34jUUCAcZ",
} as const;

export const services = [
  {
    name: "Particuliers",
    href: "/services/particuliers",
    description: "Maisons, appartements, caves, greniers, garages, successions",
  },
  {
    name: "Syndrome de Diogène",
    href: "/services/diogene",
    description: "Logements très encombrés, avec discrétion et méthode",
  },
  {
    name: "Professionnels",
    href: "/services/professionnels",
    description: "Locaux commerciaux, bureaux, entrepôts, archives",
  },
] as const;

export const sectors = [
  { name: "Successions & notaires", href: "/secteurs/successions-notaires" },
  { name: "Agences immobilières", href: "/secteurs/agences-immobilieres" },
  { name: "Mandataires judiciaires", href: "/secteurs/mandataires-judiciaires" },
  { name: "Administrateurs d'immeubles", href: "/secteurs/administrateurs-immeubles" },
  { name: "Sinistres & assurances", href: "/secteurs/sinistres-assurances" },
  {
    name: "Collectivités & administrations",
    href: "/secteurs/collectivites-administrations",
  },
] as const;
