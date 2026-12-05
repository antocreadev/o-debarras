import type { Metadata } from "next";
import { CmsPage } from "@/components/site/pages/cms-page";
import { metadataPage } from "@/lib/pages/data";

/* Textes et photos modifiables dans l'admin : « Pages du site » › secteurs/administrateurs-immeubles */

const base: Metadata = {
  title:
    "Débarras pour Administrateurs d'Immeubles & Syndics en Corse | Ò Débarras",
  description:
    "Service de débarras pour syndics et administrateurs de biens en Corse. Gestion parties communes, caves, greniers. Interventions planifiées et tarifs dégressifs pour copropriétés.",
  keywords: [
    "débarras syndics Corse",
    "débarras copropriété Corse",
    "administrateur biens débarras",
    "parties communes débarras",
    "caves greniers copropriété",
    "encombrants immeuble Corse",
    "gestion débarras régulier",
    "tarifs syndics Corse",
  ],
  openGraph: {
    title: "Débarras pour Syndics & Administrateurs | Ò Débarras",
    description:
      "Partenaire des syndics et administrateurs de biens pour la gestion des débarras en copropriété.",
    type: "website",
  },
  alternates: {
    canonical: "/secteurs/administrateurs-immeubles",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return metadataPage("secteurs/administrateurs-immeubles", base);
}

export default async function AdministrateursImmeubles() {
  return <CmsPage chemin="secteurs/administrateurs-immeubles" />;
}
