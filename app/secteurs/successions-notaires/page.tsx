import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { PageHero, Section, Rows, Tiles } from "@/components/page/blocks";
import { StructuredDataComponent } from "@/components/structured-data-component";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo-utils";

const PATH = "/secteurs/successions-notaires";

const services = [
  {
    title: "Débarras après décès",
    text: "On prend en charge l'intégralité du débarras du logement, avec respect et une discrétion absolue.",
  },
  {
    title: "Tri et inventaire",
    text: "Un tri méticuleux : objets de valeur, documents importants et souvenirs de famille sont identifiés et mis de côté.",
  },
  {
    title: "Coordination avec le notaire",
    text: "On a l'habitude de travailler avec les études notariales et de respecter les procédures de succession.",
  },
  {
    title: "Préparation à la vente",
    text: "Débarras complet, nettoyage approfondi et petites réparations si nécessaire, pour mettre le bien en vente.",
  },
];

const attentions = [
  {
    title: "Présence de la famille",
    text: "Vous pouvez être présent ou non pendant le débarras, selon votre souhait.",
  },
  {
    title: "Objets de valeur",
    text: "Identification et mise de côté systématique des objets précieux et des souvenirs.",
  },
  {
    title: "Documents importants",
    text: "Recherche et conservation de tous les documents administratifs et personnels.",
  },
];

const engagements = [
  {
    title: "Empathie et respect",
    text: "On mesure la charge émotionnelle de ces moments et on agit avec délicatesse.",
  },
  {
    title: "Discrétion absolue",
    text: "Confidentialité totale sur la situation familiale et sur les biens découverts.",
  },
  {
    title: "Documentation précise",
    text: "Inventaires détaillés, photos et certificats pour faciliter les démarches notariales.",
  },
  {
    title: "Respect des délais",
    text: "Une intervention rapide pour tenir les contraintes de la succession et de la vente.",
  },
];

const etapes = [
  {
    title: "Premier contact",
    text: "Un échange par téléphone pour comprendre votre situation et vos besoins, puis un rendez-vous pour la visite.",
  },
  {
    title: "Visite et devis",
    text: "Visite du logement avec vous ou avec le notaire. Le devis est détaillé et transparent.",
  },
  {
    title: "Tri et mise de côté",
    text: "Objets de valeur, documents importants et souvenirs à conserver sont identifiés et mis à part.",
  },
  {
    title: "Débarras et nettoyage",
    text: "Évacuation des biens avec tri pour le recyclage, puis nettoyage complet pour rendre le logement présentable.",
  },
  {
    title: "Remise des clés",
    text: "Le logement est rendu vide et propre, avec les documents utiles : inventaire, photos, certificats.",
  },
];

export const metadata: Metadata = {
  title: "Débarras Succession & Notaires en Corse | Après Décès | Ò Débarras",
  description:
    "Service de débarras pour successions en Corse. Débarras après décès avec respect et empathie. Tri, inventaire, coordination notaires. Discrétion absolue. Accompagnement des familles.",
  keywords: [
    "débarras succession Corse",
    "débarras après décès Corse",
    "notaire débarras Corse",
    "vide maison succession",
    "inventaire succession débarras",
    "débarras héritage",
    "mise en vente après succession",
    "accompagnement famille débarras",
  ],
  openGraph: {
    title: "Débarras Succession & Notaires | Ò Débarras",
    description:
      "Accompagnement respectueux des familles et notaires pour débarras de successions en Corse.",
    type: "website",
  },
  alternates: {
    canonical: PATH,
  },
};

export default function SuccessionsNotairesPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Accueil", url: "/" },
    { name: "Successions et notaires", url: PATH },
  ]);

  const serviceSchema = generateServiceSchema({
    name: "Débarras de succession et après décès en Corse",
    description:
      "Débarras après décès, tri et inventaire, coordination avec les notaires et préparation du bien à la vente, partout en Corse.",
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
            { name: "Successions et notaires", href: PATH },
          ]}
          title="Débarras de succession et après décès"
          lead="On accompagne les familles et les notaires dans le débarras d'une succession, avec empathie, méthode et discrétion."
          image={{
            src: "/chantiers/accumulation-6e-etage.webp",
            alt: "Pièce remplie de cartons, de meubles et d'objets accumulés au fil des années",
          }}
        />

        <Section
          title="Ce qu'on prend en charge"
          lead="Entre le deuil, les démarches administratives et les délais, vider un logement après un décès peut sembler insurmontable. On prend en main tout le débarras pour que vous puissiez vous consacrer à l'essentiel : votre famille."
        >
          <Tiles cols={2} items={services} />
        </Section>

        <Section
          tone="plaque"
          layout="split"
          title="Une attention particulière"
          lead="Nous travaillons régulièrement avec les études notariales de Corse et connaissons les procédures et les délais d'une succession."
        >
          <Rows items={attentions} />
        </Section>

        <Section title="Pourquoi nous faire confiance">
          <Tiles cols={4} items={engagements} />
        </Section>

        <Section tone="plaque" layout="split" title="Comment on travaille">
          <Rows numbered items={etapes} />
        </Section>

        <CTASection
          title="Une succession à régler ?"
          text="Appelez-nous ou écrivez-nous : on prend le temps de comprendre la situation, puis on vous envoie un devis gratuit et sans engagement."
        />
      </main>
      <Footer />
    </>
  );
}
