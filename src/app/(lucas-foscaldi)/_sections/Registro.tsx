import { ANCLAS, REGISTRO } from "../content";
import { Contador } from "../_components/Contador";
import { HoraPaises } from "../_components/HoraPaises";
import { Escrito } from "../_components/Escrito";
import { RegistroForm } from "../_components/RegistroForm";
import { VideoVsl } from "../_components/VideoVsl";

/*
  2 · Video y registro. El VSL sube sobre el final del hero (continuación
  natural) y, justo debajo, el formulario: nadie tiene que recorrer la página
  para registrarse. En móvil el formulario va primero; los datos del evento y
  la cuenta regresiva, después.
*/
export function Registro() {
  return (
    <section aria-label="Video de presentación y registro">
      <div className="lf-wrap lf-video-zona" data-barra>
        <VideoVsl />
      </div>

      <div className="lf-wrap lf-registro">
        <div className="lf-registro__grid">
          <div className="order-2 lg:order-1">
            <h2 className="lf-h2">
              {REGISTRO.lateralTitulo.antes} <Escrito className="lf-it">{REGISTRO.lateralTitulo.enfasis}</Escrito>
            </h2>

            <dl className="lf-ficha mt-10">
              {REGISTRO.ficha.map((fila) => (
                <div key={fila.etiqueta}>
                  <dt className="lf-label">{fila.etiqueta}</dt>
                  <dd>{fila.clave === "hora" ? <HoraPaises /> : fila.valor}</dd>
                </div>
              ))}
            </dl>

            <Contador className="mt-10" />
          </div>

          <div id={ANCLAS.registro} className="order-1 lg:order-2 scroll-mt-6 lg:scroll-mt-24" data-barra>
            <RegistroForm />
          </div>
        </div>
      </div>
    </section>
  );
}
