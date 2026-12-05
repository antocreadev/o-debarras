import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Lock, MapPin, MessageCircle, Phone, Recycle } from "lucide-react";
import { getSiteData } from "@/lib/v/data";
import { getPage } from "@/lib/pages/data";
import { icone } from "@/lib/pages/icones";
import { TexteLong, brut, enrichir, type Contact } from "@/lib/pages/texte";
import type {
  Bloc,
  BlocCartes,
  BlocEngagement,
  BlocEngagements,
  BlocEtapes,
  BlocFaq,
  BlocGalerie,
  BlocIntro,
  BlocManifeste,
  BlocPhotoTexte,
  BlocPreuve,
  BlocServices,
  BlocTexteEncadre,
  BlocValeurs,
  PageDoc,
} from "@/lib/pages/types";
import { generateFAQSchema } from "@/lib/seo-utils";
import { StructuredDataComponent } from "@/components/structured-data-component";
import { PageHero } from "../page-hero";
import { CtaBand } from "../chrome";
import { BeforeAfter } from "../before-after";
import { LegalPage } from "../legal/legal-page";
import { BaGallery, type BaItem } from "../services/ba-gallery";
import { Timeline } from "../services/timeline";
import { ChantierProof, HeroPoints, Note, NumberedList, OtherSectors, ProcessBlock, SectorHero, SectorIntro, ServiceRows, SidePhoto, ValueGrid, fr } from "../secteurs/sector";
import { Button, Card, CheckList, Faq, FeatureGrid, IconBadge, Kicker, Reveal, Section, SectionHeading, Split, TextLink, cx } from "../ui";

/**
 * Page intérieure construite à partir de sa fiche « Pages du site » (admin) :
 * l'en-tête, les sections dans l'ordre, puis le bandeau de bas de page.
 */

type Ton = "base" | "alt";
type Ctx = { index?: string; tone: Ton; contact: Contact; chemin: string };

/** Adresse d'une photo : celle envoyée dans l'admin, sinon la photo actuelle du site. */
function src(envoi: unknown, repli?: string | null) {
  if (envoi && typeof envoi === "object" && "url" in envoi && typeof (envoi as { url?: unknown }).url === "string") return (envoi as { url: string }).url;
  return repli ?? "";
}
const pad = (n: number) => String(n).padStart(2, "0");
const t = (x?: string | null) => (x ? fr(x) : undefined);
const liste = (l?: { texte: string }[] | null) => (l ?? []).map((x) => x.texte).filter(Boolean);
const slug = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const SOMBRES = new Set(["engagement", "manifeste", "autresSecteurs"]);
const estSombre = (b: Bloc) => SOMBRES.has(b.blockType) || (b.blockType === "cartes" && b.style === "garanties") || b.fond === "nuit";
const estNumerote = (b: Bloc) => b.blockType !== "preuve" && b.blockType !== "autresSecteurs";

function Entete({ ctx, c }: { ctx: Ctx; c: SectionHeadingProps }) {
  return <SectionHeading index={ctx.index} kicker={c.surtitre ?? undefined} title={fr(c.titre ?? "")} text={t(c.texte)} />;
}
type SectionHeadingProps = { surtitre?: string | null; titre?: string | null; texte?: string | null };

/* ------------------------------------------------------------------ */
/* En-tête de page                                                     */
/* ------------------------------------------------------------------ */

function Encadre({ p, contact }: { p: PageDoc; contact: Contact }) {
  const e = p.encadre;
  if (!e?.type || e.type === "aucun") return null;
  if (e.type === "liste") {
    if (p.modele === "secteur") return <HeroPoints title={e.titre ?? ""} points={liste(e.points)} />;
    return (
      <div className="rounded-[20px] border border-white/15 bg-[#0b110d]/55 p-7 backdrop-blur-md sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--g)]">{t(e.titre)}</p>
        <CheckList items={liste(e.points).map(fr)} className="mt-5 text-white/90" />
      </div>
    );
  }
  if (e.type === "chiffre") {
    return (
      <div className="hidden rounded-[20px] border border-white/15 bg-[#0b110d]/55 p-8 backdrop-blur-md lg:block">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--g)]">{t(e.titre)}</p>
        <p className="num display mt-5 text-[5rem] text-white">
          {e.valeur}
          {e.suffixe ? <span className="text-[var(--g)]">{" " + e.suffixe}</span> : null}
        </p>
        {e.texte ? <p className="mt-3 max-w-[16rem] leading-relaxed text-white/75">{enrichir(e.texte, { contact })}</p> : null}
      </div>
    );
  }
  if (e.type === "urgence") {
    return (
      <div className="hidden rounded-[20px] border border-[var(--g)]/35 bg-[#0b110d]/60 p-8 backdrop-blur-md lg:block">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--g)]">
          <span className="pulse h-2 w-2 rounded-full bg-[var(--g)]" aria-hidden />
          {t(e.titre)}
        </p>
        <p className="num display mt-5 text-[3.6rem] text-white">
          {e.valeur}
          {e.suffixe ? <span className="block text-[var(--g)]">{e.suffixe}</span> : null}
        </p>
        {e.texte ? <p className="mt-4 leading-relaxed text-white/75">{enrichir(e.texte, { contact })}</p> : null}
        <a href={contact.phoneHref} className="num mt-6 inline-flex items-center gap-2.5 text-xl font-bold text-white hover:text-[var(--g)]">
          <Phone className="h-5 w-5 text-[var(--g)]" aria-hidden /> {contact.phone}
        </a>
      </div>
    );
  }
  if (e.type === "telephone") {
    return (
      <div className="rounded-[20px] border border-white/15 bg-[#0b110d]/60 p-7 backdrop-blur-md sm:p-8">
        <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--g)]">
          <Lock className="h-3.5 w-3.5" aria-hidden /> {t(e.titre)}
        </p>
        {e.texte ? <p className="mt-4 leading-relaxed text-white/80">{enrichir(e.texte, { contact })}</p> : null}
        <a href={contact.phoneHref} className="num mt-5 block text-2xl font-bold text-white transition-colors hover:text-[var(--g)]">
          {contact.phone}
        </a>
      </div>
    );
  }
  // liens vers les services présentés plus bas dans la page
  const services = (p.sections ?? []).flatMap((b) => (b.blockType === "services" ? (b.services ?? []) : []));
  if (!services.length) return null;
  return (
    <nav aria-label="Nos services" className="rounded-[20px] border border-white/15 bg-[#0b110d]/55 p-2 backdrop-blur-md">
      <ul>
        {services.map((s, i) => (
          <li key={s.lien + i} className={i ? "border-t border-white/10" : ""}>
            <Link href={s.lien} className="group flex items-center gap-4 rounded-[14px] px-4 py-4 transition-colors hover:bg-white/5">
              <span className="num text-sm font-semibold text-[var(--g)]">{pad(i + 1)}</span>
              <span className="flex-1 font-semibold leading-snug text-white">{fr(s.titre)}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-white/50 transition-colors group-hover:text-[var(--g)]" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Ouverture({ p, contact }: { p: PageDoc; contact: Contact }) {
  const image = src(p.image, p.imageRepli);
  const aside = <Encadre p={p} contact={contact} />;
  if (p.modele === "secteur") {
    return (
      <SectorHero
        crumb={p.filAriane || p.titre}
        kicker={p.surtitre ?? ""}
        title={p.titre}
        text={p.texte ?? ""}
        image={image}
        imageAlt={p.imageAlt ?? ""}
        aside={p.encadre?.type && p.encadre.type !== "aucun" ? aside : undefined}
      />
    );
  }
  const fil = p.chemin.startsWith("services/") ? [{ label: "Services", href: "/services" }, { label: p.filAriane || p.titre }] : [{ label: p.filAriane || p.titre }];
  return (
    <PageHero
      breadcrumbs={fil}
      kicker={p.surtitre ?? undefined}
      title={p.titre}
      titleClassName="main-title"
      image={image}
      imageAlt={p.imageAlt ?? ""}
      text={p.texte ? <span className="main-description">{enrichir(p.texte, { contact })}</span> : undefined}
      aside={p.encadre?.type && p.encadre.type !== "aucun" ? aside : undefined}
    >
      <Button href="/contact" size="lg" arrow>
        {p.bouton || "Devis gratuit"}
      </Button>
      <Button href={contact.phoneHref} variant="light" size="lg">
        <Phone className="h-4 w-4" aria-hidden /> {contact.phone}
      </Button>
    </PageHero>
  );
}

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

function Intro({ b, ctx }: { b: BlocIntro; ctx: Ctx }) {
  const paras = liste(b.paragraphes);
  const opt = { contact: ctx.contact };
  if (!b.accroche) {
    // titre à gauche ; paragraphes et encadré à droite
    return (
      <Section tone={ctx.tone}>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <Entete ctx={ctx} c={{ surtitre: b.surtitre, titre: b.titre }} />
          <div className="lg:pt-14">
            <div className="space-y-6 text-[1.0625rem] leading-[1.8] text-[var(--v-muted)] sm:text-lg">
              {paras.map((x, i) => (
                <Reveal as="p" key={i} delay={i * 80}>
                  {enrichir(x, opt)}
                </Reveal>
              ))}
            </div>
            {b.encadreTitre || b.encadre ? (
              <Reveal delay={200} className="mt-12 border-l-2 border-[var(--g)] pl-6 sm:pl-8">
                {b.encadreTitre ? <h3 className="text-xl font-bold tracking-[-0.02em]">{fr(b.encadreTitre)}</h3> : null}
                {b.encadre ? <p className="mt-3 leading-relaxed text-[var(--v-ink)]/85">{enrichir(b.encadre, opt)}</p> : null}
              </Reveal>
            ) : null}
          </div>
        </div>
      </Section>
    );
  }
  const Ic = icone(b.encadreIcone);
  const etiquettes = liste(b.etiquettes);
  return (
    <Section tone={ctx.tone}>
      <SectorIntro index={ctx.index ?? ""} kicker={b.surtitre ?? ""} title={b.titre ?? ""} lead={enrichir(b.accroche, opt)} paragraphs={paras.map((x) => enrichir(x, opt))}>
        {b.encadre ? <Note icon={b.encadreIcone ? <Ic /> : undefined}>{enrichir(b.encadre, opt)}</Note> : null}
        {etiquettes.length ? (
          <Reveal delay={260} className="mt-8">
            {b.etiquettesTitre ? <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--v-muted)]">{fr(b.etiquettesTitre)}</p> : null}
            <ul className="mt-4 flex flex-wrap gap-2">
              {etiquettes.map((x, i) => (
                <li key={i} className="rounded-full border border-[var(--v-line)] px-4 py-2 text-[0.95rem] font-medium">
                  {fr(x)}
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}
      </SectorIntro>
    </Section>
  );
}

function Cartes({ b, ctx }: { b: BlocCartes; ctx: Ctx }) {
  const els = b.elements ?? [];
  const opt = { contact: ctx.contact };
  const cols = Number(b.colonnes ?? "4") as 2 | 3 | 4;

  if (b.style === "garanties") {
    return (
      <section className="grain relative overflow-hidden bg-[var(--night)] py-20 sm:py-28">
        <div className="v-wrap">
          <Entete ctx={ctx} c={b} />
          <ul className="mt-14 grid gap-10 border-t border-[var(--v-line)] pt-10 md:grid-cols-3 md:gap-12">
            {els.map((e, i) => {
              const Ic = icone(e.icone);
              return (
                <Reveal as="li" key={i} delay={i * 120}>
                  <Ic className="h-8 w-8 text-[var(--g)]" strokeWidth={1.5} aria-hidden />
                  <h3 className="mt-6 text-2xl font-extrabold tracking-[-0.02em]">{fr(e.titre)}</h3>
                  <p className="mt-3 leading-relaxed text-[var(--v-muted)]">{enrichir(e.texte ?? "", opt)}</p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>
    );
  }

  if (b.style === "locaux") {
    return (
      <Section tone={ctx.tone}>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <Entete ctx={ctx} c={b} />
          <ul className="grid border-t border-[var(--v-line)] sm:grid-cols-2 sm:gap-x-10">
            {els.map((e, i) => {
              const Ic = icone(e.icone);
              return (
                <Reveal as="li" key={i} delay={(i % 2) * 100} className="border-b border-[var(--v-line)] py-8">
                  <div className="flex items-center justify-between">
                    <Ic className="h-7 w-7 text-[var(--g)]" strokeWidth={1.5} aria-hidden />
                    <span className="num text-sm font-semibold text-[var(--v-muted)]">{pad(i + 1)}</span>
                  </div>
                  <h3 className="mt-6 text-[1.4rem] font-bold tracking-[-0.02em]">{fr(e.titre)}</h3>
                  <p className="mt-2 leading-relaxed text-[var(--v-muted)]">{enrichir(e.texte ?? "", opt)}</p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </Section>
    );
  }

  if (b.style === "cases") {
    const fond = ctx.tone === "alt" ? "bg-[var(--v-alt)]" : "bg-[var(--v-bg)]";
    const deux = cols === 2;
    return (
      <Section tone={ctx.tone}>
        <Entete ctx={ctx} c={b} />
        <ul className={cx("mt-14 grid gap-px overflow-hidden rounded-[22px] border border-[var(--v-line)] bg-[var(--v-line)] sm:grid-cols-2", cols >= 3 && "lg:grid-cols-3")}>
          {els.map((e, i) => {
            const Ic = icone(e.icone);
            if (deux) {
              const contenu = (
                <>
                  <Ic className="h-7 w-7 text-[var(--g)]" strokeWidth={1.5} aria-hidden />
                  <h3 className="mt-7 text-[1.4rem] font-bold tracking-[-0.02em]">{fr(e.titre)}</h3>
                  <p className="mt-2 max-w-md leading-relaxed text-[var(--v-muted)]">{enrichir(e.texte ?? "", { ...opt, simple: !!e.lien })}</p>
                  {e.lien ? (
                    <span className="arrow-link mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--g)]">
                      En savoir plus <ArrowRight className="h-4 w-4" aria-hidden />
                    </span>
                  ) : null}
                </>
              );
              return (
                <Reveal as="li" key={i} delay={(i % 2) * 110} className={fond}>
                  {e.lien ? (
                    <Link href={e.lien} className="block h-full p-8 transition-colors hover:bg-[var(--card)] sm:p-10">
                      {contenu}
                    </Link>
                  ) : (
                    <div className="h-full p-8 sm:p-10">{contenu}</div>
                  )}
                </Reveal>
              );
            }
            return (
              <Reveal as="li" key={i} delay={(i % 3) * 90} className={cx(fond, "p-7 sm:p-9")}>
                <Ic className="h-7 w-7 text-[var(--g)]" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-6 text-xl font-bold tracking-[-0.02em]">{fr(e.titre)}</h3>
                <p className="mt-2 leading-relaxed text-[var(--v-muted)]">{enrichir(e.texte ?? "", opt)}</p>
              </Reveal>
            );
          })}
          {b.finTitre ? (
            <Reveal as="li" delay={180} className="bg-[var(--card)] p-7 sm:p-9">
              <MessageCircle className="h-7 w-7 text-[var(--g)]" strokeWidth={1.5} aria-hidden />
              <h3 className="mt-6 text-xl font-bold tracking-[-0.02em]">{fr(b.finTitre)}</h3>
              {b.finTexte ? <p className="mt-2 leading-relaxed text-[var(--v-muted)]">{enrichir(b.finTexte, opt)}</p> : null}
              {b.finLien ? (
                <Link href={b.finLien} className="arrow-link mt-5 inline-flex items-center gap-2 font-semibold text-[var(--g)] hover:text-[#ebc06a]">
                  {b.finLienTexte || "En savoir plus"} <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              ) : null}
            </Reveal>
          ) : null}
        </ul>
      </Section>
    );
  }

  let liste: ReactNode;
  if (b.style === "atouts") {
    liste = (
      <ValueGrid
        items={els.map((e) => {
          const Ic = icone(e.icone);
          return { icon: <Ic />, title: e.titre, text: e.texte ?? "" };
        })}
        columns={cols === 2 ? 3 : cols}
        tone={ctx.tone}
      />
    );
  } else if (b.style === "grille") {
    liste = (
      <FeatureGrid
        items={els.map((e) => {
          const Ic = icone(e.icone);
          return { icon: <Ic />, title: e.titre, text: enrichir(e.texte ?? "", opt), href: e.lien ?? undefined };
        })}
        columns={cols}
      />
    );
  } else {
    liste = (
      <ServiceRows
        items={els.map((e) => {
          const Ic = icone(e.icone);
          return { title: e.titre, text: e.texte ?? "", icon: e.icone ? <Ic /> : undefined };
        })}
      />
    );
  }
  return (
    <Section tone={ctx.tone}>
      <Entete ctx={ctx} c={b} />
      <div className="mt-14">{liste}</div>
    </Section>
  );
}

function Etapes({ b, ctx }: { b: BlocEtapes; ctx: Ctx }) {
  const items = (b.elements ?? []).map((e) => ({ title: fr(e.titre), text: enrichir(e.texte ?? "", { contact: ctx.contact }) }));
  if (b.style === "processus") {
    return (
      <Section tone={ctx.tone}>
        <ProcessBlock index={ctx.index ?? ""} kicker={b.surtitre ?? ""} title={b.titre ?? ""} text={b.texte ?? undefined} items={items} />
      </Section>
    );
  }
  return (
    <Section tone={ctx.tone}>
      <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Entete ctx={ctx} c={b} />
          {b.boutonTexte && b.boutonLien ? (
            <Reveal delay={220} className="mt-9">
              <Button href={b.boutonLien} arrow>
                {fr(b.boutonTexte)}
              </Button>
            </Reveal>
          ) : null}
        </div>
        <Timeline items={items} />
      </div>
    </Section>
  );
}

function PhotoTexte({ b, ctx }: { b: BlocPhotoTexte; ctx: Ctx }) {
  const image = src(b.image, b.imageRepli);
  const els = b.elements ?? [];
  const opt = { contact: ctx.contact };
  const numerotee = <NumberedList items={els.map((e) => ({ title: e.titre, text: e.texte ?? "" }))} />;

  if (!image) {
    return (
      <Section tone={ctx.tone}>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Entete ctx={ctx} c={b} />
          </div>
          {numerotee}
        </div>
      </Section>
    );
  }
  if (!els.length) {
    return (
      <Section tone={ctx.tone}>
        <Split image={image} alt={b.imageAlt ?? ""} reverse={!!b.photoADroite} imageClassName={b.paysage ? undefined : "aspect-[4/5]!"}>
          <Entete ctx={ctx} c={b} />
          <div className="mt-7 space-y-5 text-[1.0625rem] leading-relaxed text-[var(--v-muted)] sm:text-lg">
            {liste(b.paragraphes).map((x, i) => (
              <Reveal as="p" key={i} delay={160 + i * 60}>
                {enrichir(x, opt)}
              </Reveal>
            ))}
          </div>
        </Split>
      </Section>
    );
  }
  return (
    <Section tone={ctx.tone}>
      <SidePhoto src={image} alt={b.imageAlt ?? ""} reverse={!!b.photoADroite} landscape={!!b.paysage}>
        <Entete ctx={ctx} c={b} />
        {b.styleElements === "icones" ? (
          <ul className="mt-12 space-y-4">
            {els.map((e, i) => {
              const Ic = icone(e.icone);
              return (
                <Reveal as="li" key={i} delay={i * 100} className="flex gap-5 rounded-[18px] border border-[var(--v-line)] bg-[var(--card)] p-6 sm:p-7">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-[var(--g-soft)] text-[var(--g)] ring-1 ring-[var(--g)]/20">
                    <Ic className="h-6 w-6" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold tracking-[-0.02em]">{fr(e.titre)}</h3>
                    <p className="mt-1.5 leading-relaxed text-[var(--v-muted)]">{enrichir(e.texte ?? "", opt)}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        ) : (
          <div className="mt-12">{numerotee}</div>
        )}
      </SidePhoto>
    </Section>
  );
}

function TexteEncadre({ b, ctx }: { b: BlocTexteEncadre; ctx: Ctx }) {
  const opt = { contact: ctx.contact };
  const puces = liste(b.puces);
  const els = b.elements ?? [];
  return (
    <Section tone={ctx.tone}>
      <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <div>
          <Entete ctx={ctx} c={{ surtitre: b.surtitre, titre: b.titre }} />
          <div className="mt-7 space-y-5 text-[1.0625rem] leading-relaxed text-[var(--v-muted)] sm:text-lg">
            {liste(b.paragraphes).map((x, i) => (
              <Reveal as="p" key={i} delay={160 + i * 60}>
                {enrichir(x, opt)}
              </Reveal>
            ))}
          </div>
        </div>
        {b.encadreTitre || puces.length ? (
          <Reveal delay={200} className="lg:pt-24">
            <Card className="p-7 sm:p-9">
              {b.encadreTitre ? <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--g)]">{fr(b.encadreTitre)}</p> : null}
              <CheckList items={puces.map(fr)} className="mt-6 space-y-4" />
            </Card>
          </Reveal>
        ) : null}
      </div>
      {els.length ? (
        <ul className="mt-16 grid gap-5 md:grid-cols-2">
          {els.map((e, i) => {
            const Ic = icone(e.icone);
            const contenu = (
              <>
                <IconBadge>
                  <Ic />
                </IconBadge>
                <h3 className="mt-7 text-2xl font-extrabold tracking-[-0.025em]">{fr(e.titre)}</h3>
                <p className="mt-3 leading-relaxed text-[var(--v-muted)]">{enrichir(e.texte ?? "", { ...opt, simple: !!e.lien })}</p>
              </>
            );
            return (
              <Reveal as="li" key={i} delay={i * 120}>
                {e.lien ? (
                  <Link href={e.lien} className="block h-full">
                    <Card hover className="flex h-full flex-col p-7 sm:p-9">
                      {contenu}
                      <span className="arrow-link mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-[var(--g)]">
                        En savoir plus <ArrowRight className="h-4 w-4" aria-hidden />
                      </span>
                    </Card>
                  </Link>
                ) : (
                  <Card className="flex h-full flex-col p-7 sm:p-9">{contenu}</Card>
                )}
              </Reveal>
            );
          })}
        </ul>
      ) : null}
    </Section>
  );
}

function Preuve({ b, ctx }: { b: BlocPreuve; ctx: Ctx }) {
  return (
    <Section tone={ctx.tone}>
      <ChantierProof
        avant={src(b.avant, b.avantRepli)}
        apres={src(b.apres, b.apresRepli)}
        alt={b.alt || undefined}
        title={b.titre ?? ""}
        text={b.texte ?? undefined}
        lieu={b.lieu || undefined}
        chiffres={liste(b.chiffres)}
        reverse={!!b.photoADroite}
      />
    </Section>
  );
}

function Galerie({ b, ctx }: { b: BlocGalerie; ctx: Ctx }) {
  const items: BaItem[] = (b.photos ?? []).map((x) => ({
    titre: fr(x.titre),
    avant: src(x.avant, x.avantRepli),
    apres: src(x.apres, x.apresRepli),
    alt: x.alt || x.titre,
    sens: x.paysage ? "paysage" : "portrait",
  }));
  const rangees: BaItem[][] = [];
  for (let i = 0; i < items.length; i += 2) rangees.push(items.slice(i, i + 2));
  return (
    <Section tone={ctx.tone}>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <Entete ctx={ctx} c={b} />
        {b.boutonTexte && b.boutonLien ? (
          <Reveal delay={200} className="shrink-0">
            <Button href={b.boutonLien} variant="outline" arrow>
              {fr(b.boutonTexte)}
            </Button>
          </Reveal>
        ) : null}
      </div>
      <div className="mt-14">
        <BaGallery rangees={rangees} />
      </div>
    </Section>
  );
}

function BlocFaqVue({ b, ctx }: { b: BlocFaq; ctx: Ctx }) {
  return (
    <Section tone={ctx.tone}>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Entete ctx={ctx} c={b} />
        <div className="lg:pt-4">
          <Faq items={(b.questions ?? []).map((q) => ({ q: fr(q.question), a: enrichir(q.reponse, { contact: ctx.contact }) }))} />
        </div>
      </div>
    </Section>
  );
}

function Services({ b, ctx }: { b: BlocServices; ctx: Ctx }) {
  return (
    <Section tone={ctx.tone}>
      <Entete ctx={ctx} c={b} />
      <div className="mt-16 space-y-20 sm:space-y-24 lg:space-y-28">
        {(b.services ?? []).map((s, i) => {
          const portrait = !s.paysage;
          return (
            <article
              key={i}
              className={"grid items-center gap-10 lg:gap-16 " + (portrait ? (i % 2 ? "lg:grid-cols-[7fr_4fr]" : "lg:grid-cols-[4fr_7fr]") : "lg:grid-cols-2")}
            >
              <Reveal variant="clip" className={"relative overflow-hidden rounded-[22px] " + (portrait ? "aspect-[13/16] " : "aspect-[4/3] ") + (i % 2 ? "lg:order-2" : "")}>
                <div className="relative h-full w-full">
                  <Image
                    src={src(s.image, s.imageRepli)}
                    alt={s.imageAlt ?? ""}
                    fill
                    sizes={portrait ? "(min-width: 1024px) 430px, 100vw" : "(min-width: 1024px) 590px, 100vw"}
                    className="object-cover object-top"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                </div>
              </Reveal>
              <div>
                <Reveal>
                  <p className="num display text-[3.5rem] leading-none text-[var(--g)]/80 sm:text-[4.5rem]">{pad(i + 1)}</p>
                </Reveal>
                <Reveal delay={80}>
                  <h3 className="mt-5 text-[1.85rem] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[2.4rem]">
                    <Link href={s.lien} className="transition-colors hover:text-[var(--g)]">
                      {fr(s.titre)}
                    </Link>
                  </h3>
                </Reveal>
                <Reveal delay={140}>
                  <p className="mt-5 text-[1.0625rem] leading-relaxed text-[var(--v-muted)]">{enrichir(s.texte ?? "", { contact: ctx.contact })}</p>
                </Reveal>
                <Reveal delay={200}>
                  <CheckList items={liste(s.puces).map(fr)} className="mt-7 grid gap-x-6 gap-y-3 space-y-0 sm:grid-cols-2" />
                </Reveal>
                <Reveal delay={260} className="mt-9">
                  <Button href={s.lien} variant="outline" arrow>
                    {fr(b.boutonTexte || "Découvrir ce service")}
                  </Button>
                </Reveal>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

function Engagement({ b, ctx }: { b: BlocEngagement; ctx: Ctx }) {
  return (
    <section className="grain relative overflow-hidden bg-[var(--night)] py-20 sm:py-28 lg:py-32">
      <div className="v-wrap grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          {b.surtitre ? (
            <Reveal>
              <Kicker index={ctx.index}>{b.surtitre}</Kicker>
            </Reveal>
          ) : null}
          <Reveal delay={80}>
            <h2 className="display mt-7 text-[2.3rem] sm:text-[3.4rem] lg:text-[4rem]">
              {fr((b.titre ?? "").replace(/\.$/, ""))}
              <span className="text-[var(--g)]">.</span>
            </h2>
          </Reveal>
          {b.texte ? (
            <Reveal delay={160}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-[var(--v-muted)]">{enrichir(b.texte, { contact: ctx.contact })}</p>
            </Reveal>
          ) : null}
        </div>
        <ul className="border-t border-[var(--v-line)]">
          {(b.elements ?? []).map((e, i) => {
            const Ic = icone(e.icone, Recycle);
            return (
              <Reveal as="li" key={i} delay={i * 110} className="flex gap-5 border-b border-[var(--v-line)] py-7">
                <Ic className="mt-1 h-6 w-6 shrink-0 text-[var(--g)]" strokeWidth={1.5} aria-hidden />
                <div>
                  <h3 className="text-xl font-bold tracking-[-0.02em]">{fr(e.titre)}</h3>
                  <p className="mt-2 leading-relaxed text-[var(--v-muted)]">{enrichir(e.texte ?? "", { contact: ctx.contact })}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Valeurs({ b, ctx }: { b: BlocValeurs; ctx: Ctx }) {
  const image = src(b.image, b.imageRepli);
  return (
    <Section tone={ctx.tone}>
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <Entete ctx={ctx} c={b} />
          {image ? (
            <Reveal variant="clip" delay={200} className="relative mt-10 aspect-[4/5] max-w-[30rem] overflow-hidden rounded-[22px]">
              <Image src={image} alt={b.imageAlt ?? ""} fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
            </Reveal>
          ) : null}
        </div>
        <ol className="border-t border-[var(--v-line)]">
          {(b.elements ?? []).map((v, i) => {
            const Ic = icone(v.icone);
            return (
              <Reveal as="li" key={i} delay={i * 60} className="border-b border-[var(--v-line)] py-10 sm:py-12">
                <div className="flex items-baseline justify-between gap-6">
                  <h3 className="text-[2rem] font-extrabold leading-none tracking-[-0.035em] [font-stretch:112%] sm:text-[2.6rem]">{fr(v.titre)}</h3>
                  <span className="num shrink-0 text-sm font-semibold text-[var(--v-muted)]">{pad(i + 1)}</span>
                </div>
                <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-[var(--v-muted)]">{enrichir(v.texte ?? "", { contact: ctx.contact })}</p>
                {v.engagement ? (
                  <div className="mt-7 flex items-start gap-4 rounded-[14px] border border-[var(--v-line)] bg-[var(--card)] p-4 sm:p-5">
                    <Ic className="mt-0.5 h-5 w-5 shrink-0 text-[var(--g)]" strokeWidth={1.75} aria-hidden />
                    <p className="leading-snug">
                      <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--g)]">Notre engagement</span>
                      <span className="mt-1.5 block font-semibold">{fr(v.engagement)}</span>
                    </p>
                  </div>
                ) : null}
              </Reveal>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}

function Manifeste({ b, ctx }: { b: BlocManifeste; ctx: Ctx }) {
  const image = src(b.image, b.imageRepli);
  return (
    <section className="grain relative overflow-hidden bg-[var(--night)] py-20 sm:py-28 lg:py-32">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-[var(--g)]/[0.06] blur-3xl" aria-hidden />
      <div className="v-wrap relative">
        {b.surtitre ? (
          <Reveal>
            <Kicker index={ctx.index}>{b.surtitre}</Kicker>
          </Reveal>
        ) : null}
        <Reveal delay={100}>
          <blockquote className="display mt-8 max-w-5xl text-[2.1rem] sm:text-[3.4rem] lg:text-[4.2rem]">
            {fr("« " + (b.citation ?? "").replace(/\.$/, ""))}
            <span className="t-gold">.</span>{"\u00a0»"}
          </blockquote>
        </Reveal>
        <div className="mt-16 grid items-center gap-10 lg:mt-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {image ? (
            <Reveal variant="clip" className="relative aspect-square w-full max-w-[34rem] overflow-hidden rounded-[22px]">
              <Image src={image} alt={b.imageAlt ?? ""} fill sizes="(min-width: 640px) 544px, 100vw" className="object-cover" />
            </Reveal>
          ) : null}
          <ol className="flex flex-col justify-center border-t border-[var(--v-line)]">
            {(b.elements ?? []).map((p, i) => {
              const Ic = icone(p.icone, Recycle);
              return (
                <Reveal as="li" key={i} delay={i * 120} className="flex gap-6 border-b border-[var(--v-line)] py-8 sm:gap-8">
                  <Ic className="mt-1 h-8 w-8 shrink-0 text-[var(--g)]" strokeWidth={1.5} aria-hidden />
                  <div>
                    <h3 className="text-2xl font-extrabold tracking-[-0.02em] sm:text-[1.75rem]">{fr(p.titre)}</h3>
                    <p className="mt-2 text-[1.0625rem] leading-relaxed text-[var(--v-muted)]">{enrichir(p.texte ?? "", { contact: ctx.contact })}</p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Engagements({ b, ctx }: { b: BlocEngagements; ctx: Ctx }) {
  const opt = { contact: ctx.contact };
  const Ic1 = icone(b.icone1, Recycle);
  const Ic2 = icone(b.icone2);
  const image2 = src(b.image2, b.image2Repli);
  const avant = src(b.avant, b.avantRepli);
  const apres = src(b.apres, b.apresRepli);
  return (
    <Section tone={ctx.tone}>
      <Entete ctx={ctx} c={b} />
      {b.titre1 ? (
        <div className="mt-16 grid items-center gap-10 lg:mt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          {avant && apres ? (
            <Reveal variant="clip" className="w-full max-w-[34rem]">
              <figure>
                <div className="overflow-hidden rounded-[22px]">
                  <BeforeAfter avant={avant} apres={apres} alt={b.lieu ? `Chantier de ${b.lieu}` : fr(b.titre1)} className="aspect-[4/5]" sizes="(min-width: 640px) 544px, 100vw" />
                </div>
                {b.lieu || b.legende ? (
                  <figcaption className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-[var(--v-muted)]">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--g)]" aria-hidden />
                    <span>
                      {b.lieu ? <strong className="font-semibold text-[var(--v-ink)]">{fr(b.lieu)}.</strong> : null} {enrichir(b.legende ?? "", opt)}
                    </span>
                  </figcaption>
                ) : null}
              </figure>
            </Reveal>
          ) : (
            <div />
          )}
          <div>
            <Reveal>
              <IconBadge>
                <Ic1 aria-hidden />
              </IconBadge>
            </Reveal>
            <Reveal delay={80}>
              <h3 className="mt-6 text-[1.9rem] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[2.4rem]">{fr(b.titre1)}</h3>
            </Reveal>
            {b.texte1 ? (
              <Reveal delay={140}>
                <p className="mt-4 text-[1.0625rem] leading-relaxed text-[var(--v-muted)]">{enrichir(b.texte1, opt)}</p>
              </Reveal>
            ) : null}
            <Reveal delay={200}>
              <CheckList items={liste(b.puces1).map(fr)} className="mt-7" />
            </Reveal>
            {b.lien1 ? (
              <Reveal delay={260} className="mt-8">
                <TextLink href={b.lien1}>{fr(b.lienTexte1 || "En savoir plus")}</TextLink>
              </Reveal>
            ) : null}
          </div>
        </div>
      ) : null}
      {b.titre2 ? (
        <div className="mt-20 grid items-center gap-10 sm:mt-28 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          {image2 ? (
            <Reveal variant="clip" className="relative aspect-[4/5] w-full max-w-[34rem] overflow-hidden rounded-[22px] lg:order-2 lg:justify-self-end">
              <Image src={image2} alt={b.image2Alt ?? ""} fill sizes="(min-width: 640px) 544px, 100vw" className="object-cover" />
            </Reveal>
          ) : null}
          <div>
            <Reveal>
              <IconBadge>
                <Ic2 aria-hidden />
              </IconBadge>
            </Reveal>
            <Reveal delay={80}>
              <h3 className="mt-6 text-[1.9rem] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[2.4rem]">{fr(b.titre2)}</h3>
            </Reveal>
            {b.texte2 ? (
              <Reveal delay={140}>
                <p className="mt-4 text-[1.0625rem] leading-relaxed text-[var(--v-muted)]">{enrichir(b.texte2, opt)}</p>
              </Reveal>
            ) : null}
            <Reveal delay={200}>
              <CheckList items={liste(b.puces2).map(fr)} className="mt-7" />
            </Reveal>
          </div>
        </div>
      ) : null}
      {b.cartes?.length ? (
        <ul className="mt-20 grid gap-5 sm:mt-28 md:grid-cols-2">
          {b.cartes.map((c, i) => {
            const Ic = icone(c.icone);
            return (
              <Reveal as="li" key={i} delay={i * 120}>
                <Card className="flex h-full flex-col p-7 sm:p-9">
                  <IconBadge>
                    <Ic aria-hidden />
                  </IconBadge>
                  <h3 className="mt-6 text-[1.6rem] font-extrabold leading-[1.1] tracking-[-0.025em]">{fr(c.titre)}</h3>
                  {c.texte ? <p className="mt-3 leading-relaxed text-[var(--v-muted)]">{enrichir(c.texte, opt)}</p> : null}
                  <CheckList items={liste(c.puces).map(fr)} className="mt-6 border-t border-[var(--v-line)] pt-6" />
                </Card>
              </Reveal>
            );
          })}
        </ul>
      ) : null}
    </Section>
  );
}

function Section_({ b, ctx }: { b: Bloc; ctx: Ctx }) {
  switch (b.blockType) {
    case "intro":
      return <Intro b={b} ctx={ctx} />;
    case "cartes":
      return <Cartes b={b} ctx={ctx} />;
    case "etapes":
      return <Etapes b={b} ctx={ctx} />;
    case "photoTexte":
      return <PhotoTexte b={b} ctx={ctx} />;
    case "texteEncadre":
      return <TexteEncadre b={b} ctx={ctx} />;
    case "preuve":
      return <Preuve b={b} ctx={ctx} />;
    case "galerie":
      return <Galerie b={b} ctx={ctx} />;
    case "faq":
      return <BlocFaqVue b={b} ctx={ctx} />;
    case "services":
      return <Services b={b} ctx={ctx} />;
    case "engagement":
      return <Engagement b={b} ctx={ctx} />;
    case "valeurs":
      return <Valeurs b={b} ctx={ctx} />;
    case "manifeste":
      return <Manifeste b={b} ctx={ctx} />;
    case "engagements":
      return <Engagements b={b} ctx={ctx} />;
    case "autresSecteurs":
      return <OtherSectors current={"/" + ctx.chemin} titre={b.titre ? fr(b.titre) : undefined} />;
    default:
      return null;
  }
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const AUTRE_PAGE_LEGALE: Record<string, { label: string; href: string }> = {
  cgu: { label: "Mentions légales", href: "/mentions-legales" },
  "mentions-legales": { label: "Conditions générales d'utilisation", href: "/cgu" },
};

export async function CmsPage({ chemin }: { chemin: string }) {
  const [p, site] = await Promise.all([getPage(chemin), getSiteData()]);
  const contact: Contact = { phone: site.phone, phoneHref: site.phoneHref, email: site.email };

  if (p.modele === "legal") {
    return (
      <>
        <LegalPage
          title={p.titre}
          intro={p.texte ? enrichir(p.texte, { contact }) : undefined}
          updated={p.majLe ?? undefined}
          breadcrumb={p.filAriane || p.titre}
          related={AUTRE_PAGE_LEGALE[chemin]}
          sections={(p.articles ?? []).map((a) => ({ id: slug(a.titre), title: fr(a.titre), body: <TexteLong texte={a.texte} contact={contact} /> }))}
        />
        <CtaBand />
      </>
    );
  }

  const sections = p.sections ?? [];
  const faq = sections.flatMap((b) => (b.blockType === "faq" ? (b.questions ?? []) : []));
  let numero = 0;
  let alternance = 0;
  return (
    <>
      {faq.length ? <StructuredDataComponent data={generateFAQSchema(faq.map((q) => ({ question: brut(q.question), answer: brut(q.reponse, contact) })))} /> : null}
      <Ouverture p={p} contact={contact} />
      {sections.map((b, i) => {
        let tone: Ton = "base";
        if (!estSombre(b)) {
          tone = b.fond === "clair" ? "base" : b.fond === "beige" ? "alt" : alternance % 2 ? "alt" : "base";
          alternance += 1;
        }
        const index = estNumerote(b) ? pad(++numero) : undefined;
        return <Section_ key={b.id ?? i} b={b} ctx={{ index, tone, contact, chemin }} />;
      })}
      <CtaBand title={p.ctaTitre ? fr(p.ctaTitre) : undefined} text={p.ctaTexte ? fr(p.ctaTexte) : undefined} />
    </>
  );
}
