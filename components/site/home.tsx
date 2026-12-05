import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, HandHeart, Instagram, MapPin, Phone, Recycle, Truck } from "lucide-react";
import { getSiteData } from "@/lib/v/data";
import { audiences, engagement, steps } from "@/lib/v/content";
import { VideoLink, VideosReseaux } from "./social";
import { ZonesMap } from "@/components/v/zones-map";
import { BeforeAfter } from "./before-after";
import { Counter } from "./counter";
import { HeroVideos } from "./hero-videos";
import { Words } from "./page-hero";
import { Button, Faq, Kicker, Reveal, Section, SectionHeading, Stars, Steps, TextLink } from "./ui";
import { StructuredDataComponent } from "@/components/structured-data-component";
import { generateFAQSchema } from "@/lib/seo-utils";

/* ------------------------------------------------------------------ */
/* Ouverture : vidéos plein écran                                      */
/* ------------------------------------------------------------------ */

export async function HomeHero() {
  const site = await getSiteData();
  const a = site.accueil;
  const perso = Boolean(a.heroVideos?.length);
  const videos = perso ? (a.heroVideos as string[]) : ["/v/hero-paysage.mp4"];
  const mobiles = a.heroVideosMobile?.length ? a.heroVideosMobile : perso ? [] : ["/v/hero-portrait.mp4"];
  const titre = a.heroTitre ?? "Le débarras en Corse, rapide, propre et sans surprise.";
  return (
    <section id="top" className="relative isolate flex h-[100svh] min-h-[640px] items-end overflow-hidden bg-[var(--night)] text-white">
      <HeroVideos videos={videos} videosMobile={mobiles} poster={a.heroPhoto ?? "/v/hero-paysage.jpg"} />
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0b110d] via-[#0b110d]/45 to-[#0b110d]/40" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_15%_90%,rgba(11,17,13,0.9),transparent_55%)]" />

      <div className="v-wrap relative z-20 pb-28 sm:pb-24 lg:pb-28">
        <div className="fade-up flex items-center gap-3 text-[0.8rem] font-semibold uppercase tracking-[0.18em] text-[var(--g)]" style={{ ["--d" as string]: "100ms" }}>
          <span className="pulse h-2 w-2 rounded-full bg-[var(--g)]" aria-hidden />
          Débarras · Corse · depuis 2020
        </div>
        <h1 className="display mt-6 max-w-5xl text-[2.9rem] sm:text-[4.6rem] lg:text-[6.2rem]">
          <Words text={titre} />
        </h1>
        <p className="fade-up mt-7 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl" style={{ ["--d" as string]: "750ms" }}>
          {a.heroTexte ?? "Intervention rapide, discrète et respectueuse dans toute la Corse."}
        </p>
        <div className="fade-up mt-9 flex flex-col gap-3 sm:flex-row" style={{ ["--d" as string]: "900ms" }}>
          <Button href="/contact" size="lg" arrow>
            {a.boutonDevis ?? "Devis gratuit"}
          </Button>
          <Button href={site.phoneHref} variant="light" size="lg">
            <Phone className="h-4 w-4" aria-hidden /> {site.phone}
          </Button>
        </div>
        <div className="fade-up mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/75" style={{ ["--d" as string]: "1050ms" }}>
          <a href={site.googleReviews} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-white">
            <Stars /> <span><strong className="text-white">{site.avisNote}</strong> · {site.avisTotal} avis Google</span>
          </a>
          <span className="hidden h-4 w-px bg-white/25 sm:block" aria-hidden />
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-[var(--g)]" aria-hidden /> Basés à {site.city}, partout en Corse
          </span>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Chiffres                                                            */
/* ------------------------------------------------------------------ */

export async function HomeProofs() {
  const { proofs } = await getSiteData();
  return (
    <div className="border-b border-[var(--v-line)] bg-[var(--v-alt)]">
      <ul className="v-wrap grid grid-cols-2 md:grid-cols-4">
        {proofs.map((p, i) => (
          <Reveal
            as="li"
            key={p.label}
            delay={i * 90}
            className={"py-8 sm:py-10 " + (i % 2 ? "pl-6 sm:pl-10 " : "") + (i > 0 ? "md:border-l md:border-[var(--v-line)] md:pl-10 " : "") + (i % 2 ? "border-l border-[var(--v-line)] " : "")}
          >
            <Counter value={p.value} className="num block text-[2.2rem] font-extrabold leading-none text-[var(--g)] sm:text-5xl" />
            <p className="mt-3 text-sm text-[var(--v-muted)] sm:text-base">{p.label}</p>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Réalisations : comparateurs avant / après                           */
/* ------------------------------------------------------------------ */

export async function HomeRealisations() {
  const { chantiers, accueil: a } = await getSiteData();
  const [une, ...autres] = chantiers;
  if (!une) return null;
  return (
    <Section id="realisations">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          index="01"
          kicker="Nos réalisations"
          title={a.realisationsTitre ?? "Notre expertise en action"}
          text={a.realisationsTexte ?? "Faites glisser la poignée : chaque chantier, avant et après notre passage."}
        />
        <Reveal delay={200} className="shrink-0">
          <Button href="/realisations" variant="outline" arrow>
            Toutes nos réalisations
          </Button>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-[1fr_1fr] lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <Reveal variant="clip" className="overflow-hidden rounded-[22px]">
          <BeforeAfter avant={une.avant} apres={une.apres} alt={`${une.titre}, ${une.lieu}`} className="aspect-[4/5]" sizes="(min-width: 768px) 50vw, 100vw" priority />
        </Reveal>
        <Reveal delay={150} className="flex flex-col justify-end md:pb-4">
          <p className="flex items-center gap-2 text-sm font-medium text-[var(--v-muted)]">
            <MapPin className="h-4 w-4 text-[var(--g)]" aria-hidden /> {une.lieu}
          </p>
          <h3 className="mt-3 text-[2rem] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[2.6rem]">{une.titre}</h3>
          {une.texte ? <p className="mt-4 text-lg leading-relaxed text-[var(--v-muted)]">{une.texte}</p> : null}
          {une.chiffres.length ? (
            <ul className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--v-line)] bg-[var(--v-line)]">
              {une.chiffres.slice(0, 2).map((x) => (
                <li key={x} className="bg-[var(--card)] p-5">
                  <p className="num text-2xl font-extrabold text-[var(--g)]">{x}</p>
                </li>
              ))}
            </ul>
          ) : null}
          <VideoLink facebook={une.facebook} instagram={une.instagram} />
        </Reveal>
      </div>

      {autres.length ? (
        <ul className="-mx-[clamp(1.25rem,4vw,2.5rem)] mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[clamp(1.25rem,4vw,2.5rem)] pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
          {autres.slice(0, 6).map((c, i) => (
            <Reveal as="li" key={c.slug} delay={(i % 3) * 110} className="w-[82%] shrink-0 snap-start sm:w-auto">
              <article className="h-full overflow-hidden rounded-[18px] border border-[var(--v-line)] bg-[var(--card)]">
                <BeforeAfter avant={c.avant} apres={c.apres} alt={`${c.titre}, ${c.lieu}`} className="aspect-[4/5]" />
                <div className="p-6">
                  <p className="flex items-center gap-1.5 text-sm text-[var(--v-muted)]">
                    <MapPin className="h-3.5 w-3.5 text-[var(--g)]" aria-hidden /> {c.lieu}
                  </p>
                  <h3 className="mt-2 text-lg font-bold tracking-[-0.01em]">{c.titre}</h3>
                  {c.chiffres.length ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {c.chiffres.map((x) => (
                        <span key={x} className="rounded-full bg-[var(--g-soft)] px-3 py-1 text-sm font-semibold text-[var(--g)]">
                          {x}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      ) : null}
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export async function HomeServices() {
  const { services, accueil: a } = await getSiteData();
  return (
    <Section id="services" tone="alt">
      <SectionHeading
        index="02"
        kicker="Nos services"
        title={a.servicesTitre ?? "Des solutions pour tous"}
        text={a.servicesTexte ?? "Que vous soyez particulier ou professionnel, nous avons la solution adaptée à votre besoin, partout en Corse."}
      />
      <ul className="mt-14 grid gap-5 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal as="li" key={s.slug} delay={i * 120}>
            <Link href={s.href} className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[var(--v-line)] bg-[var(--card)] transition-colors duration-500 hover:border-[var(--g)]/40">
              <div className="relative aspect-[16/11] overflow-hidden">
                <Image src={s.apres || s.avant} alt={`${s.title} : un lieu vidé par Ò Débarras`} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--card)] via-transparent to-transparent" />
                <span className="num absolute left-5 top-5 rounded-full bg-black/50 px-3 py-1 text-sm font-bold text-[var(--g)] backdrop-blur-md">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="flex flex-1 flex-col p-7 pt-2">
                <h3 className="text-2xl font-extrabold tracking-[-0.025em]">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-[var(--v-muted)]">{s.text}</p>
                <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[0.95rem]">
                  {s.items.map((it) => (
                    <li key={it} className="flex items-start gap-2">
                      <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--g)]" aria-hidden />
                      {it}
                    </li>
                  ))}
                </ul>
                <span className="arrow-link mt-auto inline-flex items-center gap-2 pt-8 font-semibold text-[var(--g)]">
                  Découvrir <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Comment ça marche                                                   */
/* ------------------------------------------------------------------ */

export async function HomeProcess() {
  const { accueil: a } = await getSiteData();
  const etapes = a.etapes?.length ? a.etapes.map((e) => ({ title: e.titre, text: e.texte })) : steps;
  return (
    <Section id="process">
      <div className="grid gap-14 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <SectionHeading index="03" kicker="Notre processus" title={a.etapesTitre ?? "Comment ça marche ?"} text={a.etapesTexte ?? "Un processus simple et transparent en 3 étapes."} />
        <div className="lg:pt-24">
          <Steps items={etapes} />
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Avis Google : deux rangées qui défilent                             */
/* ------------------------------------------------------------------ */

export async function HomeReviews() {
  const { avis, avisTotal, avisNote, googleReviews, accueil: a } = await getSiteData();
  const longs = avis.filter((r) => r.description.length > 40);
  const moitie = Math.ceil(longs.length / 2);
  const rangees = [longs.slice(0, moitie), longs.slice(moitie)].filter((r) => r.length);
  // chaque avis ouvre la fiche Google, où se trouvent tous les avis
  const Carte = ({ r, cache }: { r: (typeof avis)[number]; cache?: boolean }) => (
    <a
      href={googleReviews}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={cache ? -1 : undefined}
      className="group flex h-full w-[19rem] shrink-0 flex-col rounded-[18px] border border-[var(--v-line)] bg-[var(--card)] p-6 transition-colors hover:border-[var(--g)]/45 sm:w-[23rem]"
    >
      <span className="flex items-center justify-between">
        <Stars />
        <GoogleG className="h-4 w-4 opacity-60 transition-opacity group-hover:opacity-100" />
      </span>
      <blockquote className="mt-4 line-clamp-5 flex-1 leading-relaxed text-[var(--v-ink)]/90">« {r.description} »</blockquote>
      <span className="mt-5 flex items-center justify-between gap-3 text-sm">
        <span className="font-semibold">{r.name}</span>
        <span className="text-[var(--v-muted)]">{r.date}</span>
      </span>
    </a>
  );
  return (
    <section id="avis" className="scroll-mt-24 overflow-hidden bg-[var(--v-alt)] py-20 sm:py-28 lg:py-32">
      <div className="v-wrap flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading index="04" kicker="Témoignages" title={a.avisTitre && a.avisTitre !== "Avis Google" ? a.avisTitre : "Ce que disent nos clients"} text={a.avisTexte} />
        <Reveal delay={150}>
          <a href={googleReviews} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5">
            <span className="num display text-[4.5rem] text-[var(--g)] sm:text-[6rem]">{avisNote}</span>
            <span>
              <Stars className="h-5 w-5" />
              <span className="mt-2 block text-[var(--v-muted)]">{avisTotal} avis sur Google</span>
              <span className="arrow-link mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--g)] group-hover:text-[#ebc06a]">
                Voir tous les avis <ArrowUpRight className="h-4 w-4" aria-hidden />
              </span>
            </span>
          </a>
        </Reveal>
      </div>
      <div className="mt-14 space-y-5">
        {rangees.map((rangee, k) => (
          <div key={k} className="marquee" data-reverse={k ? "" : undefined} style={{ ["--dur" as string]: `${rangee.length * 9}s` }}>
            <div className="marquee-track">
              {[...rangee, ...rangee].map((r, i) => (
                <div key={i} aria-hidden={i >= rangee.length ? true : undefined}>
                  <Carte r={r} cache={i >= rangee.length} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <Reveal className="v-wrap mt-12 flex justify-center">
        <Button href={googleReviews} variant="outline">
          <GoogleG className="h-4 w-4" /> Lire les {avisTotal} avis sur Google
        </Button>
      </Reveal>
    </section>
  );
}

/** « G » de Google, en couleurs */
function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Pour qui                                                            */
/* ------------------------------------------------------------------ */

export async function HomeAudiences() {
  const { accueil: a } = await getSiteData();
  const lien = (titre: string) => audiences.find((x) => x.title.toLowerCase().slice(0, 8) === titre.toLowerCase().slice(0, 8))?.href;
  const publics = a.publics?.length
    ? a.publics.map((p) => ({ title: p.titre, text: p.texte ?? "", href: lien(p.titre) }))
    : audiences.map((x) => ({ title: x.title, text: x.text, href: x.href }));
  return (
    <Section id="publics">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeading index="05" kicker="Pour qui" title={a.publicsTitre ?? "À qui s'adressent nos services ?"} text={a.publicsTexte} />
          <Reveal variant="clip" delay={200} className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-[22px] lg:block">
            <Image src="/v/equipe-toit.webp" alt="L'équipe Ò Débarras en tenue de protection sur un chantier à Bastia" fill sizes="40vw" className="object-cover" />
          </Reveal>
        </div>
        <ul className="border-t border-[var(--v-line)] lg:mt-8">
          {publics.map((p, i) => {
            const contenu = (
              <>
                <span className="num w-8 shrink-0 pt-1 text-sm font-semibold text-[var(--v-muted)]">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1">
                  <span className="block text-xl font-bold tracking-[-0.02em] transition-colors group-hover:text-[var(--g)] sm:text-2xl">{p.title}</span>
                  {p.text ? <span className="mt-1 block text-[var(--v-muted)]">{p.text}</span> : null}
                </span>
                {p.href ? <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[var(--v-muted)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--g)]" aria-hidden /> : null}
              </>
            );
            return (
              <Reveal as="li" key={p.title} delay={i * 70} className="border-b border-[var(--v-line)]">
                {p.href ? (
                  <Link href={p.href} className="group flex gap-5 py-6">
                    {contenu}
                  </Link>
                ) : (
                  <div className="group flex gap-5 py-6">{contenu}</div>
                )}
              </Reveal>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Engagement anti-gaspi                                               */
/* ------------------------------------------------------------------ */

export function HomeEngagement() {
  const icones = [HandHeart, Recycle, Truck];
  return (
    <section className="grain relative overflow-hidden bg-[var(--night)] py-20 sm:py-28 lg:py-32">
      <div className="v-wrap">
        <Reveal>
          <Kicker index="06">Anti-gaspi</Kicker>
        </Reveal>
        <Reveal delay={100}>
          <blockquote className="display mt-8 max-w-5xl text-[2.1rem] sm:text-[3.4rem] lg:text-[4.2rem]">
            « {engagement.quote.replace(/\.$/, "")}<span className="t-gold">.</span> »
          </blockquote>
        </Reveal>
        <ul className="mt-16 grid gap-px overflow-hidden rounded-[22px] border border-[var(--v-line)] bg-[var(--v-line)] md:grid-cols-3">
          {engagement.points.map((p, i) => {
            const Icone = icones[i] ?? Recycle;
            return (
              <Reveal as="li" key={p.title} delay={i * 120} className="bg-[var(--v-bg)] p-8 sm:p-10">
                <Icone className="h-8 w-8 text-[var(--g)]" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-8 text-2xl font-extrabold tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-[var(--v-muted)]">{p.text}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Zones                                                               */
/* ------------------------------------------------------------------ */

export async function HomeZones() {
  const { zones, accueil: a } = await getSiteData();
  return (
    <Section id="zones">
      <SectionHeading
        index="07"
        kicker="Zone d'intervention"
        title={a.zonesTitre ?? "Intervention dans toute la Corse"}
        text={a.zonesTexte ?? "De Bastia à Bonifacio, de Calvi à Porto-Vecchio : 10 zones et toutes leurs communes. Choisissez une zone pour voir ses communes."}
      />
      <Reveal delay={150} className="mt-14">
        <ZonesMap zones={zones} />
      </Reveal>
      <Reveal className="mt-12">
        <TextLink href="/zones">Toutes nos zones d&apos;intervention</TextLink>
      </Reveal>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Instagram                                                           */
/* ------------------------------------------------------------------ */

export async function HomeSocial() {
  return <VideosReseaux index="08" />;
}

/* ------------------------------------------------------------------ */
/* Questions fréquentes (réponses courtes, reprises telles quelles par */
/* Google et les assistants IA)                                        */
/* ------------------------------------------------------------------ */

export async function HomeFaq() {
  const site = await getSiteData();
  const questions = [
    {
      q: "Quelle entreprise contacter pour un débarras en Corse ?",
      a: `Ò Débarras est une entreprise de débarras créée en 2020 et basée à Bastia (Ville-di-Pietrabugno). Elle intervient dans toute la Corse, en Haute-Corse comme en Corse-du-Sud : Bastia, Ajaccio, Porto-Vecchio, Corte, Calvi, Bonifacio et les villages. Devis gratuit au ${site.phone}.`,
    },
    {
      q: "Que débarrasse Ò Débarras ?",
      a: "Maisons, appartements, caves, greniers et garages, vide-maisons après décès ou succession, logements touchés par le syndrome de Diogène, et locaux professionnels : boutiques, bureaux, restaurants, hôtels, entrepôts.",
    },
    {
      q: "Intervenez-vous à Ajaccio et dans le sud de la Corse ?",
      a: "Oui. Ò Débarras intervient à Ajaccio, Porto-Vecchio, Propriano, Sartène, Bonifacio et dans toute la Corse-du-Sud, comme en Haute-Corse.",
    },
    {
      q: "Combien coûte un débarras ?",
      a: "Le prix dépend du volume, de l'accès et du lieu. Ò Débarras établit un devis gratuit et sans engagement, envoyé sous 24 h.",
    },
    {
      q: "Quel est le délai d'intervention ?",
      a: "L'intervention a lieu généralement sous 48 h après l'accord sur le devis, à une date choisie avec vous.",
    },
    {
      q: "Que deviennent les meubles et les objets ?",
      a: "Tout est trié : ce qui est en bon état est donné à des associations, chaque matière part dans la bonne filière de recyclage, le reste en déchetterie agréée. Les lieux sont rendus propres.",
    },
  ];
  return (
    <Section id="questions">
      <StructuredDataComponent data={generateFAQSchema(questions.map((x) => ({ question: x.q, answer: x.a })))} />
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <SectionHeading index="09" kicker="Questions fréquentes" title="Débarras en Corse : vos questions" text="L'essentiel à savoir avant de demander votre devis." />
        <div className="lg:pt-4">
          <Faq items={questions} />
        </div>
      </div>
    </Section>
  );
}
