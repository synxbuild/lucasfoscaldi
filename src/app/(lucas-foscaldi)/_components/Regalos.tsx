import { PROGRAMA, REGALOS } from "../content";

/*
  Los 2 regalos de la clase. Que se sientan REGALO: cada uno es un paquete con
  cinta vertical, moño (icono) y una etiqueta "REGALO" con su número. Sigue
  siendo monocromo; el único color es un hilo rojo de la cinta (el mismo rojo
  funcional de "En vivo").
*/

export function IconoRegalo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3.5" y="9" width="17" height="11.5" rx="1.5" />
      <rect x="2.5" y="6.5" width="19" height="3.5" rx="1" />
      <path d="M12 6.5v14" />
      <path d="M12 6.5C10.4 6.5 8 6 7.6 4.4 7.2 2.9 9.2 2.2 10.4 3.3 11.4 4.2 12 6.5 12 6.5z" />
      <path d="M12 6.5c1.6 0 4-.5 4.4-2.1.4-1.5-1.6-2.2-2.8-1.1C12.6 4.2 12 6.5 12 6.5z" />
    </svg>
  );
}

export function Regalos({ compacto }: { compacto?: boolean }) {
  return (
    <ul className={compacto ? "lf-regalos lf-regalos--compacto" : "lf-regalos"}>
      {REGALOS.map((r, i) => (
        <li key={r.etiqueta} className="lf-regalo-tarjeta">
          <span className="lf-regalo-tarjeta__cinta" aria-hidden="true" />
          <p className="lf-regalo-tarjeta__tag">
            <IconoRegalo className="lf-regalo-tarjeta__icono" />
            <span>{PROGRAMA.regaloTag}</span>
            <span className="lf-regalo-tarjeta__n">{String(i + 1).padStart(2, "0")}</span>
          </p>
          <p className="lf-regalo-tarjeta__titulo">{r.titulo}</p>
          <p className="lf-body mt-2">{r.texto}</p>
          {/* Las etiquetas originales ("Regalo 01") quedan para lectores de pantalla. */}
          <span className="sr-only">{r.etiqueta}</span>
        </li>
      ))}
    </ul>
  );
}
