/**
 * Datos legales de Kalivur que se muestran en la web (pie, Libro de Reclamaciones, privacidad).
 * Titular y domicilio: los mismos que ya publica la política de privacidad de Luri (27/09/2026).
 * Lo que no está confirmado por Angelo queda en null y se muestra como «Por confirmar».
 */
export const empresa = {
  nombreComercial: "Kalivur",
  titular: "Luis Angelo Echegaray Ayo",
  ruc: "10438411921" as string | null, // Angelo, 16/12/2026
  domicilio: "Av. Principal 727, Surquillo, Lima, Perú 15038",
  correo: "kalivur.site@kalivur.com",
  correoPrivacidad: "administracion@kalivur.com",
  /** Plazo legal de respuesta del Libro de Reclamaciones (D.S. 011-2011-PCM, modificado por D.S. 101-2022-PCM). */
  plazoReclamosDiasHabiles: 15,
} as const;

export const PENDIENTE = "Por confirmar";
