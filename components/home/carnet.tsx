"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Instagram } from "lucide-react";
import { chantiers, type Chantier } from "@/lib/chantiers";
import { site } from "@/lib/site";
import { VillageSign } from "@/components/village-sign";

export function ChantierCard({ c, sizes }: { c: Chantier; sizes?: string }) {
  return (
    <article className="group relative flex h-full flex-col pt-5">
      <div className="absolute left-4 top-0 z-10">
        <VillageSign nom={c.village} sous={c.corse} commune={c.commune} size="sm" />
      </div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-maquis-200">
        <Image
          src={c.image}
          alt={`Intervention à ${c.village} : ${c.titre}`}
          fill
          sizes={sizes ?? "(min-width: 1024px) 26rem, 80vw"}
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <h3 className="font-display text-[1.6rem] font-bold leading-[1.05]">{c.titre}</h3>
        <p className="mt-2.5 text-[0.98rem] leading-[1.6] text-maquis-700">{c.recit}</p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-5">
          <dl className="flex gap-6">
            {c.chiffres.map((x) => (
              <div key={x.unite}>
                <dt className="sr-only">{x.unite}</dt>
                <dd className="font-display text-[2rem] font-bold leading-none tabular-nums text-maquis-900">
                  {x.valeur}
                </dd>
                <dd className="text-[0.8rem] text-maquis-700">{x.unite}</dd>
              </div>
            ))}
          </dl>
          <a
            href={c.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-maquis-900 underline decoration-maquis-300 underline-offset-4 hover:decoration-signal"
          >
            <Instagram className="h-4 w-4" aria-hidden />
            La vidéo
            <span className="sr-only"> de l'intervention à {c.village} sur Instagram</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export function CarnetDeRoute() {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 360) + 32), behavior: "smooth" });
  };

  return (
    <section className="overflow-hidden bg-plaque py-24 lg:py-32">
      <div className="wrap">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[40rem]">
            <h2 className="font-display text-[clamp(2.6rem,5.6vw,4.5rem)] font-bold leading-[0.95]">
              Le carnet de route
            </h2>
            <p className="mt-5 text-[1.125rem] text-maquis-700">
              Chaque intervention commence par le panneau du village. Voici les dernières,
              avec les chiffres réels publiés sur notre Instagram.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-md border border-maquis-300 px-5 font-semibold transition-colors hover:border-maquis-900"
            >
              <Instagram className="h-[1.1rem] w-[1.1rem]" aria-hidden />
              Suivre {site.instagramHandle}
            </a>
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Chantiers précédents"
              className="hidden h-12 w-12 items-center justify-center rounded-md border border-maquis-300 transition-colors hover:border-maquis-900 sm:flex"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Chantiers suivants"
              className="hidden h-12 w-12 items-center justify-center rounded-md bg-maquis-900 text-plaque transition-colors hover:bg-maquis-800 sm:flex"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={track}
        className="mt-14 snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ scrollPaddingInline: "max(1rem, calc((100vw - 82rem) / 2 + 2.5rem))" }}
      >
        <ul
          className="flex gap-8 pb-2"
          style={{ paddingInline: "max(1rem, calc((100vw - 82rem) / 2 + 2.5rem))" }}
        >
          {chantiers.map((c) => (
            <li key={c.slug} className="w-[82vw] max-w-[26rem] shrink-0 snap-start">
              <ChantierCard c={c} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
