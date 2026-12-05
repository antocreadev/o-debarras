import type React from "react";
import { getSiteData } from "@/lib/v/data";
import { SiteHeader } from "@/components/site/header";
import { MobileCallBar, SiteFooter } from "@/components/site/chrome";
import { RevealObserver } from "@/components/site/reveal-observer";

/** Gabarit commun du site : en-tête, pied de page, barre d'appel mobile, animations. */
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const site = await getSiteData();
  return (
    <div data-v="4" className="vsite site" style={{ ["--v-font-head" as string]: "'Archivo'", ["--v-font-body" as string]: "'Archivo'" }}>
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&display=swap"
        precedence="default"
      />
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[var(--g)] focus:px-4 focus:py-2 focus:text-[#121a14]">
        Aller au contenu
      </a>
      <SiteHeader phone={site.phone} phoneHref={site.phoneHref} facebook={site.facebook} instagram={site.instagram} />
      <main id="contenu">{children}</main>
      <SiteFooter />
      <MobileCallBar />
      <RevealObserver />
    </div>
  );
}
