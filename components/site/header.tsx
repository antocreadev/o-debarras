"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Facebook, Instagram, Menu, Phone, X } from "lucide-react";
import { nav } from "@/lib/site/nav";

/** En-tête : transparent sur l'ouverture (vidéo ou photo), puis fond nuit flouté au défilement. */
export function SiteHeader({ phone, phoneHref, facebook, instagram }: { phone: string; phoneHref: string; facebook?: string; instagram?: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const actif = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.split("/").slice(0, 2).join("/")));

  return (
    <header
      className={
        "fixed inset-x-0 top-0 z-50 text-white transition-[background-color,border-color,backdrop-filter] duration-500 " +
        (scrolled || open ? "border-b border-white/[0.07] bg-[#0d1410]/80 backdrop-blur-xl" : "border-b border-transparent bg-transparent")
      }
    >
      <div className="v-wrap flex h-[76px] items-center justify-between gap-6">
        <Link href="/" className="relative z-10 flex items-center gap-3" aria-label="Ò Débarras, accueil">
          <Image src="/logo.svg" alt="" width={30} height={45} className="h-10 w-auto invert" priority />
          <span className="text-[1.05rem] font-extrabold tracking-[0.02em] [font-stretch:115%]">Ò DÉBARRAS</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
          {nav.map((n) =>
            n.children ? (
              <div key={n.label} className="group relative">
                <button
                  type="button"
                  className={
                    "flex h-11 items-center gap-1 rounded-lg px-3.5 text-[0.95rem] font-medium transition-colors hover:text-[var(--g)] " +
                    (actif(n.href) ? "text-[var(--g)]" : "text-white/85")
                  }
                  aria-haspopup="true"
                >
                  {n.label} <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden />
                </button>
                <div className="invisible absolute left-1/2 top-full w-[19rem] -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <ul className="overflow-hidden rounded-2xl border border-white/10 bg-[#121a14]/95 p-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl">
                    {n.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="group/item flex items-start justify-between gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-white/[0.06]">
                          <span>
                            <span className="block font-semibold text-white group-hover/item:text-[var(--g)]">{c.label}</span>
                            {c.text ? <span className="mt-0.5 block text-sm text-white/55">{c.text}</span> : null}
                          </span>
                          <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-white/30 transition-colors group-hover/item:text-[var(--g)]" aria-hidden />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                key={n.href}
                href={n.href}
                className={
                  "flex h-11 items-center rounded-lg px-3.5 text-[0.95rem] font-medium transition-colors hover:text-[var(--g)] " +
                  (actif(n.href) ? "text-[var(--g)]" : "text-white/85")
                }
              >
                {n.label}
              </Link>
            ),
          )}
        </nav>

        <div className="relative z-10 flex items-center gap-2">
          <a
            href={phoneHref}
            className="hidden h-11 items-center gap-2 rounded-[10px] bg-[var(--g)] px-4 text-[0.95rem] font-semibold text-[#121a14] transition-colors hover:bg-[#ebc06a] sm:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden /> <span className="num">{phone}</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="flex h-11 w-11 items-center justify-center rounded-lg lg:hidden"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Menu mobile plein écran */}
      <div
        id="menu-mobile"
        className={
          "fixed inset-x-0 bottom-0 top-[76px] overflow-y-auto bg-[#0d1410] transition-[opacity,visibility] duration-300 lg:hidden " +
          (open ? "visible opacity-100" : "invisible opacity-0")
        }
      >
        <nav className="v-wrap pb-32 pt-4" aria-label="Navigation mobile">
          <ul>
            <li className={open ? "fade-up" : ""} style={{ ["--d" as string]: "0ms" }}>
              <Link href="/" className="block border-b border-white/[0.08] py-4 text-2xl font-bold">
                Accueil
              </Link>
            </li>
            {nav.map((n, i) => (
              <li key={n.label} className={open ? "fade-up" : ""} style={{ ["--d" as string]: `${(i + 1) * 45}ms` }}>
                {n.children ? (
                  <details className="group border-b border-white/[0.08] [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-2xl font-bold">
                      {n.label} <ChevronDown className="h-5 w-5 text-[var(--g)] transition-transform group-open:rotate-180" aria-hidden />
                    </summary>
                    <ul className="pb-4">
                      {n.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="block py-2.5 text-lg text-white/75">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link href={n.href} className="block border-b border-white/[0.08] py-4 text-2xl font-bold">
                    {n.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <a href={phoneHref} className="mt-8 flex h-14 items-center justify-center gap-2 rounded-[12px] bg-[var(--g)] text-lg font-semibold text-[#121a14]">
            <Phone className="h-5 w-5" aria-hidden /> Appeler le <span className="num">{phone}</span>
          </a>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {[
              { href: facebook, label: "Facebook", Icone: Facebook },
              { href: instagram, label: "Instagram", Icone: Instagram },
            ]
              .filter((r) => r.href)
              .map(({ href, label, Icone }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center gap-2 rounded-[12px] border border-white/15 font-semibold text-white/85">
                  <Icone className="h-4 w-4" aria-hidden /> {label}
                </a>
              ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
