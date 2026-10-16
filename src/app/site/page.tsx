import type { Metadata } from "next";
import { SiteLanding } from "@/components/site/site-landing";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: "Kalivur Marketing Pro | Redes, páginas web, publicidad e IA en Perú" },
  description: "Conectamos estrategia, redes sociales, páginas web, campañas e inteligencia artificial para tu negocio. Conoce Kalivur Marketing Pro y cotiza por WhatsApp.",
  alternates: { canonical: `${siteConfig.url}/site` },
  openGraph: {
    title: "Kalivur Marketing Pro | Marketing y tecnología para tu negocio",
    description: "Redes sociales, páginas web, campañas e inteligencia artificial con una estrategia conectada.",
    url: `${siteConfig.url}/site`,
    type: "website",
    locale: "es_PE",
    siteName: "Kalivur Marketing Pro",
  },
};

export default function SitePage() {
  return <SiteLanding />;
}
