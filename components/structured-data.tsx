import { getSiteData } from "@/lib/v/data";

const VILLES = ["Bastia", "Ajaccio", "Porto-Vecchio", "Corte", "Calvi", "L'Île-Rousse", "Bonifacio", "Propriano", "Sartène", "Ghisonaccia", "Aléria", "Saint-Florent", "Biguglia", "Borgo", "Lucciana"];

export async function StructuredData() {
  const site = await getSiteData();
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": "https://www.odebarras-corse.fr/#organization",
        name: "Ò Débarras",
        alternateName: ["O Débarras", "O'Débarras", "Ò Débarras Corse"],
        image: "https://www.odebarras-corse.fr/logo.svg",
        logo: "https://www.odebarras-corse.fr/logo.svg",
        url: "https://www.odebarras-corse.fr",
        telephone: "+33784717301",
        email: "odebarras2b@gmail.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Les Jadins de Ville",
          addressLocality: "Ville-di-Pietrabugno",
          postalCode: "20200",
          addressRegion: "Corse",
          addressCountry: "FR",
        },
        geo: { "@type": "GeoCoordinates", latitude: 42.7165, longitude: 9.4263 },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: site.avisNote.replace(",", "."),
          reviewCount: String(site.avisTotal),
          bestRating: "5",
          worstRating: "1",
        },
        review: site.avis.slice(0, 3).map((r) => ({
          "@type": "Review",
          author: { "@type": "Person", name: r.name },
          reviewBody: r.description,
          reviewRating: { "@type": "Rating", ratingValue: String(r.rating) },
        })),
        sameAs: [
          "https://www.google.com/maps?cid=1600218853718665676",
          site.facebook,
          site.instagram,
        ].filter((u, i, t) => u && t.indexOf(u) === i),
        hasMap: "https://www.google.com/maps?cid=1600218853718665676",
        foundingDate: "2020",
        founder: { "@type": "Person", name: "Kevin Capuran" },
        vatID: "FR66892485087",
        identifier: { "@type": "PropertyValue", propertyID: "SIREN", value: "892485087" },
        knowsAbout: [
          "Débarras de maison et d'appartement",
          "Vide-maison après décès et succession",
          "Syndrome de Diogène",
          "Débarras de cave, grenier et garage",
          "Débarras de locaux professionnels",
          "Tri, recyclage et dons",
        ],
        areaServed: [
          { "@type": "AdministrativeArea", name: "Corse" },
          { "@type": "AdministrativeArea", name: "Haute-Corse" },
          { "@type": "AdministrativeArea", name: "Corse-du-Sud" },
          ...VILLES.map((name) => ({ "@type": "City", name })),
        ],
        description:
          "Ò Débarras est une entreprise de débarras basée à Bastia (Ville-di-Pietrabugno) qui intervient partout en Corse depuis 2020 : maisons, appartements, caves, greniers, successions, syndrome de Diogène et locaux professionnels. Tri, recyclage et dons. Devis gratuit.",
      },
      {
        "@type": "Service",
        "@id": "https://www.odebarras-corse.fr/#service",
        serviceType: "Débarras",
        provider: {
          "@id": "https://www.odebarras-corse.fr/#organization",
        },
        areaServed: { "@type": "AdministrativeArea", name: "Corse" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services de Débarras",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Débarras Particuliers",
                description:
                  "Débarras de maisons, appartements, caves, greniers et garages pour particuliers",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Syndrome de Diogène",
                description:
                  "Intervention spécialisée et discrète pour les cas de syndrome de Diogène et syllogomanie",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Débarras Professionnels",
                description:
                  "Débarras de locaux commerciaux, bureaux, entrepôts pour professionnels et collectivités",
              },
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://www.odebarras-corse.fr/#website",
        url: "https://www.odebarras-corse.fr",
        name: "Ò Débarras",
        alternateName: "O Débarras",
        description:
          "Entreprise de débarras en Corse depuis 2020, basée à Bastia.",
        publisher: {
          "@id": "https://www.odebarras-corse.fr/#organization",
        },
        inLanguage: "fr-FR",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
