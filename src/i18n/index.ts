export type Locale = "es" | "en";

/** Rutas equivalentes en cada idioma; se usan en hreflang y en el selector. */
export const pages = {
  home: { es: "/", en: "/en" },
  care: { es: "/cuidados", en: "/en/aftercare" },
  notice: { es: "/aviso-legal", en: "/en/legal-notice" },
  privacy: { es: "/privacidad", en: "/en/privacy" },
  cookies: { es: "/cookies", en: "/en/cookies" },
} as const;

export type PageKey = keyof typeof pages;

export const ui = {
  es: {
    ogLocale: "es_ES",
    ogImageAlt: "Ondo Tattoo, estudio de tatuajes en Barcelona",
    homeLabel: "Ondo Tattoo, inicio",
    lastWorkTitle: "Últimos trabajos",
    lastWorkIntro:
      "Tatuajes de estilo japonés, blackwork, realismo, botánico y negro y gris hechos en nuestro estudio de Barcelona.",
    followInstagram: "Síguenos en Instagram",
    location: "Localización",
    backToTop: "Volver arriba",
    hours: "HORARIOS",
    closed: "Cerrado",
    days: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"],
    legal: { notice: "Términos y aviso legal", privacy: "Política de privacidad", cookies: "Política de cookies" },
    loadMap: "Cargar el mapa",
    mapNotice: "Al cargarlo, Google recibirá tu dirección IP y podrá usar cookies.",
    mapMore: "Más información",
    openMaps: "Abrir en Google Maps",
    follow: "SÍGUENOS",
    contact: "CONTACTO",
    phone: "Teléfono",
    careTitle: "¿CÓMO CUIDO MI NUEVO TATUAJE?",
    careLink: "Cómo curar tu tatuaje",
  },
  en: {
    ogLocale: "en_GB",
    ogImageAlt: "Ondo Tattoo, tattoo studio in Barcelona",
    homeLabel: "Ondo Tattoo, home",
    lastWorkTitle: "Latest work",
    lastWorkIntro:
      "Japanese, blackwork, realism, botanical and black and grey tattoos made at our studio in Barcelona.",
    followInstagram: "Follow us on Instagram",
    location: "Location",
    backToTop: "Back to top",
    hours: "OPENING HOURS",
    closed: "Closed",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    legal: { notice: "Terms and legal notice", privacy: "Privacy policy", cookies: "Cookie policy" },
    loadMap: "Load the map",
    mapNotice: "If you load it, Google will receive your IP address and may use cookies.",
    mapMore: "More information",
    openMaps: "Open in Google Maps",
    follow: "FOLLOW US",
    contact: "CONTACT",
    phone: "Phone",
    careTitle: "TATTOO AFTERCARE",
    careLink: "Tattoo aftercare guide",
  },
} as const;
