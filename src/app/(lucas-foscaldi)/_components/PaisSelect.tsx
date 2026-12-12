"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { PAISES, REGISTRO } from "../content";
import { Flag, esCodigoBandera } from "./Flag";

/*
  Selector del código de país del WhatsApp, con bandera.

  Por qué un listbox propio y no <select>: un <option> no puede llevar SVG, y
  las banderas emoji no se dibujan en Windows. Es el patrón "select-only
  combobox" de WAI-ARIA 1.2:

  - El botón (role="combobox") conserva el foco todo el tiempo y apunta a la
    opción activa con aria-activedescendant; la lista es role="listbox".
  - Teclado: flechas, Inicio/Fin, Enter/Espacio (elige), Escape (cierra sin
    cerrar el popup), Tab (cierra), y escritura rápida por nombre de país.
  - Táctil: filas de 2,75 rem y texto de 16 px (iOS no hace zoom). La lista es
    absoluta dentro del campo, no una capa aparte: sirve igual en el formulario
    en línea y dentro del popup (el popup ya es la top layer) sin recortes.
  - Sin JavaScript no hay formulario (se envía por /api/leads), así que no hace
    falta un <select> de respaldo.
*/

export function codigoVisible(valor: string) {
  return valor === "1809" ? "1 809" : valor;
}

const sinAcentos = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function PaisSelect({
  value,
  onChange,
  id,
}: {
  value: string;
  onChange: (valor: string) => void;
  id: string;
}) {
  const [abierto, setAbierto] = useState(false);
  const [activo, setActivo] = useState(0);
  const raiz = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const lista = useRef<HTMLUListElement>(null);
  const tecleado = useRef({ texto: "", t: 0 });
  const listaId = useId();

  const indiceActual = Math.max(0, PAISES.findIndex((p) => p.valor === value));
  const actual = PAISES[indiceActual];
  const normalizados = useMemo(() => PAISES.map((p) => sinAcentos(p.nombre)), []);
  const opcionId = (i: number) => `${listaId}-o${i}`;

  const abrir = useCallback(() => {
    setActivo(indiceActual);
    setAbierto(true);
  }, [indiceActual]);

  const cerrar = useCallback((devolverFoco = true) => {
    setAbierto(false);
    if (devolverFoco) boton.current?.focus({ preventScroll: true });
  }, []);

  const elegir = useCallback(
    (i: number) => {
      onChange(PAISES[i].valor);
      cerrar();
    },
    [onChange, cerrar],
  );

  /* Al abrir: la opción activa queda visible dentro de la lista y la lista
     entera a la vista (sin saltos de página: scroll "nearest" del contenedor). */
  useEffect(() => {
    if (!abierto) return;
    const ul = lista.current;
    const op = ul?.children[activo] as HTMLElement | undefined;
    if (!ul || !op) return;
    if (op.offsetTop < ul.scrollTop) ul.scrollTop = op.offsetTop;
    else if (op.offsetTop + op.offsetHeight > ul.scrollTop + ul.clientHeight) {
      ul.scrollTop = op.offsetTop + op.offsetHeight - ul.clientHeight;
    }
  }, [abierto, activo]);

  useEffect(() => {
    if (!abierto) return;
    const ul = lista.current;
    if (!ul) return;
    const scroller = ul.closest<HTMLElement>(".lf-hoja__card");
    const r = ul.getBoundingClientRect();
    const limite = scroller ? scroller.getBoundingClientRect() : { top: 0, bottom: window.innerHeight };
    if (scroller && r.bottom > limite.bottom - 8) scroller.scrollTop += r.bottom - limite.bottom + 12;
    else if (!scroller && r.bottom > window.innerHeight - 8) window.scrollBy({ top: r.bottom - window.innerHeight + 12 });
  }, [abierto]);

  /* Toque o clic fuera: cierra sin mover el foco. */
  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: PointerEvent) => {
      if (!raiz.current?.contains(e.target as Node)) setAbierto(false);
    };
    document.addEventListener("pointerdown", fuera);
    return () => document.removeEventListener("pointerdown", fuera);
  }, [abierto]);

  function alTeclear(e: React.KeyboardEvent<HTMLButtonElement>) {
    const ultimo = PAISES.length - 1;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!abierto) abrir();
        else setActivo((i) => Math.min(ultimo, i + 1));
        return;
      case "ArrowUp":
        e.preventDefault();
        if (!abierto) abrir();
        else setActivo((i) => Math.max(0, i - 1));
        return;
      case "Home":
        if (!abierto) return;
        e.preventDefault();
        setActivo(0);
        return;
      case "End":
        if (!abierto) return;
        e.preventDefault();
        setActivo(ultimo);
        return;
      case "Enter":
      case " ":
        e.preventDefault();
        if (!abierto) abrir();
        else elegir(activo);
        return;
      case "Escape":
        if (!abierto) return;
        /* Cierra la lista, no el popup que la contiene. */
        e.preventDefault();
        e.stopPropagation();
        cerrar();
        return;
      case "Tab":
        if (abierto) setAbierto(false);
        return;
    }
    /* Escritura rápida: letras seguidas forman un prefijo (se olvida a los 700 ms). */
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const ahora = performance.now();
      const buf = tecleado.current;
      buf.texto = ahora - buf.t > 700 ? e.key : buf.texto + e.key;
      buf.t = ahora;
      const q = sinAcentos(buf.texto);
      const desde = abierto ? activo : indiceActual;
      const orden = [...normalizados.keys()];
      const hallado =
        orden.slice(desde + (buf.texto.length === 1 ? 1 : 0)).find((i) => normalizados[i].startsWith(q)) ??
        orden.find((i) => normalizados[i].startsWith(q));
      if (hallado !== undefined) {
        if (!abierto) {
          onChange(PAISES[hallado].valor);
        } else {
          setActivo(hallado);
        }
      }
    }
  }

  return (
    <div ref={raiz} className="lf-pais">
      <button
        ref={boton}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={abierto}
        aria-controls={listaId}
        aria-activedescendant={abierto ? opcionId(activo) : undefined}
        aria-label={`${REGISTRO.campos.pais}: ${actual.nombre} +${codigoVisible(actual.valor)}`}
        className="lf-input lf-pais__boton"
        onClick={() => (abierto ? cerrar() : abrir())}
        onKeyDown={alTeclear}
      >
        {esCodigoBandera(actual.iso) ? <Flag codigo={actual.iso} className="lf-pais__bandera" /> : null}
        <span className="lf-pais__codigo">+{codigoVisible(actual.valor)}</span>
        <span className="lf-pais__flecha" aria-hidden="true" />
      </button>

      <ul
        ref={lista}
        id={listaId}
        role="listbox"
        aria-label={REGISTRO.campos.pais}
        className="lf-pais__lista"
        hidden={!abierto}
        /* El foco sigue en el botón: tocar una opción no debe robárselo. */
        onPointerDown={(e) => e.preventDefault()}
      >
        {PAISES.map((p, i) => (
          <li
            key={p.valor}
            id={opcionId(i)}
            role="option"
            aria-selected={p.valor === value}
            data-activo={abierto && i === activo ? "true" : undefined}
            className="lf-pais__opcion"
            onClick={() => elegir(i)}
            onPointerMove={() => i !== activo && setActivo(i)}
          >
            {esCodigoBandera(p.iso) ? <Flag codigo={p.iso} className="lf-pais__bandera" /> : null}
            <span className="lf-pais__nombre">{p.nombre}</span>
            <span className="lf-pais__num">+{codigoVisible(p.valor)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
