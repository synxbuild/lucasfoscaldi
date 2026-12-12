"use client";

import { cn } from "@/lib/cn";
import { CTA } from "../content";
import { useRegistroPopup } from "./RegistroPopup";

/**
 * El llamado a la acción de la página. Abre el popup con el formulario de
 * registro (RegistroPopup): es un <button> porque ejecuta una acción, no
 * navega. El estilo de píldora está en .lf-cta (landing.css).
 */
export function Cta({ className, variante }: { className?: string; variante?: "claro" | "oscuro" }) {
  const { abrir } = useRegistroPopup();
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={(e) => abrir(e.currentTarget)}
      className={cn("lf-cta", variante === "oscuro" && "lf-cta--dark", className)}
    >
      <span className="lf-cta__texto">{CTA.texto}</span>
      <span className="lf-cta__arrow" aria-hidden="true" />
    </button>
  );
}
