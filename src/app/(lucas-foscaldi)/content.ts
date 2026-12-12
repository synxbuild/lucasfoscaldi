/*
  Contenido de la landing "lucas-foscaldi": masterclass gratuita y en vivo.

  Fuente del copy (verificada el 2026-12-11): la landing publicada en
  https://foscaldi.com/clase/ y su página de gracias. Aquí solo se reorganiza y
  se jerarquiza: no hay promesas, cifras ni testimonios nuevos. Cualquier
  cambio de oferta se hace en este archivo; los componentes no escriben copy.

  La beta anterior (CLASE, solicitud de ingreso) quedó respaldada en
  _respaldo/beta-clase-2026-11-20.tar.gz.
*/

export const LANDING = {
  slug: "lucas-foscaldi",
  /** Ruta pública. Para indexarla, añadirla a PUBLISHED_LANDINGS (src/lib/landings.ts). */
  path: "/",
  /**
   * Página de gracias después de registrarse. Es la del registro publicado,
   * con los 3 pasos (mail, grupo de WhatsApp, calendario) y los regalos.
   * Para usar la del proyecto, cambiar por "/gracias".
   */
  thanksPath: "https://foscaldi.com/gracias",
  /** Etiqueta del lead en el CRM. Una variante A/B lleva la suya (p. ej. "lucas-foscaldi-b"). */
  leadSource: "lucas-foscaldi",
} as const;

/** Anclas internas. Todos los CTA llevan al mismo formulario. */
export const ANCLAS = {
  registro: "registro",
  programa: "programa",
  lucas: "lucas",
  alumnos: "alumnos",
} as const;

/**
 * Fecha y hora de la clase, con zona. Verificada en la configuración del
 * registro publicado (EVENT_DATE = "2026-12-15T19:00:00-03:00").
 * El contador y los horarios por país se calculan desde aquí.
 */
export const EVENTO = {
  fechaISO: "2026-12-15T19:00:00-03:00",
  fechaCorta: "Martes 15 de diciembre",
  /** Versión corta para la barra superior en celulares. */
  fechaMini: "15 dic",
  hora: "19 h ARG",
  modalidad: "En vivo",
  precio: "Masterclass gratuita",
  /** Zonas que se muestran agrupadas por hora (mismo criterio que el registro publicado). */
  zonas: [
    { codigo: "AR", nombre: "Argentina", tz: "America/Argentina/Buenos_Aires" },
    { codigo: "UY", nombre: "Uruguay", tz: "America/Montevideo" },
    { codigo: "CL", nombre: "Chile", tz: "America/Santiago" },
    { codigo: "CO", nombre: "Colombia", tz: "America/Bogota" },
    { codigo: "PE", nombre: "Perú", tz: "America/Lima" },
    { codigo: "MX", nombre: "México", tz: "America/Mexico_City" },
    { codigo: "ES", nombre: "España", tz: "Europe/Madrid" },
  ],
} as const;

export const META = {
  title: "Masterclass gratuita · Cómo superar los USD 10.000/mes con pocos clientes",
  description:
    "Clase en vivo y gratuita con Lucas Foscaldi, martes 15 de diciembre a las 19 h (Argentina): el modelo del Director de Marca Personal.",
};

export const CTA = {
  texto: "Reservar mi lugar",
  /** "100% gratuito" va resaltado. */
  nota: { antes: "Acceso", destacado: "100% gratuito", despues: "· Clase en vivo" },
};

export const HERO = {
  marca: "Lucas Foscaldi",
  /**
   * H1. Se lee de corrido: "Cómo superar los USD 10.000/mes trabajando con
   * pocos clientes como Director de Marca Personal". (Redacción anterior, por
   * si el cliente la quiere de vuelta: "…los USD 10.000 mensuales trabajando…",
   * con mensual: "mensuales".) Está partido en piezas
   * para componer la cifra ("USD 10.000/mes") dentro de la oración; el orden
   * del DOM es siempre el de la frase.
   */
  titulo: {
    antes: "Cómo superar los",
    usd: "USD",
    cifra: "10.000",
    mensual: "/mes",
    resto: "trabajando con pocos clientes como",
    enfasis: "Director de Marca Personal",
  },
};

export const VIDEO = {
  /** VSL de la masterclass en PandaVideo (el mismo del registro publicado). */
  embed: "https://player-vz-52c47ea8-223.tv.pandavideo.com.br/embed/?v=49ad7f0d-048a-42f5-b500-b261ed6f28c6",
  miniatura:
    "https://b-vz-52c47ea8-223.tv.pandavideo.com.br/49ad7f0d-048a-42f5-b500-b261ed6f28c6/thumbnail.jpg",
  titulo: "Video de presentación de la masterclass",
  etiqueta: "Mirá el video",
  play: "Reproducir el video de presentación",
  /** Texto de la barra de direcciones de la ventana del video (dominio real del registro publicado). */
  ventana: "foscaldi.com/clase",
  /** Indicador propio cuando el navegador arranca el video sin sonido. */
  sonido: "Tocá para activar el sonido",
};

export const REGISTRO = {
  titulo: "¿A dónde te enviamos el acceso?",
  lateralTitulo: { antes: "Una clase.", enfasis: "En vivo." },
  ficha: [
    { clave: "fecha", etiqueta: "Fecha", valor: "Martes 15 de diciembre" },
    /* La hora se muestra rotando por país (HoraPaises); este valor es el texto base. */
    { clave: "hora", etiqueta: "Hora", valor: "19 h · Argentina" },
    { clave: "formato", etiqueta: "Formato", valor: "Clase en vivo" },
    /* "nota" va en una segunda línea (más chica) en celular y en la misma línea, tras un "·", en escritorio. */
    { clave: "acceso", etiqueta: "Acceso", valor: "100% gratuito", nota: "Te llega por email" },
  ],
  /** Hora de la clase en cada país (lista completa para lectores de pantalla). */
  horaPaisesAria: "Hora de la clase por país",
  cerrar: "Cerrar",
  /** Solo para lectores de pantalla (la cuenta regresiva no lleva título visible). */
  contadorAria: "Cuenta regresiva para el comienzo de la clase",
  contadorUnidades: { d: "Días", h: "Horas", m: "Min", s: "Seg" },
  campos: {
    nombre: "Nombre",
    nombrePlaceholder: "Tu nombre",
    email: "Email",
    emailPlaceholder: "Tu email",
    whatsapp: "WhatsApp",
    whatsappPlaceholder: "9 11 2345 6789",
    pais: "Código de país",
  },
  paso2: {
    progreso: "Tu lugar está casi listo",
    porcentaje: 90,
    pregunta: "¿Cuánto estás generando hoy por mes de forma online?",
    ayuda: "Seleccioná la opción que mejor represente tu situación actual.",
    opciones: [
      { valor: 0, etiqueta: "Menos de USD 1.500" },
      { valor: 1500, etiqueta: "Entre USD 1.500 y 3.000" },
      { valor: 3000, etiqueta: "Entre USD 3.000 y 6.000" },
      { valor: 6000, etiqueta: "Más de USD 6.000" },
    ],
    volver: "← Cambiar mis datos",
    error: "Elegí una opción para reservar tu lugar.",
  },
  /** Desde este piso de facturación (USD/mes) el lead es "calificado": evento LeadCalificado. */
  umbralCalificado: 1500,
  enviar: "Reservar mi lugar",
  enviando: "Reservando tu lugar…",
  error: "No pudimos registrarte. Probá de nuevo en unos segundos.",
  nota: "Sin costo · Cupos limitados. El acceso te llega por email.",
  legal: "Al registrarte aceptás que te contactemos por email y WhatsApp.",
  validacion: {
    nombre: "Escribí tu nombre.",
    email: "Revisá el email: parece incompleto.",
    whatsapp: "Revisá el número de WhatsApp.",
  },
};

/** Países del selector de WhatsApp: los mismos del registro publicado, en el mismo orden. */
export const PAISES = [
  { valor: "54", nombre: "Argentina", iso: "AR" },
  { valor: "56", nombre: "Chile", iso: "CL" },
  { valor: "598", nombre: "Uruguay", iso: "UY" },
  { valor: "34", nombre: "España", iso: "ES" },
  { valor: "57", nombre: "Colombia", iso: "CO" },
  { valor: "52", nombre: "México", iso: "MX" },
  { valor: "51", nombre: "Perú", iso: "PE" },
  { valor: "593", nombre: "Ecuador", iso: "EC" },
  { valor: "1", nombre: "EE. UU. / Canadá", iso: "US" },
  { valor: "58", nombre: "Venezuela", iso: "VE" },
  { valor: "591", nombre: "Bolivia", iso: "BO" },
  { valor: "595", nombre: "Paraguay", iso: "PY" },
  { valor: "506", nombre: "Costa Rica", iso: "CR" },
  { valor: "507", nombre: "Panamá", iso: "PA" },
  { valor: "502", nombre: "Guatemala", iso: "GT" },
  { valor: "503", nombre: "El Salvador", iso: "SV" },
  { valor: "504", nombre: "Honduras", iso: "HN" },
  { valor: "505", nombre: "Nicaragua", iso: "NI" },
  { valor: "1809", nombre: "República Dominicana", iso: "DO" },
  { valor: "53", nombre: "Cuba", iso: "CU" },
] as const;

export type FotoCapitulo = "modelo" | "primerCliente" | "ingresos" | "habilidades" | "regalos";

export const PROGRAMA = {
  /** Etiqueta de la cinta de cada regalo. */
  regaloTag: "Regalo",
  titulo: { antes: "Todo lo que incluye", enfasis: "la masterclass" },
  capitulos: [
    {
      numero: "01",
      tema: "El modelo de negocio",
      titulo: "Director de Marca Personal",
      texto: "Qué hace realmente un Director de Marca Personal y cómo funciona este modelo de negocio.",
      foto: "modelo",
      alt: "Lucas Foscaldi mirando a cámara, sentado frente a un escritorio sobre un fondo negro.",
    },
    {
      numero: "02",
      tema: "Primer cliente",
      titulo: "Cómo conseguir tu primer cliente empezando desde 0",
      texto:
        "Cómo encontrar una oportunidad, posicionarte y empezar a trabajar con un dueño de negocio aunque todavía no tengas experiencia.",
      foto: "primerCliente",
      alt: "Grabación de una entrevista en un estudio blanco.",
    },
    {
      numero: "03",
      tema: "Pocos clientes, más ingresos",
      titulo: "Cómo llegar a +USD 10.000/mes",
      texto:
        "Cómo aumentar tu valor para trabajar con pocos clientes, cobrar mejor y construir un ingreso de cinco cifras.",
      foto: "ingresos",
      alt: "Lucas Foscaldi trabajando frente a un micrófono, junto a un ventanal.",
    },
    {
      numero: "04",
      tema: "Habilidades",
      titulo: "Qué necesitás aprender",
      texto:
        "Las habilidades prácticas que necesitás desarrollar para convertirte en Director de Marca Personal y generar resultados para tus clientes.",
      foto: "habilidades",
      alt: "Lucas Foscaldi dirigiendo la grabación de contenido de un cliente.",
    },
    {
      numero: "05",
      tema: "2 regalos de la clase",
      titulo: "Playbook y llamada de cierre real",
      texto:
        "Un playbook para prospectar con IA y conseguir tu primer cliente, y la grabación de una llamada de cierre real con un cliente de marca personal.",
      foto: "regalos",
      alt: "Lucas Foscaldi de noche, trabajando en su escritorio.",
    },
  ] satisfies ReadonlyArray<{
    numero: string;
    tema: string;
    titulo: string;
    texto: string;
    foto: FotoCapitulo;
    alt: string;
  }>,
};

/** Detalle de los 2 regalos, tal como figuran en la página de gracias publicada. */
export const REGALOS = [
  {
    etiqueta: "Regalo 01",
    titulo: "Playbook para prospectar con IA",
    texto: "Para conseguir tu primer cliente usando IA en la prospección.",
  },
  {
    etiqueta: "Regalo 02",
    titulo: "Llamada de cierre real",
    texto: "La grabación de una llamada en vivo donde Lucas cierra a un cliente de marca personal.",
  },
] as const;

export const TIRA = {
  /** H2 completo: "4 años viajando por el mundo como Director de Marca Personal". */
  titulo: { antes: "4 años viajando por el mundo como", enfasis: "Director de Marca Personal" },
  alt: "Lucas Foscaldi trabajando con clientes y marcas personales en distintos países.",
  /** Nombre accesible de la galería (no hay botón visible: se opera con teclado sobre la galería). */
  aria: {
    movimiento: "Galería de viajes en movimiento. Enter o espacio para detenerla un momento.",
    pausa: "Galería de viajes detenida un momento; se reanuda sola. Flechas izquierda y derecha para moverla.",
  },
};

export const LUCAS = {
  nombre: { antes: "Lucas", enfasis: "Foscaldi" },
  /** Entrada en una línea: lo esencial en pocos segundos. */
  entrada:
    "Hoy, después de más de 3 años trabajando con negocios y marcas personales, enseña por primera vez el modelo que llama Director de Marca Personal.",
  altRetrato: "Retrato de Lucas Foscaldi en su estudio.",
  /** Hitos de la biografía publicada, sin cambiar cifras ni hechos. */
  hitos: [
    {
      marca: "Al comienzo",
      titulo: "Oficina y Administración de Empresas",
      texto:
        "Pasó años probando distintos modelos de negocio online mientras trabajaba en una oficina y estudiaba Administración de Empresas.",
    },
    {
      marca: "21 años",
      titulo: "Perdió USD 25.000",
      texto: "Volvió a empezar desde cero.",
    },
    {
      marca: "Dreams Club",
      titulo: "Una marca de arte internacional",
      texto:
        "Creó Dreams Club, una marca de arte que llegó a vender internacionalmente y colaborar con Adidas. En el proceso descubrió que su verdadera habilidad era utilizar marketing, contenido y redes sociales para generar ventas.",
    },
    {
      marca: "~3 meses después",
      titulo: "+USD 10.000/mes con pocos clientes",
      texto:
        "Empezó a aplicar esa habilidad para otros negocios y, aproximadamente tres meses después, ya generaba +USD 10.000/mes trabajando con pocos clientes.",
    },
  ],
};

export const ALUMNOS = {
  etiqueta: "Alumnos de Lucas",
  titulo: { antes: "Casos", enfasis: "reales" },
  reproducir: "Reproducir el testimonio de",
  verCaso: "Ver el caso de",
  casos: [
    {
      nombre: "Luca Levaggi",
      cambio: "De Content Manager a Director de Marca Personal",
      resultado:
        "Cerró 2 clientes en sus primeros 2 meses como director. El mes previo a la entrevista ganó USD 8.000.",
      video: "https://files.leadconnectorhq.com/file/6b194b44e2f2c92c59f41f72/luca-levaggi.mov",
    },
    {
      nombre: "Federico Serpa",
      cambio: "De Closer a Director de Marca Personal",
      resultado:
        "En su primer mes cerró un cliente con un pago inicial de USD 6.000 y una participación del 30 % en el negocio.",
      video: "https://files.leadconnectorhq.com/file/6b194b4461801cc5f4ab5de0/federico-serpa.mov",
    },
    {
      nombre: "Luca Perini",
      cambio: "De Setter Manager a Director de Marca Personal",
      resultado: "A los 60 días de formarse como director, ya había cerrado 3 clientes.",
      video: "https://files.leadconnectorhq.com/file/6b194b44d4e537937701bee7/luca-perini.mov",
    },
    {
      nombre: "Facundo Conca",
      cambio: "De Content Manager a Director de Marca Personal",
      resultado:
        "Ganaba USD 1.500 al mes. En sus primeros 60 días de formación con Lucas, cerró 2 clientes y generó USD 6.000.",
      video: "https://files.leadconnectorhq.com/file/6b194b4523d7e7372b6ec7b4/facundo-conca.mov",
    },
    {
      nombre: "Fidel Bereciartua",
      cambio: "De Director Comercial a Director de Marca Personal",
      resultado:
        "Cerró un cliente a los 5 días de entrar a la mentoría. Lo ayudó a pasar de USD 5.000 a USD 42.000 al mes y hoy tiene una participación del 30 % en el negocio.",
      video: "https://files.leadconnectorhq.com/file/6b194b44e2f2c92c59f41f78/fidel-bereciartua.mov",
    },
  ],
};

export const CIERRE = {
  /** Mensaje central de la oferta publicada. */
  frase: {
    antes: "Dejá de cobrar por las tareas que ejecutás",
    enfasis: "y empezá a cobrar por el impacto que le generás a un negocio.",
  },
  alt: "Lucas Foscaldi de espaldas, mirando una ciudad de rascacielos junto al mar.",
};

export const PIE = {
  nombre: "Lucas Foscaldi",
  copyright: "© 2026. Todos los derechos reservados.",
};

export const BARRA = {
  texto: "Masterclass gratuita · Martes 15/12 · 19 h ARG",
};

/** Barra superior fija (marca + cuenta regresiva). */
export const NAV = {
  aria: "Barra superior",
  /** Texto estático para lectores de pantalla (no se anuncia cada segundo). */
  cuentaAria: (d: number, h: number, m: number) =>
    `Faltan ${d} ${d === 1 ? "día" : "días"}, ${h} ${h === 1 ? "hora" : "horas"} y ${m} ${m === 1 ? "minuto" : "minutos"} para la masterclass`,
  /** Sufijos compactos: 03d 05h 43m 12s. */
  sufijos: { d: "d", h: "h", m: "m", s: "s" },
};

export const THANKS = {
  metaTitle: "Registro confirmado",
  etiqueta: "Registro confirmado · Masterclass gratuita en vivo",
  titulo: { antes: "Listo. Tu lugar", enfasis: "está reservado." },
  cuerpo:
    "Te acaba de llegar un mail nuestro: respondelo con la palabra CONFIRMO. Si no aparece, buscá en promociones o spam.",
  pasos: [
    {
      titulo: "Unite al grupo",
      texto: "Ahí te llega el link para entrar a la masterclass el martes 15.",
      enlace: { label: "Unirme al grupo de WhatsApp", href: "https://chat.whatsapp.com/EfDhxjHTFPs80WYLxPSNO3" },
    },
    {
      titulo: "Agendá la clase",
      texto: "Sumala a tu calendario para que nada se te cruce ese día.",
      enlace: { label: "Agregar a mi calendario", href: "https://www.addevent.com/event/3btjjh3fc74m+google" },
    },
  ],
  despedida: "Nos vemos el martes 15 de diciembre a las 19:00 h (Argentina).",
  volver: "Volver al inicio",
};
