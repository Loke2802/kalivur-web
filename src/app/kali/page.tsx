import type { Metadata } from "next";
import { BellRing, MessageCircle, Check } from "lucide-react";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { contacts, whatsapp } from "@/content/kalivur";
import { JsonLd } from "@/components/seo/json-ld";
import { kaliJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/kali",
  title: "Kali, tu secretaria con IA en WhatsApp",
  description: "Kali es la secretaria con inteligencia artificial de Kalivur: organiza tu día con recordatorios por WhatsApp, en una conversación cordial y cercana.",
});

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const empezar = whatsapp("Hola, quiero usar Kali, la secretaria por WhatsApp.", contacts.kali.number);

export default function KaliPage() {
  return <>
    <JsonLd data={breadcrumbJsonLd([{ name: "Kali", path: "/kali" }])} />
    <JsonLd data={kaliJsonLd()} />
    <section className="kv-hero">
      <div className="kv-wrap kv-hero-grid">
        <div>
          <p className="kv-hero-kicker">Nuevo en Kalivur</p>
          <h1>Kali, tu secretaria en WhatsApp</h1>
          <p className="kv-hero-lead">Kali te ayuda a organizar tu día con recordatorios por WhatsApp. Le escribes como a una persona y ella se encarga de avisarte a tiempo.</p>
          <div className="kv-hero-actions">
            <a className="kv-btn kv-btn-primary" href={empezar} {...ext}><MessageCircle size={18} aria-hidden="true" />Quiero usar Kali</a>
          </div>
        </div>
        {/* Ícono provisional: el personaje de Kali todavía no existe. */}
        <div className="kv-kali-hero" aria-hidden="true"><span className="kv-kali-mark kv-kali-mark-xl"><BellRing size={84} /></span></div>
      </div>
    </section>
    <section className="kv-section"><div className="kv-wrap">
      <div className="kv-head"><h2>Lo que hace Kali por ti</h2><p>Pensada para quienes tienen poco tiempo y muchas cosas que recordar.</p></div>
      <ul className="kv-values">
        <li><h3>Recordatorios por WhatsApp</h3><p>Le dices qué y cuándo, y Kali te lo recuerda en el mismo chat que ya usas todos los días.</p></li>
        <li><h3>Cordial y cercana</h3><p>Conversa con respeto y claridad, sin mensajes complicados.</p></li>
        <li><h3>Sin publicidad</h3><p>Kali no te escribe para venderte nada por su cuenta: te habla para lo que tú le pediste.</p></li>
      </ul>
    </div></section>
    <section className="kv-cta"><div className="kv-wrap kv-cta-row">
      <div><h2>Empieza a usar Kali</h2><p>Escríbenos por WhatsApp y te contamos cómo activarla.</p></div>
      <div className="kv-cta-actions">
        <a className="kv-btn kv-btn-primary" href={empezar} {...ext}><Check size={18} aria-hidden="true" />Quiero usar Kali</a>
        {contacts.kali.ownNumber && <small>{contacts.kali.phone}</small>}
      </div>
    </div></section>
  </>;
}
