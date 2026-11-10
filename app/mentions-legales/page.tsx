import { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageHero, Section, Prose } from "@/components/page/blocks";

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

export default function MentionsLegalesPage() {
  return (
    <>
      <Navigation />
      <main id="contenu">
        <PageHero
          crumbs={[
            { name: "Accueil", href: "/" },
            { name: "Mentions légales", href: "/mentions-legales" },
          ]}
          title="Mentions légales"
          actions={false}
        />
        <Section className="pt-6 lg:pt-8">
          <Prose>
            <section>
              <h2>
                1. Éditeur du site
              </h2>
              <p>
                Le site <strong>www.odebarras-corse.fr</strong> est édité par :
              </p>
              <ul className="list-none! pl-0!">
                <li>
                  <strong>Raison sociale :</strong> Ò Débarras (CAPURAN KEVIN)
                </li>
                <li>
                  <strong>Forme juridique :</strong> Entrepreneur individuel
                </li>
                <li>
                  <strong>SIREN :</strong> 892 485 087
                </li>
                <li>
                  <strong>SIRET (siège) :</strong> 892 485 087 00019
                </li>
                <li>
                  <strong>Numéro de TVA :</strong> FR66892485087
                </li>
                <li>
                  <strong>Code NAF/APE :</strong> 38.32Z (Récupération de
                  déchets triés)
                </li>
                <li>
                  <strong>RCS :</strong> 892 485 087 R.C.S. Bastia
                </li>
                <li>
                  <strong>Adresse :</strong> Les Jadins de Ville,
                  Ville-di-Pietrabugno, 20200 Bastia, France
                </li>
                <li>
                  <strong>Email :</strong>{" "}
                  <a
                    href="mailto:odebarras2b@gmail.com"
                  >
                    odebarras2b@gmail.com
                  </a>
                </li>
                <li>
                  <strong>Téléphone :</strong>{" "}
                  <a
                    href="tel:+33784717301"
                  >
                    +33 7 84 71 73 01
                  </a>
                </li>
              </ul>
              <p>
                <strong>Directeur de la publication :</strong> CAPURAN Kevin,
                dirigeant de Ò Débarras
              </p>
              <p>
                <strong>Activité principale :</strong> Débarras d'encombrants et
                recyclage (vide maison, etc.)
              </p>
            </section>

            <section>
              <h2>
                2. Hébergement du site
              </h2>
              <p>
                Le site <strong>www.odebarras-corse.fr</strong> est hébergé par
                :
              </p>
              <ul className="list-none! pl-0!">
                <li>
                  <strong>Hébergeur :</strong> Vercel Inc.
                </li>
                <li>
                  <strong>Adresse :</strong> 440 N Barranca Ave #4133, Covina,
                  CA 91723, États-Unis
                </li>
                <li>
                  <strong>Site web :</strong>{" "}
                  <a
                    href="https://vercel.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    www.vercel.com
                  </a>
                </li>
              </ul>
            </section>

            <section>
              <h2>
                3. Propriété intellectuelle
              </h2>
              <p>
                L'ensemble du contenu du site{" "}
                <strong>www.odebarras-corse.fr</strong> (structure, textes,
                logos, images, vidéos, etc.) est la propriété exclusive de Ò
                Debarras, sauf mentions particulières.
              </p>
              <p>
                Toute reproduction, distribution, modification, adaptation,
                retransmission ou publication, même partielle, de ces différents
                éléments est strictement interdite sans l'accord exprès par
                écrit de Ò Débarras. Cette représentation ou reproduction, par
                quelque procédé que ce soit, constitue une contrefaçon
                sanctionnée par les articles L.335-2 et suivants du Code de la
                propriété intellectuelle.
              </p>
              <p>
                Le non-respect de cette interdiction constitue une contrefaçon
                pouvant engager la responsabilité civile et pénale du
                contrefacteur.
              </p>
            </section>

            <section>
              <h2>
                4. Protection des données personnelles
              </h2>
              <p>
                Conformément au Règlement Général sur la Protection des Données
                (RGPD) et à la loi "Informatique et Libertés" du 6 janvier 1978
                modifiée, vous disposez d'un droit d'accès, de rectification, de
                suppression et d'opposition aux données personnelles vous
                concernant.
              </p>
              <p>
                Les informations recueillies via les formulaires du site sont
                destinées exclusivement à Ò Débarras pour le traitement de vos
                demandes de contact, de devis ou d'information. Vos données ne
                sont en aucun cas transmises à des tiers sans votre
                consentement.
              </p>
              <p>
                Pour exercer vos droits, vous pouvez nous contacter :
              </p>
              <ul>
                <li>
                  Par email :{" "}
                  <a
                    href="mailto:odebarras2b@gmail.com"
                  >
                    odebarras2b@gmail.com
                  </a>
                </li>
                <li>
                  Par téléphone :{" "}
                  <a
                    href="tel:+33784717301"
                  >
                    +33 7 84 71 73 01
                  </a>
                </li>
              </ul>
            </section>

            <section>
              <h2>5. Cookies</h2>
              <p>
                Le site <strong>www.odebarras-corse.fr</strong> peut utiliser
                des cookies pour améliorer l'expérience utilisateur et réaliser
                des statistiques de visite. Les cookies sont de petits fichiers
                textes stockés sur votre appareil lors de votre navigation.
              </p>
              <p>
                Vous pouvez à tout moment désactiver les cookies dans les
                paramètres de votre navigateur. Cependant, cela peut affecter
                certaines fonctionnalités du site.
              </p>
              <p>
                Pour plus d'informations sur les cookies et leur gestion,
                consultez le site de la CNIL :{" "}
                <a
                  href="https://www.cnil.fr/fr/cookies-les-outils-pour-les-maitriser"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  www.cnil.fr
                </a>
              </p>
            </section>

            <section>
              <h2>
                6. Responsabilité
              </h2>
              <p>
                Ò Débarras s'efforce d'assurer l'exactitude et la mise à jour
                des informations diffusées sur ce site, dont elle se réserve le
                droit de corriger, à tout moment et sans préavis, le contenu.
              </p>
              <p>
                Toutefois, Ò Débarras ne peut garantir l'exactitude,
                l'exhaustivité ou l'actualité des informations mises à
                disposition sur ce site.
              </p>
              <p>
                En conséquence, Ò Débarras décline toute responsabilité pour
                toute imprécision, inexactitude ou omission portant sur des
                informations disponibles sur le site, ainsi que pour tout
                dommage résultant d'une intrusion frauduleuse d'un tiers ayant
                entraîné une modification des informations mises à disposition
                sur le site.
              </p>
            </section>

            <section>
              <h2>
                7. Liens hypertextes
              </h2>
              <p>
                Le site <strong>www.odebarras-corse.fr</strong> peut contenir
                des liens vers d'autres sites internet. Ò Débarras n'exerce
                aucun contrôle sur ces sites et décline toute responsabilité
                quant à leur contenu ou à leur politique de confidentialité.
              </p>
              <p>
                La création de liens hypertextes vers le site{" "}
                <strong>www.odebarras-corse.fr</strong> nécessite l'autorisation
                préalable de Ò Débarras. Pour toute demande, veuillez nous
                contacter à l'adresse{" "}
                <a
                  href="mailto:odebarras2b@gmail.com"
                >
                  odebarras2b@gmail.com
                </a>
                .
              </p>
            </section>

            <section>
              <h2>
                8. Droit applicable et juridiction compétente
              </h2>
              <p>
                Les présentes mentions légales sont régies par le droit
                français. En cas de litige et à défaut d'accord amiable, le
                litige sera porté devant les tribunaux français selon les règles
                de compétence en vigueur.
              </p>
            </section>

            <section>
              <h2>
                9. Crédits et réalisation
              </h2>
              <p>
                Le site <strong>www.odebarras-corse.fr</strong> a été conçu et
                développé par{" "}
                <a
                  href="https://antocrea.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Antò Creative Developer - Anthony Menghi - antocreadev -
                  antocrea.dev
                </a>
                .
              </p>
              <p>
                Technologies utilisées : Next.js, React, TypeScript, Tailwind
                CSS.
              </p>
            </section>

            <section>
              <h2>10. Contact</h2>
              <p>
                Pour toute question concernant les mentions légales ou le site
                en général, vous pouvez nous contacter :
              </p>
              <ul>
                <li>
                  Par email :{" "}
                  <a
                    href="mailto:odebarras2b@gmail.com"
                  >
                    odebarras2b@gmail.com
                  </a>
                </li>
                <li>
                  Par téléphone :{" "}
                  <a
                    href="tel:+33784717301"
                  >
                    +33 7 84 71 73 01
                  </a>
                </li>
              </ul>
              <p>
                <em>Dernière mise à jour : 24 novembre 2025</em>
              </p>
            </section>
          </Prose>
        </Section>
      </main>
      <Footer />
    </>
  );
}
