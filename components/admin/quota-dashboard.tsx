"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, Camera, FileText, Home, Images, MapPinned, Phone, Star } from "lucide-react";

type PageListe = { id: number; nom: string; chemin: string };

type Usage = {
  medias: { utilise: number; limite: number; fichiers: number };
  base: { utilise: number; limite: number };
  majLe: string;
};

const ALERTE = 0.8;
const BLOCAGE = 0.95;
const DEV = { nom: "Anthony Menghi", telephone: "07 83 26 75 95" };

function octets(n: number) {
  if (n < 1e3) return `${n} o`;
  if (n < 1e6) return `${(n / 1e3).toFixed(0)} Ko`;
  if (n < 1e9) return `${(n / 1e6).toFixed(1)} Mo`;
  return `${(n / 1e9).toFixed(2)} Go`;
}

function Jauge({ titre, aide, utilise, limite, detail }: { titre: string; aide: string; utilise: number; limite: number; detail?: string }) {
  const ratio = limite ? utilise / limite : 0;
  const pct = Math.min(100, Math.round(ratio * 1000) / 10);
  const etat = ratio >= BLOCAGE ? "plein" : ratio >= ALERTE ? "alerte" : "ok";
  const couleur = etat === "plein" ? "#c62828" : etat === "alerte" ? "#e08a00" : "#2e7d32";
  return (
    <div style={{ border: "1px solid var(--theme-elevation-150)", borderRadius: 10, padding: 18, background: "var(--theme-elevation-0)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
        <h3 style={{ margin: 0, fontSize: 17 }}>{titre}</h3>
        <span style={{ fontWeight: 700, color: couleur }}>
          {octets(utilise)} / {octets(limite)} · {pct} %
        </span>
      </div>
      <div style={{ marginTop: 12, height: 12, borderRadius: 99, background: "var(--theme-elevation-100)", overflow: "hidden" }} aria-hidden>
        <div style={{ width: `${pct}%`, height: "100%", background: couleur, transition: "width .6s ease" }} />
      </div>
      <p style={{ margin: "10px 0 0", fontSize: 13, color: "var(--theme-elevation-600)" }}>
        {aide}
        {detail ? ` ${detail}` : ""}
      </p>
      {etat !== "ok" ? (
        <p style={{ margin: "10px 0 0", fontSize: 14, color: couleur, fontWeight: 600 }}>
          {etat === "plein"
            ? "Espace plein : les nouveaux ajouts sont bloqués."
            : "Attention : l'espace sera bientôt plein."}{" "}
          Supprimez des éléments inutiles ou envoyez des fichiers plus légers. Pour augmenter la capacité, contactez {DEV.nom} au {DEV.telephone}.
        </p>
      ) : null}
    </div>
  );
}

export function QuotaDashboard() {
  const [usage, setUsage] = useState<Usage | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [pages, setPages] = useState<PageListe[]>([]);

  useEffect(() => {
    fetch("/api/pages?limit=50&depth=0&sort=ordre&select[nom]=true&select[chemin]=true", { credentials: "include" })
      .then((r) => (r.ok ? r.json() : { docs: [] }))
      .then((r) => setPages(r.docs ?? []))
      .catch(() => {});
  }, []);

  const charger = useCallback(async () => {
    try {
      const r = await fetch("/api/quota", { credentials: "include", cache: "no-store" });
      if (!r.ok) throw new Error(String(r.status));
      setUsage(await r.json());
      setErreur(null);
    } catch {
      setErreur("Impossible de lire l'utilisation pour le moment.");
    }
  }, []);

  useEffect(() => {
    charger();
    const t = setInterval(charger, 20_000);
    const onFocus = () => charger();
    window.addEventListener("focus", onFocus);
    return () => {
      clearInterval(t);
      window.removeEventListener("focus", onFocus);
    };
  }, [charger]);

  const actions = [
    { titre: "Page d'accueil", texte: "Vidéo, titres et textes, section par section.", href: "/admin/globals/accueil", Icone: Home },
    { titre: "Ajouter une réalisation", texte: "Un chantier avec sa photo avant et sa photo après.", href: "/admin/collections/chantiers/create", Icone: Camera },
    { titre: "Ajouter un avis client", texte: "Recopiez un avis Google ou Facebook.", href: "/admin/collections/avis/create", Icone: Star },
    { titre: "Téléphone, email, avis", texte: "Les coordonnées et la note Google affichées partout.", href: "/admin/globals/infos", Icone: Phone },
    { titre: "Photos et vidéos", texte: "Toutes les photos envoyées sur le site.", href: "/admin/collections/medias", Icone: Images },
    { titre: "Zones et communes", texte: "Les zones de la Corse et leurs communes.", href: "/admin/collections/zones", Icone: MapPinned },
  ];
  const groupes = [
    { titre: "Services", pages: pages.filter((p) => p.chemin.startsWith("services")) },
    { titre: "Secteurs", pages: pages.filter((p) => p.chemin.startsWith("secteurs")) },
    { titre: "Autres pages", pages: pages.filter((p) => !/^(services|secteurs)/.test(p.chemin)) },
  ];

  return (
    <section className="tableau">
      <div className="tableau__haut">
        <div>
          <h2 className="tableau__titre">Bonjour, que voulez-vous modifier&nbsp;?</h2>
          <p className="tableau__intro">Après « Sauvegarder », le site se met à jour tout seul en moins d'une minute.</p>
        </div>
        <a className="tableau__voir" href="/" target="_blank" rel="noopener noreferrer">
          Voir le site <ArrowUpRight size={16} aria-hidden />
        </a>
      </div>
      <div className="tableau__actions">
        {actions.map(({ Icone, ...a }) => (
          <a key={a.href} href={a.href} className="tableau__action">
            <span className="tableau__icone" aria-hidden>
              <Icone size={20} strokeWidth={1.75} />
            </span>
            <strong>{a.titre}</strong>
            <span>{a.texte}</span>
          </a>
        ))}
      </div>

      {pages.length ? (
        <div className="tableau__pages">
          <h3 className="tableau__sous-titre">
            <FileText size={18} aria-hidden /> Les autres pages du site
          </h3>
          <div className="tableau__groupes">
            {groupes.map((g) =>
              g.pages.length ? (
                <div key={g.titre}>
                  <p className="tableau__groupe">{g.titre}</p>
                  <ul>
                    {g.pages.map((p) => (
                      <li key={p.id}>
                        <a href={`/admin/collections/pages/${p.id}`}>{p.nom.replace(/^(Services|Secteur) · /, "")}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null,
            )}
          </div>
        </div>
      ) : null}

      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 26 }}>
        <button type="button" onClick={charger} className="btn btn--style-secondary btn--size-small" style={{ margin: 0 }}>
          Actualiser l'espace utilisé
        </button>
      </div>
      <h3 className="tableau__sous-titre" style={{ marginTop: 0 }}>Espace utilisé</h3>
      {erreur ? <p style={{ color: "#c62828" }}>{erreur}</p> : null}
      {usage ? (
        <div style={{ display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
          <Jauge
            titre="Photos et vidéos"
            aide="Les photos sont allégées automatiquement à l'envoi."
            detail={`${usage.medias.fichiers} fichier${usage.medias.fichiers > 1 ? "s" : ""}.`}
            utilise={usage.medias.utilise}
            limite={usage.medias.limite}
          />
          <Jauge titre="Textes et contenus" aide="Textes, avis, réalisations et zones." utilise={usage.base.utilise} limite={usage.base.limite} />
        </div>
      ) : !erreur ? (
        <p style={{ color: "var(--theme-elevation-600)" }}>Chargement…</p>
      ) : null}

      <div style={{ marginTop: 14, fontSize: 13, color: "var(--theme-elevation-600)", lineHeight: 1.6 }}>
        <strong>Bon à savoir.</strong> Mise à jour automatique toutes les 20 secondes. Les ajouts sont bloqués un peu avant que l'espace
        soit plein. Besoin de plus de place ? Contactez {DEV.nom} au {DEV.telephone}.
        {usage ? ` Dernière mesure : ${new Date(usage.majLe).toLocaleTimeString("fr-FR")}.` : ""}
      </div>
    </section>
  );
}
