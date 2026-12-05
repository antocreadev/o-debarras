"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

type Item = { id: string; title: string };

/** Sommaire ancré : liste repliable sur téléphone, colonne collante qui suit la section lue sur grand écran. */
export function LegalToc({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((it) => document.getElementById(it.id)).filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;
    // section « en cours » : la première qui traverse la bande haute de l'écran (sous l'en-tête)
    const visibles = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visibles.set(e.target.id, e.isIntersecting));
        const premiere = items.find((it) => visibles.get(it.id));
        if (premiere) setActive(premiere.id);
      },
      { rootMargin: "-96px 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  const liste = (desktop: boolean) => (
    <ol className={desktop ? "mt-5 space-y-0.5 border-l border-[var(--v-line)]" : "mt-2 space-y-0.5 pb-2"}>
      {items.map((it, i) => {
        const on = desktop && active === it.id;
        return (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              aria-current={on ? "location" : undefined}
              className={
                "flex gap-3 py-2 text-[0.95rem] leading-snug transition-colors duration-300 hover:text-[var(--v-ink)] " +
                (desktop ? "-ml-px border-l pl-5 " + (on ? "border-[var(--g)] text-[var(--v-ink)]" : "border-transparent text-[var(--v-muted)]") : "text-[var(--v-muted)]")
              }
            >
              <span className={"num w-5 shrink-0 text-sm " + (on ? "text-[var(--g)]" : "text-[var(--v-muted)]/70")}>{String(i + 1).padStart(2, "0")}</span>
              <span>{it.title}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      <details className="group rounded-[18px] border border-[var(--v-line)] bg-[var(--card)] px-5 lg:hidden [&_summary::-webkit-details-marker]:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold">
          <span>
            Sommaire <span className="font-normal text-[var(--v-muted)]">· {items.length} sections</span>
          </span>
          <ChevronDown className="h-4 w-4 text-[var(--g)] transition-transform duration-300 group-open:rotate-180" aria-hidden />
        </summary>
        <nav aria-label="Sommaire">{liste(false)}</nav>
      </details>

      <nav aria-label="Sommaire" className="hidden lg:block">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--g)]">Sommaire</p>
        {liste(true)}
      </nav>
    </>
  );
}
