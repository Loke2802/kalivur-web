import type { Metadata } from "next";
import { Inter, Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import "./corporate.css";
import { SiteChat } from "@/components/chat/site-chat";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { siteConfig } from "@/content/site";
import { JsonLd } from "@/components/seo/json-ld";
import { OG_IMAGE, organizationJsonLd } from "@/lib/seo";
const manrope=Manrope({subsets:["latin"],variable:"--font-manrope"}); const space=Space_Grotesk({subsets:["latin"],variable:"--font-space"});
const inter=Inter({subsets:["latin"],variable:"--font-inter",display:"swap"});
export const metadata: Metadata={metadataBase:new URL(siteConfig.url),title:{default:"Kalivur | Páginas web, marketing digital e IA en Lima, Perú",template:"%s | Kalivur"},description:siteConfig.description,applicationName:"Kalivur",openGraph:{type:"website",locale:"es_PE",siteName:"Kalivur",title:"Kalivur | Páginas web, marketing digital e IA en Lima, Perú",description:siteConfig.description,images:[OG_IMAGE]},twitter:{card:"summary_large_image",images:[OG_IMAGE.url]}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="es"><body className={`${manrope.variable} ${space.variable} ${inter.variable}`}><JsonLd data={organizationJsonLd}/><Navbar/><main id="contenido">{children}</main><Footer/><SiteChat/></body></html>}
