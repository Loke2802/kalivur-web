/** Contenido comercial de la web renovada (diciembre 2026). Solo datos reales y aprobados por Angelo. */

export const contacts = {
  marketingPro: { label: "Kalivur Marketing Pro", phone: "+51 912 896 722", number: "51912896722" },
  // Desde el 11/12/2026 el 932 ya no existe: toda la web usa el 912 (Angelo).
  kalivur: { label: "Kalivur", phone: "+51 912 896 722", number: "51912896722" },
  // Luri y Kali tendrán su propio WhatsApp (Angelo, 12/12/2026). Mientras tanto van al 912.
  // Cuando lleguen los números: poner phone y number reales y cambiar ownNumber a true.
  luri: { label: "Luri", phone: "+51 912 896 722", number: "51912896722", ownNumber: false },
  kali: { label: "Kali", phone: "+51 912 896 722", number: "51912896722", ownNumber: false },
} as const;

/** Enlace de WhatsApp con mensaje armado. */
export const whatsapp = (text: string, number: string = contacts.marketingPro.number) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

export const ctaQuote = whatsapp("Hola, quiero cotizar una página web para mi negocio.");

export type Service = { id: string; title: string; summary: string; items: string[]; message: string; cta: string };

export const webService: Service = {
  id: "paginas-web",
  title: "Páginas web",
  summary: "Tu negocio, explicado con claridad y con un camino directo a tu WhatsApp. Diseño propio, pensado primero para el celular.",
  items: [
    "Landing page: una página enfocada en tu oferta y conectada a tu WhatsApp.",
    "Web corporativa: una página por cada servicio, para aparecer en más búsquedas.",
    "Catálogo con pedidos por WhatsApp y panel para cargar tus productos.",
    "Tienda virtual con pago en línea, cuando tu negocio lo necesita.",
  ],
  message: "Hola, quiero cotizar una página web para mi negocio.",
  cta: "Cotizar mi página web",
};

export const otherServices: Service[] = [
  {
    id: "redes-sociales",
    title: "Redes sociales",
    summary: "Planificamos tu comunicación, diseñamos las publicaciones y te mostramos el calendario antes de publicar.",
    items: ["Calendario mensual", "Diseño y textos", "Programación de publicaciones"],
    message: "Hola, quiero información sobre la gestión de redes sociales para mi negocio.",
    cta: "Consultar por redes sociales",
  },
  {
    id: "campanas",
    title: "Campañas en Meta",
    summary: "Definimos el objetivo, preparamos los anuncios y seguimos las métricas acordadas en Facebook e Instagram.",
    items: ["Objetivo y público", "Piezas para anuncios", "Reporte de resultados"],
    message: "Hola, quiero información sobre campañas de publicidad para mi negocio.",
    cta: "Consultar por campañas",
  },
  {
    id: "branding",
    title: "Branding",
    summary: "Logo, colores y tipografías para que tu marca se reconozca igual en la web, en redes y en tu local.",
    items: ["Logo y variantes", "Paleta y tipografías", "Aplicaciones básicas"],
    message: "Hola, quiero información sobre branding para mi negocio.",
    cta: "Consultar por branding",
  },
];

export type Project = {
  slug: string; name: string; domain: string; url?: string; sector: string; summary: string; highlights: string[];
  images: { desktop: string; mobile: string };
  /** «pronto»: web terminada que todavía no se publica en su dominio. */
  status?: "pronto";
};

/** Portafolio: clientes con dominio propio (decisión de Angelo, 04/12 y 11/12/2026). */
export const projects: Project[] = [
  {
    slug: "mundo-quechua",
    name: "Cervecería Mundo Quechua",
    domain: "mundoquechua.pe",
    url: "https://mundoquechua.pe",
    sector: "Cerveza artesanal, Cusco",
    summary: "Una web con la identidad andina de la marca: video de portada, una página por cerveza y un camino directo para bares y distribuidores.",
    highlights: ["Español e inglés", "Video de portada", "Pedidos por WhatsApp", "Página para distribuidores"],
    images: { desktop: "/proyectos/mundo-quechua-escritorio.webp", mobile: "/proyectos/mundo-quechua-celular.webp" },
  },
  {
    slug: "qocha",
    name: "Qocha",
    domain: "qocha.pe",
    url: "https://qocha.pe",
    sector: "Agua de mesa purificada, Lima",
    summary: "Una web nueva, hecha a medida, para pedir agua a domicilio: catálogo con carrito que envía el pedido por WhatsApp y un panel para que la empresa actualice sus productos y precios.",
    highlights: ["Video de portada", "Carrito a WhatsApp", "Panel de productos", "Libro de Reclamaciones virtual"],
    images: { desktop: "/proyectos/qocha-escritorio.webp", mobile: "/proyectos/qocha-celular.webp" },
  },
  {
    slug: "ac-motors",
    name: "A&C Motors",
    domain: "acmotorsperu.com",
    url: "https://acmotorsperu.com",
    sector: "Motores importados y repuestos, Lima",
    summary: "Una web con catálogo administrable y buscador por vehículo: el cliente elige su auto, arma su cotización de motores o repuestos y la envía por WhatsApp.",
    highlights: ["Video de portada con IA", "Buscador por vehículo", "Cotización por WhatsApp", "Panel de catálogo"],
    images: { desktop: "/proyectos/ac-motors-escritorio.webp", mobile: "/proyectos/ac-motors-celular.webp" },
  },
  {
    slug: "braid",
    name: "BRAID Ingeniería",
    domain: "braidingenieria.com",
    url: "https://braidingenieria.com",
    sector: "Ingeniería y automatización",
    summary: "Web corporativa en WordPress con servicios, productos digitales y cuentas de usuario, que el propio cliente puede actualizar.",
    highlights: ["WordPress administrable", "Productos digitales", "Cuentas de usuario"],
    images: { desktop: "/proyectos/braid-escritorio.webp", mobile: "/proyectos/braid-celular.webp" },
  },
  {
    slug: "metalmecanica-echegaray",
    name: "Metalmecánica Echegaray",
    domain: "Próximamente",
    sector: "Guías de válvula, Lima",
    summary: "Una web de varias páginas, pensada para aparecer en Google, con un buscador que guía al cliente hasta la guía de válvula de su motor y lo lleva a WhatsApp.",
    highlights: ["Buscador por vehículo", "Una página por marca", "Pedidos por WhatsApp"],
    images: { desktop: "/proyectos/metalmecanica-echegaray-escritorio.webp", mobile: "/proyectos/metalmecanica-echegaray-celular.webp" },
    status: "pronto",
  },
];

export const steps = [
  { title: "Conversamos", text: "Nos cuentas por WhatsApp qué vendes, a quién y qué necesitas lograr." },
  { title: "Te proponemos", text: "Recibes una propuesta con el alcance, el precio y el plazo. Empezamos cuando la apruebas." },
  { title: "Diseñamos", text: "Preparamos los textos y el diseño con tu información y tus fotos." },
  { title: "Revisas", text: "Ves la web en un enlace de prueba y pides los ajustes antes de publicar." },
  { title: "Publicamos", text: "La web sale con tu dominio, lista para Google y conectada a tu WhatsApp." },
];
