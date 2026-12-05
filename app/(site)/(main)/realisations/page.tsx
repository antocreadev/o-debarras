import type { Metadata } from "next";
import Image from "next/image";
import { Instagram, MapPin, Phone } from "lucide-react";
import { getSiteData } from "@/lib/v/data";
import { instagramPosts } from "@/lib/v/content";
import { StructuredDataComponent } from "@/components/structured-data-component";
import {
  generateBreadcrumbSchema,
  generateImageGallerySchema,
} from "@/lib/seo-utils";
import { PageHero } from "@/components/site/page-hero";
import { CtaBand } from "@/components/site/chrome";
import { Button, Reveal, Section, SectionHeading } from "@/components/site/ui";
import { BeforeAfter } from "@/components/site/before-after";
import { ChantierRow, HeroFacts } from "@/components/site/zones/blocks";

export const metadata: Metadata = {
  title: "Réalisations Ò Débarras Corse | Photos Avant/Après",
  description:
    "Découvrez nos réalisations de débarras en Corse. Photos avant/après de caves, Diogène, locaux professionnels. Résultats garantis.",
  keywords: [
    "réalisations débarras Corse",
    "photos avant après débarras",
    "exemples débarras Corse",
    "portfolio débarras",
    "transformations débarras",
    "résultats débarras Corse",
    "interventions débarras",
    "photos débarras Ajaccio",
    "photos débarras Bastia",
  ],
  authors: [{ name: "Ò Débarras" }],
  creator: "Ò Débarras",
  publisher: "Ò Débarras",
  openGraph: {
    title: "Réalisations de Débarras en Corse | Ò Débarras",
    description:
      "Découvrez en images nos interventions de débarras réussies dans toute la Corse.",
    url: "https://www.odebarras-corse.fr/realisations",
    siteName: "Ò Débarras",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/logo-2.png",
        width: 1200,
        height: 630,
        alt: "Ò Débarras - Réalisations de débarras en Corse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Réalisations de Débarras en Corse | Ò Débarras",
    description:
      "Découvrez en images nos interventions de débarras réussies en Corse.",
    images: ["/logo-2.png"],
  },
  alternates: {
    canonical: "/realisations",
  },
};

export const revalidate = 300;

export default async function RealisationsPage() {
  const site = await getSiteData();
  const chantiers = site.realisations.filter((c) => c.avant && c.apres);
  const une = chantiers.filter((c) => c.chiffres.length || c.instagram);
  const autres = chantiers.filter((c) => !(c.chiffres.length || c.instagram));
  const tonInsta = une.length && autres.length ? "base" : "alt";
  let k = 0;
  const n = () => String(++k).padStart(2, "0");
  const liste = chantiers.map((c, i) => ({ id: i + 1, title: c.titre, before: c.avant, after: c.apres, description: c.texte || c.lieu }));
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Accueil", url: "/" },
    { name: "Réalisations", url: "/realisations" },
  ]);

  const imageGallerySchema = generateImageGallerySchema(
    liste.map((r) => ({
      url: r.after,
      caption: `${r.title} - ${r.description}`,
    }))
  );

  return (
    <>
      <StructuredDataComponent data={[breadcrumbSchema, imageGallerySchema]} />

      <PageHero
        kicker="Portfolio"
        title="Nos réalisations"
        text="Découvrez nos transformations avant/après et la qualité de notre travail, chantier par chantier, partout en Corse."
        image="/v/bastia-saint-nicolas-apres.webp"
        imageAlt="Un appartement de 200 m² vidé par Ò Débarras, place Saint-Nicolas à Bastia"
        breadcrumbs={[{ label: "Réalisations" }]}
        aside={
          <HeroFacts
            items={[
              { value: String(chantiers.length), label: "chantiers en avant / après", href: "#chantiers" },
              { value: "5,0", label: `${site.avisTotal} avis Google` },
            ]}
          />
        }
      >
        <Button href="/contact" size="lg" arrow>
          Devis gratuit
        </Button>
        <Button href={site.phoneHref} variant="light" size="lg">
          <Phone className="h-4 w-4" aria-hidden /> {site.phone}
        </Button>
      </PageHero>

      {/* 01 — Chantiers racontés (chiffres, vidéo) */}
      {une.length ? (
        <Section id="chantiers">
          <SectionHeading
            index={n()}
            kicker="À la une"
            title="Chaque chantier, avant et après notre passage"
            text="Faites glisser la poignée sur chaque photo pour comparer."
          />
          <ol className="mt-16 space-y-16 sm:mt-20 sm:space-y-0">
            {une.map((c, i) => (
              <li key={c.slug} className={i ? "sm:mt-20 sm:border-t sm:border-[var(--v-line)] sm:pt-20" : ""}>
                <ChantierRow c={c} index={i} reverse={i % 2 === 1} priority={i === 0} />
              </li>
            ))}
          </ol>
        </Section>
      ) : null}

      {/* 02 — Galerie des autres chantiers */}
      {autres.length ? (
        <Section tone={une.length ? "alt" : "base"} id={une.length ? "galerie" : "chantiers"}>
          <SectionHeading
            index={n()}
            kicker="Galerie"
            title={une.length ? "D'autres transformations" : "Chaque chantier, avant et après notre passage"}
            text="Faites glisser la poignée sur chaque photo pour comparer."
          />
          <ul className="mt-14 grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 sm:gap-y-12 lg:grid-cols-3">
            {autres.map((c, i) => (
              <Reveal as="li" key={c.slug} delay={(i % 3) * 100}>
                <figure>
                  <div className="overflow-hidden rounded-[14px] sm:rounded-[20px]">
                    <BeforeAfter avant={c.avant} apres={c.apres} alt={`${c.titre}, ${c.lieu}`} className="aspect-[4/5]" sizes="(min-width: 1024px) 30vw, 50vw" />
                  </div>
                  <figcaption className="mt-3 sm:mt-5">
                    <p className="flex items-center gap-1.5 text-[0.8rem] text-[var(--v-muted)] sm:text-sm">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--g)]" aria-hidden /> {c.lieu}
                    </p>
                    <h3 className="mt-1.5 text-base font-bold leading-snug tracking-[-0.02em] sm:text-xl">{c.titre}</h3>
                    {c.texte ? <p className="mt-1.5 text-sm leading-relaxed text-[var(--v-muted)] sm:text-base">{c.texte}</p> : null}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* Instagram */}
      <Section tone={tonInsta}>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading index={n()} kicker="@odebarras" title="Nos chantiers, en vidéo" text="Chaque semaine, nos interventions en vidéo sur Instagram et Facebook." />
          <Reveal delay={150} className="flex shrink-0 gap-3">
            <Button href={site.instagram} variant="outline">
              <Instagram className="h-4 w-4" aria-hidden /> Instagram
            </Button>
            {site.facebook ? (
              <Button href={site.facebook} variant="outline">
                Facebook
              </Button>
            ) : null}
          </Reveal>
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {instagramPosts.map((p, i) => (
            <Reveal as="li" key={p.id} delay={(i % 4) * 80}>
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="group relative block aspect-[4/5] overflow-hidden rounded-[16px]">
                <Image src={p.image} alt={p.label} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-sm font-semibold text-white">
                  {p.label}
                  <Instagram className="h-4 w-4 shrink-0 opacity-70 transition-opacity group-hover:opacity-100" aria-hidden />
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </Section>

      <CtaBand />
    </>
  );
}
