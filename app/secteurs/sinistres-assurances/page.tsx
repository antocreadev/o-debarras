import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { PageHero, Section, Rows, Tiles, Prose } from "@/components/page/blocks";
import { StructuredDataComponent } from "@/components/structured-data-component";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo-utils";

const PATH = "/secteurs/sinistres-assurances";

const sinistres = [
  {
    title: "Incendie",
    text: "Évacuation des biens endommagés, nettoyage des résidus et préparation des lieux pour les travaux de rénovation.",
  },
  {
    title: "Dégât des eaux",
    text: "Évacuation rapide des biens détériorés par l'eau, pour éviter des dommages supplémentaires comme les moisissures.",
  },
  {
    title: "Catastrophes naturelles",
    text: "Inondations, tempêtes ou autres événements climatiques : gestion des débris et des matériaux endommagés.",
  },
  {
    title: "Squats et dégradations",
    text: "Remise en état de biens occupés illégalement ou vandalisés : évacuation complète et nettoyage approfondi.",
  },
];

const engagements = [
  {
    title: "Intervention d'urgence",
    text: "Disponibles 7 jours sur 7 pour les situations urgentes. Intervention possible sous 24 h.",
  },
  {
    title: "Documentation complète",
    text: "Photos avant et après, inventaires détaillés et certificats pour vos dossiers d'assurance et vos expertises.",
  },
  {
    title: "Coordination avec les experts",
    text: "On a l'habitude de travailler avec les experts d'assurance et les professionnels du bâtiment.",
  },
];

const etapes = [
  {
    title: "Appel",
    text: "Vous nous appelez, on évalue la situation et on planifie une intervention rapide.",
  },
  {
    title: "État des lieux",
    text: "Documentation photographique complète et inventaire détaillé pour votre dossier d'assurance.",
  },
  {
    title: "Débarras sécurisé",
    text: "Évacuation des biens endommagés, triés entre récupérables et non récupérables, et mise en sécurité des lieux.",
  },
  {
    title: "Documentation finale",
    text: "On vous remet les documents nécessaires pour votre assurance : photos, inventaires, certificats.",
  },
];

export const metadata: Metadata = {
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
    canonical: PATH,
  },
};

export default function SinistresAssurancesPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Accueil", url: "/" },
    { name: "Sinistres et assurances", url: PATH },
  ]);

  const serviceSchema = generateServiceSchema({
    name: "Débarras après sinistre en Corse",
    description:
      "Débarras après incendie, dégât des eaux, catastrophe naturelle, squat ou dégradation, avec documentation pour les assurances, partout en Corse.",
    url: PATH,
  });

  return (
    <>
      <StructuredDataComponent data={[breadcrumbSchema, serviceSchema]} />
      <Navigation />
      <main id="contenu">
        <PageHero
          crumbs={[
            { name: "Accueil", href: "/" },
            { name: "Sinistres et assurances", href: PATH },
          ]}
          title="Débarras après sinistre"
          lead="Face à un sinistre, chaque minute compte. On intervient rapidement pour débarrasser et sécuriser les lieux, en coordination avec votre assurance."
          image={{
            src: "/chantiers/pietranera.webp",
            alt: "Débris, palettes et encombrants entassés contre la façade d'une maison, sous une pergola métallique",
          }}
        />

        <Section
          title="Les sinistres qu'on traite"
          lead="Tous les types de sinistres qui demandent un débarras professionnel, partout en Corse."
        >
          <Tiles cols={2} items={sinistres} />
        </Section>

        <Section tone="plaque" layout="split" title="Agir vite, garder une trace">
          <Prose>
            <p>
              Un incendie, un dégât des eaux ou une catastrophe naturelle, c'est d'abord un choc. Il faut
              pourtant agir vite : limiter les dégâts, sécuriser les lieux et lancer les démarches avec
              l'assurance.
            </p>
            <p>
              On évacue les biens endommagés, on documente l'état des lieux pour votre assureur et on
              prépare le terrain pour la remise en état.
            </p>
            <p>
              <strong>Intervention d'urgence 7 jours sur 7, partout en Corse.</strong>
            </p>
          </Prose>
        </Section>

        <Section title="Nos atouts">
          <Tiles cols={3} items={engagements} />
        </Section>

        <Section tone="plaque" layout="split" title="Comment on travaille">
          <Rows numbered items={etapes} />
        </Section>

        <CTASection
          title="Un sinistre à traiter ?"
          text="Appelez-nous : on évalue la situation et on planifie l'intervention. Le devis est gratuit et sans engagement."
        />
      </main>
      <Footer />
    </>
  );
}
