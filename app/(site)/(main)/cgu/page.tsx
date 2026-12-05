import type { Metadata } from "next";
import { CmsPage } from "@/components/site/pages/cms-page";
import { metadataPage } from "@/lib/pages/data";

/* Textes et photos modifiables dans l'admin : « Pages du site » › cgu */

const base: Metadata = {
  alternates: { canonical: "/cgu" },
  title: "Conditions Générales d'Utilisation | Ò Débarras",
  description:
    "Consultez les conditions générales d'utilisation du site Ò Débarras, spécialiste du débarras en Corse. Informations sur l'utilisation de notre site web et de nos services.",
  openGraph: {
    title: "Conditions Générales d'Utilisation | Ò Débarras",
    description:
      "Conditions d'utilisation du site Ò Débarras, entreprise de débarras en Corse.",
    url: "https://www.odebarras-corse.fr/cgu",
    siteName: "Ò Débarras",
    locale: "fr_FR",
    type: "website",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return metadataPage("cgu", base);
}

export default async function CGUPage() {
  return <CmsPage chemin="cgu" />;
}
