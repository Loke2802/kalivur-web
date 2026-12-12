import { JsonLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { FinalCta } from "@/components/kv/sections";

export const metadata: Metadata = pageMetadata({
  path: "/soluciones",
  title: "Servicios: páginas web, redes sociales e IA",
  description: "Páginas web, redes sociales y campañas con Kalivur Marketing Pro; atención con IA para negocios con Luri, y Kali, secretaria en WhatsApp. Lima, Perú.",
});

export default function ServicesPage() {
  return <>
    <JsonLd data={breadcrumbJsonLd([{ name: "Servicios", path: "/soluciones" }])} />
    <section className="kv-page-hero"><div className="kv-wrap">
      <p className="kv-eyebrow">Servicios de Kalivur</p>
      <h1>Desde tu web hasta la atención de tus clientes</h1>
      <p className="kv-hero-lead">Conoce nuestras áreas y elige por dónde empezar.</p>
    </div></section>
    <section className="kv-section"><div className="kv-wrap kv-divisions">
      <article className="kv-panel kv-panel-dark">
        <h2>Kalivur Marketing Pro</h2>
        <p>Páginas web (landing desde S/250, webs corporativas, catálogos y tiendas), gestión de redes sociales, campañas en Meta y branding.</p>
        <Link className="kv-btn kv-btn-primary" href="/marketing-pro">Ver servicios y precios</Link>
      </article>
      <article className="kv-panel">
        <h2>Luri e IA aplicada</h2>
        <p>Evaluamos cómo integrar asistencia digital y automatización a tus procesos. Definimos las funciones y la configuración según tu operación.</p>
        <Link className="kv-btn kv-btn-dark" href="/luri">Conocer a Luri</Link>
      </article>
      <article className="kv-panel">
        <h2>Kali</h2>
        <p>Tu secretaria con inteligencia artificial en WhatsApp: organiza tu día con recordatorios, en una conversación cordial y sin publicidad.</p>
        <Link className="kv-btn kv-btn-dark" href="/kali">Conocer a Kali</Link>
      </article>
    </div></section>
    <FinalCta title="Empecemos por lo que necesitas" text="Cuéntanos qué hace tu empresa y qué te gustaría mejorar. Te ayudamos a identificar el servicio adecuado y a definir un alcance claro." />
  </>;
}
