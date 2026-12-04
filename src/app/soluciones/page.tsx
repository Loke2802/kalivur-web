import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { Bot, Globe2, Megaphone } from "lucide-react";
import { Container } from "@/components/layout/container";

export const metadata: Metadata = pageMetadata({
  path: "/soluciones",
  title: "Servicios: páginas web, redes sociales e IA",
  description: "Páginas web, gestión de redes sociales y campañas con Kalivur Marketing Pro, y asistencia con inteligencia artificial con Luri. Empresa de Lima, Perú.",
});

export default function ServicesPage() {
  return <section className="corporate-detail"><Container>
    <p className="eyebrow">SERVICIOS KALIVUR</p>
    <h1>Soluciones que acompañan<br/>a tu negocio.</h1>
    <p className="lead">Desde tu presencia en internet hasta la atención de consultas. Conoce nuestras áreas y elige por dónde empezar.</p>
    <div className="business-grid">
      <article className="business-card"><Megaphone/><h3>Marketing y comunicación</h3><p>Con Kalivur Marketing Pro, conectamos estrategia, contenido para redes sociales y campañas digitales. Definimos los canales, entregables y presupuesto según tu negocio.</p><Link className="business-link" href="/marketing-pro#servicios">Conocer Marketing Pro →</Link></article>
      <article className="business-card"><Globe2/><h3>Páginas web</h3><p>Landing pages, webs corporativas, catálogos, mejoras y mantenimiento. El desarrollo web sigue siendo parte de Kalivur Marketing Pro.</p><Link className="business-link" href="/marketing-pro#precio">Consultar por una web →</Link></article>
      <article className="business-card"><Bot/><h3>Luri e IA aplicada</h3><p>Evaluamos cómo integrar asistencia digital y automatización a tus procesos. Definimos las funciones y la configuración según tu operación.</p><Link className="business-link" href="/luri">Conocer a Luri →</Link></article>
    </div>
    <div className="corporate-detail-content"><h2>Empecemos por lo que necesitas.</h2><p>Cuéntanos qué hace tu empresa y qué te gustaría mejorar. Te ayudaremos a identificar el servicio adecuado y a definir un alcance claro.</p><Link href="/contacto" className="button w-fit">Consultar por un servicio</Link></div>
  </Container></section>;
}
