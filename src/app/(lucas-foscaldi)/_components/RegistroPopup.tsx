"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { REGISTRO } from "../content";
import { RegistroForm } from "./RegistroForm";

/*
  Popup de registro: todos los CTA (salvo el del hero, que lleva al formulario
  en línea) abren este diálogo con el MISMO formulario (RegistroForm), sin sacar
  al visitante de donde está.

  - <dialog> nativo vía src/components/ui/Dialog.tsx (foco atrapado, Escape, fondo
    inerte). El foco vuelve al botón que lo abrió (a mano: Safari y Firefox no
    enfocan los botones al hacer clic, y el navegador devolvería el foco al
    <body>).
  - CENTRADO en todos los tamaños (nunca hoja inferior ni pantalla completa): el
    <dialog> es un contenedor transparente del tamaño del viewport visible y
    la tarjeta (.lf-hoja__card) se centra dentro, con 16 px de margen, área
    segura y alto máximo de 88 svh con scroll interno. Tocar fuera de la
    tarjeta, Escape o el botón de cerrar lo cierran.
  - Teclado en pantalla: iOS no achica el viewport de diseño al abrir el
    teclado (Android sí, por interactive-widget). Mientras el popup está abierto
    se copia el visualViewport (alto y desplazamiento) a --lf-vvh/--lf-vvt y el
    contenedor se ajusta a lo que realmente se ve: la tarjeta se recentra en el
    área visible y su scroll interno deja el campo enfocado a la vista.
  - El formulario se monta en la primera apertura y queda montado: conserva lo
    escrito si se cierra por accidente. La conversión la sigue disparando
    useLeadForm, una sola vez por envío confirmado.
*/

type Contexto = { abrir: (disparador?: HTMLElement | null) => void; abierto: boolean };

const RegistroPopupContext = createContext<Contexto | null>(null);

export function useRegistroPopup(): Contexto {
  const ctx = useContext(RegistroPopupContext);
  if (!ctx) throw new Error("useRegistroPopup debe usarse dentro de <RegistroPopupProvider>.");
  return ctx;
}

export function RegistroPopupProvider({ children }: { children: React.ReactNode }) {
  const [abierto, setAbierto] = useState(false);
  const [montado, setMontado] = useState(false);
  const disparador = useRef<HTMLElement | null>(null);
  const tarjeta = useRef<HTMLDivElement>(null);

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

  /* Foco inicial en el título (no en "cerrar"): el lector de pantalla lo anuncia
     y el primer Tab llega al primer campo. No abre el teclado del celular. */
  useEffect(() => {
    if (!abierto) return;
    document.getElementById("popup-registro-titulo")?.focus({ preventScroll: true });
  }, [abierto]);

  /* Visual viewport (teclado en pantalla) → variables del contenedor. */
  useEffect(() => {
    if (!abierto) return;
    const vv = window.visualViewport;
    const dialog = tarjeta.current?.parentElement;
    if (!vv || !dialog) return;
    let raf = 0;
    const ajustar = () => {
      raf = 0;
      dialog.style.setProperty("--lf-vvh", `${vv.height}px`);
      dialog.style.setProperty("--lf-vvt", `${vv.offsetTop}px`);
    };
    const programar = () => {
      if (!raf) raf = requestAnimationFrame(ajustar);
    };
    ajustar();
    vv.addEventListener("resize", programar);
    vv.addEventListener("scroll", programar);
    return () => {
      vv.removeEventListener("resize", programar);
      vv.removeEventListener("scroll", programar);
      cancelAnimationFrame(raf);
      dialog.style.removeProperty("--lf-vvh");
      dialog.style.removeProperty("--lf-vvt");
    };
  }, [abierto]);

  return (
    <RegistroPopupContext.Provider value={{ abrir, abierto }}>
      {children}
      <Dialog open={abierto} onClose={cerrar} labelledBy="popup-registro-titulo" unstyled className="lf-hoja">
        <div ref={tarjeta} className="lf-hoja__card">
          <div className="lf-hoja__barra">
            <button type="button" className="lf-hoja__cerrar" onClick={cerrar} aria-label={REGISTRO.cerrar}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          {montado ? <RegistroForm tituloId="popup-registro-titulo" /> : null}
        </div>
      </Dialog>
    </RegistroPopupContext.Provider>
  );
}
