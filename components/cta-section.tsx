import Link from "next/link";
import { Mail } from "lucide-react";
import { site } from "@/lib/site";

export function CTASection({
  title = "Un débarras à prévoir ?",
  text = "Décrivez-nous les lieux, envoyez quelques photos si vous pouvez : on vous répond avec un devis gratuit et sans engagement.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-maquis-900 py-24 text-plaque lg:py-32">
      <div className="wrap grid items-end gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <h2 className="font-display text-[clamp(2.6rem,5.6vw,4.5rem)] font-bold leading-[0.95]">
            {title}
          </h2>
          <p className="mt-5 max-w-[32rem] text-[1.125rem] text-plaque/75">{text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex h-14 items-center justify-center rounded-md bg-plaque px-7 font-semibold text-maquis-900 transition-colors hover:bg-maquis-100"
            >
              Demander un devis gratuit
            </Link>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex h-14 items-center justify-center gap-2 rounded-md border border-plaque/30 px-7 font-semibold transition-colors hover:border-plaque"
            >
              <Mail className="h-[1.1rem] w-[1.1rem]" aria-hidden />
              {site.email}
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 lg:justify-self-end">
          <p className="mb-3 text-lichen">Ou directement par téléphone</p>
          <a
            href={site.phoneHref}
            className="plaque inline-flex flex-col whitespace-nowrap px-[0.6em] py-[0.3em] text-[clamp(2rem,4.6vw,3.6rem)] transition-transform hover:-translate-y-1"
          >
            <span className="plaque-nom tabular-nums tracking-[0.03em]">{site.phoneDisplay}</span>
            <span className="plaque-sous mt-1 text-[0.24em] italic">Partout en Corse</span>
          </a>
        </div>
      </div>
    </section>
  );
}
