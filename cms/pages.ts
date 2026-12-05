import type { Block, CollectionConfig, Field } from "payload";
import { optionsIcones } from "@/lib/pages/icones";

/**
 * « Pages du site » : les pages intérieures (services, secteurs, valeurs, pages légales).
 * Une fiche par page, créée d'avance : l'en-tête, puis les sections dans l'ordre de la page.
 * Les numéros de section et l'alternance des fonds sont calculés automatiquement.
 */

const rafraichir = async ({ doc }: { doc: unknown }) => {
  try {
    const { revalidatePath } = await import("next/cache");
    revalidatePath("/", "layout");
  } catch {}
  return doc;
};

const AIDE_TEXTE =
  "Pour mettre des mots en gras, entourez-les de deux étoiles : **comme ceci**. Pour un lien : [texte du lien](/contact). Écrivez {telephone} pour afficher votre numéro.";

/* ------------------------------------------------------------------ */
/* Briques de champs                                                   */
/* ------------------------------------------------------------------ */

/** Photo : envoi facultatif ; sans envoi, la photo actuelle du site reste affichée. */
function photo(name: string, label: string, opts: { alt?: boolean } = {}): Field[] {
  const champs: Field[] = [
    {
      name,
      label,
      type: "upload",
      relationTo: "medias",
      filterOptions: { mimeType: { contains: "image" } },
      admin: { description: "Pour changer la photo : cliquez sur la croix pour la retirer, puis choisissez-en ou envoyez-en une autre." },
    },
    { name: `${name}Repli`, type: "text", admin: { hidden: true } },
    {
      name: `${name}Apercu`,
      type: "ui",
      admin: { components: { Field: { path: "/components/admin/photo-actuelle#PhotoActuelle", clientProps: { champ: name } } } },
    },
  ];
  if (opts.alt) champs.push({ name: `${name}Alt`, label: "Description de la photo (pour Google)", type: "text" });
  return champs;
}

const surtitre: Field = { name: "surtitre", label: "Petit titre au-dessus", type: "text", admin: { width: "40%" } };
const titre = (required = true): Field => ({ name: "titre", label: "Titre de la section", type: "text", required, admin: { width: "60%" } });
const texteSection: Field = { name: "texte", label: "Phrase d'introduction", type: "textarea", admin: { rows: 2 } };
const entete = (opts: { texte?: boolean; titreObligatoire?: boolean } = {}): Field[] => [
  { type: "row", fields: [surtitre, titre(opts.titreObligatoire ?? true)] },
  ...(opts.texte === false ? [] : [texteSection]),
];

const icone = (name = "icone"): Field => ({ name, label: "Icône", type: "select", options: optionsIcones, admin: { width: "35%" } });

const fond: Field = {
  name: "fond",
  label: "Couleur du fond",
  type: "select",
  defaultValue: "auto",
  options: [
    { value: "auto", label: "Automatique (alterné)" },
    { value: "clair", label: "Fond principal" },
    { value: "beige", label: "Fond alterné" },
    { value: "nuit", label: "Fond sombre" },
  ],
};

const lignes = (name: string, label: string, singulier: string, champ = "texte", condition?: (d: any, s: any) => boolean): Field => ({
  name,
  label,
  type: "array",
  labels: { singular: singulier, plural: label },
  admin: { components: { RowLabel: "/components/admin/libelle-ligne#LibelleLigne" }, ...(condition ? { condition } : {}) },
  fields: [{ name: champ, label: singulier, type: "textarea", required: true, admin: { rows: 2 } }],
});

const elements = (opts: { icone?: boolean; lien?: boolean; extra?: Field[]; label?: string } = {}): Field => ({
  name: "elements",
  label: opts.label ?? "Éléments",
  type: "array",
  labels: { singular: "Élément", plural: "Éléments" },
  admin: { initCollapsed: true, components: { RowLabel: "/components/admin/libelle-ligne#LibelleLigne" } },
  fields: [
    {
      type: "row",
      fields: [
        ...(opts.icone ? [icone()] : []),
        { name: "titre", label: "Titre", type: "text", required: true },
      ],
    },
    { name: "texte", label: "Texte", type: "textarea", admin: { rows: 3 } },
    ...(opts.extra ?? []),
    ...(opts.lien ? [{ name: "lien", label: "Lien (facultatif)", type: "text", admin: { placeholder: "/services/diogene" } } as Field] : []),
  ],
});

const bouton: Field = {
  type: "row",
  fields: [
    { name: "boutonTexte", label: "Bouton : texte (facultatif)", type: "text" },
    { name: "boutonLien", label: "Bouton : adresse", type: "text", admin: { placeholder: "/realisations" } },
  ],
};

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

const bloc = (b: Block): Block => ({
  ...b,
  admin: { disableBlockName: true, components: { Label: { path: "/components/admin/libelle-ligne#LibelleBloc", clientProps: { type: (b.labels?.singular as string) ?? b.slug } } } },
  fields: [...b.fields, fond],
});

const Intro = bloc({
  slug: "intro",
  labels: { singular: "Texte de présentation", plural: "Textes de présentation" },
  imageURL: "/admin/blocs/intro.webp",
  fields: [
    ...entete({ texte: false }),
    { name: "accroche", label: "Première phrase (en grand)", type: "textarea", admin: { rows: 3 } },
    lignes("paragraphes", "Paragraphes", "Paragraphe"),
    {
      type: "collapsible",
      label: "Encadré sous le texte (facultatif)",
      admin: { initCollapsed: true },
      fields: [
        { type: "row", fields: [icone("encadreIcone"), { name: "encadreTitre", label: "Titre de l'encadré", type: "text" }] },
        { name: "encadre", label: "Texte de l'encadré", type: "textarea", admin: { rows: 2 } },
        { name: "etiquettesTitre", label: "Titre des étiquettes", type: "text" },
        lignes("etiquettes", "Étiquettes", "Étiquette"),
      ],
    },
  ],
});

const Cartes = bloc({
  slug: "cartes",
  labels: { singular: "Liste de points forts", plural: "Listes de points forts" },
  imageURL: "/admin/blocs/cartes.webp",
  fields: [
    ...entete(),
    {
      name: "style",
      label: "Présentation",
      type: "select",
      required: true,
      defaultValue: "rangees",
      options: [
        { value: "rangees", label: "Rangées numérotées" },
        { value: "atouts", label: "Atouts avec icônes" },
        { value: "grille", label: "Cartes avec icônes" },
        { value: "cases", label: "Cases avec icônes" },
        { value: "locaux", label: "Liste numérotée à côté du titre" },
        { value: "garanties", label: "Engagements sur fond sombre" },
      ],
    },
    {
      name: "colonnes",
      label: "Nombre de colonnes (grand écran)",
      type: "select",
      defaultValue: "4",
      options: ["2", "3", "4"].map((v) => ({ value: v, label: v })),
      admin: { condition: (_, s) => ["atouts", "grille", "cases"].includes(s?.style) },
    },
    elements({ icone: true, lien: true }),
    {
      type: "collapsible",
      label: "Case « Autre chose ? » en fin de liste (facultatif)",
      admin: { initCollapsed: true, condition: (_, s) => s?.style === "cases" },
      fields: [
        { name: "finTitre", label: "Titre", type: "text" },
        { name: "finTexte", label: "Texte", type: "textarea", admin: { rows: 2 } },
        { type: "row", fields: [{ name: "finLienTexte", label: "Texte du lien", type: "text" }, { name: "finLien", label: "Adresse du lien", type: "text" }] },
      ],
    },
  ],
});

const Etapes = bloc({
  slug: "etapes",
  labels: { singular: "Étapes", plural: "Étapes" },
  imageURL: "/admin/blocs/etapes.webp",
  fields: [
    ...entete(),
    {
      name: "style",
      label: "Présentation",
      type: "select",
      required: true,
      defaultValue: "frise",
      options: [
        { value: "frise", label: "Frise verticale, titre à gauche" },
        { value: "processus", label: "Étapes numérotées" },
      ],
    },
    bouton,
    elements({ label: "Étapes" }),
  ],
});

const PhotoTexte = bloc({
  slug: "photoTexte",
  labels: { singular: "Photo et texte", plural: "Photos et textes" },
  imageURL: "/admin/blocs/photo-texte.webp",
  fields: [
    ...entete({ titreObligatoire: true }),
    ...photo("image", "Photo", { alt: true }),
    {
      type: "row",
      fields: [
        { name: "photoADroite", label: "Photo à droite", type: "checkbox" },
        { name: "paysage", label: "Photo à l'horizontale", type: "checkbox" },
      ],
    },
    lignes("paragraphes", "Paragraphes", "Paragraphe"),
    {
      name: "styleElements",
      label: "Présentation de la liste",
      type: "select",
      defaultValue: "numeros",
      options: [
        { value: "numeros", label: "Numérotée" },
        { value: "icones", label: "Avec icônes" },
      ],
    },
    elements({ icone: true, label: "Liste" }),
  ],
});

const TexteEncadre = bloc({
  slug: "texteEncadre",
  labels: { singular: "Texte et encadré", plural: "Textes et encadrés" },
  imageURL: "/admin/blocs/texte-encadre.webp",
  fields: [
    ...entete({ texte: false }),
    lignes("paragraphes", "Paragraphes", "Paragraphe"),
    { name: "encadreTitre", label: "Titre de l'encadré", type: "text" },
    lignes("puces", "Points de l'encadré", "Point"),
    elements({ icone: true, lien: true, label: "Cartes sous le texte" }),
  ],
});

const Preuve = bloc({
  slug: "preuve",
  labels: { singular: "Chantier avant / après", plural: "Chantiers avant / après" },
  imageURL: "/admin/blocs/preuve.webp",
  fields: [
    ...photo("avant", "Photo avant"),
    ...photo("apres", "Photo après"),
    { name: "alt", label: "Description des photos (pour Google)", type: "text" },
    { type: "row", fields: [{ name: "lieu", label: "Lieu", type: "text" }, { name: "titre", label: "Titre", type: "text", required: true }] },
    { name: "texte", label: "Ce qui a été fait", type: "textarea", admin: { rows: 3 } },
    lignes("chiffres", "Chiffres clés", "Chiffre"),
    { name: "photoADroite", label: "Photo à droite", type: "checkbox" },
  ],
});

const Galerie = bloc({
  slug: "galerie",
  labels: { singular: "Galerie avant / après", plural: "Galeries avant / après" },
  imageURL: "/admin/blocs/galerie.webp",
  fields: [
    ...entete(),
    bouton,
    {
      name: "photos",
      label: "Comparateurs (deux par rangée)",
      type: "array",
      labels: { singular: "Comparateur", plural: "Comparateurs" },
      admin: { initCollapsed: true, components: { RowLabel: "/components/admin/libelle-ligne#LibelleLigne" } },
      fields: [
        { type: "row", fields: [{ name: "titre", label: "Titre", type: "text", required: true }, { name: "paysage", label: "Photos à l'horizontale", type: "checkbox" }] },
        ...photo("avant", "Photo avant"),
        ...photo("apres", "Photo après"),
        { name: "alt", label: "Description (pour Google)", type: "text" },
      ],
    },
  ],
});

const Faq = bloc({
  slug: "faq",
  labels: { singular: "Questions fréquentes", plural: "Questions fréquentes" },
  imageURL: "/admin/blocs/faq.webp",
  fields: [
    ...entete(),
    {
      name: "questions",
      label: "Questions",
      type: "array",
      labels: { singular: "Question", plural: "Questions" },
      admin: { initCollapsed: true, components: { RowLabel: "/components/admin/libelle-ligne#LibelleLigne" } },
      fields: [
        { name: "question", label: "Question", type: "text", required: true },
        { name: "reponse", label: "Réponse", type: "textarea", required: true, admin: { rows: 3 } },
      ],
    },
  ],
});

const Services = bloc({
  slug: "services",
  labels: { singular: "Présentation des services", plural: "Présentations des services" },
  imageURL: "/admin/blocs/services.webp",
  fields: [
    ...entete(),
    { name: "boutonTexte", label: "Texte du bouton de chaque service", type: "text", defaultValue: "Découvrir ce service" },
    {
      name: "services",
      label: "Services",
      type: "array",
      labels: { singular: "Service", plural: "Services" },
      admin: { initCollapsed: true, components: { RowLabel: "/components/admin/libelle-ligne#LibelleLigne" } },
      fields: [
        { type: "row", fields: [{ name: "titre", label: "Titre", type: "text", required: true }, { name: "lien", label: "Page du service", type: "text", required: true }] },
        ...photo("image", "Photo", { alt: true }),
        { name: "paysage", label: "Photo à l'horizontale", type: "checkbox" },
        { name: "texte", label: "Description", type: "textarea", admin: { rows: 4 } },
        lignes("puces", "Points forts", "Point fort"),
      ],
    },
  ],
});

const Engagement = bloc({
  slug: "engagement",
  labels: { singular: "Engagement (fond sombre)", plural: "Engagements (fond sombre)" },
  imageURL: "/admin/blocs/engagement.webp",
  fields: [...entete(), elements({ icone: true })],
});

const Valeurs = bloc({
  slug: "valeurs",
  labels: { singular: "Liste de valeurs avec photo", plural: "Listes de valeurs avec photo" },
  imageURL: "/admin/blocs/valeurs.webp",
  fields: [
    ...entete(),
    ...photo("image", "Photo", { alt: true }),
    elements({ icone: true, extra: [{ name: "engagement", label: "Notre engagement", type: "text" }] }),
  ],
});

const Manifeste = bloc({
  slug: "manifeste",
  labels: { singular: "Citation et gestes", plural: "Citations et gestes" },
  imageURL: "/admin/blocs/manifeste.webp",
  fields: [
    surtitre,
    { name: "citation", label: "Citation", type: "textarea", required: true, admin: { rows: 2 } },
    ...photo("image", "Photo", { alt: true }),
    elements({ icone: true }),
  ],
});

const Engagements = bloc({
  slug: "engagements",
  labels: { singular: "Engagements détaillés", plural: "Engagements détaillés" },
  imageURL: "/admin/blocs/engagements.webp",
  fields: [
    ...entete(),
    {
      type: "collapsible",
      label: "Premier engagement, avec le comparateur avant / après",
      admin: { initCollapsed: true },
      fields: [
        ...photo("avant", "Photo avant"),
        ...photo("apres", "Photo après"),
        { type: "row", fields: [{ name: "lieu", label: "Lieu du chantier", type: "text" }, { name: "legende", label: "Légende", type: "text" }] },
        { type: "row", fields: [icone("icone1"), { name: "titre1", label: "Titre", type: "text" }] },
        { name: "texte1", label: "Texte", type: "textarea", admin: { rows: 3 } },
        lignes("puces1", "Points", "Point"),
        { type: "row", fields: [{ name: "lienTexte1", label: "Lien : texte", type: "text" }, { name: "lien1", label: "Lien : adresse", type: "text" }] },
      ],
    },
    {
      type: "collapsible",
      label: "Deuxième engagement, avec une photo",
      admin: { initCollapsed: true },
      fields: [
        ...photo("image2", "Photo", { alt: true }),
        { type: "row", fields: [icone("icone2"), { name: "titre2", label: "Titre", type: "text" }] },
        { name: "texte2", label: "Texte", type: "textarea", admin: { rows: 3 } },
        lignes("puces2", "Points", "Point"),
      ],
    },
    {
      name: "cartes",
      label: "Cartes en bas de section",
      type: "array",
      labels: { singular: "Carte", plural: "Cartes" },
      admin: { initCollapsed: true, components: { RowLabel: "/components/admin/libelle-ligne#LibelleLigne" } },
      fields: [
        { type: "row", fields: [icone(), { name: "titre", label: "Titre", type: "text", required: true }] },
        { name: "texte", label: "Texte", type: "textarea", admin: { rows: 3 } },
        lignes("puces", "Points", "Point"),
      ],
    },
  ],
});

const AutresSecteurs = bloc({
  slug: "autresSecteurs",
  labels: { singular: "Liens vers les autres secteurs", plural: "Liens vers les autres secteurs" },
  imageURL: "/admin/blocs/autres-secteurs.webp",
  fields: [{ name: "titre", label: "Titre", type: "text", defaultValue: "Nous accompagnons aussi" }],
});

/* ------------------------------------------------------------------ */
/* La collection                                                       */
/* ------------------------------------------------------------------ */

export const Pages: CollectionConfig = {
  slug: "pages",
  labels: { singular: "Page du site", plural: "Pages du site" },
  access: { read: () => true, create: () => false, delete: () => false },
  defaultSort: "ordre",
  admin: {
    group: "Site internet",
    useAsTitle: "nom",
    defaultColumns: ["nom", "chemin", "updatedAt"],
    pagination: { defaultLimit: 50 },
    description:
      "Toutes les pages du site, hors accueil. Ouvrez une page, modifiez ses textes ou ses photos, puis cliquez sur « Sauvegarder » : le site est mis à jour en moins d'une minute.",
    preview: (doc) => `/${(doc as { chemin?: string }).chemin ?? ""}`,
  },
  hooks: { afterChange: [rafraichir] },
  fields: [
    { type: "row", fields: [
      { name: "nom", label: "Nom de la page", type: "text", required: true, admin: { readOnly: true } },
      { name: "chemin", label: "Adresse sur le site", type: "text", required: true, unique: true, index: true, admin: { readOnly: true } },
    ] },
    { name: "modele", type: "select", required: true, defaultValue: "page", options: ["page", "secteur", "legal"], admin: { hidden: true } },
    { name: "ordre", type: "number", admin: { hidden: true } },
    {
      type: "tabs",
      tabs: [
        {
          label: "En-tête",
          description: "Le haut de la page : photo de fond, grand titre et phrase d'accroche.",
          fields: [
            { type: "row", fields: [surtitre, { name: "titre", label: "Grand titre", type: "text", required: true, admin: { width: "60%" } }] },
            { name: "texte", label: "Phrase sous le titre", type: "textarea", admin: { rows: 3 } },
            {
              type: "row",
              fields: [
                { name: "filAriane", label: "Nom court (chemin « Accueil › … »)", type: "text" },
                { name: "bouton", label: "Texte du bouton principal", type: "text", admin: { condition: (d) => d?.modele === "page" } },
                { name: "majLe", label: "Date de mise à jour", type: "text", admin: { condition: (d) => d?.modele === "legal", placeholder: "24 novembre 2025" } },
              ],
            },
            {
              type: "collapsible",
              label: "Photo de fond",
              admin: { condition: (d) => d?.modele !== "legal" },
              fields: photo("image", "Photo de fond", { alt: true }),
            },
            {
              name: "encadre",
              label: "Encadré à droite du titre (grand écran)",
              type: "group",
              admin: { condition: (d) => d?.modele !== "legal" },
              fields: [
                {
                  name: "type",
                  label: "Contenu",
                  type: "select",
                  defaultValue: "aucun",
                  options: [
                    { value: "aucun", label: "Aucun encadré" },
                    { value: "liste", label: "Une liste de points" },
                    { value: "chiffre", label: "Un chiffre en grand" },
                    { value: "urgence", label: "Urgence avec le téléphone" },
                    { value: "telephone", label: "Texte avec le téléphone" },
                    { value: "services", label: "Liens vers les services" },
                  ],
                },
                { name: "titre", label: "Titre de l'encadré", type: "text", admin: { condition: (_, s) => !["aucun", "services"].includes(s?.type) } },
                lignes("points", "Points", "Point", "texte", (_, s) => s?.type === "liste"),
                {
                  type: "row",
                  admin: { condition: (_, s) => ["chiffre", "urgence"].includes(s?.type) },
                  fields: [
                    { name: "valeur", label: "Chiffre", type: "text", admin: { placeholder: "48" } },
                    { name: "suffixe", label: "Après le chiffre", type: "text", admin: { placeholder: "h" } },
                  ],
                },
                { name: "texte", label: "Texte", type: "textarea", admin: { rows: 2, condition: (_, s) => ["chiffre", "urgence", "telephone"].includes(s?.type) } },
              ],
            },
          ],
        },
        {
          label: "Contenu de la page",
          description: "Les sections, dans l'ordre de la page. Faites-les glisser pour changer l'ordre. " + AIDE_TEXTE,
          fields: [
            {
              name: "sections",
              label: "Sections",
              labels: { singular: "Section", plural: "Sections" },
              type: "blocks",
              admin: { initCollapsed: true, condition: (d) => d?.modele !== "legal" },
              blocks: [Intro, Cartes, Etapes, PhotoTexte, TexteEncadre, Preuve, Galerie, Faq, Services, Engagement, Valeurs, Manifeste, Engagements, AutresSecteurs],
            },
            {
              name: "articles",
              label: "Articles",
              labels: { singular: "Article", plural: "Articles" },
              type: "array",
              admin: {
                initCollapsed: true,
                condition: (d) => d?.modele === "legal",
                components: { RowLabel: "/components/admin/libelle-ligne#LibelleLigne" },
                description:
                  "Une ligne vide sépare deux paragraphes. Une ligne qui commence par « - » fait une liste. Des lignes « Libellé | Valeur » font un tableau. Écrivez {email} et {telephone} pour vos coordonnées.",
              },
              fields: [
                { name: "titre", label: "Titre de l'article", type: "text", required: true },
                { name: "texte", label: "Texte", type: "textarea", required: true, admin: { rows: 8 } },
              ],
            },
          ],
        },
        {
          label: "Bas de page",
          description: "Le bandeau vert « Demandez votre devis » en bas de la page. Laissez vide pour le texte habituel.",
          admin: { condition: (d) => d?.modele !== "legal" },
          fields: [
            { name: "ctaTitre", label: "Titre", type: "text" },
            { name: "ctaTexte", label: "Texte", type: "textarea", admin: { rows: 2 } },
          ],
        },
        {
          label: "Google",
          description: "Ce que Google affiche dans ses résultats. Laissez vide pour garder les textes actuels.",
          fields: [
            { name: "seoTitre", label: "Titre dans Google", type: "text", admin: { description: "60 caractères environ." } },
            { name: "seoDescription", label: "Description dans Google", type: "textarea", admin: { rows: 3, description: "150 caractères environ." } },
          ],
        },
      ],
    },
  ],
};
