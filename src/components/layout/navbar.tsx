"use client";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { siteConfig, contactConfig } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Container } from "./container";
export function Navbar() {
 const [open, setOpen] = useState(false); const close = () => setOpen(false);
 const pathname = usePathname();
 if (pathname === "/site" || pathname.startsWith("/site/")) return null;
 return <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[color:var(--bg)/.88] backdrop-blur-xl"><Container className="flex h-[76px] items-center justify-between">
  <Link href="/" onClick={close} className="wordmark" aria-label="Kalivur, inicio">KALIVUR<span>.</span></Link>
  <nav className="hidden items-center gap-7 md:flex" aria-label="Navegación principal">{siteConfig.navigation.map(x => <Link className="nav-link" href={x.href} key={x.href}>{x.label}</Link>)}<Button href={contactConfig.demoUrl}>Solicitar una demo</Button></nav>
  <button className="mobile-menu-button md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Cerrar menú" : "Abrir menú"}>{open ? <X /> : <Menu />}</button>
 </Container>{open && <nav id="mobile-nav" className="border-t border-[var(--border)] bg-[var(--bg)] px-5 py-5 md:hidden" aria-label="Navegación móvil">{siteConfig.navigation.map(x => <Link onClick={close} className="mobile-link" href={x.href} key={x.href}>{x.label}</Link>)}<Button className="mt-4 w-full justify-center" href={contactConfig.demoUrl}>Solicitar una demo</Button></nav>}</header>;
}
