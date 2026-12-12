import { ANCLAS, PROGRAMA } from "../content";
import { Cta } from "../_components/Cta";
import { Escrito } from "../_components/Escrito";
import { ProgramaLista } from "../_components/ProgramaLista";
import { ProgramaCarrusel } from "../_components/ProgramaCarrusel";
import { ProgramaPin } from "../_components/ProgramaPin";
import modelo from "../_assets/capitulo-modelo.webp";
import primerCliente from "../_assets/capitulo-primer-cliente.webp";
import ingresos from "../_assets/capitulo-ingresos.webp";
import habilidades from "../_assets/capitulo-habilidades.webp";
import regalos from "../_assets/capitulo-regalos.webp";

/* 3 · Qué se aprende: cinco capítulos numerados con índice fotográfico. */
export function Programa() {
  return (
    <section id={ANCLAS.programa} className="lf-section" aria-labelledby="programa-titulo">
      <div className="lf-wrap">
        <div className="lf-programa__head">
          <h2 id="programa-titulo" className="lf-h2 lf-programa__titulo">
            <span>{PROGRAMA.titulo.antes}</span> <Escrito className="lf-it">{PROGRAMA.titulo.enfasis}</Escrito>
          </h2>
        </div>

        <div className="lf-solo-escritorio">
          <ProgramaLista fotos={{ modelo, primerCliente, ingresos, habilidades, regalos }} />
        </div>
        <div className="lf-solo-movil">
          {/* Celular (< 768 px): capítulos pegados al scroll. Tablet: carrusel. */}
          <div className="lf-prog-pin">
            <ProgramaPin fotos={{ modelo, primerCliente, ingresos, habilidades, regalos }} />
          </div>
          <div className="lf-prog-carrusel">
            <ProgramaCarrusel fotos={{ modelo, primerCliente, ingresos, habilidades, regalos }} />
          </div>
        </div>

        <div className="mt-10 flex justify-center lg:mt-14 lg:justify-end" data-barra="movil">
          <Cta />
        </div>
      </div>
    </section>
  );
}
