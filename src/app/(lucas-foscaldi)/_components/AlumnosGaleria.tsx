"use client";

import { useCallback, useEffect, useRef } from "react";
import { ALUMNOS } from "../content";
import { POSTERS } from "../_assets/posters";
import { CarruselControles } from "./CarruselControles";
import { useCarrusel } from "./useCarrusel";

/*
  Testimonios en celular y tablet (< 1024 px): galería horizontal.

  - Un caso por vez, con la siguiente tarjeta asomando por el borde.
  - Deslizar con el dedo sobre el texto de la tarjeta (scroll-snap nativo). Sobre
    el video, el gesto horizontal NO mueve la galería (touch-action: pan-y):
    así no se cambia de caso por accidente al usar los controles del video.
  - Sin autoplay. Un video a la vez: al dar play se pausan los demás, y el que
    sale de la vista se pausa solo.
  - Carga liviana: los videos arrancan con preload="none"; solo el caso activo
    y el siguiente piden sus metadatos (el primer fotograma). En datos móviles
    no se descargan los 5 archivos.
  - En escritorio se usa AlumnosVitrina (reproductor + índice).
*/
const videosDe = (raiz: HTMLElement | null) => Array.from(raiz?.querySelectorAll<HTMLVideoElement>("video") ?? []);

export function AlumnosGaleria() {
  const ref = useRef<HTMLDivElement>(null);

  const alCambiar = useCallback((activo: number) => {
    const lista = videosDe(ref.current);
    lista.forEach((v, i) => {
      if (i !== activo && !v.paused) v.pause();
    });
    /* El activo y el siguiente piden su primer fotograma. */
    for (const j of [activo, activo + 1]) {
      const v = lista[j];
      if (v && v.preload === "none") v.preload = "metadata";
    }
  }, []);

  const { irA, activoActual } = useCarrusel(ref, { onActivo: alCambiar });

  /* Un video a la vez. */
  useEffect(() => {
    const lista = videosDe(ref.current);
    const alPlay = (e: Event) => {
      lista.forEach((v) => {
        if (v !== e.target && !v.paused) v.pause();
      });
    };
    lista.forEach((v) => v.addEventListener("play", alPlay));
    return () => lista.forEach((v) => v.removeEventListener("play", alPlay));
  }, []);

  /* Si la galería entera sale de la pantalla, se pausa lo que esté sonando. */
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting) videosDe(el).forEach((v) => !v.paused && v.pause());
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="lf-amov" data-barra>
      <div className="lf-carrusel__pista lf-amov__pista" data-carrusel-pista tabIndex={0} aria-label="Testimonios de alumnos">
        {ALUMNOS.casos.map((c, i) => (
          <article key={c.nombre} className="lf-amov__caso" data-carrusel-item aria-label={`${i + 1} de ${ALUMNOS.casos.length}: ${c.nombre}`}>
            <div className="lf-amov__video">
              <video
                src={`${c.video}#t=1`}
                poster={POSTERS[i].src}
                controls
                playsInline
                preload="none"
                aria-label={`${ALUMNOS.reproducir} ${c.nombre}`}
              />
            </div>
            <div className="lf-amov__texto">
              <p className="lf-amov__nombre">{c.nombre}</p>
              <p className="lf-label mt-1">{c.cambio}</p>
              <blockquote className="lf-amov__resultado">{c.resultado}</blockquote>
            </div>
          </article>
        ))}
      </div>

      <CarruselControles
        total={ALUMNOS.casos.length}
        etiqueta="Testimonio"
        onAnterior={() => irA(activoActual() - 1)}
        onSiguiente={() => irA(activoActual() + 1)}
      />
    </div>
  );
}
