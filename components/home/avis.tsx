import { Star } from "lucide-react";
import { googleReviews } from "@/data/reviews";
import { site } from "@/lib/site";

const pick = (name: string) => googleReviews.find((r) => r.name.startsWith(name));

const featured = pick("Joseph Marchioni");

function Stars() {
  return (
    <span className="flex gap-0.5" aria-label="5 étoiles sur 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-maquis-900 text-maquis-900" aria-hidden />
      ))}
    </span>
  );
}

export function AvisHome() {
  const rest = googleReviews
    .filter((r) => r !== featured && r.description.length < 140)
    .slice(0, 6);

  return (
    <section className="bg-plaque py-24 lg:py-32">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[clamp(2.6rem,5.6vw,4.5rem)] font-bold leading-[0.95]">
              Ce qu'en disent nos clients
            </h2>
            <p className="mt-5 text-maquis-700">Avis publiés sur Google, tous à cinq étoiles.</p>
            <a
              href={site.googleReviews}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex h-12 items-center rounded-md border border-maquis-300 px-5 font-semibold transition-colors hover:border-maquis-900"
            >
              Lire tous les avis Google
            </a>
          </div>

          {featured ? (
            <figure className="lg:col-span-7 lg:col-start-6">
              <Stars />
              <blockquote className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08]">
                « {featured.description} »
              </blockquote>
              <figcaption className="mt-5 text-maquis-700">{featured.name}</figcaption>
            </figure>
          ) : null}
        </div>

        <ul className="mt-20 grid gap-x-8 gap-y-10 border-t border-maquis-200 pt-12 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((r) => (
            <li key={r.name}>
              <figure>
                <Stars />
                <blockquote className="mt-3 text-[1.0625rem] leading-[1.6]">« {r.description} »</blockquote>
                <figcaption className="mt-3 text-sm text-maquis-700">{r.name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
