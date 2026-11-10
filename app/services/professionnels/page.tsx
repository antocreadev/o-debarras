import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { BeforeAfterSlider } from "@/components/before-after-slider";
import { CTASection } from "@/components/cta-section";
import { PageHero, Section, Rows, Tiles, Faq, ButtonLink, Prose } from "@/components/page/blocks";
import { StructuredDataComponent } from "@/components/structured-data-component";
import {
  generateBreadcrumbSchema,
  generateServiceSchema,
  generateFAQSchema,
} from "@/lib/seo-utils";

const services = [
  {
    title: "Locaux commerciaux",
    description:
      "Boutiques, restaurants, hôtels et autres commerces : fermeture, rénovation ou changement d'activité, on évacue tout.",
  },
  {
    title: "Bureaux",
    description:
      "Évacuation du mobilier et des équipements de bureau, matériel informatique compris.",
  },
  {
    title: "Entrepôts",
    description:
      "Vidage et nettoyage d'entrepôts industriels et de zones de stockage.",
  },
  {
    title: "Collectivités",
    description:
      "Mairies, écoles, hôpitaux et autres établissements publics, dans le respect des procédures administratives.",
  },
];

const faqs = [
  {
    question: "Proposez-vous des interventions hors horaires d'ouverture ?",
    answer:
      "Oui, nous pouvons intervenir en dehors des horaires d'ouverture pour minimiser l'impact sur votre activité professionnelle. Contactez-nous pour organiser une intervention adaptée.",
  },
  {
    question: "Délivrez-vous des certificats de destruction ?",
    answer:
      "Oui, nous délivrons des certificats de destruction pour tous les documents et matériels sensibles. Nous respectons les normes RGPD pour la destruction d'archives.",
  },
  {
    question: "Quels types de locaux professionnels débarrassez-vous ?",
    answer:
      "Nous intervenons pour tous types de locaux : boutiques, restaurants, hôtels, bureaux, entrepôts, administrations et collectivités locales.",
  },
];

export const metadata: Metadata = {
  title: "Débarras Professionnels Corse | Locaux, Bureaux, Entrepôts",
  description:
    "Service de débarras professionnels en Corse. Locaux commerciaux, bureaux, entrepôts. Destruction archives RGPD, certificats. Tarifs pros.",
  keywords: [
    "débarras professionnels Corse",
    "débarras locaux commerciaux Corse",
    "débarras bureaux Corse",
    "débarras entrepôts",
    "vidage local commercial",
    "débarras entreprise Corse",
    "destruction archives RGPD",
    "débarras matériel informatique",
    "certificat destruction Corse",
    "débarras hors horaires",
    "débarras bureaux Ajaccio",
    "débarras local commercial Bastia",
  ],
  authors: [{ name: "Ò Débarras" }],
  creator: "Ò Débarras",
  publisher: "Ò Débarras",
  openGraph: {
    title: "Débarras Professionnels en Corse | Ò Débarras",
    description:
      "Solutions de débarras adaptées aux entreprises et collectivités en Corse. Intervention rapide et discrète.",
    url: "https://www.odebarras-corse.fr/services/professionnels",
    siteName: "Ò Débarras",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ò Débarras - Service pour professionnels en Corse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Débarras Professionnels en Corse | Ò Débarras",
    description:
      "Solutions de débarras pour entreprises et collectivités en Corse.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "/services/professionnels",
  },
};

export default function ProfessionnelsPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Accueil", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Débarras Professionnels", url: "/services/professionnels" },
  ]);

  const serviceSchema = generateServiceSchema({
    name: "Débarras pour Professionnels en Corse",
    description:
      "Service de débarras pour professionnels en Corse. Intervention pour locaux commerciaux, bureaux, entrepôts. Gestion archives, destruction sécurisée RGPD, certificats de destruction.",
    url: "/services/professionnels",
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
            { name: "Professionnels", href: "/services/professionnels" },
          ]}
          title="Débarras professionnels"
          lead="Locaux commerciaux, bureaux, entrepôts, collectivités : on vide vos locaux en s'adaptant à votre activité et à vos contraintes."
          image={{
            src: "/chantiers/local-commercial.webp",
            alt: "Devanture d'un local commercial vidé, porte vitrée ouverte sur une pièce vide",
          }}
        />

        <Section
          title="Les locaux qu'on débarrasse"
          lead="Des solutions sur mesure pour chaque type d'activité."
        >
          <Tiles
            cols={4}
            items={services.map((s) => ({ title: s.title, text: s.description }))}
          />
        </Section>

        <Section tone="plaque" layout="split" title="Partenaire de vos projets professionnels">
          <Prose>
            <p>
              Nous accompagnons les entreprises, commerces et collectivités dans leurs projets de
              débarras et de réaménagement. Fermeture, déménagement, rénovation ou simple besoin de
              place : la solution est adaptée à votre activité.
            </p>
            <p>
              Notre équipe connaît les contraintes professionnelles : respect des délais, intervention
              en dehors des heures d'ouverture si besoin, discrétion et efficacité pour limiter
              l'impact sur votre activité.
            </p>
            <p>
              Nous travaillons régulièrement avec des agences immobilières, des administrateurs de
              biens, des notaires et des mandataires judiciaires pour débarrasser des locaux
              professionnels et associatifs.
            </p>
          </Prose>
        </Section>

        <Section
          layout="split"
          title="Ce qui change pour une entreprise"
          lead="Ce que nous mettons en place pour les entreprises, commerces et collectivités."
        >
          <Rows
            items={[
              {
                title: "Planning sur mesure",
                text: "Une intervention rapide, planifiée selon vos contraintes.",
              },
              {
                title: "Hors horaires d'ouverture",
                text: "Nous pouvons intervenir en dehors de vos heures d'ouverture pour ne pas gêner votre activité.",
              },
              {
                title: "Archives et données",
                text: "Destruction sécurisée des archives dans le respect du RGPD, avec certificat de destruction pour les documents et matériels sensibles.",
              },
              {
                title: "Devis détaillé",
                text: "Un devis détaillé et transparent, adapté aux professionnels.",
              },
              {
                title: "Assurance",
                text: "Assurance responsabilité civile professionnelle.",
              },
              {
                title: "Facturation",
                text: "Une facture avec les mentions légales, pour la déduction fiscale.",
              },
            ]}
          />
        </Section>

        <Section
          tone="plaque"
          title="Nos réalisations professionnelles"
          lead="Deux interventions en milieu professionnel. Faites glisser la poignée pour comparer."
        >
          <div className="grid gap-10 lg:grid-cols-2">
            {[
              {
                titre: "Local professionnel",
                avant: "/pro-1-1.png",
                apres: "/pro-1.png",
                alt: "bureau encombré de mobilier et d'imprimantes, vidé par Ò Débarras",
              },
              {
                titre: "Local associatif",
                avant: "/asso-avant.jpg",
                apres: "/asso-apres.jpg",
                alt: "sous-sol associatif encombré, dégagé par Ò Débarras",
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

        <Section layout="split" title="Questions fréquentes">
          <Faq items={faqs} />
        </Section>

        <CTASection
          title="Projet de débarras professionnel ?"
          text="Contactez-nous pour parler de votre projet et obtenir un devis adapté à votre activité."
        />
      </main>
      <Footer />
    </>
  );
}
