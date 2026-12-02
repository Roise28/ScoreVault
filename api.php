<?php
// Activar búfer para capturar cualquier advertencia o texto accidental de PHP
ob_start();

// Iniciar el manejo de sesiones en el servidor
session_start();

// Configuración de cabeceras CORS y JSON
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// Manejo de peticiones OPTIONS (preflight)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

function textoNormalizadoParaModeracion(string $texto): string {
    $texto = mb_strtolower($texto, 'UTF-8');
    $reemplazos = [
        'á' => 'a', 'é' => 'e', 'í' => 'i', 'ó' => 'o', 'ú' => 'u', 'ü' => 'u',
        '@' => 'a', '4' => 'a', '3' => 'e', '1' => 'i', '!' => 'i', '¡' => 'i',
        '0' => 'o', '$' => 's', '5' => 's', '7' => 't'
    ];
    $texto = strtr($texto, $reemplazos);
    $texto = preg_replace('/[^a-z0-9ñ\s]/u', ' ', $texto);
    $texto = preg_replace('/(.)\1{2,}/u', '$1$1', $texto);
    return preg_replace('/\s+/', ' ', trim((string)$texto));
}

function contieneLenguajeOfensivo(string $opinion): bool {
    $palabrasProhibidas = [
        'pendejo', 'pendeja', 'cabron', 'cabrona', 'chinga', 'chingar',
        'chingada', 'chingado', 'chingatumadre', 'verga', 'puto', 'puta',
        'culero', 'culera', 'idiota', 'estupido', 'estupida', 'imbecil',
        'maricon', 'mierda', 'basura humana', 'matate', 'fuck', 'shit', 'bitch'
    ];

    $limpio = textoNormalizadoParaModeracion($opinion);
    if ($limpio === '') {
        return false;
    }

    $compacto = str_replace(' ', '', $limpio);

    foreach ($palabrasProhibidas as $palabra) {
        $palabraNorm = textoNormalizadoParaModeracion($palabra);
        if ($palabraNorm === '') {
            continue;
        }
        $patronPalabra = '/\b' . preg_quote($palabraNorm, '/') . '\b/u';
        if (preg_match($patronPalabra, $limpio)) {
            return true;
        }
        if (mb_strlen($palabraNorm, 'UTF-8') >= 5 && mb_strpos($compacto, str_replace(' ', '', $palabraNorm)) !== false) {
            return true;
        }
    }

    return false;
}

function extraerTextoOpinion($comentarioRaw): string {
    if (is_array($comentarioRaw)) {
        return (string)($comentarioRaw['opinion'] ?? '');
    }
    if (!is_string($comentarioRaw)) {
        return '';
    }

    $raw = trim($comentarioRaw);
    if ($raw === '') {
        return '';
    }

    if ((str_starts_with($raw, '"') && str_ends_with($raw, '"')) || str_contains($raw, '\\"')) {
        $decodedOnce = json_decode($raw, true);
        if (json_last_error() === JSON_ERROR_NONE) {
            if (is_array($decodedOnce)) {
                return (string)($decodedOnce['opinion'] ?? '');
            }
            if (is_string($decodedOnce)) {
                $raw = trim($decodedOnce);
            }
        }
    }

    if (str_starts_with($raw, '{')) {
        $decodedObj = json_decode($raw, true);
        if (json_last_error() === JSON_ERROR_NONE && is_array($decodedObj)) {
            return (string)($decodedObj['opinion'] ?? '');
        }
    }

    return $raw;
}

// Configuración de conexión desde variables de entorno (compatible con TiDB Cloud, Docker y Render)
$host = getenv("DB_HOST") ?: "sql303.infinityfree.com";
$port = getenv("DB_PORT") ?: "4000";
$dbname = getenv("DB_NAME") ?: "if0_43578141_scorevault";
$user = getenv("DB_USER") ?: "if0_43578141";
$pass = getenv("DB_PASS") ?: "esteban028RERP";
$sslCa = getenv("DB_SSL_CA") ?: "/etc/ssl/certs/ca-certificates.crt";

$dsn = "mysql:host=$host;port=$port;dbname=$dbname;charset=utf8mb4";
$opciones = [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES => false,
];

if (!empty($sslCa) && file_exists($sslCa)) {
    $opciones[PDO::MYSQL_ATTR_SSL_CA] = $sslCa;
    if (defined('PDO::MYSQL_ATTR_SSL_VERIFY_SERVER_CERT')) {
        $opciones[PDO::MYSQL_ATTR_SSL_VERIFY_SERVER_CERT] = true;
    }
} elseif (defined('PDO::MYSQL_ATTR_SSL_VERIFY_SERVER_CERT')) {
    $opciones[PDO::MYSQL_ATTR_SSL_VERIFY_SERVER_CERT] = false;
}

try {
    $pdo = new PDO($dsn, $user, $pass, $opciones);
} catch (PDOException $e) {
    ob_clean();
    echo json_encode([
        "status" => "error",
        "message" => "Error de conexión a la base de datos: " . $e->getMessage()
    ]);
    exit;
}

// Decodificar el cuerpo JSON enviado por fetch
$rawInput = file_get_contents("php://input");
$datos = json_decode($rawInput, true);

// Capturar la acción prioritariamente desde la URL (?accion=...) o del cuerpo JSON
$accion = $_GET['accion'] ?? ($datos['accion'] ?? '');
$accion = trim($accion);

// Limpiar cualquier salida previa generada por configuraciones del servidor
ob_clean();

switch ($accion) {

    // --- ACCIÓN: REGISTRO DE USUARIOS ---
    case 'registro':
        $nombre = trim($datos['nombre'] ?? '');
        $email = filter_var(trim($datos['email'] ?? ''), FILTER_SANITIZE_EMAIL);
        $fecha_nacimiento = $datos['fecha_nacimiento'] ?? '';
        $password = $datos['password'] ?? '';

        if (empty($nombre) || empty($email) || empty($password)) {
            echo json_encode(["status" => "error", "message" => "Todos los campos son obligatorios."]);
            exit;
        }

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            echo json_encode(["status" => "error", "message" => "El formato del correo electrónico no es válido."]);
            exit;
        }

        if (strlen($password) < 6) {
            echo json_encode(["status" => "error", "message" => "La contraseña debe tener al menos 6 caracteres."]);
            exit;
        }

        $stmtCheck = $pdo->prepare("SELECT id FROM usuarios WHERE email = ?");
        $stmtCheck->execute([$email]);
        if ($stmtCheck->fetch()) {
            echo json_encode(["status" => "error", "message" => "El correo ya está registrado."]);
            exit;
        }

        $idAleatorio = "ID: " . mt_rand(1000000, 9999999);
        $passwordHash = password_hash($password, PASSWORD_BCRYPT);

        $stmt = $pdo->prepare("INSERT INTO usuarios (nombre, email, fecha_nacimiento, password, rol) VALUES (?, ?, ?, ?, 'usuario')");

        if ($stmt->execute([$nombre, $email, $fecha_nacimiento, $passwordHash])) {
            echo json_encode([
                "status" => "success",
                "message" => "¡Cuenta creada con éxito! Inicia sesión.",
                "custom_id" => $idAleatorio
            ]);
        } else {
            echo json_encode(["status" => "error", "message" => "No se pudo registrar al usuario."]);
        }
        break;

    // --- ACCIÓN: LOGIN ---
    case 'login':
        $email = filter_var(trim($datos['email'] ?? ''), FILTER_SANITIZE_EMAIL);
        $password = $datos['password'] ?? '';

        if (empty($email) || empty($password)) {
            echo json_encode(["status" => "error", "message" => "Ingresa tu correo y contraseña."]);
            exit;
        }

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            echo json_encode(["status" => "error", "message" => "Formato de correo electrónico inválido."]);
            exit;
        }

        $stmt = $pdo->prepare("SELECT id, nombre, email, password, rol FROM usuarios WHERE email = ?");
        $stmt->execute([$email]);
        $usuario = $stmt->fetch();

        if ($usuario && password_verify($password, $usuario['password'])) {
            $rolUsuario = $usuario['rol'] ?? 'usuario';
            $_SESSION['usuario_id'] = $usuario['id'];
            $_SESSION['usuario_nombre'] = $usuario['nombre'];
            $_SESSION['usuario_email'] = $usuario['email'];
            $_SESSION['usuario_rol'] = $rolUsuario;

            echo json_encode([
                "status" => "success",
                "message" => "Inicio de sesión exitoso.",
                "usuario" => [
                    "id" => $usuario['id'],
                    "nombre" => $usuario['nombre'],
                    "email" => $usuario['email'],
                    "rol" => $rolUsuario
                ]
            ]);
        } else {
            echo json_encode(["status" => "error", "message" => "Correo o contraseña incorrectos."]);
        }
        break;

    // --- ACCIÓN: VERIFICAR SESIÓN ACTIVA EN EL SERVIDOR ---
    case 'verificar_sesion':
        if (isset($_SESSION['usuario_id'])) {
            echo json_encode([
                "status" => "success",
                "autenticado" => true,
                "usuario" => [
                    "id" => $_SESSION['usuario_id'],
                    "nombre" => $_SESSION['usuario_nombre'],
                    "email" => $_SESSION['usuario_email'],
                    "rol" => $_SESSION['usuario_rol'] ?? 'usuario'
                ]
            ]);
        } else {
            http_response_code(401);
            echo json_encode([
                "status" => "error",
                "autenticado" => false,
                "message" => "Acceso denegado. No hay una sesión activa en el servidor."
            ]);
        }
        break;

    // --- ACCIÓN: CERRAR SESIÓN EN EL SERVIDOR (LOGOUT) ---
    case 'logout':
        $_SESSION = array();
        if (ini_get("session.use_cookies")) {
            $params = session_get_cookie_params();
            setcookie(session_name(), '', time() - 42000,
                $params["path"], $params["domain"],
                $params["secure"], $params["httponly"]
            );
        }
        session_destroy();
        echo json_encode(["status" => "success", "message" => "Sesión cerrada correctamente en el servidor."]);
        break;

    // --- ACCIÓN: OBTENER PERFIL DEL USUARIO ---
    case 'obtener_perfil':
        $usuario = trim($_GET['usuario'] ?? '');
        $usuario_id = $_GET['id'] ?? '';

        try {
            if (!empty($usuario_id)) {
                $stmt = $pdo->prepare("SELECT id, nombre, email, avatar, generos, top4, rol FROM usuarios WHERE id = ?");
                $stmt->execute([$usuario_id]);
            } else {
                $stmt = $pdo->prepare("SELECT id, nombre, email, avatar, generos, top4, rol FROM usuarios WHERE nombre = ?");
                $stmt->execute([$usuario]);
            }
            $perfil = $stmt->fetch();

            if ($perfil) {
                echo json_encode([
                    "status" => "success",
                    "perfil" => [
                        "id" => $perfil['id'],
                        "nombre" => $perfil['nombre'],
                        "avatar" => $perfil['avatar'] ?? "",
                        "generos" => !empty($perfil['generos']) ? json_decode($perfil['generos'], true) : [],
                        "top4" => !empty($perfil['top4']) ? json_decode($perfil['top4'], true) : [],
                        "rol" => $perfil['rol'] ?? 'usuario'
                    ]
                ]);
            } else {
                echo json_encode(["status" => "error", "message" => "Usuario no encontrado."]);
            }
        } catch (Exception $e) {
            echo json_encode(["status" => "error", "message" => $e->getMessage()]);
        }
        break;

    // --- ACCIÓN: GUARDAR PERFIL DEL USUARIO ---
    case 'guardar_perfil':
        $usuario_actual = trim($datos['usuario_actual'] ?? '');
        $nuevo_nombre = trim($datos['nuevo_nombre'] ?? '');
        $avatar = $datos['avatar'] ?? null;
        $generos = json_encode($datos['generos'] ?? []);
        $top4 = json_encode($datos['top4'] ?? []);

        if (empty($usuario_actual) || empty($nuevo_nombre)) {
            echo json_encode(["status" => "error", "message" => "El nombre de usuario es obligatorio."]);
            exit;
        }

        try {
            if ($usuario_actual !== $nuevo_nombre) {
                $pdo->prepare("UPDATE resenas SET usuario = ? WHERE usuario = ?")->execute([$nuevo_nombre, $usuario_actual]);
                $pdo->prepare("UPDATE wishlist SET usuario = ? WHERE usuario = ?")->execute([$nuevo_nombre, $usuario_actual]);
            }

            if ($avatar !== null && $avatar !== '') {
                $stmt = $pdo->prepare("UPDATE usuarios SET nombre = ?, avatar = ?, generos = ?, top4 = ? WHERE nombre = ?");
                $stmt->execute([$nuevo_nombre, $avatar, $generos, $top4, $usuario_actual]);
            } else {
                $stmt = $pdo->prepare("UPDATE usuarios SET nombre = ?, generos = ?, top4 = ? WHERE nombre = ?");
                $stmt->execute([$nuevo_nombre, $generos, $top4, $usuario_actual]);
            }

            $_SESSION['usuario_nombre'] = $nuevo_nombre;
            echo json_encode(["status" => "success", "message" => "¡Perfil guardado en la base de datos!"]);
        } catch (Exception $e) {
            echo json_encode(["status" => "error", "message" => "Error al guardar perfil: " . $e->getMessage()]);
        }
        break;

    // --- ACCIÓN: OBTENER USUARIOS DE LA COMUNIDAD ---
    case 'obtener_comunidad':
        try {
            $stmt = $pdo->query("SELECT id, nombre, avatar, generos, top4 FROM usuarios ORDER BY id ASC");
            $filas = $stmt->fetchAll();
            $usuarios = [];

            foreach ($filas as $fila) {
                $usuarios[] = [
                    "id" => $fila['id'],
                    "nombre" => $fila['nombre'],
                    "avatar" => $fila['avatar'] ?? "",
                    "generos" => !empty($fila['generos']) ? json_decode($fila['generos'], true) : [],
                    "top4" => !empty($fila['top4']) ? json_decode($fila['top4'], true) : []
                ];
            }

            echo json_encode(["status" => "success", "usuarios" => $usuarios]);
        } catch (Exception $e) {
            echo json_encode(["status" => "error", "usuarios" => []]);
        }
        break;

    // --- ACCIÓN: OBTENER CATÁLOGO DESDE LA BD ---
    case 'obtener_catalogo':
        try {
            $stmt = $pdo->query("SELECT id, codigo_id, titulo, anio, plataformas, generos, banner, portada, descripcion FROM juegos ORDER BY id ASC");
            $filas = $stmt->fetchAll();
            $juegos = [];

            foreach ($filas as $f) {
                $plats = json_decode($f['plataformas'] ?? '[]', true);
                $gens = json_decode($f['generos'] ?? '[]', true);

                $juegos[] = [
                    "id" => $f['codigo_id'],
                    "db_id" => $f['id'],
                    "titulo" => $f['titulo'],
                    "anio" => (string)($f['anio'] ?? ''),
                    "plataformas" => is_array($plats) ? $plats : [],
                    "generos" => is_array($gens) ? $gens : [],
                    "banner" => $f['banner'] ?? '',
                    "portada" => $f['portada'] ?? '',
                    "descripcion" => $f['descripcion'] ?? ''
                ];
            }

            echo json_encode(["status" => "success", "juegos" => $juegos]);
        } catch (PDOException $e) {
            echo json_encode(["status" => "error", "juegos" => [], "message" => $e->getMessage()]);
        }
        break;

    // --- ACCIÓN: SUBIR IMAGEN DE PORTADA O BANNER (SOLO ADMIN) ---
    case 'subir_imagen_juego':
        $usuario_nombre = trim($datos['usuario'] ?? ($_SESSION['usuario_nombre'] ?? ''));
        $imagen_base64 = $datos['imagen'] ?? '';
        $tipo = preg_replace('/[^a-zA-Z0-9_-]/', '', $datos['tipo'] ?? 'portada');

        if (empty($usuario_nombre) || empty($imagen_base64)) {
            echo json_encode(["status" => "error", "message" => "Faltan datos para subir la imagen."]);
            exit;
        }

        try {
            $stmtRol = $pdo->prepare("SELECT rol FROM usuarios WHERE nombre = ?");
            $stmtRol->execute([$usuario_nombre]);
            $u = $stmtRol->fetch();

            if (!$u || ($u['rol'] ?? 'usuario') !== 'admin') {
                http_response_code(403);
                echo json_encode(["status" => "error", "message" => "Acceso denegado: solo el administrador puede subir imágenes."]);
                exit;
            }

            $ext = 'jpg';
            if (preg_match('/^data:image\/(png|jpeg|jpg|webp);base64,/i', $imagen_base64, $matches)) {
                $ext = strtolower($matches[1]);
                if ($ext === 'jpeg') $ext = 'jpg';
                $imagen_base64 = substr($imagen_base64, strpos($imagen_base64, ',') + 1);
            }

            $binario = base64_decode($imagen_base64);
            if ($binario === false || strlen($binario) === 0) {
                echo json_encode(["status" => "error", "message" => "Archivo de imagen no válido."]);
                exit;
            }

            $carpeta = __DIR__ . '/uploads/juegos';
            if (!is_dir($carpeta)) {
                mkdir($carpeta, 0777, true);
            }

            $nombreArchivo = $tipo . '_' . time() . '_' . mt_rand(1000, 9999) . '.' . $ext;
            $rutaFisica = $carpeta . '/' . $nombreArchivo;

            if (file_put_contents($rutaFisica, $binario) === false) {
                echo json_encode(["status" => "error", "message" => "No se pudo guardar el archivo en el servidor."]);
                exit;
            }

            echo json_encode([
                "status" => "success",
                "ruta" => "./uploads/juegos/" . $nombreArchivo
            ]);
        } catch (Exception $e) {
            echo json_encode(["status" => "error", "message" => "Error al subir imagen: " . $e->getMessage()]);
        }
        break;

    // --- ACCIÓN: AGREGAR JUEGO (SOLO ADMIN) ---
    case 'agregar_juego':
        $usuario_nombre = trim($datos['usuario'] ?? ($_SESSION['usuario_nombre'] ?? ''));
        $codigo_id = strtoupper(trim($datos['codigo_id'] ?? $datos['id'] ?? ''));
        $titulo = trim($datos['titulo'] ?? '');
        $anio = trim((string)($datos['anio'] ?? ''));
        $plataformas = $datos['plataformas'] ?? [];
        $generos = $datos['generos'] ?? [];
        $banner = trim($datos['banner'] ?? '');
        $portada = trim($datos['portada'] ?? '');
        $descripcion = trim($datos['descripcion'] ?? '');

        if (empty($usuario_nombre) || empty($titulo)) {
            echo json_encode(["status" => "error", "message" => "El título del juego es obligatorio."]);
            exit;
        }

        if (empty($codigo_id)) {
            $limpio = preg_replace('/[^A-Za-z0-9]/', '', strtoupper($titulo));
            $codigo_id = substr($limpio, 0, 10) . rand(10, 99);
        }

        if (is_string($plataformas)) {
            $plataformas = array_values(array_filter(array_map('trim', explode(',', $plataformas))));
        }
        if (is_string($generos)) {
            $generos = array_values(array_filter(array_map('trim', explode(',', $generos))));
        }

        try {
            $stmtRol = $pdo->prepare("SELECT rol FROM usuarios WHERE nombre = ?");
            $stmtRol->execute([$usuario_nombre]);
            $u = $stmtRol->fetch();

            if (!$u || ($u['rol'] ?? 'usuario') !== 'admin') {
                http_response_code(403);
                echo json_encode(["status" => "error", "message" => "Acceso denegado: solo el administrador puede agregar juegos."]);
                exit;
            }

            $stmt = $pdo->prepare("INSERT INTO juegos (codigo_id, titulo, anio, plataformas, generos, banner, portada, descripcion) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
            $stmt->execute([
                $codigo_id,
                $titulo,
                $anio,
                json_encode($plataformas, JSON_UNESCAPED_UNICODE),
                json_encode($generos, JSON_UNESCAPED_UNICODE),
                $banner,
                $portada,
                $descripcion
            ]);

            echo json_encode([
                "status" => "success",
                "message" => "¡Juego agregado al catálogo con éxito!",
                "juego" => [
                    "id" => $codigo_id,
                    "titulo" => $titulo,
                    "anio" => $anio,
                    "plataformas" => $plataformas,
                    "generos" => $generos,
                    "banner" => $banner,
                    "portada" => $portada,
                    "descripcion" => $descripcion
                ]
            ]);
        } catch (PDOException $e) {
            if ($e->getCode() == 23000) {
                echo json_encode(["status" => "error", "message" => "Ya existe un juego con ese ID ($codigo_id)."]);
            } else {
                echo json_encode(["status" => "error", "message" => "Error al guardar el juego: " . $e->getMessage()]);
            }
        }
        break;

    // --- ACCIÓN: EDITAR JUEGO (SOLO ADMIN) ---
    case 'editar_juego':
        $usuario_nombre = trim($datos['usuario'] ?? ($_SESSION['usuario_nombre'] ?? ''));
        $db_id = intval($datos['db_id'] ?? 0);
        $codigo_id = strtoupper(trim($datos['codigo_id'] ?? $datos['id'] ?? ''));
        $titulo = trim($datos['titulo'] ?? '');
        $anio = trim((string)($datos['anio'] ?? ''));
        $plataformas = $datos['plataformas'] ?? [];
        $generos = $datos['generos'] ?? [];
        $banner = trim($datos['banner'] ?? '');
        $portada = trim($datos['portada'] ?? '');
        $descripcion = trim($datos['descripcion'] ?? '');

        if (empty($usuario_nombre) || empty($titulo) || ($db_id <= 0 && empty($codigo_id))) {
            echo json_encode(["status" => "error", "message" => "Faltan datos obligatorios para actualizar el juego."]);
            exit;
        }

        if (is_string($plataformas)) {
            $plataformas = array_values(array_filter(array_map('trim', explode(',', $plataformas))));
        }
        if (is_string($generos)) {
            $generos = array_values(array_filter(array_map('trim', explode(',', $generos))));
        }

        try {
            $stmtRol = $pdo->prepare("SELECT rol FROM usuarios WHERE nombre = ?");
            $stmtRol->execute([$usuario_nombre]);
            $u = $stmtRol->fetch();

            if (!$u || ($u['rol'] ?? 'usuario') !== 'admin') {
                http_response_code(403);
                echo json_encode(["status" => "error", "message" => "Acceso denegado: solo el administrador puede editar juegos."]);
                exit;
            }

            if ($db_id > 0) {
                $stmtActual = $pdo->prepare("SELECT id, codigo_id FROM juegos WHERE id = ?");
                $stmtActual->execute([$db_id]);
            } else {
                $stmtActual = $pdo->prepare("SELECT id, codigo_id FROM juegos WHERE codigo_id = ?");
                $stmtActual->execute([$codigo_id]);
            }
            $juegoActual = $stmtActual->fetch();

            if (!$juegoActual) {
                echo json_encode(["status" => "error", "message" => "El juego no existe en la base de datos."]);
                exit;
            }

            $idRegistro = intval($juegoActual['id']);
            $codigoAnterior = $juegoActual['codigo_id'];
            $nuevoCodigo = !empty($codigo_id) ? $codigo_id : $codigoAnterior;

            $stmtUpd = $pdo->prepare("UPDATE juegos SET codigo_id = ?, titulo = ?, anio = ?, plataformas = ?, generos = ?, banner = ?, portada = ?, descripcion = ? WHERE id = ?");
            $stmtUpd->execute([
                $nuevoCodigo,
                $titulo,
                $anio,
                json_encode($plataformas, JSON_UNESCAPED_UNICODE),
                json_encode($generos, JSON_UNESCAPED_UNICODE),
                $banner,
                $portada,
                $descripcion,
                $idRegistro
            ]);

            if ($codigoAnterior !== $nuevoCodigo) {
                $pdo->prepare("UPDATE resenas SET juego_id = ? WHERE juego_id = ?")->execute([$nuevoCodigo, $codigoAnterior]);
                $pdo->prepare("UPDATE wishlist SET juego_id = ? WHERE juego_id = ?")->execute([$nuevoCodigo, $codigoAnterior]);
            }

            echo json_encode([
                "status" => "success",
                "message" => "¡Juego actualizado con éxito!",
                "juego" => [
                    "id" => $nuevoCodigo,
                    "db_id" => $idRegistro,
                    "titulo" => $titulo,
                    "anio" => $anio,
                    "plataformas" => $plataformas,
                    "generos" => $generos,
                    "banner" => $banner,
                    "portada" => $portada,
                    "descripcion" => $descripcion
                ]
            ]);
        } catch (PDOException $e) {
            if ($e->getCode() == 23000) {
                echo json_encode(["status" => "error", "message" => "Ya existe otro juego con ese ID ($codigo_id)."]);
            } else {
                echo json_encode(["status" => "error", "message" => "Error al actualizar el juego: " . $e->getMessage()]);
            }
        }
        break;

    // --- ACCIÓN: ELIMINAR JUEGO (SOLO ADMIN) ---
    case 'eliminar_juego':
        $usuario_nombre = trim($datos['usuario'] ?? ($_SESSION['usuario_nombre'] ?? ''));
        $db_id = intval($datos['db_id'] ?? 0);
        $codigo_id = strtoupper(trim($datos['codigo_id'] ?? $datos['id'] ?? ''));

        if (empty($usuario_nombre) || ($db_id <= 0 && empty($codigo_id))) {
            echo json_encode(["status" => "error", "message" => "Datos incompletos para eliminar el juego."]);
            exit;
        }

        try {
            $stmtRol = $pdo->prepare("SELECT rol FROM usuarios WHERE nombre = ?");
            $stmtRol->execute([$usuario_nombre]);
            $u = $stmtRol->fetch();

            if (!$u || ($u['rol'] ?? 'usuario') !== 'admin') {
                http_response_code(403);
                echo json_encode(["status" => "error", "message" => "Acceso denegado: solo el administrador puede eliminar juegos."]);
                exit;
            }

            if ($db_id > 0) {
                $stmt = $pdo->prepare("DELETE FROM juegos WHERE id = ?");
                $stmt->execute([$db_id]);
            } else {
                $stmt = $pdo->prepare("DELETE FROM juegos WHERE codigo_id = ?");
                $stmt->execute([$codigo_id]);
            }

            echo json_encode(["status" => "success", "message" => "Juego eliminado del catálogo."]);
        } catch (PDOException $e) {
            echo json_encode(["status" => "error", "message" => "Error al eliminar el juego: " . $e->getMessage()]);
        }
        break;

    // --- ACCIÓN: JUEGOS DESTACADOS ---
    case 'obtener_juegos_destacados':
        try {
            $stmt = $pdo->query("SELECT id, codigo_id, titulo, anio, plataformas, generos, banner, portada FROM juegos ORDER BY id ASC LIMIT 6");
            $filas = $stmt->fetchAll();
            $juegos = [];

            foreach ($filas as $f) {
                $plats = json_decode($f['plataformas'] ?? '[]', true);
                $gens = json_decode($f['generos'] ?? '[]', true);
                $juegos[] = [
                    "id" => $f['codigo_id'],
                    "titulo" => $f['titulo'],
                    "anio" => (string)($f['anio'] ?? ''),
                    "plataformas" => is_array($plats) ? $plats : [],
                    "generos" => is_array($gens) ? $gens : [],
                    "banner" => $f['banner'] ?? '',
                    "portada" => $f['portada'] ?? ''
                ];
            }

            echo json_encode(["status" => "success", "juegos" => $juegos]);
        } catch (PDOException $e) {
            echo json_encode(["status" => "success", "juegos" => []]);
        }
        break;

    // --- ACCIÓN: GESTIÓN DE RESEÑAS ---
    case 'resenas':
        $juego_id = $_GET['juego_id'] ?? '';
        $usuario = $_GET['usuario'] ?? '';

        try {
            if (!empty($juego_id) && !empty($usuario)) {
                $stmt = $pdo->prepare("SELECT * FROM resenas WHERE juego_id = ? AND usuario = ? ORDER BY id DESC");
                $stmt->execute([$juego_id, $usuario]);
            } elseif (!empty($juego_id)) {
                $stmt = $pdo->prepare("SELECT * FROM resenas WHERE juego_id = ? ORDER BY id DESC");
                $stmt->execute([$juego_id]);
            } elseif (!empty($usuario)) {
                $stmt = $pdo->prepare("SELECT * FROM resenas WHERE usuario = ? ORDER BY id DESC");
                $stmt->execute([$usuario]);
            } else {
                $stmt = $pdo->query("SELECT * FROM resenas ORDER BY id DESC");
            }
            $resenas = $stmt->fetchAll();
            echo json_encode($resenas);
        } catch (Exception $e) {
            echo json_encode([]);
        }
        break;

    case 'guardar_resena':
        $juego_id = $datos['juego_id'] ?? '';
        $usuario = $datos['usuario'] ?? '';
        $calificacion = $datos['calificacion'] ?? 0;
        $comentario = $datos['comentario'] ?? '';

        if (empty($juego_id) || empty($usuario)) {
            echo json_encode(["status" => "error", "message" => "Datos incompletos para guardar la reseña."]);
            exit;
        }

        $opinionExtraida = extraerTextoOpinion($comentario);
        if (contieneLenguajeOfensivo($opinionExtraida)) {
            http_response_code(400);
            echo json_encode([
                "status" => "error",
                "message" => "Tu reseña contiene lenguaje ofensivo o no permitido. Edítala para poder publicarla."
            ]);
            exit;
        }

        try {
            $stmtCheck = $pdo->prepare("SELECT id FROM resenas WHERE juego_id = ? AND usuario = ?");
            $stmtCheck->execute([$juego_id, $usuario]);

            if ($stmtCheck->fetch()) {
                $stmtUpdate = $pdo->prepare("UPDATE resenas SET calificacion = ?, comentario = ? WHERE juego_id = ? AND usuario = ?");
                $stmtUpdate->execute([$calificacion, $comentario, $juego_id, $usuario]);
            } else {
                $stmtInsert = $pdo->prepare("INSERT INTO resenas (juego_id, usuario, calificacion, comentario) VALUES (?, ?, ?, ?)");
                $stmtInsert->execute([$juego_id, $usuario, $calificacion, $comentario]);
            }

            echo json_encode(["status" => "success", "message" => "¡Reseña guardada con éxito!"]);
        } catch (Exception $e) {
            echo json_encode(["status" => "error", "message" => "Error al guardar en la base de datos."]);
        }
        break;

    case 'eliminar_resena':
        $juego_id = $datos['juego_id'] ?? '';
        $usuario = $datos['usuario'] ?? '';

        try {
            $stmt = $pdo->prepare("DELETE FROM resenas WHERE juego_id = ? AND usuario = ?");
            $stmt->execute([$juego_id, $usuario]);
            echo json_encode(["status" => "success", "message" => "Reseña eliminada."]);
        } catch (Exception $e) {
            echo json_encode(["status" => "error", "message" => "No se pudo eliminar."]);
        }
        break;

    // --- ACCIÓN: LISTA DE DESEOS (WISHLIST) ---
    case 'wishlist':
        $usuario = $_GET['usuario'] ?? '';
        try {
            $stmt = $pdo->prepare("SELECT juego_id FROM wishlist WHERE usuario = ?");
            $stmt->execute([$usuario]);
            $ids = $stmt->fetchAll(PDO::FETCH_COLUMN);
            echo json_encode($ids);
        } catch (Exception $e) {
            echo json_encode([]);
        }
        break;

    case 'guardar_wishlist':
        $usuario = $datos['usuario'] ?? '';
        $juego_id = $datos['juego_id'] ?? '';
        try {
            $stmt = $pdo->prepare("INSERT IGNORE INTO wishlist (usuario, juego_id) VALUES (?, ?)");
            $stmt->execute([$usuario, $juego_id]);
            echo json_encode(["status" => "success"]);
        } catch (Exception $e) {
            echo json_encode(["status" => "error"]);
        }
        break;

    case 'quitar_wishlist':
        $usuario = $datos['usuario'] ?? '';
        $juego_id = $datos['juego_id'] ?? '';
        try {
            $stmt = $pdo->prepare("DELETE FROM wishlist WHERE usuario = ? AND juego_id = ?");
            $stmt->execute([$usuario, $juego_id]);
            echo json_encode(["status" => "success"]);
        } catch (Exception $e) {
            echo json_encode(["status" => "error"]);
        }
        break;

    default:
        echo json_encode([
            "status" => "error",
            "message" => "Acción no válida o no recibida.",
            "accion_recibida" => $accion
        ]);
        break;
}
?>
```[cite: 7, 9]

<Steps>
  <Step title="Sube este api.php a GitHub">
    Guarda el archivo en tu repositorio y haz commit/push del cambio[cite: 9].
    *Verification:* En GitHub ves que el archivo `api.php` contiene `$sslCa = getenv("DB_SSL_CA") ?: "/etc/ssl/certs/ca-certificates.crt";`.
  </Step>
  <Step title="Despliega el último commit en Render">
    En Render, ve a **Manual Deploy -> Deploy latest commit** para que recompila la imagen con el nuevo `api.php`[cite: 7].
    *Verification:* El despliegue finaliza en **Live** y el error `1105` deja de aparecer al iniciar sesión[cite: 7, 8].
  </Step>
  <Step title="Revisa index y la consola si las imágenes no cargan">
    Abre `index` y revisa qué rutas devuelven `portada` y `banner` en `api.php?accion=obtener_catalogo` o qué errores 404 aparecen en la consola del navegador[cite: 7, 8].
    *Verification:* Identificas si la ruta apunta a un archivo inexistente en el contenedor o a una URL externa.
  </Step>
</Steps>

<FollowUp label="Want me to help diagnose why the game images still do not load in index?" query="The database connection works now, help me check why the game images do not load in index."/>
