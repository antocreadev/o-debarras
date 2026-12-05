import type React from "react";
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Ò Débarras | Entreprise de débarras en Corse (Bastia, Ajaccio, toute l'île)",
  description:
    "Ò Débarras, entreprise de débarras basée à Bastia, vide maisons, appartements, caves, greniers et locaux professionnels partout en Corse depuis 2020. Devis gratuit au 07 84 71 73 01.",
  applicationName: "Ò Débarras",
  authors: [{ name: "Ò Débarras" }],
  creator: "Ò Débarras",
  publisher: "Ò Débarras",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://www.odebarras-corse.fr"),
  /* Pas de canonical ici : chaque page déclare la sienne (une canonical commune envoyait
     toutes les pages sans canonical propre vers l'accueil). */
  openGraph: {
    title: "Ò Débarras | Entreprise de débarras en Corse",
    description:
      "Débarras de maisons, appartements, caves, greniers et locaux professionnels partout en Corse depuis 2020. Devis gratuit.",
    siteName: "Ò Débarras",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/logo-2.png",
        width: 1200,
        height: 630,
        alt: "Ò Débarras, débarras en Corse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ò Débarras | Entreprise de débarras en Corse",
    description:
      "Débarras de maisons, appartements, caves et locaux partout en Corse depuis 2020. Devis gratuit.",
    images: ["/logo-2.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon/favicon.ico", sizes: "any" },
      { url: "/favicon/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    shortcut: "/favicon/favicon.ico",
    apple: [
      {
        url: "/favicon/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  category: "Service de débarras",
  other: {
    "geo.region": "FR-2B",
    "geo.placename": "Ville-di-Pietrabugno, Bastia, Corse",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Ò Débarras",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        {/* animations d'apparition : actives seulement si JavaScript tourne */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Manifest & Theme */}
        <link rel="manifest" href="/favicon/site.webmanifest" />
        <meta name="theme-color" content="#121a14" />
        <meta name="msapplication-TileColor" content="#064e3b" />
        <meta name="msapplication-navbutton-color" content="#064e3b" />

        {/* iOS Meta Tags */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />

        {/* Security & Performance */}
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="referrer" content="strict-origin-when-cross-origin" />

      </head>
      <body className={`${montserrat.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
