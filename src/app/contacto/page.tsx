import { JsonLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { ContactRegistration } from "@/components/contact-registration";
import { contacts, whatsapp } from "@/content/kalivur";

export const metadata: Metadata = pageMetadata({ path: "/contacto", title: "Contacto", description: "Escríbenos por WhatsApp para cotizar tu página web, la gestión de tus redes sociales, Luri o Kali. Te respondemos personalmente." });

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function ContactPage() {
  return <>
    <JsonLd data={breadcrumbJsonLd([{ name: "Contacto", path: "/contacto" }])} />
    <section className="kv-page-hero"><div className="kv-wrap">
      <p className="kv-eyebrow">Contacto</p>
      <h1>Conversemos sobre tu negocio</h1>
      <p className="kv-hero-lead">Escríbenos por WhatsApp. Te respondemos y vemos contigo el siguiente paso.</p>
    </div></section>
    <section className="kv-section"><div className="kv-wrap">
      <div className="kv-two">
        <article className="kv-panel kv-panel-dark">
          <h2>Páginas web, redes y campañas</h2>
          <p>Para cotizar tu web, la gestión de tus redes sociales o una campaña, escribe a Kalivur Marketing Pro.</p>
          <p style={{ color: "#fff", fontWeight: 700, fontSize: "1.2rem" }}>{contacts.marketingPro.phone}</p>
          <a className="kv-btn kv-btn-primary" href={whatsapp("Hola, quiero cotizar una página web para mi negocio.")} {...ext}><MessageCircle size={18} aria-hidden="true" />Escribir a Marketing Pro</a>
        </article>
        <article className="kv-panel">
          <h2>Luri, Kali y Kalivur</h2>
          <p>Para conocer a Luri o a Kali, o para otras consultas sobre la empresa. Es el mismo WhatsApp de Kalivur.</p>
          <p style={{ color: "var(--kv-ink)", fontWeight: 700, fontSize: "1.2rem" }}>{contacts.kalivur.phone}</p>
          <a className="kv-btn kv-btn-dark" href={whatsapp("Hola, quiero consultar por los servicios de Kalivur.", contacts.kalivur.number)} {...ext}><MessageCircle size={18} aria-hidden="true" />Escribir a Kalivur</a>
        </article>
      </div>
      <p className="kv-contact-mail">También puedes escribir a <a className="kv-link" href="mailto:kalivur.site@kalivur.com">kalivur.site@kalivur.com</a>.</p>
      <ContactRegistration />
    </div></section>
  </>;
}
