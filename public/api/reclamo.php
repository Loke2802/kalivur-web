<?php
/*
 * Libro de Reclamaciones virtual de kalivur.com.
 * Recibe una hoja, le asigna número correlativo (AAAA-000001), la guarda en JSON fuera de
 * public_html y envía copia al consumidor y aviso a Kalivur.
 * Base legal: D.S. 011-2011-PCM, modificado por D.S. 101-2022-PCM (respuesta en 15 días hábiles).
 */
declare(strict_types=1);
define('KALIVUR_RECLAMOS', true);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function salida(array $d, int $code = 200): void { http_response_code($code); echo json_encode($d, JSON_UNESCAPED_UNICODE); exit; }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') salida(['ok' => false, 'error' => 'Método no permitido'], 405);

// Solo desde el propio sitio.
$origen = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = strtolower(preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? ''));
if ($origen !== '' && strtolower((string) parse_url($origen, PHP_URL_HOST)) !== $host) salida(['ok' => false, 'error' => 'Origen no permitido'], 403);

$cfg = require __DIR__ . '/_reclamos-config.php';
$carpeta = $cfg['carpeta'];

$in = $_POST;
if (!$in && str_contains($_SERVER['CONTENT_TYPE'] ?? '', 'json')) $in = json_decode((string) file_get_contents('php://input'), true) ?: [];
if (!empty($in['sitio_web'])) salida(['ok' => true, 'numero' => null]); // trampa para robots

// Campos: nombre => [obligatorio, largo máximo]
const CAMPOS = [
    'nombre' => [true, 120], 'documento' => [true, 15], 'domicilio' => [true, 200], 'celular' => [true, 20],
    'correo' => [true, 120], 'apoderado' => [false, 120], 'bien' => [true, 10], 'monto' => [false, 12],
    'descripcion' => [true, 600], 'tipo' => [true, 10], 'detalle' => [true, 3000], 'pedido' => [true, 1500],
];
$d = []; $err = [];
foreach (CAMPOS as $c => [$oblig, $max]) {
    $v = trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/u', '', (string) ($in[$c] ?? '')) ?? '');
    if (mb_strlen($v) > $max) $v = mb_substr($v, 0, $max);
    if ($oblig && $v === '') $err[] = $c;
    $d[$c] = $v;
}
$d['menor'] = !empty($in['menor']);
if ($d['correo'] !== '' && !filter_var($d['correo'], FILTER_VALIDATE_EMAIL)) $err[] = 'correo';
if (!in_array($d['bien'], ['Producto', 'Servicio'], true)) $err[] = 'bien';
if (!in_array($d['tipo'], ['Reclamo', 'Queja'], true)) $err[] = 'tipo';
if ($d['menor'] && $d['apoderado'] === '') $err[] = 'apoderado';
if ($d['monto'] !== '' && !preg_match('/^\d{1,7}([.,]\d{1,2})?$/', $d['monto'])) $err[] = 'monto';
if ($d['documento'] !== '' && !preg_match('/^[A-Za-z0-9-]{8,15}$/', $d['documento'])) $err[] = 'documento';
if (empty($in['privacidad'])) $err[] = 'privacidad';
if ($err) salida(['ok' => false, 'error' => 'Revisa los campos marcados.', 'campos' => array_values(array_unique($err))], 422);

if (!is_dir($carpeta) && !mkdir($carpeta, 0750, true)) { error_log('reclamo: no se pudo crear la carpeta'); salida(['ok' => false, 'error' => 'No pudimos registrar tu hoja. Escríbenos a ' . $cfg['avisar'][0] . '.'], 500); }

// Límite: 5 hojas por hora desde la misma IP.
$ipHash = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . '|kalivur');
$limiteArchivo = $carpeta . '/.limite-' . substr($ipHash, 0, 16);
$marcas = array_filter(array_map('intval', file_exists($limiteArchivo) ? (file($limiteArchivo, FILE_IGNORE_NEW_LINES) ?: []) : []), fn($t) => $t > time() - 3600);
if (count($marcas) >= 5) salida(['ok' => false, 'error' => 'Demasiados envíos seguidos. Inténtalo en una hora.'], 429);
$marcas[] = time();
file_put_contents($limiteArchivo, implode("\n", $marcas), LOCK_EX);

// Número correlativo por año, con bloqueo para que no se repita.
date_default_timezone_set('America/Lima');
$anio = date('Y');
$fp = fopen($carpeta . '/.correlativo-' . $anio, 'c+');
if (!$fp || !flock($fp, LOCK_EX)) salida(['ok' => false, 'error' => 'No pudimos registrar tu hoja. Inténtalo otra vez.'], 500);
$sig = (int) trim((string) stream_get_contents($fp)) + 1;
ftruncate($fp, 0); rewind($fp); fwrite($fp, (string) $sig); fflush($fp);
flock($fp, LOCK_UN); fclose($fp);
$numero = sprintf('%s-%06d', $anio, $sig);

// Fecha límite: 15 días hábiles (sin sábados, domingos ni feriados nacionales del Perú).
function pascua(int $y): DateTimeImmutable {
    $a = $y % 19; $b = intdiv($y, 100); $c = $y % 100; $d = intdiv($b, 4); $e = $b % 4; $f = intdiv($b + 8, 25);
    $g = intdiv($b - $f + 1, 3); $h = (19 * $a + $b - $d - $g + 15) % 30; $i = intdiv($c, 4); $k = $c % 4;
    $l = (32 + 2 * $e + 2 * $i - $h - $k) % 7; $m = intdiv($a + 11 * $h + 22 * $l, 451);
    $mes = intdiv($h + $l - 7 * $m + 114, 31); $dia = (($h + $l - 7 * $m + 114) % 31) + 1;
    return new DateTimeImmutable(sprintf('%04d-%02d-%02d', $y, $mes, $dia));
}
function es_feriado(DateTimeImmutable $f): bool {
    $md = $f->format('m-d');
    $fijos = ['01-01', '05-01', '06-07', '06-29', '07-23', '07-28', '07-29', '08-06', '08-30', '10-08', '11-01', '12-08', '12-09', '12-25'];
    if (in_array($md, $fijos, true)) return true;
    $p = pascua((int) $f->format('Y'));
    return in_array($f->format('Y-m-d'), [$p->modify('-3 days')->format('Y-m-d'), $p->modify('-2 days')->format('Y-m-d')], true);
}
$creado = new DateTimeImmutable('now');
$limite = $creado; $n = 0;
while ($n < (int) $cfg['plazo_dias_habiles']) {
    $limite = $limite->modify('+1 day');
    if ((int) $limite->format('N') < 6 && !es_feriado($limite)) $n++;
}

$hoja = $d + ['numero' => $numero, 'creado' => $creado->format(DATE_ATOM), 'limite' => $limite->format('Y-m-d'),
    'ip_hash' => $ipHash, 'proveedor' => $cfg['proveedor'], 'ruc' => $cfg['ruc'], 'direccion' => $cfg['direccion'], 'estado' => 'Recibido'];
if (file_put_contents($carpeta . '/' . $numero . '.json', json_encode($hoja, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX) === false) {
    error_log('reclamo: no se pudo guardar ' . $numero);
    salida(['ok' => false, 'error' => 'No pudimos registrar tu hoja. Escríbenos a ' . $cfg['avisar'][0] . '.'], 500);
}

// Copia por correo (texto plano).
$t = [
    'HOJA DE RECLAMACIÓN N.° ' . $numero,
    'Fecha: ' . $creado->format('d/m/Y H:i'),
    '',
    'PROVEEDOR',
    $cfg['proveedor'] . ' · RUC ' . $cfg['ruc'],
    $cfg['direccion'],
    '',
    '1. IDENTIFICACIÓN DEL CONSUMIDOR',
    'Nombre: ' . $d['nombre'],
    'DNI / CE: ' . $d['documento'],
    'Domicilio: ' . $d['domicilio'],
    'Celular: ' . $d['celular'],
    'Correo: ' . $d['correo'],
    $d['menor'] ? 'Menor de edad. Padre, madre o apoderado: ' . $d['apoderado'] : '',
    '',
    '2. IDENTIFICACIÓN DEL BIEN CONTRATADO',
    $d['bien'] . ($d['monto'] !== '' ? ' · Monto reclamado: S/ ' . $d['monto'] : ''),
    'Descripción: ' . $d['descripcion'],
    '',
    '3. DETALLE DE LA RECLAMACIÓN Y PEDIDO DEL CONSUMIDOR',
    'Tipo: ' . $d['tipo'],
    'Detalle: ' . $d['detalle'],
    'Pedido: ' . $d['pedido'],
    '',
    'Fecha límite de respuesta: ' . $limite->format('d/m/Y') . ' (' . $cfg['plazo_dias_habiles'] . ' días hábiles).',
    '',
    'Reclamo: disconformidad relacionada con los productos o servicios.',
    'Queja: disconformidad no relacionada con los productos o servicios, o malestar respecto a la atención.',
    'La formulación del reclamo no impide acudir a otras vías de solución de controversias ni es requisito previo para interponer una denuncia ante el INDECOPI.',
];
$texto = implode("\n", array_filter($t, fn($l) => $l !== null));
$asunto = '=?UTF-8?B?' . base64_encode('Libro de Reclamaciones Kalivur · Hoja N.° ' . $numero) . '?=';
$cab = "MIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\nFrom: Kalivur <" . $cfg['remitente'] . ">\r\n";
$okCliente = @mail($d['correo'], $asunto, $texto, $cab . 'Reply-To: ' . $cfg['avisar'][0] . "\r\n");
foreach ($cfg['avisar'] as $a) @mail($a, $asunto, $texto, $cab . 'Reply-To: ' . $d['correo'] . "\r\n");
if (!$okCliente) error_log('reclamo: no se pudo enviar la copia de ' . $numero);

salida(['ok' => true, 'numero' => $numero, 'fecha' => $creado->format('d/m/Y H:i'), 'limite' => $limite->format('d/m/Y'), 'correo' => $d['correo'], 'copia' => $okCliente]);
