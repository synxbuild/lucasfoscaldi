"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { TIRA } from "../content";

/*
  Galería de viaje: dos filas que se desplazan sin parar en sentidos opuestos.

  - Toque / clic en CUALQUIER foto: esa foto pasa a color y la galería se
    detiene unos 2,5 s; después se reanuda sola (la foto vuelve al blanco y
    negro con una transición y el movimiento recupera la velocidad en ~0,6 s,
    sin arranque brusco). Un toque nuevo durante la pausa reinicia el plazo y
    colorea la foto nueva. Nunca queda congelada: toda pausa tiene su
    temporizador.
  - Arrastrar (dedo o mouse) mueve las dos filas con el dedo; al soltar
    conserva un poco de inercia y la marcha se reanuda sola 2,5 s después. El
    recorrido es un bucle sin costura: cada fila tiene dos copias del mismo set
    y la posición se envuelve al ancho de un set.
  - Al salir de pantalla se cancela cualquier pausa y se limpia el color.
  - El movimiento lo escribe un único bucle de requestAnimationFrame (solo
    transform) que corre únicamente mientras la galería está en pantalla y hay
    algo que mover. La velocidad automática se multiplica por `marcha` (0 a 1),
    que sube y baja con suavizado exponencial.
  - prefers-reduced-motion: no hay desplazamiento automático, pero se puede
    arrastrar igual; el toque colorea la foto durante el mismo plazo.
  - Accesibilidad: las fotos son decorativas (alt vacío). No hay botón visible:
    la superficie es un grupo enfocable (Tab); Enter o espacio hacen la misma
    pausa temporal (colorean la foto más cercana al centro) y, en pausa, las
    flechas izquierda y derecha la mueven. El anillo de foco solo aparece con
    :focus-visible (teclado).
  - touch-action: pan-y en la superficie: el scroll vertical de la página sigue
    funcionando y los gestos horizontales son de la galería.
*/

const VUELTA_A_S = 70;
const VUELTA_B_S = 85;
const UMBRAL_ARRASTRE = 8;
/** Cuánto tarda en frenarse la inercia (ms, constante de tiempo). */
const INERCIA_MS = 325;
/** Tiempo que dura la pausa tras un toque (o tras soltar un arrastre). */
const PAUSA_MS = 2500;
/** Constantes de tiempo del suavizado de la marcha: frena rápido, arranca con calma (~0,6 s). */
const FRENA_MS = 110;
const ARRANCA_MS = 200;

const envolver = (x: number, ancho: number) => (ancho > 0 ? ((((x % ancho) + ancho) % ancho) - ancho) : 0);

export function TiraGaleria({ filaA, filaB }: { filaA: ReactNode; filaB: ReactNode }) {
  const raizRef = useRef<HTMLDivElement>(null);
  const refA = useRef<HTMLDivElement>(null);
  const refB = useRef<HTMLDivElement>(null);
  const [pausa, setPausa] = useState(false);
  const empujarRef = useRef<(v: number) => void>(() => {});
  const teclaRef = useRef<(tecla: string) => void>(() => {});

  useEffect(() => {
    const raiz = raizRef.current;
    const a = refA.current;
    const b = refB.current;
    if (!raiz || !a || !b) return;

    const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    /* marcha: factor (0 a 1) de la velocidad automática; sube y baja suavizado. */
    const s = { xa: 0, xb: 0, vel: 0, marcha: 1, arrastrando: false };
    let pausado = false;
    let anchoA = 0;
    let anchoB = 0;
    let raf = 0;
    let ultimo = 0;
    let visible = false;
    let temporizador = 0;
    let coloreadas: HTMLElement[] = [];

    const fijarPausa = (valor: boolean) => {
      pausado = valor;
      setPausa(valor);
    };

    /* Ancho de un set + el hueco: donde empieza la segunda copia. */
    const medir = () => {
      anchoA = (a.children[1] as HTMLElement | undefined)?.offsetLeft ?? 0;
      anchoB = (b.children[1] as HTMLElement | undefined)?.offsetLeft ?? 0;
    };
    const pintar = () => {
      a.style.transform = `translate3d(${s.xa.toFixed(2)}px,0,0)`;
      b.style.transform = `translate3d(${s.xb.toFixed(2)}px,0,0)`;
    };
    const objetivo = () => (pausado || s.arrastrando ? 0 : 1);
    const quieto = () =>
      !s.arrastrando && Math.abs(s.vel) < 0.004 && (reducido || (pausado && s.marcha === 0));

    const paso = (t: number) => {
      raf = 0;
      const dt = Math.min(64, ultimo ? t - ultimo : 16);
      ultimo = t;
      const meta = objetivo();
      const tau = meta < s.marcha ? FRENA_MS : ARRANCA_MS;
      s.marcha = meta + (s.marcha - meta) * Math.exp(-dt / tau);
      if (Math.abs(s.marcha - meta) < 0.002) s.marcha = meta;
      if (!s.arrastrando) {
        if (Math.abs(s.vel) >= 0.004) {
          s.xa += s.vel * dt;
          s.xb += s.vel * dt;
          s.vel *= Math.exp(-dt / INERCIA_MS);
        } else {
          s.vel = 0;
        }
        if (!reducido) {
          s.xa -= (anchoA / (VUELTA_A_S * 1000)) * dt * s.marcha;
          s.xb += (anchoB / (VUELTA_B_S * 1000)) * dt * s.marcha;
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
    empujarRef.current = (v) => {
      s.vel = v;
      programarReanudar();
      despertar();
    };

    /* Color: la foto tocada y su copia en el otro set de la misma fila. */
    function descolorear() {
      for (const el of coloreadas) delete el.dataset.color;
      coloreadas = [];
    }
    function colorear(foto: HTMLElement | null) {
      descolorear();
      const set = foto?.parentElement;
      const fila = set?.parentElement;
      if (!foto || !set || !fila) return;
      const i = Array.prototype.indexOf.call(set.children, foto);
      for (const otroSet of Array.from(fila.children)) {
        const copia = otroSet.children[i] as HTMLElement | undefined;
        if (copia) {
          copia.dataset.color = "true";
          coloreadas.push(copia);
        }
      }
    }

    /* Toda pausa tiene plazo: nunca queda congelada. */
    function reanudar() {
      window.clearTimeout(temporizador);
      temporizador = 0;
      descolorear();
      fijarPausa(false);
      despertar();
    }
    function programarReanudar() {
      window.clearTimeout(temporizador);
      temporizador = window.setTimeout(reanudar, PAUSA_MS);
    }
    function pausarCon(foto: HTMLElement | null) {
      colorear(foto);
      fijarPausa(true);
      programarReanudar();
      despertar();
    }

    /* Teclado: misma pausa temporal, sobre la foto más cercana al centro. */
    teclaRef.current = (tecla) => {
      if (tecla === "Enter" || tecla === " ") {
        const centro = window.innerWidth / 2;
        let mejor: HTMLElement | null = null;
        let distancia = Infinity;
        for (const foto of raiz.querySelectorAll<HTMLElement>(".lf-tira__foto")) {
          const r = foto.getBoundingClientRect();
          const d = Math.abs(r.left + r.width / 2 - centro);
          if (r.right > 0 && r.left < window.innerWidth && d < distancia) {
            distancia = d;
            mejor = foto;
          }
        }
        pausarCon(mejor);
      } else if (pausado && tecla === "ArrowLeft") {
        empujarRef.current(0.9);
      } else if (pausado && tecla === "ArrowRight") {
        empujarRef.current(-0.9);
      }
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
        /* Fuera de pantalla no queda nada pendiente; al volver arranca con calma. */
        s.marcha = 0;
        reanudar();
      }
    });
    io.observe(raiz);

    /* Gestos: un puntero a la vez; toque corto = pausa temporal con color, arrastre = mover. */
    let id = -1;
    let x0 = 0;
    let xPrev = 0;
    let tPrev = 0;
    let movido = false;
    let fotoTocada: HTMLElement | null = null;
    const alBajar = (e: PointerEvent) => {
      if (id !== -1 || (e.pointerType === "mouse" && e.button !== 0)) return;
      id = e.pointerId;
      x0 = xPrev = e.clientX;
      tPrev = e.timeStamp;
      movido = false;
      fotoTocada = (e.target as Element | null)?.closest<HTMLElement>(".lf-tira__foto") ?? null;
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
        /* Mientras se arrastra no corre el plazo: arranca al soltar. */
        window.clearTimeout(temporizador);
        temporizador = 0;
        if (!pausado) fijarPausa(true);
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
      if (!movido && e.type === "pointerup") {
        pausarCon(fotoTocada);
      } else if (movido) {
        /* Si el dedo se quedó quieto antes de soltar, no hay inercia. */
        if (e.timeStamp - tPrev > 80) s.vel = 0;
        programarReanudar();
      }
      s.arrastrando = false;
      id = -1;
      fotoTocada = null;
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
      window.clearTimeout(temporizador);
      descolorear();
      io.disconnect();
      ro.disconnect();
      raiz.removeEventListener("pointerdown", alBajar);
      raiz.removeEventListener("pointermove", alMover);
      raiz.removeEventListener("pointerup", alSoltar);
      raiz.removeEventListener("pointercancel", alSoltar);
      raiz.removeEventListener("dragstart", sinArrastreNativo);
    };
  }, []);

  return (
    <div className="lf-tira__galeria" data-pausa={pausa ? "true" : undefined}>
      {/* Sin botón visible: la propia galería es el control (foco con Tab). Enter
          o espacio hacen la pausa temporal; en pausa, las flechas la mueven. */}
      <div
        ref={raizRef}
        className="lf-tira__superficie"
        role="group"
        tabIndex={0}
        aria-label={pausa ? TIRA.aria.pausa : TIRA.aria.movimiento}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " " || e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            teclaRef.current(e.key);
          }
        }}
      >
        <div ref={refA} className="lf-tira__fila">
          {filaA}
        </div>
        <div ref={refB} className="lf-tira__fila lf-tira__fila--b">
          {filaB}
        </div>
      </div>
    </div>
  );
}
