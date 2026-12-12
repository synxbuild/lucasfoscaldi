"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/*
  Palabra manuscrita que "se escribe" al entrar en pantalla: una máscara con
  borde suave la descubre de izquierda a derecha, una sola vez. La duración
  depende del largo de la palabra.

  - Sin JavaScript o con prefers-reduced-motion se ve completa desde el inicio
    (todo el efecto está en CSS bajo `(scripting: enabled)` y
    `prefers-reduced-motion: no-preference`; ver .lf-escribir).
  - Si por algún motivo la hidratación no ocurre, una animación de seguridad
    la descubre igual a los 3,5 s.
*/
export function Escrito({
  children,
  className,
  retraso = 0,
}: {
  children: string;
  className?: string;
  /** Espera extra, en ms, antes de empezar a escribir. */
  retraso?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [escrito, setEscrito] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      /* Sin observer no se anima: se descubre sin transición. */
      const id = requestAnimationFrame(() => setEscrito(true));
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          setEscrito(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const duracion = Math.min(2400, 420 + children.length * 62);

  return (
    <span
      ref={ref}
      className={cn("lf-escribir", className)}
      data-escrito={escrito ? "true" : undefined}
      style={{ "--esc-dur": `${duracion}ms`, "--esc-retraso": `${retraso}ms` } as React.CSSProperties}
    >
      {children}
    </span>
  );
}
