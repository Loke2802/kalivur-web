"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Demos de clientes alojadas en kalivur.com: se muestran con su propio diseño, sin el menú, el pie ni el chat de Kalivur. */
const CLIENT_DEMOS = ["/metalmecanica-echegaray"];

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (CLIENT_DEMOS.some(p => pathname === p || pathname.startsWith(`${p}/`))) return null;
  return <>{children}</>;
}
