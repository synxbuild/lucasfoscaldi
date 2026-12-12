"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef } from "react";
import { PROGRAMA, type FotoCapitulo } from "../content";
import { IconoRegalo, Regalos } from "./Regalos";

/*
  Programa en celular (< 768 px): tarjetas apiladas (deck).

  - Cada capítulo es una tarjeta sticky. Al bajar, la siguiente sube y se apila
    sobre la anterior; las anteriores quedan asomando arriba (un filo de unos
    14 px por tarjeta) un poco más chicas y oscurecidas.
  - Scroll NATIVO: sin preventDefault ni scroll virtual. Solo transform y
    opacity, con alto en svh (nada de texto cortado en 360 × 640).
  - El movimiento lo hace CSS con scroll-driven animations: cada <li> define una
    view-timeline (--stk1…--stk4) y la tarjeta ANTERIOR la usa para achicarse y
    oscurecerse mientras la siguiente sube (timeline-scope en la <ol>). Sin
    soporte (Firefox, Safari viejo) este componente escribe --p (0 a 1) en cada
    tarjeta con un rAF y un listener pasivo, y el CSS deriva el mismo estado.
  - Con prefers-reduced-motion no hay pila: lista vertical simple (CSS base).
*/

type Fotos = Record<FotoCapitulo, StaticImageData>;

export function ProgramaPila({ fotos }: { fotos: Fotos }) {
  const ref = useRef<HTMLOListElement>(null);
  const capitulos = PROGRAMA.capitulos;
  const nombresTimeline = capitulos.slice(1).map((_, i) => `--stk${i + 1}`);

  useEffect(() => {
    const lista = ref.current;
    if (!lista) return;
    if (typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = Array.from(lista.querySelectorAll<HTMLElement>(".lf-pstack__item"));
    let pendiente = 0;
    const calcular = () => {
      pendiente = 0;
      const alto = window.innerHeight;
      for (let i = 0; i < items.length - 1; i++) {
        const sig = items[i + 1];
        /* top en el que se pega la siguiente (su "top" sticky calculado). */
        const pegada = parseFloat(getComputedStyle(sig).top) || 0;
        const arriba = sig.getBoundingClientRect().top;
        const p = Math.min(1, Math.max(0, (alto - arriba) / Math.max(1, alto - pegada)));
        items[i].style.setProperty("--p", p.toFixed(3));
      }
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
    };
  }, []);

  return (
    <ol
      ref={ref}
      className="lf-pstack"
      data-barra="movil"
      style={{ timelineScope: nombresTimeline.join(", ") } as React.CSSProperties}
    >
      {capitulos.map((c, i) => {
        const regalo = c.foto === "regalos";
        return (
          <li
            key={c.numero}
            className="lf-pstack__item"
            data-ultimo={i === capitulos.length - 1 ? "true" : undefined}
            style={
              {
                "--k": i,
                "--tl": `--stk${i}`,
                "--tl-sig": `--stk${i + 1}`,
              } as React.CSSProperties
            }
          >
            <article className="lf-pstack__card">
              <div className={regalo ? "lf-pstack__foto lf-pstack__foto--regalo" : "lf-pstack__foto"}>
                <Image src={fotos[c.foto]} alt={c.alt} fill sizes="100vw" quality={85} className="lf-bn" />
                <span className="lf-pmov__num" aria-hidden="true">
                  {c.numero}
                </span>
              </div>
              <div className="lf-pstack__texto">
                <p className={regalo ? "lf-label lf-label--regalo" : "lf-label"}>
                  {regalo ? <IconoRegalo className="lf-label__icono" /> : null}
                  {c.tema}
                </p>
                <h3 className="lf-h3 mt-2">{c.titulo}</h3>
                {regalo ? <Regalos compacto /> : <p className="lf-body mt-3">{c.texto}</p>}
              </div>
            </article>
          </li>
        );
      })}
      {/* Cola de scroll: deja leer la última tarjeta antes de que la pila se vaya. */}
      <li className="lf-pstack__fin" aria-hidden="true" />
    </ol>
  );
}
