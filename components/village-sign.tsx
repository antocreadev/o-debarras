import { cn } from "@/lib/utils";

type VillageSignProps = {
  nom: string;
  sous?: string;
  commune?: string;
  /** Panneau de sortie : barre rouge en diagonale */
  sortie?: boolean;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
};

const sizes = {
  xs: "text-[0.7rem] px-[0.9em] py-[0.45em]",
  sm: "text-[0.95rem] px-[1em] py-[0.5em]",
  md: "text-[1.4rem] px-[1.1em] py-[0.55em]",
  lg: "text-[clamp(1.6rem,4.2vw,3.2rem)] px-[1.1em] py-[0.5em]",
};

/**
 * Plaque d'entrée d'agglomération (modèle EB10) : la signature visuelle
 * d'Ò Débarras, qui filme le panneau du village au début de chaque chantier.
 */
export function VillageSign({
  nom,
  sous,
  commune,
  sortie,
  size = "md",
  className,
}: VillageSignProps) {
  return (
    <span
      className={cn(
        "plaque relative inline-flex flex-col items-center justify-center",
        size === "lg" && nom.length > 11
          ? "px-[1.1em] py-[0.5em] text-[clamp(1.3rem,3.2vw,2.5rem)]"
          : sizes[size],
        className,
      )}
    >
      <span className="plaque-nom block">{nom}</span>
      {sous ? (
        <span className="plaque-nom mt-[0.18em] block text-[0.72em] tracking-[0.05em]">
          {sous}
        </span>
      ) : null}
      {commune ? (
        <span className="plaque-sous mt-[0.3em] block text-[0.42em] tracking-[0.01em] italic">
          {commune}
        </span>
      ) : null}
      {sortie ? (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[0.3em]"
        >
          <span className="absolute left-[-10%] top-1/2 h-[0.16em] w-[120%] -translate-y-1/2 -rotate-[14deg] bg-signal" />
        </span>
      ) : null}
    </span>
  );
}
