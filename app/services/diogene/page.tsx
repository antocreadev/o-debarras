import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { BeforeAfterSlider } from "@/components/before-after-slider";
import { CTASection } from "@/components/cta-section";
import { PageHero, Section, Rows, Tiles, Faq, ButtonLink, Prose } from "@/components/page/blocks";
import { StructuredDataComponent } from "@/components/structured-data-component";
import { site } from "@/lib/site";
import {
  generateBreadcrumbSchema,
  generateServiceSchema,
  generateFAQSchema,
} from "@/lib/seo-utils";

const features = [
  {
    title: "Accompagnement personnalisé",
    description:
      "Une approche humaine et bienveillante, adaptée à chaque situation.",
  },
  {
    title: "Discrétion absolue",
    description: "Une intervention discrète, respectueuse de la vie privée.",
  },
  {
    title: "Équipe formée",
    description: "Des professionnels formés aux situations sensibles.",
  },
  {
    title: "Mandataires judiciaires",
    description: "Collaboration avec les services sociaux et les mandataires.",
  },
];

const faqs = [
  {
    question: "Qu'est-ce que le syndrome de Diogène ?",
    answer:
      "Le syndrome de Diogène est un trouble comportemental caractérisé par une accumulation excessive d'objets et un défaut d'hygiène. Notre équipe est formée pour intervenir avec discrétion et respect dans ces situations complexes.",
  },
  {
    question: "Comment se déroule une intervention Diogène ?",
    answer:
      "Notre intervention est progressive et respectueuse. Nous travaillons en collaboration avec les services sociaux et mandataires judiciaires. La discrétion absolue est garantie.",
  },
  {
    question: "Intervenez-vous dans toute la Corse ?",
    answer:
      "Oui, nous intervenons dans toute la Corse pour les cas de syndrome de Diogène et syllogomanie. Contactez-nous au 07 84 71 73 01 pour une évaluation confidentielle.",
  },
];

export const metadata: Metadata = {
  title: "Syndrome de Diogène Corse | Intervention Spécialisée Discrète",
  description:
    "Intervention spécialisée syndrome de Diogène et syllogomanie en Corse. Équipe formée, discrétion absolue, accompagnement respectueux.",
  keywords: [
    "syndrome de Diogène Corse",
    "syllogomanie Corse",
    "débarras Diogène",
    "nettoyage insalubrité Corse",
    "accumulation compulsive",
    "intervention Diogène discrète",
    "débarras situations complexes",
    "accompagnement psychologique débarras",
    "services sociaux débarras",
    "mandataires judiciaires Corse",
    "débarras Diogène Ajaccio",
    "débarras Diogène Bastia",
  ],
  authors: [{ name: "Ò Débarras" }],
  creator: "Ò Débarras",
  publisher: "Ò Débarras",
  openGraph: {
    title: "Syndrome de Diogène Corse | Ò Débarras",
    description:
      "Intervention spécialisée et discrète pour syndrome de Diogène en Corse. Équipe formée et sensibilisée.",
    url: "https://www.odebarras-corse.fr/services/diogene",
    siteName: "Ò Débarras",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ò Débarras - Intervention Syndrome de Diogène en Corse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Syndrome de Diogène Corse | Ò Débarras",
    description:
      "Intervention spécialisée et discrète pour syndrome de Diogène en Corse.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "/services/diogene",
  },
};

export default function DiogenePage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Accueil", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Syndrome de Diogène", url: "/services/diogene" },
  ]);

  const serviceSchema = generateServiceSchema({
    name: "Intervention Syndrome de Diogène et Syllogomanie",
    description:
      "Intervention spécialisée pour syndrome de Diogène et syllogomanie en Corse. Équipe formée, discrétion absolue, accompagnement respectueux.",
    url: "/services/diogene",
  });

  const faqSchema = generateFAQSchema(faqs);

  return (
    <>
      <StructuredDataComponent data={[breadcrumbSchema, serviceSchema, faqSchema]} />
      <Navigation />
      <main id="contenu">
        <PageHero
          crumbs={[
            { name: "Accueil", href: "/" },
            { name: "Services", href: "/services" },
            { name: "Syndrome de Diogène", href: "/services/diogene" },
          ]}
          title="Syndrome de Diogène"
          lead="Une intervention spécialisée, menée avec discrétion et respect, pour les logements touchés par le syndrome de Diogène ou la syllogomanie."
          image={{
            src: "/dio-avant.jpg",
            alt: "Pièce envahie d'objets accumulés, avant une intervention Diogène d'Ò Débarras",
          }}
          actions={
            <>
              <ButtonLink href="/contact" variant="light">
                Contact confidentiel
              </ButtonLink>
              <ButtonLink href={site.phoneHref} variant="outline-light">
                <Phone className="h-[1.1rem] w-[1.1rem]" aria-hidden />
                {site.phoneDisplay}
              </ButtonLink>
            </>
          }
        />

        <Section
          title="Notre engagement"
          lead="Une approche professionnelle et humaine, du premier appel jusqu'au logement remis en état."
        >
          <Tiles
            cols={4}
            items={features.map((f) => ({ title: f.title, text: f.description }))}
          />
        </Section>

        <Section tone="plaque" layout="split" title="Comprendre le syndrome de Diogène">
          <Prose>
            <p>
              Le syndrome de Diogène est un trouble du comportement caractérisé par une accumulation
              excessive d'objets et un isolement social. Cette situation demande une intervention
              professionnelle et respectueuse.
            </p>
            <p>
              Notre équipe est formée pour intervenir dans ces situations sensibles. Nous travaillons
              en lien étroit avec les services sociaux, les familles et les mandataires judiciaires,
              pour une prise en charge globale et respectueuse de la personne.
            </p>
            <p>
              Chaque intervention est menée avec une discrétion absolue, dans le respect de la dignité
              et de l'intimité des personnes concernées. Nous savons combien ces situations sont
              lourdes sur le plan émotionnel.
            </p>
          </Prose>
        </Section>

        <Section
          layout="split"
          title="Comment se déroule l'intervention"
          lead="Une intervention progressive, à un rythme qui respecte la personne."
        >
          <Rows
            numbered
            items={[
              {
                title: "Évaluation confidentielle",
                text: "Un premier contact pour comprendre la situation et établir un plan d'action.",
              },
              {
                title: "Coordination",
                text: "Collaboration avec les services sociaux, la famille et les professionnels de santé si nécessaire.",
              },
              {
                title: "Débarras progressif",
                text: "Un débarras organisé, avec un tri méticuleux des objets.",
              },
              {
                title: "Nettoyage complet",
                text: "Remise en état du logement, avec nettoyage approfondi et désinfection.",
              },
            ]}
          />
        </Section>

        <Section
          tone="plaque"
          layout="split"
          title="Confidentialité et respect"
          lead="Une discrétion totale, pour la personne comme pour son voisinage."
        >
          <Rows
            items={[
              {
                title: "Tenue et véhicules discrets",
                text: "Notre équipe travaille en tenue discrète et utilise des véhicules banalisés.",
              },
              {
                title: "Secret professionnel",
                text: "Chaque membre de l'équipe est tenu au secret professionnel et formé à la gestion des situations sensibles.",
              },
            ]}
          />
        </Section>

        <Section
          title="Nos interventions"
          lead="Deux exemples d'interventions menées avec discrétion. Faites glisser la poignée pour comparer."
        >
          <div className="grid gap-10 lg:grid-cols-2">
            {[
              {
                titre: "Chambre",
                avant: "/diogene-1-1.png",
                apres: "/diogene-1.png",
                alt: "chambre très encombrée vidée par Ò Débarras",
              },
              {
                titre: "Remise",
                avant: "/dio-avant.jpg",
                apres: "/dio-apres.jpg",
                alt: "remise remplie d'objets et de sacs, vidée jusqu'au sol par Ò Débarras",
              },
            ].map((x) => (
              <figure key={x.titre}>
                <BeforeAfterSlider
                  beforeImage={x.avant}
                  afterImage={x.apres}
                  alt={x.alt}
                  className="aspect-[4/5]"
                />
                <figcaption className="mt-3 font-display text-[1.45rem] font-bold">{x.titre}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-12">
            <ButtonLink href="/realisations" variant="outline">
              Voir toutes nos réalisations
            </ButtonLink>
          </div>
        </Section>

        <Section tone="plaque" layout="split" title="Questions fréquentes">
          <Faq items={faqs} />
        </Section>

        <CTASection
          title="Besoin d'aide ?"
          text="Contactez-nous en toute confidentialité. Nous sommes là pour vous aider, avec professionnalisme et bienveillance."
        />
      </main>
      <Footer />
    </>
  );
}
