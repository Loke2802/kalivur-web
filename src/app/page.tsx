import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { projects } from "@/content/kalivur";
import { Divisions, FinalCta, LuriBlock, Projects, Services, Showcase } from "@/components/kv/sections";

export const metadata: Metadata = pageMetadata({
  path: "/",
  absolute: true,
  title: "Kalivur | Páginas web, marketing digital e IA en Lima, Perú",
  description: "Kalivur es una empresa de tecnología de Lima, Perú. Con Kalivur Marketing Pro hacemos páginas web desde S/250, redes sociales y campañas; con Luri llevamos la inteligencia artificial a la atención de tu negocio.",
});

export default function Home() {
  return <>
    <section className="kv-hero">
      <div className="kv-wrap kv-hero-grid">
        <div>
          <p className="kv-hero-kicker">Empresa de tecnología en Lima, Perú</p>
          <h1>Tecnología y marketing para que tu negocio crezca</h1>
          <p className="kv-hero-lead">Somos Kalivur. Con <strong>Kalivur Marketing Pro</strong> hacemos páginas web, redes y campañas, y con <strong>Luri</strong> llevamos la inteligencia artificial a la atención de tus clientes.</p>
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
