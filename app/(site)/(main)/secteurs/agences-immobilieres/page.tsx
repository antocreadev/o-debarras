import { Clock, Sparkles, TrendingUp, Users } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/site/chrome";
import { Reveal, Section, SectionHeading } from "@/components/site/ui";
import { ChantierProof, NumberedList, OtherSectors, SectorHero, SectorIntro, ServiceRows, SidePhoto, ValueGrid, fr } from "@/components/site/secteurs/sector";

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
    canonical: "/secteurs/agences-immobilieres",
  },
};

const services = [
  {
    title: "Débarras avant vente",
    text: "Préparation optimale des biens pour la vente : débarras complet, nettoyage approfondi pour valoriser le bien.",
  },
  {
    title: "Débarras avant location",
    text: "Remise en état rapide des logements entre deux locataires pour minimiser la vacance locative.",
  },
  {
    title: "Débarras d'urgence",
    text: "Intervention rapide en cas de départ précipité de locataire ou de découverte d'un logement insalubre.",
  },
  {
    title: "Home staging",
    text: "Débarras sélectif et réorganisation pour mettre en valeur le bien lors des visites (en partenariat).",
  },
];

const advantages = [
  { icon: <Clock />, title: "Réactivité", text: "Intervention sous 48 h pour ne pas retarder vos ventes ou locations." },
  { icon: <Sparkles />, title: "Valorisation", text: "Nettoyage professionnel pour présenter le bien sous son meilleur jour." },
  { icon: <TrendingUp />, title: "Tarifs professionnels", text: "Tarifs préférentiels pour les agences avec volume d'interventions régulier." },
  { icon: <Users />, title: "Partenariat durable", text: "Relation de confiance sur le long terme avec un interlocuteur dédié." },
];

const benefits = [
  {
    title: "Vente plus rapide",
    text: "Un bien vide et propre se vend en moyenne 30 % plus vite qu'un bien encombré ou mal entretenu.",
  },
  {
    title: "Meilleur prix de vente",
    text: "La présentation optimale du bien permet de justifier un prix de vente plus élevé et de réduire les négociations.",
  },
  {
    title: "Réduction de la vacance locative",
    text: "Remise en état rapide entre deux locataires pour minimiser les périodes sans revenus locatifs.",
  },
  {
    title: "Gain de temps",
    text: "Vous vous concentrez sur votre cœur de métier pendant que nous gérons le débarras et la remise en état.",
  },
];

/** Encadré de l'ouverture : le délai d'intervention annoncé. */
function HeroDelay() {
  return (
    <div className="hidden rounded-[20px] border border-white/15 bg-[#0b110d]/55 p-8 backdrop-blur-md lg:block">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--g)]">Réactivité</p>
      <p className="num display mt-5 text-[5rem] text-white">
        48<span className="text-[var(--g)]">&nbsp;h</span>
      </p>
      <p className="mt-3 max-w-[16rem] leading-relaxed text-white/75">Intervention sous 48&nbsp;h pour ne pas retarder vos ventes ou locations.</p>
    </div>
  );
}

export default function AgencesImmobilieresPage() {
  return (
    <>
      <SectorHero
        crumb="Agences immobilières"
        kicker="Immobilier"
        title="Débarras pour agences immobilières"
        text="Ò Débarras est le partenaire des agences immobilières corses pour préparer rapidement et efficacement les biens à la vente ou à la location."
        image="/v/palombaggia-apres.webp"
        imageAlt="Maison vidée et lumineuse avec vue sur la mer à Palombaggia, prête pour les visites"
        aside={<HeroDelay />}
      />

      <Section>
        <SectorIntro
          index="01"
          kicker="Votre partenaire"
          title="Valoriser vos biens, sans perdre de temps"
          lead={fr(
            "Dans le secteur immobilier, le temps c'est de l'argent. Un bien encombré ou mal présenté se vend moins vite et moins cher. Un logement qui reste vide entre deux locataires représente une perte de revenus.",
          )}
          paragraphs={[
            "Ò Débarras comprend ces enjeux et propose aux agences immobilières corses un service de débarras rapide, efficace et professionnel pour optimiser la mise en vente ou en location de leurs biens.",
          ]}
        >
          <Reveal delay={260} className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--v-muted)]">Tous types de biens, partout en Corse</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {["Appartements", "Maisons", "Locaux commerciaux", "Caves", "Greniers", "Garages"].map((b) => (
                <li key={b} className="rounded-full border border-[var(--v-line)] px-4 py-2 text-[0.95rem] font-medium">
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>
        </SectorIntro>
      </Section>

      <Section tone="alt">
        <SectionHeading
          index="02"
          kicker="Nos services dédiés"
          title="Des solutions complètes pour préparer vos biens"
          text={fr("Avant une vente, entre deux locations ou dans l'urgence : une équipe pour chaque situation.")}
        />
        <div className="mt-14">
          <ServiceRows items={services} />
        </div>
      </Section>

      <Section>
        <ChantierProof slug="meria" reverse />
      </Section>

      <Section tone="alt">
        <SectionHeading index="03" kicker="Pourquoi nous choisir" title={fr("Un prestataire au rythme de votre agence")} />
        <div className="mt-14">
          <ValueGrid items={advantages} tone="alt" />
        </div>
      </Section>

      <Section>
        <SidePhoto src="/v/adamu-apres.webp" alt="Appartement vide aux tomettes rouges, débarrassé et prêt à être loué">
          <SectionHeading index="04" kicker="Les bénéfices" title="Ce que votre agence y gagne" />
          <div className="mt-12">
            <NumberedList items={benefits} />
          </div>
        </SidePhoto>
      </Section>

      <OtherSectors current="/secteurs/agences-immobilieres" />
      <CtaBand title={fr("Un bien à préparer ?")} text={fr("Décrivez-nous le bien et vos délais : nous vous envoyons un devis gratuit et organisons l'intervention partout en Corse.")} />
    </>
  );
}
