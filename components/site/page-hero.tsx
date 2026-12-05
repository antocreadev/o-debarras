import { Fragment, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Kicker } from "./ui";

/** Découpe un titre en mots qui montent un par un à l'ouverture de la page. */
export function Words({ text }: { text: string }) {
  return (
    <span className="words">
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          <span className="w">
            <span style={{ ["--i" as string]: i }}>{w}</span>
          </span>{" "}
        </Fragment>
      ))}
    </span>
  );
}

/**
 * Ouverture des pages intérieures : photo (ou vidéo) en fond, voile nuit, fil d'Ariane, grand titre.
 * `children` : boutons sous le texte.
 */
export function PageHero({
  kicker,
  title,
  text,
  image = "/v/equipe-toit.webp",
  imageAlt = "",
  video,
  breadcrumbs = [],
  children,
  aside,
  titleClassName = "",
}: {
  kicker?: string;
  title: string;
  text?: ReactNode;
  image?: string;
  imageAlt?: string;
  video?: string;
  breadcrumbs?: { label: string; href?: string }[];
  children?: ReactNode;
  /** bloc facultatif à droite sur grand écran (chiffres, carte de contact…) */
  aside?: ReactNode;
  /** classe ajoutée au H1 (ex. cible des données structurées « speakable ») */
  titleClassName?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[var(--night)] text-white">
      <div className="absolute inset-0 -z-10">
        {video ? (
          <video className="h-full w-full object-cover" src={video} poster={image} autoPlay muted loop playsInline preload="metadata" aria-hidden />
        ) : (
          <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="scale-[1.03] object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--v-bg)] via-[#0b110d]/75 to-[#0b110d]/45" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,rgba(11,17,13,0.85),transparent_60%)]" />
      </div>

      <div className="v-wrap flex min-h-[78svh] flex-col justify-end pb-14 pt-32 sm:min-h-[70svh] sm:pb-20 lg:min-h-[640px]">
        {breadcrumbs.length ? (
          <nav aria-label="Fil d'Ariane" className="fade-up mb-8" style={{ ["--d" as string]: "100ms" }}>
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/60">
              <li>
                <Link href="/" className="hover:text-[var(--g)]">
                  Accueil
                </Link>
              </li>
              {breadcrumbs.map((b) => (
                <li key={b.label} className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5 text-white/35" aria-hidden />
                  {b.href ? (
                    <Link href={b.href} className="hover:text-[var(--g)]">
                      {b.label}
                    </Link>
                  ) : (
                    <span className="text-white/90" aria-current="page">
                      {b.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div className={aside ? "grid items-end gap-10 lg:grid-cols-[1.35fr_1fr]" : ""}>
          <div className="max-w-4xl">
            {kicker ? (
              <div className="fade-up" style={{ ["--d" as string]: "150ms" }}>
                <Kicker>{kicker}</Kicker>
              </div>
            ) : null}
            <h1 className={"display mt-6 text-[2.6rem] sm:text-[4rem] lg:text-[5rem] " + titleClassName}>
              <Words text={title} />
            </h1>
            {text ? (
              <div className="fade-up mt-7 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl" style={{ ["--d" as string]: "650ms" }}>
                {text}
              </div>
            ) : null}
            {children ? (
              <div className="fade-up mt-9 flex flex-col gap-3 sm:flex-row" style={{ ["--d" as string]: "800ms" }}>
                {children}
              </div>
            ) : null}
          </div>
          {aside ? (
            <div className="fade-up" style={{ ["--d" as string]: "900ms" }}>
              {aside}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
