import { Metadata } from "next";
import { notFound } from "next/navigation";
import { corsicaRegions } from "@/lib/corsica-data";
import { chantiers } from "@/lib/chantiers";
import { services } from "@/lib/site";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { ChantierCard } from "@/components/home/carnet";
import { PageHero, Section, Tiles, ButtonLink } from "@/components/page/blocks";

/** Compare deux noms de commune sans tenir compte des accents ni de la ponctuation */
const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

/**
 * Chantiers réels de la zone : ceux classés dans ce secteur d'abord, puis ceux
 * dont le village (ou la commune indiquée) fait partie des communes de la zone.
 */
function chantiersIn(region: (typeof corsicaRegions)[number]) {
  const names = new Set(region.cities.map((c) => norm(c.name)));
  const memeSecteur = chantiers.filter((c) => norm(c.secteur) === norm(region.name));
  const parCommune = chantiers.filter((c) => {
    if (memeSecteur.includes(c)) return false;
    const commune = c.commune.match(/^Commune de (.+)$/)?.[1];
    return names.has(norm(c.village)) || (commune ? names.has(norm(commune)) : false);
  });
  return [...memeSecteur, ...parCommune];
}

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

  return {
    title: `Débarras ${region.name} (${region.corseName}) | Ò Débarras`,
    description: `Service de débarras professionnel en ${region.name}. ${region.description}. Intervention rapide dans toutes les communes.`,
  };
}

export default async function RegionPage({ params }: Props) {
  const { slug } = await params;
  const region = corsicaRegions.find((r) => r.slug === slug);

  if (!region) {
    notFound();
  }

  const locaux = chantiersIn(region);
  const vitrine = locaux[0];

  return (
    <>
      <Navigation />
      <main id="contenu">
        <PageHero
          crumbs={[
            { name: "Accueil", href: "/" },
            { name: "Zones d'intervention", href: "/zones" },
            { name: region.name, href: `/zones/${region.slug}` },
          ]}
          title={`Débarras en ${region.name}`}
          lead={
            <>
              <p className="italic text-lichen">{region.corseName}</p>
              <p className="mt-4">
                {region.description}. Nous intervenons dans toute la Corse, de Bastia à Bonifacio,
                pour tous vos besoins de débarras.
              </p>
            </>
          }
          {...(vitrine
            ? {
                image: {
                  src: vitrine.image,
                  alt: `Intervention à ${vitrine.village} : ${vitrine.titre}`,
                },
                sign: { nom: vitrine.village, sous: vitrine.corse, commune: vitrine.commune },
              }
            : {
                sign: { nom: region.name, commune: region.corseName },
              })}
        />

        <Section
          title={`Nos services en ${region.name}`}
          lead="Particuliers comme professionnels : on trie, on évacue et on vous rend des lieux vides et propres."
        >
          <Tiles
            cols={3}
            items={services.map((s) => ({ title: s.name, text: s.description, href: s.href }))}
          />
        </Section>

        {locaux.length > 0 ? (
          <Section
            tone="plaque"
            title="Nos dernières interventions dans le secteur"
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
          tone={locaux.length > 0 ? "granit" : "plaque"}
          title={`Villes desservies en ${region.name}`}
          lead="Villages isolés, routes de montagne, ruelles de citadelle : on prépare la logistique pour que l'éloignement ne soit pas votre problème."
        >
          <Tiles
            cols={4}
            items={region.cities.map((city) => ({
              title: city.name,
              text: city.corseName !== city.name ? <span className="italic">{city.corseName}</span> : undefined,
              href: `/zones/villes/${city.slug}`,
            }))}
          />
        </Section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
