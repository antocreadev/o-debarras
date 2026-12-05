import type { Metadata } from "next";
import { CmsPage } from "@/components/site/pages/cms-page";
import { metadataPage } from "@/lib/pages/data";
import { StructuredDataComponent } from "@/components/structured-data-component";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo-utils";

/* Textes et photos modifiables dans l'admin : « Pages du site » › services/diogene */

const base: Metadata = {
  title: "Syndrome de Diogène Corse | Intervention Spécialisée Discrète",
  description:
    "Intervention spécialisée syndrome de Diogène et syllogomanie en Corse. Équipe formée, discrétion absolue, accompagnement respectueux.",
  keywords: [
    "syndrome de Diogène Corse",
    "syllogomanie Corse",
    "débarras Diogène",
    "nettoyage insalubrité Corse",
    "accumulation compulsive",
    "intervention Diogène discrète",
    "débarras situations complexes",
    "accompagnement psychologique débarras",
    "services sociaux débarras",
    "mandataires judiciaires Corse",
    "débarras Diogène Ajaccio",
    "débarras Diogène Bastia",
  ],
  authors: [{ name: "Ò Débarras" }],
  creator: "Ò Débarras",
  publisher: "Ò Débarras",
  openGraph: {
    title: "Syndrome de Diogène Corse | Ò Débarras",
    description:
      "Intervention spécialisée et discrète pour syndrome de Diogène en Corse. Équipe formée et sensibilisée.",
    url: "https://www.odebarras-corse.fr/services/diogene",
    siteName: "Ò Débarras",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/logo-2.png",
        width: 1200,
        height: 630,
        alt: "Ò Débarras - Intervention Syndrome de Diogène en Corse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Syndrome de Diogène Corse | Ò Débarras",
    description:
      "Intervention spécialisée et discrète pour syndrome de Diogène en Corse.",
    images: ["/logo-2.png"],
  },
  alternates: {
    canonical: "/services/diogene",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return metadataPage("services/diogene", base);
}

export default async function DiogenePage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Accueil", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Syndrome de Diogène", url: "/services/diogene" },
  ]);

  const serviceSchema = generateServiceSchema({
    name: "Intervention Syndrome de Diogène et Syllogomanie",
    description:
      "Intervention spécialisée pour syndrome de Diogène et syllogomanie en Corse. Équipe formée, discrétion absolue, accompagnement respectueux.",
    url: "/services/diogene",
  });

  return (
    <>
      <StructuredDataComponent data={[breadcrumbSchema, serviceSchema]} />
      <CmsPage chemin="services/diogene" />
    </>
  );
}
