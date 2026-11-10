"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Phone } from "lucide-react";
import { heroStops, villagesTraverses } from "@/lib/chantiers";
import { site } from "@/lib/site";
import { VillageSign } from "@/components/village-sign";
import { cn } from "@/lib/utils";

const DURATION = 5200;
const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const stop = heroStops[index];

  const go = useCallback((i: number) => setIndex((i + heroStops.length) % heroStops.length), []);

  useEffect(() => {
    if (reduce || paused) return;
    const t = setTimeout(() => go(index + 1), DURATION);
    return () => clearTimeout(t);
  }, [index, paused, reduce, go]);

  return (
    <section className="relative overflow-hidden bg-maquis-900 text-plaque">
      <div className="wrap grid min-h-[calc(100svh-4.5rem)] items-center gap-12 pb-28 pt-[calc(4.5rem+3rem)] lg:grid-cols-12 lg:gap-8 lg:pb-32 lg:pt-[calc(4.5rem+4rem)]">
        {/* Texte */}
        <div className="lg:col-span-6 xl:col-span-6">
          <h1 className="font-display text-[clamp(3.1rem,8.4vw,6.6rem)] font-bold leading-[0.92] tracking-[-0.015em]">
            Débarras partout en Corse, jusqu'au dernier village.
          </h1>
          <p className="mt-7 max-w-[34rem] text-[1.1875rem] leading-[1.6] text-plaque/80">
            Maisons, appartements, caves, successions, locaux professionnels. On trie, on
            évacue, on redonne ce qui peut encore servir, et on vous rend des lieux vides et
            propres.
          </p>
          <div className="mt-9 flex flex-col gap-3 whitespace-nowrap sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center">
            <Link
              href="/contact"
              className="inline-flex h-14 items-center justify-center rounded-md bg-plaque px-7 text-[1.05rem] font-semibold text-maquis-900 transition-colors hover:bg-maquis-100"
            >
              Demander un devis gratuit
            </Link>
            <a
              href={site.phoneHref}
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-md border border-plaque/30 px-7 text-[1.05rem] font-semibold transition-colors hover:border-plaque hover:bg-plaque/5"
            >
              <Phone className="h-[1.1rem] w-[1.1rem]" aria-hidden />
              Appeler le {site.phoneDisplay}
            </a>
          </div>
          <p className="mt-6 text-[0.95rem] text-lichen">
            Devis gratuit et sans engagement. Intervention possible sous 48 h.
          </p>
        </div>

        {/* La route : un chantier réel à chaque étape */}
        <div
          className="relative lg:col-span-6 lg:pl-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <figure className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-md bg-maquis-950">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={stop.slug}
                  className="absolute inset-0"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0.2 : 0.9, ease }}
                >
                  <Image
                    src={stop.image}
                    alt={`Chantier Ò Débarras à ${stop.village} : ${stop.titre}`}
                    fill
                    priority={index === 0}
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-maquis-950/80 to-transparent" />
            </div>

            {/* Le panneau : change à chaque village */}
            <div className="absolute -top-7 left-4 sm:-left-6 sm:-top-9" aria-live="polite">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={stop.slug}
                  initial={reduce ? { opacity: 0 } : { rotateX: -90, opacity: 0 }}
                  animate={{ rotateX: 0, opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { rotateX: 90, opacity: 0 }}
                  transition={{ duration: reduce ? 0.15 : 0.38, ease }}
                  style={{ transformPerspective: 600, transformOrigin: "50% 0%" }}
                >
                  <VillageSign
                    nom={stop.village}
                    sous={stop.corse}
                    commune={stop.commune}
                    size="lg"
                    className="shadow-[0_18px_40px_-10px_rgb(0_0_0/0.55)]"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={stop.slug}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.3, ease }}
                  className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3"
                >
                  <p className="max-w-[22rem] font-display text-[1.5rem] font-semibold leading-[1.1]">
                    {stop.titre}
                  </p>
                  <dl className="flex gap-5">
                    {stop.chiffres.map((c) => (
                      <div key={c.unite} className="text-right">
                        <dt className="sr-only">{c.unite}</dt>
                        <dd className="font-display text-[2.4rem] font-bold leading-none tabular-nums">
                          {c.valeur}
                        </dd>
                        <dd className="text-[0.8rem] text-plaque/75">{c.unite}</dd>
                      </div>
                    ))}
                  </dl>
                </motion.div>
              </AnimatePresence>
            </figcaption>
          </figure>

          {/* Étapes */}
          <div className="mt-5 flex flex-wrap items-center gap-x-1 gap-y-2" role="tablist" aria-label="Chantiers récents">
            {heroStops.map((s, i) => (
              <button
                key={s.slug}
                type="button"
                role="tab"
                aria-selected={i === index}
                onClick={() => go(i)}
                className={cn(
                  "relative overflow-hidden rounded px-2.5 py-1.5 text-[0.9rem] font-medium transition-colors",
                  i === index ? "text-plaque" : "text-plaque/55 hover:text-plaque/90",
                )}
              >
                {s.village}
                <span className="absolute inset-x-2.5 bottom-0.5 h-[2px] bg-plaque/10" />
                {i === index && (
                  <motion.span
                    key={`${s.slug}-${paused}`}
                    className="absolute bottom-0.5 left-2.5 h-[2px] origin-left bg-signal"
                    style={{ right: "0.625rem" }}
                    initial={{ scaleX: reduce || paused ? 1 : 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: reduce || paused ? 0 : DURATION / 1000, ease: "linear" }}
                  />
                )}
              </button>
            ))}
            <Link
              href="/realisations"
              className="ml-auto px-2.5 py-1.5 text-[0.9rem] font-medium text-lichen underline-offset-4 hover:text-plaque hover:underline"
            >
              Tous les chantiers
            </Link>
          </div>
        </div>
      </div>

      {/* Bandeau : les villages déjà traversés */}
      <div className="marquee absolute inset-x-0 bottom-0 border-t border-plaque/10 bg-maquis-950/60 py-3.5">
        <p className="sr-only">Quelques villages où nous sommes intervenus</p>
        <div className="flex overflow-hidden" aria-hidden>
          <div className="marquee-track flex shrink-0 items-center gap-4 pr-4">
            {[...villagesTraverses, ...villagesTraverses].map((v, i) => (
              <VillageSign key={i} nom={v.nom} sous={v.sous} commune={v.commune} size="xs" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
