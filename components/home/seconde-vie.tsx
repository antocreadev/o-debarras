import Image from "next/image";

const routes = [
  {
    title: "Ce qui peut resservir",
    text: "Meubles, vaisselle, électroménager, vêtements en bon état : on les donne à des associations pour qu'ils servent à nouveau.",
  },
  {
    title: "Ce qui se recycle",
    text: "Chaque matière part dans sa filière. La laine de verre, par exemple, va dans une recyclerie spécialisée.",
  },
  {
    title: "Le reste",
    text: "Évacué vers des déchetteries et des centres agréés. Rien n'est déposé n'importe où.",
  },
];

export function SecondeVie() {
  return (
    <section className="py-24 lg:py-32">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <h2 className="font-display text-[clamp(2.6rem,5.6vw,4.5rem)] font-bold leading-[0.95]">
            Rien ne part sans être trié
          </h2>
          <p className="mt-5 max-w-[34rem] text-[1.125rem] text-maquis-700">
            Nous ne sommes pas une association, nous sommes une entreprise. Mais on a choisi de
            mettre le réemploi et le recyclage au cœur du métier. Ce que vous nous confiez
            continue son histoire ailleurs.
          </p>

          <dl className="mt-12 divide-y divide-maquis-200 border-y border-maquis-200">
            {routes.map((r) => (
              <div key={r.title} className="grid gap-1 py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="font-display text-[1.45rem] font-bold leading-tight">{r.title}</dt>
                <dd className="text-[0.98rem] text-maquis-700">{r.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-5 lg:col-start-8">
          <div className="relative col-span-2 aspect-[4/3] overflow-hidden rounded-md">
            <Image
              src="/chantiers/tri-garage.webp"
              alt="Tri en cours dans un garage : meubles mis de côté, encombrants emballés"
              fill
              sizes="(min-width: 1024px) 34vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-md">
            <Image
              src="/chantiers/associations.webp"
              alt="Mobilier trié et mis de côté pour une association"
              fill
              sizes="(min-width: 1024px) 17vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-md">
            <Image
              src="/chantiers/fourgon-plein.webp"
              alt="Fourgon rempli de cartons triés"
              fill
              sizes="(min-width: 1024px) 17vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
