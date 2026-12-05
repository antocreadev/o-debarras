import { Clock, Recycle, TrendingUp, Users } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/site/chrome";
import { Section, SectionHeading } from "@/components/site/ui";
import {
  ChantierProof,
  HeroPoints,
  NumberedList,
  OtherSectors,
  SectorHero,
  SectorIntro,
  ServiceRows,
  ValueGrid,
  fr,
} from "@/components/site/secteurs/sector";

export const metadata: Metadata = {
  title:
    "Débarras pour Administrateurs d'Immeubles & Syndics en Corse | Ò Débarras",
  description:
    "Service de débarras pour syndics et administrateurs de biens en Corse. Gestion parties communes, caves, greniers. Interventions planifiées et tarifs dégressifs pour copropriétés.",
  keywords: [
    "débarras syndics Corse",
    "débarras copropriété Corse",
    "administrateur biens débarras",
    "parties communes débarras",
    "caves greniers copropriété",
    "encombrants immeuble Corse",
    "gestion débarras régulier",
    "tarifs syndics Corse",
  ],
  openGraph: {
    title: "Débarras pour Syndics & Administrateurs | Ò Débarras",
    description:
      "Partenaire des syndics et administrateurs de biens pour la gestion des débarras en copropriété.",
    type: "website",
  },
  alternates: {
    canonical: "/secteurs/administrateurs-immeubles",
  },
};

const services = [
  {
    title: "Débarras de parties communes",
    text: "Évacuation des encombrants dans les halls, couloirs, caves communes, locaux vélos pour maintenir la propreté de l'immeuble.",
  },
  {
    title: "Débarras de caves et greniers",
    text: "Nettoyage des caves et greniers privatifs ou communs, avec tri et recyclage systématique.",
  },
  {
    title: "Débarras après départ de locataire",
    text: "Remise en état rapide des appartements entre deux locataires pour le compte des propriétaires.",
  },
  {
    title: "Gestion des encombrants",
    text: "Organisation de collectes régulières d'encombrants pour les résidents de la copropriété.",
  },
];

const advantages = [
  { icon: <Clock />, title: "Interventions planifiées", text: "Organisation d'interventions régulières ou ponctuelles selon les besoins de la copropriété." },
  { icon: <Users />, title: "Respect des résidents", text: "Interventions discrètes et respectueuses de la tranquillité des copropriétaires." },
  { icon: <Recycle />, title: "Tri et recyclage", text: "Engagement environnemental avec tri systématique et valorisation des déchets." },
  { icon: <TrendingUp />, title: "Tarifs dégressifs", text: "Tarifs préférentiels pour les contrats annuels et interventions régulières." },
];

const situations = [
  {
    title: "Encombrement des parties communes",
    text: "Des résidents laissent des objets dans les couloirs, halls ou locaux communs. Intervention rapide pour dégager les espaces.",
  },
  {
    title: "Caves et greniers abandonnés",
    text: "Des caves ou greniers sont laissés à l'abandon par d'anciens propriétaires ou locataires. Débarras complet avec recherche du propriétaire si nécessaire.",
  },
  {
    title: "Départ précipité de locataire",
    text: "Un locataire part en laissant ses affaires. Remise en état rapide de l'appartement pour le remettre en location.",
  },
  {
    title: "Préparation d'assemblée générale",
    text: "Nettoyage des parties communes avant une AG pour présenter la copropriété sous son meilleur jour.",
  },
  {
    title: "Travaux en copropriété",
    text: "Débarras nécessaire avant des travaux de rénovation dans les parties communes ou privatives.",
  },
];

export default function AdministrateursImmeubles() {
  return (
    <>
      <SectorHero
        crumb="Administrateurs d'immeubles"
        kicker="Copropriétés"
        title="Débarras pour administrateurs d'immeubles"
        text="Ò Débarras accompagne les syndics et administrateurs de biens dans la gestion des débarras en copropriété avec réactivité et professionnalisme."
        image="/v/cave-apres.webp"
        imageAlt="Cave voûtée en pierre entièrement vidée et balayée par Ò Débarras"
        aside={<HeroPoints title="Pour les syndics" points={advantages.map((a) => a.title)} />}
      />

      <Section>
        <SectorIntro
          index="01"
          kicker="Votre partenaire"
          title="Un partenaire pour la gestion de vos copropriétés"
          lead={fr(
            "Les administrateurs de biens et syndics de copropriété font face à des besoins récurrents en matière de débarras : parties communes encombrées, caves et greniers à vider, appartements à remettre en état entre deux locataires.",
          )}
          paragraphs={[
            fr(
              "Ò Débarras propose un service adapté aux contraintes de la gestion immobilière : réactivité, flexibilité horaire, respect des résidents, et tarifs compétitifs pour les interventions régulières.",
            ),
            <>
              Nous intervenons dans toute la <strong className="font-semibold text-[var(--v-ink)]">Corse</strong> sur tous types de copropriétés, du petit
              immeuble résidentiel aux grandes résidences.
            </>,
          ]}
        />
      </Section>

      <Section tone="alt">
        <SectionHeading
          index="02"
          kicker="Nos services dédiés"
          title="Des prestations complètes pour vos immeubles"
          text="Des parties communes aux logements, ponctuellement ou selon un calendrier fixé avec vous."
        />
        <div className="mt-14">
          <ServiceRows items={services} />
        </div>
      </Section>

      <Section>
        <ChantierProof
          avant="/v/grenier-equipe-avant.webp"
          apres="/v/grenier-equipe-apres.webp"
          alt="Grenier sous toiture vidé par l'équipe Ò Débarras"
          title="Un grenier rendu à son volume"
          text="Tout a été trié et évacué, les lieux sont rendus propres : le résultat que nous visons dans chaque cave et chaque grenier."
        />
      </Section>

      <Section tone="alt">
        <SectionHeading index="03" kicker="Pourquoi nous choisir" title={fr("Pensé pour la gestion d'immeubles")} />
        <div className="mt-14">
          <ValueGrid items={advantages} tone="alt" />
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              index="04"
              kicker="Situations courantes"
              title="Les demandes que nous traitons le plus souvent"
              text="Quelle que soit la situation, nous intervenons vite et laissons les lieux propres."
            />
          </div>
          <NumberedList items={situations} />
        </div>
      </Section>

      <OtherSectors current="/secteurs/administrateurs-immeubles" />
      <CtaBand title={fr("Une copropriété à débarrasser ?")} text={fr("Intervention ponctuelle ou passages réguliers : parlons de vos immeubles. Devis gratuit et sans engagement.")} />
    </>
  );
}
