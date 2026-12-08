import Image from "next/image";
import { ArrowRight, Facebook, Instagram, Play } from "lucide-react";
import { getSiteData } from "@/lib/v/data";
import { Button, Reveal, Section, SectionHeading, cx } from "./ui";

/** Lien vers la vidéo d'un chantier : Facebook d'abord (c'est là qu'elles sont vues), Instagram en second. */
export function VideoLink({ facebook, instagram, className }: { facebook?: string; instagram?: string; className?: string }) {
  const principal = facebook || instagram;
  if (!principal) return null;
  const Icone = facebook ? Facebook : Instagram;
  return (
    <p className={cx("mt-7 flex flex-wrap items-center gap-x-4 gap-y-2", className)}>
      <a href={principal} target="_blank" rel="noopener noreferrer" className="arrow-link inline-flex items-center gap-2 font-semibold text-[var(--g)] hover:text-[#ebc06a]">
        <Icone className="h-4 w-4" aria-hidden /> Voir la vidéo du chantier <ArrowRight className="h-4 w-4" aria-hidden />
      </a>
      {facebook && instagram ? (
        <a href={instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-[var(--v-muted)] underline-offset-4 hover:text-white hover:underline">
          <Instagram className="h-3.5 w-3.5" aria-hidden /> aussi sur Instagram
        </a>
      ) : null}
    </p>
  );
}

/** Vidéos de chantiers : le visiteur choisit Facebook ou Instagram (Instagram si le lien est rempli). Textes et vidéos réglables dans l'admin (accueil, « Réseaux sociaux »). */
export async function VideosReseaux({ index, tone = "alt" }: { index: string; tone?: "base" | "alt" }) {
  const site = await getSiteData();
  const a = site.accueil;
  return (
    <Section id="reseaux" tone={tone}>
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          index={index}
          kicker="Facebook · Instagram"
          title={a.reseauxTitre ?? "Nos chantiers en vidéo"}
          text={a.reseauxTexte ?? "Plus de 60 000 vues sur Facebook. Chaque semaine, une nouvelle intervention filmée, partout en Corse."}
        />
        <Reveal delay={150} className="flex shrink-0 flex-wrap gap-3">
          {site.facebook ? (
            <Button href={site.facebook}>
              <Facebook className="h-4 w-4" aria-hidden /> Suivre sur Facebook
            </Button>
          ) : null}
          <Button href={site.instagram} variant="outline">
            <Instagram className="h-4 w-4" aria-hidden /> Instagram
          </Button>
        </Reveal>
      </div>
      <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        {site.videos.map((v, i) => (
          <Reveal as="li" key={v.facebook || v.instagram || i} delay={(i % 4) * 80}>
            <div className="@container group relative aspect-[4/5] overflow-hidden rounded-[16px] bg-[var(--card)]">
              <Image src={v.image} alt="" fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/25" />
              {/* toute la vignette ouvre la vidéo sur Facebook (ou Instagram s'il n'y a qu'elle) */}
              <a
                href={v.facebook || v.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${v.label} : voir la vidéo sur ${v.facebook ? "Facebook" : "Instagram"}`}
                className="absolute inset-0 rounded-[16px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--g)]"
              />
              {v.vues ? (
                <span className="num pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  <Play className="h-3 w-3 fill-current" aria-hidden /> {v.vues} vues
                </span>
              ) : null}
              <span className="pointer-events-none absolute left-1/2 top-[42%] grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 scale-90 place-items-center rounded-full bg-[var(--g)] text-[#121a14] opacity-0 shadow-xl transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden />
              </span>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 @2xs:p-4">
                <p className="text-sm font-semibold leading-snug text-white">{v.label}</p>
                <p className="sr-only">Regarder sur :</p>
                <div className="pointer-events-auto relative mt-3 flex gap-2">
                  {[
                    { href: v.facebook, nom: "Facebook", Icone: Facebook },
                    { href: v.instagram, nom: "Instagram", Icone: Instagram },
                  ]
                    .filter((l) => l.href)
                    .map(({ href, nom, Icone }, _, liens) => (
                      <a
                        key={nom}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${v.label} : voir sur ${nom}`}
                        className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-[var(--g)] hover:bg-[var(--g)] hover:text-[#121a14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--g)]"
                      >
                        <Icone className="h-4 w-4 shrink-0" aria-hidden />
                        <span className={liens.length > 1 ? "hidden @3xs:inline" : undefined}>{nom}</span>
                      </a>
                    ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
