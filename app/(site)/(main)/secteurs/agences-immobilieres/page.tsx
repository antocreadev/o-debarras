import type { Metadata } from "next";
import { CmsPage } from "@/components/site/pages/cms-page";
import { metadataPage } from "@/lib/pages/data";

/* Textes et photos modifiables dans l'admin : « Pages du site » › secteurs/agences-immobilieres */

const base: Metadata = {
  title:
    "Débarras pour Agences Immobilières en Corse | Avant Vente & Location | Ò Débarras",
  description:
    "Service de débarras rapide pour agences immobilières en Corse. Préparation biens avant vente/location. Intervention sous 48h. Valorisation et home staging. Tarifs professionnels.",
  keywords: [
    "débarras agence immobilière Corse",
    "débarras avant vente Corse",
    "préparation bien immobilier",
    "débarras avant location",
    "home staging débarras",
    "valorisation bien immobilier",
    "débarras urgence locataire",
    "partenaire agence immobilière",
  ],
  openGraph: {
    title: "Débarras pour Agences Immobilières | Ò Débarras",
    description:
      "Partenaire des agences immobilières corses pour préparer rapidement les biens à la vente ou location.",
    type: "website",
  },
  alternates: {
    canonical: "/secteurs/agences-immobilieres",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return metadataPage("secteurs/agences-immobilieres", base);
}

export default async function AgencesImmobilieresPage() {
  return <CmsPage chemin="secteurs/agences-immobilieres" />;
}
