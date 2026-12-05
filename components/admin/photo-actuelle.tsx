/* eslint-disable @next/next/no-img-element */
"use client";

import { useFieldPath, useFormFields } from "@payloadcms/ui";

/**
 * Sous un champ photo : montre la photo actuellement affichée sur le site
 * tant qu'aucune nouvelle photo n'a été choisie.
 */
export function PhotoActuelle({ champ, path: chemin }: { champ: string; path?: string }) {
  const depuisContexte = useFieldPath();
  const ici = chemin ?? depuisContexte ?? "";
  const base = ici.includes(".") ? ici.slice(0, ici.lastIndexOf(".") + 1) : "";
  const { envoi, repli } = useFormFields(([f]) => ({
    envoi: f[base + champ]?.value,
    repli: f[base + champ + "Repli"]?.value as string | undefined,
  }));
  if (envoi || !repli) return null;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, margin: "-8px 0 24px", padding: 10, borderRadius: 10, background: "var(--theme-elevation-50)", border: "1px dashed var(--theme-elevation-200)" }}>
      <img src={repli} alt="" style={{ width: 96, height: 72, objectFit: "cover", borderRadius: 6, flexShrink: 0 }} />
      <p style={{ margin: 0, fontSize: 13, lineHeight: 1.45, color: "var(--theme-elevation-700)" }}>
        <strong style={{ color: "var(--theme-text)" }}>Aucune photo choisie : le site garde celle-ci.</strong>
        <br />
        Choisissez ou envoyez une autre photo juste au-dessus.
      </p>
    </div>
  );
}
