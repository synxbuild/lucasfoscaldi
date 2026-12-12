"use client";

import { useSyncExternalStore } from "react";
import { EVENTO } from "../content";

/*
  Cuenta regresiva hasta EVENTO.fechaISO, compartida por el contador del
  registro y la barra superior. Un solo cálculo, dos presentaciones.

  El servidor devuelve null (no conoce la hora del visitante) y el cliente toma
  el control al hidratar, sin desajuste de hidratación. Cuando la clase empieza,
  `terminado` pasa a true: cada presentación decide qué mostrar (ambas se
  ocultan, sin inventar urgencia).
*/

const OBJETIVO = Date.parse(EVENTO.fechaISO);

function suscribir(avisar: () => void) {
  const id = window.setInterval(avisar, 1000);
  return () => window.clearInterval(id);
}

const segundoActual = () => Math.floor(Date.now() / 1000);
const enServidor = () => null;

export type CuentaRegresiva = {
  /** null hasta hidratar. */
  valores: { d: number; h: number; m: number; s: number } | null;
  terminado: boolean;
};

export function useCuentaRegresiva(): CuentaRegresiva {
  const ahora = useSyncExternalStore(suscribir, segundoActual, enServidor);
  const restante = ahora === null ? null : Math.max(0, OBJETIVO / 1000 - ahora);
  if (restante === null) return { valores: null, terminado: false };
  if (restante === 0) return { valores: null, terminado: true };
  return {
    valores: {
      d: Math.floor(restante / 86400),
      h: Math.floor(restante / 3600) % 24,
      m: Math.floor(restante / 60) % 60,
      s: Math.floor(restante) % 60,
    },
    terminado: false,
  };
}

export const dos = (n: number) => String(n).padStart(2, "0");
