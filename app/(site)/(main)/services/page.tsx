import type { Metadata } from "next";
import { CmsPage } from "@/components/site/pages/cms-page";
import { metadataPage } from "@/lib/pages/data";
import { StructuredDataComponent } from "@/components/structured-data-component";
import { generateAggregateOfferSchema, generateBreadcrumbSchema, generateHowToSchema, generateSpeakableSchema } from "@/lib/seo-utils";

/* Textes et photos modifiables dans l'admin : « Pages du site » › services */

const base: Metadata = {
  title: "Services de Débarras Corse | Particuliers & Professionnels",
  description:
    "Tous nos services de débarras en Corse : particuliers, professionnels, syndrome de Diogène. Tri, recyclage, devis gratuit 48h.",
  keywords: [
    "services débarras Corse",
    "débarras complet Corse",
    "types de débarras",
    "prestations débarras",
    "débarras tout en un",
    "solutions débarras Corse",
    "débarras maison Corse",
    "débarras entreprise Corse",
    "débarras Diogène Corse",
  ],
  authors: [{ name: "Ò Débarras" }],
  creator: "Ò Débarras",
  publisher: "Ò Débarras",
  openGraph: {
    title: "Services de Débarras Corse | Ò Débarras",
    description:
      "Découvrez toutes nos prestations de débarras : particuliers, professionnels, syndrome de Diogène.",
    url: "https://www.odebarras-corse.fr/services",
    siteName: "Ò Débarras",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/logo-2.png",
        width: 1200,
        height: 630,
        alt: "Ò Débarras - Services de débarras en Corse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services de Débarras Corse | Ò Débarras",
    description:
      "Tous nos services de débarras en Corse : particuliers, professionnels, syndrome de Diogène.",
    images: ["/logo-2.png"],
  },
  alternates: {
    canonical: "/services",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return metadataPage("services", base);
}

export default async function ServicesPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Accueil", url: "/" },
    { name: "Services", url: "/services" },
  ]);

  const howToSchema = generateHowToSchema({
    name: "Comment demander un débarras avec Ò Débarras",
    description:
      "Guide complet pour demander un service de débarras professionnel en Corse",
    totalTime: "PT30M",
    steps: [
      {
        name: "Contactez-nous",
        text: "Appelez-nous au 07 84 71 73 01 ou remplissez notre formulaire de contact en ligne. Décrivez brièvement votre situation.",
      },
      {
        name: "Visite d'évaluation",
        text: "Nous organisons une visite gratuite pour évaluer le volume à débarrasser et les spécificités de l'intervention.",
      },
      {
        name: "Recevez votre devis",
        text: "Nous vous remettons un devis détaillé et transparent, sans frais cachés. Le devis est gratuit et sans engagement.",
      },
      {
        name: "Planification de l'intervention",
        text: "Une fois le devis accepté, nous fixons ensemble une date d'intervention qui vous convient.",
      },
      {
        name: "Débarras et nettoyage",
        text: "Notre équipe effectue le débarras complet, trie les objets pour le recyclage et nettoie les lieux après l'intervention.",
      },
    ],
  });

  const offerSchema = generateAggregateOfferSchema({
    name: "Services de débarras professionnel en Corse",
    lowPrice: 150,
    highPrice: 3000,
    priceCurrency: "EUR",
    availability: "https://schema.org/InStock",
  });

  const speakableSchema = generateSpeakableSchema([
    ".main-title",
    ".main-description",
  ]);

  return (
    <>
      <StructuredDataComponent data={[breadcrumbSchema, howToSchema, offerSchema, speakableSchema]} />
      <CmsPage chemin="services" />
    </>
  );
}
