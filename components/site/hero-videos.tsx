"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/**
 * Vidéos d'ouverture jouées à la suite, en fondu, puis en boucle.
 * Deux lecteurs superposés : pendant que l'un joue, l'autre prépare la vidéo suivante.
 * Sur téléphone, la liste « mobile » (vidéos verticales) remplace la liste principale si elle existe.
 */
export function HeroVideos({ videos, videosMobile = [], poster }: { videos: string[]; videosMobile?: string[]; poster?: string }) {
  const [liste, setListe] = useState<string[]>(videos);
  const [idx, setIdx] = useState(0);
  const [front, setFront] = useState(0);
  const [lecture, setLecture] = useState(true);
  const [progres, setProgres] = useState(0);
  const a = useRef<HTMLVideoElement>(null);
  const b = useRef<HTMLVideoElement>(null);
  const lecteurs = [a, b];
  const enCours = useRef(false);

  // choix de la liste selon l'écran + préférence « animations réduites »
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const choisir = () => setListe(mq.matches && videosMobile.length ? videosMobile : videos);
    choisir();
    mq.addEventListener("change", choisir);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setLecture(false);
    return () => mq.removeEventListener("change", choisir);
  }, [videos, videosMobile]);

  // (re)démarrage quand la liste change
  useEffect(() => {
    const v = a.current;
    if (!v || !liste.length) return;
    setIdx(0);
    setFront(0);
    v.src = liste[0];
    v.load();
    if (b.current) b.current.removeAttribute("src");
  }, [liste]);

  const aller = useCallback(
    async (cible: number) => {
      if (enCours.current || liste.length < 2) return;
      enCours.current = true;
      const arriere = lecteurs[1 - front].current;
      const avant = lecteurs[front].current;
      if (!arriere) {
        enCours.current = false;
        return;
      }
      arriere.src = liste[cible];
      arriere.currentTime = 0;
      try {
        await arriere.play();
      } catch {}
      setFront(1 - front);
      setIdx(cible);
      setProgres(0);
      window.setTimeout(() => {
        avant?.pause();
        enCours.current = false;
      }, 1100);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [front, liste],
  );

  // lecture / pause globale
  useEffect(() => {
    const v = lecteurs[front].current;
    if (!v) return;
    // un chargement en cours interrompt play() (AbortError) : seul un refus du navigateur coupe la lecture
    if (lecture) v.play().catch((e: unknown) => (e as { name?: string })?.name === "NotAllowedError" && setLecture(false));
    else v.pause();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lecture, front, liste]);

  const surTemps = (i: number) => (e: React.SyntheticEvent<HTMLVideoElement>) => {
    if (i !== front) return;
    const v = e.currentTarget;
    if (v.duration) setProgres(v.currentTime / v.duration);
  };
  const surFin = (i: number) => () => {
    if (i !== front) return;
    if (liste.length > 1) aller((idx + 1) % liste.length);
  };

  const plusieurs = liste.length > 1;

  return (
    <>
      <div className="absolute inset-0 bg-[#0b110d]" style={poster ? { backgroundImage: `url(${poster})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}>
        {[0, 1].map((i) => (
          <video
            key={i}
            ref={lecteurs[i]}
            className={"absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out " + (front === i ? "opacity-100" : "opacity-0")}
            muted
            playsInline
            loop={!plusieurs}
            preload={i === 0 ? "auto" : "none"}
            poster={i === 0 ? poster : undefined}
            onTimeUpdate={surTemps(i)}
            onEnded={surFin(i)}
            aria-hidden
          />
        ))}
      </div>

      <div className="absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-[clamp(1.25rem,4vw,2.5rem)] z-20 flex items-center gap-4">
        {plusieurs ? (
          <div className="hidden items-center gap-2 sm:flex" role="group" aria-label="Vidéos">
            {liste.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => i !== idx && aller(i)}
                className="group flex h-8 items-center"
                aria-label={`Vidéo ${i + 1} sur ${liste.length}`}
                aria-current={i === idx}
              >
                <span className="relative block h-[3px] w-10 overflow-hidden rounded-full bg-white/25 transition-[width] group-hover:w-12">
                  <span
                    className="absolute inset-y-0 left-0 rounded-full bg-[var(--g)] transition-[width] duration-300 ease-linear"
                    style={{ width: i < idx ? "100%" : i === idx ? `${progres * 100}%` : "0%" }}
                  />
                </span>
              </button>
            ))}
            <span className="num ml-1 text-xs font-semibold text-white/70">
              {String(idx + 1).padStart(2, "0")} / {String(liste.length).padStart(2, "0")}
            </span>
          </div>
        ) : null}
        <button
          type="button"
          onClick={() => setLecture(!lecture)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/20 text-white backdrop-blur-md transition-colors hover:border-[var(--g)] hover:text-[var(--g)]"
          aria-label={lecture ? "Mettre la vidéo en pause" : "Lire la vidéo"}
        >
          {lecture ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-px" />}
        </button>
      </div>
    </>
  );
}
