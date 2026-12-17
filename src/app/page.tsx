import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { projects } from "@/content/kalivur";
import { Divisions, FinalCta, LuriBlock, Projects, Services, Showcase } from "@/components/kv/sections";

export const metadata: Metadata = pageMetadata({
  path: "/",
  absolute: true,
  title: "Kalivur | Marketing y negocios impulsados por tecnología",
  description: "Empresa de marketing y negocios impulsada por la tecnología: páginas web, redes y campañas con Kalivur Marketing Pro, Luri para atender por WhatsApp y Kali, tu agenda.",
});

export default function Home() {
  return <>
    <section className="kv-hero">
      <div className="kv-wrap kv-hero-grid">
        <div>
          <p className="kv-hero-kicker">Marketing y negocios impulsados por tecnología</p>
          <h1>Hacemos crecer tu negocio con marketing y tecnología</h1>
          <p className="kv-hero-lead">Somos Kalivur, una empresa de marketing y negocios que se apoya en la tecnología. Con <strong>Kalivur Marketing Pro</strong> hacemos páginas web, redes y campañas, con <strong>Luri</strong> atiendes a tus clientes por WhatsApp y con <strong>Kali</strong> organizas tu agenda.</p>
          <div className="kv-hero-actions">
            <Link className="kv-btn kv-btn-primary" href="/marketing-pro">Ver Kalivur Marketing Pro</Link>
            <Link className="kv-btn kv-btn-ghost" href="/luri">Conocer a Luri</Link>
          </div>
        </div>
        {/* Espacio de la portada: aquí irá el video de Kalivur hecho con Higgsfield (pendiente). */}
        <Showcase project={projects[0]} />
      </div>
    </section>
    <Divisions />
    <Services
      kicker="Kalivur Marketing Pro"
      title="Webs, redes y campañas para tu negocio"
      text="Nuestra área de marketing digital. Empezamos por lo que más te hace falta: solo la web, o sumar redes y campañas cuando lo necesites."
    />
    <Projects />
    <LuriBlock />
    <FinalCta title="Cuéntanos qué necesita tu negocio" />
  </>;
}
