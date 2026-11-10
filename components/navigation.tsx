"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { services, sectors, site } from "@/lib/site";
import { cn } from "@/lib/utils";

type Menu = "services" | "secteurs" | null;

const links = [
  { name: "Chantiers", href: "/realisations" },
  { name: "Zones", href: "/zones" },
  { name: "Nos valeurs", href: "/valeurs" },
  { name: "Contact", href: "/contact" },
];

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Ò Débarras, retour à l'accueil"
      className={cn("group flex items-center gap-2.5", className)}
    >
      <Image
        src="/logo.svg"
        alt=""
        width={40}
        height={60}
        className="h-11 w-auto invert transition-transform duration-300 group-hover:-rotate-6"
        priority
      />
      <span className="font-display text-[1.65rem] font-extrabold uppercase leading-none tracking-[0.02em]">
        Ò Débarras
      </span>
    </Link>
  );
}

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<Menu>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setMenu(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(null);
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
    setMenu(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname?.startsWith(href + "/");

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 bg-maquis-900 text-plaque transition-shadow duration-300",
        scrolled && "shadow-[0_1px_0_rgb(255_255_255/0.08),0_8px_24px_rgb(0_0_0/0.18)]",
      )}
    >
      <div ref={navRef} className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Navigation principale" className="hidden items-center gap-0.5 whitespace-nowrap lg:flex">
          {(["services", "secteurs"] as const).map((key) => {
            const items = key === "services" ? services : sectors;
            const label = key === "services" ? "Services" : "Secteurs";
            const active = pathname?.startsWith("/" + key);
            return (
              <div key={key} className="relative">
                <button
                  type="button"
                  aria-expanded={menu === key}
                  aria-controls={`menu-${key}`}
                  onClick={() => setMenu(menu === key ? null : key)}
                  className={cn(
                    "flex items-center gap-1 rounded-md px-2.5 py-2 text-[0.95rem] font-medium text-plaque/80 transition-colors hover:text-plaque",
                    (active || menu === key) && "text-plaque",
                  )}
                >
                  {label}
                  <ChevronDown
                    className={cn("h-4 w-4 transition-transform", menu === key && "rotate-180")}
                  />
                </button>
                <AnimatePresence>
                  {menu === key && (
                    <motion.div
                      id={`menu-${key}`}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.16 }}
                      className="absolute left-0 top-full mt-3 w-[22rem] rounded-lg bg-plaque p-2 text-encre shadow-[0_20px_50px_-12px_rgb(18_35_21/0.45)]"
                    >
                      {items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={cn(
                            "block rounded-md px-3 py-2.5 transition-colors hover:bg-maquis-100",
                            isActive(item.href) && "bg-maquis-100",
                          )}
                        >
                          <span className="block font-semibold">{item.name}</span>
                          {"description" in item ? (
                            <span className="block text-sm text-maquis-700">
                              {item.description}
                            </span>
                          ) : null}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={cn(
                "rounded-md px-2.5 py-2 text-[0.95rem] font-medium text-plaque/80 transition-colors hover:text-plaque",
                isActive(l.href) && "text-plaque underline decoration-signal decoration-2 underline-offset-[6px]",
              )}
            >
              {l.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.phoneHref}
            className="plaque hidden items-center gap-2 whitespace-nowrap px-3 py-1.5 text-[1.15rem] font-bold tracking-[0.04em] transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden />
            {site.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="-mr-2 rounded-md p-2 lg:hidden"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
          >
            {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto bg-maquis-900 lg:hidden"
          >
            <nav aria-label="Navigation mobile" className="wrap flex flex-col gap-8 pb-28 pt-6">
              <div>
                <p className="mb-2 text-sm text-lichen">Services</p>
                {services.map((s) => (
                  <Link
                    key={s.href}
                    href={s.href}
                    className="block py-1.5 font-display text-[2rem] font-bold leading-tight"
                  >
                    {s.name}
                  </Link>
                ))}
              </div>
              <div>
                <p className="mb-2 text-sm text-lichen">Pour qui</p>
                {sectors.map((s) => (
                  <Link key={s.href} href={s.href} className="block py-1 text-lg text-plaque/90">
                    {s.name}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col">
                {links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="py-1.5 font-display text-[2rem] font-bold leading-tight"
                  >
                    {l.name}
                  </Link>
                ))}
              </div>
            </nav>
            <div className="fixed inset-x-0 bottom-0 border-t border-plaque/10 bg-maquis-950 p-4">
              <a
                href={site.phoneHref}
                className="plaque flex w-full items-center justify-center gap-2 py-3 text-[1.4rem] font-bold tracking-[0.04em]"
              >
                <Phone className="h-5 w-5" aria-hidden />
                {site.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
