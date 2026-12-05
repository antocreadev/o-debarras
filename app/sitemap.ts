import type { MetadataRoute } from "next";
import { corsicaRegions, allCities } from "@/lib/corsica-data";

const BASE = "https://www.odebarras-corse.fr";
// Date de la dernière refonte du contenu : à changer quand les pages changent vraiment.
const MAJ = new Date("2026-12-05");

const VILLES_PRINCIPALES = [
  "ajaccio", "bastia", "calvi", "ile-rousse", "porto-vecchio", "bonifacio",
  "corte", "sartene", "propriano", "ghisonaccia",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (chemin: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${BASE}${chemin}`,
    lastModified: MAJ,
    priority,
  });

  return [
    page("", 1),
    page("/services", 0.9),
    page("/services/particuliers", 0.9),
    page("/services/professionnels", 0.9),
    page("/services/diogene", 0.9),
    page("/zones", 0.9),
    page("/realisations", 0.8),
    page("/contact", 0.8),
    page("/valeurs", 0.6),
    page("/secteurs/successions-notaires", 0.7),
    page("/secteurs/agences-immobilieres", 0.7),
    page("/secteurs/administrateurs-immeubles", 0.7),
    page("/secteurs/mandataires-judiciaires", 0.7),
    page("/secteurs/collectivites-administrations", 0.7),
    page("/secteurs/sinistres-assurances", 0.7),
    ...corsicaRegions.map((r) => page(`/zones/${r.slug}`, 0.7)),
    ...allCities.map((c) => page(`/zones/villes/${c.slug}`, VILLES_PRINCIPALES.includes(c.slug) ? 0.7 : 0.5)),
    page("/mentions-legales", 0.2),
    page("/cgu", 0.2),
  ];
}
