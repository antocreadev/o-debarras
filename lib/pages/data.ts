import { cache } from "react";
import type { Metadata } from "next";
import { getPayload } from "payload";
import config from "@payload-config";
import { pagesDeDepart } from "@/content/pages";
import type { PageDoc } from "./types";

/** Une page intérieure, lue dans la base ; repli sur le contenu de départ si la base est absente ou vide. */
export const getPage = cache(async (chemin: string): Promise<PageDoc> => {
  const repli = pagesDeDepart.find((p) => p.chemin === chemin);
  if (!repli) throw new Error(`Page inconnue : ${chemin}`);
  if (!process.env.DATABASE_URL) return repli;
  try {
    const payload = await getPayload({ config });
    const r = await payload.find({ collection: "pages", where: { chemin: { equals: chemin } }, limit: 1, depth: 1 });
    return (r.docs[0] as unknown as PageDoc | undefined) ?? repli;
  } catch (e) {
    console.error("[pages] lecture impossible, contenu de départ utilisé", e);
    return repli;
  }
});

/** Référencement : titre et description de l'admin s'ils ont été modifiés, sinon ceux du code. */
export async function metadataPage(chemin: string, base: Metadata): Promise<Metadata> {
  const p = await getPage(chemin);
  const t = p.seoTitre?.trim();
  const d = p.seoDescription?.trim();
  const titreChange = t && t !== base.title;
  const descriptionChangee = d && d !== base.description;
  return {
    ...base,
    title: titreChange ? t : base.title,
    description: descriptionChangee ? d : base.description,
    openGraph: { ...(base.openGraph ?? {}), ...(titreChange ? { title: t } : {}), ...(descriptionChangee ? { description: d } : {}) },
  };
}
