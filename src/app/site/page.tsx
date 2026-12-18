import type { Metadata } from "next";
import { MarketingProPage } from "@/components/kv/marketing-pro-page";
import { MARKETING_PRO_PATH, pageMetadata } from "@/lib/seo";

/**
 * Dirección anterior de Kalivur Marketing Pro. Muestra la misma página y le indica a Google
 * que la dirección principal es /marketing-pro. Cuando haya hosting propio, /site se
 * reemplaza por una redirección 301 a /marketing-pro.
 */
const base = pageMetadata({ image: "marketingPro",
  path: MARKETING_PRO_PATH,
  absolute: true,
  siteName: "Kalivur Marketing Pro",
  title: "Kalivur Marketing Pro | Páginas web, redes sociales y campañas",
  description: "Diseño de páginas web, landing pages, catálogos con WhatsApp, gestión de redes sociales y campañas digitales para negocios de todo el mundo hispano. Cotiza por WhatsApp.",
});
export const metadata: Metadata = base;

export default function LegacySitePage() {
  return <MarketingProPage />;
}
