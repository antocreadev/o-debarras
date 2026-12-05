import type { Metadata } from "next";
import Image from "next/image";
import { Award, Clock, HandHeart, Heart, Lock, MapPin, Phone, Recycle, Shield, Truck, Users, Zap } from "lucide-react";
import { getSiteData } from "@/lib/v/data";
import { engagement } from "@/lib/v/content";
import { PageHero } from "@/components/site/page-hero";
import { CtaBand } from "@/components/site/chrome";
import { BeforeAfter } from "@/components/site/before-after";
import { Button, Card, CheckList, IconBadge, Kicker, Reveal, Section, SectionHeading, TextLink } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Nos Valeurs | Ò Débarras Corse | Ponctualité, Respect, Écologie",
  description:
    "Les valeurs d'Ò Débarras : ponctualité, rapidité, discrétion, respect, écologie. Service de débarras humain et responsable en Corse.",
  keywords: [
    "valeurs débarras Corse",
    "débarras éthique",
    "débarras écologique Corse",
    "respect environnement débarras",
    "débarras responsable",
    "tri recyclage Corse",
    "ponctualité débarras",
    "discrétion débarras",
  ],
  authors: [{ name: "Ò Débarras" }],
  creator: "Ò Débarras",
  publisher: "Ò Débarras",
  openGraph: {
    title: "Nos Valeurs | Ò Débarras Corse",
    description:
      "Découvrez les valeurs qui guident nos interventions : respect, ponctualité, écologie.",
    url: "https://www.odebarras-corse.fr/valeurs",
    siteName: "Ò Débarras",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/logo-2.png",
        width: 1200,
        height: 630,
        alt: "Ò Débarras - Nos valeurs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nos Valeurs | Ò Débarras Corse",
    description:
      "Les valeurs qui guident nos interventions : respect, ponctualité, écologie.",
    images: ["/logo-2.png"],
  },
  alternates: {
    canonical: "/valeurs",
  },
};

const coreValues = [
  {
    icon: Clock,
    title: "Ponctualité",
    description:
      "Le respect de vos horaires est notre priorité. Nous nous engageons à intervenir aux créneaux convenus et à respecter les délais annoncés. Votre temps est précieux, nous en sommes conscients.",
    commitment: "Intervention dans les 48 h suivant votre demande",
  },
  {
    icon: Zap,
    title: "Rapidité",
    description:
      "Nos équipes sont formées pour travailler efficacement sans compromettre la qualité. Nous optimisons chaque intervention pour vous libérer rapidement de vos encombrants tout en assurant un travail soigné.",
    commitment: "Débarras complet en une seule intervention dans 95 % des cas",
  },
  {
    icon: Lock,
    title: "Discrétion",
    description:
      "Nous comprenons que certaines situations sont délicates. Notre équipe fait preuve d'une discrétion absolue, que ce soit pour des débarras après décès, des situations de syndrome de Diogène ou simplement par respect de votre vie privée.",
    commitment: "Confidentialité totale garantie par contrat",
  },
  {
    icon: Heart,
    title: "Respect",
    description:
      "Le respect est au cœur de notre métier : respect des personnes, des biens, des lieux et de l'environnement. Nous traitons chaque intervention avec empathie et professionnalisme, quelle que soit la situation.",
    commitment: "Approche humaine et bienveillante dans toutes nos interventions",
  },
];

const commitments = {
  recyclage: {
    title: "Tri et recyclage des déchets",
    description:
      "Nous nous engageons à trier systématiquement tous les objets et matériaux collectés. Notre objectif : maximiser le recyclage et la valorisation, minimiser l'enfouissement.",
    details: [
      "Partenariats avec des centres de tri certifiés",
      "Don aux associations locales (Emmaüs, Secours Populaire)",
      "Recyclage des métaux, plastiques, bois et textiles",
      "Traitement spécialisé des déchets dangereux (amiante, produits chimiques)",
    ],
  },
  discretion: {
    title: "Discrétion et respect de la confidentialité",
    description:
      "Votre vie privée est sacrée. Nous garantissons une confidentialité absolue sur toutes nos interventions, avec des protocoles stricts pour la gestion des documents et informations sensibles.",
    details: [
      "Destruction sécurisée des documents confidentiels",
      "Respect des normes RGPD pour les données personnelles",
      "Équipes formées au secret professionnel",
      "Certificats de destruction sur demande",
    ],
  },
  autres: [
    {
      icon: Award,
      title: "Professionnalisme et qualité",
      description:
        "Nous investissons continuellement dans la formation de nos équipes et l'amélioration de nos processus pour vous offrir un service irréprochable.",
      details: [
        "Équipes formées et expérimentées",
        "Matériel professionnel adapté",
        "Assurance responsabilité civile professionnelle",
        "Suivi qualité après chaque intervention",
      ],
    },
    {
      icon: Users,
      title: "Accompagnement personnalisé",
      description:
        "Chaque situation est unique. Nous prenons le temps d'écouter vos besoins spécifiques et d'adapter notre intervention en conséquence.",
      details: ["Écoute attentive de vos besoins", "Conseils personnalisés", "Flexibilité dans l'organisation", "Disponibilité et réactivité"],
    },
  ],
};

const iconesEngagement = [HandHeart, Recycle, Truck];

export default async function ValeursPage() {
  const site = await getSiteData();
  const { recyclage, discretion, autres } = commitments;

  return (
    <>
      <PageHero
        kicker="Nos valeurs"
        title="Les valeurs qui nous guident"
        text="Chez Ò Débarras, nos valeurs ne sont pas de simples mots. Elles sont le fondement de notre engagement quotidien envers nos clients et notre île, la Corse."
        image="/v/equipe-toit.webp"
        imageAlt="L'équipe Ò Débarras en tenue de protection sur un chantier"
        breadcrumbs={[{ label: "Nos valeurs" }]}
      >
        <Button href="/contact" size="lg" arrow>
          Devis gratuit
        </Button>
        <Button href={site.phoneHref} variant="light" size="lg">
          <Phone className="h-4 w-4" aria-hidden /> {site.phone}
        </Button>
      </PageHero>

      {/* 01 — Les quatre valeurs : titre et photo verticale à gauche, liste éditoriale numérotée à droite */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <SectionHeading
              index="01"
              kicker="Nos valeurs fondamentales"
              title="Quatre valeurs, à chaque intervention"
              text="Ponctualité, rapidité, discrétion et respect : ce que vous pouvez attendre de notre équipe, chez vous comme dans vos locaux."
            />
            <Reveal variant="clip" delay={200} className="relative mt-10 aspect-[4/5] max-w-[30rem] overflow-hidden rounded-[22px]">
              <Image
                src="/v/adamu-apres.webp"
                alt="Une pièce vidée et rendue propre par Ò Débarras, à Adamu dans le Cap Corse"
                fill
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover"
              />
            </Reveal>
          </div>

          <ol className="border-t border-[var(--v-line)]">
            {coreValues.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 60} className="border-b border-[var(--v-line)] py-10 sm:py-12">
                <div className="flex items-baseline justify-between gap-6">
                  <h3 className="text-[2rem] font-extrabold leading-none tracking-[-0.035em] [font-stretch:112%] sm:text-[2.6rem]">{v.title}</h3>
                  <span className="num shrink-0 text-sm font-semibold text-[var(--v-muted)]">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-[var(--v-muted)]">{v.description}</p>
                <div className="mt-7 flex items-start gap-4 rounded-[14px] border border-[var(--v-line)] bg-[var(--card)] p-4 sm:p-5">
                  <v.icon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--g)]" strokeWidth={1.75} aria-hidden />
                  <p className="leading-snug">
                    <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--g)]">Notre engagement</span>
                    <span className="mt-1.5 block font-semibold">{v.commitment}</span>
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      {/* 02 — Manifeste anti-gaspi : citation, photo et les trois gestes */}
      <section className="grain relative overflow-hidden bg-[var(--night)] py-20 sm:py-28 lg:py-32">
        <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-[var(--g)]/[0.06] blur-3xl" aria-hidden />
        <div className="v-wrap relative">
          <Reveal>
            <Kicker index="02">Anti-gaspi</Kicker>
          </Reveal>
          <Reveal delay={100}>
            <blockquote className="display mt-8 max-w-5xl text-[2.1rem] sm:text-[3.4rem] lg:text-[4.2rem]">
              « {engagement.quote.replace(/\.$/, "")}
              <span className="t-gold">.</span> »
            </blockquote>
          </Reveal>

          <div className="mt-16 grid items-center gap-10 lg:mt-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <Reveal variant="clip" className="relative aspect-square w-full max-w-[34rem] overflow-hidden rounded-[22px]">
              <Image
                src="/v/ig-DMFFVsPI3jG.webp"
                alt="Un fourgon Ò Débarras chargé de meubles et d'objets lors d'un débarras"
                fill
                sizes="(min-width: 640px) 544px, 100vw"
                className="object-cover"
              />
            </Reveal>
            <ol className="flex flex-col justify-center border-t border-[var(--v-line)]">
              {engagement.points.map((p, i) => {
                const Icone = iconesEngagement[i] ?? Recycle;
                return (
                  <Reveal as="li" key={p.title} delay={i * 120} className="flex gap-6 border-b border-[var(--v-line)] py-8 sm:gap-8">
                    <Icone className="mt-1 h-8 w-8 shrink-0 text-[var(--g)]" strokeWidth={1.5} aria-hidden />
                    <div>
                      <h3 className="text-2xl font-extrabold tracking-[-0.02em] sm:text-[1.75rem]">{p.title}</h3>
                      <p className="mt-2 text-[1.0625rem] leading-relaxed text-[var(--v-muted)]">{p.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* 03 — Engagements forts : comparateur, image + texte, puis deux cartes */}
      <Section tone="alt">
        <SectionHeading
          index="03"
          kicker="Engagements"
          title="Nos engagements forts"
          text="Au-delà de nos valeurs fondamentales, nous prenons des engagements concrets qui font la différence dans la qualité de nos services."
        />

        <div className="mt-16 grid items-center gap-10 lg:mt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <Reveal variant="clip" className="w-full max-w-[34rem]">
            <figure>
              <div className="overflow-hidden rounded-[22px]">
                <BeforeAfter
                  avant="/v/borgo-avant.webp"
                  apres="/v/borgo-apres.webp"
                  alt="Chantier de Borgo"
                  className="aspect-[4/5]"
                  sizes="(min-width: 640px) 544px, 100vw"
                />
              </div>
              <figcaption className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-[var(--v-muted)]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--g)]" aria-hidden />
                <span>
                  <strong className="font-semibold text-[var(--v-ink)]">Borgo.</strong> Une rotation de camions et un tri énorme sur place, chaque matière orientée vers la bonne filière.
                </span>
              </figcaption>
            </figure>
          </Reveal>
          <div>
            <Reveal>
              <IconBadge>
                <Recycle aria-hidden />
              </IconBadge>
            </Reveal>
            <Reveal delay={80}>
              <h3 className="mt-6 text-[1.9rem] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[2.4rem]">{recyclage.title}</h3>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-[var(--v-muted)]">{recyclage.description}</p>
            </Reveal>
            <Reveal delay={200}>
              <CheckList items={recyclage.details} className="mt-7" />
            </Reveal>
            <Reveal delay={260} className="mt-8">
              <TextLink href="/realisations">Voir nos réalisations</TextLink>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 grid items-center gap-10 sm:mt-28 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <Reveal variant="clip" className="relative aspect-[4/5] w-full max-w-[34rem] overflow-hidden rounded-[22px] lg:order-2 lg:justify-self-end">
            <Image src="/v/diogene-apres.webp" alt="Un logement vidé avec discrétion par Ò Débarras" fill sizes="(min-width: 640px) 544px, 100vw" className="object-cover" />
          </Reveal>
          <div>
            <Reveal>
              <IconBadge>
                <Shield aria-hidden />
              </IconBadge>
            </Reveal>
            <Reveal delay={80}>
              <h3 className="mt-6 text-[1.9rem] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[2.4rem]">{discretion.title}</h3>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-[var(--v-muted)]">{discretion.description}</p>
            </Reveal>
            <Reveal delay={200}>
              <CheckList items={discretion.details} className="mt-7" />
            </Reveal>
          </div>
        </div>

        <ul className="mt-20 grid gap-5 sm:mt-28 md:grid-cols-2">
          {autres.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 120}>
              <Card className="flex h-full flex-col p-7 sm:p-9">
                <IconBadge>
                  <c.icon aria-hidden />
                </IconBadge>
                <h3 className="mt-6 text-[1.6rem] font-extrabold leading-[1.1] tracking-[-0.025em]">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-[var(--v-muted)]">{c.description}</p>
                <CheckList items={c.details} className="mt-6 border-t border-[var(--v-line)] pt-6" />
              </Card>
            </Reveal>
          ))}
        </ul>
      </Section>

      <CtaBand />
    </>
  );
}
