import { Clock, FileText, Shield, Users } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/site/chrome";
import { Section, SectionHeading } from "@/components/site/ui";
import {
  ChantierProof,
  HeroPoints,
  OtherSectors,
  ProcessBlock,
  SectorHero,
  SectorIntro,
  ServiceRows,
  ValueGrid,
  fr,
} from "@/components/site/secteurs/sector";

export const metadata: Metadata = {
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

const services = [
  {
    title: "Débarras de bâtiments publics",
    text: "Écoles, mairies, centres sociaux, bibliothèques : nous intervenons dans tous types de bâtiments publics pour des débarras complets ou partiels.",
  },
  {
    title: "Gestion des encombrants",
    text: "Collecte et traitement des encombrants déposés par les administrés, avec tri et recyclage systématique.",
  },
  {
    title: "Débarras d'urgence",
    text: "Intervention rapide en cas de sinistre, squat, ou situation nécessitant une remise en état urgente des locaux.",
  },
  {
    title: "Destruction d'archives",
    text: "Destruction sécurisée et confidentielle des archives administratives avec certificat de destruction conforme aux normes.",
  },
];

const advantages = [
  { icon: <FileText />, title: "Procédures administratives simplifiées", text: "Nous connaissons les contraintes administratives et adaptons nos procédures en conséquence." },
  { icon: <Clock />, title: "Flexibilité horaire", text: "Interventions possibles hors horaires d'ouverture pour ne pas perturber le service public." },
  { icon: <Shield />, title: "Assurances complètes", text: "Couverture d'assurance adaptée aux interventions dans les bâtiments publics." },
  { icon: <Users />, title: "Équipes formées", text: "Personnel sensibilisé aux spécificités du secteur public et aux règles de sécurité." },
];

const steps = [
  {
    title: "Demande et devis",
    text: "Réception de votre demande et établissement d'un devis détaillé conforme aux procédures de marchés publics.",
  },
  {
    title: "Planification",
    text: "Organisation de l'intervention en coordination avec vos services pour minimiser les perturbations.",
  },
  {
    title: "Intervention",
    text: "Débarras professionnel avec tri systématique et respect des normes de sécurité et environnementales.",
  },
  {
    title: "Traçabilité",
    text: "Remise de tous les documents nécessaires : bordereaux de suivi, certificats de recyclage, factures détaillées.",
  },
];

export default function CollectivitesAdministrationsPage() {
  return (
    <>
      <SectorHero
        crumb="Collectivités"
        kicker="Secteur public"
        title="Débarras pour collectivités et administrations"
        text="Ò Débarras accompagne les collectivités locales et administrations corses dans leurs projets de débarras avec une expertise adaptée aux contraintes du secteur public."
        image="/v/ajaccio-leclerc-apres.webp"
        imageAlt="Grande pièce vide et nettoyée après un débarras à Ajaccio"
        aside={<HeroPoints title="Pour le secteur public" points={["Procédures simplifiées", "Flexibilité horaire", "Assurances complètes", "Équipes formées"]} />}
      />

      <Section>
        <SectorIntro
          index="01"
          kicker="Un partenaire de confiance"
          title="Les exigences du secteur public, bien comprises"
          lead={fr(
            "Les collectivités territoriales et administrations publiques font face à des besoins spécifiques en matière de débarras : respect des procédures administratives, gestion budgétaire rigoureuse, traçabilité des opérations, et respect des normes environnementales.",
          )}
          paragraphs={[
            "Fort de notre expérience avec les acteurs publics corses, nous proposons des solutions adaptées qui répondent à ces exigences tout en garantissant efficacité et réactivité.",
          ]}
        />
      </Section>

      <Section tone="alt">
        <SectionHeading
          index="02"
          kicker="Nos services dédiés"
          title="Des prestations adaptées aux collectivités"
          text="Des prestations complètes adaptées aux besoins des collectivités et administrations."
        />
        <div className="mt-14">
          <ServiceRows items={services} />
        </div>
      </Section>

      <Section>
        <SectionHeading index="03" kicker="Pourquoi nous choisir" title={fr("Sans perturber le service public")} />
        <div className="mt-14">
          <ValueGrid items={advantages} />
        </div>
      </Section>

      <Section tone="alt">
        <ChantierProof slug="borgo" reverse />
      </Section>

      <Section>
        <ProcessBlock
          index="04"
          kicker="Notre processus"
          title="Une intervention cadrée, de la demande à la traçabilité"
          text="Quatre étapes conformes à vos procédures, documentées de bout en bout."
          items={steps}
        />
      </Section>

      <OtherSectors current="/secteurs/collectivites-administrations" />
      <CtaBand title={fr("Un projet pour votre collectivité ?")} text={fr("Envoyez-nous votre demande : nous établissons un devis détaillé et planifions l'intervention avec vos services.")} />
    </>
  );
}
