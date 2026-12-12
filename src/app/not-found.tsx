import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Página no encontrada" };

export default function NotFound() {
  return <section className="kv-page-hero" style={{ minHeight: "60vh" }}><div className="kv-wrap">
    <p className="kv-eyebrow">Error 404</p>
    <h1>Esta página no existe</h1>
    <p className="kv-hero-lead">Es posible que la dirección haya cambiado o que el enlace esté incompleto.</p>
    <div className="kv-hero-actions"><Link href="/" className="kv-btn kv-btn-primary">Ir al inicio</Link><Link href="/marketing-pro" className="kv-btn kv-btn-ghost">Ver Kalivur Marketing Pro</Link></div>
  </div></section>;
}
