import { JsonLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { empresa } from "@/content/empresa";

export const metadata: Metadata = pageMetadata({
  path: "/privacidad",
  title: "Política de privacidad",
  description: "Cómo trata Kalivur los datos personales que recibe a través de kalivur.com, WhatsApp y el Libro de Reclamaciones.",
});

export default function PrivacidadPage() {
  return <>
    <JsonLd data={breadcrumbJsonLd([{ name: "Política de privacidad", path: "/privacidad" }])} />
    <section className="kv-page-hero"><div className="kv-wrap">
      <p className="kv-eyebrow">Legal</p>
      <h1>Política de privacidad</h1>
      <p className="kv-hero-lead">Última actualización: 12 de diciembre de 2026.</p>
    </div></section>
    <section className="kv-section"><div className="kv-wrap kv-prose">
      <h2 style={{ marginTop: 0 }}>Responsable</h2>
      <p>El responsable de los datos personales que se reciben a través de kalivur.com es {empresa.titular}, que opera la marca {empresa.nombreComercial}, con domicilio en {empresa.domicilio}. Para cualquier consulta sobre privacidad, escribe a <a className="kv-link" href={`mailto:${empresa.correoPrivacidad}`}>{empresa.correoPrivacidad}</a>.</p>
      <p>Esta política cubre la web kalivur.com y la atención de Kalivur Marketing Pro. Luri tiene su propia <Link className="kv-link" href="/luri/privacidad">política de privacidad</Link>.</p>

      <h2>Qué datos recibimos y para qué</h2>
      <p><strong>Conversaciones por WhatsApp.</strong> Cuando nos escribes, recibimos tu número, tu nombre de perfil y lo que nos cuentas. Los usamos para responder tu consulta, preparar propuestas y dar seguimiento a los servicios que contrates.</p>
      <p><strong>Libro de Reclamaciones.</strong> Recibimos los datos de la hoja (nombre, documento, domicilio, celular, correo y el detalle de tu reclamo o queja). Los usamos para registrar y responder tu reclamación, como exige el Código de Protección y Defensa del Consumidor, y los conservamos el tiempo que exige la norma.</p>
      <p><strong>Navegación.</strong> El servidor guarda registros técnicos (dirección IP, fecha y página visitada) para seguridad y diagnóstico. Esta web no usa cookies de publicidad.</p>

      <h2>Con quién los compartimos</h2>
      <p>No vendemos ni alquilamos tus datos. Solo los comparten los proveedores que necesitamos para operar: el servidor donde está alojada la web, el servicio de correo y WhatsApp (Meta), cada uno con sus propias políticas. También podemos entregarlos a una autoridad cuando la ley lo exija.</p>

      <h2>Tus derechos</h2>
      <p>Puedes pedir acceder a tus datos, corregirlos, cancelarlos u oponerte a su uso (derechos ARCO), según la Ley N.° 29733, Ley de Protección de Datos Personales, y su reglamento. Escríbenos a <a className="kv-link" href={`mailto:${empresa.correoPrivacidad}`}>{empresa.correoPrivacidad}</a> indicando tu pedido y un documento que te identifique. Si no quedas conforme con la respuesta, puedes acudir a la Autoridad Nacional de Protección de Datos Personales.</p>

      <h2>Seguridad</h2>
      <p>Usamos conexión cifrada (HTTPS) y guardamos las hojas de reclamación fuera de la parte pública del servidor, con acceso solo para el equipo de Kalivur.</p>

      <h2>Cambios</h2>
      <p>Si cambiamos esta política, publicaremos la nueva versión en esta misma página con su fecha de actualización.</p>
    </div></section>
  </>;
}
