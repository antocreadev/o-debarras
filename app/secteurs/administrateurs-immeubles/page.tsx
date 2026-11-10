import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { PageHero, Section, Rows, Tiles } from "@/components/page/blocks";
import { StructuredDataComponent } from "@/components/structured-data-component";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo-utils";

const PATH = "/secteurs/administrateurs-immeubles";

const services = [
  {
    title: "Parties communes",
    text: "Halls, couloirs, caves communes, locaux vélos : on évacue les encombrants pour garder l'immeuble propre.",
  },
  {
    title: "Caves et greniers",
    text: "Caves et greniers privatifs ou communs, vidés avec un tri et un recyclage systématiques.",
  },
  {
    title: "Après le départ d'un locataire",
    text: "Remise en état rapide de l'appartement entre deux locataires, pour le compte des propriétaires.",
  },
  {
    title: "Gestion des encombrants",
    text: "Collectes régulières d'encombrants organisées pour les résidents de la copropriété.",
  },
];

const situations = [
  {
    title: "Parties communes encombrées",
    text: "Des résidents laissent des objets dans les couloirs, les halls ou les locaux communs. On dégage les espaces rapidement.",
  },
  {
    title: "Caves et greniers abandonnés",
    text: "Laissés à l'abandon par d'anciens propriétaires ou locataires. Débarras complet, avec recherche du propriétaire si nécessaire.",
  },
  {
    title: "Départ précipité d'un locataire",
    text: "Le locataire part en laissant ses affaires. On remet l'appartement en état pour qu'il puisse être reloué.",
  },
  {
    title: "Avant une assemblée générale",
    text: "Nettoyage des parties communes pour présenter la copropriété sous son meilleur jour.",
  },
  {
    title: "Avant des travaux",
    text: "Débarras préalable à une rénovation des parties communes ou des parties privatives.",
  },
];

const engagements = [
  {
    title: "Interventions planifiées",
    text: "Régulières ou ponctuelles, selon les besoins de la copropriété.",
  },
  {
    title: "Respect des résidents",
    text: "Des interventions discrètes, sans troubler la tranquillité des copropriétaires.",
  },
  {
    title: "Tri et recyclage",
    text: "Tri systématique et valorisation des déchets.",
  },
  {
    title: "Tarifs dégressifs",
    text: "Tarifs préférentiels pour les contrats annuels et les interventions régulières.",
  },
];

export const metadata: Metadata = {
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
    canonical: PATH,
  },
};

export default function AdministrateursImmeubles() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Accueil", url: "/" },
    { name: "Administrateurs d'immeubles", url: PATH },
  ]);

  const serviceSchema = generateServiceSchema({
    name: "Débarras pour administrateurs d'immeubles et syndics en Corse",
    description:
      "Débarras de parties communes, caves et greniers, remise en état après départ de locataire et gestion des encombrants pour les copropriétés en Corse.",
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
            { name: "Administrateurs d'immeubles", href: PATH },
          ]}
          title="Débarras pour administrateurs d'immeubles et syndics"
          lead="On accompagne les syndics et les administrateurs de biens dans la gestion des débarras en copropriété, avec réactivité et méthode."
          image={{
            src: "/chantiers/bastia-general-de-gaulle.webp",
            alt: "Façade d'un immeuble ancien aux volets bleus, boulevard Général-de-Gaulle à Bastia",
          }}
          sign={{ nom: "Bastia", commune: "Boulevard Général-de-Gaulle" }}
        />

        <Section
          title="Ce qu'on prend en charge"
          lead="Parties communes encombrées, caves et greniers à vider, appartements à remettre en état entre deux locataires : les besoins d'une copropriété reviennent souvent. On intervient dans toute la Corse, du petit immeuble résidentiel aux grandes résidences."
        >
          <Tiles cols={2} items={services} />
        </Section>

        <Section tone="plaque" layout="split" title="Situations courantes">
          <Rows items={situations} />
        </Section>

        <Section
          title="Pourquoi travailler avec nous"
          lead="Un service pensé pour les contraintes de la gestion immobilière : réactivité, souplesse sur les horaires et tarifs adaptés aux interventions régulières."
        >
          <Tiles cols={4} items={engagements} />
        </Section>

        <CTASection
          title="Une copropriété à dégager ?"
          text="Parties communes, caves, logement à remettre en location : décrivez-nous la situation, on vous répond avec un devis gratuit et sans engagement."
        />
      </main>
      <Footer />
    </>
  );
}
