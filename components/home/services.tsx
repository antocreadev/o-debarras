"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const items = [
  {
    name: "Particuliers",
    href: "/services/particuliers",
    text: "Maison, appartement, cave, grenier, garage. Après un décès, une vente, un départ en maison de retraite ou avant des travaux.",
    avant: "/particulier-1.png",
    apres: "/particulier-1-1.png",
    alt: "une chambre remplie de sacs et de meubles",
    altApres: "la même chambre vide, sol dégagé",
  },
  {
    name: "Syndrome de Diogène",
    href: "/services/diogene",
    text: "Des logements très encombrés, parfois depuis des décennies. On intervient avec discrétion, sans jugement, en tenue de protection quand il le faut.",
    avant: "/diogene-1-1.png",
    apres: "/diogene-1.png",
    alt: "une pièce envahie d'objets accumulés",
    altApres: "la même pièce entièrement vidée",
  },
  {
    name: "Professionnels",
    href: "/services/professionnels",
    text: "Locaux commerciaux, bureaux, archives à détruire, biens vendus par une agence, un notaire ou un mandataire judiciaire.",
    avant: "/pro-1-1.png",
    apres: "/pro-1.png",
    alt: "un bureau encombré de mobilier et de cartons",
    altApres: "le même bureau vide et propre",
  },
];

function ServiceCard({ item }: { item: (typeof items)[number] }) {
  const [apres, setApres] = useState(false);
  return (
    <article className="flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-maquis-200">
        <Image
          src={item.avant}
          alt={`Avant : ${item.alt}`}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top"
        />
        <Image
          src={item.apres}
          alt={`Après : ${item.altApres}`}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top transition-[clip-path] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ clipPath: apres ? "inset(0 0 0 0)" : "inset(0 0 0 100%)" }}
        />
        <div className="absolute bottom-3 left-3 flex rounded-md bg-maquis-950/70 p-1 text-sm font-medium text-plaque backdrop-blur-sm">
          <button
            type="button"
            aria-pressed={!apres}
            onClick={() => setApres(false)}
            className={cn("rounded px-3 py-1.5 transition-colors", !apres && "bg-plaque text-maquis-900")}
          >
            Avant
          </button>
          <button
            type="button"
            aria-pressed={apres}
            onClick={() => setApres(true)}
            className={cn("rounded px-3 py-1.5 transition-colors", apres && "bg-plaque text-maquis-900")}
          >
            Après
          </button>
        </div>
      </div>
      <h3 className="mt-6 font-display text-[2.1rem] font-bold leading-none">{item.name}</h3>
      <p className="mt-3 max-w-[30rem] text-maquis-700">{item.text}</p>
      <Link
        href={item.href}
        className="mt-4 self-start font-semibold text-maquis-900 underline decoration-maquis-300 decoration-2 underline-offset-[5px] transition-colors hover:decoration-signal"
      >
        Débarras {item.name === "Syndrome de Diogène" ? "Diogène" : item.name.toLowerCase()}
      </Link>
    </article>
  );
}

export function ServicesHome() {
  return (
    <section className="py-24 lg:py-32">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="font-display text-[clamp(2.6rem,5.6vw,4.5rem)] font-bold leading-[0.95] lg:col-span-6">
            Ce qu'on débarrasse
          </h2>
          <p className="max-w-[36rem] text-[1.125rem] text-maquis-700 lg:col-span-5 lg:col-start-8">
            Du garage rempli depuis des années à la maison de village sur trois étages. On
            s'occupe de tout : tri, manutention, évacuation, nettoyage.
          </p>
        </div>
        <div className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <ServiceCard key={item.href} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
