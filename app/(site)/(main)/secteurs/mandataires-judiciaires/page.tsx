import { Clock, FileText, Lock, Scale, Shield } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/site/chrome";
import { Reveal, Section, SectionHeading } from "@/components/site/ui";
import {
  HeroPoints,
  NumberedList,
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
  title:
    "Débarras pour Mandataires Judiciaires en Corse | Saisies & Procédures | Ò Débarras",
  description:
    "Service de débarras pour mandataires judiciaires en Corse. Biens saisis, expulsions, inventaires détaillés, destruction sécurisée. Confidentialité et documentation rigoureuse.",
  keywords: [
    "débarras mandataires judiciaires Corse",
    "débarras biens saisis",
    "expulsion débarras Corse",
    "inventaire judiciaire",
    "sécurisation lieux après débarras",
    "destruction documents confidentiels",
    "procédures judiciaires débarras",
    "saisie immobilière débarras",
  ],
  openGraph: {
    title: "Débarras pour Mandataires Judiciaires | Ò Débarras",
    description:
      "Partenaire des mandataires judiciaires en Corse pour débarras de biens saisis et procédures légales.",
    type: "website",
  },
  alternates: {
    canonical: "/secteurs/mandataires-judiciaires",
  },
};

const services = [
  {
    title: "Débarras de biens saisis",
    text: "Évacuation complète de biens immobiliers saisis dans le cadre de procédures judiciaires (saisies immobilières, expulsions).",
  },
  {
    title: "Inventaires détaillés",
    text: "Établissement d'inventaires précis et documentés (photos, descriptions) pour les besoins de la justice.",
  },
  {
    title: "Mise en sécurité",
    text: "Sécurisation des lieux après débarras pour éviter les squats et dégradations en attente de vente ou de restitution.",
  },
  {
    title: "Destruction sécurisée",
    text: "Destruction confidentielle de documents sensibles avec certificat de destruction conforme aux normes légales.",
  },
];

const advantages = [
  { icon: <Scale />, title: "Connaissance juridique", text: "Compréhension des procédures judiciaires et respect strict des cadres légaux." },
  { icon: <FileText />, title: "Documentation rigoureuse", text: "Inventaires détaillés, photos horodatées, certificats pour vos dossiers judiciaires." },
  { icon: <Lock />, title: "Confidentialité absolue", text: "Discrétion totale sur les situations et respect du secret professionnel." },
  { icon: <Shield />, title: "Assurances adaptées", text: "Couverture d'assurance spécifique pour les interventions dans un cadre judiciaire." },
];

const situations = [
  {
    title: "Saisies immobilières",
    text: "Débarras complet de biens saisis pour permettre leur mise en vente dans les meilleures conditions.",
  },
  {
    title: "Expulsions",
    text: "Évacuation des biens laissés sur place après une expulsion, avec inventaire et stockage si nécessaire.",
  },
  {
    title: "Liquidations judiciaires",
    text: "Débarras de locaux professionnels dans le cadre de liquidations, avec tri et valorisation des actifs.",
  },
  {
    title: "Tutelles et curatelles",
    text: "Accompagnement dans le débarras de logements de personnes sous protection juridique, avec respect et empathie.",
  },
  {
    title: "Successions conflictuelles",
    text: "Intervention neutre et documentée dans les successions complexes nécessitant l'intervention de la justice.",
  },
];

const steps = [
  {
    title: "Réception du mandat",
    text: "Réception de votre demande avec les documents juridiques nécessaires (ordonnance, jugement, etc.).",
  },
  {
    title: "Visite et devis",
    text: "Visite des lieux avec établissement d'un devis détaillé conforme aux procédures judiciaires.",
  },
  {
    title: "Inventaire contradictoire",
    text: "Établissement d'un inventaire détaillé avec photos horodatées, en présence d'un huissier si nécessaire.",
  },
  {
    title: "Débarras et tri",
    text: "Évacuation des biens avec tri (objets de valeur, documents, biens recyclables) et traçabilité complète.",
  },
  {
    title: "Documentation finale",
    text: "Remise de tous les documents requis : inventaires, photos, certificats, bordereaux de suivi des déchets.",
  },
];

const guarantees = [
  { icon: Clock, title: "Respect des délais", text: "Intervention dans les délais imposés par les procédures judiciaires." },
  { icon: FileText, title: "Traçabilité totale", text: "Documentation complète de chaque étape pour vos dossiers." },
  { icon: Shield, title: "Assurances complètes", text: "Couverture adaptée aux interventions judiciaires." },
];

export default function MandatairesJudiciairesPage() {
  return (
    <>
      <SectorHero
        crumb="Mandataires judiciaires"
        kicker="Justice"
        title="Débarras pour mandataires judiciaires"
        text="Ò Débarras accompagne les mandataires judiciaires dans leurs missions avec rigueur, confidentialité et respect des procédures légales."
        image="/v/pro-apres.webp"
        imageAlt="Bureau professionnel entièrement vidé par Ò Débarras, parquet dégagé"
        aside={<HeroPoints title="Nos atouts" points={advantages.map((a) => a.title)} />}
      />

      <Section>
        <SectorIntro
          index="01"
          kicker="Un partenaire de confiance"
          title="Au service des missions de justice"
          lead={fr(
            "Les mandataires judiciaires font face à des situations complexes nécessitant des interventions de débarras dans un cadre légal strict : saisies immobilières, expulsions, liquidations judiciaires, tutelles, curatelles.",
          )}
          paragraphs={[
            "Ò Débarras comprend les enjeux et contraintes de ces missions. Nous intervenons avec la rigueur et la confidentialité requises, en respectant scrupuleusement les procédures judiciaires et en fournissant toute la documentation nécessaire.",
            "Notre expérience avec les mandataires judiciaires corses nous permet d'anticiper vos besoins et de vous proposer un service adapté à chaque situation.",
          ]}
        />
      </Section>

      <Section tone="alt">
        <SectionHeading
          index="02"
          kicker="Nos services dédiés"
          title="Des prestations adaptées au cadre judiciaire"
          text={fr("Évacuation, inventaire, sécurisation et destruction de documents : chaque prestation est documentée.")}
        />
        <div className="mt-14">
          <ServiceRows items={services} />
        </div>
      </Section>

      <Section>
        <SectionHeading index="03" kicker="Nos atouts" title={fr("Rigueur, discrétion et traçabilité")} />
        <div className="mt-14">
          <ValueGrid items={advantages} />
        </div>
      </Section>

      <Section tone="alt">
        <SidePhoto src="/v/pro-avant.webp" alt="Bureau encombré de mobilier et de matériel avant débarras, dans un local professionnel" reverse landscape>
          <SectionHeading index="04" kicker="Situations d'intervention" title="Chaque procédure a ses contraintes" />
          <div className="mt-12">
            <NumberedList items={situations} />
          </div>
        </SidePhoto>
      </Section>

      <Section>
        <ProcessBlock
          index="05"
          kicker="Notre processus"
          title="Du mandat à la documentation finale"
          text="Cinq étapes, chacune tracée et remise à votre dossier."
          items={steps}
        />
      </Section>

      <section className="grain relative overflow-hidden bg-[var(--night)] py-20 sm:py-28">
        <div className="v-wrap">
          <SectionHeading index="06" kicker="Nos garanties" title="Trois engagements pour vos dossiers" />
          <ul className="mt-14 grid gap-10 border-t border-[var(--v-line)] pt-10 md:grid-cols-3 md:gap-12">
            {guarantees.map((g, i) => (
              <Reveal as="li" key={g.title} delay={i * 120}>
                <g.icon className="h-8 w-8 text-[var(--g)]" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-6 text-2xl font-extrabold tracking-[-0.02em]">{g.title}</h3>
                <p className="mt-3 leading-relaxed text-[var(--v-muted)]">{g.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <OtherSectors current="/secteurs/mandataires-judiciaires" />
      <CtaBand title={fr("Un mandat à exécuter ?")} text={fr("Transmettez-nous votre demande : visite des lieux et devis détaillé, partout en Corse.")} />
    </>
  );
}
