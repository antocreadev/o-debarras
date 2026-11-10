import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { PageHero, Section, Rows, Tiles, ButtonLink } from "@/components/page/blocks";
import { ChantierCard } from "@/components/home/carnet";
import { StructuredDataComponent } from "@/components/structured-data-component";
import { chantiers } from "@/lib/chantiers";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo-utils";

const PATH = "/secteurs/agences-immobilieres";

const services = [
  {
    title: "Avant une vente",
    text: "Débarras complet et nettoyage approfondi pour présenter le bien sous son meilleur jour.",
  },
  {
    title: "Avant une location",
    text: "Remise en état rapide entre deux locataires, pour réduire la vacance locative.",
  },
  {
    title: "Débarras d'urgence",
    text: "Départ précipité d'un locataire, logement insalubre découvert : on intervient rapidement.",
  },
  {
    title: "Home staging",
    text: "Débarras sélectif et réorganisation pour mettre le bien en valeur lors des visites, en partenariat.",
  },
];

const benefices = [
  {
    title: "Une vente plus rapide",
    text: "Un bien vide et propre se visite mieux et se vend plus facilement qu'un bien encombré ou mal entretenu.",
  },
  {
    title: "Un meilleur prix",
    text: "Une présentation soignée aide à justifier le prix demandé et à limiter les négociations.",
  },
  {
    title: "Moins de vacance locative",
    text: "Le logement est remis en état vite entre deux locataires, pour réduire les périodes sans loyer.",
  },
  {
    title: "Du temps gagné",
    text: "Vous vous concentrez sur votre métier pendant qu'on gère le débarras et la remise en état.",
  },
];

const engagements = [
  {
    title: "Réactivité",
    text: "Intervention sous 48 h pour ne pas retarder vos ventes ou vos locations.",
  },
  {
    title: "Valorisation",
    text: "Un nettoyage professionnel pour présenter le bien sous son meilleur jour.",
  },
  {
    title: "Tarifs professionnels",
    text: "Tarifs préférentiels pour les agences qui nous confient des interventions régulières.",
  },
  {
    title: "Partenariat durable",
    text: "Une relation de confiance sur le long terme, avec un interlocuteur dédié.",
  },
];

/** Interventions réelles liées à une vente ou à un achat (légendes de lib/chantiers.ts) */
const exemples = ["murato", "ajaccio-cours-napoleon", "meria"]
  .map((slug) => chantiers.find((c) => c.slug === slug))
  .filter((c) => c !== undefined);

export const metadata: Metadata = {
  title:
    "Débarras pour Agences Immobilières en Corse | Avant Vente & Location | Ò Débarras",
  description:
    "Service de débarras rapide pour agences immobilières en Corse. Préparation biens avant vente/location. Intervention sous 48h. Valorisation et home staging. Tarifs professionnels.",
  keywords: [
    "débarras agence immobilière Corse",
    "débarras avant vente Corse",
    "préparation bien immobilier",
    "débarras avant location",
    "home staging débarras",
    "valorisation bien immobilier",
    "débarras urgence locataire",
    "partenaire agence immobilière",
  ],
  openGraph: {
    title: "Débarras pour Agences Immobilières | Ò Débarras",
    description:
      "Partenaire des agences immobilières corses pour préparer rapidement les biens à la vente ou location.",
    type: "website",
  },
  alternates: {
    canonical: PATH,
  },
};

export default function AgencesImmobilieresPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Accueil", url: "/" },
    { name: "Agences immobilières", url: PATH },
  ]);

  const serviceSchema = generateServiceSchema({
    name: "Débarras pour agences immobilières en Corse",
    description:
      "Débarras avant vente ou avant location, débarras d'urgence et home staging pour les agences immobilières, partout en Corse.",
    url: PATH,
  });

  return (
    <>
      <StructuredDataComponent data={[breadcrumbSchema, serviceSchema]} />
      <Navigation />
      <main id="contenu">
        <PageHero
          crumbs={[
            { name: "Accueil", href: "/" },
            { name: "Agences immobilières", href: PATH },
          ]}
          title="Débarras pour agences immobilières"
          lead="On prépare rapidement les biens à la vente ou à la location : débarras complet, nettoyage, lieux prêts pour les visites. Intervention sous 48 h, partout en Corse."
          image={{
            src: "/chantiers/local-commercial.webp",
            alt: "Vitrine d'un local commercial, porte vitrée ouverte sur une pièce presque vide",
          }}
        />

        <Section
          title="Ce qu'on prend en charge"
          lead="Un bien encombré se vend moins vite et moins cher, et un logement vide entre deux locataires ne rapporte rien. On intervient sur tous les types de biens : appartements, maisons, locaux commerciaux, caves, greniers, garages."
        >
          <Tiles cols={2} items={services} />
        </Section>

        <Section tone="plaque" layout="split" title="Ce que ça change pour l'agence">
          <Rows items={benefices} />
        </Section>

        <Section title="Pourquoi nous choisir">
          <Tiles cols={4} items={engagements} />
        </Section>

        <Section
          tone="plaque"
          title="Avant une vente, après un achat"
          lead="Des maisons et des appartements vidés avant une mise en vente ou après un achat, avec les chiffres publiés sur notre Instagram."
        >
          <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {exemples.map((c) => (
              <li key={c.slug}>
                <ChantierCard c={c} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" />
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <ButtonLink href="/realisations" variant="outline">
              Voir tous nos chantiers
            </ButtonLink>
          </div>
        </Section>

        <CTASection
          title="Un bien à préparer ?"
          text="Vente ou location : envoyez-nous l'adresse et quelques photos, on vous répond avec un devis gratuit et sans engagement."
        />
      </main>
      <Footer />
    </>
  );
}
