import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = pageMetadata({ image: "luri",
  path: "/luri/terminos",
  title: "Términos y Condiciones de Uso de Luri",
  description: "Condiciones de uso de Luri, el asistente digital de Kalivur para WhatsApp: alcance del servicio, responsabilidades, datos y contacto.",
});

export default function LuriTermsPage() {
  return (
    <>
    <section className="kv-page-hero"><div className="kv-wrap">
      <p className="kv-eyebrow">Luri · Términos</p>
      <h1>Términos y Condiciones de Uso de Luri</h1>
      <p className="kv-hero-lead">Última actualización: 27 de septiembre de 2026.</p>
    </div></section>
    <section className="kv-section">
        <div className="kv-wrap kv-prose kv-legal">
          <h2>1. Identificación</h2>
          <p>Luri es un servicio tecnológico de Kalivur orientado a facilitar la atención digital, automatización de procesos y gestión de interacciones entre empresas y sus clientes.</p>
          <p>Los datos de identificación legal y contacto de Kalivur son los mismos indicados en nuestra <Link href="/luri/privacidad">Política de Privacidad</Link>: Luis Angelo Echegaray Ayo, Av Principal 727, Surquillo, Lima, Lima, Perú 15038; <a href="mailto:administracion@kalivur.com">administracion@kalivur.com</a>.</p>
          <h2>2. Aceptación de los términos</h2>
          <p>El acceso o utilización de Luri implica la aceptación de estos Términos y Condiciones, así como de la Política de Privacidad aplicable.</p>
          <p>Si el usuario no está de acuerdo con estas condiciones, deberá abstenerse de utilizar el servicio.</p>
          <h2>3. Naturaleza del servicio</h2>
          <p>Luri es una plataforma tecnológica que puede integrar canales de comunicación, sistemas empresariales y funciones de inteligencia artificial.</p>
          <p>Dependiendo de la configuración contratada por cada empresa, Luri puede ayudar a:</p>
          <ul>
            <li>responder consultas;</li>
            <li>organizar conversaciones;</li>
            <li>proporcionar información previamente autorizada por la empresa;</li>
            <li>gestionar solicitudes;</li>
            <li>apoyar procesos de atención y seguimiento;</li>
            <li>derivar conversaciones a personal humano;</li>
            <li>integrarse con servicios externos autorizados.</li>
          </ul>
          <p>La disponibilidad de estas funciones puede variar según el cliente, la configuración y la etapa de implementación del servicio.</p>
          <h2>4. Uso de inteligencia artificial</h2>
          <p>Algunas funciones de Luri pueden utilizar modelos de inteligencia artificial para interpretar mensajes y generar respuestas.</p>
          <p>La inteligencia artificial no constituye por sí misma una fuente oficial de información sobre una empresa.</p>
          <p>Luri está diseñada para utilizar información, reglas y permisos previamente configurados y puede aplicar validaciones antes de permitir que una respuesta o acción sea ejecutada.</p>
          <p>Cuando corresponda, una conversación puede ser derivada a una persona.</p>
          <h2>5. Responsabilidad de las empresas usuarias</h2>
          <p>Las empresas que utilizan Luri son responsables de:</p>
          <ul>
            <li>proporcionar información correcta y actualizada;</li>
            <li>determinar qué información puede utilizarse para atender a sus clientes;</li>
            <li>configurar adecuadamente sus servicios y procesos;</li>
            <li>mantener actualizados sus productos, precios, horarios, políticas y demás información comercial;</li>
            <li>utilizar Luri conforme a la legislación aplicable.</li>
          </ul>
          <h2>6. Uso permitido</h2>
          <p>Luri debe utilizarse únicamente para fines legítimos.</p>
          <p>No está permitido utilizar el servicio para:</p>
          <ul>
            <li>realizar actividades ilícitas;</li>
            <li>enviar contenido fraudulento o engañoso;</li>
            <li>vulnerar derechos de terceros;</li>
            <li>intentar acceder a cuentas, datos o sistemas sin autorización;</li>
            <li>interferir con la seguridad o funcionamiento del servicio;</li>
            <li>utilizar la plataforma para distribuir malware, spam o contenido prohibido.</li>
          </ul>
          <p>Kalivur podrá limitar o suspender el acceso cuando exista un uso abusivo, fraudulento o contrario a estas condiciones.</p>
          <h2>7. Servicios de terceros</h2>
          <p>Luri puede integrarse con servicios proporcionados por terceros, incluyendo plataformas de mensajería, proveedores de inteligencia artificial, servicios de calendario, pagos u otros sistemas empresariales.</p>
          <p>Cada servicio externo puede estar sujeto a sus propios términos, políticas y condiciones de disponibilidad.</p>
          <p>Kalivur no controla las interrupciones, restricciones o cambios efectuados directamente por dichos proveedores.</p>
          <h2>8. Disponibilidad del servicio</h2>
          <p>Kalivur procura mantener Luri disponible y operar el servicio de manera segura y estable.</p>
          <p>Sin embargo, pueden producirse interrupciones temporales debido a:</p>
          <ul>
            <li>mantenimiento;</li>
            <li>actualizaciones;</li>
            <li>fallos de proveedores externos;</li>
            <li>incidencias de infraestructura;</li>
            <li>causas de fuerza mayor.</li>
          </ul>
          <p>La disponibilidad continua e ininterrumpida del servicio no está garantizada.</p>
          <h2>9. Protección de datos</h2>
          <p>El tratamiento de datos personales realizado mediante Luri se encuentra sujeto a nuestra <Link href="/luri/privacidad">Política de Privacidad</Link>.</p>
          <p>Las instrucciones para solicitar la eliminación de datos se encuentran disponibles en <Link href="/luri/eliminacion-de-datos">Eliminación de datos</Link>.</p>
          <h2>10. Propiedad intelectual</h2>
          <p>Luri, la marca Kalivur, su identidad visual, software, diseños, documentación y demás elementos propios están protegidos por los derechos correspondientes.</p>
          <p>El uso del servicio no concede al usuario propiedad sobre dichos elementos.</p>
          <p>Las marcas, plataformas y servicios de terceros pertenecen a sus respectivos propietarios.</p>
          <h2>11. Limitación de responsabilidad</h2>
          <p>Kalivur desarrolla Luri como una herramienta de apoyo a la operación empresarial.</p>
          <p>Las decisiones comerciales, profesionales o empresariales finales corresponden a la empresa que utiliza el servicio.</p>
          <p>Kalivur no será responsable por información incorrecta proporcionada por la propia empresa usuaria, por fallos atribuibles a servicios externos o por usos del sistema contrarios a estas condiciones.</p>
          <h2>12. Modificaciones</h2>
          <p>Kalivur podrá actualizar estos Términos y Condiciones cuando sea necesario debido a cambios legales, técnicos o funcionales.</p>
          <p>La versión vigente estará disponible permanentemente en <Link href="/luri/terminos">https://kalivur.com/luri/terminos</Link>.</p>
          <h2>13. Contacto</h2>
          <p>Para consultas relacionadas con Luri o estos Términos y Condiciones, los usuarios pueden comunicarse utilizando los datos de contacto oficiales publicados por Kalivur: <a href="mailto:administracion@kalivur.com">administracion@kalivur.com</a>.</p>
        </div>
    </section>
    </>
  );
}
