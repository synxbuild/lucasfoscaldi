"use client";

import { cn } from "@/lib/cn";
import { REGISTRO } from "../content";
import { dos, useCuentaRegresiva } from "./useCuentaRegresiva";

/*
  Cuenta regresiva hasta EVENTO.fechaISO (fecha y zona verificadas). No se
  reinicia ni inventa urgencia: cuando la clase empieza, desaparece. La lógica
  vive en useCuentaRegresiva (compartida con la barra superior).
*/

export function Contador({ className }: { className?: string }) {
  const { valores, terminado } = useCuentaRegresiva();
  if (terminado) return null;

  const u = REGISTRO.contadorUnidades;
  const celdas = [
    { clave: "d", etiqueta: u.d },
    { clave: "h", etiqueta: u.h },
    { clave: "m", etiqueta: u.m },
    { clave: "s", etiqueta: u.s },
  ] as const;

  return (
    <div className={className}>
      <div
        className={cn("lf-contador")}
        role="timer"
        aria-label={
          valores
            ? `${valores.d} días, ${valores.h} horas y ${valores.m} minutos para el comienzo de la clase`
            : REGISTRO.contadorAria
        }
      >
        {celdas.map((celda) => (
          <div key={celda.clave} aria-hidden="true">
            <span className="lf-contador__n">{valores ? dos(valores[celda.clave]) : "--"}</span>
            <span className="lf-label mt-2 block">{celda.etiqueta}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
