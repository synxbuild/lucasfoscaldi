"use client";

import { useEffect, useState } from "react";
import { EVENTO, REGISTRO } from "../content";
import { Flag, esCodigoBandera } from "./Flag";

/*
  Hora de la clase en cada país, como tablero de salidas (split-flap): cada 5 s
  cambia el país y cada carácter gira por separado (mitad superior que cae,
  mitad inferior que sube), con un pequeño escalonado de izquierda a derecha.

  - Las horas se calculan con Intl desde EVENTO.fechaISO (zona horaria real de
    cada país, incluido horario de verano), no se escriben a mano.
  - Accesibilidad: el tablero es decorativo (aria-hidden) y NO anuncia nada;
    la lista completa está en un <ul> solo para lectores de pantalla.
  - Sin JavaScript o con prefers-reduced-motion queda fijo en el primer país
    (Argentina, la hora base del evento).
  - La rotación solo corre mientras el tablero está en pantalla y la pestaña
    visible.
*/

const INTERVALO_MS = 5000;
const ANCHO_NOMBRE = 9; // "ARGENTINA", el nombre más largo

type Fila = { codigo: string; nombre: string; hora: string; horaTexto: string };

function calcularFilas(): Fila[] {
  const fecha = new Date(EVENTO.fechaISO);
  return EVENTO.zonas.map((z) => {
    const partes = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      timeZone: z.tz,
    }).format(fecha);
    const [h, m] = partes.split(":");
    return {
      codigo: z.codigo,
      nombre: z.nombre,
      hora: `${h}:${m}`,
      horaTexto: m === "00" ? `${Number(h)} h` : `${Number(h)}:${m} h`,
    };
  });
}

/** Un carácter del tablero. Al cambiar, gira la mitad vieja y baja la nueva. */
function Casilla({ caracter, indice }: { caracter: string; indice: number }) {
  const [estado, setEstado] = useState({ actual: caracter, previo: caracter, n: 0 });
  if (estado.actual !== caracter) {
    setEstado({ actual: caracter, previo: estado.actual, n: estado.n + 1 });
  }
  const girando = estado.previo !== estado.actual;
  const vacio = (c: string) => (c === " " ? "\u00a0" : c);

  return (
    <span className="lf-flap" data-vacio={caracter === " " && !girando ? "true" : undefined} style={{ "--k": indice } as React.CSSProperties}>
      {/* Mitades fijas: arriba, el carácter nuevo; abajo, el viejo (hasta que lo cubre la hoja que cae). */}
      <span className="lf-flap__m lf-flap__m--sup">
        <span>{vacio(estado.actual)}</span>
      </span>
      <span className="lf-flap__m lf-flap__m--inf">
        <span>{vacio(girando ? estado.previo : estado.actual)}</span>
      </span>
      {girando ? (
        <span key={estado.n} className="lf-flap__hojas" aria-hidden="true">
          <span className="lf-flap__m lf-flap__m--sup lf-flap__m--cae">
            <span>{vacio(estado.previo)}</span>
          </span>
          <span
            className="lf-flap__m lf-flap__m--inf lf-flap__m--sube"
            onAnimationEnd={() => setEstado((e) => ({ ...e, previo: e.actual }))}
          >
            <span>{vacio(estado.actual)}</span>
          </span>
        </span>
      ) : null}
    </span>
  );
}

export function HoraPaises() {
  const [filas] = useState(calcularFilas);
  const [indice, setIndice] = useState(0);
  const [raiz, setRaiz] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!raiz) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let visible = false;
    let id = 0;
    const parar = () => {
      window.clearInterval(id);
      id = 0;
    };
    const arrancar = () => {
      if (id || !visible || document.hidden) return;
      id = window.setInterval(() => setIndice((i) => (i + 1) % filas.length), INTERVALO_MS);
    };
    const io = new IntersectionObserver(
      ([entrada]) => {
        visible = entrada.isIntersecting;
        if (visible) arrancar();
        else parar();
      },
      { threshold: 0.4 },
    );
    io.observe(raiz);
    const alCambiarVisibilidad = () => (document.hidden ? parar() : arrancar());
    document.addEventListener("visibilitychange", alCambiarVisibilidad);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", alCambiarVisibilidad);
      parar();
    };
  }, [raiz, filas.length]);

  const fila = filas[indice];
  const nombre = fila.nombre.toUpperCase().padEnd(ANCHO_NOMBRE, " ");
  const hora = fila.hora; // "19:00"

  return (
    <div ref={setRaiz} className="lf-hora">
      <div className="lf-hora__tablero" aria-hidden="true">
        <span className="lf-hora__bandera" key={fila.codigo}>
          {esCodigoBandera(fila.codigo) ? <Flag codigo={fila.codigo} /> : null}
        </span>
        <span className="lf-hora__cifras">
          {Array.from(hora).map((c, i) =>
            c === ":" ? (
              <span key={i} className="lf-hora__dos">
                :
              </span>
            ) : (
              <Casilla key={i} caracter={c} indice={i} />
            ),
          )}
          <span className="lf-hora__h">h</span>
        </span>
        <span className="lf-hora__nombre">
          {Array.from(nombre).map((c, i) => (
            <Casilla key={i} caracter={c} indice={i + 2} />
          ))}
        </span>
      </div>

      <ul className="sr-only" aria-label={REGISTRO.horaPaisesAria}>
        {filas.map((f) => (
          <li key={f.codigo}>
            {f.nombre}: {f.horaTexto}
          </li>
        ))}
      </ul>
    </div>
  );
}
