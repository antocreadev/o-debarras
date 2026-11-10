import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { PageHero, Section, Rows, Tiles, Prose } from "@/components/page/blocks";
import { StructuredDataComponent } from "@/components/structured-data-component";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo-utils";

const PATH = "/secteurs/collectivites-administrations";

const services = [
  {
    title: "Bâtiments publics",
    text: "Écoles, mairies, centres sociaux, bibliothèques : débarras complets ou partiels, dans tous types de bâtiments publics.",
  },
  {
    title: "Gestion des encombrants",
    text: "Collecte et traitement des encombrants déposés par les administrés, avec tri et recyclage systématiques.",
  },
  {
    title: "Débarras d'urgence",
    text: "Sinistre, squat ou locaux à remettre en état sans attendre : on intervient rapidement.",
  },
  {
    title: "Destruction d'archives",
    text: "Destruction sécurisée et confidentielle des archives administratives, avec certificat de destruction.",
  },
];

const engagements = [
  {
    title: "Procédures simplifiées",
    text: "On connaît les contraintes administratives et on adapte nos procédures en conséquence.",
  },
  {
    title: "Horaires flexibles",
    text: "Interventions possibles en dehors des heures d'ouverture, pour ne pas perturber le service public.",
  },
  {
    title: "Assurances complètes",
    text: "Une couverture d'assurance adaptée aux interventions dans les bâtiments publics.",
  },
  {
    title: "Équipes sensibilisées",
    text: "Un personnel sensibilisé aux spécificités du secteur public et aux règles de sécurité.",
  },
];

const etapes = [
  {
    title: "Demande et devis",
    text: "On reçoit votre demande et on établit un devis détaillé, conforme aux procédures de marchés publics.",
  },
  {
    title: "Planification",
    text: "L'intervention est organisée avec vos services pour limiter les perturbations.",
  },
  {
    title: "Intervention",
    text: "Débarras avec tri systématique, dans le respect des normes de sécurité et des normes environnementales.",
  },
  {
    title: "Traçabilité",
    text: "On vous remet les documents nécessaires : bordereaux de suivi, certificats de recyclage, factures détaillées.",
  },
];

export const metadata: Metadata = {
  title: "Débarras pour Collectivités & Administrations en Corse | Ò Débarras",
  description:
    "Service de débarras pour collectivités publiques en Corse. Bâtiments publics, encombrants, destruction archives. Procédures administratives simplifiées. Intervention flexible hors horaires.",
  keywords: [
    "débarras collectivités Corse",
    "débarras administrations publiques",
    "débarras mairie Corse",
    "débarras école Corse",
    "destruction archives administration",
    "débarras bâtiments publics",
    "encombrants collectivités",
    "marchés publics débarras",
  ],
  openGraph: {
    title: "Débarras pour Collectivités & Administrations | Ò Débarras",
    description:
      "Partenaire des collectivités publiques corses pour tous besoins de débarras.",
    type: "website",
  },
  alternates: {
    canonical: PATH,
  },
};

export default function CollectivitesAdministrationsPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Accueil", url: "/" },
    { name: "Collectivités et administrations", url: PATH },
  ]);

  const serviceSchema = generateServiceSchema({
    name: "Débarras pour collectivités et administrations en Corse",
    description:
      "Débarras de bâtiments publics, gestion des encombrants, débarras d'urgence et destruction d'archives pour les collectivités et administrations en Corse.",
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
            { name: "Collectivités et administrations", href: PATH },
          ]}
          title="Débarras pour collectivités et administrations"
          lead="Mairies, écoles, bâtiments publics : on accompagne les collectivités locales et les administrations corses avec une méthode adaptée aux contraintes du secteur public."
          image={{
            src: "/chantiers/tri-garage.webp",
            alt: "Meubles, électroménager et sacs de tri sortis devant un local de stockage, prêts à être chargés",
          }}
        />

        <Section
          title="Ce qu'on prend en charge"
          lead="Débarras complets ou partiels, collectes d'encombrants, interventions urgentes et archives à détruire."
        >
          <Tiles cols={2} items={services} />
        </Section>

        <Section tone="plaque" layout="split" title="Les exigences du secteur public">
          <Prose>
            <p>
              Les collectivités territoriales et les administrations ont des besoins précis : respect des
              procédures administratives, gestion budgétaire rigoureuse, traçabilité des opérations et respect
              des normes environnementales.
            </p>
            <p>
              Forts de notre expérience avec les acteurs publics corses, nous proposons des interventions qui
              répondent à ces exigences, avec efficacité et réactivité.
            </p>
          </Prose>
        </Section>

        <Section title="Pourquoi nous choisir">
          <Tiles cols={4} items={engagements} />
        </Section>

        <Section tone="plaque" layout="split" title="Comment on travaille">
          <Rows numbered items={etapes} />
        </Section>

        <CTASection
          title="Des locaux publics à libérer ?"
          text="Décrivez-nous les lieux et vos contraintes de calendrier : on vous adresse un devis détaillé, gratuit et sans engagement."
        />
      </main>
      <Footer />
    </>
  );
}
