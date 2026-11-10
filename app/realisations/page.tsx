import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Instagram } from "lucide-react";
import { CTASection } from "@/components/cta-section";
import { ChantiersGrid } from "@/components/chantiers-grid";
import { PageHero, Section, ButtonLink } from "@/components/page/blocks";
import { site } from "@/lib/site";
import { BeforeAfterSlider } from "@/components/before-after-slider";
import { StructuredDataComponent } from "@/components/structured-data-component";
import {
  generateBreadcrumbSchema,
  generateImageGallerySchema,
} from "@/lib/seo-utils";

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
        url: "/og-image.jpg",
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
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "/realisations",
  },
};

const realisations = [
  {
    id: 1,
    title: "Cave encombrée",
    before: "/cave-1-1.png",
    after: "/cave-1.png",
    description: "Transformation complète d'une cave encombrée",
  },
  {
    id: 2,
    title: "Situation Diogène",
    before: "/diogene-1-1.png",
    after: "/diogene-1.png",
    description: "Intervention spécialisée avec accompagnement",
  },
  {
    id: 3,
    title: "Débarras particulier",
    before: "/particulier-1.png",
    after: "/particulier-1-1.png",
    description: "Nettoyage complet d'un logement",
  },
  {
    id: 4,
    title: "Local professionnel",
    before: "/pro-1-1.png",
    after: "/pro-1.png",
    description: "Débarras de local commercial",
  },
  {
    id: 5,
    title: "Grenier encombré",
    before: "/grenier-1.png",
    after: "/grenier-1-1.png",
    description: "Vidage et nettoyage de grenier",
  },
  {
    id: 6,
    title: "Débarras de garage complet",
    before: "/images/before-1.png",
    after: "/images/after-1.png",
    description:
      "Transformation complète d'un garage encombré en espace propre et fonctionnel",
  },
  {
    id: 7,
    title: "Nettoyage après sinistre",
    before: "/images/before-2.png",
    after: "/images/after-2.png",
    description: "Remise en état d'un local après dégâts des eaux",
  },
  {
    id: 8,
    title: "Débarras d'appartement",
    before: "/images/before-3.png",
    after: "/images/after-3.png",
    description: "Vidage complet et nettoyage d'un appartement",
  },
  {
    id: 9,
    title: "Syndrome de Diogène",
    before: "/dio-avant.jpg",
    after: "/dio-apres.jpg",
    description:
      "Intervention discrète et respectueuse pour syndrome de Diogène",
  },
  {
    id: 10,
    title: "Local associatif",
    before: "/asso-avant.jpg",
    after: "/asso-apres.jpg",
    description: "Débarras et réorganisation d'un local associatif",
  },
];

export default function RealisationsPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Accueil", url: "/" },
    { name: "Réalisations", url: "/realisations" },
  ]);

  const imageGallerySchema = generateImageGallerySchema(
    realisations.map((r) => ({
      url: r.after,
      caption: `${r.title} - ${r.description}`,
    }))
  );

  return (
    <>
      <StructuredDataComponent data={[breadcrumbSchema, imageGallerySchema]} />
      <Navigation />
      <main id="contenu">
        <PageHero
          crumbs={[
            { name: "Accueil", href: "/" },
            { name: "Chantiers", href: "/realisations" },
          ]}
          title="Nos chantiers, village par village"
          lead={
            <>
              Chaque intervention commence par le panneau du village. Voici les dernières, du
              Cap Corse au Sud, avec les chiffres tels qu&apos;on les a publiés sur{" "}
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                Instagram
              </a>
              .
            </>
          }
          image={{
            src: "/chantiers/camion-charge.webp",
            alt: "Le camion d'Ò Débarras chargé à l'issue d'un débarras",
          }}
        />

        <Section title="Le carnet de route">
          <ChantiersGrid />
          <div className="mt-14">
            <ButtonLink href={site.instagram} variant="outline">
              <Instagram className="h-[1.1rem] w-[1.1rem]" aria-hidden />
              Toutes les vidéos sur {site.instagramHandle}
            </ButtonLink>
          </div>
        </Section>

        <Section
          tone="plaque"
          title="Avant, après"
          lead="Faites glisser la poignée pour comparer. Caves, greniers, logements, locaux professionnels."
        >
          <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {realisations.map((r) => (
              <li key={r.id}>
                <figure>
                  <BeforeAfterSlider
                    beforeImage={r.before}
                    afterImage={r.after}
                    alt={r.description.toLowerCase()}
                    className="aspect-[4/5]"
                  />
                  <figcaption className="mt-4">
                    <span className="block font-display text-[1.5rem] font-bold leading-tight">{r.title}</span>
                    <span className="mt-1 block text-[0.98rem] text-maquis-700">{r.description}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Section>

        <CTASection title="Votre chantier, le prochain du carnet ?" />
      </main>
      <Footer />
    </>
  );
}
