"use client";

import { useEffect } from "react";

/*
  TEMPORAL (elegir variante de la promesa del hero): lee ?promesa=a|b|c y lo
  copia a data-promesa en el hero. Es un efecto de cliente a propósito: la
  página sigue siendo estática (no se lee searchParams en el servidor). Cuando
  el cliente elija, se borra este componente y los estilos [data-promesa] que
  no ganen (ver CONTEXTO.md).
*/
export function PromesaVariante() {
  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get("promesa")?.toLowerCase();
    if (v === "a" || v === "b" || v === "c") {
      document.querySelector<HTMLElement>(".lf-hero")?.setAttribute("data-promesa", v);
    }
  }, []);
  return null;
}
