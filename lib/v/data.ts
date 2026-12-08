/**
 * Données des pages d'accueil, lues dans la base (Payload) avec repli sur le contenu statique
 * si la base est indisponible ou vide.
 */
import { cache } from "react";
import { getPayload } from "payload";
import config from "@payload-config";
import { googleReviews } from "@/data/reviews";
import { corsicaRegions } from "@/lib/corsica-data";
import { communes as communesStatiques } from "@/lib/v/communes";
import * as statique from "@/lib/v/content";
import { AUTRES_PAGES, type AutresPagesData } from "@/cms/autres-pages";

export type ServiceData = { slug: string; title: string; href: string; text: string; items: string[]; avant: string; apres: string };
export type ChantierData = { slug: string; lieu: string; titre: string; texte: string; chiffres: string[]; avant: string; apres: string; instagram?: string; facebook?: string };
export type VideoReseau = { label: string; facebook: string; instagram?: string; image: string; vues?: string };
export type AvisData = { name: string; description: string; date: string; rating: number };
export type ZoneData = { slug: string; name: string; corse: string; cities: { slug: string; name: string; lat?: number | null; lon?: number | null }[] };
export type AccueilData = {
  heroTitre: string; heroTexte: string; heroPhoto?: string; boutonDevis: string; boutonContact: string;
  /** vidéos du haut de page, jouées à la suite (ordinateur, puis téléphone) */
  heroVideos: string[]; heroVideosMobile: string[];
  etapesTitre: string; etapesTexte: string; etapes: { titre: string; texte: string }[];
  servicesTitre: string; servicesTexte: string;
  realisationsTitre: string; realisationsTexte: string; realisationsEncadreTitre: string; realisationsEncadre: string;
  publicsTitre: string; publicsTexte: string; publics: { titre: string; texte?: string | null }[];
  avisTitre: string; avisTexte: string; zonesTitre: string; zonesTexte: string;
  reseauxTitre: string; reseauxTexte: string;
  ctaTitre: string; ctaTexte: string; piedTexte: string;
  engagementSurtitre: string; engagementCitation: string; engagementPoints: { titre: string; texte: string }[];
  faqTitre: string; faqTexte: string; faqQuestions: { question: string; reponse: string }[];
  seoTitre: string; seoDescription: string;
};
export type SiteData = {
  phone: string;
  phoneHref: string;
  email: string;
  city: string;
  instagram: string;
  facebook: string;
  googleReviews: string;
  proofs: { value: string; label: string }[];
  services: ServiceData[];
  chantiers: ChantierData[];
  avis: AvisData[];
  /** nombre d'avis sur la fiche Google */
  avisTotal: number;
  /** note Google, « 5,0 » */
  avisNote: string;
  /** vidéos mises en avant (Facebook en premier) */
  videos: VideoReseau[];
  zones: ZoneData[];
  /** toutes les réalisations visibles (page Réalisations) */
  realisations: ChantierData[];
  accueil: Partial<AccueilData>;
};

type Media = { url?: string | null; sizes?: { vignette?: { url?: string | null } } } | number | string | null | undefined;
const url = (m: Media, fallback = "") => (m && typeof m === "object" ? m.url ?? fallback : fallback);

function telHref(phone: string) {
  const d = phone.replace(/\D/g, "");
  return d.startsWith("0") ? `tel:+33${d.slice(1)}` : `tel:+${d}`;
}

function donneesStatiques(): SiteData {
  return {
    ...statique.contact,
    proofs: statique.proofs,
    services: statique.services,
    chantiers: statique.chantiers,
    avis: statique.reviews.map((r) => ({ name: r.name, description: r.description, date: r.date, rating: r.rating })),
    avisTotal: googleReviews.length,
    avisNote: "5,0",
    videos: statique.videosReseaux,
    realisations: statique.chantiers,
    accueil: {},
    zones: corsicaRegions.map((r) => ({
      slug: r.slug,
      name: r.name,
      corse: r.corseName,
      cities: Array.from(new Map(r.cities.map((c) => [c.slug, c])).values()).map((c) => {
        const g = communesStatiques.find((x) => x.slug === c.slug && x.region === r.slug);
        return { slug: c.slug, name: c.name, lat: g?.lat, lon: g?.lon };
      }),
    })),
  };
}

export const getSiteData = cache(async (): Promise<SiteData> => {
  const repli = donneesStatiques();
  if (!process.env.DATABASE_URL) return repli;
  try {
    const payload = await getPayload({ config });
    const [infos, services, chantiers, avis, zones, accueilDoc, realisations] = await Promise.all([
      payload.findGlobal({ slug: "infos", depth: 0 }),
      payload.find({ collection: "services", sort: "ordre", limit: 12, depth: 1 }),
      payload.find({ collection: "chantiers", where: { and: [{ afficher: { equals: true } }, { accueil: { equals: true } }] }, sort: "ordre", limit: 12, depth: 1 }),
      payload.find({ collection: "avis", where: { afficher: { equals: true } }, sort: "ordre", limit: 100, depth: 0 }),
      payload.find({ collection: "zones", sort: "nom", limit: 50, depth: 0 }),
      payload.findGlobal({ slug: "accueil", depth: 1 }),
      payload.find({ collection: "chantiers", where: { afficher: { equals: true } }, sort: "ordre", limit: 200, depth: 1 }),
    ]);
    const versChantier = (c: (typeof realisations.docs)[number]): ChantierData => ({
      slug: String(c.id),
      lieu: c.lieu,
      titre: c.titre,
      texte: c.texte ?? "",
      chiffres: (c.chiffres ?? []).map((x) => x.valeur),
      avant: url(c.avant as Media),
      apres: url(c.apres as Media),
      instagram: c.instagram ?? undefined,
      facebook: (c as { facebook?: string | null }).facebook ?? undefined,
    });
    const a = accueilDoc as unknown as Record<string, unknown> & { reseauxVideos?: { titre: string; facebook: string; instagram?: string | null; vignette?: Media; vues?: string | null }[] | null; heroPhoto?: Media; heroVideos?: Media[] | null; heroVideosMobile?: Media[] | null; etapes?: { titre: string; texte: string }[]; publics?: { titre: string; texte?: string | null }[] };
    const videos = (l?: Media[] | null) => {
      const urls = (l ?? []).map((m) => url(m)).filter(Boolean);
      return urls.length ? urls : undefined;
    };
    const accueil: Partial<AccueilData> = Object.fromEntries(
      Object.entries({ ...a, heroPhoto: url(a.heroPhoto) || undefined, heroVideos: videos(a.heroVideos), heroVideosMobile: videos(a.heroVideosMobile) }).filter(([k, v]) => v !== null && v !== undefined && v !== "" && !["id", "updatedAt", "createdAt", "globalType", "reseauxVideos"].includes(k)),
    ) as Partial<AccueilData>;
    const phone = (infos as { telephone?: string }).telephone || repli.phone;
    const i = infos as unknown as Record<string, unknown> & { chiffres?: { valeur: string; libelle: string }[]; avisNombre?: number | null; avisNote?: string | null };
    const avisTotal = i.avisNombre || avis.totalDocs || repli.avisTotal;
    // les vidéos de l'admin, telles quelles ; la sélection de base ne sert que si la liste est vide
    const perso: VideoReseau[] = (a.reseauxVideos ?? [])
      .map((v) => ({ label: v.titre, facebook: v.facebook, instagram: v.instagram || undefined, image: url(v.vignette), vues: v.vues || undefined }))
      .filter((v) => v.facebook && v.image);
    const listeVideos = (perso.length ? perso : repli.videos).slice(0, 8);
    return {
      phone,
      phoneHref: telHref(phone),
      email: (i.email as string) || repli.email,
      city: (i.ville as string) || repli.city,
      instagram: (i.instagram as string) || repli.instagram,
      facebook: (i.facebook as string) || repli.facebook,
      googleReviews: (i.avisGoogle as string) || repli.googleReviews,
      proofs: (i.chiffres?.length ? i.chiffres.map((c) => ({ value: c.valeur, label: c.libelle })) : repli.proofs).map((p) => ({
        ...p,
        // « 23 avis Google » suit tout seul le nombre d'avis
        label: p.label.replace(/^\d+(?=\s+avis)/, String(avisTotal)),
      })),
      services: services.docs.length
        ? services.docs.map((s) => ({
            slug: String(s.id),
            title: s.titre,
            href: s.lien || "/services",
            text: s.description,
            items: (s.points ?? []).map((p) => p.texte),
            avant: url(s.avant as Media),
            apres: url(s.apres as Media),
          }))
        : repli.services,
      chantiers: chantiers.docs.length ? chantiers.docs.map(versChantier) : repli.chantiers,
      realisations: realisations.docs.length ? realisations.docs.map(versChantier) : repli.realisations,
      accueil,
      avis: avis.docs.length
        ? avis.docs.map((a) => ({ name: a.auteur, description: a.texte, date: a.quand ?? "", rating: a.note }))
        : repli.avis,
      avisTotal,
      avisNote: i.avisNote || repli.avisNote,
      videos: listeVideos,
      zones: zones.docs.length
        ? zones.docs.map((z) => ({
            slug: z.slug,
            name: z.nom,
            corse: z.nomCorse ?? "",
            cities: (z.communes ?? []).map((c) => ({ slug: c.slug, name: c.nom, lat: c.lat, lon: c.lon })),
          }))
        : repli.zones,
    };
  } catch (e) {
    console.error("[odebarras] lecture de la base impossible, contenu statique utilisé", e);
    return repli;
  }
});

/** Textes des pages Contact, Réalisations et Zones (admin), repli sur les textes de départ. */
export const getAutresPages = cache(async (): Promise<AutresPagesData> => {
  if (!process.env.DATABASE_URL) return AUTRES_PAGES;
  try {
    const payload = await getPayload({ config });
    const doc = (await payload.findGlobal({ slug: "autresPages", depth: 0 })) as unknown as Partial<AutresPagesData>;
    const rempli = Object.fromEntries(Object.entries(doc).filter(([k, v]) => k in AUTRES_PAGES && typeof v === "string" && v.trim()));
    return { ...AUTRES_PAGES, ...rempli };
  } catch (e) {
    console.error("[autres pages] lecture impossible, textes de départ utilisés", e);
    return AUTRES_PAGES;
  }
});
