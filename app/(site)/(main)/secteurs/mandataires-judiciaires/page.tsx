import type { Metadata } from "next";
import { CmsPage } from "@/components/site/pages/cms-page";
import { metadataPage } from "@/lib/pages/data";

/* Textes et photos modifiables dans l'admin : « Pages du site » › secteurs/mandataires-judiciaires */

const base: Metadata = {
  title:
    "Débarras pour Mandataires Judiciaires en Corse | Saisies & Procédures | Ò Débarras",
  description:
    "Service de débarras pour mandataires judiciaires en Corse. Biens saisis, expulsions, inventaires détaillés, destruction sécurisée. Confidentialité et documentation rigoureuse.",
  keywords: [
    "débarras mandataires judiciaires Corse",
    "débarras biens saisis",
    "expulsion débarras Corse",
    "inventaire judiciaire",
    "sécurisation lieux après débarras",
    "destruction documents confidentiels",
    "procédures judiciaires débarras",
    "saisie immobilière débarras",
  ],
  openGraph: {
    title: "Débarras pour Mandataires Judiciaires | Ò Débarras",
    description:
      "Partenaire des mandataires judiciaires en Corse pour débarras de biens saisis et procédures légales.",
    type: "website",
  },
  alternates: {
    canonical: "/secteurs/mandataires-judiciaires",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return metadataPage("secteurs/mandataires-judiciaires", base);
}

export default async function MandatairesJudiciairesPage() {
  return <CmsPage chemin="secteurs/mandataires-judiciaires" />;
}
