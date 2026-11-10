import Link from "next/link";
import { chantiers } from "@/lib/chantiers";
import { corsicaRegions } from "@/lib/corsica-data";
import { CORSE_H, CORSE_PATH, CORSE_W, projectCorse } from "@/lib/corse-map";

const reperes = [
  { nom: "Bastia", lon: 9.4509, lat: 42.6973, dx: 22, anchor: "start" },
  { nom: "Ajaccio", lon: 8.7386, lat: 41.9192, dx: -20, anchor: "end" },
  { nom: "Calvi", lon: 8.757, lat: 42.567, dx: -12, anchor: "end" },
  { nom: "Corte", lon: 9.149, lat: 42.306, dx: 12, anchor: "start" },
  { nom: "Porto-Vecchio", lon: 9.279, lat: 41.591, dx: 12, anchor: "start" },
  { nom: "Bonifacio", lon: 9.159, lat: 41.387, dx: -12, anchor: "end" },
] as const;

export function CorsicaMap({ className }: { className?: string }) {
  const vus = new Set<string>();
  const points = chantiers.filter((c) => {
    const k = `${c.carte.lon.toFixed(2)},${c.carte.lat.toFixed(2)}`;
    if (vus.has(k)) return false;
    vus.add(k);
    return true;
  });
  return (
    <svg
      viewBox={`-110 -16 ${CORSE_W + 220} ${CORSE_H + 32}`}
      className={className}
      role="img"
      aria-label="Carte de la Corse avec les villages de nos dernières interventions"
    >
      <path d={CORSE_PATH} className="fill-maquis-900" />
      {reperes.map((r) => {
        const p = projectCorse(r.lon, r.lat);
        return (
          <g key={r.nom}>
            <circle cx={p.x} cy={p.y} r={4.5} className="fill-maquis-500" />
            <text
              x={p.x + r.dx}
              y={p.y + 5}
              textAnchor={r.anchor}
              className="fill-maquis-800 stroke-granit font-sans text-[22px] font-medium [paint-order:stroke] [stroke-width:6px]"
            >
              {r.nom}
            </text>
          </g>
        );
      })}
      {points.map((c) => {
        const p = projectCorse(c.carte.lon, c.carte.lat);
        return (
          <g key={c.slug}>
            <title>{`${c.village} : ${c.titre}`}</title>
            <circle cx={p.x} cy={p.y} r={9} className="fill-plaque stroke-signal" strokeWidth={4} />
          </g>
        );
      })}
    </svg>
  );
}

export function ZonesHome() {
  return (
    <section className="py-24 lg:py-32">
      <div className="wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="order-2 mx-auto w-full max-w-[24rem] lg:order-1 lg:col-span-5 lg:max-w-[26rem]">
          <CorsicaMap className="h-auto w-full" />
        </div>
        <div className="order-1 lg:order-2 lg:col-span-7 lg:col-start-6">
          <h2 className="font-display text-[clamp(2.6rem,5.6vw,4.5rem)] font-bold leading-[0.95]">
            Du Cap Corse à Bonifacio
          </h2>
          <p className="mt-5 max-w-[36rem] text-[1.125rem] text-maquis-700">
            Les points rouges sont nos dernières interventions. Villages isolés, routes de
            montagne, ruelles de citadelle : on prépare la logistique pour que l'éloignement ne
            soit pas votre problème.
          </p>
          <ul className="mt-10 grid gap-x-8 sm:grid-cols-2">
            {corsicaRegions.map((r) => (
              <li key={r.slug} className="border-t border-maquis-200">
                <Link
                  href={`/zones/${r.slug}`}
                  className="group flex items-baseline justify-between gap-4 py-3.5"
                >
                  <span className="font-semibold group-hover:underline group-hover:decoration-signal group-hover:decoration-2 group-hover:underline-offset-4">
                    {r.name}
                  </span>
                  <span className="text-sm italic text-maquis-600">{r.corseName}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
