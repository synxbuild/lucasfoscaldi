"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { VIDEO } from "../content";

/*
  VSL de la masterclass (PandaVideo) con fachada.

  1. Hasta que el visitante toca "play" solo se descarga la miniatura (sin el
     reproductor de terceros): cuida el LCP en móvil.
  2. Al tocar, se monta el reproductor con `autoplay` + `smartAutoplay`:
     Panda intenta reproducir CON sonido (hubo un gesto del visitante).
  3. Si el navegador bloquea el audio (pasa sobre todo en iOS), Panda mostraría
     su aviso rojo "Pulse aquí para activar el sonido". Ese aviso está apagado
     (`mutedIndicatorIcon=false`) y en su lugar se muestra el indicador propio
     de la landing (.lf-sonido), que con la API de Panda (`isMuted`,
     `setVolume`, `setCurrentTime`) activa el sonido y vuelve el video al
     inicio, como hacía el aviso original.

  Marco: el video va dentro de una ventana de escritorio (barra con los tres
  puntos y barra de direcciones). Al hacer scroll, la ventana empieza
  inclinada hacia atrás (perspectiva 3D) y se endereza a medida que sube hasta
  quedar plana en el centro de la pantalla: efecto ligado a la posición de
  scroll (CSS animation-timeline: view(); sin soporte, rAF + scroll abajo).
  Plana con prefers-reduced-motion.

  La API de Panda (api.v2.js) se carga recién al tocar play, una sola vez. Si no
  carga, el reproductor funciona igual con sus propios controles (incluido el
  volumen); solo falta el indicador propio.
*/

type PandaPlayerInstancia = {
  isMuted: () => boolean;
  setVolume: (v: number) => void;
  setCurrentTime: (s: number) => void;
  play: () => void;
};

type PandaWindow = Window & {
  PandaPlayer?: new (id: string, opciones: { onReady?: () => void }) => PandaPlayerInstancia;
  pandascripttag?: Array<() => void>;
};

const API_PANDA = "https://player.pandavideo.com.br/api.v2.js";

function cargarApiPanda() {
  if (document.querySelector(`script[src="${API_PANDA}"]`)) return;
  const s = document.createElement("script");
  s.src = API_PANDA;
  s.async = true;
  document.head.appendChild(s);
}

/* Inclinación inicial de la ventana (grados) y escala, y cuánto de la entrada
   se usa para enderezarla (ver .lf-ventana en el CSS: mismos valores). */
const INCLINACION = 18;
const ESCALA_INICIAL = 0.92;

function useEnderezarAlScroll(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    /* Con soporte, lo hace el CSS (compositor, sin JS). */
    if (typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let pendiente = 0;
    const calcular = () => {
      pendiente = 0;
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      /* 0: el borde superior asoma por abajo. 1: el centro del video está en el
         centro de la pantalla (igual que animation-range: entry 0% cover 50%). */
      const centro = r.top + r.height / 2;
      const p = Math.min(1, Math.max(0, (vh + r.height / 2 - centro) / (vh / 2 + r.height / 2)));
      const t = p; /* lineal, igual que la animación CSS */
      el.style.transform =
        p >= 1
          ? "none"
          : `perspective(1400px) rotateX(${(INCLINACION * (1 - t)).toFixed(2)}deg) scale(${(ESCALA_INICIAL + (1 - ESCALA_INICIAL) * t).toFixed(4)})`;
    };
    const programar = () => {
      if (!pendiente) pendiente = requestAnimationFrame(calcular);
    };
    programar();
    window.addEventListener("scroll", programar, { passive: true });
    window.addEventListener("resize", programar);
    return () => {
      window.removeEventListener("scroll", programar);
      window.removeEventListener("resize", programar);
      cancelAnimationFrame(pendiente);
      el.style.transform = "";
    };
  }, [ref]);
}

export function VideoVsl() {
  const [activo, setActivo] = useState(false);
  const ventanaRef = useRef<HTMLDivElement>(null);
  useEnderezarAlScroll(ventanaRef);
  const [silenciado, setSilenciado] = useState(false);
  const playerRef = useRef<PandaPlayerInstancia | null>(null);
  const idIframe = `panda-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    if (!activo) return;
    const w = window as PandaWindow;
    let cancelado = false;
    const timers: number[] = [];

    w.pandascripttag = w.pandascripttag || [];
    w.pandascripttag.push(() => {
      if (cancelado || !w.PandaPlayer) return;
      const player = new w.PandaPlayer(idIframe, {
        onReady() {
          playerRef.current = player;
          /* smartAutoplay necesita un momento para probar con sonido. */
          for (const ms of [700, 1800]) {
            timers.push(
              window.setTimeout(() => {
                try {
                  if (!cancelado && player.isMuted()) setSilenciado(true);
                } catch {
                  /* API no disponible: quedan los controles de Panda */
                }
              }, ms),
            );
          }
        },
      });
    });
    cargarApiPanda();

    return () => {
      cancelado = true;
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [activo, idIframe]);

  function activarSonido() {
    const player = playerRef.current;
    try {
      player?.setCurrentTime(0);
      player?.setVolume(1);
      player?.play();
    } catch {
      /* sin API: el visitante usa el control de volumen de Panda */
    }
    setSilenciado(false);
  }

  /* Controles: además de los de Panda, botón de retroceder 10 s y barra de
     progreso real (para volver atrás mientras se mira). disableForward impide
     adelantar con la barra, como en un VSL. */
  const controles = "play-large,rewind,play,progress,current-time,mute,volume,settings,fullscreen";
  const src = `${VIDEO.embed}&autoplay=true&smartAutoplay=true&mutedIndicatorIcon=false&controls=${controles}&alternativeProgress=false&disableForward=true`;

  return (
    <div ref={ventanaRef} className="lf-ventana">
      <div className="lf-ventana__barra" aria-hidden="true">
        <span className="lf-ventana__puntos">
          <i />
          <i />
          <i />
        </span>
        <span className="lf-ventana__url">
          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2.5" y="5.2" width="7" height="5" rx="1" />
            <path d="M4.2 5.2V3.9a1.8 1.8 0 0 1 3.6 0v1.3" />
          </svg>
          {VIDEO.ventana}
        </span>
        <span className="lf-ventana__relleno" />
      </div>
      <div className="lf-video">
      {activo ? (
        <>
          <iframe
            id={idIframe}
            src={src}
            title={VIDEO.titulo}
            allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
          {silenciado ? (
            <button type="button" className="lf-sonido" onClick={activarSonido}>
              <span className="lf-sonido__placa">
                <span className="lf-sonido__icono" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z" fill="currentColor" stroke="none" />
                    <path className="lf-sonido__onda lf-sonido__onda--1" d="M15.2 9.6a3.4 3.4 0 0 1 0 4.8" />
                    <path className="lf-sonido__onda lf-sonido__onda--2" d="M17.7 7.2a6.8 6.8 0 0 1 0 9.6" />
                  </svg>
                </span>
                <span className="lf-sonido__texto">{VIDEO.sonido}</span>
              </span>
            </button>
          ) : null}
        </>
      ) : (
        <button type="button" className="lf-video__fachada" onClick={() => setActivo(true)}>
          <Image
            src={VIDEO.miniatura}
            alt=""
            fill
            sizes="(min-width: 1100px) 992px, 100vw"
            quality={85}
            fetchPriority="high"
            loading="eager"
          />
          <span className="lf-play" aria-hidden="true">
            <svg viewBox="0 0 24 28" fill="currentColor">
              <path d="M0 0v28l24-14z" />
            </svg>
          </span>
          <span className="lf-video__rotulo lf-label !text-[var(--lf-paper)]">{VIDEO.etiqueta}</span>
          <span className="sr-only">{VIDEO.play}</span>
        </button>
      )}
      </div>
    </div>
  );
}
