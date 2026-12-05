import { Metadata } from "next";
import { getSiteData } from "@/lib/v/data";
import { CtaBand } from "@/components/site/chrome";
import { LegalPage, type LegalSection } from "@/components/site/legal/legal-page";

export const metadata: Metadata = {
  title: "Conditions Générales d'Utilisation | Ò Débarras",
  description:
    "Consultez les conditions générales d'utilisation du site Ò Débarras, spécialiste du débarras en Corse. Informations sur l'utilisation de notre site web et de nos services.",
  openGraph: {
    title: "Conditions Générales d'Utilisation | Ò Débarras",
    description:
      "Conditions d'utilisation du site Ò Débarras, entreprise de débarras en Corse.",
    url: "https://www.odebarras-corse.fr/cgu",
    siteName: "Ò Débarras",
    locale: "fr_FR",
    type: "website",
  },
};

export default async function CGUPage() {
  const site = await getSiteData();

  const sections: LegalSection[] = [
    {
      id: "presentation",
      title: "Présentation du site",
      body: (
        <>
          <p>
            Le site <strong>www.odebarras-corse.fr</strong> (ci-après « le Site ») est édité par la société <strong>Ò Débarras</strong>, spécialisée dans
            les services de débarras en Corse.
          </p>
          <p>
            L&apos;accès et l&apos;utilisation du Site sont soumis aux présentes Conditions Générales d&apos;Utilisation (CGU). En naviguant sur ce site,
            vous acceptez sans réserve les présentes CGU.
          </p>
        </>
      ),
    },
    {
      id: "acces",
      title: "Accès au site",
      body: (
        <>
          <p>
            Le Site est accessible gratuitement à tout utilisateur disposant d&apos;un accès à Internet. Tous les frais supportés par l&apos;utilisateur
            pour accéder au service (matériel informatique, logiciels, connexion Internet, etc.) sont à sa charge.
          </p>
          <p>
            Ò Débarras met en œuvre tous les moyens raisonnables à sa disposition pour assurer un accès de qualité au Site, mais n&apos;est tenu à aucune
            obligation d&apos;y parvenir. Ò Débarras ne peut être tenu responsable de tout dysfonctionnement du réseau ou des serveurs ou de tout autre
            événement échappant au contrôle raisonnable qui empêcherait ou dégraderait l&apos;accès au Site.
          </p>
        </>
      ),
    },
    {
      id: "propriete-intellectuelle",
      title: "Propriété intellectuelle",
      body: (
        <>
          <p>
            La structure générale du Site, ainsi que les textes, graphiques, images, sons et vidéos le composant, sont la propriété exclusive de Ò Débarras ou de ses partenaires. Toute représentation et/ou reproduction et/ou exploitation partielle ou totale des contenus et services
            proposés par le Site, par quelque procédé que ce soit, sans l&apos;autorisation préalable et par écrit de Ò Débarras est strictement interdite
            et serait susceptible de constituer une contrefaçon au sens des articles L.&nbsp;335-2 et suivants du Code de la propriété intellectuelle.
          </p>
          <p>
            Les marques et logos figurant sur le Site sont des marques déposées de Ò Débarras ou de tiers ayant autorisé Ò Débarras à les utiliser.
            Toute reproduction totale ou partielle de ces marques ou de ces logos effectuée à partir des éléments du Site sans l&apos;autorisation
            expresse de Ò Débarras est prohibée.
          </p>
        </>
      ),
    },
    {
      id: "donnees-personnelles",
      title: "Données personnelles",
      body: (
        <>
          <p>
            Les informations recueillies via les formulaires présents sur le Site font l&apos;objet d&apos;un traitement informatique destiné à Ò Débarras
            pour la gestion des demandes de contact et de devis.
          </p>
          <p>
            Conformément à la loi « Informatique et Libertés » du 6 janvier 1978 modifiée et au Règlement Général sur la Protection des Données (RGPD),
            vous disposez d&apos;un droit d&apos;accès, de rectification, de suppression et d&apos;opposition aux données personnelles vous concernant. Vous
            pouvez exercer ces droits en nous contactant à l&apos;adresse email : <strong>{site.email}</strong>.
          </p>
        </>
      ),
    },
    {
      id: "cookies",
      title: "Cookies et traceurs",
      body: (
        <>
          <p>
            Le Site peut être amené à vous demander l&apos;acceptation de cookies à des fins statistiques et d&apos;amélioration de l&apos;expérience
            utilisateur. Un cookie ne permet pas de vous identifier personnellement. Il enregistre des informations relatives à la navigation de votre
            ordinateur sur le Site (les pages que vous avez consultées, la date et l&apos;heure de la consultation, etc.) que nous pourrons lire lors de
            vos visites ultérieures.
          </p>
          <p>
            Vous pouvez refuser l&apos;enregistrement de cookies en configurant votre navigateur selon les modalités détaillées sur le site de la CNIL :{" "}
            <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">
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
            Les informations diffusées sur le Site sont présentées à titre indicatif et général sans valeur contractuelle. Malgré les mises à jour
            régulières, Ò Débarras ne peut être tenu responsable de la modification des dispositions administratives et juridiques survenant après la
            publication. De même, Ò Débarras ne peut être tenu responsable de l&apos;utilisation et de l&apos;interprétation de l&apos;information contenue
            dans ce site.
          </p>
          <p>
            Ò Débarras ne pourra être tenu responsable de dommages matériels liés à l&apos;utilisation du Site. De plus, l&apos;utilisateur du Site
            s&apos;engage à accéder au Site en utilisant un matériel récent, ne contenant pas de virus et avec un navigateur de dernière génération mis à
            jour.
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
            Le Site peut contenir des liens hypertextes vers d&apos;autres sites présents sur le réseau Internet. Les liens vers ces autres ressources
            vous font quitter le Site. Il est possible de créer un lien vers la page de présentation de ce Site sans autorisation expresse de Ò Débarras. Aucune autorisation ou demande d&apos;information préalable ne peut être exigée par Ò Débarras à l&apos;égard d&apos;un site qui
            souhaite établir un lien vers le Site. Il convient toutefois d&apos;afficher ce Site dans une nouvelle fenêtre du navigateur.
          </p>
          <p>
            Cependant, Ò Débarras se réserve le droit de demander la suppression d&apos;un lien s&apos;il estime que le site source ne respecte pas les
            règles ainsi définies.
          </p>
        </>
      ),
    },
    {
      id: "droit-applicable",
      title: "Droit applicable et juridiction compétente",
      body: (
        <p>
          Les présentes CGU sont régies par le droit français. En cas de litige et à défaut d&apos;accord amiable, le litige sera porté devant les
          tribunaux français conformément aux règles de compétence en vigueur.
        </p>
      ),
    },
    {
      id: "modification",
      title: "Modification des CGU",
      body: (
        <p>
          Ò Débarras se réserve le droit de modifier les présentes CGU à tout moment. L&apos;utilisateur s&apos;engage donc à les consulter régulièrement.
          Ces CGU ont été mises à jour le 24 novembre 2025.
        </p>
      ),
    },
    {
      id: "contact",
      title: "Contact",
      body: (
        <>
          <p>Pour toute question concernant les présentes CGU, vous pouvez nous contacter :</p>
          <ul>
            <li>
              Par email : <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              Par téléphone : <a href={site.phoneHref}>{site.phone}</a>
            </li>
          </ul>
        </>
      ),
    },
  ];

  return (
    <>
      <LegalPage
        title="Conditions générales d'utilisation"
        intro="Conditions d'utilisation du site Ò Débarras, entreprise de débarras en Corse."
        updated="24 novembre 2025"
        breadcrumb="CGU"
        related={{ label: "Mentions légales", href: "/mentions-legales" }}
        sections={sections}
      />
      <CtaBand />
    </>
  );
}
