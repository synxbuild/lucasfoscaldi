"use client";

import { useEffect, useRef, useState } from "react";
import { ALUMNOS } from "../content";
import { POSTERS } from "../_assets/posters";

/*
  Testimonios: un caso destacado con su video y el índice de los cinco casos
  al lado. Cada fila del índice ya muestra nombre y cambio de rol, así que se
  entiende todo sin tocar nada; tocar una fila cambia el video destacado.

  - Un solo <video> en la página (preload="metadata"): no se descargan los
    cinco archivos.
  - Nunca hay reproducción automática con sonido: el visitante da play.
*/

export function AlumnosVitrina() {
  const [activo, setActivo] = useState(0);
  const caso = ALUMNOS.casos[activo];
  const videoRef = useRef<HTMLVideoElement>(null);

  /* En celular esta vitrina está oculta (se usa AlumnosGaleria): el video
     arranca con preload="none" y solo pide metadatos si está en pantalla. */
  useEffect(() => {
    const v = videoRef.current;
    if (v && v.offsetParent !== null) v.preload = "metadata";
  }, [caso.video]);

  return (
    <div className="lf-alumnos__grid">
      <div>
        <div className="lf-reproductor">
          <video
            key={caso.video}
            ref={videoRef}
            src={`${caso.video}#t=1`}
            poster={POSTERS[activo].src}
            controls
            playsInline
            preload="none"
            aria-label={`${ALUMNOS.reproducir} ${caso.nombre}`}
          />
        </div>
        <div key={caso.nombre} className="lf-caso-activo" aria-live="polite">
          <p className="lf-label">
            {caso.nombre} · {caso.cambio}
          </p>
          <blockquote>{caso.resultado}</blockquote>
        </div>
      </div>

      <div>
        <ul className="lf-casos">
          {ALUMNOS.casos.map((c, i) => (
            <li key={c.nombre}>
              <button
                type="button"
                className="lf-caso"
                aria-pressed={i === activo}
                onClick={() => setActivo(i)}
              >
                <span className="lf-caso__n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="lf-caso__nombre">
                  <span className="sr-only">{ALUMNOS.verCaso} </span>
                  {c.nombre}
                </span>
                <span className="lf-caso__cambio">{c.cambio}</span>
                <span className="lf-caso__estado" aria-hidden="true">
                  <svg viewBox="0 0 24 28" fill="currentColor">
                    <path d="M0 0v28l24-14z" />
                  </svg>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
