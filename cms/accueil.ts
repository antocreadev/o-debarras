import type { Field, GlobalConfig } from "payload";

/** Questions fréquentes de l'accueil au départ ({telephone} = numéro à jour). */
export const FAQ_ACCUEIL: { question: string; reponse: string }[] = [
  { question: "Quelle entreprise contacter pour un débarras en Corse\u00a0?", reponse: "Ò Débarras est une entreprise de débarras créée en 2020 et basée à Bastia (Ville-di-Pietrabugno). Elle intervient dans toute la Corse, en Haute-Corse comme en Corse-du-Sud : Bastia, Ajaccio, Porto-Vecchio, Corte, Calvi, Bonifacio et les villages. Devis gratuit au {telephone}." },
  { question: "Que débarrasse Ò Débarras\u00a0?", reponse: "Maisons, appartements, caves, greniers et garages, vide-maisons après décès ou succession, logements touchés par le syndrome de Diogène, et locaux professionnels : boutiques, bureaux, restaurants, hôtels, entrepôts." },
  { question: "Intervenez-vous à Ajaccio et dans le sud de la Corse\u00a0?", reponse: "Oui. Ò Débarras intervient à Ajaccio, Porto-Vecchio, Propriano, Sartène, Bonifacio et dans toute la Corse-du-Sud, comme en Haute-Corse." },
  { question: "Combien coûte un débarras\u00a0?", reponse: "Le prix dépend du volume, de l'accès et du lieu. Ò Débarras établit un devis gratuit et sans engagement, envoyé sous 24 h." },
  { question: "Quel est le délai d'intervention\u00a0?", reponse: "L'intervention a lieu généralement sous 48 h après l'accord sur le devis, à une date choisie avec vous." },
  { question: "Que deviennent les meubles et les objets\u00a0?", reponse: "Tout est trié : ce qui est en bon état est donné à des associations, chaque matière part dans la bonne filière de recyclage, le reste en déchetterie agréée. Les lieux sont rendus propres." },
];

export const ENGAGEMENT_POINTS: { titre: string; texte: string }[] = [
  { titre: "Donner", texte: "Les meubles, objets et vêtements en bon état sont remis à des associations." },
  { titre: "Recycler", texte: "Chaque matière est orientée vers la bonne filière, jusqu'à la recyclerie spécialisée." },
  { titre: "Évacuer", texte: "Le reste part en déchetterie agréée. Les lieux sont rendus propres." },
];

/** Encadré d'aide : capture de la section concernée + lien pour la voir sur le site */
export const aide = (image: string, texte: string, lien = "/"): Field => ({
  name: `aide_${image.replace(/\W/g, "_")}`,
  type: "ui",
  admin: {
    components: {
      Field: { path: "/components/admin/ou-ca-apparait#OuCaApparait", clientProps: { image, texte, lien } },
    },
  },
});

const rafraichir = async ({ doc }: { doc: unknown }) => {
  try {
    const { revalidatePath } = await import("next/cache");
    revalidatePath("/", "layout");
  } catch {}
  return doc;
};

export const Accueil: GlobalConfig = {
  slug: "accueil",
  label: "Page d'accueil",
  access: { read: () => true },
  admin: {
    group: "Site internet",
    description: "Tous les textes de la page d'accueil, dans l'ordre où ils apparaissent. Modifiez, puis cliquez sur « Sauvegarder » : le site est mis à jour en moins d'une minute.",
    preview: () => "/",
  },
  hooks: { afterChange: [rafraichir] },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "1. Haut de page",
          description: "Le premier écran que voit le visiteur.",
          fields: [
            aide("/admin/aide/hero.webp", "C'est le premier écran de la page d'accueil : la vidéo en plein écran, le grand titre et les deux boutons."),
            {
              name: "heroVideos",
              label: "Vidéos en fond",
              type: "upload",
              relationTo: "medias",
              hasMany: true,
              maxRows: 6,
              filterOptions: { mimeType: { contains: "video" } },
              admin: {
                // l'ajout passe par le bouton ci-dessous, qui allège la vidéo avant l'envoi
                allowCreate: false,
                description:
                  "Les vidéos actuellement sur le site. Elles passent l'une après l'autre, puis recommencent. Pour changer : cliquez sur la croix d'une vidéo pour la retirer, puis sur « Ajouter une vidéo » juste en dessous. Glissez-les pour changer l'ordre.",
                components: { afterInput: [{ path: "/components/admin/ajout-video#AjoutVideo", clientProps: { champ: "heroVideos" } }] },
              },
            },
            {
              name: "heroVideosMobile",
              label: "Vidéos pour téléphone (facultatif)",
              type: "upload",
              relationTo: "medias",
              hasMany: true,
              maxRows: 6,
              filterOptions: { mimeType: { contains: "video" } },
              admin: {
                // l'ajout passe par le bouton ci-dessous, qui allège la vidéo avant l'envoi
                allowCreate: false,
                description:
                  "Les vidéos montrées sur téléphone (filmées à la verticale). Si vous changez la vidéo ci-dessus, changez aussi celle-ci, ou retirez-la : les téléphones afficheront alors la vidéo ci-dessus, recadrée.",
                components: { afterInput: [{ path: "/components/admin/ajout-video#AjoutVideo", clientProps: { champ: "heroVideosMobile", vertical: true } }] },
              },
            },
            { name: "heroTitre", label: "Grand titre", type: "text", required: true, defaultValue: "Le débarras en Corse, rapide, propre et sans surprise." },
            {
              name: "heroTexte",
              label: "Phrase sous le titre",
              type: "textarea",
              required: true,
              defaultValue: "Intervention rapide, discrète et respectueuse dans toute la Corse.",
            },
            { name: "heroPhoto", label: "Image affichée pendant le chargement de la vidéo", type: "upload", relationTo: "medias", filterOptions: { mimeType: { contains: "image" } }, admin: { description: "Facultatif. Elle s'affiche une fraction de seconde, le temps que la vidéo démarre." } },
            { type: "row", fields: [
              { name: "boutonDevis", label: "Texte du bouton principal", type: "text", defaultValue: "Devis Gratuit" },
              { name: "boutonContact", label: "Texte du second bouton", type: "text", defaultValue: "Nous Contacter" },
            ] },
          ],
        },
        {
          label: "2. Comment ça marche",
          fields: [
            aide("/admin/aide/etapes.webp", "Les 3 étapes reliées par un trait doré, après les services.", "/#process"),
            { name: "etapesTitre", label: "Titre", type: "text", defaultValue: "Comment ça marche ?" },
            { name: "etapesTexte", label: "Phrase sous le titre", type: "textarea", defaultValue: "Un processus simple et transparent en 3 étapes pour votre tranquillité d'esprit" },
            {
              name: "etapes",
              label: "Les étapes",
              type: "array",
              minRows: 3,
              maxRows: 3,
              labels: { singular: "Étape", plural: "Étapes" },
              fields: [
                { name: "titre", label: "Titre de l'étape", type: "text", required: true },
                { name: "texte", label: "Explication", type: "textarea", required: true },
              ],
            },
          ],
        },
        {
          label: "3. Nos services",
          fields: [
            aide("/admin/aide/services.webp", "Les 3 grandes cartes de services. Le contenu de chaque carte se modifie dans « Services ».", "/#services"),
            { name: "servicesTitre", label: "Titre", type: "text", defaultValue: "Des solutions pour tous" },
            { name: "servicesTexte", label: "Phrase sous le titre", type: "textarea", defaultValue: "Que vous soyez particulier ou professionnel, nous avons la solution adaptée à votre besoin" },
          ],
        },
        {
          label: "4. Réalisations",
          fields: [
            aide("/admin/aide/realisations.webp", "Le titre de la partie réalisations, juste sous la vidéo. Les chantiers avant / après se gèrent dans « Réalisations ».", "/#realisations"),
            { name: "realisationsTitre", label: "Titre", type: "text", defaultValue: "Notre expertise en action" },
            { name: "realisationsTexte", label: "Phrase sous le titre", type: "textarea", defaultValue: "Découvrez nos interventions de débarras en Corse. Avant/après, chaque projet raconte une histoire." },
            { name: "realisationsEncadreTitre", label: "Titre de l'encadré", type: "text", defaultValue: "Des projets réussis" },
            { name: "realisationsEncadre", label: "Texte de l'encadré", type: "textarea", defaultValue: "Particuliers, professionnels, syndrome de Diogène... Nous avons l'expérience pour gérer tous types de débarras avec professionnalisme et discrétion." },
          ],
        },
        {
          label: "5. Pour qui",
          fields: [
            aide("/admin/aide/publics.webp", "La liste « À qui s'adressent nos services ? ».", "/#publics"),
            { name: "publicsTitre", label: "Titre", type: "text", defaultValue: "À qui s'adressent nos services ?" },
            { name: "publicsTexte", label: "Phrase sous le titre", type: "textarea", defaultValue: "Nous mettons notre expertise en débarras au service de divers secteurs, allant des particuliers aux entreprises, des collectivités aux administrations, pour offrir des solutions complètes et adaptées à chaque besoin en Corse." },
            {
              name: "publics",
              label: "Les publics",
              type: "array",
              labels: { singular: "Public", plural: "Publics" },
              fields: [
                { type: "row", fields: [
                  { name: "titre", label: "Nom", type: "text", required: true },
                  { name: "texte", label: "Précision", type: "text" },
                ] },
              ],
            },
          ],
        },
        {
          label: "6. Anti-gaspi",
          fields: [
            aide("/admin/aide/engagement.webp", "Le grand bandeau sombre avec la citation et les trois engagements (donner, recycler, évacuer).", "/#engagement"),
            { name: "engagementSurtitre", label: "Petit titre au-dessus", type: "text", defaultValue: "Anti-gaspi" },
            { name: "engagementCitation", label: "Citation en grand", type: "textarea", defaultValue: "Nous ne sommes pas une association. Nous sommes une entreprise. Une entreprise engagée.", admin: { rows: 2 } },
            {
              name: "engagementPoints",
              label: "Les trois engagements",
              type: "array",
              maxRows: 3,
              labels: { singular: "Engagement", plural: "Engagements" },
              defaultValue: ENGAGEMENT_POINTS,
              admin: { description: "Dans l'ordre : le 1er a l'icône du cœur, le 2e celle du recyclage, le 3e celle du camion." },
              fields: [
                { name: "titre", label: "Titre", type: "text", required: true },
                { name: "texte", label: "Texte", type: "textarea", required: true, admin: { rows: 2 } },
              ],
            },
          ],
        },
        {
          label: "7. Avis",
          fields: [
            aide("/admin/aide/avis.webp", "Les avis qui défilent. Les avis eux-mêmes se gèrent dans « Avis clients ».", "/#avis"),
            { name: "avisTitre", label: "Titre", type: "text", defaultValue: "Avis Google" },
            { name: "avisTexte", label: "Phrase sous le titre", type: "text", defaultValue: "Découvrez les retours de nos clients sur Google" },
          ],
        },
        {
          label: "8. Zones",
          fields: [
            aide("/admin/aide/zones.webp", "La carte interactive de la Corse. Les zones et communes se gèrent dans « Zones et communes ».", "/#zones"),
            { name: "zonesTitre", label: "Titre", type: "text", defaultValue: "Intervention dans toute la Corse" },
            { name: "zonesTexte", label: "Phrase sous le titre", type: "textarea", defaultValue: "De Bastia à Bonifacio, de Calvi à Porto-Vecchio, nous intervenons sur l'ensemble du territoire corse pour tous vos besoins de débarras." },
          ],
        },
        {
          label: "9. Réseaux sociaux",
          fields: [
            aide("/admin/aide/reseaux.webp", "Les vidéos de chantiers en bas de la page d'accueil et de la page Réalisations. Sur chaque vidéo, le visiteur choisit Facebook ou Instagram (le bouton Instagram apparaît si son lien est rempli).", "/#reseaux"),
            { name: "reseauxTitre", label: "Titre", type: "text", defaultValue: "Nos chantiers en vidéo" },
            { name: "reseauxTexte", label: "Phrase sous le titre", type: "textarea", defaultValue: "Plus de 60 000 vues sur Facebook. Chaque semaine, une nouvelle intervention filmée, partout en Corse." },
            {
              name: "reseauxVideos",
              label: "Vidéos mises en avant",
              type: "array",
              maxRows: 8,
              labels: { singular: "Vidéo", plural: "Vidéos" },
              admin: { initCollapsed: true, components: { RowLabel: "/components/admin/libelle-ligne#LibelleLigne" }, description: "Les vidéos actuellement sur le site, dans cet ordre (8 au maximum). Glissez pour changer l'ordre, retirez celles que vous ne voulez plus, ajoutez-en avec le bouton en bas de la liste." },
              fields: [
                { name: "titre", label: "Légende courte", type: "text", required: true, admin: { placeholder: "Ajaccio, 80 ans d'accumulation" } },
                { type: "row", fields: [
                  { name: "facebook", label: "Lien de la vidéo Facebook", type: "text", required: true, admin: { description: "Sur Facebook : « Partager » puis « Copier le lien »." } },
                  { name: "instagram", label: "Lien Instagram (facultatif)", type: "text" },
                ] },
                { type: "row", fields: [
                  { name: "vignette", label: "Image de la vidéo", type: "upload", relationTo: "medias", required: true, filterOptions: { mimeType: { contains: "image" } } },
                  { name: "vues", label: "Nombre de vues (facultatif)", type: "text", admin: { placeholder: "32 K" } },
                ] },
              ],
            },
          ],
        },
        {
          label: "10. Questions fréquentes",
          fields: [
            aide("/admin/aide/questions.webp", "Les questions-réponses en bas de la page d'accueil. Google et les assistants comme ChatGPT reprennent souvent ces réponses telles quelles : gardez-les courtes et précises.", "/#questions"),
            { name: "faqTitre", label: "Titre", type: "text", defaultValue: "Débarras en Corse\u00a0: vos questions" },
            { name: "faqTexte", label: "Phrase sous le titre", type: "text", defaultValue: "L'essentiel à savoir avant de demander votre devis." },
            {
              name: "faqQuestions",
              label: "Questions",
              type: "array",
              labels: { singular: "Question", plural: "Questions" },
              defaultValue: FAQ_ACCUEIL,
              admin: { description: "Écrivez {telephone} pour afficher le numéro de téléphone à jour." },
              fields: [
                { name: "question", label: "Question", type: "text", required: true },
                { name: "reponse", label: "Réponse", type: "textarea", required: true, admin: { rows: 3 } },
              ],
            },
          ],
        },
        {
          label: "11. Bas de page",
          fields: [
            aide("/admin/aide/cta.webp", "Le grand encadré « Besoin d'un débarras ? » en bas de toutes les pages, et la présentation du pied de page."),
            { name: "ctaTitre", label: "Titre", type: "text", defaultValue: "Besoin d'un débarras ?" },
            { name: "ctaTexte", label: "Texte", type: "textarea", defaultValue: "Contactez-nous dès maintenant pour un devis gratuit et sans engagement. Intervention rapide dans toute la Corse." },
            { name: "piedTexte", label: "Présentation dans le pied de page", type: "textarea", defaultValue: "Votre partenaire de confiance pour tous vos besoins de débarras en Corse depuis 2020." },
          ],
        },
        {
          label: "12. Google",
          description: "Ce que Google affiche pour la page d'accueil dans ses résultats.",
          fields: [
            { name: "seoTitre", label: "Titre dans Google", type: "text", defaultValue: "Ò Débarras | Entreprise de débarras en Corse (Bastia, Ajaccio, toute l'île)", admin: { description: "60 à 70 caractères environ. Gardez « débarras » et « Corse »." } },
            { name: "seoDescription", label: "Description dans Google", type: "textarea", defaultValue: "Ò Débarras, entreprise de débarras basée à Bastia, vide maisons, appartements, caves, greniers et locaux professionnels partout en Corse depuis 2020. Devis gratuit au 07 84 71 73 01.", admin: { rows: 3, description: "150 caractères environ." } },
          ],
        },
      ],
    },
  ],
};
