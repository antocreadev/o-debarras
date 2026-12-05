import type { Metadata } from "next";
import { CmsPage } from "@/components/site/pages/cms-page";
import { metadataPage } from "@/lib/pages/data";

/* Textes et photos modifiables dans l'admin : « Pages du site » › secteurs/sinistres-assurances */

const base: Metadata = {
  title:
    "Débarras Sinistres & Assurances en Corse | Incendie, Dégât des Eaux | Ò Débarras",
  description:
    "Intervention d'urgence pour sinistres en Corse. Débarras après incendie, dégât des eaux, catastrophes naturelles. Disponible 7j/7. Documentation complète pour assurances.",
  keywords: [
    "débarras sinistre Corse",
    "débarras après incendie",
    "dégât des eaux débarras",
    "catastrophe naturelle débarras",
    "urgence sinistre Corse",
    "expertise assurance débarras",
    "documentation sinistre",
    "squat dégradation débarras",
  ],
  openGraph: {
    title: "Débarras Sinistres & Assurances | Ò Débarras",
    description:
      "Intervention d'urgence 7j/7 pour sinistres en Corse. Documentation complète pour assureurs.",
    type: "website",
  },
  alternates: {
    canonical: "/secteurs/sinistres-assurances",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return metadataPage("secteurs/sinistres-assurances", base);
}

export default async function SinistresAssurancesPage() {
  return <CmsPage chemin="secteurs/sinistres-assurances" />;
}
