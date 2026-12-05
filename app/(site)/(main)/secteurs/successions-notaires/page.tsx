import { CheckCircle2, Clock, FileText, Heart, Lock, Users } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/site/chrome";
import { Reveal, Section, SectionHeading } from "@/components/site/ui";
import {
  ChantierProof,
  HeroPoints,
  OtherSectors,
  ProcessBlock,
  SectorHero,
  SectorIntro,
  ServiceRows,
  SidePhoto,
  ValueGrid,
  fr,
} from "@/components/site/secteurs/sector";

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
    canonical: "/secteurs/successions-notaires",
  },
};

const services = [
  {
    title: "Débarras après décès",
    text: "Nous prenons en charge l'intégralité du débarras d'un logement après un décès, avec respect et discrétion absolue.",
  },
  {
    title: "Tri et inventaire",
    text: "Tri méticuleux des biens avec identification des objets de valeur, documents importants et souvenirs familiaux.",
  },
  {
    title: "Coordination avec les notaires",
    text: "Habitude de travailler en lien avec les études notariales pour respecter les procédures de succession.",
  },
  {
    title: "Mise en vente",
    text: "Préparation du bien pour la vente : débarras complet, nettoyage approfondi, petites réparations si nécessaire.",
  },
];

const advantages = [
  {
    icon: <Heart />,
    title: "Empathie et respect",
    text: "Nous comprenons la charge émotionnelle de ces moments et agissons avec la plus grande délicatesse.",
  },
  {
    icon: <Lock />,
    title: "Discrétion absolue",
    text: "Confidentialité totale sur la situation familiale et les biens découverts.",
  },
  {
    icon: <FileText />,
    title: "Documentation précise",
    text: "Inventaires détaillés, photos, certificats pour faciliter les démarches notariales.",
  },
  {
    icon: <Clock />,
    title: "Respect des délais",
    text: "Intervention rapide pour respecter les contraintes de succession et de vente.",
  },
];

const steps = [
  {
    title: "Premier contact",
    text: "Échange téléphonique pour comprendre votre situation et vos besoins. Prise de rendez-vous pour une visite.",
  },
  {
    title: "Visite et devis",
    text: "Visite du logement avec vous ou le notaire. Établissement d'un devis détaillé et transparent.",
  },
  {
    title: "Tri et mise de côté",
    text: "Tri méticuleux avec identification des objets de valeur, documents importants et souvenirs à conserver.",
  },
  {
    title: "Débarras et nettoyage",
    text: "Évacuation des biens avec tri pour recyclage. Nettoyage complet du logement pour le rendre présentable.",
  },
  {
    title: "Remise des clés",
    text: "Remise du logement propre et vide avec tous les documents nécessaires (inventaire, photos, certificats).",
  },
];

const attentions = [
  {
    icon: Users,
    title: "Présence familiale",
    text: "Vous pouvez être présent ou non lors du débarras, selon votre souhait.",
  },
  {
    icon: CheckCircle2,
    title: "Objets de valeur",
    text: "Identification et mise de côté systématique des objets précieux et souvenirs.",
  },
  {
    icon: FileText,
    title: "Documents importants",
    text: "Recherche et conservation de tous les documents administratifs et personnels.",
  },
];

export default function SuccessionsNotairesPage() {
  return (
    <>
      <SectorHero
        crumb="Successions & notaires"
        kicker="Successions"
        title="Débarras de successions et notaires"
        text="Ò Débarras accompagne les familles et les notaires dans les débarras de successions avec empathie, professionnalisme et discrétion."
        image="/v/bastia-saint-nicolas-apres.webp"
        imageAlt="Appartement ancien entièrement vidé par Ò Débarras, place Saint-Nicolas à Bastia"
        aside={<HeroPoints title="Notre engagement" points={advantages.map((a) => a.title)} />}
      />

      <Section>
        <SectorIntro
          index="01"
          kicker="Notre approche"
          title="Un accompagnement humain dans les moments difficiles"
          lead={fr(
            "Le débarras d'un logement après un décès est une étape douloureuse pour les familles. Entre le deuil, les démarches administratives et les contraintes de temps, cette tâche peut sembler insurmontable.",
          )}
          paragraphs={[
            fr(
              "Ò Débarras vous soulage de cette charge en prenant en main l'intégralité du processus. Notre équipe, formée à ces situations sensibles, intervient avec respect, empathie et professionnalisme pour vous permettre de vous concentrer sur l'essentiel : votre famille.",
            ),
            "Nous travaillons régulièrement avec les études notariales de Corse et connaissons parfaitement les procédures et délais à respecter dans le cadre d'une succession.",
          ]}
        />
      </Section>

      <Section tone="alt">
        <SectionHeading
          index="02"
          kicker="Nos services dédiés"
          title="Un accompagnement complet, de la visite à la vente"
          text="Pour les successions et les débarras après décès, une seule équipe s'occupe de tout."
        />
        <div className="mt-14">
          <ServiceRows items={services} />
        </div>
      </Section>

      <Section>
        <ChantierProof slug="ajaccio-napoleon" />
      </Section>

      <Section tone="alt">
        <SectionHeading index="03" kicker="Pourquoi nous faire confiance" title={fr("Des familles et des notaires rassurés")} />
        <div className="mt-14">
          <ValueGrid items={advantages} tone="alt" />
        </div>
      </Section>

      <Section>
        <ProcessBlock
          index="04"
          kicker="Notre processus"
          title="Cinq étapes, du premier appel à la remise des clés"
          text="Un déroulé clair, que vous soyez la famille ou l'étude notariale en charge du dossier."
          items={steps}
        />
      </Section>

      <Section tone="alt">
        <SidePhoto src="/v/ajaccio-napoleon-apres.webp" alt="Buffet ancien conservé dans un appartement vidé, cours Napoléon à Ajaccio">
          <SectionHeading index="05" kicker="Une attention particulière" title="Ce qui compte pour vous est mis de côté" />
          <ul className="mt-12 space-y-4">
            {attentions.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 100} className="flex gap-5 rounded-[18px] border border-[var(--v-line)] bg-[var(--card)] p-6 sm:p-7">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-[var(--g-soft)] text-[var(--g)] ring-1 ring-[var(--g)]/20">
                  <a.icon className="h-6 w-6" aria-hidden />
                </span>
                <div>
                  <h3 className="text-xl font-bold tracking-[-0.02em]">{a.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-[var(--v-muted)]">{a.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </SidePhoto>
      </Section>

      <OtherSectors current="/secteurs/successions-notaires" />
      <CtaBand title={fr("Parlons de votre succession")} text={fr("Un premier échange, sans engagement, pour comprendre votre situation et organiser une visite. Devis gratuit, partout en Corse.")} />
    </>
  );
}
