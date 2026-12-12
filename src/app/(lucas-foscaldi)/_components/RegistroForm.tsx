"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { getAttribution } from "@/lib/attribution";
import { useLeadForm } from "@/lib/leads/useLeadForm";
import type { LeadFieldErrors } from "@/lib/leads/schema";
import { LANDING, PAISES, REGISTRO } from "../content";

/*
  Registro a la masterclass en 2 pasos, con la misma lógica que el registro
  publicado en foscaldi.com/clase:

    Paso 1: nombre, email y WhatsApp (con código de país).
    Paso 2: facturación mensual online (4 rangos). Desde USD 1.500 el lead es
            "calificado".

  Diferencias deliberadas (ver CONTEXTO.md):
  - Se pasa al paso 2 con el botón, no solo al terminar de escribir: un cambio
    de contexto sin acción del visitante confunde a lectores de pantalla.
  - El envío va por /api/leads (el servidor valida y reenvía al webhook de
    GHL); el éxito solo se muestra con confirmación de entrega.
  - Lead y LeadCalificado se disparan después de confirmar la entrega, una
    sola vez y con event_id (deduplicable con la Conversions API).
*/

/** Dígitos mínimos del número local por código de país (del registro publicado). */
const MIN_DIGITOS: Record<string, number> = {
  "54": 10, "34": 9, "57": 10, "56": 9, "52": 10, "598": 8, "51": 9, "593": 9, "1": 10, "58": 10,
  "591": 8, "595": 9, "506": 8, "507": 8, "502": 8, "503": 8, "504": 8, "505": 8, "1809": 7, "53": 8,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ZONA_A_PAIS: Record<string, string> = {
  "America/Buenos_Aires": "54", "Europe/Madrid": "34", "Atlantic/Canary": "34", "America/Bogota": "57",
  "America/Santiago": "56", "America/Punta_Arenas": "56", "America/Montevideo": "598", "America/Lima": "51",
  "America/Guayaquil": "593", "America/Caracas": "58", "America/La_Paz": "591", "America/Asuncion": "595",
  "America/Costa_Rica": "506", "America/Panama": "507", "America/Guatemala": "502", "America/El_Salvador": "503",
  "America/Tegucigalpa": "504", "America/Managua": "505", "America/Santo_Domingo": "1809", "America/Havana": "53",
};

const PAIS_POR_DEFECTO = "54";

/** País sugerido por la zona horaria del navegador (el visitante puede cambiarlo). */
function paisPorZona(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz.startsWith("America/Argentina/")) return "54";
    if (ZONA_A_PAIS[tz]) return ZONA_A_PAIS[tz];
    if (/^America\/(Mexico_City|Monterrey|Merida|Cancun|Chihuahua|Ciudad_Juarez|Tijuana|Hermosillo|Mazatlan|Matamoros|Bahia_Banderas|Ojinaga)$/.test(tz)) return "52";
    if (/^(America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Boise|Indiana\/.+|Kentucky\/.+|North_Dakota\/.+|Toronto|Vancouver|Edmonton|Winnipeg|Halifax|Puerto_Rico)|Pacific\/Honolulu)$/.test(tz)) return "1";
  } catch {
    /* sin Intl: queda el país por defecto */
  }
  return PAIS_POR_DEFECTO;
}

const sinSuscripcion = () => () => {};

function digitosLocales(valor: string) {
  return valor.replace(/\D/g, "").replace(/^0+/, "");
}

/**
 * Número completo para WhatsApp (+<país><número>). Corrige el código de país
 * escrito a mano, el 0 y el 15, y el 9 de los móviles de Argentina.
 * Portado sin cambios de lógica del registro publicado.
 */
export function telefonoCompleto(crudo: string, paisElegido: string): string {
  const raw = crudo.trim();
  let cc = paisElegido;
  let d = raw.replace(/\D/g, "");
  const intl = /^(\+|00)/.test(raw);
  if (/^00/.test(raw)) d = d.slice(2);
  else if (!intl) d = d.replace(/^0+/, "");
  const codigos = Object.keys(MIN_DIGITOS).sort((a, b) => b.length - a.length);
  if (intl) {
    for (const c of codigos) {
      if (d.startsWith(c)) {
        cc = c;
        d = d.slice(c.length);
        break;
      }
    }
  } else if (d.startsWith(cc) && d.length - cc.length >= (MIN_DIGITOS[cc] ?? 8)) {
    d = d.slice(cc.length);
  } else if (d.length >= (MIN_DIGITOS[cc] ?? 8) + 2) {
    for (const c of codigos) {
      if (c !== cc && d.startsWith(c) && d.length - c.length === MIN_DIGITOS[c]) {
        cc = c;
        d = d.slice(c.length);
        break;
      }
    }
  }
  d = d.replace(/^0+/, "");
  if (cc === "54") {
    const nueve = d.length === 13 && d.charAt(0) === "9";
    let n = nueve ? d.slice(1) : d;
    if (n.length === 12) {
      for (let i = 2; i <= 4; i++) {
        if (n.substr(i, 2) === "15") {
          n = n.slice(0, i) + n.slice(i + 2);
          break;
        }
      }
    }
    d = n.length === 10 && n.charAt(0) !== "9" ? `9${n}` : nueve ? `9${n}` : n;
  }
  /* República Dominicana ("1809" = +1 809): si escribieron el número completo
     de 10 dígitos (809/829/849 + 7), el código de área ya viene incluido.
     Corrección agregada en el rediseño: antes quedaba +1 809 809… */
  if (cc === "1809" && d.length === 10) cc = "1";
  return `+${cc}${d}`;
}

function leerCookie(nombre: string): string {
  const m = document.cookie.match(new RegExp(`(?:^|; )${nombre}=([^;]*)`));
  return m ? decodeURIComponent(m[1]) : "";
}

/** Cookies de Meta para atribuir el lead al anuncio (igual que el registro publicado). */
function datosMeta(): { fbp?: string; fbc?: string } {
  const fbp = leerCookie("_fbp");
  let fbc = leerCookie("_fbc");
  if (!fbc) {
    const fbclid = new URLSearchParams(window.location.search).get("fbclid") ?? getAttribution().fbclid;
    if (fbclid) fbc = `fb.1.${Date.now()}.${fbclid}`;
  }
  return { ...(fbp ? { fbp } : {}), ...(fbc ? { fbc } : {}) };
}

type Errores = Partial<Record<"nombre" | "email" | "whatsapp" | "facturacion", string>>;

function desdeServidor(errores: LeadFieldErrors): Errores {
  return {
    ...(errores.name ? { nombre: errores.name } : {}),
    ...(errores.email ? { email: errores.email } : {}),
    ...(errores.phone ? { whatsapp: errores.phone } : {}),
  };
}

export function RegistroForm({ tituloId }: { tituloId?: string }) {
  const { status, errors: erroresServidor, submit } = useLeadForm({
    source: LANDING.leadSource,
    thanksPath: LANDING.thanksPath,
  });

  const [paso, setPaso] = useState<1 | 2>(1);
  const [errores, setErrores] = useState<Errores>({});
  const [paisElegido, setPaisElegido] = useState<string | null>(null);
  const paisSugerido = useSyncExternalStore(sinSuscripcion, paisPorZona, () => PAIS_POR_DEFECTO);
  const pais = paisElegido ?? paisSugerido;
  const paisActual = PAISES.find((p) => p.valor === pais) ?? PAISES[0];

  /* Errores que devuelve el servidor: vuelven al paso 1, donde están los campos. */
  const [vistos, setVistos] = useState(erroresServidor);
  if (erroresServidor !== vistos) {
    setVistos(erroresServidor);
    if (Object.keys(erroresServidor).length > 0) {
      setPaso(1);
      setErrores(desdeServidor(erroresServidor));
    }
  }

  const formRef = useRef<HTMLFormElement>(null);
  const pasoPrevio = useRef(paso);
  const id = useId();
  const ids = {
    nombre: `${id}-nombre`,
    email: `${id}-email`,
    whatsapp: `${id}-whatsapp`,
    pais: `${id}-pais`,
    estado: `${id}-estado`,
  };

  /* Foco al cambiar de paso (no en la carga inicial). */
  useEffect(() => {
    if (pasoPrevio.current === paso) return;
    pasoPrevio.current = paso;
    const form = formRef.current;
    if (!form) return;
    const destino =
      paso === 2
        ? form.querySelector<HTMLInputElement>('input[name="revenue"]')
        : form.querySelector<HTMLInputElement>('[aria-invalid="true"]') ?? form.querySelector<HTMLInputElement>("#" + CSS.escape(ids.whatsapp));
    destino?.focus({ preventScroll: true });
    form.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [paso, ids.whatsapp]);

  const enviando = status === "submitting" || status === "success";

  function validarPaso1(datos: FormData): Errores {
    const nombre = String(datos.get("name") ?? "").trim();
    const email = String(datos.get("email") ?? "").trim();
    const telefono = String(datos.get("phone") ?? "");
    const e: Errores = {};
    if (nombre.length < 2) e.nombre = REGISTRO.validacion.nombre;
    if (!EMAIL_RE.test(email)) e.email = REGISTRO.validacion.email;
    if (digitosLocales(telefono).length < (MIN_DIGITOS[pais] ?? 8)) e.whatsapp = REGISTRO.validacion.whatsapp;
    return e;
  }

  async function alEnviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (enviando) return;
    const form = evento.currentTarget;
    const datos = new FormData(form);

    const e1 = validarPaso1(datos);
    if (Object.keys(e1).length > 0) {
      setErrores(e1);
      if (paso !== 1) setPaso(1);
      else form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }

    if (paso === 1) {
      setErrores({});
      setPaso(2);
      return;
    }

    const valor = datos.get("revenue");
    const opcion = REGISTRO.paso2.opciones.find((o) => String(o.valor) === valor);
    if (!opcion) {
      setErrores({ facturacion: REGISTRO.paso2.error });
      form.querySelector<HTMLInputElement>('input[name="revenue"]')?.focus();
      return;
    }
    setErrores({});

    const piso = opcion.valor;
    const calificado = piso >= REGISTRO.umbralCalificado;

    await submit(
      {
        name: String(datos.get("name") ?? "").trim(),
        email: String(datos.get("email") ?? "").trim(),
        phone: telefonoCompleto(String(datos.get("phone") ?? ""), pais),
        /* Sin casilla, como el registro publicado: el aviso va junto al botón. */
        consent: true,
        hp: String(datos.get("website") ?? ""),
        answers: {
          revenue_range: opcion.etiqueta,
          revenue_floor: String(piso),
          calificado: calificado ? "si" : "no",
          page: window.location.href.split("?")[0],
          ...datosMeta(),
        },
      },
      {
        value: piso,
        currency: "USD",
        customEvents: calificado
          ? [{ name: "LeadCalificado", idSuffix: "-cal", params: { value: piso, currency: "USD" } }]
          : [],
      },
    );
  }

  const errorDe = (campo: keyof Errores) =>
    errores[campo] ? (
      <p id={`${id}-${campo}-error`} className="lf-error">
        {errores[campo]}
      </p>
    ) : null;

  const describe = (campo: keyof Errores) => (errores[campo] ? `${id}-${campo}-error` : undefined);

  return (
    <form ref={formRef} className="lf-form" noValidate onSubmit={alEnviar} aria-describedby={ids.estado}>
      <div className="lf-form__head">
        <h2 id={tituloId} className="lf-form__title">{REGISTRO.titulo}</h2>
      </div>

      <div className="lf-form__body">
        <p id={ids.estado} className="sr-only" aria-live="polite">
          {`Paso ${paso} de 2`}
        </p>

        {/* Paso 1: queda montado (oculto) en el paso 2 para conservar los datos. */}
        <div className="grid gap-[1.15rem]" hidden={paso !== 1}>
          <div className="lf-field">
            <label htmlFor={ids.nombre}>{REGISTRO.campos.nombre}</label>
            <input
              id={ids.nombre}
              name="name"
              type="text"
              className="lf-input"
              autoComplete="given-name"
              placeholder={REGISTRO.campos.nombrePlaceholder}
              required
              aria-invalid={errores.nombre ? true : undefined}
              aria-describedby={describe("nombre")}
              onInput={() => errores.nombre && setErrores((e) => ({ ...e, nombre: undefined }))}
            />
            {errorDe("nombre")}
          </div>

          <div className="lf-field">
            <label htmlFor={ids.email}>{REGISTRO.campos.email}</label>
            <input
              id={ids.email}
              name="email"
              type="email"
              inputMode="email"
              className="lf-input"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              placeholder={REGISTRO.campos.emailPlaceholder}
              required
              aria-invalid={errores.email ? true : undefined}
              aria-describedby={describe("email")}
              onInput={() => errores.email && setErrores((e) => ({ ...e, email: undefined }))}
            />
            {errorDe("email")}
          </div>

          <div className="lf-field">
            <label htmlFor={ids.whatsapp}>{REGISTRO.campos.whatsapp}</label>
            <div className="lf-telefono">
              <div className="relative">
                <select
                  id={ids.pais}
                  name="country"
                  aria-label={REGISTRO.campos.pais}
                  className="lf-input lf-select lf-select--oculto"
                  value={pais}
                  onChange={(e) => setPaisElegido(e.target.value)}
                >
                  {PAISES.map((p) => (
                    <option key={p.valor} value={p.valor}>
                      {p.nombre} +{p.valor === "1809" ? "1 809" : p.valor}
                    </option>
                  ))}
                </select>
                <span className="lf-select__valor" aria-hidden="true">
                  <b>{paisActual.iso}</b> +{paisActual.valor === "1809" ? "1 809" : paisActual.valor}
                </span>
              </div>
              <input
                id={ids.whatsapp}
                name="phone"
                type="tel"
                inputMode="tel"
                className="lf-input"
                autoComplete="tel-national"
                placeholder={REGISTRO.campos.whatsappPlaceholder}
                required
                aria-invalid={errores.whatsapp ? true : undefined}
                aria-describedby={describe("whatsapp")}
                onInput={() => errores.whatsapp && setErrores((e) => ({ ...e, whatsapp: undefined }))}
              />
            </div>
            {errorDe("whatsapp")}
          </div>
        </div>

        {paso === 2 ? (
          <div className="lf-paso grid gap-[1.15rem]">
            <div className="lf-progreso">
              <div className="flex items-baseline justify-between text-[0.8125rem] font-semibold">
                <span>{REGISTRO.paso2.progreso}</span>
                <span>{REGISTRO.paso2.porcentaje}%</span>
              </div>
              <div
                className="lf-progreso__barra"
                role="progressbar"
                aria-valuenow={REGISTRO.paso2.porcentaje}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={REGISTRO.paso2.progreso}
              >
                <i style={{ width: `${REGISTRO.paso2.porcentaje}%` }} />
              </div>
            </div>

            <fieldset
              className="lf-opciones"
              aria-invalid={errores.facturacion ? true : undefined}
              aria-describedby={[`${id}-ayuda`, describe("facturacion")].filter(Boolean).join(" ")}
            >
              <legend>{REGISTRO.paso2.pregunta}</legend>
              <p id={`${id}-ayuda`} className="mb-1 text-[0.8125rem] text-[var(--lf-ink-mute)]">
                {REGISTRO.paso2.ayuda}
              </p>
              {REGISTRO.paso2.opciones.map((opcion) => (
                <label key={opcion.valor} className="lf-opcion">
                  <input
                    type="radio"
                    name="revenue"
                    value={opcion.valor}
                    onChange={() => errores.facturacion && setErrores((e) => ({ ...e, facturacion: undefined }))}
                  />
                  <span>{opcion.etiqueta}</span>
                </label>
              ))}
              {errorDe("facturacion")}
            </fieldset>

            <button
              type="button"
              className="lf-volver"
              onClick={() => {
                setErrores({});
                setPaso(1);
              }}
            >
              {REGISTRO.paso2.volver}
            </button>
          </div>
        ) : null}

        {/* Honeypot: invisible para personas. */}
        <div className="lf-hp" aria-hidden="true">
          <label htmlFor={`${id}-website`}>No completar</label>
          <input id={`${id}-website`} type="text" name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <button type="submit" className="lf-cta lf-cta--dark lf-cta--block" disabled={enviando} aria-busy={enviando}>
          <span className="lf-cta__texto">{enviando ? REGISTRO.enviando : REGISTRO.enviar}</span>
          {enviando ? null : <span className="lf-cta__arrow" aria-hidden="true" />}
        </button>

        {status === "error" ? (
          <p className="lf-alerta" role="alert">
            {REGISTRO.error}
          </p>
        ) : null}

        <p className="lf-form__nota">{REGISTRO.nota}</p>
        <p className="lf-form__legal">{REGISTRO.legal}</p>
      </div>
    </form>
  );
}
