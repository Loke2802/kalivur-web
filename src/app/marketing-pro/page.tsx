import type { Metadata } from "next";
import { SiteLanding } from "@/components/site/site-landing";
import { JsonLd } from "@/components/seo/json-ld";
import { faqs } from "@/content/marketing-pro-faqs";
import { MARKETING_PRO_PATH, marketingProJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: MARKETING_PRO_PATH,
  absolute: true,
  siteName: "Kalivur Marketing Pro",
  title: "Kalivur Marketing Pro | Páginas web y redes sociales en Lima, Perú",
  description: "Diseño de páginas web, landing pages desde S/250, catálogos con WhatsApp, gestión de redes sociales y campañas digitales para negocios en Lima y todo el Perú. Cotiza por WhatsApp.",
});

export default function MarketingProPage() {
  return <><JsonLd data={marketingProJsonLd(faqs)} /><SiteLanding /></>;
}
