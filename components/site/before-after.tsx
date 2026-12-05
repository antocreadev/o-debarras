"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Comparateur avant / après : on fait glisser la poignée (souris, doigt ou clavier).
 * Un vrai curseur <input type="range"> est posé par-dessus pour l'accessibilité.
 */
export function BeforeAfter({
  avant,
  apres,
  alt,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  className = "aspect-[4/5]",
  priority,
}: {
  avant: string;
  apres: string;
  alt: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  const [pos, setPos] = useState(50);
  return (
    <div className={"group/ba relative select-none overflow-hidden bg-[var(--v-alt)] " + className}>
      <Image src={apres} alt={`${alt}, après`} fill sizes={sizes} className="object-cover" priority={priority} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={avant} alt={`${alt}, avant`} fill sizes={sizes} className="object-cover" priority={priority} />
      </div>
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">Avant</span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-[var(--g)] px-2.5 py-1 text-xs font-semibold text-[#121a14]">Après</span>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-white/90 shadow-[0_0_12px_rgba(0,0,0,0.5)]" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#121a14] shadow-lg transition-transform duration-300 group-hover/ba:scale-110">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M9 6l-5 6 5 6M15 6l5 6-5 6" />
          </svg>
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        aria-label={`Comparer avant et après : ${alt}`}
      />
    </div>
  );
}
