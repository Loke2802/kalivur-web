import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, LockKeyhole } from "lucide-react";
import integrations from "@/content/integrations.json";
import { contacts, whatsapp } from "@/content/kalivur";

export const metadata: Metadata = {
  title: "Portal de Luri",
  description: "Acceso de clientes al portal de Luri, la plataforma de atención de Kalivur.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/intranet" },
};

export default function IntranetPage() {
  const { intranet } = integrations;
  return <>
    <section className="kv-page-hero"><div className="kv-wrap">
      <p className="kv-eyebrow">Acceso clientes</p>
      <h1>Portal de Luri</h1>
      <p className="kv-hero-lead">Entra con la cuenta que te asignó el administrador de tu empresa para ver tus conversaciones, clientes y la configuración de Luri.</p>
      <div className="kv-hero-actions">
        <a className="kv-btn kv-btn-primary" href={intranet.url}><LockKeyhole size={18} aria-hidden="true" />Entrar al portal<ArrowUpRight size={18} aria-hidden="true" /></a>
      </div>
    </div></section>
    <section className="kv-section"><div className="kv-wrap kv-two">
      <article className="kv-panel">
        <h2>¿Todavía no tienes cuenta?</h2>
        <p>El portal es para empresas que ya usan Luri. Si quieres conocerla, escríbenos y vemos juntos qué necesita tu negocio.</p>
        <div className="kv-division-actions"><Link className="kv-btn kv-btn-dark" href="/luri">Conocer a Luri</Link></div>
      </article>
      <article className="kv-panel">
        <h2>¿Problemas para entrar?</h2>
        <p>Pide ayuda al administrador de tu empresa o escríbenos por WhatsApp.</p>
        <div className="kv-division-actions"><a className="kv-btn kv-btn-dark" href={whatsapp("Hola, necesito ayuda para entrar al portal de Luri.", contacts.luri.number)} target="_blank" rel="noopener noreferrer">Pedir ayuda</a></div>
      </article>
    </div></section>
  </>;
}
