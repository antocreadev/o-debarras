import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Phone } from "lucide-react";
import { corsicaRegions } from "@/lib/corsica-data";
import { getSiteData } from "@/lib/v/data";
import { steps } from "@/lib/v/content";
import { PageHero } from "@/components/site/page-hero";
import { CtaBand } from "@/components/site/chrome";
import { Button, Reveal, Section, SectionHeading, Steps, TextLink } from "@/components/site/ui";
import { ChantierRow, CommuneLinks, HeroFacts, ServiceCards, chantiersDans, compteur, photoDeZone, zonesVoisines } from "@/components/site/zones/blocks";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return corsicaRegions.map((region) => ({
    slug: region.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const region = corsicaRegions.find((r) => r.slug === slug);

  if (!region) {
    return {
      title: "Région non trouvée",
    };
  }

  const corse = region.corseName && region.corseName !== region.name ? ` (${region.corseName})` : "";
  return {
    title: `Débarras ${region.name}${corse} | Ò Débarras`,
    description: `Débarras en ${region.name} : ${region.description}. Ò Débarras intervient dans toutes les communes, devis gratuit au 07 84 71 73 01.`,
    alternates: { canonical: `/zones/${region.slug}` },
  };
}

export default async function RegionPage({ params }: Props) {
  const { slug } = await params;
  const region = corsicaRegions.find((r) => r.slug === slug);

  if (!region) {
    notFound();
  }

  const site = await getSiteData();
  const cities = region.cities.filter((c, i, l) => l.findIndex((x) => x.slug === c.slug) === i);
  const chantiers = chantiersDans(cities, site.realisations);
  const voisines = zonesVoisines(region.slug);
  const devis = site.proofs.find((p) => /devis/i.test(p.label));
  const n = compteur();
  const tons = ["base", "alt"] as const;
  let t = 0;
  const ton = () => tons[t++ % 2];

  return (
    <>
      <PageHero
        kicker={region.corseName}
        title={`Débarras en ${region.name}`}
        text={
          <>
            <p>{region.description}.</p>
            <p className="mt-3 text-base text-white/65 sm:text-lg">Nous intervenons dans toute la Corse, de Bastia à Bonifacio, pour tous vos besoins de débarras.</p>
          </>
        }
        image={photoDeZone(region.slug)}
        imageAlt={`Un lieu vidé par Ò Débarras, ${region.name}`}
        breadcrumbs={[{ label: "Zones", href: "/zones" }, { label: region.name }]}
        aside={
          <HeroFacts
            items={[
              { value: String(cities.length), label: "communes desservies", href: "#communes" },
              chantiers.length
                ? { value: String(chantiers.length), label: chantiers.length > 1 ? "chantiers publiés ici" : "chantier publié ici", href: "#chantiers" }
                : devis,
            ].filter((x): x is { value: string; label: string; href?: string } => Boolean(x))}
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

      {/* Services */}
      <Section tone={ton()}>
        <SectionHeading
          index={n()}
          kicker="Nos services"
          title={`Nos services en ${region.name}`}
          text="Que vous soyez particulier ou professionnel, nous avons la solution adaptée à votre besoin, dans toutes les communes de la zone."
        />
        <div className="mt-14">
          <ServiceCards services={site.services} place={region.name} />
        </div>
      </Section>

      {/* Communes */}
      <Section tone={ton()} id="communes">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading index={n()} kicker="Communes" title={`Villes desservies en ${region.name}`} text={`${cities.length} communes, des plus grandes aux villages les plus isolés. Choisissez la vôtre.`} />
          <Reveal delay={150} className="shrink-0">
            <TextLink href="/zones#carte">Voir sur la carte</TextLink>
          </Reveal>
        </div>
        <Reveal delay={100} className="mt-12">
          <CommuneLinks cities={cities} />
        </Reveal>
      </Section>

      {/* Chantiers dans la zone */}
      {chantiers.length ? (
        <Section tone={ton()} id="chantiers">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              index={n()}
              kicker="Réalisations"
              title={chantiers.length > 1 ? `Nos chantiers en ${region.name}` : `Un chantier en ${region.name}`}
              text={"Faites glisser la poignée\u00a0: le chantier, avant et après notre passage."}
            />
            <Reveal delay={150} className="shrink-0">
              <Button href="/realisations" variant="outline" arrow>
                Toutes nos réalisations
              </Button>
            </Reveal>
          </div>
          <div className="mt-14 space-y-16 sm:space-y-24">
            {chantiers.slice(0, 3).map((c, i) => (
              <ChantierRow key={c.slug} c={c} reverse={i % 2 === 1} />
            ))}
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

      {/* Autres zones */}
      <Section tone={ton()}>
        <SectionHeading index={n()} kicker="Autres zones" title="Nous intervenons aussi…" text="Les zones voisines, puis le reste de la Corse." />
        <ul className="mt-12 grid sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
          {voisines.map((r, i) => (
            <Reveal as="li" key={r.slug} delay={(i % 3) * 70} className="border-t border-[var(--v-line)]">
              <Link href={`/zones/${r.slug}`} className="group flex h-full items-start justify-between gap-4 py-6">
                <span>
                  <span className="block text-lg font-bold tracking-[-0.015em] group-hover:text-[var(--g)]">{r.name}</span>
                  <span className="mt-1 block text-sm text-[var(--v-muted)]">
                    <span className="italic">{r.corseName}</span> · {r.cities.length} communes
                  </span>
                </span>
                <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[var(--v-muted)] transition-colors group-hover:text-[var(--g)]" aria-hidden />
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>

      <CtaBand title={`Un débarras en ${region.name}\u00a0?`} />
    </>
  );
}
