// Datos del estudio: única fuente para el pie, la portada y los datos estructurados.
// Deben coincidir exactamente con la ficha de Google Business.
export const SITE_URL = "https://www.ondotattoo.com";

export const business = {
  name: "Ondo Tattoo Barcelona",
  street: "Carrer dels Morabos, 24, Local 2",
  streetNumber: "Carrer dels Morabos, 24",
  unit: "Local 2",
  postalCode: "08004",
  city: "Barcelona",
  phone: "+34696708951",
  phoneLabel: "+34 696 708 951",
  whatsapp: "https://wa.me/34696708951",
  email: "ondotattoo@gmail.com",
  instagram: "https://www.instagram.com/ondotattoo/",
  youtube: "https://www.youtube.com/@ondotattoo",
  maps: "https://maps.app.goo.gl/gLEj5FQRwAHTJ26y6",
  geo: { latitude: 41.3709918, longitude: 2.1490837 },
};

// `schema` es el nombre del día en schema.org; sin `opens` significa cerrado.
export const openingHours: {
  day: string;
  schema: string;
  opens?: string;
  closes?: string;
}[] = [
  { day: "Lunes", schema: "Monday" },
  { day: "Martes", schema: "Tuesday", opens: "11:00", closes: "21:00" },
  { day: "Miércoles", schema: "Wednesday", opens: "11:00", closes: "21:00" },
  { day: "Jueves", schema: "Thursday", opens: "11:00", closes: "21:00" },
  { day: "Viernes", schema: "Friday", opens: "11:00", closes: "21:00" },
  { day: "Sábado", schema: "Saturday", opens: "11:00", closes: "21:00" },
  { day: "Domingo", schema: "Sunday" },
];
