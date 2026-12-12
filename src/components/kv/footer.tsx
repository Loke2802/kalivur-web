import Image from "next/image";
import Link from "next/link";
import { contacts, whatsapp } from "@/content/kalivur";

export function KvFooter() {
  return <footer className="kv-footer">
    <div className="kv-wrap">
      <div className="kv-footer-grid">
        <div>
          <Image src="/brand/kalivur-logo-negativo.png" alt="Kalivur" width={600} height={141} />
          <p>Empresa de tecnología de Lima, Perú. Páginas web, redes y campañas con Kalivur Marketing Pro, e inteligencia artificial con Luri.</p>
        </div>
        <div>
          <h2>Kalivur Marketing Pro</h2>
          <ul>
            <li><Link href="/marketing-pro#paginas-web">Páginas web</Link></li>
            <li><Link href="/marketing-pro#redes-sociales">Redes sociales</Link></li>
            <li><Link href="/marketing-pro#campanas">Campañas en Meta</Link></li>
            <li><Link href="/marketing-pro#precio">Precios</Link></li>
          </ul>
        </div>
        <div>
          <h2>Kalivur</h2>
          <ul>
            <li><Link href="/nosotros">Nosotros</Link></li>
            <li><Link href="/proyectos">Portafolio</Link></li>
            <li><Link href="/luri">Luri</Link></li>
            <li><Link href="/contacto">Contacto</Link></li>
          </ul>
        </div>
        <div>
          <h2>WhatsApp</h2>
          <ul>
            <li>Webs y marketing<br /><a href={whatsapp("Hola, quiero cotizar una página web para mi negocio.")} target="_blank" rel="noopener noreferrer">{contacts.marketingPro.phone}</a></li>
            <li>Kalivur y Luri<br /><a href={whatsapp("Hola, quiero información sobre Kalivur y Luri.", contacts.kalivur.number)} target="_blank" rel="noopener noreferrer">{contacts.kalivur.phone}</a></li>
          </ul>
        </div>
      </div>
      <div className="kv-footer-bottom">
        <span>© {new Date().getFullYear()} Kalivur. Lima, Perú.</span>
        <nav aria-label="Legal y accesos">
          <Link href="/luri/privacidad">Privacidad de Luri</Link>
          <Link href="/luri/eliminacion-de-datos">Eliminación de datos</Link>
          <Link href="/luri/terminos">Términos de Luri</Link>
          <Link href="/intranet">Acceso clientes</Link>
        </nav>
      </div>
    </div>
  </footer>;
}
