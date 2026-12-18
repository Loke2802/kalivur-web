import type { Metadata } from "next";
import { siteConfig } from "@/content/site";

export const MARKETING_PRO_PATH = "/marketing-pro";
/** /site es la dirección anterior de Kalivur Marketing Pro; se conserva hasta poder redirigirla (301) desde el hosting. */
export const LEGACY_MARKETING_PRO_PATH = "/site";

export const isMarketingProPath = (pathname: string) =>
  [MARKETING_PRO_PATH, LEGACY_MARKETING_PRO_PATH].some((base) => pathname === base || pathname.startsWith(`${base}/`));

/** Imágenes de vista previa al compartir (1200×630). Logo de Kalivur: D:\\Kalivur\\Logos\\Version Horizontal.png. */
export const OG_IMAGES = {
  kalivur: { url: "/og-kalivur.png", width: 1200, height: 630, alt: "Kalivur, marketing y negocios impulsados por tecnología" },
  marketingPro: { url: "/og-kalivur-marketing-pro.png", width: 1200, height: 630, alt: "Kalivur Marketing Pro" },
  luri: { url: "/og-luri.png", width: 1200, height: 630, alt: "Luri, atención por WhatsApp para tu negocio" },
  kali: { url: "/og-kali.png", width: 1200, height: 630, alt: "Kali, tu agenda y recordatorios por WhatsApp" },
} as const;
export type OgImage = keyof typeof OG_IMAGES;
export const OG_IMAGE = OG_IMAGES.kalivur;

/** Metadatos de una página: canonical, Open Graph y Twitter propios. `title` es el título de la página sin la marca. */
export function pageMetadata({ path, title, description, absolute = false, siteName = "Kalivur", image = "kalivur" }: {
  path: string; title: string; description: string; absolute?: boolean; siteName?: string; image?: OgImage;
}): Metadata {
  const og = OG_IMAGES[image];
  const fullTitle = absolute ? title : `${title} | ${siteName}`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "es_LA", siteName, url: path, title: fullTitle, description, images: [og] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [og.url] },
  };
}

const url = (path = "") => `${siteConfig.url}${path}`;

/** Datos publicados en la web. No agregar dirección, RUC ni redes que no estén confirmados por Angelo. */
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": url("/#organizacion"),
      name: "Kalivur",
      url: url("/"),
      logo: url("/brand/kalivur-logo-hd.png"),
      image: url("/og-kalivur.png"),
      description: "Empresa de marketing y negocios impulsada por la tecnología. Hace páginas web y marketing digital con Kalivur Marketing Pro, Luri, atención por WhatsApp para negocios, y Kali, agenda y recordatorios personales por WhatsApp.",
      address: { "@type": "PostalAddress", streetAddress: "Av. Principal 727", addressLocality: "Surquillo", addressRegion: "Lima", postalCode: "15038", addressCountry: "PE" },
      founder: { "@type": "Person", name: "Luis Angelo Echegaray Ayo" },
      taxID: "10438411921",
      areaServed: { "@type": "Place", name: "Países de habla hispana" },
      contactPoint: [{ "@type": "ContactPoint", telephone: "+51 912 896 722", contactType: "customer service", areaServed: "PE", availableLanguage: "es" }],
      subOrganization: { "@id": url(`${MARKETING_PRO_PATH}#agencia`) },
      brand: [{ "@id": url("/luri#producto") }, { "@id": url("/kali#producto") }],
      sameAs: ["https://www.facebook.com/kalivurmarketingpro"],
    },
    {
      "@type": "WebSite",
      "@id": url("/#sitio"),
      url: url("/"),
      name: "Kalivur",
      inLanguage: "es-PE",
      publisher: { "@id": url("/#organizacion") },
    },
  ],
};

export const marketingProJsonLd = (faqs: readonly (readonly [string, string])[]) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": url(`${MARKETING_PRO_PATH}#agencia`),
      name: "Kalivur Marketing Pro",
      url: url(MARKETING_PRO_PATH),
      image: url("/og-kalivur-marketing-pro.png"),
      logo: url("/brand/kalivur-marketing-pro-logo.png"),
      description: "Agencia de Kalivur que diseña páginas web, landing pages y catálogos, gestiona redes sociales y prepara campañas digitales para negocios.",
      telephone: "+51 912 896 722",
      areaServed: { "@type": "Place", name: "Países de habla hispana" },
      parentOrganization: { "@id": url("/#organizacion") },
      sameAs: ["https://www.facebook.com/kalivurmarketingpro"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Servicios de Kalivur Marketing Pro",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Landing page", serviceType: "Diseño de páginas web" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Páginas web corporativas y catálogos", serviceType: "Diseño de páginas web" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Gestión de redes sociales", serviceType: "Marketing en redes sociales" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Campañas digitales en Meta", serviceType: "Publicidad digital" } },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": url(`${MARKETING_PRO_PATH}#preguntas`),
      mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
    },
  ],
});

/** Luri: plataforma de atención por WhatsApp para negocios (se cotiza según alcance). */
export const luriJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": url("/luri#producto"),
  name: "Luri",
  url: url("/luri"),
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, WhatsApp",
  description: "Asistente digital de Kalivur que usa la información de cada negocio para orientar a sus clientes por WhatsApp, ordenar sus consultas y avisar cuando alguien necesita hablar con una persona.",
  image: url("/og-luri.png"),
  publisher: { "@id": url("/#organizacion") },
  inLanguage: "es",
});

/** Kali: agenda y recordatorios por WhatsApp (Angelo, 16/12/2026: no presentarla como asistente con IA). */
export const kaliJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": url("/kali#producto"),
  name: "Kali",
  url: url("/kali"),
  applicationCategory: "LifestyleApplication",
  operatingSystem: "WhatsApp",
  description: "Agenda y recordatorios personales por WhatsApp: anota pendientes y eventos y avisa a tiempo.",
  image: url("/og-kali.png"),
  publisher: { "@id": url("/#organizacion") },
  inLanguage: "es",
});

/** Migas de pan para páginas internas. */
export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Inicio", path: "/" }, ...items].map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: url(it.path) })),
});
