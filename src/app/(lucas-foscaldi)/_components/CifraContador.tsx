"use client";

import { useEffect, useRef } from "react";

/*
  "10.000" del hero: cuenta de 0 a la cifra final una sola vez, rápido (1,3 s) y
  frenando al llegar (ease-out), para que el visitante alcance a verla subir.

  - Sin saltos de diseño: un "fantasma" invisible con la cifra final reserva
    el ancho exacto, y el número que se anima se apoya a la izquierda, pegado a
    "USD", y crece hacia la derecha.
  - Sin re-renders de React: el texto se escribe directo en el nodo en cada
    frame de requestAnimationFrame.
  - SSR / sin JavaScript / prefers-reduced-motion: el HTML ya trae "10.000" y es
    el valor final (se muestra estático). Solo el cliente lo anima: oculta el
    número un instante, lo pone en 0 y cuenta; si la página hidrata tarde, el CSS
    lo muestra igual (con el valor final) a los 2,6 s y no se reinicia.
  - La animación arranca junto con la entrada del titular (ver .lf-in).
  - Formato español con punto de miles.
*/

const DURACION_MS = 1300;
/** Si la página hidrata después de esto, la cifra ya se vio: no se reinicia. */
const LIMITE_HIDRATACION_MS = 2300;
/** La animación arranca junto con la entrada del titular (ver .lf-in). */
const RETRASO_MS = 150;

const conPuntos = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
/* El punto de miles va en su propio <span> para darle espacio y peso (ver
   .lf-cifra__punto). Solo dígitos y puntos: seguro como innerHTML. */
const conmarcado = (n: number) => conPuntos(n).replace(/\./g, '<span class="lf-cifra__punto">.</span>');
function Marcado({ texto }: { texto: string }) {
  return texto.split(".").map((parte, i) => (
    <span key={i} style={{ display: "contents" }}>
      {i > 0 ? <span className="lf-cifra__punto">.</span> : null}
      {parte}
    </span>
  ));
}
/* Ease-out cúbico: arranca rápido y frena suave al final. */
const desacelera = (t: number) => 1 - Math.pow(1 - t, 3);

export function CifraContador({ valor }: { valor: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const final = conPuntos(valor);

  useEffect(() => {
    const nodo = ref.current;
    if (!nodo) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (performance.now() > LIMITE_HIDRATACION_MS) return;

    let raf = 0;
    let inicio = 0;
    const desde = 0;
    nodo.innerHTML = conmarcado(desde);
    /* Hasta acá el número estaba oculto (ver .lf-cifra en el CSS): así nunca
       se ve "10.000" → "9.000" de golpe al hidratar. */
    if (nodo.parentElement) nodo.parentElement.dataset.listo = "true";

    const paso = (ahora: number) => {
      if (!inicio) inicio = ahora;
      const t = Math.min(1, (ahora - inicio) / DURACION_MS);
      nodo.innerHTML = conmarcado(Math.round(desde + desacelera(t) * (valor - desde)));
      if (t < 1) raf = requestAnimationFrame(paso);
    };
    const espera = window.setTimeout(() => {
      raf = requestAnimationFrame(paso);
    }, RETRASO_MS);

    return () => {
      window.clearTimeout(espera);
      cancelAnimationFrame(raf);
      nodo.innerHTML = conmarcado(valor);
    };
  }, [valor, final]);

  return (
    <span className="lf-cifra">
      <span className="sr-only">{final}</span>
      <span className="lf-cifra__fantasma" aria-hidden="true">
        <Marcado texto={final} />
      </span>
      <span ref={ref} className="lf-cifra__vivo" aria-hidden="true">
        <Marcado texto={final} />
      </span>
    </span>
  );
}
