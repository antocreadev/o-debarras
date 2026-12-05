import type { Metadata } from "next";
import { StructuredData } from "@/components/structured-data";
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

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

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
