import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";
export default function sitemap(): MetadataRoute.Sitemap { return ["", "/soluciones", "/casos-de-uso", "/nosotros", "/contacto", "/site", "/luri", "/luri/privacidad", "/luri/eliminacion-de-datos", "/luri/terminos", "/metalmecanica-echegaray"].map((path) => ({ url: `${siteConfig.url}${path}`, lastModified: new Date() })); }
