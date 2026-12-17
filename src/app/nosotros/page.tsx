import { JsonLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { FinalCta } from "@/components/kv/sections";

export const metadata: Metadata = pageMetadata({ path: "/nosotros", title: "Quiénes somos", description: "Kalivur es una empresa de marketing y negocios impulsada por la tecnología: páginas web, redes y campañas, atención por WhatsApp con Luri y agenda con Kali." });

const values = [
  ["Claridad", "Propuestas y alcances que puedas entender antes de empezar."],
  ["Cercanía", "Un equipo con quien conversar sobre tu negocio por WhatsApp."],
  ["Utilidad", "Decisiones de diseño y tecnología con un propósito concreto."],
] as const;

export default function AboutPage() {
  return <>
    <JsonLd data={breadcrumbJsonLd([{ name: "Quiénes somos", path: "/nosotros" }])} />
    <section className="kv-page-hero"><div className="kv-wrap">
      <p className="kv-eyebrow">Quiénes somos</p>
      <h1>Marketing y negocios, impulsados por tecnología</h1>
      <p className="kv-hero-lead">Kalivur es una empresa de marketing y negocios. Usamos la tecnología como palanca para que las empresas vendan más, atiendan mejor y ordenen su día a día.</p>
    </div></section>
    <section className="kv-section"><div className="kv-wrap kv-two">
      <div className="kv-prose">
        <h2 style={{ marginTop: 0 }}>Nuestro propósito</h2>
        <p>Ayudar a los negocios a comunicar mejor lo que hacen, atender a sus clientes y aprovechar la tecnología en su día a día. Trabajamos para que cada solución responda a una necesidad concreta.</p>
        <h2>Cómo trabajamos</h2>
        <p>Escuchamos y entendemos el contexto de tu empresa. A partir de ahí definimos el alcance, construimos la solución y te acompañamos en su puesta en marcha, con una comunicación clara durante todo el proceso.</p>
      </div>
      <div className="kv-prose">
        <h2 style={{ marginTop: 0 }}>Lo que hacemos</h2>
        <p><strong>Kalivur Marketing Pro</strong> diseña páginas web, gestiona redes sociales y prepara campañas para negocios. <Link className="kv-link" href="/marketing-pro">Ver servicios y precios</Link></p>
        <p><strong>Luri</strong> es nuestra asistente digital: usa la información de cada negocio para orientar a sus clientes. <Link className="kv-link" href="/luri">Conocer a Luri</Link></p>
        <p><strong>Kali</strong> es tu agenda y recordatorios por WhatsApp: le cuentas tus pendientes y te avisa a tiempo. <Link className="kv-link" href="/kali">Conocer a Kali</Link></p>
      </div>
    </div></section>
    <section className="kv-section kv-section-ice"><div className="kv-wrap">
      <div className="kv-head"><h2>Lo que nos importa</h2></div>
      <ul className="kv-values">{values.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
    </div></section>
    <FinalCta title="Hablemos de tu proyecto" />
  </>;
}
