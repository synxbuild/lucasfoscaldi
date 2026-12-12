import { getImageProps } from "next/image";
import { CTA, EVENTO, HERO } from "../content";
import { Cta } from "../_components/Cta";
import { Horarios } from "../_components/Horarios";
import { CifraContador } from "../_components/CifraContador";
import { Grano } from "../_components/Grano";
import { Escrito } from "../_components/Escrito";
import { PromesaVariante } from "../_components/PromesaVariante";
import { VideoVsl } from "../_components/VideoVsl";
import escena from "../_assets/escena-estudio.webp";
import escenaMovil from "../_assets/capitulo-regalos.webp";

/*
  1 · Hero. La promesa es el elemento dominante: "USD 10.000" funciona como
  pieza tipográfica arquitectónica, enmarcada por la escena del estudio (Lucas
  trabajando a la izquierda, caminando a la derecha) en blanco y negro.

  El titular es texto real (LCP rápido); la foto de fondo es decorativa.

  Cambio de encuadre (AGENTS.md, regla 4): en celular el centro de la escena
  horizontal es negro, así que se usa una foto vertical real (Lucas de noche,
  de espaldas, trabajando frente a la ciudad). <picture> + getImageProps: el
  navegador descarga UNA sola de las dos.
*/

function fondoHero() {
  const comun = { alt: "", fill: true, quality: 85, fetchPriority: "high" as const, loading: "eager" as const };
  const {
    props: { srcSet: movil },
  } = getImageProps({ ...comun, src: escenaMovil, sizes: "100vw" });
  const { props: escritorio } = getImageProps({ ...comun, src: escena, sizes: "100vw" });
  return { movil, escritorio };
}
export function Hero() {
  const t = HERO.titulo;
  const fondo = fondoHero();
  return (
    <section className="lf-hero" data-promesa="a" aria-label="Presentación de la masterclass">
      <PromesaVariante />
      <div className="lf-hero__bg" aria-hidden="true">
        <picture>
          <source media="(max-width: 767px)" srcSet={fondo.movil} sizes="100vw" />
          {/* Props de getImageProps (patrón de Next para <picture>); la foto es decorativa. */}
          <img {...fondo.escritorio} alt="" className="lf-bn" />
        </picture>
      </div>
      <Grano />

      <div className="lf-wrap">
        <div className="lf-hero__top">
          <p className="lf-wordmark">{HERO.marca}</p>
          <p className="lf-hero__evento lf-label">
            <span className="hidden sm:inline">{EVENTO.fechaCorta}</span>
            <span className="lf-live !text-[var(--lf-paper)]">
              {EVENTO.modalidad}
              <span className="sm:hidden"> · {EVENTO.fechaMini}</span>
            </span>
          </p>
        </div>
      </div>

      <div className="lf-wrap lf-hero__body">
        <h1 className="lf-titular">
          <span className="lf-titular__antes lf-in" style={{ "--i": 0 } as React.CSSProperties}>
            {t.antes}
          </span>{" "}
          <span className="lf-titular__cifra lf-in" style={{ "--i": 1 } as React.CSSProperties}>
            <span className="lf-titular__usd">{t.usd}</span>{" "}
            <CifraContador valor={Number(t.cifra.replace(/\D/g, ""))} />
            <span className="lf-titular__mensual">
              <span aria-hidden="true">{t.mensual}</span>
              <span className="sr-only"> al mes</span>
            </span>
          </span>{" "}
          <span className="lf-titular__resto lf-in" style={{ "--i": 2 } as React.CSSProperties}>
            {t.resto}
          </span>{" "}
          <span className="lf-titular__enfasis lf-in" style={{ "--i": 3 } as React.CSSProperties}>
            <Escrito retraso={500} className="lf-titular__escrito">
              {t.enfasis}
            </Escrito>
          </span>
        </h1>

        <div className="lf-hero__video lf-in-fade" style={{ "--i": 3 } as React.CSSProperties} data-barra>
          <VideoVsl />
        </div>

        <div className="lf-hero__accion lf-in-fade" style={{ "--i": 4 } as React.CSSProperties} data-barra>
          <Cta irAlFormulario />
          <p className="lf-label lf-hero__nota">
            {CTA.nota.antes} <strong>{CTA.nota.destacado}</strong> {CTA.nota.despues}
            <svg className="lf-hero__video-icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <rect x="2.5" y="6" width="12.5" height="12" rx="2.5" />
              <path d="M15 10.5l5.2-3.3a.6.6 0 0 1 .9.5v8.6a.6.6 0 0 1-.9.5L15 13.5" />
            </svg>
          </p>
          <Horarios />
        </div>
      </div>
    </section>
  );
}
