import { getSiteData } from "@/lib/v/data";

export async function StructuredData() {
  const site = await getSiteData();
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": "https://www.odebarras-corse.fr/#organization",
        name: "Ò Débarras",
        image: "https://www.odebarras-corse.fr/logo.svg",
        logo: "https://www.odebarras-corse.fr/logo.svg",
        url: "https://www.odebarras-corse.fr",
        telephone: "+33784717301",
        email: "odebarras2b@gmail.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Corse",
          addressRegion: "Corse",
          addressCountry: "FR",
        },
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
        sameAs: [site.facebook, site.instagram, site.googleReviews].filter(Boolean),
        knowsAbout: [
          "Débarras de maison",
          "Syndrome de Diogène",
          "Nettoyage après décès",
          "Débarras de cave",
          "Débarras de grenier",
          "Débarras de locaux professionnels et associatifs",
        ],
        paymentAccepted: ["Cash", "Credit Card", "Check", "Wire Transfer"],
        geo: {
          "@type": "GeoCoordinates",
          latitude: 42.0396,
          longitude: 9.0129,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:00",
            closes: "18:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Saturday",
            opens: "09:00",
            closes: "12:00",
          },
        ],
        priceRange: "€€",
        areaServed: {
          "@type": "GeoCircle",
          geoMidpoint: {
            "@type": "GeoCoordinates",
            latitude: 42.0396,
            longitude: 9.0129,
          },
          geoRadius: "100000",
        },
        description:
          "Expert en débarras en Corse depuis 2020. Intervention rapide et discrète pour particuliers et professionnels. Service de débarras de maisons, appartements, caves, greniers, locaux professionnels / associatifs et cas de syndrome de Diogène.",
        founder: {
          "@type": "Person",
          name: "Ò Débarras",
        },
      },
      {
        "@type": "Service",
        "@id": "https://www.odebarras-corse.fr/#service",
        serviceType: "Débarras",
        provider: {
          "@id": "https://www.odebarras-corse.fr/#organization",
        },
        areaServed: {
          "@type": "State",
          name: "Corse",
        },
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
        name: "Ò Débarras - Service de Débarras Professionnel en Corse",
        description:
          "Expert en débarras en Corse depuis 2020. Intervention rapide et discrète pour particuliers et professionnels.",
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
