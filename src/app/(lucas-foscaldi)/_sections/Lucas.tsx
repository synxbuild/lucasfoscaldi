import Image from "next/image";
import { ANCLAS, LUCAS } from "../content";
import { Grano } from "../_components/Grano";
import { RevelarFoto } from "../_components/RevelarFoto";
import retrato from "../_assets/lucas-retrato.webp";

/*
  5 · Lucas, como nota de revista: página en papel, nombre a todo el ancho y
  retrato en blanco y negro. La biografía completa (entrada y los 4 hitos) se
  muestra siempre, sin "Leer más".

  En escritorio el retrato es sticky y acompaña la lectura.
  En celular: la foto va a sangre (de borde a borde) y el apellido manuscrito
  la cruza en diagonal (mix-blend-mode: difference, legible sobre papel y sobre
  foto): el nombre enmarca la foto. La foto se revela una vez al entrar.
*/
export function Lucas() {
  return (
    <section id={ANCLAS.lucas} className="lf-lucas lf-section" aria-labelledby="lucas-titulo" data-costura>
      <Grano variante="oscuro" />
      <div className="lf-wrap">
        <h2 id="lucas-titulo" className="lf-nombre">
          <span>{LUCAS.nombre.antes}</span>
          <span className="lf-it">{LUCAS.nombre.enfasis}</span>
        </h2>

        <div className="lf-lucas__grid">
          <div className="lf-lucas__foto">
            <RevelarFoto className="lf-retrato">
              <Image
                src={retrato}
                alt={LUCAS.altRetrato}
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                quality={85}
                className="lf-bn"
              />
            </RevelarFoto>
          </div>

          <div className="lf-lucas__texto">
            <p className="lf-lucas__entrada">{LUCAS.entrada}</p>
            <ol className="lf-hitos">
              {LUCAS.hitos.map((hito) => (
                <li key={hito.marca} className="lf-hito">
                  <p className="lf-label lf-label--ink pt-1">{hito.marca}</p>
                  <div>
                    <p className="lf-hito__titulo">{hito.titulo}</p>
                    <p className="lf-body mt-2">{hito.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
