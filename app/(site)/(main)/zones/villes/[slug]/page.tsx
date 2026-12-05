import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Phone } from "lucide-react";
import { allCities } from "@/lib/corsica-data";
import { getSiteData } from "@/lib/v/data";
import { steps } from "@/lib/v/content";
import { PageHero } from "@/components/site/page-hero";
import { CtaBand } from "@/components/site/chrome";
import { Button, Reveal, Section, SectionHeading, Steps } from "@/components/site/ui";
import { ChantierRow, CommuneLinks, ServiceCards, chantiersDans, communesVoisines, compteur, photoDeZone } from "@/components/site/zones/blocks";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return allCities.map((city) => ({
    slug: city.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const city = allCities.find((c) => c.slug === slug);

  if (!city) {
    return {
      title: "Ville non trouvée",
    };
  }

  const corse = city.corseName && city.corseName !== city.name ? ` (${city.corseName})` : "";
  return {
    title: `Débarras à ${city.name}${corse} | Ò Débarras`,
    description: `Débarras à ${city.name} (${city.region}) : maisons, appartements, caves, greniers, successions et locaux professionnels. Ò Débarras intervient partout en Corse depuis 2020. Devis gratuit au 07 84 71 73 01.`,
    alternates: { canonical: `/zones/villes/${city.slug}` },
  };
}

export default async function CityPage({ params }: Props) {
  const { slug } = await params;
  const city = allCities.find((c) => c.slug === slug);

  if (!city) {
    notFound();
  }

  const site = await getSiteData();
  const ici = chantiersDans([city], site.realisations);
  const voisines = communesVoisines(city.slug, city.regionSlug, 12);
  const dansLaZone = ici.length ? [] : chantiersDans(voisines, site.realisations);
  const chantier = ici[0] ?? dansLaZone[0];
  const n = compteur();
  const tons = ["base", "alt"] as const;
  let t = 0;
  const ton = () => tons[t++ % 2];

  return (
    <>
      <PageHero
        kicker={city.corseName}
        title={`Débarras à ${city.name}`}
        text={
          <>
            <p>
              Votre spécialiste du débarras à {city.name}. Intervention rapide, service professionnel et tarifs transparents pour particuliers et professionnels.
            </p>
            <p className="mt-3 text-base text-white/65 sm:text-lg">Nous intervenons dans toute la Corse, de Bastia à Bonifacio, pour tous vos besoins de débarras.</p>
          </>
        }
        image={chantier?.apres || photoDeZone(city.regionSlug)}
        imageAlt={chantier ? `${chantier.titre}, ${chantier.lieu}, après le passage d'Ò Débarras` : `Un lieu vidé par Ò Débarras, ${city.region}`}
        breadcrumbs={[
          { label: "Zones", href: "/zones" },
          { label: city.region, href: `/zones/${city.regionSlug}` },
          { label: city.name },
        ]}
      >
        <Button href="/contact" size="lg" arrow>
          Devis gratuit
        </Button>
        <Button href={site.phoneHref} variant="light" size="lg">
          <Phone className="h-4 w-4" aria-hidden /> {site.phone}
        </Button>
      </PageHero>

      {/* Services */}
      <Section tone={ton()}>
        <SectionHeading
          index={n()}
          kicker="Nos services"
          title={`Nos services à ${city.name}`}
          text="Que vous soyez particulier ou professionnel, nous avons la solution adaptée à votre besoin."
        />
        <div className="mt-14">
          <ServiceCards services={site.services} place={city.name} />
        </div>
      </Section>

      {/* Un chantier ici ou tout près */}
      {chantier ? (
        <Section tone={ton()}>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              index={n()}
              kicker="Réalisation"
              title={ici.length ? `Un chantier à ${city.name}` : "Un chantier tout près"}
              text={"Faites glisser la poignée\u00a0: le chantier, avant et après notre passage."}
            />
            <Reveal delay={150} className="shrink-0">
              <Button href="/realisations" variant="outline" arrow>
                Toutes nos réalisations
              </Button>
            </Reveal>
          </div>
          <div className="mt-14">
            <ChantierRow c={chantier} />
          </div>
        </Section>
      ) : null}

      {/* Processus */}
      <Section tone={ton()}>
        <div className="grid gap-14 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <SectionHeading index={n()} kicker="Notre processus" title={"Comment ça marche\u00a0?"} text="Un processus simple et transparent en 3 étapes." />
          <div className="lg:pt-24">
            <Steps items={steps} />
          </div>
        </div>
      </Section>

      {/* Communes voisines */}
      {voisines.length ? (
        <Section tone={ton()}>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              index={n()}
              kicker={city.region}
              title={`Autour ${/^[aeiouyàâäéèêëîïôöûü]/i.test(city.name) ? "d'" : "de "}${city.name}`}
              text={`Nous intervenons aussi dans les communes voisines, partout en ${city.region}.`}
            />
            <Reveal delay={150} className="shrink-0">
              <Button href={`/zones/${city.regionSlug}`} variant="outline" arrow>
                Toute la zone {city.region}
              </Button>
            </Reveal>
          </div>
          <Reveal delay={100} className="mt-12">
            <CommuneLinks cities={voisines} />
          </Reveal>
        </Section>
      ) : null}

      <CtaBand title={`Un débarras à ${city.name}\u00a0?`} />
    </>
  );
}
