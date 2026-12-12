"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { REGISTRO } from "../content";
import { RegistroForm } from "./RegistroForm";

/*
  Popup de registro: todos los CTA abren este diálogo con el MISMO formulario
  (RegistroForm), sin llevar al visitante a otra parte de la página.

  - <dialog> nativo vía src/components/ui/Dialog.tsx (foco atrapado, Escape, fondo
    inerte). El foco se devuelve al botón que lo abrió (a mano: Safari y Firefox
    no enfocan los botones al hacer clic, y el navegador devolvería el foco al
    <body>).
  - Celular: hoja inferior (bottom sheet) que sube, con área segura, contenido
    desplazable, barra superior fija con botón de cerrar y arrastre hacia abajo
    para descartar. Escritorio: modal centrado.
  - El formulario se monta en la primera apertura y queda montado: conserva lo
    escrito si se cierra por accidente. La conversión la sigue disparando
    useLeadForm, una sola vez por envío confirmado.
*/

type Contexto = { abrir: (disparador?: HTMLElement | null) => void };

const RegistroPopupContext = createContext<Contexto | null>(null);

export function useRegistroPopup(): Contexto {
  const ctx = useContext(RegistroPopupContext);
  if (!ctx) throw new Error("useRegistroPopup debe usarse dentro de <RegistroPopupProvider>.");
  return ctx;
}

const UMBRAL_PX = 110;
const UMBRAL_VELOCIDAD = 0.55; // px/ms

export function RegistroPopupProvider({ children }: { children: React.ReactNode }) {
  const [abierto, setAbierto] = useState(false);
  const [montado, setMontado] = useState(false);
  const disparador = useRef<HTMLElement | null>(null);
  const hoja = useRef<HTMLDialogElement | null>(null);
  const arrastre = useRef<{ y0: number; t0: number; id: number } | null>(null);

  const abrir = useCallback((el?: HTMLElement | null) => {
    disparador.current = el ?? (document.activeElement as HTMLElement | null);
    setMontado(true);
    setAbierto(true);
  }, []);

  const cerrar = useCallback(() => {
    setAbierto(false);
    const el = disparador.current;
    /* Después de que el navegador termine de cerrar el diálogo. */
    requestAnimationFrame(() => el?.focus({ preventScroll: true }));
  }, []);

  /* ── Arrastrar hacia abajo para cerrar (solo táctil/lápiz, solo celular) ── */
  function alPresionar(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse") return;
    /* El botón de cerrar no inicia un arrastre (la captura del puntero se
       tragaría su clic). */
    if ((e.target as HTMLElement).closest("button")) return;
    const dialog = e.currentTarget.closest("dialog");
    if (!dialog) return;
    hoja.current = dialog;
    arrastre.current = { y0: e.clientY, t0: performance.now(), id: e.pointerId };
    e.currentTarget.setPointerCapture(e.pointerId);
    dialog.style.transition = "none";
  }

  function alMover(e: React.PointerEvent<HTMLDivElement>) {
    const a = arrastre.current;
    const dialog = hoja.current;
    if (!a || !dialog || a.id !== e.pointerId) return;
    const dy = e.clientY - a.y0;
    /* Hacia abajo sigue al dedo; hacia arriba, con fricción. */
    dialog.style.transform = `translateY(${dy > 0 ? dy : dy * 0.15}px)`;
  }

  function alSoltar(e: React.PointerEvent<HTMLDivElement>) {
    const a = arrastre.current;
    const dialog = hoja.current;
    if (!a || !dialog || a.id !== e.pointerId) return;
    arrastre.current = null;
    const dy = e.clientY - a.y0;
    const velocidad = dy / Math.max(1, performance.now() - a.t0);
    dialog.style.transition = "";
    if (dy > UMBRAL_PX || velocidad > UMBRAL_VELOCIDAD) {
      /* Sigue desde donde lo soltó el dedo hasta abajo; luego se limpia. */
      dialog.style.transform = "translateY(100%)";
      cerrar();
      window.setTimeout(() => {
        dialog.style.transform = "";
      }, 500);
    } else {
      dialog.style.transform = "";
    }
  }

  return (
    <RegistroPopupContext.Provider value={{ abrir }}>
      {children}
      <Dialog open={abierto} onClose={cerrar} labelledBy="popup-registro-titulo" unstyled className="lf-hoja">
        <div
          className="lf-hoja__barra"
          onPointerDown={alPresionar}
          onPointerMove={alMover}
          onPointerUp={alSoltar}
          onPointerCancel={alSoltar}
        >
          <span className="lf-hoja__asa" aria-hidden="true" />
          <button type="button" className="lf-hoja__cerrar" onClick={cerrar} aria-label={REGISTRO.cerrar}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        {montado ? <RegistroForm tituloId="popup-registro-titulo" /> : null}
      </Dialog>
    </RegistroPopupContext.Provider>
  );
}
