"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ctaQuote } from "@/content/kalivur";
import { isMarketingProPath } from "@/lib/seo";

const links = [
  { href: "/marketing-pro", label: "Marketing Pro" },
  { href: "/proyectos", label: "Portafolio" },
  { href: "/luri", label: "Luri" },
  { href: "/kali", label: "Kali" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];

export function KvHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return <header className="kv-header">
    <a className="kv-skip" href="#contenido">Saltar al contenido</a>
    <div className="kv-wrap">
      <div className="kv-header-row">
        {isMarketingProPath(pathname)
          ? <Link href="/marketing-pro" aria-label="Kalivur Marketing Pro, inicio">
              <Image className="kv-logo" src="/brand/kalivur-marketing-pro-logo.png" alt="Kalivur Marketing Pro" width={600} height={172} priority />
            </Link>
          : <Link href="/" aria-label="Kalivur, inicio">
              <Image className="kv-logo kv-logo-kalivur" src="/brand/kalivur-logo.png" alt="Kalivur" width={600} height={141} priority />
            </Link>}
        <nav className="kv-nav" aria-label="Principal">
          {links.map(l => <Link key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined}>{l.label}</Link>)}
        </nav>
        <Link className="kv-header-portal" href="/intranet">Portal Luri</Link>
        <a className="kv-btn kv-btn-primary kv-header-cta" href={ctaQuote} target="_blank" rel="noopener noreferrer">Cotizar por WhatsApp</a>
        <button type="button" className="kv-menu-btn" aria-expanded={open} aria-controls="kv-menu-movil" onClick={() => setOpen(o => !o)}>
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}{open ? "Cerrar" : "Menú"}
        </button>
      </div>
      <nav id="kv-menu-movil" className="kv-mobile" data-open={open} aria-label="Menú en celular">
        {links.map(l => <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>)}
        <Link href="/intranet" onClick={() => setOpen(false)}>Portal de Luri (clientes)</Link>
        <a className="kv-btn kv-btn-primary" href={ctaQuote} target="_blank" rel="noopener noreferrer">Cotizar por WhatsApp</a>
      </nav>
    </div>
  </header>;
}
