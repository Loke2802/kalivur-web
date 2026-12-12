import type { Metadata } from "next";
import { Inter, Manrope, Sora, Space_Grotesk } from "next/font/google";
import "./globals.css";
import "./kv.css";
import { SiteChat } from "@/components/chat/site-chat";
import { KvHeader } from "@/components/kv/header";
import { KvFooter } from "@/components/kv/footer";
import { SiteChrome } from "@/components/kv/site-chrome";
import { siteConfig } from "@/content/site";
import { JsonLd } from "@/components/seo/json-ld";
import { OG_IMAGE, organizationJsonLd } from "@/lib/seo";
const manrope=Manrope({subsets:["latin"],variable:"--font-manrope",preload:false}); const space=Space_Grotesk({subsets:["latin"],variable:"--font-space",preload:false});
const inter=Inter({subsets:["latin"],variable:"--font-inter",display:"swap"});
const sora=Sora({subsets:["latin"],variable:"--font-sora",display:"swap"});
export const metadata: Metadata={metadataBase:new URL(siteConfig.url),title:{default:"Kalivur | Páginas web, marketing digital e IA en Lima, Perú",template:"%s | Kalivur"},description:siteConfig.description,applicationName:"Kalivur",openGraph:{type:"website",locale:"es_PE",siteName:"Kalivur",title:"Kalivur | Páginas web, marketing digital e IA en Lima, Perú",description:siteConfig.description,images:[OG_IMAGE]},twitter:{card:"summary_large_image",images:[OG_IMAGE.url]}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="es"><body className={`kv ${manrope.variable} ${space.variable} ${inter.variable} ${sora.variable}`}><JsonLd data={organizationJsonLd}/><SiteChrome><KvHeader/></SiteChrome><main id="contenido">{children}</main><SiteChrome><KvFooter/><SiteChat/></SiteChrome></body></html>}
