import type { Metadata } from "next";
import { BellRing, MessageCircle, Check } from "lucide-react";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { contacts, whatsapp } from "@/content/kalivur";
import { JsonLd } from "@/components/seo/json-ld";
import { kaliJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ image: "kali",
  path: "/kali",
  title: "Kali, tu agenda y recordatorios por WhatsApp",
  description: "Kali es tu agenda y recordatorios por WhatsApp: le cuentas tus pendientes y eventos, y te avisa a tiempo en el chat que ya revisas todo el día.",
});

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const empezar = whatsapp("Hola, quiero usar Kali, mi agenda y recordatorios por WhatsApp.", contacts.kali.number);

export default function KaliPage() {
  return <>
    <JsonLd data={breadcrumbJsonLd([{ name: "Kali", path: "/kali" }])} />
    <JsonLd data={kaliJsonLd()} />
    <section className="kv-hero">
      <div className="kv-wrap kv-hero-grid">
        <div>
          <p className="kv-hero-kicker">Nuevo en Kalivur</p>
          <h1>Kali, tu agenda y recordatorios por WhatsApp</h1>
          <p className="kv-hero-lead">¿Anotas pendientes y luego no revisas la agenda? Cuéntale a Kali qué tienes y cuándo, y te lo recuerda por WhatsApp: el chat que sí miras todo el día.</p>
          <div className="kv-hero-actions">
            <a className="kv-btn kv-btn-primary" href={empezar} {...ext}><MessageCircle size={18} aria-hidden="true" />Quiero usar Kali</a>
          </div>
        </div>
        {/* Ícono provisional: el personaje de Kali todavía no existe. */}
        <div className="kv-kali-hero" aria-hidden="true"><span className="kv-kali-mark kv-kali-mark-xl"><BellRing size={84} /></span></div>
      </div>
    </section>
    <section className="kv-section"><div className="kv-wrap">
      <div className="kv-head"><h2>Lo que hace Kali por ti</h2><p>Pensada para quienes tienen poco tiempo y viven a punta de notificaciones: profesionales, emprendedores, mamás y papás.</p></div>
      <ul className="kv-values kv-values-4">
        <li><h3>Anota en segundos</h3><p>Escríbele como te salga: «el jueves a las 4 tengo reunión» o «mañana pagar la luz». Kali lo guarda en tu agenda.</p></li>
        <li><h3>Te avisa a tiempo</h3><p>Los recordatorios llegan por WhatsApp, donde no se pierden entre otras notificaciones.</p></li>
        <li><h3>Solo tu agenda</h3><p>Kali se dedica a tus eventos y recordatorios. Cordial y clara, sin rodeos.</p></li>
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
