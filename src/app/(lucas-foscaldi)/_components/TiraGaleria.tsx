"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { TIRA } from "../content";

/*
  Galería de viaje: dos filas que se desplazan sin parar en sentidos opuestos.

  - Toque / clic en la galería: pausa y las fotos pasan a color. Otro toque (o
    el botón) la reanuda. Al salir de pantalla se reanuda y vuelve al blanco y
    negro.
  - Arrastrar (dedo o mouse) pausa y mueve las dos filas con el dedo; al soltar
    conserva un poco de inercia. El recorrido es un bucle sin costura: cada
    fila tiene dos copias del mismo set y la posición se envuelve al ancho de
    un set.
  - El movimiento lo escribe un único bucle de requestAnimationFrame (solo
    transform) que corre únicamente mientras la galería está en pantalla y hay
    algo que mover.
  - prefers-reduced-motion: no hay desplazamiento automático, pero se puede
    arrastrar igual (y el toque sigue alternando el color).
  - Accesibilidad: las fotos son decorativas (aria-hidden); el control para
    teclado y lector de pantalla es el botón, que además mueve la galería con
    las flechas izquierda y derecha cuando está en pausa.
  - touch-action: pan-y en la superficie: el scroll vertical de la página sigue
    funcionando y los gestos horizontales son de la galería.
*/

const VUELTA_A_S = 70;
const VUELTA_B_S = 85;
const UMBRAL_ARRASTRE = 8;
/** Cuánto tarda en frenarse la inercia (ms, constante de tiempo). */
const INERCIA_MS = 325;

const envolver = (x: number, ancho: number) => (ancho > 0 ? ((((x % ancho) + ancho) % ancho) - ancho) : 0);

export function TiraGaleria({ filaA, filaB }: { filaA: ReactNode; filaB: ReactNode }) {
  const raizRef = useRef<HTMLDivElement>(null);
  const refA = useRef<HTMLDivElement>(null);
  const refB = useRef<HTMLDivElement>(null);
  const [pausa, setPausa] = useState(false);
  const pausaRef = useRef(false);
  const despertarRef = useRef<() => void>(() => {});
  const empujarRef = useRef<(v: number) => void>(() => {});

  const fijarPausa = (valor: boolean) => {
    pausaRef.current = valor;
    setPausa(valor);
  };

  useEffect(() => {
    const raiz = raizRef.current;
    const a = refA.current;
    const b = refB.current;
    if (!raiz || !a || !b) return;

    const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = { xa: 0, xb: 0, vel: 0, arrastrando: false };
    let anchoA = 0;
    let anchoB = 0;
    let raf = 0;
    let ultimo = 0;
    let visible = false;

    /* Ancho de un set + el hueco: donde empieza la segunda copia. */
    const medir = () => {
      anchoA = (a.children[1] as HTMLElement | undefined)?.offsetLeft ?? 0;
      anchoB = (b.children[1] as HTMLElement | undefined)?.offsetLeft ?? 0;
    };
    const pintar = () => {
      a.style.transform = `translate3d(${s.xa.toFixed(2)}px,0,0)`;
      b.style.transform = `translate3d(${s.xb.toFixed(2)}px,0,0)`;
    };
    const quieto = () => !s.arrastrando && Math.abs(s.vel) < 0.004 && (pausaRef.current || reducido);

    const paso = (t: number) => {
      raf = 0;
      const dt = Math.min(64, ultimo ? t - ultimo : 16);
      ultimo = t;
      if (!s.arrastrando) {
        if (Math.abs(s.vel) >= 0.004) {
          s.xa += s.vel * dt;
          s.xb += s.vel * dt;
          s.vel *= Math.exp(-dt / INERCIA_MS);
        } else {
          s.vel = 0;
        }
        if (!pausaRef.current && !reducido) {
          s.xa -= (anchoA / (VUELTA_A_S * 1000)) * dt;
          s.xb += (anchoB / (VUELTA_B_S * 1000)) * dt;
        }
      }
      s.xa = envolver(s.xa, anchoA);
      s.xb = envolver(s.xb, anchoB);
      pintar();
      if (visible && !quieto()) raf = requestAnimationFrame(paso);
    };
    const despertar = () => {
      if (raf || !visible) return;
      ultimo = 0;
      raf = requestAnimationFrame(paso);
    };
    despertarRef.current = despertar;
    empujarRef.current = (v) => {
      s.vel = v;
      despertar();
    };

    medir();
    s.xb = -anchoB;
    pintar();
    const ro = new ResizeObserver(() => {
      medir();
      s.xa = envolver(s.xa, anchoA);
      s.xb = envolver(s.xb, anchoB);
      pintar();
    });
    ro.observe(a);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) {
        despertar();
      } else {
        cancelAnimationFrame(raf);
        raf = 0;
        s.vel = 0;
        if (pausaRef.current) fijarPausa(false);
      }
    });
    io.observe(raiz);

    /* Gestos: un puntero a la vez; toque corto = alternar pausa, arrastre = mover. */
    let id = -1;
    let x0 = 0;
    let xPrev = 0;
    let tPrev = 0;
    let movido = false;
    const alBajar = (e: PointerEvent) => {
      if (id !== -1 || (e.pointerType === "mouse" && e.button !== 0)) return;
      id = e.pointerId;
      x0 = xPrev = e.clientX;
      tPrev = e.timeStamp;
      movido = false;
      s.vel = 0;
    };
    const alMover = (e: PointerEvent) => {
      if (e.pointerId !== id) return;
      if (!movido && Math.abs(e.clientX - x0) > UMBRAL_ARRASTRE) {
        movido = true;
        s.arrastrando = true;
        try {
          raiz.setPointerCapture(id);
        } catch {
          /* puntero ya liberado: se sigue igual */
        }
        if (!pausaRef.current) fijarPausa(true);
      }
      if (!movido) return;
      const dx = e.clientX - xPrev;
      const dt = e.timeStamp - tPrev;
      s.xa += dx;
      s.xb += dx;
      if (dt > 0) s.vel = 0.7 * s.vel + 0.3 * (dx / dt);
      xPrev = e.clientX;
      tPrev = e.timeStamp;
      despertar();
    };
    const alSoltar = (e: PointerEvent) => {
      if (e.pointerId !== id) return;
      if (!movido && e.type === "pointerup") fijarPausa(!pausaRef.current);
      /* Si el dedo se quedó quieto antes de soltar, no hay inercia. */
      if (movido && e.timeStamp - tPrev > 80) s.vel = 0;
      s.arrastrando = false;
      id = -1;
      despertar();
    };
    const sinArrastreNativo = (e: Event) => e.preventDefault();
    raiz.addEventListener("pointerdown", alBajar);
    raiz.addEventListener("pointermove", alMover);
    raiz.addEventListener("pointerup", alSoltar);
    raiz.addEventListener("pointercancel", alSoltar);
    raiz.addEventListener("dragstart", sinArrastreNativo);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      raiz.removeEventListener("pointerdown", alBajar);
      raiz.removeEventListener("pointermove", alMover);
      raiz.removeEventListener("pointerup", alSoltar);
      raiz.removeEventListener("pointercancel", alSoltar);
      raiz.removeEventListener("dragstart", sinArrastreNativo);
    };
  }, []);

  /* El estado de pausa cambia fuera del bucle (botón, toque): hay que despertarlo. */
  useEffect(() => {
    despertarRef.current();
  }, [pausa]);

  return (
    <div className="lf-tira__galeria" data-pausa={pausa ? "true" : undefined}>
      <div ref={raizRef} className="lf-tira__superficie" aria-hidden="true">
        <div ref={refA} className="lf-tira__fila">
          {filaA}
        </div>
        <div ref={refB} className="lf-tira__fila lf-tira__fila--b">
          {filaB}
        </div>
      </div>

      <button
        type="button"
        className="lf-tira__pausa lf-label"
        aria-label={pausa ? TIRA.control.seguirAria : TIRA.control.pausarAria}
        onClick={() => fijarPausa(!pausa)}
        onKeyDown={(e) => {
          if (!pausaRef.current) return;
          if (e.key === "ArrowLeft") empujarRef.current(0.9);
          else if (e.key === "ArrowRight") empujarRef.current(-0.9);
        }}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
          {pausa ? <path d="M7 4.5v15l12-7.5z" /> : <path d="M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z" />}
        </svg>
        <span>{pausa ? TIRA.control.seguir : TIRA.control.pausar}</span>
      </button>
      <p className="lf-tira__ayuda lf-label" aria-hidden="true" data-visible={pausa ? "true" : undefined}>
        {TIRA.control.ayuda}
      </p>
    </div>
  );
}
