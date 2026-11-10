import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { PageHero, Section, Rows, Tiles } from "@/components/page/blocks";
import { StructuredDataComponent } from "@/components/structured-data-component";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo-utils";

const PATH = "/secteurs/mandataires-judiciaires";

const services = [
  {
    title: "Biens saisis",
    text: "Évacuation complète de biens immobiliers saisis dans le cadre d'une procédure judiciaire : saisie immobilière, expulsion.",
  },
  {
    title: "Inventaires détaillés",
    text: "Des inventaires précis et documentés, avec photos et descriptions, pour les besoins de la justice.",
  },
  {
    title: "Mise en sécurité",
    text: "Sécurisation des lieux après le débarras, pour éviter squats et dégradations en attendant la vente ou la restitution.",
  },
  {
    title: "Destruction sécurisée",
    text: "Destruction confidentielle des documents sensibles, avec certificat de destruction.",
  },
];

const situations = [
  {
    title: "Saisies immobilières",
    text: "Débarras complet du bien saisi pour permettre sa mise en vente dans les meilleures conditions.",
  },
  {
    title: "Expulsions",
    text: "Évacuation des biens laissés sur place après une expulsion, avec inventaire et stockage si nécessaire.",
  },
  {
    title: "Liquidations judiciaires",
    text: "Débarras de locaux professionnels, avec tri et valorisation des actifs.",
  },
  {
    title: "Tutelles et curatelles",
    text: "Débarras du logement d'une personne sous protection juridique, avec respect et empathie.",
  },
  {
    title: "Successions conflictuelles",
    text: "Une intervention neutre et documentée dans les successions complexes qui nécessitent l'intervention de la justice.",
  },
];

const engagements = [
  {
    title: "Respect des procédures",
    text: "Compréhension des procédures judiciaires et respect strict du cadre légal.",
  },
  {
    title: "Documentation rigoureuse",
    text: "Inventaires détaillés, photos horodatées et certificats : chaque étape est tracée pour vos dossiers.",
  },
  {
    title: "Confidentialité absolue",
    text: "Discrétion totale sur les situations et respect du secret professionnel.",
  },
  {
    title: "Assurance adaptée",
    text: "Une couverture d'assurance adaptée aux interventions dans un cadre judiciaire.",
  },
];

const etapes = [
  {
    title: "Réception du mandat",
    text: "Vous nous transmettez la demande avec les documents juridiques nécessaires : ordonnance, jugement…",
  },
  {
    title: "Visite et devis",
    text: "Visite des lieux et devis détaillé, conforme aux exigences de la procédure.",
  },
  {
    title: "Inventaire contradictoire",
    text: "Inventaire détaillé avec photos horodatées, en présence d'un commissaire de justice (ex-huissier) si nécessaire.",
  },
  {
    title: "Débarras et tri",
    text: "Évacuation des biens, triés entre objets de valeur, documents et biens recyclables, avec une traçabilité complète.",
  },
  {
    title: "Documentation finale",
    text: "On vous remet tous les documents requis : inventaires, photos, certificats, bordereaux de suivi des déchets.",
  },
];

export const metadata: Metadata = {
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
    canonical: PATH,
  },
};

export default function MandatairesJudiciairesPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Accueil", url: "/" },
    { name: "Mandataires judiciaires", url: PATH },
  ]);

  const serviceSchema = generateServiceSchema({
    name: "Débarras pour mandataires judiciaires en Corse",
    description:
      "Débarras de biens saisis, expulsions, liquidations judiciaires, tutelles et curatelles : inventaires détaillés, mise en sécurité et destruction sécurisée de documents, partout en Corse.",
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
            { name: "Mandataires judiciaires", href: PATH },
          ]}
          title="Débarras pour mandataires judiciaires"
          lead="On accompagne les mandataires judiciaires dans leurs missions avec rigueur, confidentialité et dans le respect des procédures légales."
          image={{
            src: "/chantiers/cartons-fourgon.webp",
            alt: "Cartons fermés et objets triés sur une allée dallée, à côté d'un fourgon aux portes ouvertes",
          }}
        />

        <Section
          title="Ce qu'on prend en charge"
          lead="Saisies immobilières, expulsions, liquidations judiciaires, tutelles, curatelles : ces missions se déroulent dans un cadre légal strict. On intervient avec la rigueur et la confidentialité requises, et on fournit toute la documentation nécessaire."
        >
          <Tiles cols={2} items={services} />
        </Section>

        <Section tone="plaque" layout="split" title="Situations d'intervention">
          <Rows items={situations} />
        </Section>

        <Section
          title="Nos atouts"
          lead="Notre expérience avec les mandataires judiciaires corses nous permet d'anticiper vos besoins et d'adapter le service à chaque situation."
        >
          <Tiles cols={4} items={engagements} />
        </Section>

        <Section
          tone="plaque"
          layout="split"
          title="Comment on travaille"
          lead="Dans les délais imposés par la procédure, avec une trace écrite de chaque étape."
        >
          <Rows numbered items={etapes} />
        </Section>

        <CTASection
          title="Un mandat à exécuter ?"
          text="Transmettez-nous la demande et les pièces utiles : on organise la visite et on vous adresse un devis détaillé, gratuit et sans engagement."
        />
      </main>
      <Footer />
    </>
  );
}
