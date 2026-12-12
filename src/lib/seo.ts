import type { Metadata } from "next";
import { siteConfig } from "@/content/site";

export const MARKETING_PRO_PATH = "/marketing-pro";
/** /site es la dirección anterior de Kalivur Marketing Pro; se conserva hasta poder redirigirla (301) desde el hosting. */
export const LEGACY_MARKETING_PRO_PATH = "/site";

export const isMarketingProPath = (pathname: string) =>
  [MARKETING_PRO_PATH, LEGACY_MARKETING_PRO_PATH].some((base) => pathname === base || pathname.startsWith(`${base}/`));

export const OG_IMAGE = { url: "/og-kalivur-marketing-pro.png", width: 1200, height: 630, alt: "Kalivur Marketing Pro" };

/** Metadatos de una página: canonical, Open Graph y Twitter propios. `title` es el título de la página sin la marca. */
export function pageMetadata({ path, title, description, absolute = false, siteName = "Kalivur" }: {
  path: string; title: string; description: string; absolute?: boolean; siteName?: string;
}): Metadata {
  const fullTitle = absolute ? title : `${title} | ${siteName}`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "es_PE", siteName, url: path, title: fullTitle, description, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [OG_IMAGE.url] },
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
      logo: url("/brand/kalivur-marketing-pro-logo.png"),
      description: "Empresa de tecnología de Lima, Perú. Desarrolla páginas web, marketing digital e inteligencia artificial aplicada a negocios.",
      areaServed: { "@type": "Country", name: "Perú" },
      contactPoint: [{ "@type": "ContactPoint", telephone: "+51 912 896 722", contactType: "customer service", areaServed: "PE", availableLanguage: "es" }],
      subOrganization: { "@id": url(`${MARKETING_PRO_PATH}#agencia`) },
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
      description: "Agencia de Lima, Perú, que diseña páginas web, landing pages y catálogos, gestiona redes sociales y prepara campañas digitales para negocios.",
      telephone: "+51 912 896 722",
      priceRange: "Desde S/250",
      areaServed: [{ "@type": "City", name: "Lima" }, { "@type": "Country", name: "Perú" }],
      parentOrganization: { "@id": url("/#organizacion") },
      sameAs: ["https://www.facebook.com/kalivurmarketingpro"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Servicios de Kalivur Marketing Pro",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Landing page", serviceType: "Diseño de páginas web" }, priceSpecification: { "@type": "PriceSpecification", minPrice: 250, priceCurrency: "PEN" } },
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
