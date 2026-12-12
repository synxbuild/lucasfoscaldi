"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { PROGRAMA, type FotoCapitulo } from "../content";
import { IconoRegalo, Regalos } from "./Regalos";

/*
  Programa de la clase como índice fotográfico.

  - Escritorio: a la izquierda, un marco fijo (sticky) con la foto y el número
    del capítulo que está en el centro de la pantalla; a la derecha, los cinco
    capítulos. El scroll es el normal: no hay secuestro ni animación forzada.
  - Móvil: cada capítulo lleva su propia foto, en una lista vertical.
  - Sin JavaScript se ven todos los capítulos completos (el resaltado es un
    extra que se activa al hidratar).
*/

type Fotos = Record<FotoCapitulo, StaticImageData>;

export function ProgramaLista({ fotos }: { fotos: Fotos }) {
  const [activo, setActivo] = useState(0);
  const [conJs, setConJs] = useState(false);
  const listaRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const lista = listaRef.current;
    if (!lista || !("IntersectionObserver" in window)) return;
    const items = Array.from(lista.querySelectorAll<HTMLElement>("[data-capitulo]"));
    const observer = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) setActivo(Number(entrada.target.getAttribute("data-capitulo")));
        }
      },
      /* Una franja en el centro de la pantalla decide el capítulo activo. */
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    items.forEach((item) => observer.observe(item));
    const raf = requestAnimationFrame(() => setConJs(true));
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const capitulos = PROGRAMA.capitulos;

  return (
    <div className="lf-programa__grid">
      <div className="lf-indice" aria-hidden="true">
        <div className="lf-indice__marco">
          {capitulos.map((c, i) => (
            <div key={c.numero} className="lf-indice__foto" data-activo={i === activo}>
              <Image
                src={fotos[c.foto]}
                alt=""
                fill
                sizes="(min-width: 1024px) 34vw, 100vw"
                quality={85}
                className="lf-bn"
              />
            </div>
          ))}
          <span className="lf-indice__num">{capitulos[activo].numero}</span>
          <span className="lf-indice__barra">
            {capitulos.map((c, i) => (
              <i key={c.numero} data-activo={i === activo} />
            ))}
          </span>
        </div>
      </div>

      <ol ref={listaRef} className="lf-programa__lista" data-js={conJs}>
        {capitulos.map((c, i) => {
          const regalo = c.foto === "regalos";
          return (
            <li
              key={c.numero}
              data-capitulo={i}
              data-activo={i === activo}
              className={cn("lf-capitulo", regalo && "lf-capitulo--regalo")}
            >
              <span className="lf-capitulo__num" aria-hidden="true">
                {c.numero}
              </span>
              <div>
                <div className="lf-capitulo__foto">
                  <Image src={fotos[c.foto]} alt={c.alt} fill sizes="(max-width: 1023px) 92vw, 34vw" className="lf-bn" />
                </div>
                <p className={regalo ? "lf-label lf-label--regalo" : "lf-label"}>
                  {regalo ? <IconoRegalo className="lf-label__icono" /> : null}
                  {c.tema}
                </p>
                <h3 className="lf-h3 mt-3">{c.titulo}</h3>
                {regalo ? (
                  <Regalos />
                ) : (
                  <p className="lf-body mt-4 max-w-[34rem]">{c.texto}</p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
