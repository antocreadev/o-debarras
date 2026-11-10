import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { PageHero, Section, Rows, Tiles } from "@/components/page/blocks";
import { StructuredDataComponent } from "@/components/structured-data-component";
import {
  generateBreadcrumbSchema,
  generateHowToSchema,
  generateAggregateOfferSchema,
  generateSpeakableSchema,
} from "@/lib/seo-utils";

const mainServices = [
  {
    title: "Débarras pour les particuliers",
    href: "/services/particuliers",
    link: "Le débarras pour les particuliers",
    description:
      "Appartements, maisons, caves, greniers, garages : nous prenons en charge tout le débarras, du tri au transport, avec un recyclage responsable.",
    features: [
      "Intervention rapide sous 48h",
      "Devis gratuit et sans engagement",
      "Tri et recyclage systématique",
      "Nettoyage après débarras",
      "Respect de votre intimité",
    ],
  },
  {
    title: "Syndrome de Diogène et syllogomanie",
    href: "/services/diogene",
    link: "L'intervention Diogène",
    description:
      "Nous prenons en charge les situations complexes liées au syndrome de Diogène et à la syllogomanie, avec respect et discrétion, pour accompagner les personnes concernées et leurs proches.",
    features: [
      "Équipe formée et sensibilisée",
      "Discrétion absolue garantie",
      "Accompagnement psychologique possible",
      "Intervention progressive et respectueuse",
      "Coordination avec les services sociaux",
    ],
  },
  {
    title: "Débarras pour les professionnels",
    href: "/services/professionnels",
    link: "Le débarras pour les professionnels",
    description:
      "Entreprises, commerces, bureaux et locaux professionnels : déménagement, fermeture, rénovation ou réorganisation, nous nous adaptons à vos contraintes.",
    features: [
      "Intervention hors horaires d'ouverture",
      "Gestion des archives et destruction sécurisée",
      "Débarras de matériel informatique",
      "Certificats de destruction",
      "Respect des normes RGPD",
    ],
  },
];

const itemsWeHandle = [
  {
    name: "Mobilier et bibelots",
    description: "Tous types de meubles et d'objets décoratifs.",
  },
  {
    name: "Électroménager et informatique",
    description: "Appareils électriques et électroniques.",
  },
  {
    name: "Livres et archives",
    description: "Documentation, livres, archives professionnelles.",
  },
  {
    name: "Linge et textiles",
    description: "Vêtements, rideaux, tissus d'ameublement.",
  },
  {
    name: "Gravats et déchets verts",
    description: "Matériaux de construction, végétaux.",
  },
  {
    name: "Documents confidentiels",
    description: "Destruction sécurisée, avec certificat de destruction.",
  },
];

const howToSteps = [
  {
    name: "Contactez-nous",
    text: "Appelez-nous au 07 84 71 73 01 ou remplissez notre formulaire de contact en ligne. Décrivez brièvement votre situation.",
  },
  {
    name: "Visite d'évaluation",
    text: "Nous organisons une visite gratuite pour évaluer le volume à débarrasser et les spécificités de l'intervention.",
  },
  {
    name: "Recevez votre devis",
    text: "Nous vous remettons un devis détaillé et transparent, sans frais cachés. Le devis est gratuit et sans engagement.",
  },
  {
    name: "Planification de l'intervention",
    text: "Une fois le devis accepté, nous fixons ensemble une date d'intervention qui vous convient.",
  },
  {
    name: "Débarras et nettoyage",
    text: "Notre équipe effectue le débarras complet, trie les objets pour le recyclage et nettoie les lieux après l'intervention.",
  },
];

export const metadata: Metadata = {
  title: "Services de Débarras Corse | Particuliers & Professionnels",
  description:
    "Tous nos services de débarras en Corse : particuliers, professionnels, syndrome de Diogène. Tri, recyclage, devis gratuit 48h.",
  keywords: [
    "services débarras Corse",
    "débarras complet Corse",
    "types de débarras",
    "prestations débarras",
    "débarras tout en un",
    "solutions débarras Corse",
    "débarras maison Corse",
    "débarras entreprise Corse",
    "débarras Diogène Corse",
  ],
  authors: [{ name: "Ò Débarras" }],
  creator: "Ò Débarras",
  publisher: "Ò Débarras",
  openGraph: {
    title: "Services de Débarras Corse | Ò Débarras",
    description:
      "Découvrez toutes nos prestations de débarras : particuliers, professionnels, syndrome de Diogène.",
    url: "https://www.odebarras-corse.fr/services",
    siteName: "Ò Débarras",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ò Débarras - Services de débarras en Corse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services de Débarras Corse | Ò Débarras",
    description:
      "Tous nos services de débarras en Corse : particuliers, professionnels, syndrome de Diogène.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Accueil", url: "/" },
    { name: "Services", url: "/services" },
  ]);

  // HowTo : comment demander un débarras (étapes réutilisées dans la page)
  const howToSchema = generateHowToSchema({
    name: "Comment demander un débarras avec Ò Débarras",
    description:
      "Guide complet pour demander un service de débarras professionnel en Corse",
    totalTime: "PT30M",
    steps: howToSteps,
  });

  // AggregateOffer : tarifs indicatifs
  const offerSchema = generateAggregateOfferSchema({
    name: "Services de débarras professionnel en Corse",
    lowPrice: 150,
    highPrice: 3000,
    priceCurrency: "EUR",
    availability: "https://schema.org/InStock",
  });

  // Speakable : cible le titre et le chapeau du hero
  const speakableSchema = generateSpeakableSchema([
    ".main-title",
    ".main-description",
  ]);

  return (
    <>
      <StructuredDataComponent
        data={[breadcrumbSchema, howToSchema, offerSchema, speakableSchema]}
      />
      <Navigation />
      <main id="contenu">
        <PageHero
          crumbs={[
            { name: "Accueil", href: "/" },
            { name: "Services", href: "/services" },
          ]}
          title={<span className="main-title">Des solutions complètes de débarras en Corse</span>}
          lead={
            <p className="main-description">
              De la simple évacuation de meubles aux situations les plus complexes, Ò Débarras
              s'occupe de votre débarras avec efficacité et discrétion.
            </p>
          }
          image={{
            src: "/chantiers/camion-charge.webp",
            alt: "Camion chargé de meubles emballés et d'encombrants, hayon baissé",
          }}
        />

        <Section
          title="Nos trois services"
          lead="Particuliers, situations de Diogène ou professionnels : choisissez votre cas pour voir le détail."
        >
          <ul className="border-t border-maquis-200">
            {mainServices.map((s) => (
              <li
                key={s.href}
                className="grid gap-6 border-b border-maquis-200 py-10 lg:grid-cols-12 lg:gap-8"
              >
                <div className="lg:col-span-6">
                  <h3 className="font-display text-[clamp(1.9rem,3.4vw,2.6rem)] font-bold leading-[1]">
                    <Link href={s.href} className="hover:underline hover:decoration-signal hover:underline-offset-4">
                      {s.title}
                    </Link>
                  </h3>
                  <p className="mt-4 max-w-[36rem] text-[1.05rem] leading-[1.65] text-maquis-700">
                    {s.description}
                  </p>
                  <Link
                    href={s.href}
                    className="mt-6 inline-block font-semibold text-maquis-900 underline decoration-maquis-300 underline-offset-4 hover:decoration-signal"
                  >
                    {s.link}
                  </Link>
                </div>
                <ul className="divide-y divide-maquis-200 border-y border-maquis-200 lg:col-span-5 lg:col-start-8 lg:self-start">
                  {s.features.map((f) => (
                    <li key={f} className="py-3 text-[1rem] text-encre">
                      {f}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          tone="plaque"
          title="Que débarrassons-nous ?"
          lead="Tous types de logements et de locaux en Corse, avec une grande variété d'objets, du mobilier encombrant aux biens personnels."
        >
          <Tiles
            items={itemsWeHandle.map((i) => ({ title: i.name, text: i.description }))}
          />
        </Section>

        <Section
          layout="split"
          title="Notre engagement environnemental"
          lead="Chaque intervention est l'occasion de trier, recycler et valoriser un maximum d'objets et de matériaux."
        >
          <Rows
            items={[
              {
                title: "Tri systématique",
                text: "Nous séparons les objets réutilisables, les recyclables et les déchets ultimes pour que chacun soit traité au bon endroit.",
              },
              {
                title: "Partenariats locaux",
                text: "Nous travaillons avec des associations et des recycleries corses pour donner une seconde vie aux objets.",
              },
              {
                title: "Traçabilité",
                text: "Nous vous fournissons des certificats de traitement et de recyclage, en toute transparence.",
              },
            ]}
          />
        </Section>

        <Section
          tone="plaque"
          layout="split"
          title="Comment demander un débarras"
          lead="Cinq étapes, du premier appel aux lieux rendus propres."
        >
          <Rows numbered items={howToSteps.map((s) => ({ title: s.name, text: s.text }))} />
        </Section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
