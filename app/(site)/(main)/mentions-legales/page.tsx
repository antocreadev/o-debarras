import type { Metadata } from "next";
import { CmsPage } from "@/components/site/pages/cms-page";
import { metadataPage } from "@/lib/pages/data";

/* Textes et photos modifiables dans l'admin : « Pages du site » › mentions-legales */

const base: Metadata = {
  alternates: { canonical: "/mentions-legales" },
  title: "Mentions Légales | Ò Débarras",
  description:
    "Mentions légales du site Ò Débarras, entreprise spécialisée dans le débarras en Corse. Informations légales sur l'éditeur, l'hébergeur et les droits de propriété intellectuelle.",
  openGraph: {
    title: "Mentions Légales | Ò Débarras",
    description:
      "Informations légales du site Ò Débarras, spécialiste du débarras en Corse.",
    url: "https://www.odebarras-corse.fr/mentions-legales",
    siteName: "Ò Débarras",
    locale: "fr_FR",
    type: "website",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return metadataPage("mentions-legales", base);
}

export default async function MentionsLegalesPage() {
  return <CmsPage chemin="mentions-legales" />;
}
