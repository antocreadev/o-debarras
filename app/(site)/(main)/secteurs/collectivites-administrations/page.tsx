import type { Metadata } from "next";
import { CmsPage } from "@/components/site/pages/cms-page";
import { metadataPage } from "@/lib/pages/data";

/* Textes et photos modifiables dans l'admin : « Pages du site » › secteurs/collectivites-administrations */

const base: Metadata = {
  title: "Débarras pour Collectivités & Administrations en Corse | Ò Débarras",
  description:
    "Service de débarras pour collectivités publiques en Corse. Bâtiments publics, encombrants, destruction archives. Procédures administratives simplifiées. Intervention flexible hors horaires.",
  keywords: [
    "débarras collectivités Corse",
    "débarras administrations publiques",
    "débarras mairie Corse",
    "débarras école Corse",
    "destruction archives administration",
    "débarras bâtiments publics",
    "encombrants collectivités",
    "marchés publics débarras",
  ],
  openGraph: {
    title: "Débarras pour Collectivités & Administrations | Ò Débarras",
    description:
      "Partenaire des collectivités publiques corses pour tous besoins de débarras.",
    type: "website",
  },
  alternates: {
    canonical: "/secteurs/collectivites-administrations",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return metadataPage("secteurs/collectivites-administrations", base);
}

export default async function CollectivitesAdministrationsPage() {
  return <CmsPage chemin="secteurs/collectivites-administrations" />;
}
