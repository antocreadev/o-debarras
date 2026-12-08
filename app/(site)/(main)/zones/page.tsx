import { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { corsicaRegions, allCities } from "@/lib/corsica-data";
import { getAutresPages, getSiteData } from "@/lib/v/data";
import { ZonesMap } from "@/components/v/zones-map";
import { PageHero } from "@/components/site/page-hero";
import { CtaBand } from "@/components/site/chrome";
import { Button, Reveal, Section, SectionHeading } from "@/components/site/ui";
import { HeroFacts } from "@/components/site/zones/blocks";

const base: Metadata = {
  title: "Zones d'intervention : débarras partout en Corse | Ò Débarras",
  description:
    "Ò Débarras intervient dans toute la Corse : Bastia, Ajaccio, Porto-Vecchio, Corte, Calvi, Bonifacio et toutes les communes de Haute-Corse et de Corse-du-Sud.",
  alternates: { canonical: "/zones" },
};

export async function generateMetadata(): Promise<Metadata> {
  const t = await getAutresPages();
  return { ...base, title: t.zonesSeoTitre, description: t.zonesSeoDescription, openGraph: { ...base.openGraph, title: t.zonesSeoTitre, description: t.zonesSeoDescription }, twitter: { ...base.twitter, title: t.zonesSeoTitre, description: t.zonesSeoDescription } };
}

export default async function ZonesPage() {
  const site = await getSiteData();
  const t = await getAutresPages();
  const totalCommunes = new Set(allCities.map((c) => c.slug)).size;
  const memeNom = (a: string, b: string) => a.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase() === b.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  return (
    <>
      <PageHero
        kicker="Nos zones d'intervention"
        title={t.zonesTitre}
        text={t.zonesTexte}
        image="/v/hero-paysage.jpg"
        imageAlt="Le fourgon d'Ò Débarras chargé, dans une rue de Corse"
        breadcrumbs={[{ label: "Zones d'intervention" }]}
        aside={
          <HeroFacts
            items={[
              { value: String(corsicaRegions.length), label: "zones d'intervention" },
              { value: String(totalCommunes), label: "communes desservies" },
              { value: "2B · 2A", label: `basés à ${site.city}, partout en Corse` },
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

      {/* 01 — Carte interactive */}
      <Section id="carte">
        <SectionHeading
          index="01"
          kicker="Carte interactive"
          title={t.zonesCarteTitre}
          text={t.zonesCarteTexte}
        />
        <Reveal delay={150} className="mt-14">
          <ZonesMap zones={site.zones} />
        </Reveal>
      </Section>

      {/* 02 — Les territoires */}
      <Section tone="alt" id="territoires">
        <SectionHeading
          index="02"
          kicker="Nos territoires"
          title="Nos territoires d'intervention"
          text={`${corsicaRegions.length} zones, de la Haute-Corse à la Corse-du-Sud. Chacune a sa page, avec la liste de ses communes.`}
        />
        <ul className="mt-14 grid border-t border-[var(--v-line)] lg:grid-cols-2 lg:gap-x-14">
          {corsicaRegions.map((region, i) => (
            <Reveal as="li" key={region.slug} delay={(i % 2) * 90} className="border-b border-[var(--v-line)]">
              <Link href={`/zones/${region.slug}`} className="group flex gap-5 py-7">
                <span className="num w-8 shrink-0 pt-1.5 text-sm font-semibold text-[var(--v-muted)]">{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="text-[1.45rem] font-extrabold tracking-[-0.025em] transition-colors group-hover:text-[var(--g)] sm:text-[1.7rem]">{region.name}</span>
                    <span className="text-sm italic text-[var(--v-muted)]">{region.corseName}</span>
                  </span>
                  <span className="mt-2 block leading-relaxed text-[var(--v-muted)]">{region.description}</span>
                  <span className="mt-4 flex flex-wrap gap-2">
                    {region.cities.slice(0, 3).map((city) => (
                      <span key={city.slug} className="rounded-full bg-[var(--g-soft)] px-3 py-1 text-sm font-medium text-[var(--g)]">
                        {city.name}
                      </span>
                    ))}
                    {region.cities.length > 3 ? (
                      <span className="rounded-full border border-[var(--v-line)] px-3 py-1 text-sm text-[var(--v-muted)]">+{region.cities.length - 3}</span>
                    ) : null}
                  </span>
                </span>
                <ArrowUpRight className="mt-2 h-5 w-5 shrink-0 text-[var(--v-muted)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--g)]" aria-hidden />
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* 03 — Toutes les communes, par zone */}
      <Section id="communes">
        <SectionHeading
          index="03"
          kicker="Principales villes"
          title="Toutes les communes desservies"
          text={`${totalCommunes} communes, classées par zone. Chaque commune a sa page\u00a0: choisissez la vôtre.`}
        />
        <div className="mt-14 space-y-12">
          {corsicaRegions.map((region) => (
            <Reveal key={region.slug} className="grid gap-5 border-t border-[var(--v-line)] pt-7 lg:grid-cols-[16rem_1fr] lg:gap-12">
              <div>
                <h3 className="text-lg font-bold tracking-[-0.01em]">
                  <Link href={`/zones/${region.slug}`} className="hover:text-[var(--g)]">
                    {region.name}
                  </Link>
                </h3>
                <p className="mt-1 text-sm text-[var(--v-muted)]">
                  <span className="italic">{region.corseName}</span> · {region.cities.length} communes
                </p>
              </div>
              <ul className="columns-2 gap-x-6 sm:columns-3 xl:columns-4">
                {region.cities.map((city) => (
                  <li key={city.slug} className="break-inside-avoid py-1 sm:py-1.5">
                    <Link href={`/zones/villes/${city.slug}`} className="group inline-block leading-snug">
                      <span className="font-medium transition-colors group-hover:text-[var(--g)]">{city.name}</span>
                      {memeNom(city.name, city.corseName) ? null : <span className="hidden text-[0.8rem] italic text-[var(--v-muted)] sm:block">{city.corseName}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand title={t.zonesCtaTitre} text={t.zonesCtaTexte} />
    </>
  );
}
