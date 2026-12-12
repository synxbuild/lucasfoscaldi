import type { Metadata, Viewport } from "next";
import { pageMetadata } from "@/lib/seo";
import { LANDING, META } from "./content";
import { Hero } from "./_sections/Hero";
import { Registro } from "./_sections/Registro";
import { Programa } from "./_sections/Programa";
import { Tira } from "./_sections/Tira";
import { Lucas } from "./_sections/Lucas";
import { Alumnos } from "./_sections/Alumnos";
import { Final } from "./_sections/Final";
import { BarraFija } from "./_components/BarraFija";
import { BarraSuperior } from "./_components/BarraSuperior";
import { Grano } from "./_components/Grano";
import { RegistroPopupProvider } from "./_components/RegistroPopup";

/*
  Masterclass gratuita de Lucas Foscaldi. Un objetivo: reservar el lugar.

  Recorrido: promesa (hero) → video + registro → qué se aprende → viaje
  fotográfico → quién es Lucas → casos reales → cierre + pie. Todos los CTA
  abren el popup con el mismo formulario de registro (el formulario en línea, #registro,
  sigue estando a un scroll del hero).

  <main> va por encima (z-index) del bloque final, que espera debajo, fijo al
  fondo de la pantalla: al terminar "Casos reales" el contenido sube y lo
  descubre. El marcador data-barra="fin" avisa a la barra fija que ya se llegó
  al cierre.

  La página es un Server Component; solo son cliente el video, el formulario,
  el contador, la barra superior, el índice del programa, el "Leer más", la vitrina de alumnos y
  la barra fija.
*/

/* viewport-fit=cover: habilita env(safe-area-inset-*) (hoja de registro y barra
   fija). interactive-widget=resizes-content: en Android el teclado achica el
   viewport y la hoja del popup se reacomoda sin tapar el campo enfocado. */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
};

export const metadata: Metadata = pageMetadata({ ...META, path: LANDING.path });

export default function LandingPage() {
  return (
    <RegistroPopupProvider>
      <main className="lf-contenido">
        <Grano />
        <Hero />
        <Registro />
        <Programa />
        <Tira />
        <Lucas />
        <Alumnos />
        <div data-barra="fin" aria-hidden="true" className="h-px" />
      </main>
      <Final />
      <BarraSuperior />
      <BarraFija />
    </RegistroPopupProvider>
  );
}
