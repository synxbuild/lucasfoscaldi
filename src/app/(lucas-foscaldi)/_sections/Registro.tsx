import { ANCLAS, REGISTRO } from "../content";
import { Contador } from "../_components/Contador";
import { HoraPaises } from "../_components/HoraPaises";
import { Escrito } from "../_components/Escrito";
import { RegistroForm } from "../_components/RegistroForm";

/*
  2 · Registro. El VSL vive ahora en el hero (debajo de la promesa); esta
  sección es el formulario en línea con los datos del evento. En móvil el
  formulario va primero; la ficha y la cuenta regresiva, después.
*/
export function Registro() {
  return (
    <section aria-label="Registro" className="lf-registro-zona">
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
                  <dd>
                    {fila.clave === "hora" ? (
                      <HoraPaises />
                    ) : (
                      <>
                        {fila.valor}
                        {"nota" in fila && fila.nota ? (
                          <>
                            <span className="lf-ficha__sep"> · </span>
                            <span className="lf-ficha__nota">{fila.nota}</span>
                          </>
                        ) : null}
                      </>
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <Contador className="mt-10" />
          </div>

          <div id={ANCLAS.registro} className="order-1 lg:order-2 scroll-mt-6 lg:scroll-mt-24" data-barra>
            <RegistroForm tituloId="registro-titulo" />
          </div>
        </div>
      </div>
    </section>
  );
}
