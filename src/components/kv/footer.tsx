import Image from "next/image";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { contacts, whatsapp } from "@/content/kalivur";
import { empresa, PENDIENTE } from "@/content/empresa";

export function KvFooter() {
  return <footer className="kv-footer">
    <div className="kv-wrap">
      <div className="kv-footer-grid">
        <div>
          <Image src="/brand/kalivur-logo-negativo.png" alt="Kalivur" width={600} height={141} />
          <p>Marketing y negocios impulsados por tecnología. Páginas web, redes y campañas con Kalivur Marketing Pro, atención por WhatsApp con Luri, y agenda y recordatorios con Kali.</p>
          <Link className="kv-lr-badge" href="/libro-de-reclamaciones"><BookOpen size={22} aria-hidden="true" /><span>Libro de<br />Reclamaciones</span></Link>
        </div>
        <div>
          <h2>Kalivur Marketing Pro</h2>
          <ul>
            <li><Link href="/marketing-pro#paginas-web">Páginas web</Link></li>
            <li><Link href="/marketing-pro#redes-sociales">Redes sociales</Link></li>
            <li><Link href="/marketing-pro#campanas">Campañas en Meta</Link></li>
            <li><Link href="/marketing-pro#propuesta">Pide tu propuesta</Link></li>
          </ul>
        </div>
        <div>
          <h2>Kalivur</h2>
          <ul>
            <li><Link href="/nosotros">Nosotros</Link></li>
            <li><Link href="/proyectos">Portafolio</Link></li>
            <li><Link href="/luri">Luri</Link></li>
            <li><Link href="/kali">Kali</Link></li>
            <li><Link href="/intranet">Portal de Luri</Link></li>
            <li><Link href="/contacto">Contacto</Link></li>
          </ul>
        </div>
        <div>
          <h2>WhatsApp</h2>
          <ul>
            <li>Kalivur, Marketing Pro, Luri y Kali<br /><a href={whatsapp("Hola, quiero información sobre Kalivur.")} target="_blank" rel="noopener noreferrer">{contacts.marketingPro.phone}</a></li>
          </ul>
        </div>
      </div>
      <div className="kv-footer-bottom">
        <span>© {new Date().getFullYear()} Kalivur · {empresa.titular} · RUC {empresa.ruc ?? PENDIENTE} · {empresa.domicilio}</span>
        <nav aria-label="Legal y accesos">
          <Link href="/privacidad">Privacidad</Link>
          <Link href="/libro-de-reclamaciones">Libro de Reclamaciones</Link>
          <Link href="/luri/privacidad">Privacidad de Luri</Link>
          <Link href="/luri/eliminacion-de-datos">Eliminación de datos</Link>
          <Link href="/luri/terminos">Términos de Luri</Link>
        </nav>
      </div>
    </div>
  </footer>;
}
