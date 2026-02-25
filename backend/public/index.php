<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: OPTIONS,GET,POST,PUT,DELETE");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit;
}

require_once "../core/Database.php";
require_once "../core/Router.php";
require_once "../core/Controller.php";
require_once "../core/Model.php";
require_once "../core/Env.php";

// Load environment variables
Env::load(__DIR__ . '/../.env');

$router = new Router();

// Load API routes
require_once "../routes/api.php";

$url = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$method = $_SERVER['REQUEST_METHOD'];

// Handle potential subdirectory in URL dynamically
$scriptName = $_SERVER['SCRIPT_NAME']; // e.g., /FanForteRealty/backend/public/index.php
$basePath = dirname($scriptName);      // e.g., /FanForteRealty/backend/public
$url = str_replace($basePath, '', $url);

if ($url === '' || $url === '/') $url = '/';

// Ensure URL starts with / for cases where replace leaves it empty
if (strpos($url, '/') !== 0) {
    $url = '/' . $url;
}

try {
    $router->dispatch($url, $method);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => $e->getMessage()]);
}
