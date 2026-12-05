import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { getSiteData } from "@/lib/v/data";
import { secteurs, services } from "@/lib/site/nav";
import { Button, Reveal } from "./ui";

/** Grand bandeau d'appel à l'action, en bas des pages. */
export async function CtaBand({ title, text }: { title?: string; text?: string } = {}) {
  const site = await getSiteData();
  const a = site.accueil;
  return (
    <section className="py-20 sm:py-28">
      <div className="v-wrap">
        <div className="grain relative overflow-hidden rounded-[28px] border border-[var(--g)]/25 bg-[linear-gradient(135deg,#1d2b20_0%,#121a14_55%,#0d1410_100%)] p-8 sm:p-14 lg:p-20">
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[var(--g)]/10 blur-3xl" aria-hidden />
          <div className="relative grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <Reveal>
                <h2 className="display text-[2.5rem] sm:text-[3.6rem] lg:text-[4.4rem]">{title ?? a.ctaTitre ?? "Besoin d'un débarras ?"}</h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--v-muted)]">
                  {text ?? a.ctaTexte ?? "Contactez-nous dès maintenant pour un devis gratuit et sans engagement. Intervention rapide dans toute la Corse."}
                </p>
              </Reveal>
              <Reveal delay={200} className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button href="/contact" size="lg" arrow>
                  {a.boutonDevis ?? "Devis gratuit"}
                </Button>
                <Button href={site.phoneHref} variant="outline" size="lg">
                  <Phone className="h-4 w-4" aria-hidden /> {site.phone}
                </Button>
              </Reveal>
            </div>
            <Reveal delay={260}>
              <ul className="space-y-5 border-t border-[var(--v-line)] pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <li>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--v-muted)]">Téléphone</p>
                  <a href={site.phoneHref} className="num mt-1 block text-2xl font-bold hover:text-[var(--g)]">{site.phone}</a>
                </li>
                <li>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--v-muted)]">Email</p>
                  <a href={`mailto:${site.email}`} className="mt-1 block break-all text-lg font-semibold hover:text-[var(--g)]">{site.email}</a>
                </li>
                <li>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--v-muted)]">Secteur</p>
                  <p className="mt-1 text-lg font-semibold">Basés à {site.city}, partout en Corse</p>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export async function SiteFooter() {
  const site = await getSiteData();
  const cols = [
    { title: "Services", links: [...services, { label: "Tous nos services", href: "/services" }] },
    { title: "Secteurs", links: secteurs },
    {
      title: "Ò Débarras",
      links: [
        { label: "Réalisations", href: "/realisations" },
        { label: "Zones d'intervention", href: "/zones" },
        { label: "Nos valeurs", href: "/valeurs" },
        { label: "Contact et devis", href: "/contact" },
      ],
    },
  ];
  return (
    <footer className="relative overflow-hidden border-t border-[var(--v-line)] bg-[var(--night)] pb-24 text-white md:pb-0">
      <div className="v-wrap grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3" aria-label="Ò Débarras, accueil">
            <Image src="/logo.svg" alt="" width={32} height={48} className="h-11 w-auto invert" />
            <span className="text-xl font-extrabold [font-stretch:115%]">Ò DÉBARRAS</span>
          </Link>
          <p className="mt-5 max-w-xs leading-relaxed text-white/60">
            {site.accueil.piedTexte ?? "Votre partenaire de confiance pour tous vos besoins de débarras en Corse depuis 2020."}
          </p>
          <ul className="mt-6 space-y-2.5 text-white/80">
            <li>
              <a href={site.phoneHref} className="num inline-flex items-center gap-2.5 hover:text-[var(--g)]">
                <Phone className="h-4 w-4 text-[var(--g)]" aria-hidden /> {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 break-all hover:text-[var(--g)]">
                <Mail className="h-4 w-4 shrink-0 text-[var(--g)]" aria-hidden /> {site.email}
              </a>
            </li>
            <li className="inline-flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-[var(--g)]" aria-hidden /> {site.city}, Corse
            </li>
          </ul>
          <div className="mt-6 flex gap-2">
            {[
              { href: site.instagram, label: "Instagram", icon: Instagram },
              { href: site.facebook, label: "Facebook", icon: Facebook },
            ]
              .filter((s) => s.href)
              .map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-[var(--g)] hover:text-[var(--g)]"
                  aria-label={s.label}
                >
                  <s.icon className="h-[18px] w-[18px]" aria-hidden />
                </a>
              ))}
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--g)]">{c.title}</h2>
            <ul className="mt-5 space-y-3">
              {c.links.map((l) => (
                <li key={l.href + l.label}>
                  <Link href={l.href} className="group inline-flex items-center gap-1 text-white/75 transition-colors hover:text-white">
                    {l.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="v-wrap select-none overflow-hidden" aria-hidden>
        <p className="display translate-y-[18%] whitespace-nowrap text-center text-[min(10vw,8.6rem)] leading-none text-white/[0.045]">Ò&nbsp;DÉBARRAS</p>
      </div>

      <div className="border-t border-white/[0.08]">
        <div className="v-wrap flex flex-col gap-3 py-6 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Ò Débarras · Débarras en Corse depuis 2020</span>
          <span className="flex gap-5">
            <Link href="/mentions-legales" className="hover:text-white">Mentions légales</Link>
            <Link href="/cgu" className="hover:text-white">CGU</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}

/** Barre d'appel fixe en bas de l'écran, sur téléphone */
export async function MobileCallBar() {
  const site = await getSiteData();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1.15fr] gap-2 border-t border-white/[0.08] bg-[#0d1410]/90 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden">
      <a href="/contact" className="flex h-12 items-center justify-center rounded-[10px] border border-white/15 font-semibold text-white">
        Devis gratuit
      </a>
      <a href={site.phoneHref} className="flex h-12 items-center justify-center gap-2 rounded-[10px] bg-[var(--g)] font-semibold text-[#121a14]">
        <Phone className="h-4 w-4" aria-hidden /> Appeler
      </a>
    </div>
  );
}
