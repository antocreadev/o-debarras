import { Clock, CloudLightning, Droplets, FileCheck, Flame, Phone, Shield, ShieldAlert, Users, Zap } from "lucide-react";
import type { Metadata } from "next";
import { getSiteData } from "@/lib/v/data";
import { CtaBand } from "@/components/site/chrome";
import { Section, SectionHeading } from "@/components/site/ui";
import { ChantierProof, Note, OtherSectors, ProcessBlock, SectorHero, SectorIntro, ServiceRows, ValueGrid, fr } from "@/components/site/secteurs/sector";

export const metadata: Metadata = {
  title:
    "Débarras Sinistres & Assurances en Corse | Incendie, Dégât des Eaux | Ò Débarras",
  description:
    "Intervention d'urgence pour sinistres en Corse. Débarras après incendie, dégât des eaux, catastrophes naturelles. Disponible 7j/7. Documentation complète pour assurances.",
  keywords: [
    "débarras sinistre Corse",
    "débarras après incendie",
    "dégât des eaux débarras",
    "catastrophe naturelle débarras",
    "urgence sinistre Corse",
    "expertise assurance débarras",
    "documentation sinistre",
    "squat dégradation débarras",
  ],
  openGraph: {
    title: "Débarras Sinistres & Assurances | Ò Débarras",
    description:
      "Intervention d'urgence 7j/7 pour sinistres en Corse. Documentation complète pour assureurs.",
    type: "website",
  },
  alternates: {
    canonical: "/secteurs/sinistres-assurances",
  },
};

const situations = [
  {
    icon: <Flame />,
    title: "Incendie",
    text: "Débarras après incendie avec évacuation des biens endommagés, nettoyage des résidus et préparation pour les travaux de rénovation.",
  },
  {
    icon: <Droplets />,
    title: "Dégât des eaux",
    text: "Intervention rapide pour évacuer les biens détériorés par l'eau et prévenir les dommages supplémentaires (moisissures, etc.).",
  },
  {
    icon: <CloudLightning />,
    title: "Catastrophes naturelles",
    text: "Débarras suite à inondations, tempêtes ou autres événements climatiques avec gestion des débris et matériaux endommagés.",
  },
  {
    icon: <ShieldAlert />,
    title: "Squats et dégradations",
    text: "Remise en état de biens occupés illégalement ou vandalisés, avec évacuation complète et nettoyage approfondi.",
  },
];

const advantages = [
  { icon: <Zap />, title: "Intervention d'urgence", text: "Disponibilité 7j/7 pour les situations urgentes. Intervention possible sous 24 h." },
  { icon: <FileCheck />, title: "Documentation complète", text: "Photos avant/après, inventaires détaillés, certificats pour vos dossiers d'assurance et expertises." },
  { icon: <Users />, title: "Coordination avec les experts", text: "Habitude de travailler avec les experts d'assurance et les professionnels du bâtiment." },
  { icon: <Shield />, title: "Assurance décennale", text: "Couverture complète pour intervenir en toute sécurité sur les sinistres." },
];

export default async function SinistresAssurancesPage() {
  const site = await getSiteData();
  const steps = [
    {
      title: "Appeler maintenant",
      text: (
        <>
          Contactez-nous 24&nbsp;h/24 au{" "}
          <a href={site.phoneHref} className="num font-semibold text-[var(--g)] hover:text-[#ebc06a]">
            {site.phone}
          </a>
          . Nous évaluons la situation et planifions une intervention rapide.
        </>
      ),
    },
    { title: "État des lieux", text: "Documentation photographique complète et inventaire détaillé pour votre dossier d'assurance." },
    { title: "Débarras sécurisé", text: "Évacuation des biens endommagés avec tri (récupérable/non récupérable) et mise en sécurité des lieux." },
    { title: "Documentation finale", text: "Remise de tous les documents nécessaires pour votre assurance : photos, inventaires, certificats." },
  ];

  return (
    <>
      <SectorHero
        crumb="Sinistres & assurances"
        kicker="Sinistres"
        title="Débarras après sinistre et assurances"
        text="Face à un sinistre, chaque minute compte. Ò Débarras intervient rapidement pour débarrasser et sécuriser vos biens, en coordination avec votre assurance."
        image="/v/equipe-toit.webp"
        imageAlt="Membres de l'équipe Ò Débarras en combinaison de protection sur un toit à Bastia"
        aside={
          <div className="hidden rounded-[20px] border border-[var(--g)]/35 bg-[#0b110d]/60 p-8 backdrop-blur-md lg:block">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--g)]">
              <span className="pulse h-2 w-2 rounded-full bg-[var(--g)]" aria-hidden />
              Urgence
            </p>
            <p className="num display mt-5 text-[3.6rem] text-white">
              24&nbsp;h/24
              <span className="block text-[var(--g)]">7j/7</span>
            </p>
            <p className="mt-4 leading-relaxed text-white/75">Intervention d&apos;urgence partout en Corse.</p>
            <a href={site.phoneHref} className="num mt-6 inline-flex items-center gap-2.5 text-xl font-bold text-white hover:text-[var(--g)]">
              <Phone className="h-5 w-5 text-[var(--g)]" aria-hidden /> {site.phone}
            </a>
          </div>
        }
      />

      <Section>
        <SectorIntro
          index="01"
          kicker="En situation de crise"
          title="Votre partenaire quand tout doit aller vite"
          lead={fr(
            "Un sinistre (incendie, dégât des eaux, catastrophe naturelle) est toujours un moment difficile. Au-delà du choc émotionnel, il faut agir vite pour limiter les dégâts, sécuriser les lieux et entamer les démarches avec votre assurance.",
          )}
          paragraphs={[
            "Ò Débarras est votre allié dans ces moments critiques. Nous intervenons rapidement pour débarrasser les biens endommagés, documenter l'état des lieux pour votre assurance, et préparer le terrain pour la remise en état.",
          ]}
        >
          <Note icon={<Clock />}>Intervention d&apos;urgence disponible 24&nbsp;h/24 et 7j/7 partout en Corse</Note>
        </SectorIntro>
      </Section>

      <Section tone="alt">
        <SectionHeading
          index="02"
          kicker="Situations d'intervention"
          title="Tous les sinistres qui demandent un débarras"
          text="Nous intervenons sur tous types de sinistres nécessitant un débarras professionnel."
        />
        <div className="mt-14">
          <ServiceRows items={situations} />
        </div>
      </Section>

      <Section>
        <ChantierProof slug="pietranera" />
      </Section>

      <Section tone="alt">
        <SectionHeading index="03" kicker="Nos atouts" title={fr("Réactifs sur place, précis pour l'assureur")} />
        <div className="mt-14">
          <ValueGrid items={advantages} tone="alt" />
        </div>
      </Section>

      <Section>
        <ProcessBlock
          index="04"
          kicker="Notre processus"
          title="Quatre étapes, de l'appel au dossier d'assurance"
          text="Chaque étape est documentée pour votre dossier d'assurance et l'expertise."
          items={steps}
        />
      </Section>

      <OtherSectors current="/secteurs/sinistres-assurances" />
      <CtaBand title={fr("Un sinistre à gérer ?")} text={fr("Appelez-nous : nous évaluons la situation et planifions une intervention rapide, partout en Corse.")} />
    </>
  );
}
