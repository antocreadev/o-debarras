"use client";

import { useRowLabel } from "@payloadcms/ui";

/** Titre lisible pour chaque ligne d'une liste (au lieu de « Élément 01 »). */
export function LibelleLigne() {
  const { data, rowNumber } = useRowLabel<{ titre?: string; question?: string; texte?: string }>();
  const t = data?.titre || data?.question || data?.texte;
  const n = String((rowNumber ?? 0) + 1).padStart(2, "0");
  return <span>{t ? `${n}. ${t.length > 70 ? t.slice(0, 68) + "…" : t}` : `Ligne ${n}`}</span>;
}

/** Titre d'une section dans « Contenu de la page » : son type, puis son titre. */
export function LibelleBloc({ type }: { type?: string }) {
  const { data, rowNumber } = useRowLabel<{ titre?: string; citation?: string; question?: string; blockType?: string }>();
  const n = String((rowNumber ?? 0) + 1).padStart(2, "0");
  const t = data?.titre || data?.citation;
  return (
    <span style={{ display: "inline-flex", gap: 10, alignItems: "baseline", minWidth: 0 }}>
      <strong style={{ fontWeight: 600 }}>
        {n}. {type}
      </strong>
      {t ? <span style={{ color: "var(--theme-elevation-500)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.length > 64 ? t.slice(0, 62) + "…" : t}</span> : null}
    </span>
  );
}
