import { Metadata } from "next";
import { getSiteData } from "@/lib/v/data";
import { CtaBand } from "@/components/site/chrome";
import { LegalFacts, LegalPage, type LegalSection } from "@/components/site/legal/legal-page";

export const metadata: Metadata = {
  title: "Mentions Légales | Ò Débarras",
  description:
    "Mentions légales du site Ò Débarras, entreprise spécialisée dans le débarras en Corse. Informations légales sur l'éditeur, l'hébergeur et les droits de propriété intellectuelle.",
  openGraph: {
    title: "Mentions Légales | Ò Débarras",
    description:
      "Informations légales du site Ò Débarras, spécialiste du débarras en Corse.",
    url: "https://www.odebarras-corse.fr/mentions-legales",
    siteName: "Ò Débarras",
    locale: "fr_FR",
    type: "website",
  },
};

export default async function MentionsLegalesPage() {
  const site = await getSiteData();
  const contacts = (
    <ul>
      <li>
        Par email : <a href={`mailto:${site.email}`}>{site.email}</a>
      </li>
      <li>
        Par téléphone : <a href={site.phoneHref}>{site.phone}</a>
      </li>
    </ul>
  );

  const sections: LegalSection[] = [
    {
      id: "editeur",
      title: "Éditeur du site",
      body: (
        <>
          <p>
            Le site <strong>www.odebarras-corse.fr</strong> est édité par :
          </p>
          <LegalFacts
            rows={[
              ["Raison sociale", "Ò Débarras (CAPURAN KEVIN)"],
              ["Forme juridique", "Entrepreneur individuel"],
              ["SIREN", <span key="siren" className="num">892&nbsp;485&nbsp;087</span>],
              ["SIRET (siège)", <span key="siret" className="num">892&nbsp;485&nbsp;087&nbsp;00019</span>],
              ["Numéro de TVA", <span key="tva" className="num">FR66892485087</span>],
              ["Code NAF/APE", "38.32Z (Récupération de déchets triés)"],
              ["RCS", "892 485 087 R.C.S. Bastia"],
              ["Adresse", "Les Jadins de Ville, Ville-di-Pietrabugno, 20200 Bastia, France"],
              [
                "Email",
                <a key="email" href={`mailto:${site.email}`}>
                  {site.email}
                </a>,
              ],
              [
                "Téléphone",
                <a key="tel" href={site.phoneHref}>
                  {site.phone}
                </a>,
              ],
            ]}
          />
          <p>
            <strong>Directeur de la publication :</strong> CAPURAN Kevin, dirigeant de Ò Débarras
          </p>
          <p>
            <strong>Activité principale :</strong> Débarras d&apos;encombrants et recyclage (vide maison, etc.)
          </p>
        </>
      ),
    },
    {
      id: "hebergement",
      title: "Hébergement du site",
      body: (
        <>
          <p>
            Le site <strong>www.odebarras-corse.fr</strong> est hébergé par :
          </p>
          <LegalFacts
            rows={[
              ["Hébergeur", "Vercel Inc."],
              ["Adresse", "440 N Barranca Ave #4133, Covina, CA 91723, États-Unis"],
              [
                "Site web",
                <a key="vercel" href="https://vercel.com" target="_blank" rel="noopener noreferrer">
                  www.vercel.com
                </a>,
              ],
            ]}
          />
        </>
      ),
    },
    {
      id: "propriete-intellectuelle",
      title: "Propriété intellectuelle",
      body: (
        <>
          <p>
            L&apos;ensemble du contenu du site <strong>www.odebarras-corse.fr</strong> (structure, textes, logos, images, vidéos, etc.) est la propriété
            exclusive de Ò Débarras, sauf mentions particulières.
          </p>
          <p>
            Toute reproduction, distribution, modification, adaptation, retransmission ou publication, même partielle, de ces différents éléments est
            strictement interdite sans l&apos;accord exprès par écrit de Ò Débarras. Cette représentation ou reproduction, par quelque procédé que ce
            soit, constitue une contrefaçon sanctionnée par les articles L.&nbsp;335-2 et suivants du Code de la propriété intellectuelle.
          </p>
          <p>
            Le non-respect de cette interdiction constitue une contrefaçon pouvant engager la responsabilité civile et pénale du contrefacteur.
          </p>
        </>
      ),
    },
    {
      id: "donnees-personnelles",
      title: "Protection des données personnelles",
      body: (
        <>
          <p>
            Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi « Informatique et Libertés » du 6 janvier 1978
            modifiée, vous disposez d&apos;un droit d&apos;accès, de rectification, de suppression et d&apos;opposition aux données personnelles vous
            concernant.
          </p>
          <p>
            Les informations recueillies via les formulaires du site sont destinées exclusivement à Ò Débarras pour le traitement de vos demandes de
            contact, de devis ou d&apos;information. Vos données ne sont en aucun cas transmises à des tiers sans votre consentement.
          </p>
          <p>Pour exercer vos droits, vous pouvez nous contacter :</p>
          {contacts}
        </>
      ),
    },
    {
      id: "cookies",
      title: "Cookies",
      body: (
        <>
          <p>
            Le site <strong>www.odebarras-corse.fr</strong> peut utiliser des cookies pour améliorer l&apos;expérience utilisateur et réaliser des
            statistiques de visite. Les cookies sont de petits fichiers textes stockés sur votre appareil lors de votre navigation.
          </p>
          <p>
            Vous pouvez à tout moment désactiver les cookies dans les paramètres de votre navigateur. Cependant, cela peut affecter certaines
            fonctionnalités du site.
          </p>
          <p>
            Pour plus d&apos;informations sur les cookies et leur gestion, consultez le site de la CNIL :{" "}
            <a href="https://www.cnil.fr/fr/cookies-les-outils-pour-les-maitriser" target="_blank" rel="noopener noreferrer">
              www.cnil.fr
            </a>
          </p>
        </>
      ),
    },
    {
      id: "responsabilite",
      title: "Responsabilité",
      body: (
        <>
          <p>
            Ò Débarras s&apos;efforce d&apos;assurer l&apos;exactitude et la mise à jour des informations diffusées sur ce site, dont elle se réserve le
            droit de corriger, à tout moment et sans préavis, le contenu.
          </p>
          <p>
            Toutefois, Ò Débarras ne peut garantir l&apos;exactitude, l&apos;exhaustivité ou l&apos;actualité des informations mises à disposition sur ce
            site.
          </p>
          <p>
            En conséquence, Ò Débarras décline toute responsabilité pour toute imprécision, inexactitude ou omission portant sur des informations
            disponibles sur le site, ainsi que pour tout dommage résultant d&apos;une intrusion frauduleuse d&apos;un tiers ayant entraîné une
            modification des informations mises à disposition sur le site.
          </p>
        </>
      ),
    },
    {
      id: "liens",
      title: "Liens hypertextes",
      body: (
        <>
          <p>
            Le site <strong>www.odebarras-corse.fr</strong> peut contenir des liens vers d&apos;autres sites internet. Ò Débarras n&apos;exerce aucun
            contrôle sur ces sites et décline toute responsabilité quant à leur contenu ou à leur politique de confidentialité.
          </p>
          <p>
            La création de liens hypertextes vers le site <strong>www.odebarras-corse.fr</strong> nécessite l&apos;autorisation préalable de Ò Débarras.
            Pour toute demande, veuillez nous contacter à l&apos;adresse <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </>
      ),
    },
    {
      id: "droit-applicable",
      title: "Droit applicable et juridiction compétente",
      body: (
        <p>
          Les présentes mentions légales sont régies par le droit français. En cas de litige et à défaut d&apos;accord amiable, le litige sera porté
          devant les tribunaux français selon les règles de compétence en vigueur.
        </p>
      ),
    },
    {
      id: "credits",
      title: "Crédits et réalisation",
      body: (
        <>
          <p>
            Le site <strong>www.odebarras-corse.fr</strong> a été conçu et développé par{" "}
            <a href="https://antocrea.dev" target="_blank" rel="noopener noreferrer">
              Antò Creative Developer - Anthony Menghi - antocreadev - antocrea.dev
            </a>
            .
          </p>
          <p>Technologies utilisées : Next.js, React, TypeScript, Tailwind CSS.</p>
        </>
      ),
    },
    {
      id: "contact",
      title: "Contact",
      body: (
        <>
          <p>Pour toute question concernant les mentions légales ou le site en général, vous pouvez nous contacter :</p>
          {contacts}
          <p className="mt-6">
            <em>Dernière mise à jour : 24 novembre 2025</em>
          </p>
        </>
      ),
    },
  ];

  return (
    <>
      <LegalPage
        title="Mentions légales"
        intro="Informations légales du site Ò Débarras, spécialiste du débarras en Corse."
        updated="24 novembre 2025"
        breadcrumb="Mentions légales"
        related={{ label: "Conditions générales d'utilisation", href: "/cgu" }}
        sections={sections}
      />
      <CtaBand />
    </>
  );
}
