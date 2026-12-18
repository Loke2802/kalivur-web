import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = pageMetadata({ image: "luri",
  path: "/luri/eliminacion-de-datos",
  title: "Eliminación de datos de Luri",
  description: "Cómo solicitar la eliminación de tus datos personales tratados mediante Luri.",
});

export default function LuriDataDeletionPage() {
  return (
    <>
    <section className="kv-page-hero"><div className="kv-wrap">
      <p className="kv-eyebrow">Luri · Privacidad</p>
      <h1>Solicitar la eliminación de tus datos</h1>
      <p className="kv-hero-lead">Última actualización: 27 de septiembre de 2026.</p>
    </div></section>
    <section className="kv-section">
        <div className="kv-wrap kv-prose kv-legal">
          <h2>Cómo presentar una solicitud</h2>
          <p>
            Escribe a{" "}
            <a href="mailto:administracion@kalivur.com?subject=Solicitud%20de%20eliminaci%C3%B3n%20de%20datos%20Luri">
              administracion@kalivur.com
            </a>{" "}
            con el asunto «Solicitud de eliminación de datos Luri». Indica el
            negocio con el que conversaste y un medio seguro para responderte.
            Comparte únicamente la información necesaria para localizar tu
            conversación. No envíes contraseñas, códigos de WhatsApp ni
            documentos de identidad completos por correo.
          </p>
          <h2>Cómo atendemos la solicitud</h2>
          <p>
            Revisaremos tu solicitud y verificaremos tu identidad de forma
            proporcional. Si necesitamos información adicional para localizar
            tus datos, te la pediremos por un canal adecuado. Si el negocio
            que te atendió determina el tratamiento, coordinaremos con él
            la respuesta.
          </p>
          <p>
            Evaluaremos la eliminación de los datos asociados a tu contacto y
            conversación, incluido el historial y el contexto de IA cuando
            exista. Te comunicaremos el resultado y su alcance o la razón
            por la que algún dato deba conservarse conforme a las obligaciones
            aplicables. La solicitud se atiende mediante revisión humana;
            enviar el correo no ejecuta un borrado inmediato.
          </p>
          <h2>Copias y datos en otros servicios</h2>
          <p>
            La eliminación de la base activa y la expiración de copias de
            seguridad o registros de proveedores son procesos distintos.
            Informaremos sobre las limitaciones que correspondan al caso.
            Una solicitud a Luri no elimina tu cuenta de WhatsApp ni, por sí
            sola, las copias que conserve el negocio que te atendió.
          </p>
          <h2>Responsable y otras solicitudes</h2>
          <p>
            Luis Angelo Echegaray Ayo atiende este canal de privacidad desde
            Av Principal 727, Surquillo, Lima, Lima, Perú 15038. En el mismo
            correo puedes pedir información, acceso, rectificación u oposición.
          </p>
          <p>
            Consulta la{" "}
            <Link href="/luri/privacidad">política de privacidad de Luri</Link>{" "}
            para conocer los datos tratados, sus finalidades y destinatarios.
          </p>
        </div>
    </section>
    </>
  );
}
