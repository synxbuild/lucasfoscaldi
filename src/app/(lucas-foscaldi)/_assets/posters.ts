/*
  Carátulas de los 5 testimonios, en el mismo orden que ALUMNOS.casos. Son
  fotogramas (segundo 2) extraídos de cada video con ffmpeg y exportados a webp
  de 960 px: así el video no se ve negro antes de reproducirse. Si se cambia o
  reordena un video en content.ts, hay que regenerar su carátula.
*/
import levaggi from "./poster-luca-levaggi.webp";
import serpa from "./poster-federico-serpa.webp";
import perini from "./poster-luca-perini.webp";
import conca from "./poster-facundo-conca.webp";
import bereciartua from "./poster-fidel-bereciartua.webp";

export const POSTERS = [levaggi, serpa, perini, conca, bereciartua];
