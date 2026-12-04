import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";

export const metadata: Metadata = { title: "Página no encontrada" };

export default function NotFound() {
  return <section className="corporate-detail"><Container>
    <p className="eyebrow">ERROR 404</p>
    <h1>Esta página no existe.</h1>
    <p className="lead">Es posible que la dirección haya cambiado o que el enlace esté incompleto. Puedes volver al inicio o ver los servicios de Kalivur Marketing Pro.</p>
    <div className="mt-8 flex flex-wrap gap-4"><Link href="/" className="button w-fit">Ir al inicio</Link><Link href="/marketing-pro" className="button w-fit">Ver Kalivur Marketing Pro</Link></div>
  </Container></section>;
}
