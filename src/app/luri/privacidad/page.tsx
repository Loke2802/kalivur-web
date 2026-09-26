import type { Metadata } from "next";
import { Container } from "@/components/layout/container";

export const metadata: Metadata = {
  title: "Privacidad de Luri (borrador)",
  description: "Texto de privacidad de Luri en preparación para revisión.",
  robots: { index: false, follow: false },
};

export default function LuriPrivacyDraftPage() {
  return (
    <section className="corporate-detail">
      <Container>
        <p className="eyebrow">LURI · PRIVACIDAD</p>
        <h1>Cómo tratamos los datos en Luri</h1>
        <p className="lead mt-6">
          Borrador para revisión. Este texto todavía no constituye la política
          publicada del servicio.
        </p>
        <div className="corporate-detail-content">
          <h2>Responsable y alcance</h2>
          <p>
            Luri es operado por Luis Angelo Echegaray Ayo, con domicilio en Av
            Principal 727, Surquillo, Lima, Lima, Perú 15038. Puedes escribir
            sobre privacidad a{" "}
            <a href="mailto:administracion@kalivur.com">
              administracion@kalivur.com
            </a>
            . Este aviso se refiere al uso de Luri para atender conversaciones
            por WhatsApp y al acceso de personal autorizado a su panel. Cuando
            Luri presta el servicio a otro negocio, ese negocio también decide
            cómo atiende a sus propios clientes.
          </p>

          <h2>Datos y finalidades</h2>
          <p>
            Según el servicio habilitado, recibimos el número de teléfono, el
            nombre de perfil, mensajes y metadatos que entrega WhatsApp, además
            de los datos que una persona decide compartir durante la atención.
            También tratamos identificadores del negocio y del canal, datos de
            acceso de usuarios autorizados y registros necesarios para operar y
            proteger el servicio.
          </p>
          <p>
            Usamos estos datos para recibir y responder consultas, mostrar el
            historial al personal autorizado, permitir la atención humana,
            ejecutar las automatizaciones configuradas, resolver errores,
            proteger el servicio y medir su funcionamiento. El piloto no
            contempla reutilizar conversaciones para campañas comerciales ni
            para entrenar modelos.
          </p>

          <h2>IA y proveedores</h2>
          <p>
            Las funciones de IA se habilitan por negocio y bot. Si un negocio
            las activa, Luri podrá enviar al proveedor del modelo fragmentos
            pertinentes de la conversación y conocimiento autorizado para
            proponer una respuesta. Luri valida los datos y las acciones antes
            de responder. La descripción de esta posibilidad no significa que
            esté activa para todos los negocios.
          </p>
          <p>
            WhatsApp/Meta interviene como canal de mensajería. El alojamiento
            de la aplicación y su base de datos utiliza DigitalOcean. Si se
            habilita IA, interviene además el proveedor del modelo configurado.
            El personal del negocio y los operadores autorizados acceden según
            sus funciones. Estos servicios pueden implicar tratamiento fuera
            del Perú; sus condiciones y ubicaciones concretas se están
            verificando antes de publicar la política definitiva.
          </p>

          <h2>Conservación y seguridad</h2>
          <p>
            Conservamos los datos mientras son necesarios para prestar el
            servicio, resolver incidencias y atender las obligaciones que
            correspondan. Los plazos y el tratamiento de copias de seguridad
            están en revisión antes de asumir un compromiso público concreto.
            Limitamos el acceso por organización, bot y permisos del usuario.
          </p>

          <h2>Tus derechos</h2>
          <p>
            Puedes solicitar información, acceso, rectificación, cancelación u
            oposición, así como ejercer otros derechos aplicables, escribiendo
            a{" "}
            <a href="mailto:administracion@kalivur.com">
              administracion@kalivur.com
            </a>
            . Podremos pedir datos mínimos para verificar tu identidad y
            localizar tu conversación. Si los datos corresponden a un negocio
            cliente, coordinaremos la solicitud con ese negocio según el rol
            que corresponda.
          </p>
        </div>
      </Container>
    </section>
  );
}
