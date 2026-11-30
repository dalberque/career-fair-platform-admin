<?php

declare(strict_types=1);

$config = require __DIR__ . '/../config/app.php';

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
//if incorrect request, terminate with HTTP 403 status code
if ($origin !== '') {
    if (!in_array($origin, $config['allowed_origins'], true)) {
        http_response_code(403);
        exit;
    }
    header("Access-Control-Allow-Origin: {$origin}");
    header('Vary: Origin');
}

header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
header('Access-Control-Max-Age: 86400');

//handle browser preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}
