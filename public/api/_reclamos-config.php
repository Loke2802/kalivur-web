<?php
/*
 * Configuración del Libro de Reclamaciones de kalivur.com.
 * No lleva claves: solo datos públicos del proveedor y a quién avisar.
 * Mantener igual que src/content/empresa.ts.
 */
if (!defined('KALIVUR_RECLAMOS')) { http_response_code(404); exit; }

return [
    'proveedor'  => 'Luis Angelo Echegaray Ayo (Kalivur)',
    'ruc'        => 'Por confirmar',
    'direccion'  => 'Av. Principal 727, Surquillo, Lima, Perú 15038',
    // Reciben el aviso de cada hoja nueva. El primero aparece como «Responder a» en la copia del cliente.
    'avisar'     => ['kalivur.site@kalivur.com'],
    'remitente'  => 'no-responder@kalivur.com',
    'plazo_dias_habiles' => 15,
    // Carpeta fuera de public_html donde se guardan las hojas (Hestia: web/<dominio>/private).
    'carpeta'    => dirname(__DIR__, 2) . '/private/reclamos',
];
