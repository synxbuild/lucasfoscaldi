"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef } from "react";
import { PROGRAMA, type FotoCapitulo } from "../content";
import { IconoRegalo, Regalos } from "./Regalos";

/*
  Programa en celular (< 768 px): los capítulos avanzan con el scroll vertical.

  - Una pista alta (≈ 80 svh de scroll por capítulo) con un escenario sticky de
    una pantalla. Al bajar, el capítulo 01 sale hacia arriba mientras entra el
    02, y así hasta el 05. Scroll NATIVO: no hay preventDefault ni scroll
    virtual; la página sigue su curso al terminar la pista.
  - El movimiento lo hace CSS con animation-timeline: view() sobre la pista
    (compositor, sin JS). Sin soporte, este componente escribe --lf-p (0 a 1) en
    un rAF con listener pasivo y el CSS deriva de ahí el estado de cada tarjeta
    (solo transform y opacity).
  - Con prefers-reduced-motion no hay pin: queda la lista apilada (el CSS base).
  - El titular con letra manuscrita vive fuera de la pista, en el flujo normal:
    su revelado (Escrito) no depende de esto.
*/

type Fotos = Record<FotoCapitulo, StaticImageData>;

export function ProgramaPin({ fotos }: { fotos: Fotos }) {
  const ref = useRef<HTMLDivElement>(null);
  const capitulos = PROGRAMA.capitulos;
  const total = capitulos.length;
  const dos = (n: number) => String(n).padStart(2, "0");

  useEffect(() => {
    const pista = ref.current;
    if (!pista) return;
    if (typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let pendiente = 0;
    const calcular = () => {
      pendiente = 0;
      const r = pista.getBoundingClientRect();
      const recorrido = r.height - window.innerHeight;
      const p = recorrido > 0 ? Math.min(1, Math.max(0, -r.top / recorrido)) : 0;
      pista.style.setProperty("--lf-p", p.toFixed(4));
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
    <div ref={ref} className="lf-ppin" data-barra="movil">
      <div className="lf-ppin__escena">
        <div className="lf-ppin__progreso" aria-hidden="true">
          <span className="lf-ppin__nums">
            {capitulos.map((c, i) => (
              <span key={c.numero} className="lf-ppin__n" style={{ "--k": i } as React.CSSProperties}>
                {c.numero} / {dos(total)}
              </span>
            ))}
          </span>
          <span className="lf-ppin__barra">
            <i />
          </span>
        </div>

        <div className="lf-ppin__cartas">
          {capitulos.map((c, i) => {
            const regalo = c.foto === "regalos";
            return (
              <article key={c.numero} className="lf-ppin__cap" style={{ "--k": i } as React.CSSProperties}>
                <div className={regalo ? "lf-ppin__foto lf-ppin__foto--regalo" : "lf-ppin__foto"}>
                  <Image src={fotos[c.foto]} alt={c.alt} fill sizes="100vw" quality={85} className="lf-bn" />
                  <span className="lf-pmov__num" aria-hidden="true">
                    {c.numero}
                  </span>
                </div>
                <div className="lf-ppin__texto">
                  <p className={regalo ? "lf-label lf-label--regalo" : "lf-label"}>
                    {regalo ? <IconoRegalo className="lf-label__icono" /> : null}
                    {c.tema}
                  </p>
                  <h3 className="lf-h3 mt-2">{c.titulo}</h3>
                  {regalo ? <Regalos compacto /> : <p className="lf-body mt-3">{c.texto}</p>}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
