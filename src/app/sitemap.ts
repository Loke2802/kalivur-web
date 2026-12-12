import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";
import { MARKETING_PRO_PATH } from "@/lib/seo";

/** /site no se incluye: su dirección principal es /marketing-pro. Sin lastModified, porque no hay fechas reales por página. */
const paths: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: MARKETING_PRO_PATH, priority: 0.9 },
  { path: "/proyectos", priority: 0.8 },
  { path: "/soluciones", priority: 0.7 },
  { path: "/luri", priority: 0.7 },
  { path: "/nosotros", priority: 0.6 },
  { path: "/contacto", priority: 0.6 },
  { path: "/kali", priority: 0.7 },
  { path: "/casos-de-uso", priority: 0.5 },
  { path: "/libro-de-reclamaciones", priority: 0.3 },
  { path: "/privacidad", priority: 0.2 },
  { path: "/luri/privacidad", priority: 0.2 },
  { path: "/luri/eliminacion-de-datos", priority: 0.2 },
  { path: "/luri/terminos", priority: 0.2 },
  { path: "/metalmecanica-echegaray", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map(({ path, priority }) => ({ url: `${siteConfig.url}${path}`, priority }));
}
