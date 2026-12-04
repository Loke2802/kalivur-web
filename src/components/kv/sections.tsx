import Image from "next/image";
import Link from "next/link";
import { Check, MessageCircle, Plus, BadgeCheck, MapPin, Eye } from "lucide-react";
import { ctaQuote, contacts, otherServices, projects, steps, webService, whatsapp, type Project } from "@/content/kalivur";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function Showcase({ project, captionPrefix = "Proyecto real:" }: { project: Project; captionPrefix?: string }) {
  if (!project.images) return null;
  return <div className="kv-showcase">
    <div className="kv-browser">
      <div className="kv-browser-bar" aria-hidden="true"><i /><i /><i /><span>{project.domain}</span></div>
      <Image src={project.images.desktop} alt={`Página de inicio de ${project.domain} en escritorio`} width={1200} height={717} priority />
    </div>
    <div className="kv-phone"><Image src={project.images.mobile} alt={`${project.domain} en celular`} width={480} height={1039} /></div>
    <p className="kv-showcase-caption">{captionPrefix} <a href={project.url} {...ext}>{project.domain}</a></p>
  </div>;
}

export function Facts() {
  return <section className="kv-facts" aria-label="Lo que puedes esperar">
    <div className="kv-wrap"><ul>
      <li><BadgeCheck size={22} aria-hidden="true" /><span><strong>Landing desde S/250</strong>Precio claro desde el inicio. Dominio y hosting van aparte.</span></li>
      <li><Eye size={22} aria-hidden="true" /><span><strong>Revisas antes de publicar</strong>Ves tu web en un enlace de prueba y pides los ajustes.</span></li>
      <li><MapPin size={22} aria-hidden="true" /><span><strong>Desde Lima, para todo el Perú</strong>Trabajamos por WhatsApp con negocios de cualquier ciudad.</span></li>
    </ul></div>
  </section>;
}

export function Services() {
  return <section className="kv-section" id="servicios">
    <div className="kv-wrap">
      <div className="kv-head">
        <h2>Lo que hacemos por tu negocio</h2>
        <p>Empezamos por lo que más te hace falta. Puedes contratar solo la web o sumar redes y campañas cuando lo necesites.</p>
      </div>
      <div className="kv-services">
        <article className="kv-service-main" id={webService.id}>
          <h3>{webService.title}</h3>
          <p>{webService.summary}</p>
          <ul className="kv-checks">{webService.items.map(i => <li key={i}><Check size={18} aria-hidden="true" />{i}</li>)}</ul>
          <a className="kv-btn kv-btn-primary" href={whatsapp(webService.message)} {...ext}><MessageCircle size={18} aria-hidden="true" />Cotizar mi página web</a>
        </article>
        <div className="kv-service-list">
          {otherServices.map(s => <article className="kv-service-item" key={s.id} id={s.id}>
            <h3>{s.title}</h3>
            <p>{s.summary}</p>
            <ul className="kv-tags">{s.items.map(i => <li key={i}>{i}</li>)}</ul>
            <a className="kv-link" href={whatsapp(s.message)} {...ext}>{s.cta}</a>
          </article>)}
        </div>
      </div>
    </div>
  </section>;
}

export function Projects() {
  const featured = projects.filter(p => p.images);
  const rest = projects.filter(p => !p.images);
  return <section className="kv-section kv-section-dark" id="proyectos">
    <div className="kv-wrap">
      <div className="kv-head">
        <h2>Proyectos publicados</h2>
        <p>Webs de clientes que ya trabajan con su propio dominio. Entra y revísalas tú mismo.</p>
      </div>
      {featured.map((p, i) => <article className={`kv-project${i % 2 ? " kv-project-alt" : ""}`} key={p.domain}>
        <div className="kv-project-media">
          <div className="kv-browser">
            <div className="kv-browser-bar" aria-hidden="true"><i /><i /><i /><span>{p.domain}</span></div>
            <Image src={p.images!.desktop} alt={`Web de ${p.name} en escritorio`} width={1200} height={717} />
          </div>
          <div className="kv-phone"><Image src={p.images!.mobile} alt={`Web de ${p.name} en celular`} width={480} height={1039} /></div>
        </div>
        <div>
          <p className="kv-project-sector">{p.sector}</p>
          <h3>{p.name}</h3>
          <p>{p.summary}</p>
          <ul className="kv-pills">{p.highlights.map(h => <li key={h}>{h}</li>)}</ul>
          <a className="kv-link" href={p.url} {...ext}>Visitar {p.domain}</a>
        </div>
      </article>)}
      {rest.map(p => <article className="kv-project-more" key={p.domain}>
        <div>
          <p className="kv-project-sector">{p.sector}</p>
          <h3>{p.name}</h3>
          <p>{p.summary}</p>
        </div>
        <a className="kv-link" href={p.url} {...ext}>Visitar {p.domain}</a>
      </article>)}
    </div>
  </section>;
}

export function Steps() {
  return <section className="kv-section kv-section-ice" id="proceso">
    <div className="kv-wrap">
      <div className="kv-head">
        <h2>Así trabajamos</h2>
        <p>Cinco pasos, con fechas y alcance acordados antes de empezar.</p>
      </div>
      <ol className="kv-steps">{steps.map(s => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
    </div>
  </section>;
}

export function Price() {
  return <section className="kv-section" id="precio">
    <div className="kv-wrap">
      <div className="kv-price">
        <div className="kv-price-main">
          <p>Tu landing page</p>
          <p className="kv-price-amount">desde S/250</p>
          <p>Una página enfocada en tu oferta, hecha para el celular y conectada a tu WhatsApp.</p>
          <a className="kv-btn kv-btn-dark" href={whatsapp("Hola, quiero cotizar una landing page para mi negocio.")} {...ext}><MessageCircle size={18} aria-hidden="true" />Cotizar mi landing</a>
        </div>
        <div className="kv-price-detail">
          <h3>Qué tienes que saber</h3>
          <ul>
            <li><Check size={18} aria-hidden="true" />El alcance, el precio y el plazo quedan en una propuesta escrita.</li>
            <li><Check size={18} aria-hidden="true" />Revisas la web en un enlace de prueba antes de publicarla.</li>
            <li><Check size={18} aria-hidden="true" />Webs corporativas, catálogos y tiendas se cotizan según lo que necesites.</li>
          </ul>
          <p className="kv-price-note">El dominio y el hosting se cotizan por separado. Puedes usar tu dominio actual o te ayudamos a registrar uno a tu nombre.</p>
        </div>
      </div>
    </div>
  </section>;
}

export function LuriBlock() {
  return <section className="kv-section kv-section-dark" id="luri">
    <div className="kv-wrap kv-luri">
      <Image src="/brand/luri-character.webp" alt="Luri, la asistente digital de Kalivur" width={600} height={663} />
      <div>
        <h2>Luri, la asistente digital de Kalivur</h2>
        <p>Luri usa la información de tu negocio para orientar a tus clientes, ordenar sus consultas y avisarte cuando alguien necesita hablar con una persona.</p>
        <div className="kv-luri-actions">
          <Link className="kv-btn kv-btn-primary" href="/luri">Conocer a Luri</Link>
          <a className="kv-btn kv-btn-ghost" href={whatsapp("Hola, quiero información sobre Luri.", contacts.kalivur.number)} {...ext}>Preguntar por Luri</a>
        </div>
      </div>
    </div>
  </section>;
}

export function Faq({ items }: { items: readonly (readonly [string, string])[] }) {
  return <section className="kv-section kv-section-ice" id="preguntas">
    <div className="kv-wrap kv-faq">
      <div className="kv-head">
        <h2>Preguntas frecuentes</h2>
        <p>Si tu duda no está aquí, escríbenos por WhatsApp y te respondemos.</p>
      </div>
      <div>{items.map(([q, a]) => <details key={q}><summary>{q}<Plus size={20} aria-hidden="true" /></summary><p>{a}</p></details>)}</div>
    </div>
  </section>;
}

export function FinalCta({ title = "Cuéntanos de tu negocio", text = "En una conversación por WhatsApp vemos qué necesitas y te enviamos una propuesta con alcance, precio y plazo." }: { title?: string; text?: string }) {
  return <section className="kv-cta">
    <div className="kv-wrap kv-cta-row">
      <div><h2>{title}</h2><p>{text}</p></div>
      <div className="kv-cta-actions">
        <a className="kv-btn kv-btn-primary" href={ctaQuote} {...ext}><MessageCircle size={18} aria-hidden="true" />Cotizar por WhatsApp</a>
        <small>{contacts.marketingPro.phone}</small>
      </div>
    </div>
  </section>;
}
