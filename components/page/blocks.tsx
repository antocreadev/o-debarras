import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { VillageSign } from "@/components/village-sign";

/* ------------------------------------------------------------------ */
/* Briques des pages secondaires. Mêmes règles que l'accueil :         */
/* titres Barlow Condensed, texte Instrument Sans, fond granit / plaque */
/* / maquis, une seule couleur d'accent (signal) réservée aux panneaux. */
/* ------------------------------------------------------------------ */

export type Crumb = { name: string; href: string };

export function Breadcrumbs({ items, dark }: { items: Crumb[]; dark?: boolean }) {
  return (
    <nav aria-label="Fil d'Ariane">
      <ol className={cn("flex flex-wrap items-center gap-1 text-sm", dark ? "text-plaque/60" : "text-maquis-700")}>
        {items.map((c, i) => (
          <li key={c.href} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden />}
            {i === items.length - 1 ? (
              <span aria-current="page" className={dark ? "text-plaque/90" : "text-encre"}>
                {c.name}
              </span>
            ) : (
              <Link href={c.href} className="hover:underline">
                {c.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

type HeroProps = {
  crumbs: Crumb[];
  title: ReactNode;
  lead?: ReactNode;
  /** Plaque de village affichée au-dessus de l'image (ou seule) */
  sign?: { nom: string; sous?: string; commune?: string };
  image?: { src: string; alt: string; position?: string };
  /** Remplace les boutons par défaut (devis + appel) */
  actions?: ReactNode | false;
  children?: ReactNode;
};

export function PageHero({ crumbs, title, lead, sign, image, actions, children }: HeroProps) {
  const hasAside = Boolean(image || sign);
  return (
    <section className="bg-maquis-900 text-plaque">
      <div
        className={cn(
          "wrap grid gap-12 pb-20 pt-[calc(4.5rem+2.5rem)] lg:pb-24 lg:pt-[calc(4.5rem+3.5rem)]",
          hasAside && "lg:grid-cols-12 lg:items-center lg:gap-8",
        )}
      >
        <div className={cn(hasAside ? "lg:col-span-7" : "max-w-[56rem]")}>
          <Breadcrumbs items={crumbs} dark />
          <h1 className="mt-6 font-display text-[clamp(2.8rem,6.6vw,5.4rem)] font-bold leading-[0.94] tracking-[-0.01em]">
            {title}
          </h1>
          {lead ? (
            <div className="mt-6 max-w-[38rem] text-[1.1875rem] leading-[1.6] text-plaque/80">{lead}</div>
          ) : null}
          {actions === false ? null : (
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              {actions ?? (
                <>
                  <ButtonLink href="/contact" variant="light">
                    Demander un devis gratuit
                  </ButtonLink>
                  <ButtonLink href={site.phoneHref} variant="outline-light">
                    <Phone className="h-[1.1rem] w-[1.1rem]" aria-hidden />
                    {site.phoneDisplay}
                  </ButtonLink>
                </>
              )}
            </div>
          )}
          {children}
        </div>

        {hasAside ? (
          <div className="relative mt-4 lg:col-span-5 lg:mt-8">
            {image ? (
              <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-maquis-950 sm:aspect-[5/4] lg:aspect-[4/5]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 36vw, 100vw"
                  className="object-cover"
                  style={image.position ? { objectPosition: image.position } : undefined}
                />
              </div>
            ) : null}
            {sign ? (
              <div className={cn(image ? "absolute -top-7 left-4 sm:-left-6" : "flex justify-start lg:justify-center")}>
                <VillageSign
                  {...sign}
                  size="lg"
                  className="shadow-[0_18px_40px_-10px_rgb(0_0_0/0.55)]"
                />
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "dark",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "dark" | "light" | "outline" | "outline-light";
  className?: string;
}) {
  const styles = {
    dark: "bg-maquis-900 text-plaque hover:bg-maquis-800",
    light: "bg-plaque text-maquis-900 hover:bg-maquis-100",
    outline: "border border-maquis-300 text-maquis-900 hover:border-maquis-900",
    "outline-light": "border border-plaque/30 text-plaque hover:border-plaque hover:bg-plaque/5",
  }[variant];
  const cls = cn(
    "inline-flex h-14 items-center justify-center gap-2.5 rounded-md px-7 text-[1.05rem] font-semibold transition-colors",
    styles,
    className,
  );
  const external = href.startsWith("http");
  if (href.startsWith("tel:") || href.startsWith("mailto:") || external) {
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

type SectionProps = {
  tone?: "granit" | "plaque" | "maquis";
  title?: ReactNode;
  lead?: ReactNode;
  /** "split" : titre à gauche, contenu à droite ; "stack" : titre au-dessus */
  layout?: "split" | "stack";
  id?: string;
  className?: string;
  children?: ReactNode;
};

export function Section({ tone = "granit", title, lead, layout = "stack", id, className, children }: SectionProps) {
  const toneCls = {
    granit: "bg-granit text-encre",
    plaque: "bg-plaque text-encre",
    maquis: "bg-maquis-900 text-plaque",
  }[tone];
  const leadCls = tone === "maquis" ? "text-plaque/75" : "text-maquis-700";
  const head =
    title || lead ? (
      <div className={layout === "split" ? "lg:col-span-4" : "max-w-[44rem]"}>
        {title ? (
          <h2 className="font-display text-[clamp(2.3rem,4.8vw,3.9rem)] font-bold leading-[0.96]">{title}</h2>
        ) : null}
        {lead ? <div className={cn("mt-5 text-[1.125rem]", leadCls)}>{lead}</div> : null}
      </div>
    ) : null;

  return (
    <section id={id} className={cn(toneCls, "py-20 lg:py-28", className)}>
      <div className={cn("wrap", layout === "split" && "grid gap-12 lg:grid-cols-12 lg:gap-8")}>
        {head}
        <div className={cn(layout === "split" ? "lg:col-span-7 lg:col-start-6" : head ? "mt-12" : "")}>
          {children}
        </div>
      </div>
    </section>
  );
}

/** Liste de lignes titre / texte séparées par des filets */
export function Rows({
  items,
  dark,
  numbered,
}: {
  items: { title: ReactNode; text: ReactNode }[];
  dark?: boolean;
  /** Seulement si les éléments forment une vraie séquence (étapes) */
  numbered?: boolean;
}) {
  return (
    <ol className={cn("border-t", dark ? "border-plaque/15" : "border-maquis-200")}>
      {items.map((it, i) => (
        <li
          key={i}
          className={cn(
            "grid gap-2 border-b py-6 sm:gap-8",
            numbered ? "grid-cols-[3rem_1fr] sm:grid-cols-[4rem_15rem_1fr]" : "sm:grid-cols-[16rem_1fr]",
            dark ? "border-plaque/15" : "border-maquis-200",
          )}
        >
          {numbered ? (
            <span
              aria-hidden
              className={cn("row-span-2 font-display text-[2.6rem] font-bold leading-[0.85] sm:row-span-1", dark ? "text-lichen/70" : "text-maquis-400")}
            >
              {i + 1}
            </span>
          ) : null}
          <h3 className="font-display text-[1.55rem] font-bold leading-tight">{it.title}</h3>
          <div className={cn("text-[1.0rem] leading-[1.65]", dark ? "text-plaque/75" : "text-maquis-700")}>{it.text}</div>
        </li>
      ))}
    </ol>
  );
}

/** Grille de petites fiches (types de biens, publics…) sans ombre ni icône décorative */
export function Tiles({ items, cols = 3 }: { items: { title: ReactNode; text?: ReactNode; href?: string }[]; cols?: 2 | 3 | 4 }) {
  const colCls = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[cols];
  return (
    <ul className={cn("grid gap-px overflow-hidden rounded-md border border-maquis-200 bg-maquis-200", colCls)}>
      {items.map((it, i) => {
        const inner = (
          <>
            <h3 className="font-display text-[1.45rem] font-bold leading-tight">{it.title}</h3>
            {it.text ? <p className="mt-2 text-[0.98rem] text-maquis-700">{it.text}</p> : null}
          </>
        );
        return (
          <li key={i} className="bg-plaque">
            {it.href ? (
              <Link href={it.href} className="block h-full p-6 transition-colors hover:bg-maquis-50">
                {inner}
              </Link>
            ) : (
              <div className="h-full p-6">{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function Faq({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="border-t border-maquis-200">
      {items.map((f) => (
        <details key={f.question} className="group border-b border-maquis-200">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[1.125rem] font-semibold">
            {f.question}
            <span
              aria-hidden
              className="mt-0.5 shrink-0 text-2xl leading-none text-maquis-600 transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="max-w-[44rem] pb-6 text-maquis-700">{f.answer}</p>
        </details>
      ))}
    </div>
  );
}

/** Texte long (mentions légales, CGU) */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-[44rem] [&>p:first-child]:mt-0 [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-4 [&_h2]:mt-14 [&_h2]:font-display [&_h2]:text-[2rem] [&_h2]:font-bold [&_h2]:leading-tight [&_h3]:mb-2 [&_h3]:mt-8 [&_h3]:font-display [&_h3]:text-[1.45rem] [&_h3]:font-bold [&_li]:mt-1.5 [&_p]:mt-4 [&_p]:text-maquis-800 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:text-maquis-800">
      {children}
    </div>
  );
}
