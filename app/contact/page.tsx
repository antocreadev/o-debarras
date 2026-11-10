import type { Metadata } from "next";
import Link from "next/link";
import { Facebook, Instagram, Star } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageHero, Section, Rows } from "@/components/page/blocks";
import { site } from "@/lib/site";
import { StructuredDataComponent } from "@/components/structured-data-component";
import {
  generateBreadcrumbSchema,
  generateContactPageSchema,
} from "@/lib/seo-utils";

export const metadata: Metadata = {
  title: "Contact Ò Débarras Corse | Devis Gratuit 07 84 71 73 01",
  description:
    "Contactez Ò Débarras pour un devis gratuit. Tél: 07 84 71 73 01 - Email: odebarras2b@gmail.com. Intervention rapide Corse. Lun-Sam 8h-19h.",
  keywords: [
    "contact débarras Corse",
    "devis gratuit débarras",
    "téléphone débarras Corse",
    "07 84 71 73 01",
    "email débarras Corse",
    "intervention rapide Corse",
    "contact débarras Ajaccio",
    "contact débarras Bastia",
    "urgence débarras Corse",
  ],
  authors: [{ name: "Ò Débarras" }],
  creator: "Ò Débarras",
  publisher: "Ò Débarras",
  openGraph: {
    title: "Contact Ò Débarras Corse | Devis Gratuit",
    description:
      "Contactez-nous pour un devis gratuit. Disponible 6j/7. Intervention rapide dans toute la Corse.",
    url: "https://www.odebarras-corse.fr/contact",
    siteName: "Ò Débarras",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ò Débarras - Contact débarras en Corse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Ò Débarras Corse | Devis Gratuit",
    description:
      "Contactez-nous pour un devis gratuit. Intervention rapide dans toute la Corse.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "/contact",
  },
};

const reseaux = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/people/%C3%B2-d%C3%A9barras/61580426932164/",
    text: "Suivez nos interventions et actualités",
    Icon: Facebook,
  },
  {
    name: "Instagram",
    href: site.instagram,
    text: "Découvrez nos réalisations en images",
    Icon: Instagram,
  },
  {
    name: "Avis Google",
    href: site.googleReviews,
    text: "Lisez les avis de nos clients",
    Icon: Star,
  },
];

export default function ContactPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Accueil", url: "/" },
    { name: "Contact", url: "/contact" },
  ]);

  const contactPageSchema = generateContactPageSchema();

  const link = "font-semibold underline decoration-maquis-300 underline-offset-4 hover:decoration-signal";

  return (
    <>
      <StructuredDataComponent data={[breadcrumbSchema, contactPageSchema]} />
      <Navigation />
      <main id="contenu">
        <PageHero
          crumbs={[
            { name: "Accueil", href: "/" },
            { name: "Contact", href: "/contact" },
          ]}
          title="Contactez-nous"
          lead="Besoin d'un devis gratuit ou d'informations ? Contactez-nous par téléphone, email ou sur les réseaux sociaux."
          actions={false}
        >
          <div className="mt-10 flex flex-col items-start gap-6">
            <a
              href={site.phoneHref}
              className="plaque inline-flex flex-col whitespace-nowrap px-[0.6em] py-[0.3em] text-[clamp(2rem,4.6vw,3.6rem)] transition-transform hover:-translate-y-1"
            >
              <span className="plaque-nom tabular-nums tracking-[0.03em]">{site.phoneDisplay}</span>
              <span className="plaque-sous mt-1 text-[0.24em] italic">Appeler maintenant</span>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="text-[1.25rem] font-semibold underline decoration-plaque/40 underline-offset-[6px] transition-colors hover:decoration-plaque"
            >
              {site.email}
            </a>
          </div>
        </PageHero>

        <Section
          layout="split"
          title="Nous joindre"
          lead="Plusieurs moyens de nous joindre, pour un devis gratuit et sans engagement."
        >
          <Rows
            items={[
              {
                title: "Téléphone",
                text: (
                  <a href={site.phoneHref} className={link}>
                    +33 7 84 71 73 01
                  </a>
                ),
              },
              {
                title: "Email",
                text: (
                  <a href={`mailto:${site.email}`} className={link}>
                    {site.email}
                  </a>
                ),
              },
              {
                title: "Zone d'intervention",
                text: (
                  <>
                    Toute la Corse.{" "}
                    <Link href="/zones" className={link}>
                      Voir les communes desservies
                    </Link>
                  </>
                ),
              },
              {
                title: "Horaires",
                text: (
                  <>
                    <p>Lun-Sam : 8h-19h</p>
                    <p>Dim : Sur rendez-vous</p>
                  </>
                ),
              },
            ]}
          />
        </Section>

        <Section
          tone="plaque"
          layout="split"
          title="Intervention rapide"
          lead="Besoin d'une intervention urgente ? Nous pouvons intervenir sous 48h dans toute la Corse."
        >
          <Rows
            items={[
              {
                title: "Devis gratuit",
                text: "Gratuit et sans engagement. Décrivez-nous les lieux, envoyez quelques photos si vous pouvez.",
              },
              {
                title: "Intervention rapide",
                text: "Sous 48h, partout en Corse.",
              },
              {
                title: "Service professionnel",
                text: "Tri, évacuation et lieux rendus propres, sans que vous ayez à porter quoi que ce soit.",
              },
            ]}
          />
        </Section>

        <Section
          layout="split"
          title="Suivez-nous sur les réseaux sociaux"
          lead="Restez informé de nos actualités et réalisations."
        >
          <ul className="border-t border-maquis-200">
            {reseaux.map(({ name, href, text, Icon }) => (
              <li key={name} className="border-b border-maquis-200">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-5 py-6"
                >
                  <Icon className="h-6 w-6 shrink-0 text-maquis-700" aria-hidden />
                  <span>
                    <span className="block font-display text-[1.55rem] font-bold leading-tight group-hover:underline group-hover:decoration-signal group-hover:decoration-2 group-hover:underline-offset-4">
                      {name}
                    </span>
                    <span className="block text-maquis-700">{text}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>
      <Footer />
    </>
  );
}
