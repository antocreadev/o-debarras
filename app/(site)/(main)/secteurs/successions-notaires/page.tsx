import type { Metadata } from "next";
import { CmsPage } from "@/components/site/pages/cms-page";
import { metadataPage } from "@/lib/pages/data";

/* Textes et photos modifiables dans l'admin : « Pages du site » › secteurs/successions-notaires */

const base: Metadata = {
  title: "Débarras Succession & Notaires en Corse | Après Décès | Ò Débarras",
  description:
    "Service de débarras pour successions en Corse. Débarras après décès avec respect et empathie. Tri, inventaire, coordination notaires. Discrétion absolue. Accompagnement des familles.",
  keywords: [
    "débarras succession Corse",
    "débarras après décès Corse",
    "notaire débarras Corse",
    "vide maison succession",
    "inventaire succession débarras",
    "débarras héritage",
    "mise en vente après succession",
    "accompagnement famille débarras",
  ],
  openGraph: {
    title: "Débarras Succession & Notaires | Ò Débarras",
    description:
      "Accompagnement respectueux des familles et notaires pour débarras de successions en Corse.",
    type: "website",
  },
  alternates: {
    canonical: "/secteurs/successions-notaires",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return metadataPage("secteurs/successions-notaires", base);
}

export default async function SuccessionsNotairesPage() {
  return <CmsPage chemin="secteurs/successions-notaires" />;
}
