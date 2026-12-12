"use client";

import { useEffect, useState } from "react";
import { HERO, NAV, REGISTRO } from "../content";
import { Grano } from "./Grano";
import { useRegistroPopup } from "./RegistroPopup";
import { dos, useCuentaRegresiva } from "./useCuentaRegresiva";

/*
  Barra superior fija: marca a la izquierda, cuenta regresiva a la derecha.

  - Oculta mientras el hero está en pantalla (tiene su propia barra superior).
  - Después del hero: aparece al bajar y se esconde al subir. Umbral de 8 px de
    recorrido sostenido en un sentido para no parpadear por temblores del dedo.
  - Se esconde mientras el popup de registro está abierto.
  - Scroll con listener pasivo + rAF; solo cambia estado de React cuando cambia
    la visibilidad. El movimiento es transform + opacity (CSS).
  - Mientras está visible marca <html data-lf-nav="true">: en escritorio la
    barra del CTA (BarraFija, también arriba) se desplaza debajo de esta.
  - Accesibilidad: la cuenta visual es aria-hidden; el lector de pantalla recibe
    un texto estático que solo cambia por minuto y sin aria-live (no se anuncia).
  - Cuando la clase ya empezó, queda solo la marca (el contador también
    desaparece en el registro).
*/

const UMBRAL = 8;

export function BarraSuperior() {
  const [visible, setVisible] = useState(false);
  const { abierto } = useRegistroPopup();
  const { valores, terminado } = useCuentaRegresiva();

  useEffect(() => {
    let pendiente = 0;
    let ultimoY = window.scrollY;
    let acumulado = 0;
    let actual = false;
    const fijar = (v: boolean) => {
      if (v === actual) return;
      actual = v;
      setVisible(v);
    };
    const calcular = () => {
      pendiente = 0;
      const y = window.scrollY;
      const hero = document.querySelector("[data-hero]");
      const heroEnPantalla = hero ? hero.getBoundingClientRect().bottom > 0 : y < window.innerHeight;
      const d = y - ultimoY;
      ultimoY = y;
      if (heroEnPantalla) {
        acumulado = 0;
        fijar(false);
        return;
      }
      /* Acumula en el sentido actual; un cambio de sentido reinicia la cuenta. */
      acumulado = Math.sign(d) === Math.sign(acumulado) ? acumulado + d : d;
      if (acumulado > UMBRAL) fijar(true);
      else if (acumulado < -UMBRAL) fijar(false);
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

  const mostrar = visible && !abierto;

  useEffect(() => {
    const raiz = document.documentElement;
    if (mostrar) raiz.dataset.lfNav = "true";
    else delete raiz.dataset.lfNav;
    return () => {
      delete raiz.dataset.lfNav;
    };
  }, [mostrar]);

  const u = REGISTRO.contadorUnidades;
  const celdas = [
    { clave: "d", etiqueta: u.d },
    { clave: "h", etiqueta: u.h },
    { clave: "m", etiqueta: u.m },
    { clave: "s", etiqueta: u.s },
  ] as const;
  return (
    <div className="lf-nav" data-visible={mostrar} role="region" aria-label={NAV.aria} inert={!mostrar}>
      <Grano />
      <div className="lf-nav__fila">
        <p className="lf-wordmark lf-nav__marca">{HERO.marca}</p>
        {valores && !terminado ? (
          <>
            {/* Misma pieza que el contador de la sección 2 (.lf-contador), en
                miniatura: casilleros con filete, número y etiqueta debajo. */}
            <div className="lf-contador lf-contador--mini" aria-hidden="true">
              {celdas.map((celda) => (
                <div key={celda.clave}>
                  <span className="lf-contador__n">{dos(valores[celda.clave])}</span>
                  <span className="lf-label lf-contador__u">{celda.etiqueta}</span>
                </div>
              ))}
            </div>
            <p className="sr-only">{NAV.cuentaAria(valores.d, valores.h, valores.m)}</p>
          </>
        ) : null}
      </div>
    </div>
  );
}
