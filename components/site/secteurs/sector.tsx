import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { getSiteData } from "@/lib/v/data";
import { secteurs } from "@/lib/site/nav";
import { chantiers } from "@/lib/v/content";
import { BeforeAfter } from "../before-after";
import { PageHero } from "../page-hero";
import { Button, Kicker, Reveal, SectionHeading, cx } from "../ui";

/**
 * Briques communes des pages « Secteurs » (notaires, agences, syndics, mandataires, assureurs,
 * collectivités). Composants serveur, sans état.
 */

/** Typographie française : espace insécable avant « : ; ! ? » et à l'intérieur des guillemets. */
export function fr(t: string) {
  return t.replace(/ ([:;!?»])/g, " $1").replace(/« /g, "« ");
}

const pad = (i: number) => String(i + 1).padStart(2, "0");

/* ------------------------------------------------------------------ */
/* Ouverture                                                           */
/* ------------------------------------------------------------------ */

/** Ouverture d'une page secteur : photo, fil d'Ariane, titre, boutons devis + téléphone. */
export async function SectorHero({
  kicker,
  title,
  text,
  image,
  imageAlt,
  crumb,
  aside,
}: {
  kicker: string;
  title: string;
  text: ReactNode;
  image: string;
  imageAlt: string;
  crumb: string;
  aside?: ReactNode;
}) {
  const site = await getSiteData();
  // Un mot très long (« administrateurs ») déborde du titre à la taille standard : on réduit le corps.
  const long = Math.max(...title.split(" ").map((w) => w.length)) >= 14;
  return (
    <div className={long ? "[&_h1]:text-[2.25rem] sm:[&_h1]:text-[3.6rem] lg:[&_h1]:text-[3.6rem] xl:[&_h1]:text-[4.4rem]" : undefined}>
      <PageHero kicker={kicker} title={title} text={typeof text === "string" ? fr(text) : text} image={image} imageAlt={imageAlt} breadcrumbs={[{ label: crumb }]} aside={aside}>
        <Button href="/contact" size="lg" arrow>
          {site.accueil.boutonDevis ?? "Devis gratuit"}
        </Button>
        <Button href={site.phoneHref} variant="light" size="lg">
          <Phone className="h-4 w-4" aria-hidden /> {site.phone}
        </Button>
      </PageHero>
    </div>
  );
}

/** Encadré de l'ouverture (grand écran) : les engagements clés de la page. */
export function HeroPoints({ title, points }: { title: string; points: string[] }) {
  return (
    <div className="hidden rounded-[20px] border border-white/15 bg-[#0b110d]/55 p-7 backdrop-blur-md lg:block">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--g)]">{title}</p>
      <ul className="mt-5 divide-y divide-white/10">
        {points.map((p, i) => (
          <li key={p} className="flex items-baseline gap-4 py-3.5 first:pt-0 last:pb-0">
            <span className="num text-sm font-semibold text-white/45">{pad(i)}</span>
            <span className="text-[1.05rem] font-semibold text-white">{fr(p)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Introduction éditoriale                                             */
/* ------------------------------------------------------------------ */

/** Titre à gauche, texte à droite : une première phrase en grand, puis les paragraphes. */
export function SectorIntro({
  index,
  kicker,
  title,
  lead,
  paragraphs = [],
  children,
}: {
  index: string;
  kicker: string;
  title: string;
  lead: ReactNode;
  paragraphs?: ReactNode[];
  /** bloc facultatif sous le texte (encadré, image…) */
  children?: ReactNode;
}) {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
      <SectionHeading index={index} kicker={kicker} title={fr(title)} />
      <div className="lg:pt-14">
        <Reveal delay={120}>
          <p className="text-[1.3rem] font-medium leading-[1.45] tracking-[-0.01em] text-[var(--v-ink)] sm:text-[1.5rem]">{lead}</p>
        </Reveal>
        {paragraphs.map((p, i) => (
          <Reveal key={i} delay={180 + i * 60}>
            <p className="mt-5 text-[1.0625rem] leading-relaxed text-[var(--v-muted)]">{p}</p>
          </Reveal>
        ))}
        {children}
      </div>
    </div>
  );
}

/** Encadré or pour une information importante (urgence, zone…). */
export function Note({ icon, children }: { icon?: ReactNode; children: ReactNode }) {
  return (
    <Reveal delay={260} className="mt-8">
      <p className="flex items-start gap-4 rounded-[14px] border border-[var(--g)]/30 bg-[var(--g-soft)] p-5 font-semibold leading-snug text-[var(--v-ink)] [&_svg]:mt-0.5 [&_svg]:h-5 [&_svg]:w-5 [&_svg]:shrink-0 [&_svg]:text-[var(--g)]">
        {icon}
        <span>{children}</span>
      </p>
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
/* Prestations : rangées éditoriales numérotées                        */
/* ------------------------------------------------------------------ */

export function ServiceRows({ items }: { items: { title: string; text: string; icon?: ReactNode }[] }) {
  return (
    <ul className="grid border-t border-[var(--v-line)] md:grid-cols-2 md:gap-x-12 lg:gap-x-20">
      {items.map((it, i) => (
        <Reveal as="li" key={it.title} delay={(i % 2) * 110} className="border-b border-[var(--v-line)] py-8 sm:py-10">
          <div className="flex items-center gap-4">
            <span className="num text-sm font-bold text-[var(--g)]">{pad(i)}</span>
            {it.icon ? <span className="text-[var(--g)] [&_svg]:h-5 [&_svg]:w-5" aria-hidden>{it.icon}</span> : null}
          </div>
          <h3 className="mt-4 text-[1.55rem] font-extrabold leading-tight tracking-[-0.025em] sm:text-[1.8rem]">{fr(it.title)}</h3>
          <p className="mt-3 max-w-md leading-relaxed text-[var(--v-muted)]">{fr(it.text)}</p>
        </Reveal>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Atouts : grille d'icônes à traits fins                              */
/* ------------------------------------------------------------------ */

export function ValueGrid({
  items,
  columns = 4,
  tone = "base",
}: {
  items: { icon: ReactNode; title: string; text: string }[];
  columns?: 3 | 4;
  /** fond de la section qui l'entoure, pour accorder les cases */
  tone?: "base" | "alt";
}) {
  const cols = columns === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3";
  const bg = tone === "alt" ? "bg-[var(--v-alt)]" : "bg-[var(--v-bg)]";
  return (
    <ul className={cx("grid gap-px overflow-hidden rounded-[22px] border border-[var(--v-line)] bg-[var(--v-line)]", cols)}>
      {items.map((it, i) => (
        <Reveal as="li" key={it.title} delay={i * 100} className={cx(bg, "p-7 sm:p-9")}>
          <span className="text-[var(--g)] [&_svg]:h-8 [&_svg]:w-8 [&_svg]:stroke-[1.5]" aria-hidden>
            {it.icon}
          </span>
          <h3 className="mt-8 text-[1.35rem] font-extrabold leading-tight tracking-[-0.02em]">{fr(it.title)}</h3>
          <p className="mt-3 leading-relaxed text-[var(--v-muted)]">{fr(it.text)}</p>
        </Reveal>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Processus : frise verticale                                         */
/* ------------------------------------------------------------------ */

export function Timeline({ items }: { items: { title: string; text: ReactNode }[] }) {
  return (
    <ol className="relative">
      <span className="absolute bottom-6 left-[1.55rem] top-6 w-px bg-gradient-to-b from-[var(--g)]/70 via-[var(--g)]/30 to-transparent" aria-hidden />
      {items.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 110} className="relative flex gap-6 pb-10 last:pb-0 sm:gap-8">
          <span className="num relative z-10 flex h-[3.1rem] w-[3.1rem] shrink-0 items-center justify-center rounded-full border border-[var(--g)]/50 bg-[var(--card)] font-bold text-[var(--g)]">
            {pad(i)}
          </span>
          <div className="pt-2.5">
            <h3 className="text-[1.3rem] font-bold leading-tight tracking-[-0.02em] sm:text-[1.45rem]">{fr(s.title)}</h3>
            <div className="mt-2 max-w-xl leading-relaxed text-[var(--v-muted)]">{typeof s.text === "string" ? fr(s.text) : s.text}</div>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

/** Section processus : titre collant à gauche, frise à droite. */
export function ProcessBlock({
  index,
  kicker,
  title,
  text,
  items,
}: {
  index: string;
  kicker: string;
  title: string;
  text?: string;
  items: { title: string; text: ReactNode }[];
}) {
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <SectionHeading index={index} kicker={kicker} title={fr(title)} text={text ? fr(text) : undefined} />
      </div>
      <Timeline items={items} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Liste numérotée (situations, bénéfices)                             */
/* ------------------------------------------------------------------ */

export function NumberedList({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="border-t border-[var(--v-line)]">
      {items.map((it, i) => (
        <Reveal as="li" key={it.title} delay={i * 70} className="flex gap-5 border-b border-[var(--v-line)] py-7 sm:gap-8">
          <span className="num w-8 shrink-0 pt-1 text-sm font-semibold text-[var(--g)]">{pad(i)}</span>
          <div>
            <h3 className="text-xl font-bold tracking-[-0.02em] sm:text-[1.45rem]">{fr(it.title)}</h3>
            <p className="mt-2 max-w-2xl leading-relaxed text-[var(--v-muted)]">{fr(it.text)}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

/** Photo verticale à côté d'un contenu (collante sur grand écran). */
export function SidePhoto({
  src,
  alt,
  children,
  reverse,
  landscape,
}: {
  src: string;
  alt: string;
  children: ReactNode;
  reverse?: boolean;
  /** photo horizontale (pro-*, cave-*) ; sinon photo verticale 3:4 */
  landscape?: boolean;
}) {
  return (
    <div className={cx("grid gap-12 lg:gap-20", reverse ? "lg:grid-cols-[1.15fr_0.85fr]" : "lg:grid-cols-[0.85fr_1.15fr]")}>
      <Reveal
        variant="clip"
        className={cx(
          "relative w-full overflow-hidden rounded-[22px] lg:sticky lg:top-28 lg:self-start",
          landscape ? "aspect-[4/3] max-w-[640px]" : "aspect-[4/5] max-w-[480px] lg:aspect-[3/4]",
          reverse && "lg:order-2",
        )}
      >
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 38vw, (min-width: 640px) 480px, 100vw" className="object-cover" />
      </Reveal>
      <div>{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Preuve : un chantier réel en avant / après                          */
/* ------------------------------------------------------------------ */

/**
 * Comparateur avant / après avec sa légende. Avec `slug`, les textes viennent des réalisations
 * (lib/v/content) ; sinon on passe `avant`, `apres` et une légende neutre.
 */
export function ChantierProof({
  slug,
  avant,
  apres,
  alt,
  title,
  text,
  reverse,
  lieu: lieuDonne,
  chiffres: chiffresDonnes,
}: {
  lieu?: string;
  chiffres?: string[];
  slug?: string;
  avant?: string;
  apres?: string;
  alt?: string;
  title?: string;
  text?: string;
  reverse?: boolean;
}) {
  const c = slug ? chantiers.find((x) => x.slug === slug) : undefined;
  const img = { avant: c?.avant ?? avant ?? "", apres: c?.apres ?? apres ?? "" };
  const titre = c?.titre ?? title ?? "";
  const texte = c?.texte ?? text;
  const lieu = c?.lieu ?? lieuDonne;
  const chiffres = c?.chiffres ?? chiffresDonnes ?? [];
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
      {/* photos verticales (3:4) d'environ 700 px : cadre vertical, jamais plus large que 540 px */}
      <Reveal variant="clip" className={cx("w-full max-w-[540px] overflow-hidden rounded-[22px] lg:justify-self-center", reverse && "lg:order-2")}>
        <BeforeAfter avant={img.avant} apres={img.apres} alt={alt ?? (lieu ? `${titre}, ${lieu}` : titre)} className="aspect-[3/4]" sizes="(min-width: 640px) 540px, 100vw" />
      </Reveal>
      <Reveal delay={150}>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--v-muted)]">Faites glisser la poignée</p>
        {lieu ? (
          <p className="mt-5 flex items-center gap-2 text-sm font-medium text-[var(--v-muted)]">
            <MapPin className="h-4 w-4 text-[var(--g)]" aria-hidden /> {lieu}
          </p>
        ) : null}
        <h3 className="mt-3 text-[1.9rem] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[2.4rem]">{fr(titre)}</h3>
        {texte ? <p className="mt-4 text-lg leading-relaxed text-[var(--v-muted)]">{fr(texte)}</p> : null}
        {chiffres.length ? (
          <div className="mt-6 flex flex-wrap gap-2">
            {chiffres.map((x) => (
              <span key={x} className="rounded-full bg-[var(--g-soft)] px-3.5 py-1.5 text-sm font-semibold text-[var(--g)]">
                {x}
              </span>
            ))}
          </div>
        ) : null}
        <Link href="/realisations" className="arrow-link mt-8 inline-flex items-center gap-2 font-semibold text-[var(--g)] hover:text-[#ebc06a]">
          Toutes nos réalisations <ArrowUpRight className="h-4 w-4" aria-hidden />
        </Link>
      </Reveal>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Autres secteurs                                                     */
/* ------------------------------------------------------------------ */

export function OtherSectors({ current, titre = "Nous accompagnons aussi" }: { current: string; titre?: string }) {
  const autres = secteurs.filter((s) => s.href !== current);
  return (
    <section className="border-t border-[var(--v-line)] pt-20 sm:pt-28">
      <div className="v-wrap">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <Reveal>
              <Kicker>Autres secteurs</Kicker>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-5 text-[1.9rem] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[2.4rem]">{titre}</h2>
            </Reveal>
          </div>
          <ul className="grid border-t border-[var(--v-line)] sm:grid-cols-2 sm:gap-x-10">
            {autres.map((s, i) => (
              <Reveal as="li" key={s.href} delay={(i % 2) * 80} className="border-b border-[var(--v-line)]">
                <Link href={s.href} className="group flex items-center justify-between gap-4 py-5 text-lg font-semibold transition-colors hover:text-[var(--g)]">
                  {s.label}
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--v-muted)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--g)]" aria-hidden />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
