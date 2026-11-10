"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  alt?: string;
  className?: string;
}

/** Comparateur avant / après : glisser la poignée, ou flèches du clavier. */
export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Avant",
  afterLabel = "Après",
  alt = "débarras réalisé par Ò Débarras en Corse",
  className,
}: BeforeAfterSliderProps) {
  const [pos, setPos] = useState(50);
  const id = useId();

  return (
    <div
      className={cn(
        "group relative aspect-[4/3] w-full select-none overflow-hidden rounded-md bg-maquis-200",
        className,
      )}
    >
      <Image
        src={afterImage}
        alt={`Après : ${alt}`}
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover"
      />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image
          src={beforeImage}
          alt={`Avant : ${alt}`}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <span className="pointer-events-none absolute left-3 top-3 rounded bg-maquis-950/75 px-2.5 py-1 text-sm font-semibold text-plaque">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded bg-plaque px-2.5 py-1 text-sm font-semibold text-maquis-900">
        {afterLabel}
      </span>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-plaque"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-plaque shadow-[0_6px_20px_rgb(0_0_0/0.3)] ring-[3px] ring-signal">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-maquis-900">
            <path d="M6 4 1.5 9 6 14M12 4l4.5 5-4.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      <label htmlFor={id} className="sr-only">
        Comparer avant et après
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
