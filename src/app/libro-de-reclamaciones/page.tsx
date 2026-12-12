import { JsonLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { empresa, PENDIENTE } from "@/content/empresa";
import { LibroReclamacionesForm } from "@/components/kv/libro-reclamaciones-form";

export const metadata: Metadata = pageMetadata({
  path: "/libro-de-reclamaciones",
  title: "Libro de Reclamaciones",
  description: "Libro de Reclamaciones virtual de Kalivur. Registra tu reclamo o queja y recibe tu hoja con número correlativo por correo.",
});

export default function LibroReclamacionesPage() {
  return <>
    <JsonLd data={breadcrumbJsonLd([{ name: "Libro de Reclamaciones", path: "/libro-de-reclamaciones" }])} />
    <section className="kv-page-hero"><div className="kv-wrap">
      <p className="kv-eyebrow">Atención al consumidor</p>
      <h1>Libro de Reclamaciones</h1>
      <p className="kv-hero-lead">Conforme al Código de Protección y Defensa del Consumidor, ponemos a tu disposición nuestro Libro de Reclamaciones virtual. Te responderemos en un plazo máximo de {empresa.plazoReclamosDiasHabiles} días hábiles.</p>
    </div></section>
    <section className="kv-section"><div className="kv-wrap kv-lr">
      <aside className="kv-lr-proveedor" aria-label="Datos del proveedor">
        <h2>Datos del proveedor</h2>
        <dl>
          <dt>Nombre comercial</dt><dd>{empresa.nombreComercial}</dd>
          <dt>Titular</dt><dd>{empresa.titular}</dd>
          <dt>RUC</dt><dd>{empresa.ruc ?? <span className="kv-pendiente">{PENDIENTE}</span>}</dd>
          <dt>Domicilio</dt><dd>{empresa.domicilio}</dd>
          <dt>Correo</dt><dd><a className="kv-link" href={`mailto:${empresa.correo}`}>{empresa.correo}</a></dd>
        </dl>
        <p className="kv-lr-help">Al enviar, la hoja recibe un número correlativo y te llega una copia a tu correo. La formulación del reclamo no impide acudir a otras vías de solución de controversias ni es requisito previo para interponer una denuncia ante el INDECOPI.</p>
      </aside>
      <LibroReclamacionesForm />
    </div></section>
  </>;
}
