import type { Metadata } from "next";
import { CmsPage } from "@/components/site/pages/cms-page";
import { metadataPage } from "@/lib/pages/data";
import { StructuredDataComponent } from "@/components/structured-data-component";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo-utils";

/* Textes et photos modifiables dans l'admin : « Pages du site » › services/particuliers */

const base: Metadata = {
  title: "Débarras Particuliers Corse | Maisons, Appartements, Caves",
  description:
    "Service de débarras particuliers en Corse. Intervention 48h pour maisons, appartements, caves, greniers. Débarras succession, tri recyclage. Devis gratuit.",
  keywords: [
    "débarras particuliers Corse",
    "débarras maison Corse",
    "débarras appartement Corse",
    "vide maison Corse",
    "débarras cave grenier",
    "débarras garage Corse",
    "débarras succession Corse",
    "débarras après décès",
    "enlèvement encombrants particuliers",
    "tri recyclage débarras",
    "débarras maison Ajaccio",
    "débarras appartement Bastia",
  ],
  authors: [{ name: "Ò Débarras" }],
  creator: "Ò Débarras",
  publisher: "Ò Débarras",
  openGraph: {
    title: "Débarras Particuliers en Corse | Ò Débarras",
    description:
      "Service de débarras pour particuliers en Corse. Intervention rapide pour tous vos encombrants. Devis gratuit.",
    url: "https://www.odebarras-corse.fr/services/particuliers",
    siteName: "Ò Débarras",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/logo-2.png",
        width: 1200,
        height: 630,
        alt: "Ò Débarras - Service pour particuliers en Corse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Débarras Particuliers en Corse | Ò Débarras",
    description:
      "Service de débarras pour particuliers en Corse. Intervention rapide. Devis gratuit.",
    images: ["/logo-2.png"],
  },
  alternates: {
    canonical: "/services/particuliers",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return metadataPage("services/particuliers", base);
}

export default async function ParticuliersPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Accueil", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Débarras Particuliers", url: "/services/particuliers" },
  ]);

  const serviceSchema = generateServiceSchema({
    name: "Débarras pour Particuliers en Corse",
    description:
      "Service de débarras pour particuliers en Corse. Intervention rapide pour maisons, appartements, caves, greniers, garages. Débarras succession, tri et recyclage.",
    url: "/services/particuliers",
  });

  return (
    <>
      <StructuredDataComponent data={[breadcrumbSchema, serviceSchema]} />
      <CmsPage chemin="services/particuliers" />
    </>
  );
}
