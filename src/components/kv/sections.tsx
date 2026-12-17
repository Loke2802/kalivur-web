import Image from "next/image";
import Link from "next/link";
import { Check, MessageCircle, Plus, BadgeCheck, MapPin, Eye, BellRing } from "lucide-react";
import { ctaQuote, contacts, otherServices, projects, steps, webService, whatsapp, type Project } from "@/content/kalivur";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function Showcase({ project, captionPrefix = "Proyecto real:" }: { project: Project; captionPrefix?: string }) {
  return <div className="kv-showcase">
    <div className="kv-browser">
      <div className="kv-browser-bar" aria-hidden="true"><i /><i /><i /><span>{project.domain}</span></div>
      <Image src={project.images.desktop} alt={`Página de inicio de ${project.domain} en escritorio`} width={1200} height={717} priority />
    </div>
    <div className="kv-phone"><Image src={project.images.mobile} alt={`${project.domain} en celular`} width={480} height={1039} /></div>
    {project.url && <p className="kv-showcase-caption">{captionPrefix} <a href={project.url} {...ext}>{project.domain}</a></p>}
  </div>;
}

/** Las áreas de Kalivur: Marketing Pro, Luri y Kali. */
export function Divisions() {
  return <section className="kv-section kv-section-ice" id="areas">
    <div className="kv-wrap">
      <div className="kv-head">
        <h2>Todo lo que hacemos en Kalivur</h2>
        <p>Una empresa que reúne el marketing digital y la inteligencia artificial para acompañar a negocios y personas.</p>
      </div>
      <div className="kv-divisions">
        <article className="kv-division">
          <Image className="kv-division-logo" src="/brand/kalivur-marketing-pro-logo.png" alt="Kalivur Marketing Pro" width={600} height={172} />
          <p>Diseñamos tu página web, ordenamos tus redes y preparamos tus campañas para que más clientes te encuentren y te escriban por WhatsApp.</p>
          <ul className="kv-checks">
            <li><Check size={18} aria-hidden="true" />Landing pages enfocadas en vender</li>
            <li><Check size={18} aria-hidden="true" />Webs corporativas y catálogos</li>
            <li><Check size={18} aria-hidden="true" />Redes sociales y campañas en Meta</li>
          </ul>
          <div className="kv-division-actions">
            <Link className="kv-btn kv-btn-primary" href="/marketing-pro">Ver servicios</Link>
            <a className="kv-link" href={ctaQuote} {...ext}>WhatsApp {contacts.marketingPro.phone}</a>
          </div>
        </article>
        <article className="kv-division kv-division-luri">
          <div className="kv-division-luri-head">
            <Image src="/brand/luri-character.webp" alt="" width={600} height={663} />
            <h3>Luri</h3>
          </div>
          <p>La asistente digital de Kalivur. Usa la información de tu negocio para orientar a tus clientes, ordenar sus consultas y avisarte cuando alguien necesita hablar con una persona.</p>
          <ul className="kv-checks">
            <li><Check size={18} aria-hidden="true" />Atención más clara y ordenada</li>
            <li><Check size={18} aria-hidden="true" />Alcance acordado con cada negocio</li>
          </ul>
          <div className="kv-division-actions">
            <Link className="kv-btn kv-btn-dark" href="/luri">Conocer a Luri</Link>
            {contacts.luri.ownNumber && <a className="kv-link" href={whatsapp("Hola, quiero información sobre Luri.", contacts.luri.number)} {...ext}>WhatsApp {contacts.luri.phone}</a>}
          </div>
        </article>
        <article className="kv-division kv-division-kali">
          <span className="kv-division-badge">Nuevo</span>
          <div className="kv-division-luri-head">
            {/* Ícono provisional: el personaje de Kali todavía no existe. */}
            <span className="kv-kali-mark" aria-hidden="true"><BellRing size={28} /></span>
            <h3>Kali</h3>
          </div>
          <p>Tu agenda y recordatorios por WhatsApp. Le cuentas tus pendientes y eventos, y Kali te avisa a tiempo en el chat que ya revisas todo el día.</p>
          <ul className="kv-checks">
            <li><Check size={18} aria-hidden="true" />Agenda y recordatorios en WhatsApp</li>
            <li><Check size={18} aria-hidden="true" />Para quienes viven a punta de notificaciones</li>
          </ul>
          <div className="kv-division-actions">
            <Link className="kv-btn kv-btn-dark" href="/kali">Conocer a Kali</Link>
            <a className="kv-link" href={whatsapp("Hola, quiero usar Kali, mi agenda y recordatorios por WhatsApp.", contacts.kali.number)} {...ext}>Quiero usar Kali</a>
            {contacts.kali.ownNumber && <a className="kv-link" href={whatsapp("Hola, quiero información sobre Kali.", contacts.kali.number)} {...ext}>WhatsApp {contacts.kali.phone}</a>}
          </div>
        </article>
      </div>
    </div>
  </section>;
}

export function Facts() {
  return <section className="kv-facts" aria-label="Lo que puedes esperar">
    <div className="kv-wrap"><ul>
      <li><BadgeCheck size={22} aria-hidden="true" /><span><strong>Propuesta a tu medida</strong>Alcance, precio y plazo por escrito antes de empezar.</span></li>
      <li><Eye size={22} aria-hidden="true" /><span><strong>Revisas antes de publicar</strong>Ves tu web en un enlace de prueba y pides los ajustes.</span></li>
      <li><MapPin size={22} aria-hidden="true" /><span><strong>Trabajamos a distancia</strong>Por WhatsApp y videollamada, con negocios de cualquier ciudad y país de habla hispana.</span></li>
    </ul></div>
  </section>;
}

export function Services({ kicker, title = "Lo que hacemos por tu negocio", text = "Empezamos por lo que más te hace falta. Puedes contratar solo la web o sumar redes y campañas cuando lo necesites." }: { kicker?: string; title?: string; text?: string } = {}) {
  return <section className="kv-section" id="servicios">
    <div className="kv-wrap">
      <div className="kv-head">
        {kicker && <p className="kv-kicker">{kicker}</p>}
        <h2>{title}</h2>
        <p>{text}</p>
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

function ProjectMockup({ p }: { p: Project }) {
  return <div className="kv-project-media">
    <div className="kv-browser">
      <div className="kv-browser-bar" aria-hidden="true"><i /><i /><i /><span>{p.status === "pronto" ? "Próximamente" : p.domain}</span></div>
      <Image src={p.images.desktop} alt={`Web de ${p.name} en escritorio`} width={1200} height={717} />
    </div>
    <div className="kv-phone"><Image src={p.images.mobile} alt={`Web de ${p.name} en celular`} width={480} height={1039} /></div>
  </div>;
}

function ProjectLink({ p }: { p: Project }) {
  if (p.status === "pronto" || !p.url) return <span className="kv-soon">Próximamente en su propio dominio</span>;
  return <a className="kv-link" href={p.url} {...ext}>Visitar {p.domain}</a>;
}

/** Portafolio resumido: tarjetas con captura real de cada web. */
export function Projects() {
  return <section className="kv-section kv-section-dark" id="proyectos">
    <div className="kv-wrap">
      <div className="kv-head">
        <h2>Portafolio</h2>
        <p>Webs que hicimos para negocios reales. Entra y revísalas tú mismo.</p>
      </div>
      <ul className="kv-portfolio">
        {projects.map(p => <li key={p.slug} className="kv-card">
          <div className="kv-card-shot">
            <Image src={p.images.desktop} alt={`Página de inicio de ${p.name}`} width={1200} height={717} />
            {p.status === "pronto" && <span className="kv-card-badge">Próximamente</span>}
          </div>
          <div className="kv-card-body">
            <p className="kv-project-sector">{p.sector}</p>
            <h3>{p.name}</h3>
            <ProjectLink p={p} />
          </div>
        </li>)}
      </ul>
      <Link className="kv-btn kv-btn-primary kv-portfolio-cta" href="/proyectos">Ver el portafolio completo</Link>
    </div>
  </section>;
}

/** Portafolio completo, con escritorio y celular de cada proyecto. */
export function PortfolioFull() {
  return <section className="kv-section kv-section-dark">
    <div className="kv-wrap">
      {projects.map((p, i) => <article id={p.slug} className={`kv-project${i % 2 ? " kv-project-alt" : ""}`} key={p.slug}>
        <ProjectMockup p={p} />
        <div>
          <p className="kv-project-sector">{p.sector}</p>
          <h2 className="kv-project-title">{p.name}</h2>
          <p>{p.summary}</p>
          <ul className="kv-pills">{p.highlights.map(h => <li key={h}>{h}</li>)}</ul>
          <ProjectLink p={p} />
        </div>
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
  // Sin precios publicados (Angelo, 17/12/2026): cada proyecto se cotiza con una propuesta.
  return <section className="kv-section" id="propuesta">
    <div className="kv-wrap">
      <div className="kv-price">
        <div className="kv-price-main">
          <p>Tu proyecto</p>
          <p className="kv-price-amount">a tu medida</p>
          <p>Cuéntanos qué necesitas y te enviamos una propuesta con el alcance, el precio total y el plazo. Sin compromiso.</p>
          <a className="kv-btn kv-btn-dark" href={whatsapp("Hola, quiero una propuesta para mi negocio.")} {...ext}><MessageCircle size={18} aria-hidden="true" />Pedir mi propuesta</a>
        </div>
        <div className="kv-price-detail">
          <h3>Qué tienes que saber</h3>
          <ul>
            <li><Check size={18} aria-hidden="true" />El alcance, el precio y el plazo quedan en una propuesta escrita.</li>
            <li><Check size={18} aria-hidden="true" />Revisas la web en un enlace de prueba antes de publicarla.</li>
            <li><Check size={18} aria-hidden="true" />Landing pages, webs corporativas, catálogos y tiendas: el precio depende de lo que necesites.</li>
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
          <a className="kv-btn kv-btn-ghost" href={whatsapp("Hola, quiero información sobre Luri.", contacts.luri.number)} {...ext}>Preguntar por Luri</a>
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
