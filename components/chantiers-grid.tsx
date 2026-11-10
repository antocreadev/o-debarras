"use client";

import { useMemo, useState } from "react";
import { chantiers } from "@/lib/chantiers";
import { ChantierCard } from "@/components/home/carnet";
import { cn } from "@/lib/utils";

export function ChantiersGrid() {
  const secteurs = useMemo(
    () => Array.from(new Set(chantiers.map((c) => c.secteur))),
    [],
  );
  const [filtre, setFiltre] = useState<string | null>(null);
  const list = filtre ? chantiers.filter((c) => c.secteur === filtre) : chantiers;

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par secteur">
        {[null, ...secteurs].map((s) => (
          <button
            key={s ?? "tous"}
            type="button"
            aria-pressed={filtre === s}
            onClick={() => setFiltre(s)}
            className={cn(
              "h-10 rounded-md border px-4 text-[0.95rem] font-medium transition-colors",
              filtre === s
                ? "border-maquis-900 bg-maquis-900 text-plaque"
                : "border-maquis-300 hover:border-maquis-900",
            )}
          >
            {s ?? "Toute la Corse"}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-maquis-700" aria-live="polite">
        {list.length} chantier{list.length > 1 ? "s" : ""}
      </p>
      <ul className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => (
          <li key={c.slug}>
            <ChantierCard c={c} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" />
          </li>
        ))}
      </ul>
    </div>
  );
}
