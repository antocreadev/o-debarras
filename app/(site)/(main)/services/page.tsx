import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Laptop, MessageCircle, Phone, Recycle, ShirtIcon, Sofa, TreePine } from "lucide-react";
import { StructuredDataComponent } from "@/components/structured-data-component";
import {
  generateBreadcrumbSchema,
  generateHowToSchema,
  generateAggregateOfferSchema,
  generateSpeakableSchema,
} from "@/lib/seo-utils";
import { getSiteData } from "@/lib/v/data";
import { PageHero } from "@/components/site/page-hero";
import { CtaBand } from "@/components/site/chrome";
import { Button, CheckList, Kicker, Reveal, Section, SectionHeading } from "@/components/site/ui";
import { Timeline } from "@/components/site/services/timeline";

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
        url: "/logo-2.png",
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
    images: ["/logo-2.png"],
  },
  alternates: {
    canonical: "/services",
  },
};

export default async function ServicesPage() {
  const site = await getSiteData();

  // Breadcrumbs
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Accueil", url: "/" },
    { name: "Services", url: "/services" },
  ]);

  // HowTo Schema - Comment demander un débarras
  const howToSchema = generateHowToSchema({
    name: "Comment demander un débarras avec Ò Débarras",
    description:
      "Guide complet pour demander un service de débarras professionnel en Corse",
    totalTime: "PT30M",
    steps: [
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
    ],
  });

  // AggregateOffer Schema - Tarifs indicatifs
  const offerSchema = generateAggregateOfferSchema({
    name: "Services de débarras professionnel en Corse",
    lowPrice: 150,
    highPrice: 3000,
    priceCurrency: "EUR",
    availability: "https://schema.org/InStock",
  });

  // Speakable Schema - Pour Google Assistant
  const speakableSchema = generateSpeakableSchema([
    ".main-title",
    ".main-description",
  ]);

  const mainServices = [
    {
      title: "Débarras pour les Particuliers",
      href: "/services/particuliers",
      image: "/v/particulier-apres.webp",
      portrait: true,
      alt: "Chambre entièrement vidée par Ò Débarras chez un particulier",
      description:
        "Nous intervenons chez les particuliers pour tous types de débarras : appartements, maisons, caves, greniers, garages. Notre équipe prend en charge l'intégralité du processus, du tri au transport, en passant par le recyclage responsable.",
      features: [
        "Intervention rapide sous 48h",
        "Devis gratuit et sans engagement",
        "Tri et recyclage systématique",
        "Nettoyage après débarras",
        "Respect de votre intimité",
      ],
    },
    {
      title: "Syndrome de Diogène & Syllogomanie",
      href: "/services/diogene",
      image: "/v/diogene-apres.webp",
      portrait: true,
      alt: "Pièce remise en état après une intervention discrète",
      description:
        "Nous sommes spécialisés dans la prise en charge des situations complexes liées au syndrome de Diogène et à la syllogomanie. Notre approche est empreinte de respect, de discrétion et de professionnalisme pour accompagner les personnes concernées et leurs proches.",
      features: [
        "Équipe formée et sensibilisée",
        "Discrétion absolue garantie",
        "Accompagnement psychologique possible",
        "Intervention progressive et respectueuse",
        "Coordination avec les services sociaux",
      ],
    },
    {
      title: "Débarras pour les Professionnels",
      href: "/services/professionnels",
      image: "/v/pro-apres.webp",
      portrait: false,
      alt: "Bureau professionnel vidé et rendu propre par Ò Débarras",
      description:
        "Nous accompagnons les entreprises, commerces, bureaux et locaux professionnels dans leurs projets de débarras. Que ce soit pour un déménagement, une fermeture, une rénovation ou une simple réorganisation, nous adaptons nos services à vos contraintes professionnelles.",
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
    { icon: Sofa, name: "Mobiliers et bibelots", description: "Tous types de meubles et objets décoratifs" },
    { icon: Laptop, name: "Électroménager & Informatique", description: "Appareils électriques et électroniques" },
    { icon: BookOpen, name: "Livres & Archives", description: "Documentation, livres, archives professionnelles" },
    { icon: ShirtIcon, name: "Linge & Textiles", description: "Vêtements, rideaux, tissus d'ameublement" },
    { icon: TreePine, name: "Gravats & Déchets verts", description: "Matériaux de construction, végétaux" },
  ];

  const etapes = [
    {
      title: "Contactez-nous",
      text: (
        <>
          Appelez-nous au{" "}
          <a href={site.phoneHref} className="num font-semibold text-[var(--v-ink)] hover:text-[var(--g)]">
            {site.phone}
          </a>{" "}
          ou remplissez notre{" "}
          <Link href="/contact" className="font-semibold text-[var(--v-ink)] underline decoration-[var(--g)]/50 underline-offset-4 hover:text-[var(--g)]">
            formulaire de contact
          </Link>{" "}
          en ligne. Décrivez brièvement votre situation.
        </>
      ),
    },
    { title: "Visite d'évaluation", text: "Nous organisons une visite gratuite pour évaluer le volume à débarrasser et les spécificités de l'intervention." },
    { title: "Recevez votre devis", text: "Nous vous remettons un devis détaillé et transparent, sans frais cachés. Le devis est gratuit et sans engagement." },
    { title: "Planification de l'intervention", text: "Une fois le devis accepté, nous fixons ensemble une date d'intervention qui vous convient." },
    { title: "Débarras et nettoyage", text: "Notre équipe effectue le débarras complet, trie les objets pour le recyclage et nettoie les lieux après l'intervention." },
  ];

  const engagement = [
    { title: "Tri systématique", text: "Nous séparons les objets réutilisables, recyclables et les déchets ultimes pour optimiser leur traitement." },
    { title: "Partenariats locaux", text: "Nous travaillons avec des associations et recycleries corses pour donner une seconde vie aux objets." },
    { title: "Traçabilité", text: "Nous vous fournissons des certificats de traitement et de recyclage pour une transparence totale." },
  ];

  return (
    <>
      <StructuredDataComponent data={[breadcrumbSchema, howToSchema, offerSchema, speakableSchema]} />

      <PageHero
        breadcrumbs={[{ label: "Services" }]}
        kicker="Nos services"
        title="Des solutions complètes de débarras en Corse"
        titleClassName="main-title"
        image="/v/hero-paysage.jpg"
        imageAlt="Camion d'Ò Débarras chargé de meubles et d'encombrants"
        text={
          <span className="main-description">
            Ò Débarras vous accompagne dans tous vos projets de débarras avec professionnalisme, efficacité et discrétion. De la simple
            évacuation de meubles aux situations les plus complexes, nous avons la solution adaptée à vos besoins.
          </span>
        }
        aside={
          <nav aria-label="Nos trois services" className="rounded-[20px] border border-white/15 bg-[#0b110d]/55 p-2 backdrop-blur-md">
            <ul>
              {mainServices.map((s, i) => (
                <li key={s.href} className={i ? "border-t border-white/10" : ""}>
                  <Link href={s.href} className="group flex items-center gap-4 rounded-[14px] px-4 py-4 transition-colors hover:bg-white/5">
                    <span className="num text-sm font-semibold text-[var(--g)]">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 font-semibold leading-snug text-white">{s.title}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-white/50 transition-colors group-hover:text-[var(--g)]" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        }
      >
        <Button href="/contact" size="lg" arrow>
          Devis gratuit
        </Button>
        <Button href={site.phoneHref} variant="light" size="lg">
          <Phone className="h-4 w-4" aria-hidden /> {site.phone}
        </Button>
      </PageHero>

      {/* 01 — Les trois services */}
      <Section>
        <SectionHeading
          index="01"
          kicker="Trois services"
          title="Une réponse adaptée à chaque situation"
          text="Particuliers, situations sensibles ou professionnels : chaque intervention a sa méthode, la même équipe et le même soin."
        />
        <div className="mt-16 space-y-20 sm:space-y-24 lg:space-y-28">
          {mainServices.map((s, i) => (
            <article
              key={s.href}
              className={
                "grid items-center gap-10 lg:gap-16 " +
                (s.portrait ? (i % 2 ? "lg:grid-cols-[7fr_4fr]" : "lg:grid-cols-[4fr_7fr]") : "lg:grid-cols-2")
              }
            >
              <Reveal
                variant="clip"
                className={"relative overflow-hidden rounded-[22px] " + (s.portrait ? "aspect-[13/16] " : "aspect-[4/3] ") + (i % 2 ? "lg:order-2" : "")}
              >
                <div className="relative h-full w-full">
                  <Image src={s.image} alt={s.alt} fill sizes={s.portrait ? "(min-width: 1024px) 430px, 100vw" : "(min-width: 1024px) 590px, 100vw"} className="object-cover object-top" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                </div>
              </Reveal>
              <div>
                <Reveal>
                  <p className="num display text-[3.5rem] leading-none text-[var(--g)]/80 sm:text-[4.5rem]">{String(i + 1).padStart(2, "0")}</p>
                </Reveal>
                <Reveal delay={80}>
                  <h3 className="mt-5 text-[1.85rem] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[2.4rem]">
                    <Link href={s.href} className="transition-colors hover:text-[var(--g)]">
                      {s.title}
                    </Link>
                  </h3>
                </Reveal>
                <Reveal delay={140}>
                  <p className="mt-5 text-[1.0625rem] leading-relaxed text-[var(--v-muted)]">{s.description}</p>
                </Reveal>
                <Reveal delay={200}>
                  <CheckList items={s.features} className="mt-7 grid gap-x-6 gap-y-3 space-y-0 sm:grid-cols-2" />
                </Reveal>
                <Reveal delay={260} className="mt-9">
                  <Button href={s.href} variant="outline" arrow>
                    Découvrir ce service
                  </Button>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* 02 — Ce que nous débarrassons */}
      <Section tone="alt">
        <SectionHeading
          index="02"
          kicker="Ce que nous prenons en charge"
          title="Que débarrassons-nous&nbsp;?"
          text="Notre mission est de débarrasser tous types de logements et locaux en Corse, en prenant en charge une variété d'objets avec professionnalisme et discrétion."
        />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-[22px] border border-[var(--v-line)] bg-[var(--v-line)] sm:grid-cols-2 lg:grid-cols-3">
          {itemsWeHandle.map((it, i) => (
            <Reveal as="li" key={it.name} delay={(i % 3) * 90} className="bg-[var(--v-alt)] p-7 sm:p-9">
              <it.icon className="h-7 w-7 text-[var(--g)]" strokeWidth={1.5} aria-hidden />
              <h3 className="mt-6 text-xl font-bold tracking-[-0.02em]">{it.name}</h3>
              <p className="mt-2 leading-relaxed text-[var(--v-muted)]">{it.description}</p>
            </Reveal>
          ))}
          <Reveal as="li" delay={180} className="bg-[var(--card)] p-7 sm:p-9">
            <MessageCircle className="h-7 w-7 text-[var(--g)]" strokeWidth={1.5} aria-hidden />
            <h3 className="mt-6 text-xl font-bold tracking-[-0.02em]">Autre chose&nbsp;?</h3>
            <p className="mt-2 leading-relaxed text-[var(--v-muted)]">Décrivez-nous ce qu&apos;il faut évacuer, nous vous dirons comment nous pouvons le prendre en charge.</p>
            <Link href="/contact" className="arrow-link mt-5 inline-flex items-center gap-2 font-semibold text-[var(--g)] hover:text-[#ebc06a]">
              Nous écrire <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </ul>
      </Section>

      {/* 03 — Comment demander un débarras */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              index="03"
              kicker="Mode d'emploi"
              title="Comment demander un débarras&nbsp;?"
              text="Cinq étapes simples, du premier appel aux lieux rendus propres. Le devis est gratuit et sans engagement."
            />
            <Reveal delay={220} className="mt-9">
              <Button href="/contact" arrow>
                Demander un devis
              </Button>
            </Reveal>
          </div>
          <Timeline items={etapes} />
        </div>
      </Section>

      {/* 04 — Engagement environnemental */}
      <section className="grain relative overflow-hidden bg-[var(--night)] py-20 sm:py-28 lg:py-32">
        <div className="v-wrap grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <Kicker index="04">Environnement</Kicker>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="display mt-7 text-[2.3rem] sm:text-[3.4rem] lg:text-[4rem]">
                Trier, recycler, valoriser<span className="text-[var(--g)]">.</span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-[var(--v-muted)]">
                Chez Ò Débarras, nous sommes profondément engagés dans une démarche éco-responsable. Chaque intervention est l&apos;occasion de
                trier, recycler et valoriser un maximum d&apos;objets et de matériaux.
              </p>
            </Reveal>
          </div>
          <ul className="border-t border-[var(--v-line)]">
            {engagement.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 110} className="flex gap-5 border-b border-[var(--v-line)] py-7">
                <Recycle className="mt-1 h-6 w-6 shrink-0 text-[var(--g)]" strokeWidth={1.5} aria-hidden />
                <div>
                  <h3 className="text-xl font-bold tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-[var(--v-muted)]">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
