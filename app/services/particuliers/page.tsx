import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { BeforeAfterSlider } from "@/components/before-after-slider";
import { CTASection } from "@/components/cta-section";
import { PageHero, Section, Rows, Tiles, Faq, ButtonLink } from "@/components/page/blocks";
import { StructuredDataComponent } from "@/components/structured-data-component";
import {
  generateBreadcrumbSchema,
  generateServiceSchema,
  generateFAQSchema,
} from "@/lib/seo-utils";

const services = [
  {
    title: "Maisons et appartements",
    description:
      "Débarras complet de votre logement, avec tri et évacuation de tous les encombrants.",
  },
  {
    title: "Caves et greniers",
    description: "Nettoyage et vidage de vos espaces de stockage encombrés.",
  },
  {
    title: "Garages",
    description:
      "Libérez de l'espace en évacuant tout ce qui encombre votre garage.",
  },
  {
    title: "Succession",
    description:
      "Accompagnement professionnel lors du débarras d'une succession.",
  },
];

const faqs = [
  {
    question: "Quels types de débarras proposez-vous pour les particuliers ?",
    answer:
      "Nous intervenons pour tous types de débarras : maisons, appartements, caves, greniers, garages. Nous prenons en charge également les débarras de succession et après décès.",
  },
  {
    question: "Quel est le délai d'intervention ?",
    answer:
      "Nous intervenons rapidement, généralement sous 48h. Contactez-nous au 07 84 71 73 01 pour un devis gratuit et sans engagement.",
  },
  {
    question: "Le tri et le recyclage sont-ils inclus ?",
    answer:
      "Oui, nous effectuons un tri systématique et un recyclage responsable de tous les objets évacués. Le nettoyage après débarras est également inclus.",
  },
];

export const metadata: Metadata = {
  title: "Débarras Particuliers Corse | Maisons, Appartements, Caves",
  description:
    "Service de débarras particuliers en Corse. Intervention 48h pour maisons, appartements, caves, greniers. Débarras succession, tri recyclage. Devis gratuit.",
  keywords: [
    "débarras particuliers Corse",
    "débarras maison Corse",
    "débarras appartement Corse",
    "vide maison Corse",
    "débarras cave grenier",
    "débarras garage Corse",
    "débarras succession Corse",
    "débarras après décès",
    "enlèvement encombrants particuliers",
    "tri recyclage débarras",
    "débarras maison Ajaccio",
    "débarras appartement Bastia",
  ],
  authors: [{ name: "Ò Débarras" }],
  creator: "Ò Débarras",
  publisher: "Ò Débarras",
  openGraph: {
    title: "Débarras Particuliers en Corse | Ò Débarras",
    description:
      "Service de débarras pour particuliers en Corse. Intervention rapide pour tous vos encombrants. Devis gratuit.",
    url: "https://www.odebarras-corse.fr/services/particuliers",
    siteName: "Ò Débarras",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ò Débarras - Service pour particuliers en Corse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Débarras Particuliers en Corse | Ò Débarras",
    description:
      "Service de débarras pour particuliers en Corse. Intervention rapide. Devis gratuit.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "/services/particuliers",
  },
};

export default function ParticuliersPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Accueil", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Débarras Particuliers", url: "/services/particuliers" },
  ]);

  const serviceSchema = generateServiceSchema({
    name: "Débarras pour Particuliers en Corse",
    description:
      "Service de débarras pour particuliers en Corse. Intervention rapide pour maisons, appartements, caves, greniers, garages. Débarras succession, tri et recyclage.",
    url: "/services/particuliers",
  });

  const faqSchema = generateFAQSchema(faqs);

  return (
    <>
      <StructuredDataComponent data={[breadcrumbSchema, serviceSchema, faqSchema]} />
      <Navigation />
      <main id="contenu">
        <PageHero
          crumbs={[
            { name: "Accueil", href: "/" },
            { name: "Services", href: "/services" },
            { name: "Particuliers", href: "/services/particuliers" },
          ]}
          title="Débarras pour les particuliers"
          lead="Maison, appartement, cave, grenier ou garage : on trie, on évacue et on vous rend des lieux vides et propres, partout en Corse."
          image={{
            src: "/chantiers/bastia-grenier-toits.webp",
            alt: "L'équipe Ò Débarras sort des objets d'un grenier sur les toits de Bastia",
          }}
          sign={{ nom: "Bastia", commune: "Grenier, centre-ville" }}
        />

        <Section
          title="Ce qu'on vide pour vous"
          lead="Chaque situation est différente. On adapte l'intervention à vos contraintes, en respectant vos biens et les lieux."
        >
          <Tiles
            cols={4}
            items={services.map((s) => ({ title: s.title, text: s.description }))}
          />
        </Section>

        <Section
          tone="plaque"
          layout="split"
          title="Comment on travaille"
          lead="De A à Z, sans que vous ayez à porter quoi que ce soit."
        >
          <Rows
            numbered
            items={[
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
                text: "Un dernier coup de balai : la maison est prête pour la vente, la location ou les travaux.",
              },
            ]}
          />
        </Section>

        <Section
          title="Avant, après"
          lead="Faites glisser la poignée pour comparer."
        >
          <div className="grid gap-10 lg:grid-cols-3">
            {[
              { titre: "Grenier", avant: "/grenier-1.png", apres: "/grenier-1-1.png" },
              { titre: "Cave", avant: "/cave-1-1.png", apres: "/cave-1.png" },
              { titre: "Chambre", avant: "/particulier-1.png", apres: "/particulier-1-1.png" },
            ].map((x) => (
              <figure key={x.titre}>
                <BeforeAfterSlider
                  beforeImage={x.avant}
                  afterImage={x.apres}
                  alt={`${x.titre.toLowerCase()} débarrassé par Ò Débarras`}
                  className="aspect-[4/5]"
                />
                <figcaption className="mt-3 font-display text-[1.45rem] font-bold">{x.titre}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-12">
            <ButtonLink href="/realisations" variant="outline">
              Voir tous nos chantiers
            </ButtonLink>
          </div>
        </Section>

        <Section tone="plaque" layout="split" title="Questions fréquentes">
          <Faq items={faqs} />
        </Section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
