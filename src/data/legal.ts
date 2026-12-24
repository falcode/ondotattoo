import { business, SITE_URL } from "./business";
import { pages, type Locale } from "../i18n";

/**
 * Datos del titular, obligatorios por el artículo 10 de la LSSI.
 * PENDIENTE: pedirlos al estudio. Mientras falte alguno obligatorio, las páginas
 * legales no se publican en producción: solo se ven en local y en la vista previa.
 */
const owner = {
  name: "", // Nombre y apellidos del autónomo, o denominación social
  taxId: "", // NIF
  address: "", // Domicilio del titular
  registry: "", // Solo sociedades: datos de inscripción en el Registro Mercantil
  authorization: "", // Autorización de la actividad y organismo que la supervisa, si procede
};

const UPDATED = { es: "24 de diciembre de 2026", en: "24 December 2026" };

export const legalReady = Boolean(owner.name && owner.taxId && owner.address);
export const showLegal =
  legalReady || import.meta.env.DEV || process.env.VERCEL_ENV === "preview";

export type LegalKey = "notice" | "privacy" | "cookies";
interface Section {
  title: string;
  /** Párrafos HTML; una lista anidada se muestra como viñetas. */
  body: (string | string[])[];
}
export interface LegalDoc {
  title: string;
  description: string;
  updated: string;
  sections: Section[];
}

const link = (href: string, text: string) => `<a href="${href}">${text}</a>`;
const mail = link(`mailto:${business.email}`, business.email);
const tel = link(`tel:${business.phone}`, business.phoneLabel);
const site = link(SITE_URL, "www.ondotattoo.com");
const field = (value: string, missing: string) => value || `<mark>[${missing}]</mark>`;

const es = (): Record<LegalKey, LegalDoc> => {
  const name = field(owner.name, "FALTA: titular");
  const identity = [
    `Titular: ${name}`,
    `NIF: ${field(owner.taxId, "FALTA: NIF")}`,
    `Domicilio: ${field(owner.address, "FALTA: domicilio del titular")}`,
    `Correo electrónico: ${mail}`,
    `Teléfono: ${tel}`,
    ...(owner.registry ? [`Datos registrales: ${owner.registry}`] : []),
    ...(owner.authorization ? [`Autorización de la actividad: ${owner.authorization}`] : []),
  ];
  return {
    notice: {
      title: "Aviso legal y condiciones de uso",
      description: "Titular de la web de Ondo Tattoo Barcelona y condiciones de uso.",
      updated: `Última actualización: ${UPDATED.es}`,
      sections: [
        {
          title: "Titular de la web",
          body: [
            `En cumplimiento del artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico, estos son los datos del titular de ${site}:`,
            identity,
          ],
        },
        {
          title: "Para qué sirve esta web",
          body: [
            "La web informa sobre el estudio Ondo Tattoo Barcelona, sus trabajos y los cuidados de un tatuaje. El acceso es gratuito y no hace falta registrarse.",
            "Aquí no se venden productos ni se contratan servicios. Las citas y los presupuestos se acuerdan directamente con el estudio, en persona o por los medios de contacto indicados.",
          ],
        },
        {
          title: "Uso de la web",
          body: [
            "Al usar la web te comprometes a hacerlo de forma lícita, sin dañarla, sin impedir que otras personas la usen y sin vulnerar derechos ajenos.",
          ],
        },
        {
          title: "Propiedad intelectual",
          body: [
            "Los textos, las fotografías, los vídeos, los diseños y el logotipo están protegidos y pertenecen al titular o a sus autores. No se pueden reproducir, distribuir ni modificar sin permiso, salvo en los casos que permite la ley.",
          ],
        },
        {
          title: "Contenido informativo y responsabilidad",
          body: [
            "Los consejos de cuidados son generales y no sustituyen las indicaciones de tu tatuador ni las de un profesional sanitario. Si notas signos de infección o una reacción, consulta a un médico.",
            "Procuramos que la información sea correcta y esté al día, pero puede contener errores o cambiar sin aviso.",
          ],
        },
        {
          title: "Enlaces a otras webs",
          body: [
            "La web enlaza a servicios de terceros, como Instagram, YouTube, WhatsApp y Google Maps. No controlamos su contenido ni sus condiciones, que son las de cada servicio.",
          ],
        },
        {
          title: "Ley aplicable",
          body: [
            "Este aviso se rige por la ley española. Si eres consumidor, conservas la protección y los tribunales que te reconoce la ley de tu lugar de residencia.",
          ],
        },
      ],
    },
    privacy: {
      title: "Política de privacidad",
      description: "Qué datos personales trata Ondo Tattoo Barcelona, para qué y cuáles son tus derechos.",
      updated: `Última actualización: ${UPDATED.es}`,
      sections: [
        { title: "Responsable del tratamiento", body: [identity] },
        {
          title: "Qué datos tratamos",
          body: [
            "Esta web no tiene formularios, registro de usuarios ni herramientas de analítica o publicidad. Solo tratamos:",
            [
              "Los datos que nos das al contactar por teléfono, correo, WhatsApp o Instagram: nombre, datos de contacto, la idea del tatuaje, fotografías de referencia y disponibilidad.",
              "Los datos técnicos que recibe el servidor al cargar la web, como la dirección IP, la fecha y el tipo de navegador.",
            ],
            "Por favor, no nos envíes datos de salud por mensaje. Si alguno es importante para tu tatuaje, coméntalo directamente con el estudio.",
          ],
        },
        {
          title: "Para qué y con qué base legal",
          body: [
            [
              "Responder a tu consulta, preparar tu presupuesto y gestionar tu cita: es necesario para atender tu solicitud antes de un contrato o para cumplirlo (artículo 6.1.b del RGPD).",
              "Cumplir obligaciones legales, como las fiscales, si llegas a contratar un servicio (artículo 6.1.c del RGPD).",
              "Mostrar la web y mantenerla segura: es nuestro interés legítimo (artículo 6.1.f del RGPD).",
              "Mostrar el mapa de Google, solo si pulsas el botón para cargarlo: es tu consentimiento (artículo 6.1.a del RGPD), que no afecta al resto de la web si no lo das.",
            ],
            "Si no nos das los datos necesarios para la consulta o la cita, no podremos atenderla. No tomamos decisiones automatizadas ni elaboramos perfiles.",
          ],
        },
        {
          title: "Cuánto tiempo los guardamos",
          body: [
            "Conservamos los datos de tu consulta o cita mientras sean necesarios para atenderla y, después, durante los plazos que exija la ley o en los que pueda surgir alguna responsabilidad. Los registros técnicos los conserva el proveedor de alojamiento durante el tiempo limitado que fija su servicio.",
          ],
        },
        {
          title: "Quién puede recibirlos",
          body: [
            "No vendemos tus datos. Pueden acceder a ellos los proveedores que hacen posible el servicio y las administraciones cuando la ley obligue:",
            [
              `Vercel Inc. (Estados Unidos), que aloja la web. ${link("https://vercel.com/legal/privacy-notice", "Privacidad de Vercel")}`,
              `Google, por el correo electrónico y por el mapa si lo cargas. ${link("https://policies.google.com/privacy?hl=es", "Privacidad de Google")}`,
              `WhatsApp e Instagram, del grupo Meta, si nos escribes por ahí. ${link("https://www.whatsapp.com/legal/privacy-policy-eea", "Privacidad de WhatsApp")} y ${link("https://privacycenter.instagram.com/policy", "privacidad de Instagram")}`,
            ],
            "Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo, sobre todo en Estados Unidos. En ese caso se apoyan en la decisión de adecuación del Marco de Privacidad de Datos UE-EE. UU. o en las cláusulas contractuales tipo de la Comisión Europea.",
          ],
        },
        {
          title: "Tus derechos",
          body: [
            `Puedes pedir el acceso a tus datos, su rectificación, supresión, limitación o portabilidad, oponerte a su tratamiento y retirar tu consentimiento en cualquier momento, sin que afecte a lo hecho antes. Escribe a ${mail} e indica qué derecho quieres ejercer. Podemos pedirte que acredites tu identidad si hay dudas.`,
            `Si crees que no hemos tratado bien tus datos, puedes reclamar ante la ${link("https://www.aepd.es", "Agencia Española de Protección de Datos")}.`,
          ],
        },
      ],
    },
    cookies: {
      title: "Política de cookies",
      description: "Qué cookies usa la web de Ondo Tattoo Barcelona y cómo controlarlas.",
      updated: `Última actualización: ${UPDATED.es}`,
      sections: [
        {
          title: "Qué son las cookies",
          body: [
            "Son pequeños archivos que una web guarda en tu dispositivo, por ejemplo para recordar tus preferencias o medir las visitas.",
          ],
        },
        {
          title: "Cookies de esta web",
          body: [
            "Esta web no usa cookies propias ni de analítica o publicidad. Por eso no verás un aviso de cookies al entrar.",
          ],
        },
        {
          title: "El mapa de Google",
          body: [
            "El mapa de la portada es un servicio de Google y no se carga hasta que pulsas el botón. Al hacerlo aceptas que Google reciba tu dirección IP y pueda guardar o leer cookies propias en tu navegador, como NID, que recuerda preferencias y que Google también puede usar con fines publicitarios. Google indica que NID caduca a los 6 meses del último uso.",
            `Google decide qué cookies usa y puede tratar los datos en Estados Unidos. Tienes el detalle en ${link("https://policies.google.com/technologies/cookies?hl=es", "cómo utiliza Google las cookies")}.`,
          ],
        },
        {
          title: "Cómo rechazarlas o retirar tu permiso",
          body: [
            "Si no quieres esas cookies, no cargues el mapa: la dirección completa y un enlace a Google Maps están siempre visibles. No guardamos tu elección, así que el mapa vuelve a estar desactivado cada vez que abres la página.",
            "Para borrar las cookies que ya se hayan guardado, usa los ajustes de privacidad de tu navegador.",
          ],
        },
        {
          title: "Más información",
          body: [
            `El responsable de la web es ${name}. Consulta el resto de la información sobre tus datos en la ${link(pages.privacy.es, "política de privacidad")}.`,
          ],
        },
      ],
    },
  };
};

const en = (): Record<LegalKey, LegalDoc> => {
  const name = field(owner.name, "MISSING: owner");
  const identity = [
    `Owner: ${name}`,
    `Tax ID (NIF): ${field(owner.taxId, "MISSING: tax ID")}`,
    `Address: ${field(owner.address, "MISSING: owner's address")}`,
    `Email: ${mail}`,
    `Phone: ${tel}`,
    ...(owner.registry ? [`Company registration: ${owner.registry}`] : []),
    ...(owner.authorization ? [`Business authorisation: ${owner.authorization}`] : []),
  ];
  return {
    notice: {
      title: "Legal notice and terms of use",
      description: "Owner of the Ondo Tattoo Barcelona website and terms of use.",
      updated: `Last updated: ${UPDATED.en}`,
      sections: [
        {
          title: "Website owner",
          body: [
            `As required by article 10 of Spanish Law 34/2002 on information society services and electronic commerce, these are the details of the owner of ${site}:`,
            identity,
          ],
        },
        {
          title: "What this website is for",
          body: [
            "This website provides information about the Ondo Tattoo Barcelona studio, its work and tattoo aftercare. Access is free and no registration is needed.",
            "No products are sold and no services are booked here. Appointments and quotes are agreed directly with the studio, in person or through the contact details provided.",
          ],
        },
        {
          title: "Using the website",
          body: [
            "By using this website you agree to do so lawfully, without damaging it, preventing others from using it or infringing anyone's rights.",
          ],
        },
        {
          title: "Intellectual property",
          body: [
            "The texts, photographs, videos, designs and logo are protected and belong to the owner or their authors. They may not be reproduced, distributed or modified without permission, except where the law allows it.",
          ],
        },
        {
          title: "Informational content and liability",
          body: [
            "The aftercare advice is general and does not replace the instructions of your tattoo artist or a health professional. If you notice signs of infection or a reaction, see a doctor.",
            "We try to keep the information correct and up to date, but it may contain errors or change without notice.",
          ],
        },
        {
          title: "Links to other websites",
          body: [
            "This website links to third-party services such as Instagram, YouTube, WhatsApp and Google Maps. We do not control their content or terms, which are those of each service.",
          ],
        },
        {
          title: "Governing law",
          body: [
            "This notice is governed by Spanish law. If you are a consumer, you keep the protection and the courts granted to you by the law of your place of residence.",
            "If this translation differs from the Spanish version, the Spanish version prevails, except where the law protects you as a consumer.",
          ],
        },
      ],
    },
    privacy: {
      title: "Privacy policy",
      description: "What personal data Ondo Tattoo Barcelona processes, why, and what your rights are.",
      updated: `Last updated: ${UPDATED.en}`,
      sections: [
        { title: "Data controller", body: [identity] },
        {
          title: "What data we process",
          body: [
            "This website has no forms, user accounts, analytics or advertising tools. We only process:",
            [
              "The data you give us when you contact us by phone, email, WhatsApp or Instagram: name, contact details, tattoo idea, reference photos and availability.",
              "The technical data the server receives when the website loads, such as IP address, date and browser type.",
            ],
            "Please do not send us health data by message. If something is relevant to your tattoo, discuss it directly with the studio.",
          ],
        },
        {
          title: "Why, and on what legal basis",
          body: [
            [
              "To answer your enquiry, prepare your quote and manage your appointment: this is necessary to deal with your request before a contract or to perform it (article 6.1.b GDPR).",
              "To comply with legal obligations, such as tax obligations, if you book a service (article 6.1.c GDPR).",
              "To display the website and keep it secure: this is our legitimate interest (article 6.1.f GDPR).",
              "To display the Google map, only if you press the button to load it: this is your consent (article 6.1.a GDPR). The rest of the website works the same if you do not give it.",
            ],
            "If you do not give us the data needed for your enquiry or appointment, we will not be able to deal with it. We do not make automated decisions or create profiles.",
          ],
        },
        {
          title: "How long we keep it",
          body: [
            "We keep the data from your enquiry or appointment for as long as we need it to deal with it and, after that, for the periods required by law or during which liability may arise. Technical logs are kept by the hosting provider for the limited time set by its service.",
          ],
        },
        {
          title: "Who may receive it",
          body: [
            "We do not sell your data. It may be accessed by the providers that make the service possible, and by public authorities when the law requires it:",
            [
              `Vercel Inc. (United States), which hosts the website. ${link("https://vercel.com/legal/privacy-notice", "Vercel privacy notice")}`,
              `Google, for email and for the map if you load it. ${link("https://policies.google.com/privacy?hl=en", "Google privacy policy")}`,
              `WhatsApp and Instagram, part of the Meta group, if you write to us there. ${link("https://www.whatsapp.com/legal/privacy-policy-eea", "WhatsApp privacy policy")} and ${link("https://privacycenter.instagram.com/policy", "Instagram privacy policy")}`,
            ],
            "Some of these providers may process data outside the European Economic Area, mainly in the United States. In that case they rely on the adequacy decision for the EU-US Data Privacy Framework or on the European Commission's standard contractual clauses.",
          ],
        },
        {
          title: "Your rights",
          body: [
            `You can ask to access, rectify, erase, restrict or port your data, object to its processing, and withdraw your consent at any time, without affecting what was done before. Write to ${mail} and tell us which right you want to exercise. We may ask you to prove your identity if there is any doubt.`,
            `If you think we have not handled your data properly, you can complain to the ${link("https://www.aepd.es", "Spanish Data Protection Agency")}.`,
          ],
        },
      ],
    },
    cookies: {
      title: "Cookie policy",
      description: "What cookies the Ondo Tattoo Barcelona website uses and how to control them.",
      updated: `Last updated: ${UPDATED.en}`,
      sections: [
        {
          title: "What cookies are",
          body: [
            "They are small files that a website stores on your device, for example to remember your preferences or measure visits.",
          ],
        },
        {
          title: "Cookies on this website",
          body: [
            "This website does not use its own cookies, or any analytics or advertising cookies. That is why you do not see a cookie banner when you arrive.",
          ],
        },
        {
          title: "The Google map",
          body: [
            "The map on the home page is a Google service and does not load until you press the button. By doing so you accept that Google receives your IP address and may store or read its own cookies in your browser, such as NID, which remembers preferences and which Google may also use for advertising. Google states that NID expires 6 months after its last use.",
            `Google decides which cookies it uses and may process the data in the United States. See ${link("https://policies.google.com/technologies/cookies?hl=en", "how Google uses cookies")}.`,
          ],
        },
        {
          title: "How to refuse them or withdraw your permission",
          body: [
            "If you do not want those cookies, do not load the map: the full address and a link to Google Maps are always visible. We do not store your choice, so the map is off again every time you open the page.",
            "To delete cookies that have already been stored, use your browser's privacy settings.",
          ],
        },
        {
          title: "More information",
          body: [
            `The website is run by ${name}. You will find the rest of the information about your data in the ${link(pages.privacy.en, "privacy policy")}.`,
          ],
        },
      ],
    },
  };
};

export const legalDocs: Record<Locale, Record<LegalKey, LegalDoc>> = { es: es(), en: en() };

/** Rutas de las páginas legales; vacío si todavía no se pueden publicar. */
export const legalPaths = (locale: Locale) =>
  showLegal
    ? (Object.keys(legalDocs[locale]) as LegalKey[]).map((key) => ({
        params: { legal: pages[key][locale].split("/").pop() },
        props: { key },
      }))
    : [];
