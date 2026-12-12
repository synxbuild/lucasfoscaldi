"use client";

import { useEffect } from "react";

/*
  Red de seguridad del efecto "cortina" del bloque final (.lf-final).

  El bloque queda fijo al fondo de la pantalla con su alto igual al de la
  pantalla. Si en un celular bajo o angosto su contenido no entra, una parte
  quedaría tapada para siempre. Por eso se mide el contenido real y, si no
  entra, se marca data-encaja="false" y el bloque vuelve al flujo normal (sin
  efecto, pero completo). Se recalcula al cambiar el tamaño de la pantalla.

  Teclado: como el bloque está "en pantalla" aunque lo tape el contenido, el
  navegador no desplaza la página al enfocar su botón. Si el foco entra al
  bloque y todavía no se descubrió, se baja hasta el final para que se vea.
*/
export function AjusteFinal() {
  useEffect(() => {
    const final = document.querySelector<HTMLElement>(".lf-final");
    const cierre = final?.querySelector<HTMLElement>(".lf-final__cierre");
    const contenido = final?.querySelector<HTMLElement>(".lf-final__contenido");
    const pie = final?.querySelector<HTMLElement>(".lf-pie");
    if (!final || !cierre || !contenido || !pie) return;

    const medir = () => {
      const estilo = getComputedStyle(cierre);
      /* En celular la foto va en el flujo (position: relative) y ocupa lugar. */
      const foto = final.querySelector<HTMLElement>(".lf-final__foto");
      const fotoEstilo = foto ? getComputedStyle(foto) : null;
      const alturaFoto =
        foto && fotoEstilo && fotoEstilo.position === "relative"
          ? foto.offsetHeight + parseFloat(fotoEstilo.marginBottom || "0")
          : 0;
      const necesario =
        alturaFoto +
        contenido.offsetHeight +
        parseFloat(estilo.paddingTop) +
        parseFloat(estilo.paddingBottom) +
        pie.offsetHeight;
      final.dataset.encaja = String(necesario <= window.innerHeight);
    };

    const alEnfocar = () => {
      const fin = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY < fin - 2) window.scrollTo({ top: fin });
    };

    medir();
    const observer = new ResizeObserver(medir);
    observer.observe(contenido);
    observer.observe(pie);
    window.addEventListener("resize", medir);
    final.addEventListener("focusin", alEnfocar);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", medir);
      final.removeEventListener("focusin", alEnfocar);
    };
  }, []);

  return null;
}
