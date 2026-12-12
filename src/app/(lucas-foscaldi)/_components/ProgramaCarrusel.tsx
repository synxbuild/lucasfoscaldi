"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import { PROGRAMA, type FotoCapitulo } from "../content";
import { IconoRegalo, Regalos } from "./Regalos";
import { CarruselControles } from "./CarruselControles";
import { useCarrusel } from "./useCarrusel";

/*
  Programa en celular y tablet (< 1024 px): un índice + capítulos en fila.

  - Índice: los 5 temas a la vista sin tocar nada (lo esencial se entiende
    sin usar el carrusel). Cada tema es un botón que lleva a su capítulo.
  - Capítulos: tarjetas editoriales (foto grande en B/N, número en Helvetica,
    tema, título y texto aprobado) que se deslizan con el dedo, con
    scroll-snap nativo. La siguiente asoma por el borde: se ve que hay más.
  - Al deslizar, la tarjeta que entra o sale se achica y se apaga un poco
    (CSS con animation-timeline: view(inline); sin soporte, quedan quietas).
  - En escritorio se usa ProgramaLista (índice fotográfico sticky).
*/

type Fotos = Record<FotoCapitulo, StaticImageData>;

export function ProgramaCarrusel({ fotos }: { fotos: Fotos }) {
  const ref = useRef<HTMLDivElement>(null);
  const { irA, activoActual } = useCarrusel(ref);
  const capitulos = PROGRAMA.capitulos;

  return (
    <div ref={ref} className="lf-pmov">
      <ol className="lf-pmov__indice" aria-label="Temas de la masterclass">
        {capitulos.map((c, i) => (
          <li key={c.numero}>
            <button type="button" data-carrusel-ir={i} onClick={() => irA(i)} className="lf-pmov__tema">
              <span className="lf-pmov__tema-n">{c.numero}</span>
              <span>{c.tema}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="lf-carrusel__pista lf-pmov__pista" data-carrusel-pista tabIndex={0} aria-label="Capítulos de la masterclass">
        {capitulos.map((c) => {
          const regalo = c.foto === "regalos";
          return (
            <article key={c.numero} className={regalo ? "lf-pmov__cap lf-pmov__cap--regalo" : "lf-pmov__cap"} data-carrusel-item>
              <div className="lf-pmov__foto">
                <Image src={fotos[c.foto]} alt={c.alt} fill sizes="(max-width: 640px) 82vw, 420px" quality={85} className="lf-bn" />
                <span className="lf-pmov__num" aria-hidden="true">
                  {c.numero}
                </span>
              </div>
              <div className="lf-pmov__texto">
                <p className={regalo ? "lf-label lf-label--regalo" : "lf-label"}>
                  {regalo ? <IconoRegalo className="lf-label__icono" /> : null}
                  {c.tema}
                </p>
                <h3 className="lf-h3 mt-2">{c.titulo}</h3>
                {regalo ? (
                  <Regalos compacto />
                ) : (
                  <p className="lf-body mt-3">{c.texto}</p>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <CarruselControles
        total={capitulos.length}
        etiqueta="Capítulo"
        onAnterior={() => irA(activoActual() - 1)}
        onSiguiente={() => irA(activoActual() + 1)}
      />
    </div>
  );
}
