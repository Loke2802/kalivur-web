"use client";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { usePathname } from "next/navigation";
import styles from "./site-chat.module.css";

type Message = { id: string; role: "user" | "assistant" | "operator"; text: string };
type History = { messages: Message[]; status: "bot_active" | "waiting_human" | "human_active" | "resolved" };
type Session = { token: string; expires_at: string };
function endpoint(): string | null {
  if (process.env.NEXT_PUBLIC_LURI_CHAT_ENABLED !== "true") return null;
  try {
    const url = new URL(process.env.NEXT_PUBLIC_LURI_CHAT_URL || "");
    if (url.username || url.password || url.search || url.hash) return null;
    if (url.protocol !== "https:" && !(url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname))) return null;
    return url.toString().replace(/\/$/, "");
  } catch { return null; }
}
const base = endpoint();
const storageKey = "luri:webchat:v1:" + base;
const welcome: Message = { id: "welcome", role: "assistant", text: base ? "Hola, soy Luri. Puedo consultar la información publicada de Kalivur o recibir tu solicitud para el equipo. ¿En qué podemos ayudarte?" : "Hola, soy Luri. Mi chat estará disponible próximamente. Mientras tanto, el equipo de Kalivur puede ayudarte por WhatsApp." };
function isSession(data: unknown): data is Session {
  return Boolean(data && typeof data === "object" && "token" in data && typeof data.token === "string" && "expires_at" in data && typeof data.expires_at === "string" && Date.parse(data.expires_at) > Date.now());
}
function isHistory(data: unknown): data is History {
  if (!data || typeof data !== "object" || !("messages" in data) || !Array.isArray(data.messages) || data.messages.length > 200 || !("status" in data) || !["bot_active", "waiting_human", "human_active", "resolved"].includes(String(data.status))) return false;
  return data.messages.every(item => item && typeof item.id === "string" && typeof item.text === "string" && ["user", "assistant", "operator"].includes(item.role));
}
export function SiteChat() {
  const pathname = usePathname();
  const isSite = pathname === "/site" || pathname.startsWith("/site/");
  const contactName = isSite ? "Kalivur Site" : "Kalivur";
  const whatsapp = "https://wa.me/" + (isSite ? "51912896722" : "51932996303") + "?text=" + encodeURIComponent("Hola, quiero consultar por los servicios de " + contactName + ".");
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [status, setStatus] = useState<History["status"]>("bot_active");
  const [connected, setConnected] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const lock = useRef(false);
  const session = useRef<Session | null>(null);
  const pending = useRef<{ text: string; key: string } | null>(null);
  const abort = useRef<AbortController>();
  const sequence = useRef(0);
  const remember = useCallback((value: Session | null) => {
    session.current = value; setConnected(Boolean(value));
    try {
      if (value) window.sessionStorage.setItem(storageKey, JSON.stringify(value));
      else window.sessionStorage.removeItem(storageKey);
    } catch { /* The chat still works in memory if browser storage is unavailable. */ }
  }, []);
  const request = useCallback(async (operation: string, payload: object, token?: string): Promise<unknown> => {
    const controller = new AbortController();
    abort.current?.abort(); abort.current = controller;
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(base + "/" + operation, {
        method: "POST", credentials: "omit", cache: "no-store", referrerPolicy: "no-referrer",
        headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}) },
        body: JSON.stringify(payload), signal: controller.signal,
      });
      if (response.status === 401) {
        remember(null); setMessages([]); setStatus("bot_active"); pending.current = null;
        throw new Error("La sesión terminó. Puedes iniciar otra enviando tu consulta de nuevo.");
      }
      if (!response.ok) throw new Error(response.status === 429
        ? "Hay muchas consultas. Espera un minuto antes de volver a intentar."
        : response.status === 409 ? "Esta acción no está disponible ahora. Puedes contactar al equipo por WhatsApp."
        : "No pudimos conectar con Luri. Vuelve a intentar o escríbenos por WhatsApp.");
      return await response.json();
    } catch (err) {
      if (controller.signal.aborted) throw new Error("La respuesta está tardando. Vuelve a intentar; evitaremos duplicar tu mensaje.");
      throw err;
    } finally { clearTimeout(timeout); }
  }, [remember]);
  const apply = useCallback((data: unknown) => {
    if (!isHistory(data)) throw new Error("No pudimos cargar la conversación.");
    setMessages(data.messages); setStatus(data.status);
  }, []);
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener("kalivur:open-chat", show);
    if (base) {
      try {
        const stored: unknown = JSON.parse(window.sessionStorage.getItem(storageKey) || "null");
        if (isSession(stored)) { session.current = stored; setConnected(true); }
        else window.sessionStorage.removeItem(storageKey);
      } catch { /* No transcript is saved in browser storage. */ }
    }
    return () => { window.removeEventListener("kalivur:open-chat", show); abort.current?.abort(); };
  }, []);
  useEffect(() => { if (open) input.current?.focus(); }, [open]);
  useEffect(() => { if (open && list.current) list.current.scrollTop = list.current.scrollHeight; }, [messages, busy, open]);
  useEffect(() => {
    if (!open || !connected || !base) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    async function poll() {
      if (cancelled) return;
      let delay = 10000;
      if (!lock.current && document.visibilityState === "visible" && session.current) {
        const current = ++sequence.current;
        try {
          const data = await request("history", {}, session.current.token);
          if (!cancelled && sequence.current === current) apply(data);
        } catch (err) {
          delay = 60000;
          if (!cancelled && sequence.current === current) setError(err instanceof Error ? err.message : "No pudimos actualizar el historial.");
        }
      }
      if (!cancelled) timer = setTimeout(poll, delay);
    }
    void poll();
    return () => { cancelled = true; clearTimeout(timer); };
  }, [open, connected, request, apply]);
  function close() { setOpen(false); trigger.current?.focus(); }
  async function act(operation: "messages" | "handoff" | "close", value = "") {
    if (!base || lock.current) return;
    lock.current = true; setBusy(true); setError(""); ++sequence.current;
    try {
      let current = session.current;
      if (!current) {
        const data = await request("sessions", {});
        if (!isSession(data)) throw new Error("No pudimos iniciar la conversación.");
        current = data; remember(current);
      }
      if (operation === "messages" && pending.current?.text !== value) pending.current = { text: value, key: crypto.randomUUID() };
      const data = await request(operation, operation === "messages" ? { message: value, idempotency_key: pending.current?.key } : {}, current.token);
      if (operation === "close") {
        remember(null); setMessages([]); setStatus("bot_active"); setText(""); pending.current = null;
      } else {
        apply(data);
        if (operation === "messages") { setText(""); pending.current = null; }
      }
    } catch (err) { setError(err instanceof Error ? err.message : "No pudimos conectar con Luri."); }
    finally { lock.current = false; setBusy(false); input.current?.focus(); }
  }
  function send(event: FormEvent) { event.preventDefault(); if (text.trim()) void act("messages", text.trim()); }
  const waiting = status === "waiting_human" || status === "human_active";
  return <>
    <div className={styles.launchers}>
      <a className={styles.whatsapp} href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label={"Hablar con " + contactName + " por WhatsApp"}><MessageCircle size={22} /><span>WhatsApp</span></a>
      <button ref={trigger} className={styles.launcher} onClick={() => open ? close() : setOpen(true)} aria-expanded={open} aria-controls="luri-chat"><MessageCircle size={22} /><span>Habla con Luri</span></button>
    </div>
    {open && <section id="luri-chat" role="dialog" aria-labelledby="luri-title" className={styles.panel} onKeyDown={e => { if (e.key === "Escape") close(); }}>
      <header><div><strong id="luri-title">Luri</strong><span>Asistente digital de Kalivur</span></div><button onClick={close} aria-label="Cerrar chat"><X size={22} /></button></header>
      <div className={styles.messages} ref={list} role="log" aria-live="polite" aria-label="Conversación con Luri">
        {[welcome, ...messages].map(message => <div key={message.id} className={message.role === "user" ? styles.user : styles.assistant}><span>{message.role === "user" ? "Tú" : message.role === "operator" ? "Equipo de Kalivur" : "Luri"}</span><p>{message.text}</p></div>)}
        {busy && <p role="status">Consultando a Luri…</p>}
      </div>
      {waiting && <p className={styles.note} role="status">{status === "human_active" ? "El equipo está atendiendo esta conversación." : "Tu solicitud está en espera. El equipo podrá responder cuando esté disponible."}</p>}
      {status === "resolved" && <p className={styles.note}>La atención finalizó. Finaliza esta conversación para empezar otra.</p>}
      {error && <div className={styles.error} role="alert">{error}<a href={whatsapp} target="_blank" rel="noopener noreferrer">Contactar por WhatsApp</a></div>}
      {base && <div className={styles.actions}><button type="button" disabled={busy || waiting || status === "resolved"} onClick={() => void act("handoff")}>Hablar con una persona</button>{connected && <button type="button" disabled={busy} onClick={() => void act("close")}>Finalizar conversación</button>}</div>}
      <form onSubmit={send}><label className="sr-only" htmlFor="luri-message">Tu mensaje para Luri</label><input id="luri-message" ref={input} value={text} onChange={e => setText(e.target.value)} maxLength={1500} placeholder="Escribe tu consulta…" autoComplete="off" disabled={!base || status === "resolved"} readOnly={busy} /><button type="submit" disabled={!base || busy || !text.trim() || status === "resolved"} aria-label="Enviar mensaje"><Send size={20} /></button></form>
      <p className={styles.note}>Tus mensajes se guardan para atender tu consulta. Evita datos sensibles. <a href="/luri/privacidad">Privacidad</a>. Esta prueba no utiliza IA generativa.</p>
    </section>}
  </>;
}
