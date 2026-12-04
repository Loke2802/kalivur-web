"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight, BarChart3, Bot, Check, ChevronDown, Globe2,
  Megaphone, Menu, MessageCircle, MousePointerClick,
  PenTool, Search, ShieldCheck, Smartphone, Sparkles, X,
} from "lucide-react";
import { useEffect, useState } from "react";
import styles from "./site-landing.module.css";

const brandName = "Kalivur Marketing Pro";
const whatsappNumber = "51912896722";
const whatsappFor = (subject: string) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hola, vi Kalivur Marketing Pro y quiero consultar sobre ${subject}.`)}`;
const whatsapp = whatsappFor("los servicios para mi negocio");

const nav = [
  ["Servicios", "#servicios"], ["Proyectos", "#portafolio"],
  ["Proceso", "#proceso"], ["Propuesta", "#precio"], ["Preguntas", "#faq"],
] as const;

const services = [
  { icon: PenTool, title: "Redes y contenido", text: "Planificamos tu comunicación, diseñamos publicaciones y organizamos un calendario que puedas revisar antes de publicar.", subject: "gestión de redes sociales" },
  { icon: Globe2, title: "Páginas web", text: "Landing pages, webs corporativas y catálogos que presentan tu oferta con claridad y facilitan las consultas por WhatsApp.", subject: "una página web" },
  { icon: Megaphone, title: "Campañas digitales", text: "Definimos el objetivo, preparamos anuncios y configuramos campañas en Meta con seguimiento de las métricas acordadas.", subject: "campañas de publicidad" },
  { icon: Bot, title: "IA y automatización", text: "Evaluamos tareas repetitivas y oportunidades de atención con IA. Definimos qué automatizar y cómo integrar soluciones como Luri.", subject: "inteligencia artificial y Luri" },
];

const benefits = [
  [PenTool, "Identidad coherente"], [Smartphone, "Diseño para celular"],
  [MessageCircle, "Contacto por WhatsApp"], [MousePointerClick, "Objetivos definidos"],
  [Search, "SEO básico en tu web"], [BarChart3, "Métricas para decidir"],
  [ShieldCheck, "Revisión y aprobación"], [Bot, "IA con un propósito"],
] as const;

const faqs = [
  ["¿Puedo contratar solo un servicio?", "Sí. Puedes empezar con una landing, la gestión de redes o una campaña. Primero definimos qué necesitas y luego te presentamos un alcance concreto."],
  ["¿Qué incluye la gestión de redes?", "Acordamos canales, frecuencia, formatos y responsabilidades. El plan puede incluir calendario, diseño, textos y programación. La atención de mensajes se define por separado."],
  ["¿Quién entrega las fotos y la información?", "Tu negocio aporta la información, las fotos y los materiales de base. Nosotros los organizamos y adaptamos al contenido acordado. Una sesión de fotos o una producción adicional requiere su propio alcance."],
  ["¿La inversión en anuncios está incluida?", "La inversión que se paga a Meta se define por separado de la gestión. Acordamos el presupuesto, el objetivo y las piezas antes de activar una campaña."],
  ["¿Cuánto demora una página web?", "Una landing suele estar lista entre 7 y 15 días hábiles, según el alcance y la entrega de contenidos. El plazo definitivo queda indicado en la propuesta."],
  ["¿El dominio y el hosting están incluidos?", "Se detallan por separado en la propuesta. Puedes usar tu dominio actual y, si necesitas uno nuevo, te ayudamos a registrarlo a tu nombre."],
  ["¿Puedo revisar el contenido antes de publicarlo?", "Sí. Trabajamos con una etapa de revisión y aprobación. Así puedes comprobar textos, diseños y datos comerciales antes de su publicación."],
  ["¿Qué puede hacer la IA en mi negocio?", "Depende de tus procesos y de las herramientas que ya utilizas. Evaluamos tareas como responder consultas frecuentes o conectar formularios con seguimientos. Las funciones e integraciones se confirman en la propuesta."],
  ["¿Garantizan ventas o seguidores?", "No garantizamos cifras de ventas ni seguidores. Definimos objetivos y medimos el trabajo; los resultados también dependen de tu oferta, el presupuesto y la atención comercial."],
] as const;

function Brand({ priority = false }: { priority?: boolean }) {
  return <span className={styles.brand}>
    <Image src="/brand/kalivur-isotipo.png" alt="" width={42} height={44} priority={priority}/>
    <span className={styles.brandWords}><strong>Kalivur</strong><small>Marketing Pro</small></span>
  </span>;
}

function MarketingMockup() {
  return <div className={styles.mockupStage} aria-hidden="true">
    <div className={styles.orbOne}/><div className={styles.orbTwo}/>
    <div className={styles.laptop}>
      <div className={styles.laptopTop}><span/><span/><span/><i/></div>
      <div className={styles.laptopScreen}>
        <div className={styles.miniNav}><b>K.</b><i/><i/><span className={styles.miniCta}>Hablemos</span></div>
        <div className={styles.miniHero}>
          <small>MARKETING + TECNOLOGÍA</small>
          <strong>Una marca clara.<br/><em>Una estrategia conectada.</em></strong>
          <span>Redes, web y campañas con un mismo propósito.</span>
          <span className={styles.miniAction}>Conoce los servicios <ArrowRight size={11}/></span>
        </div>
        <div className={styles.miniCards}><i/><i/><i/></div>
      </div>
      <div className={styles.laptopBase}/>
    </div>
    <div className={styles.phone}><div className={styles.phoneSpeaker}/><div className={styles.phoneScreen}>
      <b>K.</b><small>TU MARCA,<br/>BIEN CONECTADA.</small><i/><i/><i/>
    </div></div>
    <div className={styles.floatBadge}><Sparkles size={18}/><span><b>Estrategia + creatividad + IA</b><small>al servicio de tu negocio</small></span></div>
  </div>;
}

function ProjectVisual({ variant }: { variant: "kalivur" | "healthy" }) {
  return <div className={`${styles.projectVisual} ${styles[variant]}`} aria-hidden="true">
    <div className={styles.projectBrowser}><span/><span/><span/><i/></div>
    <small>{variant === "healthy" ? "HALCON HEALTHY" : "KALIVUR MARKETING PRO"}</small>
    <strong>{variant === "healthy" ? <>Una identidad que<br/>conecta con su web.</> : <>Marketing y tecnología<br/>con una misma dirección.</>}</strong>
    <b/><span className={styles.visualNote}>Composición ilustrativa · No es una captura del sitio</span>
  </div>;
}

export function SiteLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [octoberOffer, setOctoberOffer] = useState(false);

  useEffect(() => {
    // La promoción deja de mostrarse al finalizar octubre en Perú.
    const parts = new Intl.DateTimeFormat("en", { timeZone: "America/Lima", year: "numeric", month: "2-digit" }).formatToParts(new Date());
    setOctoberOffer(parts.some(p => p.type === "year" && p.value === "2026") && parts.some(p => p.type === "month" && p.value === "10"));
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return <div className={styles.siteShell}>
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/site" aria-label={`${brandName}, inicio`}><Brand priority/></Link>
        <nav className={styles.desktopNav} aria-label={`Navegación de ${brandName}`}>
          {nav.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
        </nav>
        <a className={`${styles.button} ${styles.headerCta}`} href={whatsapp} target="_blank" rel="noopener noreferrer">Hablemos <ArrowRight size={16}/></a>
        <button className={styles.menuButton} onClick={() => setMenuOpen(v => !v)} aria-expanded={menuOpen} aria-controls="kmp-menu" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}>{menuOpen ? <X/> : <Menu/>}</button>
      </div>
      {menuOpen && <nav id="kmp-menu" className={styles.mobileNav} aria-label="Navegación móvil">
        {nav.map(([label, href]) => <a href={href} onClick={() => setMenuOpen(false)} key={href}>{label}</a>)}
        <a className={styles.button} href={whatsapp} target="_blank" rel="noopener noreferrer">Hablemos por WhatsApp <ArrowRight size={16}/></a>
      </nav>}
    </header>

    <div>
      <section className={styles.hero} id="inicio">
        <div className={`${styles.container} ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><span/> Marketing y tecnología para tu negocio</p>
            <h1>Tu marca tiene potencial. <em>Conectemos las piezas.</em></h1>
            <p className={styles.lead}>Redes sociales, páginas web, campañas e inteligencia artificial. Una estrategia clara para comunicar mejor, generar consultas y acompañar tu trabajo comercial.</p>
            <div className={styles.actions}>
              <a className={styles.button} href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/> Hablemos de tu negocio</a>
              <a className={styles.secondaryButton} href="#servicios">Explorar servicios <ArrowRight size={17}/></a>
            </div>
            <div className={styles.quickBenefits}>{["Estrategia", "Contenido", "Diseño web", "IA aplicada"].map(x => <span key={x}><Check size={13}/>{x}</span>)}</div>
          </div>
          <MarketingMockup/>
        </div>
      </section>

      <section className={styles.problem}>
        <div className={`${styles.container} ${styles.problemGrid}`}>
          <div><p className={styles.eyebrow}><span/> Una mirada al negocio completo</p><h2>Publicar es un paso. <em>Conectar todo es la estrategia.</em></h2></div>
          <div className={styles.problemList}>{[
            ["01", "Una marca que se reconoce", "El mismo criterio visual y mensaje en cada canal."],
            ["02", "Contenido con una intención", "Cada pieza responde a un objetivo y a un público."],
            ["03", "Un lugar para convertir el interés", "Una web clara que facilita el siguiente paso."],
            ["04", "Atención que da continuidad", "Un camino definido desde la consulta hasta el seguimiento."],
          ].map(([n,t,d]) => <article key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div><Check size={18}/></article>)}</div>
        </div>
        <div className={`${styles.container} ${styles.problemClose}`}><Sparkles size={20}/><p><b>Kalivur Site ahora es Kalivur Marketing Pro.</b> Ampliamos nuestra propuesta para conectar tu presencia digital.</p></div>
      </section>

      <section className={styles.section} id="servicios">
        <div className={styles.container}>
          <div className={styles.sectionHeading}><div><p className={styles.eyebrow}><span/> Lo que hacemos</p><h2>Cuatro áreas. <em>Un mismo objetivo.</em></h2></div><p>Que tu negocio comunique con claridad y tenga un camino definido para atraer y atender consultas.</p></div>
          <div className={styles.serviceGrid}>{services.map(({icon:Icon,title,text,subject},i)=><article className={styles.serviceCard} key={title}><span className={styles.cardNumber}>0{i+1}</span><div className={styles.iconBox}><Icon size={23}/></div><h3>{title}</h3><p>{text}</p><a href={whatsappFor(subject)} target="_blank" rel="noopener noreferrer" aria-label={`Consultar sobre ${title}`}>Conversemos <ArrowRight size={16}/></a></article>)}</div>
        </div>
      </section>

      <section className={styles.benefits}>
        <div className={`${styles.container} ${styles.benefitsGrid}`}>
          <div className={styles.benefitsIntro}><p className={styles.eyebrow}><span/> Nuestro criterio de trabajo</p><h2>Primero el negocio. <em>Después las herramientas.</em></h2><p>No todas las marcas necesitan lo mismo. Definimos prioridades, acordamos entregables y usamos la tecnología donde aporta valor.</p><div className={styles.codeBadge}><Sparkles size={19}/><span>Estrategia + Diseño + Tecnología</span></div></div>
          <div className={styles.benefitList}>{benefits.map(([Icon,label],i)=><div key={label}><span>0{i+1}</span><Icon size={20}/><b>{label}</b><Check size={17}/></div>)}</div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.portfolio}`} id="portafolio">
        <div className={styles.container}>
          <div className={styles.sectionHeading}><div><p className={styles.eyebrow}><span/> Proyectos y experiencia</p><h2>Del concepto <em>a la presencia digital.</em></h2></div><p>Identidad y presencia web con una dirección visual coherente. Conoce dos proyectos que forman parte de nuestra experiencia.</p></div>
          <div className={styles.projectGrid}>
            <article className={styles.projectCard}><ProjectVisual variant="healthy"/><div className={styles.projectMeta}><div><span>Branding + web</span><h3>Halcon Healthy</h3><p>Identidad de marca y desarrollo de su presencia web.</p></div></div></article>
            <article className={styles.projectCard}><ProjectVisual variant="kalivur"/><div className={styles.projectMeta}><div><span>Proyecto propio</span><h3>Kalivur Marketing Pro</h3><p>Evolución de una unidad web a una propuesta integral.</p></div><Link href="/" aria-label="Conocer Kalivur"><ArrowRight/></Link></div></article>
          </div>
        </div>
      </section>

      <section className={styles.process} id="proceso">
        <div className={styles.container}>
          <div className={styles.processHeader}><div><p className={styles.eyebrow}><span/> Un proceso simple y claro</p><h2>Sabes qué haremos. <em>Y qué viene después.</em></h2></div><p>Comunicación directa, un alcance definido y revisión antes de publicar.</p></div>
          <div className={styles.processLine}>{[
            ["Escuchamos", "Conocemos tu negocio, tu público y tus prioridades."],
            ["Definimos", "Acordamos servicios, entregables, tiempos y presupuesto."],
            ["Creamos", "Preparamos los textos, diseños y activos del proyecto."],
            ["Revisamos", "Validas el contenido y los ajustes antes de publicar."],
            ["Activamos", "Publicamos y revisamos las métricas según el servicio."],
          ].map(([title,text],i)=><article key={title}><span>{String(i+1).padStart(2,"0")}</span><div className={styles.processDot}/><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>

      <section className={styles.price} id="precio">
        <div className={styles.container}>
          <div className={styles.priceCard}><div className={styles.priceGlow}/><div><p className={styles.eyebrow}><span/> Un punto de partida concreto</p><h2>Tu landing page <em>desde S/{octoberOffer ? "250" : "350"}</em></h2><p>{octoberOffer ? "Promoción válida hasta el 31 de octubre de 2026. Precio regular desde S/350. " : "Una página enfocada en presentar tu oferta y facilitar el contacto. "}Dominio y hosting se cotizan por separado. El alcance final queda detallado en tu propuesta.</p></div><div className={styles.priceAction}><span>¿Necesitas una solución más amplia?</span><a className={styles.lightButton} href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/> Solicitar propuesta</a><small>Redes, web y campañas según tus objetivos.</small></div></div>
        </div>
      </section>

      <section className={styles.about}>
        <div className={`${styles.container} ${styles.aboutGrid}`}><div className={styles.aboutMark}><Image src="/brand/kalivur-isotipo.png" alt="Isotipo de Kalivur" width={150} height={156}/><i>MARKETING PRO</i></div><div><p className={styles.eyebrow}><span/> Somos parte de Kalivur</p><h2>Visión comercial. <em>Mentalidad tecnológica.</em></h2><p>Kalivur Marketing Pro nace de la evolución de Kalivur Site. Conectamos diseño web, comunicación, publicidad e inteligencia artificial para acompañar las necesidades reales de cada negocio.</p><div className={styles.aboutTags}><span>Diseño estratégico</span><span>Comunicación clara</span><span>IA aplicada</span></div><Link className={styles.aboutLink} href="/nosotros">Conoce Kalivur <ArrowRight size={16}/></Link></div></div>
      </section>

      <section className={styles.faq} id="faq">
        <div className={`${styles.container} ${styles.faqGrid}`}><div className={styles.faqIntro}><p className={styles.eyebrow}><span/> Preguntas frecuentes</p><h2>Todo claro antes de <em>empezar.</em></h2><p>El alcance, las responsabilidades y el presupuesto se acuerdan antes de iniciar.</p><a href={whatsapp} target="_blank" rel="noopener noreferrer">Hablar con nosotros <ArrowRight size={16}/></a></div><div className={styles.accordion}>{faqs.map(([q,a],i)=><div className={styles.faqItem} key={q}><button id={`kmp-question-${i}`} onClick={()=>setOpenFaq(openFaq===i?null:i)} aria-expanded={openFaq===i} aria-controls={`kmp-answer-${i}`}><span>{q}</span><ChevronDown className={openFaq===i?styles.rotate:""} size={19}/></button><div id={`kmp-answer-${i}`} role="region" aria-labelledby={`kmp-question-${i}`} hidden={openFaq!==i}><p>{a}</p></div></div>)}</div></div>
      </section>

      <section className={styles.finalCta} id="contacto">
        <div className={styles.ctaGrid}/><div className={styles.container}><div className={styles.ctaInner}><p className={styles.eyebrow}><span/> Demos el siguiente paso</p><h2>Cuéntanos de tu negocio. <em>Definamos por dónde empezar.</em></h2><p>Una conversación para entender lo que necesitas y preparar una propuesta con un alcance claro.</p><a className={styles.lightButton} href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={19}/> Contactar a Kalivur Marketing Pro</a><div className={styles.contactData}><a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer">+51 912 896 722</a><a href="mailto:kalivur.site@kalivur.com">kalivur.site@kalivur.com</a></div></div></div>
      </section>
    </div>

    <footer className={styles.footer}><div className={styles.container}><div className={styles.footerGrid}><div><Brand/><p>Estrategia, creatividad y tecnología para conectar la presencia digital de tu negocio.</p></div><div><b>Explora</b><a href="#servicios">Servicios</a><a href="#portafolio">Proyectos</a><a href="#proceso">Cómo trabajamos</a><Link href="/">Kalivur</Link></div><div><b>Contacto</b><a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer">+51 912 896 722</a><a href="mailto:kalivur.site@kalivur.com">kalivur.site@kalivur.com</a></div></div><div className={styles.footerBottom}><span>Kalivur Marketing Pro, parte de Kalivur.</span><span>© {new Date().getFullYear()} Kalivur</span></div></div></footer>
  </div>;
}
