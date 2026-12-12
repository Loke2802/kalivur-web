import { JsonLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { ctaQuote } from "@/content/kalivur";
import { FinalCta, PortfolioFull } from "@/components/kv/sections";

export const metadata: Metadata = pageMetadata({
  path: "/proyectos",
  title: "Portafolio de páginas web",
  description: "Webs hechas por Kalivur Marketing Pro para negocios reales: Mundo Quechua, Qocha, A&C Motors, BRAID Ingeniería y Metalmecánica Echegaray.",
});

export default function PortfolioPage() {
  return <>
    <JsonLd data={breadcrumbJsonLd([{ name: "Portafolio", path: "/proyectos" }])} />
    <section className="kv-page-hero"><div className="kv-wrap">
      <p className="kv-eyebrow">Portafolio</p>
      <h1>Webs que ya trabajan para nuestros clientes</h1>
      <p className="kv-hero-lead">Cada proyecto empezó con una conversación y una propuesta clara. Entra a sus webs y revísalas tú mismo.</p>
      <div className="kv-hero-actions"><a className="kv-btn kv-btn-primary" href={ctaQuote} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" />Quiero una web así</a></div>
    </div></section>
    <PortfolioFull />
    <FinalCta title="¿Tu negocio es el siguiente?" />
  </>;
}
