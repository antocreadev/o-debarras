import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

/**
 * Briques du site 2026 (vert profond et or). Composants serveur, sans état.
 * Couleurs : var(--v-bg) fond, var(--v-alt) fond alterné, var(--card) cartes, var(--v-line) traits,
 * var(--v-ink) texte, var(--v-muted) texte secondaire, var(--g) or.
 */

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/** Fait apparaître l'enfant au défilement. `delay` en ms pour décaler une série. */
export function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  variant,
  className,
  style,
}: {
  children: ReactNode;
  delay?: number;
  as?: "div" | "li" | "section" | "article" | "span" | "p" | "figure";
  variant?: "clip" | "line";
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <Tag data-reveal={variant ?? ""} className={className} style={{ ...style, ["--d" as string]: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

/** Petit sur-titre or : « 01 — Nos réalisations » */
export function Kicker({ children, index, className }: { children: ReactNode; index?: string; className?: string }) {
  return (
    <p className={cx("flex items-center gap-3 text-[0.8rem] font-semibold uppercase tracking-[0.18em] text-[var(--g)]", className)}>
      {index ? <span className="num text-[var(--v-muted)]">{index}</span> : null}
      <span className="h-px w-8 bg-[var(--g)]/60" aria-hidden />
      {children}
    </p>
  );
}

/** Titre de section : sur-titre, grand titre, phrase. */
export function SectionHeading({
  kicker,
  index,
  title,
  text,
  center,
  as: H = "h2",
  className,
  children,
}: {
  kicker?: ReactNode;
  index?: string;
  title: ReactNode;
  text?: ReactNode;
  center?: boolean;
  as?: "h1" | "h2" | "h3";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cx(center ? "mx-auto max-w-3xl text-center [&_p.flex]:justify-center" : "max-w-3xl", className)}>
      {kicker ? (
        <Reveal>
          <Kicker index={index}>{kicker}</Kicker>
        </Reveal>
      ) : null}
      <Reveal delay={80}>
        <H className="mt-5 text-[2.15rem] font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-[3rem] lg:text-[3.5rem]">{title}</H>
      </Reveal>
      {text ? (
        <Reveal delay={160}>
          <p className={cx("mt-5 text-[1.0625rem] leading-relaxed text-[var(--v-muted)] sm:text-lg", center ? "mx-auto max-w-2xl" : "max-w-2xl")}>{text}</p>
        </Reveal>
      ) : null}
      {children}
    </div>
  );
}

/** Bouton-lien. `gold` (principal), `outline` (secondaire), `light` (sur photo/vidéo). */
export function Button({
  href,
  children,
  variant = "gold",
  arrow = false,
  size = "md",
  className,
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: "gold" | "outline" | "light" | "dark";
  arrow?: boolean;
  size?: "md" | "lg";
  className?: string;
  external?: boolean;
}) {
  const styles = {
    gold: "bg-[var(--g)] text-[#121a14] hover:bg-[#ebc06a] shadow-[0_10px_30px_-12px_rgba(224,176,79,0.6)]",
    outline: "border border-[var(--v-line)] text-[var(--v-ink)] hover:border-[var(--g)] hover:text-[var(--g)]",
    light: "border border-white/30 bg-white/5 text-white backdrop-blur-md hover:bg-white/15",
    dark: "bg-[#121a14] text-white hover:bg-black",
  }[variant];
  const cls = cx(
    "arrow-link inline-flex items-center justify-center gap-2.5 rounded-[10px] font-semibold transition-colors duration-300",
    size === "lg" ? "h-14 px-7 text-[1.02rem]" : "h-12 px-6 text-[0.97rem]",
    styles,
    className,
  );
  const inner = (
    <>
      {children}
      {arrow ? <ArrowRight className="h-4 w-4" aria-hidden /> : null}
    </>
  );
  if (external || /^(https?:|tel:|mailto:)/.test(href)) {
    const blank = /^https?:/.test(href);
    return (
      <a href={href} className={cls} {...(blank ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** Lien texte or avec flèche */
export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={cx("arrow-link inline-flex items-center gap-2 font-semibold text-[var(--g)] hover:text-[#ebc06a]", className)}>
      {children} <ArrowRight className="h-4 w-4" aria-hidden />
    </Link>
  );
}

/** Section avec rythme vertical. `tone` : fond normal, alterné, ou nuit. */
export function Section({
  children,
  id,
  tone = "base",
  className,
  wrap = true,
}: {
  children: ReactNode;
  id?: string;
  tone?: "base" | "alt" | "night";
  className?: string;
  wrap?: boolean;
}) {
  const bg = { base: "", alt: "bg-[var(--v-alt)]", night: "bg-[var(--night)]" }[tone];
  return (
    <section id={id} className={cx("scroll-mt-24 py-20 sm:py-28 lg:py-32", bg, className)}>
      {wrap ? <div className="v-wrap">{children}</div> : children}
    </section>
  );
}

export function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label="5 étoiles sur 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={cx(className, "fill-[var(--g)] text-[var(--g)]")} aria-hidden />
      ))}
    </span>
  );
}

/** Carte sobre : fond légèrement plus clair, trait fin qui passe à l'or au survol si `hover`. */
export function Card({ children, className, hover = false }: { children: ReactNode; className?: string; hover?: boolean }) {
  return (
    <div
      className={cx(
        "rounded-[18px] border border-[var(--v-line)] bg-[var(--card)] transition-[border-color,transform] duration-500",
        hover && "hover:-translate-y-1 hover:border-[var(--g)]/40",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Pastille d'icône or (lucide) */
export function IconBadge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cx("flex h-12 w-12 items-center justify-center rounded-[12px] bg-[var(--g-soft)] text-[var(--g)] ring-1 ring-[var(--g)]/20 [&_svg]:h-6 [&_svg]:w-6", className)}>
      {children}
    </span>
  );
}

/** Grille de cartes à icône : titre + texte. `items[].icon` est un élément lucide déjà rendu. */
export function FeatureGrid({
  items,
  columns = 3,
}: {
  items: { icon?: ReactNode; title: string; text: ReactNode; href?: string }[];
  columns?: 2 | 3 | 4;
}) {
  const cols = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <ul className={cx("grid gap-4 sm:gap-5", cols)}>
      {items.map((it, i) => {
        const body = (
          <Card hover={Boolean(it.href)} className="group flex h-full flex-col p-7">
            {it.icon ? <IconBadge>{it.icon}</IconBadge> : <span className="num text-sm font-bold text-[var(--g)]">{String(i + 1).padStart(2, "0")}</span>}
            <h3 className="mt-6 text-xl font-bold tracking-[-0.02em]">{it.title}</h3>
            <div className="mt-2.5 leading-relaxed text-[var(--v-muted)]">{it.text}</div>
            {it.href ? (
              <span className="arrow-link mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-[var(--g)]">
                En savoir plus <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
            ) : null}
          </Card>
        );
        return (
          <Reveal as="li" key={it.title} delay={(i % 4) * 90}>
            {it.href ? (
              <Link href={it.href} className="block h-full">
                {body}
              </Link>
            ) : (
              body
            )}
          </Reveal>
        );
      })}
    </ul>
  );
}

/** Liste à puces or */
export function CheckList({ items, className }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={cx("space-y-3", className)}>
      {items.map((it, i) => (
        <li key={i} className="flex gap-3 leading-relaxed">
          <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--g)]" aria-hidden />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

/** Étapes numérotées reliées par un trait or */
export function Steps({ items }: { items: { title: string; text: ReactNode }[] }) {
  return (
    <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
      <Reveal variant="line" className="absolute left-0 right-0 top-[1.6rem] hidden h-px md:block">
        <span className="bg-gradient-to-r from-[var(--g)] via-[var(--g)]/40 to-transparent" />
      </Reveal>
      {items.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 140} className="relative">
          <span className="num relative z-10 flex h-[3.2rem] w-[3.2rem] items-center justify-center rounded-full border border-[var(--g)]/50 bg-[var(--card)] text-lg font-bold text-[var(--g)]">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-6 text-[1.35rem] font-bold tracking-[-0.02em]">{s.title}</h3>
          <div className="mt-2.5 max-w-sm leading-relaxed text-[var(--v-muted)]">{s.text}</div>
        </Reveal>
      ))}
    </ol>
  );
}

/** Questions fréquentes, sans JavaScript (details/summary) */
export function Faq({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <div className="divide-y divide-[var(--v-line)] border-y border-[var(--v-line)]">
      {items.map((f, i) => (
        <Reveal key={f.q} delay={Math.min(i, 5) * 60}>
          <details className="group py-2 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg font-semibold tracking-[-0.01em] transition-colors hover:text-[var(--g)]">
              {f.q}
              <span className="relative h-4 w-4 shrink-0" aria-hidden>
                <span className="absolute left-0 top-1/2 h-px w-4 bg-[var(--g)]" />
                <span className="absolute left-1/2 top-0 h-4 w-px bg-[var(--g)] transition-transform duration-300 group-open:scale-y-0" />
              </span>
            </summary>
            <div className="pb-6 pr-10 leading-relaxed text-[var(--v-muted)]">{f.a}</div>
          </details>
        </Reveal>
      ))}
    </div>
  );
}

/** Rangée de chiffres clés */
export function StatRow({ items }: { items: { value: string; label: string }[] }) {
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[18px] border border-[var(--v-line)] bg-[var(--v-line)] md:grid-cols-4">
      {items.map((s, i) => (
        <Reveal as="li" key={s.label} delay={i * 90} className="bg-[var(--card)] p-6 sm:p-8">
          <p className="num text-3xl font-extrabold text-[var(--g)] sm:text-4xl">{s.value}</p>
          <p className="mt-2 text-sm text-[var(--v-muted)]">{s.label}</p>
        </Reveal>
      ))}
    </ul>
  );
}

/** Bloc texte + image, l'image à gauche ou à droite */
export function Split({
  image,
  alt,
  reverse,
  children,
  imageClassName,
}: {
  image: string;
  alt: string;
  reverse?: boolean;
  children: ReactNode;
  imageClassName?: string;
}) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal variant="clip" className={cx("relative overflow-hidden rounded-[22px]", imageClassName?.includes("aspect-") ? null : "aspect-[4/3]", reverse && "lg:order-2", imageClassName)}>
        <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
      </Reveal>
      <div>{children}</div>
    </div>
  );
}

export { cx };
