import { MessageCircle } from "lucide-react";
import { ctaQuote } from "@/content/kalivur";
import { faqs } from "@/content/marketing-pro-faqs";
import { Faq, FinalCta, Price, Projects, Services, Steps } from "@/components/kv/sections";

/** Página de Kalivur Marketing Pro (se usa en /marketing-pro y en la dirección anterior /site). */
export function MarketingProPage() {
  return <>
    <section className="kv-page-hero">
      <div className="kv-wrap">
        <p className="kv-eyebrow">Kalivur Marketing Pro</p>
        <h1>Páginas web y redes sociales que venden</h1>
        <p className="kv-hero-lead">Landing pages, webs corporativas, catálogos con WhatsApp, gestión de redes y campañas en Meta para negocios de todo el mundo hispano. Todo con una propuesta clara antes de empezar.</p>
        <div className="kv-hero-actions">
          <a className="kv-btn kv-btn-primary" href={ctaQuote} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" />Cotizar por WhatsApp</a>
          <a className="kv-btn kv-btn-ghost" href="#propuesta">Cómo cotizamos</a>
        </div>
      </div>
    </section>
    <Services />
    <Price />
    <Steps />
    <Projects />
    <Faq items={faqs} />
    <FinalCta />
  </>;
}
