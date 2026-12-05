import type { GlobalConfig } from "payload";
import { aide } from "./accueil";

export const Infos: GlobalConfig = {
  slug: "infos",
  label: "Coordonnées",
  access: { read: () => true },
  admin: { group: "Site internet", description: "Téléphone, email et liens affichés partout sur le site (en-tête, boutons d'appel, pied de page).", preview: () => "/" },
  hooks: {
    afterChange: [
      async ({ doc }) => {
        try {
          const { revalidatePath } = await import("next/cache");
          revalidatePath("/", "layout");
        } catch {}
        return doc;
      },
    ],
  },
  fields: [
    aide("/admin/aide/pied.webp", "Le téléphone et l'email apparaissent dans les boutons d'appel, le grand encadré « Besoin d'un débarras ? » et le pied de page de toutes les pages."),
    { type: "row", fields: [
      { name: "telephone", label: "Téléphone", type: "text", required: true, defaultValue: "07 84 71 73 01" },
      { name: "email", label: "Email", type: "email", required: true, defaultValue: "odebarras2b@gmail.com" },
    ] },
    { name: "ville", label: "Ville", type: "text", defaultValue: "Bastia" },
    { name: "accroche", label: "Phrase d'accroche", type: "textarea", defaultValue: "Intervention rapide, discrète et respectueuse dans toute la Corse." },
    {
      name: "chiffres",
      label: "Chiffres clés (bandeau sous l'ouverture)",
      type: "array",
      admin: { description: "Dans un libellé comme « 52 avis Google », le nombre se met à jour tout seul avec le nombre d'avis indiqué plus bas." },
      maxRows: 4,
      labels: { singular: "Chiffre", plural: "Chiffres" },
      fields: [
        { type: "row", fields: [
          { name: "valeur", label: "Valeur", type: "text", required: true },
          { name: "libelle", label: "Libellé", type: "text", required: true },
        ] },
      ],
    },
    { type: "row", fields: [
      { name: "instagram", label: "Lien Instagram", type: "text", defaultValue: "https://www.instagram.com/odebarras/" },
      { name: "facebook", label: "Lien Facebook", type: "text" },
      { name: "avisGoogle", label: "Lien vers la fiche Google", type: "text", admin: { description: "Ouvert quand on touche les avis sur le site." } },
    ] },
    { type: "row", fields: [
      { name: "avisNombre", label: "Nombre d'avis sur Google", type: "number", min: 0, defaultValue: 52, admin: { description: "Affiché partout sur le site (« 52 avis Google »). À mettre à jour de temps en temps." } },
      { name: "avisNote", label: "Note Google", type: "text", defaultValue: "5,0", admin: { placeholder: "5,0" } },
    ] },
  ],
};
