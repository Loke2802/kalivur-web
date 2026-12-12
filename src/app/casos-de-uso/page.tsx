import { JsonLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { useCases } from "@/content/site";

export const metadata: Metadata = pageMetadata({ path: "/casos-de-uso", title: "Casos de uso de inteligencia artificial", description: "Cómo la inteligencia artificial puede ayudar en la atención, las ventas y las operaciones de clínicas, spas y empresas de servicios en Perú." });

const tasks = ["Responder preguntas frecuentes y orientar a cada persona.", "Registrar solicitudes, reservas y seguimientos.", "Derivar conversaciones que requieren intervención humana.", "Mantener la información de cada proceso más organizada.", "Dar continuidad a oportunidades comerciales."];

export default function UseCasesPage() {
  return <>
    <JsonLd data={breadcrumbJsonLd([{ name: "Casos de uso", path: "/casos-de-uso" }])} />
    <section className="kv-page-hero"><div className="kv-wrap">
      <p className="kv-eyebrow">Luri e inteligencia artificial</p>
      <h1>IA aplicada a los momentos que importan para tus clientes</h1>
      <p className="kv-hero-lead">Ejemplos de dónde puede ayudar la inteligencia artificial. En cada negocio evaluamos contigo qué conviene y qué no.</p>
    </div></section>
    <section className="kv-section"><div className="kv-wrap">
      <ul className="kv-values">{useCases.map((x, i) => <li key={x}><h3>{x}</h3><p>{tasks[i]}</p></li>)}</ul>
    </div></section>
    <section className="kv-section kv-section-ice"><div className="kv-wrap">
      <div className="kv-head"><h2>Hablemos de las oportunidades en tu negocio</h2><p>Te contamos qué puede hacer Luri hoy y qué requiere una evaluación previa.</p></div>
      <Link className="kv-btn kv-btn-dark" href="/luri">Conocer a Luri</Link>
    </div></section>
  </>;
}
