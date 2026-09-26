import type { Metadata } from "next";
import { Container } from "@/components/layout/container";

export const metadata: Metadata = {
  title: "Eliminación de datos de Luri (borrador)",
  description: "Instrucciones en revisión para solicitar la eliminación de datos de Luri.",
  robots: { index: false, follow: false },
};

export default function LuriDataDeletionDraftPage() {
  return (
    <section className="corporate-detail">
      <Container>
        <p className="eyebrow">LURI · PRIVACIDAD</p>
        <h1>Solicitar la eliminación de tus datos</h1>
        <p className="lead mt-6">
          Borrador para revisión. Estas instrucciones todavía no están
          publicadas como procedimiento vigente.
        </p>
        <div className="corporate-detail-content">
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
          <h2>Qué sucede después</h2>
          <p>
            Revisaremos tu solicitud, verificaremos tu identidad de forma
            proporcional y determinaremos qué datos están asociados a tu
            conversación. Si el negocio que te atendió decide las finalidades
            del tratamiento, coordinaremos con él la respuesta. Te
            comunicaremos el resultado o la razón por la que algún dato deba
            conservarse conforme a las obligaciones aplicables.
          </p>
          <p>
            La eliminación de la base activa y la expiración de copias de
            seguridad o registros de proveedores son procesos distintos. No
            afirmaremos que una copia externa se elimina de inmediato si no
            podemos comprobarlo.
          </p>
          <h2>Otras solicitudes</h2>
          <p>
            En el mismo correo puedes pedir información, acceso, rectificación
            u oposición. Luis Angelo Echegaray Ayo atiende este canal de
            privacidad desde Av Principal 727, Surquillo, Lima, Lima, Perú
            15038.
          </p>
        </div>
      </Container>
    </section>
  );
}
