import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, Building2, Landmark, Phone, Store, Warehouse } from "lucide-react";
import { StructuredDataComponent } from "@/components/structured-data-component";
import {
  generateBreadcrumbSchema,
  generateServiceSchema,
  generateFAQSchema,
} from "@/lib/seo-utils";
import { getSiteData } from "@/lib/v/data";
import { PageHero } from "@/components/site/page-hero";
import { CtaBand } from "@/components/site/chrome";
import { Button, Card, CheckList, Faq, IconBadge, Reveal, Section, SectionHeading } from "@/components/site/ui";
import { BaGallery, type BaItem } from "@/components/site/services/ba-gallery";

const services = [
  {
    icon: Building2,
    title: "Locaux commerciaux",
    description: "Débarras de boutiques, restaurants, hôtels et autres commerces.",
  },
  {
    icon: Briefcase,
    title: "Bureaux",
    description: "Évacuation de mobilier et équipements de bureaux professionnels.",
  },
  {
    icon: Warehouse,
    title: "Entrepôts",
    description: "Vidage et nettoyage d'entrepôts industriels et zones de stockage.",
  },
  {
    icon: Landmark,
    title: "Collectivités",
    description: "Services adaptés aux administrations et collectivités locales.",
  },
];

const avantages = [
  "Intervention rapide et planifiée selon vos contraintes",
  "Devis détaillé et transparent adapté aux professionnels",
  "Possibilité d'intervention en dehors des heures d'ouverture",
  "Assurance responsabilité civile professionnelle",
  "Facturation avec mention légale pour déduction fiscale",
];

const realisations: BaItem[][] = [
  [
    { titre: "Local professionnel", avant: "/v/pro-avant.webp", apres: "/v/pro-apres.webp", alt: "Bureaux d'un local professionnel débarrassés", sens: "paysage" },
    { titre: "Local associatif", avant: "/asso-avant.jpg", apres: "/asso-apres.jpg", alt: "Local associatif vidé et nettoyé", sens: "portrait" },
  ],
];

const lien = "font-semibold text-[var(--v-ink)] underline decoration-[var(--g)]/50 underline-offset-4 transition-colors hover:text-[var(--g)]";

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
        url: "/logo-2.png",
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
    images: ["/logo-2.png"],
  },
  alternates: {
    canonical: "/services/professionnels",
  },
};

export default async function ProfessionnelsPage() {
  const site = await getSiteData();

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

  const faqSchema = generateFAQSchema([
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
  ]);

  const faq = [
    {
      q: "Proposez-vous des interventions hors horaires d'ouverture\u00a0?",
      a: "Oui, nous pouvons intervenir en dehors des horaires d'ouverture pour minimiser l'impact sur votre activité professionnelle. Contactez-nous pour organiser une intervention adaptée.",
    },
    {
      q: "Délivrez-vous des certificats de destruction\u00a0?",
      a: "Oui, nous délivrons des certificats de destruction pour tous les documents et matériels sensibles. Nous respectons les normes RGPD pour la destruction d'archives.",
    },
    {
      q: "Quels types de locaux professionnels débarrassez-vous\u00a0?",
      a: "Nous intervenons pour tous types de locaux : boutiques, restaurants, hôtels, bureaux, entrepôts, administrations et collectivités locales.",
    },
  ];

  return (
    <>
      <StructuredDataComponent data={[breadcrumbSchema, serviceSchema, faqSchema]} />

      <PageHero
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Professionnels" }]}
        kicker="Services professionnels"
        title="Débarras professionnels"
        image="/v/pro-apres.webp"
        imageAlt="Bureau vidé et rendu propre par Ò Débarras"
        text="Solutions adaptées aux entreprises et collectivités. Débarras de locaux commerciaux, bureaux, entrepôts."
      >
        <Button href="/contact" size="lg" arrow>
          Devis professionnel
        </Button>
        <Button href={site.phoneHref} variant="light" size="lg">
          <Phone className="h-4 w-4" aria-hidden /> {site.phone}
        </Button>
      </PageHero>

      {/* 01 — Types de locaux */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <SectionHeading index="01" kicker="Nos services professionnels" title="Tous types de locaux" text="Des solutions sur mesure pour chaque type d'activité." />
          <ul className="grid border-t border-[var(--v-line)] sm:grid-cols-2 sm:gap-x-10">
            {services.map((s, i) => (
              <Reveal as="li" key={s.title} delay={(i % 2) * 100} className="border-b border-[var(--v-line)] py-8">
                <div className="flex items-center justify-between">
                  <s.icon className="h-7 w-7 text-[var(--g)]" strokeWidth={1.5} aria-hidden />
                  <span className="num text-sm font-semibold text-[var(--v-muted)]">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-6 text-[1.4rem] font-bold tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-[var(--v-muted)]">{s.description}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {/* 02 — Réalisations */}
      <Section tone="alt">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="02"
            kicker="Nos réalisations professionnelles"
            title="Des locaux rendus vides et propres"
            text="Découvrez quelques exemples de nos interventions en milieu professionnel. Faites glisser la poignée pour comparer."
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

      {/* 03 — Partenaire */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <div>
            <SectionHeading index="03" kicker="Partenaire de vos projets" title="Un partenaire rodé aux contraintes professionnelles" />
            <div className="mt-7 space-y-5 text-[1.0625rem] leading-relaxed text-[var(--v-muted)] sm:text-lg">
              <Reveal as="p" delay={160}>
                Nous accompagnons les entreprises, commerces et collectivités dans leurs projets de débarras et de réaménagement. Que ce soit
                pour une fermeture, un déménagement, une rénovation ou un simple besoin de libérer de l&apos;espace, nous proposons des solutions
                professionnelles adaptées à votre activité.
              </Reveal>
              <Reveal as="p" delay={220}>
                Notre équipe est rodée aux contraintes professionnelles : respect des délais, intervention en dehors des heures d&apos;ouverture si
                nécessaire, discrétion et efficacité maximale pour minimiser l&apos;impact sur votre activité.
              </Reveal>
              <Reveal as="p" delay={280}>
                Nous travaillons régulièrement avec des{" "}
                <Link href="/secteurs/agences-immobilieres" className={lien}>
                  agences immobilières
                </Link>
                , des{" "}
                <Link href="/secteurs/administrateurs-immeubles" className={lien}>
                  administrateurs de biens
                </Link>
                , des{" "}
                <Link href="/secteurs/successions-notaires" className={lien}>
                  notaires
                </Link>{" "}
                et des{" "}
                <Link href="/secteurs/mandataires-judiciaires" className={lien}>
                  mandataires judiciaires
                </Link>{" "}
                pour des missions de débarras de locaux professionnels et associatifs.
              </Reveal>
            </div>
          </div>
          <Reveal delay={200} className="lg:pt-24">
            <Card className="p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--g)]">Avantages pour les professionnels</p>
              <CheckList items={avantages} className="mt-6 space-y-4" />
            </Card>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-5 md:grid-cols-2">
          <Reveal as="li">
            <Card className="flex h-full flex-col p-7 sm:p-9">
              <IconBadge>
                <Store />
              </IconBadge>
              <h3 className="mt-7 text-2xl font-extrabold tracking-[-0.025em]">Entreprises &amp; commerces</h3>
              <p className="mt-3 leading-relaxed text-[var(--v-muted)]">
                Fermeture de magasin, rénovation, changement d&apos;activité : nous gérons l&apos;évacuation complète de vos locaux professionnels.
              </p>
            </Card>
          </Reveal>
          <Reveal as="li" delay={120}>
            <Link href="/secteurs/collectivites-administrations" className="block h-full">
              <Card hover className="flex h-full flex-col p-7 sm:p-9">
                <IconBadge>
                  <Landmark />
                </IconBadge>
                <h3 className="mt-7 text-2xl font-extrabold tracking-[-0.025em]">Collectivités</h3>
                <p className="mt-3 leading-relaxed text-[var(--v-muted)]">
                  Services adaptés aux mairies, écoles, hôpitaux et autres établissements publics avec respect des procédures administratives.
                </p>
                <span className="arrow-link mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-[var(--g)]">
                  En savoir plus <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </Card>
            </Link>
          </Reveal>
        </ul>
      </Section>

      {/* 04 — Questions fréquentes */}
      <Section tone="alt">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading index="04" kicker="Questions fréquentes" title="Vos questions" text="Horaires, certificats, types de locaux : l'essentiel avant votre devis." />
          <div className="lg:pt-4">
            <Faq items={faq} />
          </div>
        </div>
      </Section>

      <CtaBand title="Projet de débarras professionnel&nbsp;?" text="Contactez-nous pour discuter de votre projet et obtenir un devis adapté." />
    </>
  );
}
