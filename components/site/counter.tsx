"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Compte jusqu'au nombre contenu dans `value` quand il entre à l'écran ("23 avis" → 0…23).
 * Les valeurs sans nombre simple ("2B · 2A", "5/5") sont affichées telles quelles.
 */
export function Counter({ value, className }: { value: string; className?: string }) {
  const m = value.match(/^(\D*)(\d{1,4})(\D*)$/);
  const cible = m ? Number(m[2]) : 0;
  const annee = cible >= 1900 && cible <= 2100;
  const [n, setN] = useState(m && !annee ? 0 : cible);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!m || annee || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(cible);
      return;
    }
    const el = ref.current;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const duree = 1400;
        const pas = (t: number) => {
          const k = Math.min(1, (t - t0) / duree);
          setN(Math.round(cible * (1 - Math.pow(1 - k, 3))));
          if (k < 1) requestAnimationFrame(pas);
        };
        requestAnimationFrame(pas);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  if (!m) return <span className={className}>{value}</span>;
  return (
    <span ref={ref} className={className} aria-label={value}>
      <span aria-hidden>
        {m[1]}
        {n}
        {m[3]}
      </span>
    </span>
  );
}
