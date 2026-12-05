import type { CSSProperties } from "react";
import { BeforeAfter } from "../before-after";
import { Reveal } from "../ui";

export type BaItem = {
  titre: string;
  avant: string;
  apres: string;
  alt: string;
  /** sens de la photo d'origine : on garde son format (3:4 ou 4:3), sans rogner */
  sens: "portrait" | "paysage";
};

const RATIO = { portrait: 3 / 4, paysage: 4 / 3 } as const;
const ASPECT = { portrait: "aspect-[3/4]", paysage: "aspect-[4/3]" } as const;
const GAP = 24;

/**
 * Galerie de comparateurs avant / après, rangée par rangée.
 * Dans une rangée, les colonnes sont proportionnelles au format de chaque photo :
 * toutes les vignettes ont la même hauteur (`hauteur`, en px) et aucune n'est recadrée.
 * La rangée est centrée et ne dépasse pas la largeur que demande cette hauteur,
 * ce qui évite d'agrandir les photos (environ 700 px de large à l'origine).
 * Sur téléphone, les vignettes s'empilent, chacune dans son format.
 */
export function BaGallery({ rangees, hauteur = 560 }: { rangees: BaItem[][]; hauteur?: number }) {
  let n = 0;
  return (
    <div className="space-y-10 md:space-y-14">
      {rangees.map((rangee, r) => {
        const somme = rangee.reduce((s, it) => s + RATIO[it.sens], 0);
        const style = {
          maxWidth: `${Math.round(somme * hauteur + GAP * (rangee.length - 1))}px`,
          ["--cols" as string]: rangee.map((it) => `${RATIO[it.sens].toFixed(4)}fr`).join(" "),
        } as CSSProperties;
        return (
          <ul key={r} style={style} className="mx-auto grid gap-x-6 gap-y-10 md:[grid-template-columns:var(--cols)]">
            {rangee.map((it, i) => {
              n += 1;
              return (
                <Reveal as="li" key={it.titre} delay={i * 120}>
                  <figure>
                    <div className="overflow-hidden rounded-[20px] border border-[var(--v-line)]">
                      <BeforeAfter
                        avant={it.avant}
                        apres={it.apres}
                        alt={it.alt}
                        className={ASPECT[it.sens]}
                        sizes={`(min-width: 768px) ${Math.round(RATIO[it.sens] * hauteur)}px, 100vw`}
                      />
                    </div>
                    <figcaption className="mt-4 flex items-baseline gap-3">
                      <span className="num text-sm font-semibold text-[var(--g)]">{String(n).padStart(2, "0")}</span>
                      <span className="text-lg font-bold tracking-[-0.015em]">{it.titre}</span>
                    </figcaption>
                  </figure>
                </Reveal>
              );
            })}
          </ul>
        );
      })}
    </div>
  );
}
