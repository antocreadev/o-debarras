/** Navigation du site : en-tête, menu mobile et pied de page. */
export type NavLink = { label: string; href: string; text?: string };
export type NavItem = NavLink & { children?: NavLink[] };

export const services: NavLink[] = [
  { label: "Particuliers", href: "/services/particuliers", text: "Maisons, appartements, caves, successions" },
  { label: "Professionnels", href: "/services/professionnels", text: "Bureaux, commerces, entrepôts" },
  { label: "Syndrome de Diogène", href: "/services/diogene", text: "Intervention discrète et encadrée" },
];

export const secteurs: NavLink[] = [
  { label: "Successions & notaires", href: "/secteurs/successions-notaires" },
  { label: "Agences immobilières", href: "/secteurs/agences-immobilieres" },
  { label: "Administrateurs d'immeubles", href: "/secteurs/administrateurs-immeubles" },
  { label: "Mandataires judiciaires", href: "/secteurs/mandataires-judiciaires" },
  { label: "Sinistres & assurances", href: "/secteurs/sinistres-assurances" },
  { label: "Collectivités", href: "/secteurs/collectivites-administrations" },
];

export const nav: NavItem[] = [
  { label: "Services", href: "/services", children: [...services, { label: "Tous nos services", href: "/services" }] },
  { label: "Secteurs", href: "/secteurs/successions-notaires", children: secteurs },
  { label: "Réalisations", href: "/realisations" },
  { label: "Zones", href: "/zones" },
  { label: "Nos valeurs", href: "/valeurs" },
  { label: "Contact", href: "/contact" },
];
