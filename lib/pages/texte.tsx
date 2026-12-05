import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { fr } from "@/components/site/secteurs/sector";
import { LegalFacts } from "@/components/site/legal/legal-page";

/**
 * Mise en forme des textes saisis dans l'administration, sans éditeur compliqué :
 *  **mots en gras**   [texte du lien](/adresse)   {telephone}   {email}
 * Pour les pages légales, une ligne vide sépare deux paragraphes, une ligne qui commence
 * par « - » fait une liste, et des lignes « Libellé | Valeur » font un tableau.
 */
export type Contact = { phone: string; phoneHref: string; email: string };

const LIEN = "font-semibold text-[var(--v-ink)] underline decoration-[var(--g)]/50 underline-offset-4 transition-colors hover:text-[var(--g)]";
const FORT = "font-semibold text-[var(--v-ink)]";
const TEL = "num font-semibold text-[var(--v-ink)] hover:text-[var(--g)]";

type Options = { contact?: Contact; simple?: boolean; classes?: { lien?: string; fort?: string; tel?: string } };

const MOTIF = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\)|\{telephone\}|\{email\})/g;

/** Texte d'une ligne avec gras, liens, téléphone et email. */
export function T({ children, ...o }: { children?: string | null } & Options) {
  return <>{enrichir(children ?? "", o)}</>;
}

export function enrichir(texte: string, { contact, simple, classes = {} }: Options = {}): ReactNode {
  if (!texte) return null;
  const morceaux = texte.split(MOTIF);
  return morceaux.map((m, i) => {
    if (!m) return null;
    if (m.startsWith("**") && m.endsWith("**")) {
      const c = enrichir(m.slice(2, -2), { contact, simple, classes });
      return simple ? <strong key={i}>{c}</strong> : <strong key={i} className={classes.fort ?? FORT}>{c}</strong>;
    }
    const lien = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(m);
    if (lien) {
      const [, label, href] = lien;
      const cls = simple ? undefined : (classes.lien ?? LIEN);
      if (/^https?:/.test(href)) {
        return (
          <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
            {fr(label)}
          </a>
        );
      }
      if (/^(mailto|tel):/.test(href)) return <a key={i} href={href} className={cls}>{fr(label)}</a>;
      return (
        <Link key={i} href={href} className={cls}>
          {fr(label)}
        </Link>
      );
    }
    if (m === "{telephone}" && contact) {
      return (
        <a key={i} href={contact.phoneHref} className={simple ? undefined : (classes.tel ?? TEL)}>
          {contact.phone}
        </a>
      );
    }
    if (m === "{email}" && contact) {
      return (
        <a key={i} href={`mailto:${contact.email}`} className={simple ? undefined : (classes.lien ?? LIEN)}>
          {contact.email}
        </a>
      );
    }
    return <Fragment key={i}>{fr(m)}</Fragment>;
  });
}

/** Version texte brut (pour Google : FAQ, descriptions). */
export function brut(texte: string | null | undefined, contact?: Contact) {
  return (texte ?? "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1")
    .replace(/\{telephone\}/g, contact?.phone ?? "")
    .replace(/\{email\}/g, contact?.email ?? "");
}

/** Texte long des pages légales : paragraphes, listes et tableaux. */
export function TexteLong({ texte, contact }: { texte?: string | null; contact?: Contact }) {
  const blocs = (texte ?? "").replace(/\r/g, "").split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  return (
    <>
      {blocs.map((b, i) => {
        const lignes = b.split("\n").map((l) => l.trim()).filter(Boolean);
        if (lignes.every((l) => /^[-•]\s/.test(l))) {
          return (
            <ul key={i}>
              {lignes.map((l, j) => (
                <li key={j}>{enrichir(l.replace(/^[-•]\s+/, ""), { contact, simple: true })}</li>
              ))}
            </ul>
          );
        }
        if (lignes.every((l) => l.includes(" | "))) {
          return (
            <LegalFacts
              key={i}
              rows={lignes.map((l) => {
                const [cle, ...reste] = l.split(" | ");
                return [cle.trim(), <span key={cle}>{enrichir(reste.join(" | ").trim(), { contact, simple: true })}</span>] as [string, ReactNode];
              })}
            />
          );
        }
        return <p key={i}>{enrichir(lignes.join(" "), { contact, simple: true })}</p>;
      })}
    </>
  );
}
