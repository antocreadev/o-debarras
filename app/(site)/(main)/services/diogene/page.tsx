import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Heart, Lock, Phone, Shield, Users } from "lucide-react";
import { StructuredDataComponent } from "@/components/structured-data-component";
import {
  generateBreadcrumbSchema,
  generateServiceSchema,
  generateFAQSchema,
} from "@/lib/seo-utils";
import { getSiteData } from "@/lib/v/data";
import { PageHero } from "@/components/site/page-hero";
import { CtaBand } from "@/components/site/chrome";
import { Button, Faq, Reveal, Section, SectionHeading } from "@/components/site/ui";
import { BaGallery, type BaItem } from "@/components/site/services/ba-gallery";
import { Timeline } from "@/components/site/services/timeline";

const features = [
  {
    icon: Heart,
    title: "Accompagnement personnalisé",
    description: "Une approche humaine et bienveillante adaptée à chaque situation.",
  },
  {
    icon: Shield,
    title: "Discrétion absolue",
    description: "Intervention discrète et respectueuse de la vie privée.",
  },
  {
    icon: Users,
    title: "Équipe formée",
    description: "Professionnels spécialement formés aux situations sensibles.",
  },
  {
    icon: Award,
    title: "Mandataires judiciaires",
    description: "Collaboration avec les services sociaux et mandataires.",
    href: "/secteurs/mandataires-judiciaires",
  },
];

const processus = [
  { title: "Évaluation confidentielle", text: "Premier contact pour comprendre la situation et établir un plan d'action." },
  { title: "Coordination", text: "Collaboration avec les services sociaux, familles et professionnels de santé si nécessaire." },
  { title: "Intervention respectueuse", text: "Débarras progressif et organisé avec tri méticuleux des objets." },
  { title: "Nettoyage complet", text: "Remise en état du logement avec nettoyage approfondi et désinfection." },
];

const interventions: BaItem[][] = [
  [
    { titre: "Chambre remise en état", avant: "/v/diogene-avant.webp", apres: "/v/diogene-apres.webp", alt: "Chambre d'un logement encombré remise en état", sens: "portrait" },
    { titre: "Pièce dégagée et nettoyée", avant: "/dio-avant.jpg", apres: "/dio-apres.jpg", alt: "Pièce encombrée dégagée et nettoyée", sens: "portrait" },
  ],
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
        url: "/logo-2.png",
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
    images: ["/logo-2.png"],
  },
  alternates: {
    canonical: "/services/diogene",
  },
};

export default async function DiogenePage() {
  const site = await getSiteData();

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

  const faqSchema = generateFAQSchema([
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
  ]);

  const faq = [
    {
      q: "Qu'est-ce que le syndrome de Diogène ?",
      a: "Le syndrome de Diogène est un trouble comportemental caractérisé par une accumulation excessive d'objets et un défaut d'hygiène. Notre équipe est formée pour intervenir avec discrétion et respect dans ces situations complexes.",
    },
    {
      q: "Comment se déroule une intervention Diogène ?",
      a: "Notre intervention est progressive et respectueuse. Nous travaillons en collaboration avec les services sociaux et mandataires judiciaires. La discrétion absolue est garantie.",
    },
    {
      q: "Intervenez-vous dans toute la Corse ?",
      a: (
        <>
          Oui, nous intervenons dans toute la Corse pour les cas de syndrome de Diogène et syllogomanie. Contactez-nous au{" "}
          <a href={site.phoneHref} className="num font-semibold text-[var(--v-ink)] hover:text-[var(--g)]">
            {site.phone}
          </a>{" "}
          pour une évaluation confidentielle.
        </>
      ),
    },
  ];

  return (
    <>
      <StructuredDataComponent data={[breadcrumbSchema, serviceSchema, faqSchema]} />

      <PageHero
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Syndrome de Diogène" }]}
        kicker="Intervention spécialisée"
        title="Syndrome de Diogène"
        image="/v/equipe-toit.webp"
        imageAlt="L'équipe Ò Débarras en tenue de protection"
        text="Intervention spécialisée avec discrétion et respect pour les cas de syndrome de Diogène et syllogomanie."
        aside={
          <div className="rounded-[20px] border border-white/15 bg-[#0b110d]/60 p-7 backdrop-blur-md sm:p-8">
            <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--g)]">
              <Lock className="h-3.5 w-3.5" aria-hidden /> Évaluation confidentielle
            </p>
            <p className="mt-4 leading-relaxed text-white/80">
              Un premier contact pour comprendre la situation et établir un plan d&apos;action. Nous intervenons dans toute la Corse.
            </p>
            <a href={site.phoneHref} className="num mt-5 block text-2xl font-bold text-white transition-colors hover:text-[var(--g)]">
              {site.phone}
            </a>
          </div>
        }
      >
        <Button href="/contact" size="lg" arrow>
          Contact confidentiel
        </Button>
        <Button href={site.phoneHref} variant="light" size="lg">
          <Phone className="h-4 w-4" aria-hidden /> {site.phone}
        </Button>
      </PageHero>

      {/* 01 — Engagement */}
      <Section>
        <SectionHeading index="01" kicker="Notre engagement" title="Une approche professionnelle et humaine" />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-[22px] border border-[var(--v-line)] bg-[var(--v-line)] sm:grid-cols-2">
          {features.map((f, i) => {
            const contenu = (
              <>
                <f.icon className="h-7 w-7 text-[var(--g)]" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-7 text-[1.4rem] font-bold tracking-[-0.02em]">{f.title}</h3>
                <p className="mt-2 max-w-md leading-relaxed text-[var(--v-muted)]">{f.description}</p>
                {f.href ? (
                  <span className="arrow-link mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--g)]">
                    En savoir plus <ArrowRight className="h-4 w-4" aria-hidden />
                  </span>
                ) : null}
              </>
            );
            return (
              <Reveal as="li" key={f.title} delay={(i % 2) * 110} className="bg-[var(--v-bg)]">
                {f.href ? (
                  <Link href={f.href} className="block h-full p-8 transition-colors hover:bg-[var(--card)] sm:p-10">
                    {contenu}
                  </Link>
                ) : (
                  <div className="h-full p-8 sm:p-10">{contenu}</div>
                )}
              </Reveal>
            );
          })}
        </ul>
      </Section>

      {/* 02 — Comprendre */}
      <Section tone="alt">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <SectionHeading index="02" kicker="Comprendre" title="Comprendre le syndrome de Diogène" />
          <div className="lg:pt-14">
            <div className="space-y-6 text-[1.0625rem] leading-[1.8] text-[var(--v-muted)] sm:text-lg">
              <Reveal as="p">
                Le syndrome de Diogène est un trouble du comportement caractérisé par une accumulation excessive d&apos;objets et un isolement
                social. Cette situation nécessite une intervention professionnelle et respectueuse.
              </Reveal>
              <Reveal as="p" delay={80}>
                Notre équipe est spécialement formée pour intervenir dans ces situations sensibles. Nous travaillons en étroite collaboration
                avec les services sociaux, les familles et les mandataires judiciaires pour assurer une prise en charge globale et
                respectueuse de la personne.
              </Reveal>
              <Reveal as="p" delay={160}>
                Chaque intervention est menée avec une discrétion absolue, dans le respect de la dignité et de l&apos;intimité des personnes
                concernées. Nous comprenons la complexité émotionnelle de ces situations.
              </Reveal>
            </div>
            <Reveal delay={200} className="mt-12 border-l-2 border-[var(--g)] pl-6 sm:pl-8">
              <h3 className="text-xl font-bold tracking-[-0.02em]">Confidentialité &amp; respect</h3>
              <p className="mt-3 leading-relaxed text-[var(--v-ink)]/85">
                Nous garantissons une discrétion totale lors de nos interventions. Notre équipe travaille en tenue discrète et utilise des
                véhicules banalisés. Chaque membre de notre équipe est tenu au secret professionnel et formé à la gestion de situations
                sensibles.
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* 03 — Processus */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              index="03"
              kicker="Notre processus"
              title="Notre processus d'intervention"
              text="Une intervention progressive et respectueuse, coordonnée avec les services sociaux, les familles et les mandataires judiciaires."
            />
          </div>
          <Timeline items={processus} />
        </div>
      </Section>

      {/* 04 — Interventions */}
      <Section tone="alt">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="04"
            kicker="Nos interventions"
            title="Retrouver un lieu de vie"
            text="Exemples d'interventions menées avec discrétion et professionnalisme. Faites glisser la poignée pour comparer."
          />
          <Reveal delay={200} className="shrink-0">
            <Button href="/realisations" variant="outline" arrow>
              Voir toutes nos réalisations
            </Button>
          </Reveal>
        </div>
        <div className="mt-14">
          <BaGallery rangees={interventions} />
        </div>
      </Section>

      {/* 05 — Questions fréquentes */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading index="05" kicker="Questions fréquentes" title="Vos questions" text="Des réponses simples. Pour tout le reste, nous sommes joignables en toute confidentialité." />
          <div className="lg:pt-4">
            <Faq items={faq} />
          </div>
        </div>
      </Section>

      <CtaBand title={"Besoin d'aide ?"} text="Contactez-nous en toute confidentialité. Nous sommes là pour vous aider avec professionnalisme et bienveillance." />
    </>
  );
}
