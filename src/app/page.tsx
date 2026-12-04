import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { ctaQuote, projects } from "@/content/kalivur";
import { Facts, FinalCta, LuriBlock, Projects, Services, Showcase, Steps } from "@/components/kv/sections";

export const metadata: Metadata = pageMetadata({
  path: "/",
  absolute: true,
  title: "Kalivur | Páginas web, marketing digital e IA en Lima, Perú",
  description: "Kalivur es una empresa de tecnología de Lima, Perú: páginas web desde S/250, redes sociales y campañas con Kalivur Marketing Pro, e inteligencia artificial con Luri.",
});

export default function Home() {
  return <>
    <section className="kv-hero">
      <div className="kv-wrap kv-hero-grid">
        <div>
          <p className="kv-hero-kicker">Kalivur Marketing Pro, agencia digital en Lima</p>
          <h1>Páginas web y marketing digital para tu negocio</h1>
          <p className="kv-hero-lead">Diseñamos tu web, ordenamos tus redes y preparamos tus campañas para que más clientes te encuentren y te escriban por WhatsApp.</p>
          <div className="kv-hero-actions">
            <a className="kv-btn kv-btn-primary" href={ctaQuote} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" />Cotizar por WhatsApp</a>
            <a className="kv-btn kv-btn-ghost" href="#proyectos">Ver proyectos</a>
          </div>
          <p className="kv-hero-price">Landing page <strong>desde S/250</strong></p>
        </div>
        <Showcase project={projects[0]} />
      </div>
    </section>
    <Facts />
    <Services />
    <Projects />
    <Steps />
    <LuriBlock />
    <FinalCta />
  </>;
}
