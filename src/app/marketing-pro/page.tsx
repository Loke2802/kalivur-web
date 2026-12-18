import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { MarketingProPage } from "@/components/kv/marketing-pro-page";
import { faqs } from "@/content/marketing-pro-faqs";
import { MARKETING_PRO_PATH, marketingProJsonLd, pageMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ image: "marketingPro",
  path: MARKETING_PRO_PATH,
  absolute: true,
  siteName: "Kalivur Marketing Pro",
  title: "Kalivur Marketing Pro | Páginas web, redes sociales y campañas",
  description: "Páginas web, landing pages y catálogos con WhatsApp, redes sociales y campañas en Meta para negocios de todo el mundo hispano.",
});

export default function Page() {
  return <>
    <JsonLd data={breadcrumbJsonLd([{ name: "Kalivur Marketing Pro", path: "/marketing-pro" }])} /><JsonLd data={marketingProJsonLd(faqs)} /><MarketingProPage /></>;
}
