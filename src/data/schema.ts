import { SITE_URL, business, openingHours } from "./business";

const studioId = `${SITE_URL}/#estudio`;

export const studioSchema = {
  "@type": "TattooParlor",
  "@id": studioId,
  name: business.name,
  alternateName: "Ondo Tattoo",
  description:
    "Estudio de tatuajes en Barcelona con cita previa y walk-ins, cerca de Plaça d'Espanya.",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/icon-192.png`,
  image: `${SITE_URL}/og-cover.jpg`,
  telephone: business.phone,
  email: business.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: business.street,
    postalCode: business.postalCode,
    addressLocality: business.city,
    addressRegion: "Barcelona",
    addressCountry: "ES",
  },
  geo: { "@type": "GeoCoordinates", ...business.geo },
  hasMap: business.maps,
  openingHoursSpecification: openingHours
    .filter((h) => h.opens)
    .map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.schema,
      opens: h.opens,
      closes: h.closes,
    })),
  sameAs: [business.instagram, business.youtube],
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#web`,
  url: `${SITE_URL}/`,
  name: business.name,
  inLanguage: "es",
  publisher: { "@id": studioId },
};

export const breadcrumbSchema = (name: string, path: string) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
  ],
});
