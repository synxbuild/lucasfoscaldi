"use client";

import { cn } from "@/lib/cn";
import { ANCLAS, CTA } from "../content";
import { useRegistroPopup } from "./RegistroPopup";

/**
 * El llamado a la acción de la página.
 *
 * - Por defecto abre el popup con el formulario de registro (RegistroPopup):
 *   es un <button> porque ejecuta una acción, no navega.
 * - Con `irAlFormulario` (solo el CTA del hero) lleva con scroll suave al
 *   formulario en línea de más abajo: es un <a href="#registro"> porque navega
 *   dentro de la página (sin JavaScript igual salta al ancla).
 *
 * El estilo de píldora está en .lf-cta (landing.css).
 */
export function Cta({
  className,
  variante,
  irAlFormulario,
}: {
  className?: string;
  variante?: "claro" | "oscuro";
  irAlFormulario?: boolean;
}) {
  const { abrir } = useRegistroPopup();
  const clases = cn("lf-cta", variante === "oscuro" && "lf-cta--dark", className);
  const contenido = (
    <>
      <span className="lf-cta__texto">{CTA.texto}</span>
      <span className="lf-cta__arrow" aria-hidden="true" />
    </>
  );

  if (irAlFormulario) {
    return (
      <a href={`#${ANCLAS.registro}`} onClick={irAlRegistro} className={clases}>
        {contenido}
      </a>
    );
  }

  return (
    <button type="button" aria-haspopup="dialog" onClick={(e) => abrir(e.currentTarget)} className={clases}>
      {contenido}
    </button>
  );
}

/*
  Scroll al formulario en línea. Con movimiento reducido el salto es instantáneo
  y el foco se mueve de inmediato. Si no, el foco espera a que termine el scroll
  (scrollend, con un plazo de respaldo) para no interrumpirlo.

  El foco va al título del formulario (h2 con tabIndex -1), no a un campo:
  enfocar un campo abriría el teclado del celular sin que el visitante lo
  pidiera. preventScroll evita un segundo desplazamiento.
*/
function irAlRegistro(e: React.MouseEvent<HTMLAnchorElement>) {
  const destino = document.getElementById(ANCLAS.registro);
  if (!destino) return;
  e.preventDefault();
  const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const titulo = destino.querySelector<HTMLElement>("h2");
  let enfocado = false;
  const enfocar = () => {
    if (enfocado) return;
    enfocado = true;
    titulo?.focus({ preventScroll: true });
  };
  destino.scrollIntoView({ behavior: reducido ? "instant" : "smooth", block: "start" });
  if (reducido) {
    enfocar();
    return;
  }
  window.addEventListener("scrollend", enfocar, { once: true });
  window.setTimeout(enfocar, 1100);
}
