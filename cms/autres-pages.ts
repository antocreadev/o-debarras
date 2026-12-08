import type { Field, GlobalConfig } from "payload";

const nbsp = " ";

/** Textes actuels des pages Contact, Réalisations et Zones : valeurs de départ de l'admin et repli du site. */
export const AUTRES_PAGES = {
  contactTitre: "Nous contacter",
  contactTexte: `Besoin d'un devis gratuit ou d'informations${nbsp}? Contactez-nous par téléphone, email ou sur les réseaux sociaux.`,
  contactJoindreTitre: "Un appel ou un email, c'est tout",
  contactJoindreTexte: `Pas de formulaire${nbsp}: vous parlez directement à l'équipe. Décrivez votre besoin, nous vous répondons avec un devis gratuit et sans engagement.`,
  contactUrgenceTitre: `Une urgence${nbsp}?`,
  contactUrgenceTexte: `Besoin d'une intervention urgente${nbsp}? Nous pouvons intervenir sous 48 h dans toute la Corse.`,
  contactEnsuiteTitre: `Et ensuite${nbsp}?`,
  contactEnsuiteTexte: "Un processus simple et transparent en 3 étapes.",
  contactCtaTitre: "Parlons de votre débarras",
  contactSeoTitre: "Contact Ò Débarras Corse | Devis Gratuit 07 84 71 73 01",
  contactSeoDescription: "Contactez Ò Débarras pour un devis gratuit : 07 84 71 73 01 ou odebarras2b@gmail.com. Basés à Bastia, nous intervenons rapidement dans toute la Corse.",

  realisationsTitre: "Nos réalisations",
  realisationsTexte: "Découvrez nos transformations avant/après et la qualité de notre travail, chantier par chantier, partout en Corse.",
  realisationsUneTitre: "Chaque chantier, avant et après notre passage",
  realisationsGalerieTitre: "D'autres transformations",
  realisationsConsigne: "Faites glisser la poignée sur chaque photo pour comparer.",
  realisationsSeoTitre: "Réalisations Ò Débarras Corse | Photos Avant/Après",
  realisationsSeoDescription: "Découvrez nos réalisations de débarras en Corse. Photos avant/après de maisons, caves, logements Diogène et locaux professionnels.",

  zonesTitre: "Présents partout en Corse",
  zonesTexte: "Du Cap Corse à Bonifacio, de la Balagne à la Côte Orientale, nous intervenons sur l'ensemble du territoire insulaire.",
  zonesCarteTitre: "Choisissez votre zone",
  zonesCarteTexte: "Touchez une zone ou un point sur la carte pour voir toutes ses communes. Nous intervenons dans chacune d'elles, même dans les villages isolés.",
  zonesCtaTitre: `Une question sur notre zone d'intervention${nbsp}?`,
  zonesCtaTexte: "Contactez-nous pour savoir si nous intervenons dans votre commune.",
  zonesSeoTitre: "Zones d'intervention : débarras partout en Corse | Ò Débarras",
  zonesSeoDescription: "Ò Débarras intervient dans toute la Corse : Bastia, Ajaccio, Porto-Vecchio, Corte, Calvi, Bonifacio et toutes les communes de Haute-Corse et de Corse-du-Sud.",
};

export type AutresPagesData = typeof AUTRES_PAGES;
type Cle = keyof AutresPagesData;

const texte = (name: Cle, label: string, long = false): Field =>
  long
    ? { name, label, type: "textarea", required: true, defaultValue: AUTRES_PAGES[name], admin: { rows: 2 } }
    : { name, label, type: "text", required: true, defaultValue: AUTRES_PAGES[name] };

const google = (prefixe: "contact" | "realisations" | "zones"): Field[] => [
  { type: "collapsible", label: "Dans Google", admin: { initCollapsed: true, description: "Ce que Google affiche pour cette page dans ses résultats." }, fields: [
    { ...texte(`${prefixe}SeoTitre` as Cle, "Titre dans Google"), admin: { description: "60 à 70 caractères environ." } } as Field,
    { ...texte(`${prefixe}SeoDescription` as Cle, "Description dans Google", true), admin: { rows: 3, description: "150 caractères environ." } } as Field,
  ] },
];

const rafraichir = async ({ doc }: { doc: unknown }) => {
  try {
    const { revalidatePath } = await import("next/cache");
    revalidatePath("/", "layout");
  } catch {}
  return doc;
};

export const AutresPages: GlobalConfig = {
  slug: "autresPages",
  label: "Pages Contact, Réalisations et Zones",
  access: { read: () => true },
  admin: {
    group: "Site internet",
    description: "Les textes des pages Contact, Réalisations et Zones. Les coordonnées, les chantiers et les communes se gèrent dans leurs rubriques.",
  },
  hooks: { afterChange: [rafraichir] },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Contact",
          fields: [
            texte("contactTitre", "Grand titre"),
            texte("contactTexte", "Phrase sous le grand titre", true),
            texte("contactJoindreTitre", "Section « Nous joindre » : titre"),
            texte("contactJoindreTexte", "Section « Nous joindre » : texte", true),
            texte("contactUrgenceTitre", "Section « Intervention rapide » : titre"),
            texte("contactUrgenceTexte", "Section « Intervention rapide » : texte", true),
            texte("contactEnsuiteTitre", "Section « Notre processus » : titre"),
            texte("contactEnsuiteTexte", "Section « Notre processus » : texte", true),
            texte("contactCtaTitre", "Bandeau vert en bas de page : titre"),
            ...google("contact"),
          ],
        },
        {
          label: "Réalisations",
          fields: [
            texte("realisationsTitre", "Grand titre"),
            texte("realisationsTexte", "Phrase sous le grand titre", true),
            texte("realisationsUneTitre", "Titre des chantiers à la une"),
            texte("realisationsGalerieTitre", "Titre de la galerie"),
            texte("realisationsConsigne", "Petite phrase sous ces titres"),
            ...google("realisations"),
          ],
        },
        {
          label: "Zones",
          fields: [
            texte("zonesTitre", "Grand titre"),
            texte("zonesTexte", "Phrase sous le grand titre", true),
            texte("zonesCarteTitre", "Carte : titre"),
            texte("zonesCarteTexte", "Carte : texte", true),
            texte("zonesCtaTitre", "Bandeau vert en bas de page : titre"),
            texte("zonesCtaTexte", "Bandeau vert en bas de page : texte", true),
            ...google("zones"),
          ],
        },
      ],
    },
  ],
};
