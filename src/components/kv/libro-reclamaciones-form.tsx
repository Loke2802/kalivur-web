"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";

type Resultado = { numero: string; fecha: string; limite: string; correo: string; copia?: boolean };

const etiquetas: Record<string, string> = {
  nombre: "nombre", documento: "DNI o CE", domicilio: "domicilio", celular: "celular", correo: "correo",
  apoderado: "padre, madre o apoderado", bien: "producto o servicio", monto: "monto", descripcion: "descripción",
  tipo: "reclamo o queja", detalle: "detalle", pedido: "pedido", privacidad: "aceptación de privacidad",
};

export function LibroReclamacionesForm() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [campos, setCampos] = useState<string[]>([]);
  const [menor, setMenor] = useState(false);
  const [ok, setOk] = useState<Resultado | null>(null);

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    setBusy(true); setError(""); setCampos([]);
    try {
      const r = await fetch("/api/reclamo.php", { method: "POST", body: new FormData(e.currentTarget) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) {
        setCampos(j.campos ?? []);
        setError(j.error ?? "No pudimos registrar tu hoja. Inténtalo otra vez.");
        return;
      }
      setOk(j as Resultado);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError("No pudimos conectar con el servidor. Inténtalo otra vez en unos minutos.");
    } finally {
      setBusy(false);
    }
  }

  if (ok) return <div className="kv-lr-ok" role="status">
    <h2>Tu hoja quedó registrada</h2>
    <p className="kv-lr-num">Hoja de reclamación N.° <strong>{ok.numero}</strong></p>
    <p>Fecha de registro: {ok.fecha}. Te responderemos a más tardar el <strong>{ok.limite}</strong>.</p>
    <p>{ok.copia === false ? "No pudimos enviarte la copia por correo; guarda este número." : <>Enviamos una copia a <strong>{ok.correo}</strong>. Si no la ves, revisa tu carpeta de spam y guarda este número.</>}</p>
    <button type="button" className="kv-btn kv-btn-dark" onClick={() => window.print()}>Imprimir o guardar en PDF</button>
  </div>;

  const inv = (c: string) => campos.includes(c) || undefined;

  return <form className="kv-lr-form" onSubmit={enviar} noValidate={false}>
    <fieldset>
      <legend>1. Identificación del consumidor</legend>
      <div className="kv-lr-grid">
        <label>Nombre completo<input name="nombre" autoComplete="name" required maxLength={120} aria-invalid={inv("nombre")} /></label>
        <label>DNI o carné de extranjería<input name="documento" required pattern="[A-Za-z0-9-]{8,15}" maxLength={15} aria-invalid={inv("documento")} /></label>
        <label className="kv-lr-wide">Domicilio<input name="domicilio" autoComplete="street-address" required maxLength={200} aria-invalid={inv("domicilio")} /></label>
        <label>Celular<input name="celular" type="tel" autoComplete="tel" required maxLength={20} aria-invalid={inv("celular")} /></label>
        <label>Correo electrónico<input name="correo" type="email" autoComplete="email" required maxLength={120} aria-invalid={inv("correo")} /></label>
      </div>
      <label className="kv-lr-check"><input type="checkbox" name="menor" value="1" checked={menor} onChange={e => setMenor(e.target.checked)} />Soy menor de edad</label>
      {menor && <label>Nombre del padre, madre o apoderado<input name="apoderado" required maxLength={120} aria-invalid={inv("apoderado")} /></label>}
    </fieldset>

    <fieldset>
      <legend>2. Identificación del bien contratado</legend>
      <div className="kv-lr-radios" role="radiogroup" aria-label="Tipo de bien">
        <label><input type="radio" name="bien" value="Servicio" defaultChecked />Servicio</label>
        <label><input type="radio" name="bien" value="Producto" />Producto</label>
      </div>
      <div className="kv-lr-grid">
        <label>Monto reclamado en soles (opcional)<input name="monto" inputMode="decimal" pattern="\d{1,7}([.,]\d{1,2})?" maxLength={12} aria-invalid={inv("monto")} /></label>
        <label className="kv-lr-wide">Descripción del servicio o producto<textarea name="descripcion" required maxLength={600} rows={2} aria-invalid={inv("descripcion")} /></label>
      </div>
    </fieldset>

    <fieldset>
      <legend>3. Detalle de la reclamación y pedido</legend>
      <div className="kv-lr-radios" role="radiogroup" aria-label="Tipo de reclamación">
        <label><input type="radio" name="tipo" value="Reclamo" defaultChecked />Reclamo</label>
        <label><input type="radio" name="tipo" value="Queja" />Queja</label>
      </div>
      <p className="kv-lr-help"><strong>Reclamo:</strong> disconformidad relacionada con el producto o servicio. <strong>Queja:</strong> disconformidad que no se relaciona con el producto o servicio, o malestar respecto a la atención.</p>
      <label>Detalle<textarea name="detalle" required maxLength={3000} rows={5} aria-invalid={inv("detalle")} /></label>
      <label>Pedido<textarea name="pedido" required maxLength={1500} rows={3} aria-invalid={inv("pedido")} /></label>
    </fieldset>

    <input type="text" name="sitio_web" tabIndex={-1} autoComplete="off" className="kv-lr-trampa" aria-hidden="true" />
    <label className="kv-lr-check"><input type="checkbox" name="privacidad" value="1" required aria-invalid={inv("privacidad")} />
      <span>Acepto que Kalivur use estos datos solo para atender mi reclamación, según su <Link className="kv-link" href="/privacidad">política de privacidad</Link>.</span>
    </label>
    {error && <p className="kv-lr-error" role="alert">{error}{campos.length > 0 && <> Falta o hay un error en: {campos.map(c => etiquetas[c] ?? c).join(", ")}.</>}</p>}
    <button className="kv-btn kv-btn-primary" type="submit" disabled={busy}>{busy ? "Enviando…" : "Enviar hoja de reclamación"}</button>
  </form>;
}
