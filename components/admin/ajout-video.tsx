"use client";

import { useEffect, useRef, useState } from "react";
import { useField } from "@payloadcms/ui";

/**
 * Bouton « Ajouter une vidéo » sous la liste des vidéos du haut de page.
 * La vidéo est allégée dans le navigateur (720p, sans son, 30 s au plus) avant l'envoi :
 * une vidéo de téléphone de 100 Mo devient un fichier d'environ 3 Mo, rapide à charger pour les visiteurs.
 */

const DUREE_MAX = 30; // secondes gardées
const POIDS_CIBLE = 3_800_000; // octets, sous la limite d'envoi
const POIDS_ENVOI_MAX = 4_400_000;

type Id = number | string;
type Etat = { etape: "repos" } | { etape: "allegement"; pct: number } | { etape: "envoi" } | { etape: "erreur"; message: string } | { etape: "ok"; message: string };

const versId = (v: unknown): Id | null => {
  if (v && typeof v === "object" && "id" in v) return (v as { id: Id }).id;
  if (typeof v === "number" || typeof v === "string") return v;
  return null;
};

async function alleger(fichier: File, onPct: (p: number) => void): Promise<Blob> {
  const { Input, ALL_FORMATS, BlobSource, Output, BufferTarget, Mp4OutputFormat, Conversion } = await import("mediabunny");
  const input = new Input({ source: new BlobSource(fichier), formats: ALL_FORMATS });
  const piste = await input.getPrimaryVideoTrack();
  if (!piste) throw new Error("Aucune image trouvée dans ce fichier.");
  const duree = Math.min(await input.computeDuration(), DUREE_MAX);
  const portrait = piste.displayHeight > piste.displayWidth;
  const largeurVoulue = portrait ? 720 : 1280;
  const largeur = Math.min(largeurVoulue, piste.displayWidth) & ~1;
  const debit = Math.max(700_000, Math.min(2_200_000, Math.floor((POIDS_CIBLE * 8) / Math.max(duree, 1))));
  const output = new Output({ format: new Mp4OutputFormat({ fastStart: "in-memory" }), target: new BufferTarget() });
  const conversion = await Conversion.init({
    input,
    output,
    video: { width: largeur, codec: "avc", bitrate: debit, frameRate: 30, forceTranscode: true },
    audio: { discard: true },
    trim: { start: 0, end: duree },
    showWarnings: false,
  });
  if (!conversion.isValid) throw new Error("Ce navigateur ne sait pas lire ce format de vidéo.");
  conversion.onProgress = (p) => onPct(Math.round(p * 100));
  await conversion.execute();
  const buffer = output.target.buffer;
  if (!buffer) throw new Error("La vidéo n'a pas pu être préparée.");
  return new Blob([buffer], { type: "video/mp4" });
}

export function AjoutVideo({ champ, vertical = false }: { champ: string; vertical?: boolean }) {
  const { value, setValue } = useField<unknown[]>({ path: champ });
  const [etat, setEtat] = useState<Etat>({ etape: "repos" });
  const [apercus, setApercus] = useState<{ id: Id; url: string }[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const ids = (Array.isArray(value) ? value : []).map(versId).filter((x): x is Id => x !== null);
  const cle = ids.join(",");

  useEffect(() => {
    if (!cle) {
      setApercus([]);
      return;
    }
    let annule = false;
    fetch(`/api/medias?where[id][in]=${cle}&depth=0&limit=20`, { credentials: "include" })
      .then((r) => r.json())
      .then((j: { docs?: { id: Id; url?: string }[] }) => {
        if (annule) return;
        const parId = new Map((j.docs ?? []).map((d) => [String(d.id), d.url ?? ""]));
        setApercus(cle.split(",").map((id) => ({ id, url: parId.get(id) ?? "" })).filter((a) => a.url));
      })
      .catch(() => {});
    return () => {
      annule = true;
    };
  }, [cle]);

  async function choisir(fichier: File | undefined) {
    if (!fichier) return;
    if (input.current) input.current.value = "";
    let video: Blob = fichier;
    try {
      setEtat({ etape: "allegement", pct: 0 });
      video = await alleger(fichier, (pct) => setEtat({ etape: "allegement", pct }));
    } catch (e) {
      if (!(fichier.type === "video/mp4" && fichier.size <= POIDS_ENVOI_MAX)) {
        setEtat({
          etape: "erreur",
          message:
            (e instanceof Error ? e.message + " " : "") +
            "Essayez depuis un ordinateur avec Chrome ou Safari à jour, ou envoyez-moi la vidéo et je l'ajoute.",
        });
        return;
      }
    }
    if (video.size > POIDS_ENVOI_MAX) {
      setEtat({ etape: "erreur", message: "La vidéo reste trop lourde. Choisissez un extrait plus court (moins de 20 secondes)." });
      return;
    }
    try {
      setEtat({ etape: "envoi" });
      const nom = fichier.name.replace(/\.[^.]+$/, "").replace(/[^\w-]+/g, "-").slice(0, 40) || "video";
      const fd = new FormData();
      fd.append("file", video, `${nom}.mp4`);
      fd.append("_payload", JSON.stringify({ alt: vertical ? "Vidéo de chantier (téléphone)" : "Vidéo de chantier" }));
      const r = await fetch("/api/medias", { method: "POST", body: fd, credentials: "include" });
      const j = (await r.json().catch(() => ({}))) as { doc?: { id: Id }; errors?: { message?: string }[] };
      if (!r.ok || !j.doc) throw new Error(j.errors?.[0]?.message || "L'envoi a échoué.");
      setValue([...ids, j.doc.id]);
      setEtat({ etape: "ok", message: "Vidéo ajoutée. Cliquez sur « Sauvegarder » en haut pour la mettre en ligne." });
    } catch (e) {
      setEtat({ etape: "erreur", message: e instanceof Error ? e.message : "L'envoi a échoué." });
    }
  }

  const occupe = etat.etape === "allegement" || etat.etape === "envoi";

  return (
    <div style={{ marginTop: 12, padding: 16, borderRadius: 12, border: "1px dashed var(--theme-elevation-250)", background: "var(--theme-elevation-50)" }}>
      {apercus.length ? (
        <div style={{ marginBottom: 14 }}>
          <p style={{ margin: "0 0 8px", fontSize: 13, color: "var(--theme-elevation-600)" }}>Ordre de passage sur le site :</p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {apercus.map((a, i) => (
              <figure key={a.id} style={{ margin: 0, position: "relative" }}>
                <video
                  src={a.url}
                  muted
                  loop
                  autoPlay
                  playsInline
                  style={{ display: "block", width: vertical ? 90 : 160, aspectRatio: vertical ? "9 / 16" : "16 / 9", objectFit: "cover", borderRadius: 8, background: "#000" }}
                />
                <span style={{ position: "absolute", top: 6, left: 6, padding: "1px 7px", borderRadius: 99, background: "#121a14", color: "#e0b04f", fontSize: 12, fontWeight: 700 }}>{i + 1}</span>
              </figure>
            ))}
          </div>
        </div>
      ) : null}

      <input ref={input} type="file" accept="video/*" hidden onChange={(e) => choisir(e.target.files?.[0])} />
      <button
        type="button"
        disabled={occupe}
        onClick={() => input.current?.click()}
        style={{
          padding: "10px 18px",
          borderRadius: 8,
          border: 0,
          cursor: occupe ? "wait" : "pointer",
          background: "#121a14",
          color: "#fff",
          fontWeight: 600,
          fontSize: 14,
        }}
      >
        {occupe ? "Patientez…" : vertical ? "+ Ajouter une vidéo verticale" : "+ Ajouter une vidéo"}
      </button>
      <p style={{ margin: "10px 0 0", fontSize: 13, lineHeight: 1.5, color: "var(--theme-elevation-600)" }}>
        Choisissez une vidéo de votre téléphone ou de votre ordinateur. Elle est allégée automatiquement (sans le son, 30 secondes au plus) avant l'envoi.
      </p>

      {etat.etape === "allegement" ? (
        <div style={{ marginTop: 12 }}>
          <p style={{ margin: "0 0 6px", fontSize: 13 }}>Préparation de la vidéo… {etat.pct} %</p>
          <div style={{ height: 6, borderRadius: 99, background: "var(--theme-elevation-150)", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${etat.pct}%`, background: "#e0b04f", transition: "width .2s" }} />
          </div>
        </div>
      ) : null}
      {etat.etape === "envoi" ? <p style={{ margin: "12px 0 0", fontSize: 13 }}>Envoi en cours…</p> : null}
      {etat.etape === "erreur" ? <p style={{ margin: "12px 0 0", fontSize: 13, color: "var(--theme-error-500)" }}>{etat.message}</p> : null}
      {etat.etape === "ok" ? <p style={{ margin: "12px 0 0", fontSize: 13, color: "var(--theme-success-600, #2e7d32)", fontWeight: 600 }}>{etat.message}</p> : null}
    </div>
  );
}
