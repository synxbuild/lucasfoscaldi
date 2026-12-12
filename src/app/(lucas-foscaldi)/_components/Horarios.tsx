import { cn } from "@/lib/cn";
import { EVENTO } from "../content";
import { Flag, esCodigoBandera } from "./Flag";

type Grupo = { hora: string; paises: { codigo: string; nombre: string }[] };

/**
 * Hora de la clase en cada país, agrupando los que coinciden (mismo criterio
 * que el registro publicado). Se calcula en el servidor desde EVENTO.fechaISO,
 * así que no hay JavaScript ni salto de diseño.
 */
export function horariosPorPais(): Grupo[] {
  const fecha = new Date(EVENTO.fechaISO);
  const grupos: Grupo[] = [];
  for (const zona of EVENTO.zonas) {
    let hora: string;
    try {
      hora = new Intl.DateTimeFormat("es-AR", {
        hour: "numeric",
        minute: "2-digit",
        hourCycle: "h23",
        timeZone: zona.tz,
      })
        .format(fecha)
        .replace(/:00$/, "");
    } catch {
      continue;
    }
    const grupo = grupos.find((g) => g.hora === hora);
    if (grupo) grupo.paises.push(zona);
    else grupos.push({ hora, paises: [zona] });
  }
  return grupos;
}

/**
 * Hero: cada horario en su propia ficha, con las banderas de los países que lo
 * comparten. Entran escalonadas y un brillo muy suave las recorre de a una
 * (ver .lf-badges en el CSS).
 */
export function Horarios({ className }: { className?: string }) {
  const grupos = horariosPorPais();
  return (
    <ul className={cn("lf-badges", className)} aria-label="Horario de la clase por país">
      {grupos.map((grupo, i) => (
        <li key={grupo.hora} className="lf-badge" style={{ "--b": i } as React.CSSProperties}>
          <span className="lf-badge__paises">
            {grupo.paises.map((p) =>
              esCodigoBandera(p.codigo) ? (
                <span key={p.codigo} className="lf-badge__bandera" title={p.nombre}>
                  <Flag codigo={p.codigo} />
                  <span className="sr-only">{p.nombre}</span>
                </span>
              ) : null,
            )}
          </span>
          <b className="lf-badge__hora">{grupo.hora} h</b>
        </li>
      ))}
    </ul>
  );
}
