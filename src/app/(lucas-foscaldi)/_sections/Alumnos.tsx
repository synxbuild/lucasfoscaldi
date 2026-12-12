import { ALUMNOS, ANCLAS } from "../content";
import { AlumnosVitrina } from "../_components/AlumnosVitrina";
import { AlumnosGaleria } from "../_components/AlumnosGaleria";
import { Cta } from "../_components/Cta";
import { Escrito } from "../_components/Escrito";

/* 6 · Testimonios en video de alumnos de Lucas (contenido de la landing publicada). */
export function Alumnos() {
  return (
    <section id={ANCLAS.alumnos} className="lf-section lf-alumnos" aria-labelledby="alumnos-titulo">
      <div className="lf-wrap">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 sm:mb-16">
          <div>
            <p className="lf-label">{ALUMNOS.etiqueta}</p>
            <h2 id="alumnos-titulo" className="lf-h2 mt-4">
              {ALUMNOS.titulo.antes} <Escrito className="lf-it">{ALUMNOS.titulo.enfasis}</Escrito>
            </h2>
          </div>
        </div>

        <div className="lf-solo-escritorio">
          <AlumnosVitrina />
        </div>
        <div className="lf-solo-movil">
          <AlumnosGaleria />
        </div>

        <div className="mt-12 flex justify-center sm:mt-16" data-barra="movil">
          <Cta />
        </div>
      </div>
    </section>
  );
}
