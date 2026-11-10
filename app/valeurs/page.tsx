import type { Metadata } from "next";
import Image from "next/image";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { PageHero, Section, Rows } from "@/components/page/blocks";

export const metadata: Metadata = {
  title: "Nos Valeurs | Ò Débarras Corse | Ponctualité, Respect, Écologie",
  description:
    "Les valeurs d'Ò Débarras : ponctualité, rapidité, discrétion, respect, écologie. Service de débarras humain et responsable en Corse.",
  keywords: [
    "valeurs débarras Corse",
    "débarras éthique",
    "débarras écologique Corse",
    "respect environnement débarras",
    "débarras responsable",
    "tri recyclage Corse",
    "ponctualité débarras",
    "discrétion débarras",
  ],
  authors: [{ name: "Ò Débarras" }],
  creator: "Ò Débarras",
  publisher: "Ò Débarras",
  openGraph: {
    title: "Nos Valeurs | Ò Débarras Corse",
    description:
      "Découvrez les valeurs qui guident nos interventions : respect, ponctualité, écologie.",
    url: "https://www.odebarras-corse.fr/valeurs",
    siteName: "Ò Débarras",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ò Débarras - Nos valeurs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nos Valeurs | Ò Débarras Corse",
    description:
      "Les valeurs qui guident nos interventions : respect, ponctualité, écologie.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "/valeurs",
  },
};

const coreValues = [
  {
    title: "Ponctualité",
    description:
      "Le respect de vos horaires est notre priorité. Nous nous engageons à intervenir aux créneaux convenus et à respecter les délais annoncés. Votre temps est précieux, nous en sommes conscients.",
    commitment: "Intervention dans les 48h suivant votre demande",
  },
  {
    title: "Rapidité",
    description:
      "Nos équipes sont formées pour travailler efficacement sans compromettre la qualité. Nous optimisons chaque intervention pour vous libérer rapidement de vos encombrants tout en assurant un travail soigné.",
    commitment: "Débarras complet en une seule intervention dans 95% des cas",
  },
  {
    title: "Discrétion",
    description:
      "Nous comprenons que certaines situations sont délicates. Notre équipe fait preuve d'une discrétion absolue, que ce soit pour des débarras après décès, des situations de syndrome de Diogène ou simplement par respect de votre vie privée.",
    commitment: "Confidentialité totale garantie par contrat",
  },
  {
    title: "Respect",
    description:
      "Le respect est au cœur de notre métier : respect des personnes, des biens, des lieux et de l'environnement. Nous traitons chaque intervention avec empathie et professionnalisme, quelle que soit la situation.",
    commitment: "Approche humaine et bienveillante dans toutes nos interventions",
  },
];

/** Même formulation que le bloc « Rien ne part sans être trié » de l'accueil */
const routes = [
  {
    title: "Ce qui peut resservir",
    text: "Meubles, vaisselle, électroménager, vêtements en bon état : on les donne à des associations pour qu'ils servent à nouveau.",
  },
  {
    title: "Ce qui se recycle",
    text: "Chaque matière part dans sa filière. La laine de verre, par exemple, va dans une recyclerie spécialisée.",
  },
  {
    title: "Le reste",
    text: "Évacué vers des déchetteries et des centres agréés. Rien n'est déposé n'importe où.",
  },
];

const tri = {
  title: "Tri et recyclage des déchets",
  description:
    "Nous nous engageons à trier systématiquement tous les objets et matériaux collectés. Notre objectif : maximiser le recyclage et la valorisation, minimiser l'enfouissement.",
  details: [
    "Partenariats avec des centres de tri certifiés",
    "Don aux associations locales (Emmaüs, Secours Populaire)",
    "Recyclage des métaux, plastiques, bois et textiles",
    "Traitement spécialisé des déchets dangereux (amiante, produits chimiques)",
  ],
};

const commitments = [
  {
    title: "Discrétion et respect de la confidentialité",
    description:
      "Votre vie privée est sacrée. Nous garantissons une confidentialité absolue sur toutes nos interventions, avec des protocoles stricts pour la gestion des documents et informations sensibles.",
    details: [
      "Destruction sécurisée des documents confidentiels",
      "Respect des normes RGPD pour les données personnelles",
      "Équipes formées au secret professionnel",
      "Certificats de destruction sur demande",
    ],
  },
  {
    title: "Professionnalisme et qualité",
    description:
      "Nous investissons continuellement dans la formation de nos équipes et l'amélioration de nos processus pour vous offrir un service irréprochable.",
    details: [
      "Équipes formées et expérimentées",
      "Matériel professionnel adapté",
      "Assurance responsabilité civile professionnelle",
      "Suivi qualité après chaque intervention",
    ],
  },
  {
    title: "Accompagnement personnalisé",
    description:
      "Chaque situation est unique. Nous prenons le temps d'écouter vos besoins spécifiques et d'adapter notre intervention en conséquence.",
    details: [
      "Écoute attentive de vos besoins",
      "Conseils personnalisés",
      "Flexibilité dans l'organisation",
      "Disponibilité et réactivité",
    ],
  },
];

function Details({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 list-disc space-y-1.5 pl-5 marker:text-maquis-400">
      {items.map((d) => (
        <li key={d}>{d}</li>
      ))}
    </ul>
  );
}

export default function ValeursPage() {
  return (
    <>
      <Navigation />
      <main id="contenu">
        <PageHero
          crumbs={[
            { name: "Accueil", href: "/" },
            { name: "Nos valeurs", href: "/valeurs" },
          ]}
          title="Les valeurs qui nous guident"
          lead="Chez Ò Débarras, nos valeurs ne sont pas de simples mots. Elles sont le fondement de notre engagement quotidien envers nos clients et notre île, la Corse."
          image={{
            src: "/chantiers/associations.webp",
            alt: "Mobilier trié et mis de côté pour une association",
          }}
        />

        <Section
          layout="split"
          title="Ce qui guide chaque intervention"
          lead="Quatre principes, et pour chacun un engagement concret."
        >
          <Rows
            items={coreValues.map((v) => ({
              title: v.title,
              text: (
                <>
                  <p>{v.description}</p>
                  <p className="mt-3 font-semibold text-encre">Notre engagement : {v.commitment}</p>
                </>
              ),
            }))}
          />
        </Section>

        <Section tone="plaque" title="Rien ne part sans être trié">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <p className="max-w-[38rem] text-[1.125rem] text-maquis-700">
                Nous ne sommes pas une association, nous sommes une entreprise. Mais on a choisi de
                mettre le réemploi et le recyclage au cœur du métier. Ce que vous nous confiez
                continue son histoire ailleurs.
              </p>
              <div className="mt-10">
                <Rows items={routes} />
              </div>
              <h3 className="mt-14 font-display text-[1.9rem] font-bold leading-tight">{tri.title}</h3>
              <div className="mt-3 max-w-[38rem] text-maquis-700">
                <p>{tri.description}</p>
                <Details items={tri.details} />
              </div>
            </div>
            <div className="grid grid-cols-2 content-start gap-4 lg:col-span-4 lg:col-start-9">
              <div className="relative col-span-2 aspect-[4/3] overflow-hidden rounded-md">
                <Image
                  src="/chantiers/tri-garage.webp"
                  alt="Tri en cours dans un garage : meubles mis de côté, encombrants emballés"
                  fill
                  sizes="(min-width: 1024px) 28vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="relative col-span-2 aspect-[4/3] overflow-hidden rounded-md">
                <Image
                  src="/chantiers/fourgon-plein.webp"
                  alt="Fourgon rempli de cartons triés"
                  fill
                  sizes="(min-width: 1024px) 28vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Section>

        <Section
          layout="split"
          title="Nos engagements forts"
          lead="Au-delà de nos valeurs fondamentales, nous prenons des engagements concrets qui font la différence dans la qualité de nos services."
        >
          <Rows
            items={commitments.map((c) => ({
              title: c.title,
              text: (
                <>
                  <p>{c.description}</p>
                  <Details items={c.details} />
                </>
              ),
            }))}
          />
        </Section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
