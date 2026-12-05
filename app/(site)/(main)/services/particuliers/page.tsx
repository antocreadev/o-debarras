import type { Metadata } from "next";
import { Archive, Home, Phone, Users, Warehouse } from "lucide-react";
import { StructuredDataComponent } from "@/components/structured-data-component";
import {
  generateBreadcrumbSchema,
  generateServiceSchema,
  generateFAQSchema,
} from "@/lib/seo-utils";
import { getSiteData } from "@/lib/v/data";
import { PageHero } from "@/components/site/page-hero";
import { CtaBand } from "@/components/site/chrome";
import { Button, CheckList, FeatureGrid, Faq, Reveal, Section, SectionHeading, Split } from "@/components/site/ui";
import { BaGallery, type BaItem } from "@/components/site/services/ba-gallery";

const services = [
  {
    icon: <Home />,
    title: "Maisons & Appartements",
    text: "Débarras complet de votre logement, avec tri et évacuation de tous les encombrants.",
  },
  {
    icon: <Archive />,
    title: "Caves & Greniers",
    text: "Nettoyage et vidage de vos espaces de stockage encombrés.",
  },
  {
    icon: <Warehouse />,
    title: "Garages",
    text: "Libérez de l'espace en évacuant tout ce qui encombre votre garage.",
  },
  {
    icon: <Users />,
    title: "Succession",
    text: "Accompagnement professionnel lors du débarras d'une succession.",
    href: "/secteurs/successions-notaires",
  },
];

const pourquoi = ["Devis gratuit et sans engagement", "Intervention rapide dans toute la Corse", "Respect de l'environnement et recyclage"];

const realisations: BaItem[][] = [
  [
    { titre: "Logement nettoyé", avant: "/v/particulier-avant.webp", apres: "/v/particulier-apres.webp", alt: "Logement de particulier débarrassé", sens: "portrait" },
    { titre: "Cave transformée", avant: "/v/cave-avant.webp", apres: "/v/cave-apres.webp", alt: "Cave voûtée vidée et balayée", sens: "paysage" },
  ],
  [
    { titre: "Grenier encombré", avant: "/v/grenier-avant.webp", apres: "/v/grenier-apres.webp", alt: "Grenier débarrassé", sens: "portrait" },
    { titre: "Garage libéré", avant: "/v/garage-avant.webp", apres: "/v/garage-apres.webp", alt: "Garage entièrement vidé", sens: "portrait" },
  ],
];

export const metadata: Metadata = {
  title: "Débarras Particuliers Corse | Maisons, Appartements, Caves",
  description:
    "Service de débarras particuliers en Corse. Intervention 48h pour maisons, appartements, caves, greniers. Débarras succession, tri recyclage. Devis gratuit.",
  keywords: [
    "débarras particuliers Corse",
    "débarras maison Corse",
    "débarras appartement Corse",
    "vide maison Corse",
    "débarras cave grenier",
    "débarras garage Corse",
    "débarras succession Corse",
    "débarras après décès",
    "enlèvement encombrants particuliers",
    "tri recyclage débarras",
    "débarras maison Ajaccio",
    "débarras appartement Bastia",
  ],
  authors: [{ name: "Ò Débarras" }],
  creator: "Ò Débarras",
  publisher: "Ò Débarras",
  openGraph: {
    title: "Débarras Particuliers en Corse | Ò Débarras",
    description:
      "Service de débarras pour particuliers en Corse. Intervention rapide pour tous vos encombrants. Devis gratuit.",
    url: "https://www.odebarras-corse.fr/services/particuliers",
    siteName: "Ò Débarras",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/logo-2.png",
        width: 1200,
        height: 630,
        alt: "Ò Débarras - Service pour particuliers en Corse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Débarras Particuliers en Corse | Ò Débarras",
    description:
      "Service de débarras pour particuliers en Corse. Intervention rapide. Devis gratuit.",
    images: ["/logo-2.png"],
  },
  alternates: {
    canonical: "/services/particuliers",
  },
};

export default async function ParticuliersPage() {
  const site = await getSiteData();

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Accueil", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Débarras Particuliers", url: "/services/particuliers" },
  ]);

  const serviceSchema = generateServiceSchema({
    name: "Débarras pour Particuliers en Corse",
    description:
      "Service de débarras pour particuliers en Corse. Intervention rapide pour maisons, appartements, caves, greniers, garages. Débarras succession, tri et recyclage.",
    url: "/services/particuliers",
  });

  const faqSchema = generateFAQSchema([
    {
      question: "Quels types de débarras proposez-vous pour les particuliers ?",
      answer:
        "Nous intervenons pour tous types de débarras : maisons, appartements, caves, greniers, garages. Nous prenons en charge également les débarras de succession et après décès.",
    },
    {
      question: "Quel est le délai d'intervention ?",
      answer:
        "Nous intervenons rapidement, généralement sous 48h. Contactez-nous au 07 84 71 73 01 pour un devis gratuit et sans engagement.",
    },
    {
      question: "Le tri et le recyclage sont-ils inclus ?",
      answer:
        "Oui, nous effectuons un tri systématique et un recyclage responsable de tous les objets évacués. Le nettoyage après débarras est également inclus.",
    },
  ]);

  const faq = [
    {
      q: "Quels types de débarras proposez-vous pour les particuliers\u00a0?",
      a: "Nous intervenons pour tous types de débarras : maisons, appartements, caves, greniers, garages. Nous prenons en charge également les débarras de succession et après décès.",
    },
    {
      q: "Quel est le délai d'intervention\u00a0?",
      a: (
        <>
          Nous intervenons rapidement, généralement sous 48h. Contactez-nous au{" "}
          <a href={site.phoneHref} className="num font-semibold text-[var(--v-ink)] hover:text-[var(--g)]">
            {site.phone}
          </a>{" "}
          pour un devis gratuit et sans engagement.
        </>
      ),
    },
    {
      q: "Le tri et le recyclage sont-ils inclus\u00a0?",
      a: "Oui, nous effectuons un tri systématique et un recyclage responsable de tous les objets évacués. Le nettoyage après débarras est également inclus.",
    },
  ];

  return (
    <>
      <StructuredDataComponent data={[breadcrumbSchema, serviceSchema, faqSchema]} />

      <PageHero
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Particuliers" }]}
        kicker="Services particuliers"
        title="Débarras pour particuliers"
        image="/v/cave-apres.webp"
        imageAlt="Cave voûtée vidée et balayée par Ò Débarras"
        text="Nous prenons en charge tous vos encombrants avec professionnalisme. Débarras de maisons, appartements, caves, greniers."
        aside={
          <div className="rounded-[20px] border border-white/15 bg-[#0b110d]/55 p-7 backdrop-blur-md sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--g)]">Pourquoi nous choisir&nbsp;?</p>
            <CheckList items={pourquoi} className="mt-5 text-white/90" />
          </div>
        }
      >
        <Button href="/contact" size="lg" arrow>
          Devis gratuit
        </Button>
        <Button href={site.phoneHref} variant="light" size="lg">
          <Phone className="h-4 w-4" aria-hidden /> {site.phone}
        </Button>
      </PageHero>

      {/* 01 — Ce que nous débarrassons */}
      <Section>
        <SectionHeading index="01" kicker="Nos services" title="Du grenier à la maison entière" text="Des solutions adaptées à tous vos besoins de débarras." />
        <div className="mt-14">
          <FeatureGrid items={services} columns={4} />
        </div>
      </Section>

      {/* 02 — Notre approche */}
      <Section tone="alt">
        <Split image="/v/equipe-toit.webp" alt="L'équipe Ò Débarras en tenue de protection sur un chantier" imageClassName="aspect-[4/5]!">
          <SectionHeading index="02" kicker="Notre approche" title="Chaque situation est unique" />
          <div className="mt-7 space-y-5 text-[1.0625rem] leading-relaxed text-[var(--v-muted)] sm:text-lg">
            <Reveal as="p" delay={160}>
              Que vous ayez besoin de vider une maison entière, de débarrasser une cave encombrée ou de libérer un grenier, notre équipe
              professionnelle intervient rapidement et efficacement.
            </Reveal>
            <Reveal as="p" delay={220}>
              Nous comprenons que chaque situation est unique. C&apos;est pourquoi nous adaptons notre intervention à vos besoins spécifiques,
              tout en respectant vos biens et votre espace.
            </Reveal>
            <Reveal as="p" delay={280}>
              Notre service comprend le tri, l&apos;évacuation, et le recyclage dans le respect de l&apos;environnement.{" "}
              <strong className="font-semibold text-[var(--v-ink)]">Nous nous occupons de tout, de A à Z.</strong>
            </Reveal>
          </div>
        </Split>
      </Section>

      {/* 03 — Réalisations */}
      <Section>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="03"
            kicker="Nos réalisations"
            title="Avant, après"
            text="Découvrez quelques exemples de nos interventions. Faites glisser la poignée pour comparer."
          />
          <Reveal delay={200} className="shrink-0">
            <Button href="/realisations" variant="outline" arrow>
              Voir toutes nos réalisations
            </Button>
          </Reveal>
        </div>
        <div className="mt-14">
          <BaGallery rangees={realisations} />
        </div>
      </Section>

      {/* 04 — Questions fréquentes */}
      <Section tone="alt">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading index="04" kicker="Questions fréquentes" title="Vos questions" text="L'essentiel à savoir avant de demander votre devis." />
          <div className="lg:pt-4">
            <Faq items={faq} />
          </div>
        </div>
      </Section>

      <CtaBand title="Besoin d'un débarras&nbsp;?" text="Contactez-nous dès aujourd'hui pour un devis gratuit et sans engagement." />
    </>
  );
}
