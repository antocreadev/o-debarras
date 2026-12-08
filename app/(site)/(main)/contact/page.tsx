import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Clock, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { StructuredDataComponent } from "@/components/structured-data-component";
import {
  generateBreadcrumbSchema,
  generateContactPageSchema,
} from "@/lib/seo-utils";
import { getAutresPages, getSiteData } from "@/lib/v/data";
import { steps } from "@/lib/v/content";
import { PageHero } from "@/components/site/page-hero";
import { CtaBand } from "@/components/site/chrome";
import { Button, CheckList, IconBadge, Reveal, Section, SectionHeading, Steps } from "@/components/site/ui";

const base: Metadata = {
  title: "Contact Ò Débarras Corse | Devis Gratuit 07 84 71 73 01",
  description:
    "Contactez Ò Débarras pour un devis gratuit. Tél: 07 84 71 73 01 - Email: odebarras2b@gmail.com. Intervention rapide Corse. Lun-Sam 8h-19h.",
  keywords: [
    "contact débarras Corse",
    "devis gratuit débarras",
    "téléphone débarras Corse",
    "07 84 71 73 01",
    "email débarras Corse",
    "intervention rapide Corse",
    "contact débarras Ajaccio",
    "contact débarras Bastia",
    "urgence débarras Corse",
  ],
  authors: [{ name: "Ò Débarras" }],
  creator: "Ò Débarras",
  publisher: "Ò Débarras",
  openGraph: {
    title: "Contact Ò Débarras Corse | Devis Gratuit",
    description:
      "Contactez-nous pour un devis gratuit. Disponible 6j/7. Intervention rapide dans toute la Corse.",
    url: "https://www.odebarras-corse.fr/contact",
    siteName: "Ò Débarras",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/logo-2.png",
        width: 1200,
        height: 630,
        alt: "Ò Débarras - Contact débarras en Corse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Ò Débarras Corse | Devis Gratuit",
    description:
      "Contactez-nous pour un devis gratuit. Intervention rapide dans toute la Corse.",
    images: ["/logo-2.png"],
  },
  alternates: {
    canonical: "/contact",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const t = await getAutresPages();
  return { ...base, title: t.contactSeoTitre, description: t.contactSeoDescription, openGraph: { ...base.openGraph, title: t.contactSeoTitre, description: t.contactSeoDescription }, twitter: { ...base.twitter, title: t.contactSeoTitre, description: t.contactSeoDescription } };
}

export default async function ContactPage() {
  const site = await getSiteData();
  const t = await getAutresPages();
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Accueil", url: "/" },
    { name: "Contact", url: "/contact" },
  ]);

  const contactPageSchema = generateContactPageSchema();

  const horaires = (
    <dl className="space-y-1">
      <div className="flex justify-between gap-6">
        <dt>Du lundi au samedi</dt>
        <dd className="num font-semibold text-[var(--v-ink)]">8 h – 19 h</dd>
      </div>
      <div className="flex justify-between gap-6">
        <dt>Dimanche</dt>
        <dd className="font-semibold text-[var(--v-ink)]">sur rendez-vous</dd>
      </div>
    </dl>
  );

  const reseaux = [
    { href: site.facebook, label: "Facebook", text: "Suivez nos interventions et actualités", icon: Facebook },
    { href: site.instagram, label: "Instagram", text: "Découvrez nos réalisations en images", icon: Instagram },
  ].filter((r) => r.href);

  return (
    <>
      <StructuredDataComponent data={[breadcrumbSchema, contactPageSchema]} />

      <PageHero
        kicker="Contact"
        title={t.contactTitre}
        text={t.contactTexte}
        image="/v/equipe-toit.webp"
        imageAlt="L'équipe Ò Débarras en tenue de protection sur un chantier à Bastia"
        breadcrumbs={[{ label: "Contact" }]}
        aside={
          <div className="rounded-[18px] border border-white/15 bg-[#0b110d]/55 p-6 text-white/75 backdrop-blur-md lg:ml-auto lg:max-w-sm">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--g)]">
              <Clock className="h-4 w-4" aria-hidden /> Horaires
            </p>
            <div className="mt-4 [&_dd]:text-white">{horaires}</div>
            <p className="mt-5 flex items-center gap-2 border-t border-white/15 pt-5 text-sm">
              <MapPin className="h-4 w-4 shrink-0 text-[var(--g)]" aria-hidden /> Basés à {site.city}, intervention dans toute la Corse
            </p>
          </div>
        }
      >
        <Button href={site.phoneHref} size="lg">
          <Phone className="h-4 w-4" aria-hidden /> Appeler le {site.phone}
        </Button>
        <Button href={`mailto:${site.email}`} variant="light" size="lg">
          <Mail className="h-4 w-4" aria-hidden /> Envoyer un email
        </Button>
      </PageHero>

      {/* 01 — Nous joindre */}
      <Section>
        <SectionHeading index="01" kicker="Nous joindre" title={t.contactJoindreTitre} text={t.contactJoindreTexte} />

        <div className="mt-14 grid gap-4 sm:gap-5 lg:grid-cols-2">
          <Reveal>
            <a
              href={site.phoneHref}
              className="group grain relative flex h-full flex-col overflow-hidden rounded-[22px] border border-[var(--g)]/30 bg-[linear-gradient(135deg,#1d2b20_0%,#121a14_70%)] p-7 transition-colors duration-500 hover:border-[var(--g)]/70 sm:p-10"
            >
              <span className="flex items-center justify-between">
                <IconBadge>
                  <Phone aria-hidden />
                </IconBadge>
                <ArrowUpRight className="h-6 w-6 text-[var(--v-muted)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--g)]" aria-hidden />
              </span>
              <span className="mt-10 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--v-muted)]">Téléphone</span>
              <span className="num display mt-3 whitespace-nowrap text-[2.3rem] text-[var(--g)] sm:text-[3.4rem] lg:text-[3rem] xl:text-[3.6rem]">{site.phone}</span>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold">
                Appeler maintenant <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </a>
          </Reveal>
          <Reveal delay={100}>
            <a
              href={`mailto:${site.email}`}
              className="group flex h-full flex-col rounded-[22px] border border-[var(--v-line)] bg-[var(--card)] p-7 transition-colors duration-500 hover:border-[var(--g)]/50 sm:p-10"
            >
              <span className="flex items-center justify-between">
                <IconBadge>
                  <Mail aria-hidden />
                </IconBadge>
                <ArrowUpRight className="h-6 w-6 text-[var(--v-muted)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--g)]" aria-hidden />
              </span>
              <span className="mt-10 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--v-muted)]">Email</span>
              <span className="mt-3 break-all text-[1.45rem] font-extrabold leading-tight tracking-[-0.02em] sm:text-[2.1rem]">{site.email}</span>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold text-[var(--g)]">
                Envoyer un email <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </a>
          </Reveal>
        </div>

        <ul className="mt-4 grid gap-px overflow-hidden rounded-[22px] border border-[var(--v-line)] bg-[var(--v-line)] sm:mt-5 md:grid-cols-2">
          <Reveal as="li" className="flex gap-5 bg-[var(--card)] p-7 sm:p-8">
            <MapPin className="mt-0.5 h-6 w-6 shrink-0 text-[var(--g)]" strokeWidth={1.6} aria-hidden />
            <div>
              <h3 className="text-lg font-bold">Zone d&apos;intervention</h3>
              <p className="mt-1.5 text-[var(--v-muted)]">Toute la Corse, depuis {site.city}. Haute-Corse et Corse-du-Sud.</p>
            </div>
          </Reveal>
          <Reveal as="li" delay={90} className="flex gap-5 bg-[var(--card)] p-7 sm:p-8">
            <Clock className="mt-0.5 h-6 w-6 shrink-0 text-[var(--g)]" strokeWidth={1.6} aria-hidden />
            <div className="flex-1">
              <h3 className="text-lg font-bold">Horaires</h3>
              <div className="mt-1.5 max-w-xs text-[var(--v-muted)]">{horaires}</div>
            </div>
          </Reveal>
        </ul>
      </Section>

      {/* 02 — Intervention rapide et réseaux */}
      <Section tone="alt">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading index="02" kicker="Intervention rapide" title={t.contactUrgenceTitre} text={t.contactUrgenceTexte} />
            <Reveal delay={200}>
              <CheckList className="mt-8 text-lg" items={["Devis gratuit et sans engagement", "Intervention rapide", "Service professionnel"]} />
            </Reveal>
            <Reveal delay={260} className="mt-10">
              <Button href={site.phoneHref} size="lg" arrow>
                <Phone className="h-4 w-4" aria-hidden /> {site.phone}
              </Button>
            </Reveal>
          </div>
          <div>
            <Reveal>
              <h3 className="text-2xl font-extrabold tracking-[-0.025em]">Suivez-nous sur les réseaux sociaux</h3>
              <p className="mt-2 text-[var(--v-muted)]">Restez informé de nos actualités et réalisations.</p>
            </Reveal>
            <ul className="mt-8 border-t border-[var(--v-line)]">
              {reseaux.map((r, i) => (
                <Reveal as="li" key={r.label} delay={i * 90} className="border-b border-[var(--v-line)]">
                  <a href={r.href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 py-6">
                    <IconBadge>
                      <r.icon aria-hidden />
                    </IconBadge>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xl font-bold tracking-[-0.02em] transition-colors group-hover:text-[var(--g)]">{r.label}</span>
                      <span className="mt-0.5 block text-[var(--v-muted)]">{r.text}</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--v-muted)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--g)]" aria-hidden />
                  </a>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 03 — Et ensuite */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <SectionHeading index="03" kicker="Notre processus" title={t.contactEnsuiteTitre} text={t.contactEnsuiteTexte} />
          <div className="lg:pt-24">
            <Steps items={steps} />
          </div>
        </div>
      </Section>

      <CtaBand title={t.contactCtaTitre} />
    </>
  );
}
