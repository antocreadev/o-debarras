import type { Metadata } from "next";
import { StructuredData } from "@/components/structured-data";
import { getSiteData } from "@/lib/v/data";
import { CtaBand } from "@/components/site/chrome";
import {
  HomeAudiences,
  HomeEngagement,
  HomeFaq,
  HomeHero,
  HomeProcess,
  HomeProofs,
  HomeRealisations,
  HomeReviews,
  HomeServices,
  HomeSocial,
  HomeZones,
} from "@/components/site/home";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const { accueil: a } = await getSiteData();
  return {
    ...(a.seoTitre ? { title: { absolute: a.seoTitre } } : {}),
    ...(a.seoDescription ? { description: a.seoDescription } : {}),
    alternates: { canonical: "/" },
  };
}

export default function Home() {
  return (
    <>
      <StructuredData />
      <HomeHero />
      <HomeProofs />
      <HomeRealisations />
      <HomeServices />
      <HomeProcess />
      <HomeReviews />
      <HomeAudiences />
      <HomeEngagement />
      <HomeZones />
      <HomeSocial />
      <HomeFaq />
      <CtaBand />
    </>
  );
}
