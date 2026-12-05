import type { Metadata } from "next";
import { CmsPage } from "@/components/site/pages/cms-page";
import { metadataPage } from "@/lib/pages/data";
import { StructuredDataComponent } from "@/components/structured-data-component";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo-utils";

/* Textes et photos modifiables dans l'admin : « Pages du site » › services/professionnels */

const base: Metadata = {
  title: "Débarras Professionnels Corse | Locaux, Bureaux, Entrepôts",
  description:
    "Service de débarras professionnels en Corse. Locaux commerciaux, bureaux, entrepôts. Destruction archives RGPD, certificats. Tarifs pros.",
  keywords: [
    "débarras professionnels Corse",
    "débarras locaux commerciaux Corse",
    "débarras bureaux Corse",
    "débarras entrepôts",
    "vidage local commercial",
    "débarras entreprise Corse",
    "destruction archives RGPD",
    "débarras matériel informatique",
    "certificat destruction Corse",
    "débarras hors horaires",
    "débarras bureaux Ajaccio",
    "débarras local commercial Bastia",
  ],
  authors: [{ name: "Ò Débarras" }],
  creator: "Ò Débarras",
  publisher: "Ò Débarras",
  openGraph: {
    title: "Débarras Professionnels en Corse | Ò Débarras",
    description:
      "Solutions de débarras adaptées aux entreprises et collectivités en Corse. Intervention rapide et discrète.",
    url: "https://www.odebarras-corse.fr/services/professionnels",
    siteName: "Ò Débarras",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/logo-2.png",
        width: 1200,
        height: 630,
        alt: "Ò Débarras - Service pour professionnels en Corse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Débarras Professionnels en Corse | Ò Débarras",
    description:
      "Solutions de débarras pour entreprises et collectivités en Corse.",
    images: ["/logo-2.png"],
  },
  alternates: {
    canonical: "/services/professionnels",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return metadataPage("services/professionnels", base);
}

export default async function ProfessionnelsPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Accueil", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Débarras Professionnels", url: "/services/professionnels" },
  ]);

  const serviceSchema = generateServiceSchema({
    name: "Débarras pour Professionnels en Corse",
    description:
      "Service de débarras pour professionnels en Corse. Intervention pour locaux commerciaux, bureaux, entrepôts. Gestion archives, destruction sécurisée RGPD, certificats de destruction.",
    url: "/services/professionnels",
  });

  return (
    <>
      <StructuredDataComponent data={[breadcrumbSchema, serviceSchema]} />
      <CmsPage chemin="services/professionnels" />
    </>
  );
}
