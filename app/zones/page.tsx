import { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { VillageSign } from "@/components/village-sign";
import { CorsicaMap } from "@/components/home/zones";
import { PageHero, Section, Tiles, ButtonLink } from "@/components/page/blocks";
import { corsicaRegions } from "@/lib/corsica-data";
import { chantiers } from "@/lib/chantiers";

export const metadata: Metadata = {
  title: "Zones d'Intervention en Corse | Ò Débarras",
  description:
    "Ò Débarras intervient dans toute la Corse pour vos besoins de débarras. Découvrez toutes nos zones d'intervention.",
};

export default function ZonesPage() {
  return (
    <>
      <Navigation />
      <main id="contenu">
        <PageHero
          crumbs={[
            { name: "Accueil", href: "/" },
            { name: "Zones d'intervention", href: "/zones" },
          ]}
          title="Présents partout en Corse"
          lead="Du Cap Corse à Bonifacio, de la Balagne à la Côte Orientale, nous intervenons sur l'ensemble du territoire insulaire."
          sign={{ nom: "Corse", sous: "Corsica", commune: "Du Cap Corse à Bonifacio" }}
        />

        <Section
          title="Nos dernières interventions"
          lead="Les points rouges sont nos dernières interventions. Villages isolés, routes de montagne, ruelles de citadelle : on prépare la logistique pour que l'éloignement ne soit pas votre problème."
        >
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="mx-auto w-full max-w-[24rem] lg:col-span-5 lg:max-w-[26rem]">
              <CorsicaMap className="h-auto w-full" />
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <ul className="border-t border-maquis-200">
                {chantiers.map((c) => (
                  <li
                    key={c.slug}
                    className="grid gap-3 border-b border-maquis-200 py-5 sm:grid-cols-[12rem_1fr] sm:items-center sm:gap-6"
                  >
                    <div>
                      <VillageSign nom={c.village} sous={c.corse} commune={c.commune} size="xs" />
                    </div>
                    <div>
                      <p className="font-display text-[1.35rem] font-bold leading-tight">{c.titre}</p>
                      <p className="mt-1 text-sm text-maquis-700">{c.secteur}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <ButtonLink href="/realisations" variant="outline">
                  Voir tous nos chantiers
                </ButtonLink>
              </div>
            </div>
          </div>
        </Section>

        <Section
          tone="plaque"
          title="Nos territoires d'intervention"
          lead="Choisissez votre secteur pour voir les communes que nous desservons."
        >
          <Tiles
            cols={3}
            items={corsicaRegions.map((region) => ({
              title: region.name,
              href: `/zones/${region.slug}`,
              text: (
                <>
                  <span className="block italic">{region.corseName}</span>
                  <span className="mt-2 block">{region.description}</span>
                  <span className="mt-3 block text-sm">{region.cities.length} communes</span>
                </>
              ),
            }))}
          />
        </Section>

        <Section title="Toutes les communes desservies">
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {corsicaRegions.map((region) => (
              <div key={region.slug}>
                <h3 className="border-b border-maquis-200 pb-3 font-display text-[1.55rem] font-bold leading-tight">
                  <Link href={`/zones/${region.slug}`} className="hover:underline hover:decoration-signal hover:decoration-2 hover:underline-offset-4">
                    {region.name}
                  </Link>
                </h3>
                <ul className="mt-4 columns-2 gap-6 text-[0.98rem]">
                  {region.cities.map((city, i) => (
                    <li key={`${city.slug}-${i}`} className="break-inside-avoid py-1">
                      <Link href={`/zones/villes/${city.slug}`} className="text-maquis-800 hover:text-encre hover:underline">
                        {city.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <CTASection
          title="Une question sur notre zone d'intervention ?"
          text="Contactez-nous pour savoir si nous intervenons dans votre commune."
        />
      </main>
      <Footer />
    </>
  );
}
