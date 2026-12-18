import { JsonLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { pageMetadata, breadcrumbJsonLd, luriJsonLd } from "@/lib/seo";
import { contacts, whatsapp } from "@/content/kalivur";

export const metadata: Metadata = pageMetadata({ image: "luri", path: "/luri", title: "Luri, asistente digital con inteligencia artificial", description: "Conoce a Luri: atención, organización y tecnología al servicio de tu negocio. Una solución de Kalivur adaptada a tu empresa." });

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const ask = whatsapp("Hola, quiero conocer a Luri para mi negocio.", contacts.luri.number);

const features = [
  ["Consultas con contexto", "Preparamos a Luri con la información de tus servicios para orientar a tus clientes y dar respuestas coherentes con tu negocio."],
  ["Un siguiente paso claro", "Definimos cómo acompañar cada consulta: solicitar información, registrar un contacto o avanzar hacia una cita, según las conexiones de tu proyecto."],
  ["Tu equipo al centro", "La tecnología acompaña a las personas. Diseñamos contigo cuándo interviene tu equipo y cómo dar continuidad a la atención."],
] as const;

const steps = [
  ["Conocemos tu negocio", "Servicios, clientes y consultas habituales."],
  ["Preparamos la experiencia", "Información, tono y herramientas necesarias."],
  ["Probamos contigo", "Revisamos las respuestas y la atención antes de activar el servicio."],
] as const;

export default function LuriPage() {
  return <>
    <JsonLd data={[luriJsonLd(), breadcrumbJsonLd([{ name: "Luri", path: "/luri" }])]} />
    <section className="kv-hero"><div className="kv-wrap kv-hero-grid">
      <div>
        <p className="kv-hero-kicker">La asistente digital de Kalivur</p>
        <h1>Hola, soy Luri. Tu negocio, mejor acompañado.</h1>
        <p className="kv-hero-lead">Ayudo a que la atención de tus clientes sea más clara, cercana y organizada. Tú conoces tu negocio; juntos preparamos la información y los procesos que necesitas.</p>
        <div className="kv-hero-actions">
          <a className="kv-btn kv-btn-primary" href={ask} {...ext}><MessageCircle size={18} aria-hidden="true" />Quiero conocer a Luri</a>
        </div>
      </div>
      <div className="kv-luri-hero"><Image src="/brand/luri-character.webp" alt="Luri, la asistente digital de Kalivur, te da la bienvenida con la mano extendida" width={600} height={663} priority /></div>
    </div></section>
    <section className="kv-section"><div className="kv-wrap">
      <div className="kv-head"><h2>Una aliada para atender y organizar</h2><p>Pensada para el día a día de tu negocio.</p></div>
      <ul className="kv-values">{features.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
    </div></section>
    <section className="kv-section kv-section-ice"><div className="kv-wrap">
      <div className="kv-head"><h2>Empezamos por escucharte</h2><p>Cada negocio tiene preguntas, procesos y prioridades diferentes. Por eso acordamos el alcance antes de poner a Luri a trabajar.</p></div>
      <ol className="kv-steps kv-steps-3">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
    </div></section>
    <section className="kv-cta"><div className="kv-wrap kv-cta-row">
      <div><h2>Conversemos sobre lo que necesitas</h2><p>Descubre cómo podría acompañar Luri a tu empresa.</p></div>
      <div className="kv-cta-actions"><a className="kv-btn kv-btn-primary" href={ask} {...ext}><MessageCircle size={18} aria-hidden="true" />Consultar por Luri</a><small>{contacts.luri.phone}</small></div>
    </div></section>
  </>;
}
