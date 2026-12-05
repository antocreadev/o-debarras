import type { ReactNode } from "react";
import { Reveal } from "../ui";

/**
 * Étapes numérotées en colonne, reliées par un trait vertical.
 * Pour les parcours de plus de trois étapes (là où `Steps` passe mal).
 */
export function Timeline({ items }: { items: { title: string; text: ReactNode }[] }) {
  return (
    <ol className="relative">
      {items.map((s, i) => (
        <Reveal as="li" key={s.title} delay={Math.min(i, 4) * 90} className="relative grid grid-cols-[3.2rem_1fr] gap-x-5 pb-10 last:pb-0 sm:gap-x-7">
          {i < items.length - 1 ? (
            <span className="absolute bottom-0 left-[1.6rem] top-[3.2rem] w-px bg-gradient-to-b from-[var(--g)]/50 to-[var(--v-line)]" aria-hidden />
          ) : null}
          <span className="num relative z-10 flex h-[3.2rem] w-[3.2rem] items-center justify-center rounded-full border border-[var(--g)]/50 bg-[var(--v-bg)] text-lg font-bold text-[var(--g)]">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="pt-2.5">
            <h3 className="text-[1.3rem] font-bold tracking-[-0.02em] sm:text-[1.45rem]">{s.title}</h3>
            <div className="mt-2 max-w-xl leading-relaxed text-[var(--v-muted)]">{s.text}</div>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
