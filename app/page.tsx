import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { StructuredData } from "@/components/structured-data";
import { CTASection } from "@/components/cta-section";
import { Hero } from "@/components/home/hero";
import { ServicesHome } from "@/components/home/services";
import { CarnetDeRoute } from "@/components/home/carnet";
import { ProcessHome } from "@/components/home/process";
import { SecondeVie } from "@/components/home/seconde-vie";
import { AvisHome } from "@/components/home/avis";
import { ZonesHome } from "@/components/home/zones";

export default function Home() {
  return (
    <>
      <StructuredData />
      <Navigation />
      <main id="contenu">
        <Hero />
        <ServicesHome />
        <CarnetDeRoute />
        <ProcessHome />
        <SecondeVie />
        <AvisHome />
        <ZonesHome />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
