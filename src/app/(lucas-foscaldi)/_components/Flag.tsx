/*
  Banderas como SVG en línea (las banderas emoji no se dibujan en Windows).
  Solo los 7 países de los horarios. Proporción 3:2, decorativas (aria-hidden):
  el nombre del país va siempre en texto al lado o en title/aria-label.
*/

export type CodigoBandera = "AR" | "UY" | "CL" | "CO" | "PE" | "MX" | "ES";

function Dibujo({ codigo }: { codigo: CodigoBandera }) {
  switch (codigo) {
    case "AR":
      return (
        <>
          <rect width="24" height="16" fill="#74acdf" />
          <rect y="5.33" width="24" height="5.34" fill="#fff" />
          <circle cx="12" cy="8" r="1.7" fill="#f6b40e" />
        </>
      );
    case "UY":
      return (
        <>
          <rect width="24" height="16" fill="#fff" />
          {[1, 3, 5, 7].map((i) => (
            <rect key={i} y={(i * 16) / 9} width="24" height={16 / 9} fill="#0038a8" />
          ))}
          <rect width="9.4" height="8.9" fill="#fff" />
          <circle cx="4.7" cy="4.4" r="2.1" fill="#fcd116" />
        </>
      );
    case "CL":
      return (
        <>
          <rect width="24" height="16" fill="#d52b1e" />
          <rect width="24" height="8" fill="#fff" />
          <rect width="8" height="8" fill="#0039a6" />
          <path
            d="M4 1.6l.9 2.2h2.3L5.4 5.2l.7 2.2L4 6.1 1.9 7.4l.7-2.2L.8 3.8h2.3z"
            fill="#fff"
          />
        </>
      );
    case "CO":
      return (
        <>
          <rect width="24" height="16" fill="#fcd116" />
          <rect y="8" width="24" height="4" fill="#003893" />
          <rect y="12" width="24" height="4" fill="#ce1126" />
        </>
      );
    case "PE":
      return (
        <>
          <rect width="24" height="16" fill="#d91023" />
          <rect x="8" width="8" height="16" fill="#fff" />
        </>
      );
    case "MX":
      return (
        <>
          <rect width="24" height="16" fill="#fff" />
          <rect width="8" height="16" fill="#006847" />
          <rect x="16" width="8" height="16" fill="#ce1126" />
          <circle cx="12" cy="8" r="2.2" fill="#8c6a2c" opacity="0.85" />
        </>
      );
    case "ES":
      return (
        <>
          <rect width="24" height="16" fill="#aa151b" />
          <rect y="4" width="24" height="8" fill="#f1bf00" />
        </>
      );
  }
}

export function Flag({ codigo, className }: { codigo: CodigoBandera; className?: string }) {
  return (
    <svg viewBox="0 0 24 16" className={className} aria-hidden="true" focusable="false">
      <Dibujo codigo={codigo} />
    </svg>
  );
}

export function esCodigoBandera(c: string): c is CodigoBandera {
  return ["AR", "UY", "CL", "CO", "PE", "MX", "ES"].includes(c);
}
