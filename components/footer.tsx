import Link from "next/link";
import { Facebook, Instagram, Mail, Phone } from "lucide-react";
import { corsicaRegions, allCities } from "@/lib/corsica-data";
import { sectors, services, site } from "@/lib/site";
import { Logo } from "@/components/navigation";
import { VillageSign } from "@/components/village-sign";

const entreprise = [
  { name: "Nos chantiers", href: "/realisations" },
  { name: "Nos valeurs", href: "/valeurs" },
  { name: "Zones d'intervention", href: "/zones" },
  { name: "Contact et devis", href: "/contact" },
];

function Col({ title, items }: { title: string; items: readonly { name: string; href: string }[] }) {
  return (
    <div>
      <h2 className="font-sans text-sm font-semibold text-lichen">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="text-plaque/85 transition-colors hover:text-plaque hover:underline">
              {i.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-maquis-950 text-plaque">
      <div className="wrap pb-10 pt-20">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-[22rem] text-plaque/70">
              Entreprise de débarras installée en Corse depuis 2020. Particuliers et
              professionnels, partout sur l'île.
            </p>
            <ul className="mt-7 space-y-3">
              <li>
                <a href={site.phoneHref} className="flex items-center gap-3 font-semibold hover:underline">
                  <Phone className="h-4 w-4 text-lichen" aria-hidden />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:underline">
                  <Mail className="h-4 w-4 text-lichen" aria-hidden />
                  {site.email}
                </a>
              </li>
            </ul>
            <div className="mt-7 flex gap-3">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram d'Ò Débarras"
                className="flex h-11 w-11 items-center justify-center rounded-md border border-plaque/20 transition-colors hover:border-plaque"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook d'Ò Débarras"
                className="flex h-11 w-11 items-center justify-center rounded-md border border-plaque/20 transition-colors hover:border-plaque"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            <Col title="Services" items={[{ name: "Tous nos services", href: "/services" }, ...services]} />
            <Col title="Pour qui" items={sectors} />
            <Col title="Ò Débarras" items={entreprise} />
          </div>
        </div>

        {/* Index des zones : utile aux moteurs de recherche, discret à l'œil */}
        <details className="group mt-16 border-t border-plaque/10 pt-6">
          <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-lichen">
            Toutes nos zones et communes d'intervention
            <span className="text-xl leading-none transition-transform group-open:rotate-45" aria-hidden>
              +
            </span>
          </summary>
          <div className="mt-8 grid gap-10 lg:grid-cols-12">
            <ul className="space-y-2 lg:col-span-3">
              {corsicaRegions.map((r) => (
                <li key={r.slug}>
                  <Link href={`/zones/${r.slug}`} className="text-plaque/85 hover:underline">
                    {r.name}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="columns-2 gap-6 text-sm sm:columns-3 lg:col-span-9 lg:columns-5">
              {allCities.map((c, i) => (
                <li key={`${c.slug}-${i}`} className="break-inside-avoid py-0.5">
                  <Link href={`/zones/villes/${c.slug}`} className="text-plaque/60 hover:text-plaque">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </details>

        <div className="mt-14 flex flex-col items-start justify-between gap-8 border-t border-plaque/10 pt-8 sm:flex-row sm:items-center">
          <VillageSign nom="Ò Débarras" commune="À bientôt sur la route" sortie size="md" />
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-plaque/60">
            <span>© {new Date().getFullYear()} Ò Débarras</span>
            <Link href="/mentions-legales" className="hover:text-plaque">
              Mentions légales
            </Link>
            <Link href="/cgu" className="hover:text-plaque">
              CGU
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
