import { StructuredData } from "@/components/structured-data";
import { CtaBand } from "@/components/site/chrome";
import {
  HomeAudiences,
  HomeEngagement,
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
      <CtaBand />
    </>
  );
}
