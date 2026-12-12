import Image, { type StaticImageData } from "next/image";
import { TIRA } from "../content";
import { Escrito } from "../_components/Escrito";
import { TiraGaleria } from "../_components/TiraGaleria";
import v01 from "../_assets/viaje-01.webp";
import v02 from "../_assets/viaje-02.webp";
import v03 from "../_assets/viaje-03.webp";
import v04 from "../_assets/viaje-04.webp";
import v05 from "../_assets/viaje-05.webp";
import v06 from "../_assets/viaje-06.webp";
import v07 from "../_assets/viaje-07.webp";
import v08 from "../_assets/viaje-08.webp";
import v09 from "../_assets/viaje-09.webp";
import v10 from "../_assets/viaje-10.webp";
import v11 from "../_assets/viaje-11.webp";
import v13 from "../_assets/viaje-13.webp";

/*
  4 · Transición fotográfica hacia la autoridad: dos filas que se desplazan en
  sentidos opuestos, a velocidad lenta y constante. Un toque las pausa (y pasan
  a color), se pueden arrastrar en bucle y otro toque las reanuda; ver
  TiraGaleria. Con prefers-reduced-motion no hay desplazamiento automático
  pero se arrastra igual. La foto de Dubái (viaje-12) se reserva para el
  cierre.
*/

const FILA_A = [v01, v02, v03, v05, v07, v13];
const FILA_B = [v04, v06, v08, v09, v10, v11];

function Set({ fotos, oculto }: { fotos: StaticImageData[]; oculto?: boolean }) {
  return (
    <div className="lf-tira__set" aria-hidden={oculto || undefined}>
      {fotos.map((foto, i) => (
        <div key={i} className="lf-tira__foto">
          <Image src={foto} alt="" fill sizes="(min-width: 1024px) 330px, 220px" quality={85} className="lf-bn" />
        </div>
      ))}
    </div>
  );
}

export function Tira() {
  return (
    <section className="lf-tira" aria-labelledby="tira-titulo">
      <div className="lf-wrap mb-10 text-center sm:mb-14 lg:mb-16">
        <h2 id="tira-titulo" className="lf-h2 lf-tira__titulo">
          {TIRA.titulo.antes} <Escrito className="lf-it">{TIRA.titulo.enfasis}</Escrito>
        </h2>
      </div>
      <p className="sr-only">{TIRA.alt}</p>
      <TiraGaleria
        filaA={
          <>
            <Set fotos={FILA_A} />
            <Set fotos={FILA_A} oculto />
          </>
        }
        filaB={
          <>
            <Set fotos={FILA_B} />
            <Set fotos={FILA_B} oculto />
          </>
        }
      />
    </section>
  );
}
