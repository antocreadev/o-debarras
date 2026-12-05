import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Instagram, MapPin } from "lucide-react";
import type { ChantierData, ServiceData } from "@/lib/v/data";
import { corsicaRegions } from "@/lib/corsica-data";
import { communes } from "@/lib/v/communes";
import { BeforeAfter } from "../before-after";
import { Reveal } from "../ui";

/**
 * Briques des pages Zones (zone, commune) et Réalisations.
 * Composants serveur, sans état ; les calculs (communes voisines, chantiers d'une zone) restent ici.
 */

type City = { slug: string; name: string; corseName: string };

/* ------------------------------------------------------------------ */
/* Calculs                                                             */
/* ------------------------------------------------------------------ */

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[-'’]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Commune d'un chantier : la partie du lieu avant la virgule (« Ajaccio, cours Napoléon » → « ajaccio »). */
const communeDuLieu = (lieu: string) => norm(lieu.split(",")[0] ?? "");

/** Chantiers publiés dont le lieu est l'une des communes données. */
export function chantiersDans(cities: { name: string }[], chantiers: ChantierData[]) {
  const noms = new Set(cities.map((c) => norm(c.name)));
  return chantiers.filter((c) => c.avant && c.apres && noms.has(communeDuLieu(c.lieu)));
}

const coord = (slug: string, region: string) => communes.find((c) => c.slug === slug && c.region === region) ?? communes.find((c) => c.slug === slug);

const distance = (a: { lat: number; lon: number }, b: { lat: number; lon: number }) => {
  const dx = (a.lon - b.lon) * Math.cos(((a.lat + b.lat) / 2) * (Math.PI / 180));
  const dy = a.lat - b.lat;
  return Math.sqrt(dx * dx + dy * dy);
};

/** Communes de la même zone, les plus proches d'abord (ordre de la liste si la position manque). */
export function communesVoisines(citySlug: string, regionSlug: string, max = 12): City[] {
  const region = corsicaRegions.find((r) => r.slug === regionSlug);
  if (!region) return [];
  const ici = coord(citySlug, regionSlug);
  const autres = region.cities.filter((c, i, l) => c.slug !== citySlug && l.findIndex((x) => x.slug === c.slug) === i);
  if (!ici) return autres.slice(0, max);
  return autres
    .map((c, i) => {
      const p = coord(c.slug, regionSlug);
      return { c, d: p ? distance(ici, p) : 99 + i };
    })
    .sort((a, b) => a.d - b.d)
    .slice(0, max)
    .map((x) => x.c);
}

/** Centre approximatif d'une zone (moyenne de ses communes). */
function centre(regionSlug: string) {
  const pts = communes.filter((c) => c.region === regionSlug);
  if (!pts.length) return null;
  return { lat: pts.reduce((s, p) => s + p.lat, 0) / pts.length, lon: pts.reduce((s, p) => s + p.lon, 0) / pts.length };
}

/** Les autres zones, les plus proches d'abord. */
export function zonesVoisines(regionSlug: string) {
  const ici = centre(regionSlug);
  return corsicaRegions
    .filter((r) => r.slug !== regionSlug)
    .map((r, i) => {
      const c = centre(r.slug);
      return { r, d: ici && c ? distance(ici, c) : 99 + i };
    })
    .sort((a, b) => a.d - b.d)
    .map((x) => x.r);
}

/** Photo d'ouverture d'une zone : un vrai chantier de la zone quand on en a un. */
const PHOTOS: Record<string, string> = {
  "pays-ajaccien": "/v/ajaccio-napoleon-apres.webp",
  "pays-bastiais": "/v/bastia-saint-nicolas-apres.webp",
  "cap-corse": "/v/meria-apres.webp",
  "sud-corse": "/v/palombaggia-apres.webp",
};
export const photoDeZone = (regionSlug: string) => PHOTOS[regionSlug] ?? "/v/equipe-toit.webp";

/* ------------------------------------------------------------------ */
/* Services (cartes à photo)                                           */
/* ------------------------------------------------------------------ */

export function ServiceCards({ services, place }: { services: ServiceData[]; place: string }) {
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {services.map((s, i) => (
        <Reveal as="li" key={s.slug} delay={i * 110}>
          <Link
            href={s.href}
            className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-[var(--v-line)] bg-[var(--card)] transition-colors duration-500 hover:border-[var(--g)]/40"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={s.apres || s.avant}
                alt={`${s.title} : un lieu vidé par Ò Débarras, ${place}`}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--card)] via-transparent to-transparent" />
            </div>
            <div className="flex flex-1 flex-col p-6 pt-1 sm:p-7 sm:pt-1">
              <h3 className="text-[1.45rem] font-extrabold tracking-[-0.025em]">{s.title}</h3>
              <p className="mt-2.5 leading-relaxed text-[var(--v-muted)]">{s.text}</p>
              {s.items.length ? (
                <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-[0.93rem]">
                  {s.items.map((it) => (
                    <li key={it} className="flex items-start gap-2">
                      <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--g)]" aria-hidden />
                      {it}
                    </li>
                  ))}
                </ul>
              ) : null}
              <span className="arrow-link mt-auto inline-flex items-center gap-2 pt-7 font-semibold text-[var(--g)]">
                Découvrir <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Liste de communes (liens)                                           */
/* ------------------------------------------------------------------ */

export function CommuneLinks({ cities, className = "" }: { cities: City[]; className?: string }) {
  return (
    <ul className={"grid grid-cols-2 gap-x-5 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-4 " + className}>
      {cities.map((c) => (
        <li key={c.slug} className="border-t border-[var(--v-line)]">
          <Link href={`/zones/villes/${c.slug}`} className="group flex h-full items-start justify-between gap-3 py-4 sm:py-5">
            <span className="min-w-0">
              <span className="block font-semibold leading-snug [overflow-wrap:anywhere] group-hover:text-[var(--g)]">{c.name}</span>
              {c.corseName && norm(c.corseName) !== norm(c.name) ? (
                <span className="mt-0.5 block text-sm italic leading-snug text-[var(--v-muted)]">{c.corseName}</span>
              ) : null}
            </span>
            <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v-muted)] transition-colors group-hover:text-[var(--g)]" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Un chantier : comparateur + récit                                   */
/* ------------------------------------------------------------------ */

export function ChantierRow({
  c,
  index,
  reverse,
  priority,
  titleAs: T = "h3",
}: {
  c: ChantierData;
  index?: number;
  reverse?: boolean;
  priority?: boolean;
  titleAs?: "h2" | "h3";
}) {
  return (
    <article className="grid items-center gap-8 md:grid-cols-12 md:gap-10 lg:gap-16">
      <Reveal variant="clip" className={"overflow-hidden rounded-[22px] md:col-span-6 lg:col-span-5 " + (reverse ? "md:order-2 lg:col-start-8" : "")}>
        <BeforeAfter
          avant={c.avant}
          apres={c.apres}
          alt={`${c.titre}, ${c.lieu}`}
          className="aspect-[4/5]"
          sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
          priority={priority}
        />
      </Reveal>
      <Reveal delay={120} className={"md:col-span-6 " + (reverse ? "md:order-1 lg:col-start-1 lg:col-span-6" : "lg:col-span-6 lg:col-start-7")}>
        {index !== undefined ? <p className="num text-sm font-bold text-[var(--g)]">{String(index + 1).padStart(2, "0")}</p> : null}
        <p className="mt-4 flex items-center gap-2 text-sm font-medium text-[var(--v-muted)]">
          <MapPin className="h-4 w-4 shrink-0 text-[var(--g)]" aria-hidden /> {c.lieu}
        </p>
        <T className="mt-3 text-[1.9rem] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[2.5rem]">{c.titre}</T>
        {c.texte ? <p className="mt-4 max-w-xl text-lg leading-relaxed text-[var(--v-muted)]">{c.texte}</p> : null}
        {c.chiffres.length ? (
          <ul className="mt-7 grid max-w-md grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--v-line)] bg-[var(--v-line)]">
            {c.chiffres.map((x, i) => (
              <li key={x} className={"bg-[var(--card)] p-5 " + (c.chiffres.length % 2 && i === c.chiffres.length - 1 ? "col-span-2" : "")}>
                <p className="num text-xl font-extrabold text-[var(--g)] sm:text-2xl">{x}</p>
              </li>
            ))}
          </ul>
        ) : null}
        {c.instagram ? (
          <a href={c.instagram} target="_blank" rel="noopener noreferrer" className="arrow-link mt-7 inline-flex items-center gap-2 font-semibold text-[var(--g)] hover:text-[#ebc06a]">
            <Instagram className="h-4 w-4" aria-hidden /> Voir la vidéo du chantier <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        ) : null}
      </Reveal>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Encadré de l'ouverture : chiffres d'une zone                        */
/* ------------------------------------------------------------------ */

export function HeroFacts({ items }: { items: { value: string; label: string; href?: string }[] }) {
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[18px] border border-white/15 bg-white/15 backdrop-blur-md lg:ml-auto lg:max-w-sm">
      {items.map((it, i) => (
        <li key={it.label} className={"bg-[#0b110d]/55 p-5 sm:p-6 " + (items.length % 2 && i === items.length - 1 ? "col-span-2" : "")}>
          <p className="num text-2xl font-extrabold leading-tight text-[var(--g)] sm:text-3xl">{it.value}</p>
          {it.href ? (
            <Link href={it.href} className="mt-1.5 inline-flex items-center gap-1 text-sm text-white/75 hover:text-white">
              {it.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          ) : (
            <p className="mt-1.5 text-sm text-white/75">{it.label}</p>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Numérotation des sections d'une page dont certaines sont facultatives. */
export function compteur() {
  let n = 0;
  return () => String(++n).padStart(2, "0");
}
