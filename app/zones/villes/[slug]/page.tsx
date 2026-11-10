import { Metadata } from "next";
import { notFound } from "next/navigation";
import { allCities, corsicaRegions } from "@/lib/corsica-data";
import { chantiers } from "@/lib/chantiers";
import { services } from "@/lib/site";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { ChantierCard } from "@/components/home/carnet";
import { PageHero, Section, Rows, Tiles, ButtonLink } from "@/components/page/blocks";

/** Compare deux noms de commune sans tenir compte des accents ni de la ponctuation */
const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

const etapes = [
  {
    title: "Visite et devis",
    text: "Par téléphone, avec des photos, ou sur place. Le devis est gratuit et sans engagement.",
  },
  {
    title: "Tri sur place",
    text: "On met de côté ce que vous voulez garder. Ce qui peut resservir est donné à des associations, le reste part dans les bonnes filières.",
  },
  {
    title: "Évacuation",
    text: "Étages sans ascenseur, meubles lourds, pianos, ruelles étroites : on gère la manutention et les allers-retours.",
  },
  {
    title: "Lieux rendus propres",
    text: "Un dernier coup de balai : les lieux sont prêts pour la vente, la location ou les travaux.",
  },
];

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

  return {
    title: `Débarras ${city.name} (${city.corseName}) | Ò Débarras`,
    description: `Service de débarras professionnel à ${city.name} en Corse. Intervention rapide, devis gratuit. Particuliers et professionnels.`,
  };
}

export default async function CityPage({ params }: Props) {
  const { slug } = await params;
  const city = allCities.find((c) => c.slug === slug);

  if (!city) {
    notFound();
  }

  const region = corsicaRegions.find((r) => r.slug === city.regionSlug);
  const voisines = (region?.cities ?? []).filter((c) => c.slug !== city.slug);
  const locaux = chantiers.filter((c) => {
    const commune = c.commune.match(/^Commune de (.+)$/)?.[1];
    return norm(c.village) === norm(city.name) || (commune ? norm(commune) === norm(city.name) : false);
  });

  // Les fonds alternent granit / plaque après le bandeau sombre
  const tones = ["granit", "plaque"] as const;
  let n = 0;
  const nextTone = () => tones[n++ % 2];

  return (
    <>
      <Navigation />
      <main id="contenu">
        <PageHero
          crumbs={[
            { name: "Accueil", href: "/" },
            { name: "Zones d'intervention", href: "/zones" },
            { name: city.region, href: `/zones/${city.regionSlug}` },
            { name: city.name, href: `/zones/villes/${city.slug}` },
          ]}
          title={`Débarras à ${city.name}`}
          lead={
            <>
              <p>
                Votre spécialiste du débarras à {city.name}. Intervention rapide, service
                professionnel et tarifs transparents pour particuliers et professionnels.
              </p>
              <p className="mt-4">
                Nous intervenons dans toute la Corse, de Bastia à Bonifacio, pour tous vos besoins
                de débarras.
              </p>
            </>
          }
          sign={{
            nom: city.name,
            sous: city.corseName !== city.name ? city.corseName : undefined,
            commune: city.region,
          }}
        />

        <Section tone={nextTone()} title={`Nos services à ${city.name}`}>
          <Tiles
            cols={3}
            items={services.map((s) => ({ title: s.name, text: s.description, href: s.href }))}
          />
        </Section>

        {locaux.length > 0 ? (
          <Section
            tone={nextTone()}
            title={`Nos interventions à ${city.name}`}
            lead="Chaque intervention commence par le panneau du village, avec les chiffres réels publiés sur notre Instagram."
          >
            <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {locaux.map((c) => (
                <li key={c.slug}>
                  <ChantierCard c={c} sizes="(min-width: 1024px) 26rem, (min-width: 640px) 45vw, 90vw" />
                </li>
              ))}
            </ul>
            <div className="mt-14">
              <ButtonLink href="/realisations" variant="outline">
                Voir tous nos chantiers
              </ButtonLink>
            </div>
          </Section>
        ) : null}

        <Section
          tone={nextTone()}
          layout="split"
          title="Comment on travaille"
          lead={`Villages isolés, routes de montagne, ruelles de citadelle : on prépare la logistique pour que l'éloignement ne soit pas votre problème.`}
        >
          <Rows numbered items={etapes} />
        </Section>

        {voisines.length > 0 ? (
          <Section tone={nextTone()} title={`Autres communes en ${city.region}`}>
            <Tiles
              cols={4}
              items={voisines.map((c) => ({
                title: c.name,
                text: c.corseName !== c.name ? <span className="italic">{c.corseName}</span> : undefined,
                href: `/zones/villes/${c.slug}`,
              }))}
            />
            <div className="mt-12">
              <ButtonLink href={`/zones/${city.regionSlug}`} variant="outline">
                Toute la zone {city.region}
              </ButtonLink>
            </div>
          </Section>
        ) : null}

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
