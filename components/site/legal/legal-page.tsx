import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, ChevronRight } from "lucide-react";
import { Words } from "../page-hero";
import { Kicker } from "../ui";
import { LegalToc } from "./legal-toc";

export type LegalSection = { id: string; title: string; body: ReactNode };

/**
 * Gabarit des pages légales : ouverture sobre (texte seul, place pour l'en-tête fixe),
 * puis le texte en colonne de lecture `prose-site` et un sommaire ancré, collant sur grand écran.
 */
export function LegalPage({
  title,
  intro,
  updated,
  breadcrumb,
  related,
  sections,
}: {
  title: string;
  intro?: ReactNode;
  /** date de dernière mise à jour, affichée dans l'ouverture */
  updated?: string;
  breadcrumb: string;
  /** lien vers l'autre page légale */
  related?: { label: string; href: string };
  sections: LegalSection[];
}) {
  return (
    <>
      <section className="grain relative isolate overflow-hidden border-b border-[var(--v-line)] bg-[var(--night)] text-white">
        <div className="pointer-events-none absolute -right-32 -top-40 -z-10 h-[28rem] w-[28rem] rounded-full bg-[var(--g)]/[0.07] blur-3xl" aria-hidden />
        <div className="v-wrap pb-12 pt-[calc(76px+3rem)] sm:pb-16 sm:pt-[calc(76px+4.5rem)] lg:pb-20">
          <nav aria-label="Fil d'Ariane" className="fade-up" style={{ ["--d" as string]: "100ms" }}>
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/60">
              <li>
                <Link href="/" className="hover:text-[var(--g)]">
                  Accueil
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-white/35" aria-hidden />
                <span className="text-white/90" aria-current="page">
                  {breadcrumb}
                </span>
              </li>
            </ol>
          </nav>
          <div className="fade-up mt-10" style={{ ["--d" as string]: "150ms" }}>
            <Kicker>Informations légales</Kicker>
          </div>
          <h1 className="display mt-6 max-w-4xl text-[2.35rem] sm:text-[3.5rem] lg:text-[4.25rem]">
            <Words text={title} />
          </h1>
          {intro ? (
            <div className="fade-up mt-6 max-w-2xl text-lg leading-relaxed text-white/75" style={{ ["--d" as string]: "550ms" }}>
              {intro}
            </div>
          ) : null}
          {updated || related ? (
            <div
              className="fade-up mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between"
              style={{ ["--d" as string]: "700ms" }}
            >
              {updated ? (
                <p className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-[var(--g)]" aria-hidden /> Mise à jour le {updated}
                </p>
              ) : null}
              {related ? (
                <Link href={related.href} className="arrow-link inline-flex items-center gap-2 font-semibold text-[var(--g)] hover:text-[#ebc06a]">
                  {related.label} <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      <div className="v-wrap py-12 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[17rem_minmax(0,1fr)] xl:gap-24">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <LegalToc items={sections.map(({ id, title }) => ({ id, title }))} />
          </aside>
          <article className="prose-site min-w-0 max-w-[44rem] space-y-14 sm:space-y-16 [&>section>h2:first-child]:mt-0">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-titre`} className="scroll-mt-28">
                <h2 id={`${s.id}-titre`}>
                  <span className="num mr-1 text-[var(--g)]">{i + 1}.</span> {s.title}
                </h2>
                {s.body}
              </section>
            ))}
          </article>
        </div>
      </div>
    </>
  );
}

/** Tableau d'informations (raison sociale, SIREN…) à l'intérieur du texte légal. */
export function LegalFacts({ rows }: { rows: [ReactNode, ReactNode][] }) {
  return (
    <dl className="mb-6 mt-2 divide-y divide-[var(--v-line)] overflow-hidden rounded-[16px] border border-[var(--v-line)] bg-[var(--card)] text-base">
      {rows.map(([dt, dd], i) => (
        <div key={i} className="grid gap-0.5 px-5 py-3.5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
          <dt className="font-semibold text-[var(--v-ink)]">{dt}</dt>
          <dd className="min-w-0 break-words text-[var(--v-ink)]/85">{dd}</dd>
        </div>
      ))}
    </dl>
  );
}
