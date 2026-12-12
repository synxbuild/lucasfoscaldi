/*
  Banderas como SVG en línea (las banderas emoji no se dibujan en Windows).
  Los 7 países de los horarios más los 13 restantes del selector de código de
  país del formulario (PAISES en content.ts). Dibujos simplificados (sin
  escudos finos) pero reconocibles a 24 × 16 px. Proporción 3:2, decorativas
  (aria-hidden): el nombre del país va siempre en texto al lado.
*/

export type CodigoBandera =
  | "AR" | "UY" | "CL" | "CO" | "PE" | "MX" | "ES"
  | "EC" | "US" | "VE" | "BO" | "PY" | "CR" | "PA" | "GT" | "SV" | "HN" | "NI" | "DO" | "CU";

/** Estrella de 5 puntas centrada en (cx, cy) con radio externo r. */
function estrella(cx: number, cy: number, r: number) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.4;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
}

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
    case "EC":
      return (
        <>
          <rect width="24" height="16" fill="#ffdd00" />
          <rect y="8" width="24" height="4" fill="#034ea2" />
          <rect y="12" width="24" height="4" fill="#ed1c24" />
          <ellipse cx="12" cy="8" rx="1.6" ry="2.1" fill="#8a6a3a" opacity="0.85" />
        </>
      );
    case "US":
      return (
        <>
          <rect width="24" height="16" fill="#fff" />
          {[0, 2, 4, 6, 8, 10, 12].map((i) => (
            <rect key={i} y={(i * 16) / 13} width="24" height={16 / 13} fill="#b22234" />
          ))}
          <rect width="10.4" height={(7 * 16) / 13} fill="#3c3b6e" />
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <circle key={`${r}-${c}`} cx={1.5 + c * 2 + (r % 2) * 1} cy={1.4 + r * 1.6} r="0.45" fill="#fff" />
            )),
          )}
        </>
      );
    case "VE":
      return (
        <>
          <rect width="24" height="16" fill="#ffcc00" />
          <rect y="5.33" width="24" height="5.34" fill="#00247d" />
          <rect y="10.67" width="24" height="5.33" fill="#cf142b" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const a = Math.PI + (Math.PI * (i + 0.5)) / 8;
            return <circle key={i} cx={12 + 5.2 * Math.cos(a)} cy={10.3 + 3.2 * Math.sin(a)} r="0.42" fill="#fff" />;
          })}
        </>
      );
    case "BO":
      return (
        <>
          <rect width="24" height="16" fill="#d52b1e" />
          <rect y="5.33" width="24" height="5.34" fill="#f9e300" />
          <rect y="10.67" width="24" height="5.33" fill="#007934" />
        </>
      );
    case "PY":
      return (
        <>
          <rect width="24" height="16" fill="#d52b1e" />
          <rect y="5.33" width="24" height="5.34" fill="#fff" />
          <rect y="10.67" width="24" height="5.33" fill="#0038a8" />
          <circle cx="12" cy="8" r="1.6" fill="none" stroke="#5c8a3a" strokeWidth="0.5" />
        </>
      );
    case "CR":
      return (
        <>
          <rect width="24" height="16" fill="#002b7f" />
          <rect y="2.67" width="24" height="10.66" fill="#fff" />
          <rect y="5.33" width="24" height="5.34" fill="#ce1126" />
        </>
      );
    case "PA":
      return (
        <>
          <rect width="24" height="16" fill="#fff" />
          <rect x="12" width="12" height="8" fill="#d21034" />
          <rect y="8" width="12" height="8" fill="#005293" />
          <polygon points={estrella(6, 4, 2.4)} fill="#005293" />
          <polygon points={estrella(18, 12, 2.4)} fill="#d21034" />
        </>
      );
    case "GT":
      return (
        <>
          <rect width="24" height="16" fill="#fff" />
          <rect width="8" height="16" fill="#4997d0" />
          <rect x="16" width="8" height="16" fill="#4997d0" />
          <circle cx="12" cy="8" r="1.9" fill="none" stroke="#5c8a3a" strokeWidth="0.7" />
        </>
      );
    case "SV":
      return (
        <>
          <rect width="24" height="16" fill="#0f47af" />
          <rect y="5.33" width="24" height="5.34" fill="#fff" />
          <circle cx="12" cy="8" r="1.5" fill="#8a6a3a" opacity="0.75" />
        </>
      );
    case "HN":
      return (
        <>
          <rect width="24" height="16" fill="#0073cf" />
          <rect y="5.33" width="24" height="5.34" fill="#fff" />
          {[[12, 8], [9.2, 7.3], [9.2, 8.9], [14.8, 7.3], [14.8, 8.9]].map(([x, y]) => (
            <polygon key={`${x}-${y}`} points={estrella(x, y, 1)} fill="#0073cf" />
          ))}
        </>
      );
    case "NI":
      return (
        <>
          <rect width="24" height="16" fill="#0067c6" />
          <rect y="5.33" width="24" height="5.34" fill="#fff" />
          <polygon points="12,6.3 13.8,9.6 10.2,9.6" fill="none" stroke="#5c8a3a" strokeWidth="0.5" />
        </>
      );
    case "DO":
      return (
        <>
          <rect width="24" height="16" fill="#fff" />
          <rect width="10.5" height="6.5" fill="#002d62" />
          <rect x="13.5" width="10.5" height="6.5" fill="#ce1126" />
          <rect y="9.5" width="10.5" height="6.5" fill="#ce1126" />
          <rect x="13.5" y="9.5" width="10.5" height="6.5" fill="#002d62" />
        </>
      );
    case "CU":
      return (
        <>
          <rect width="24" height="16" fill="#002a8f" />
          <rect y="3.2" width="24" height="3.2" fill="#fff" />
          <rect y="9.6" width="24" height="3.2" fill="#fff" />
          <polygon points="0,0 10.4,8 0,16" fill="#cf142b" />
          <polygon points={estrella(3.6, 8, 2)} fill="#fff" />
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

const CODIGOS = [
  "AR", "UY", "CL", "CO", "PE", "MX", "ES",
  "EC", "US", "VE", "BO", "PY", "CR", "PA", "GT", "SV", "HN", "NI", "DO", "CU",
];

export function esCodigoBandera(c: string): c is CodigoBandera {
  return CODIGOS.includes(c);
}
