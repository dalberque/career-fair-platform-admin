<?php

declare(strict_types=1);

//load the application config
$config = require __DIR__ . '/../config/app.php';

//load shared helpers and middleware
require_once __DIR__ . '/../helpers/response.php';

require_once __DIR__ . '/../middleware/cors.php';

//load core classes
require_once __DIR__ . '/../core/router.php';

//load the database connection
require_once __DIR__ . '/../config/database.php';

// Resolve the API path.
$requestUri = parse_url(
    $_SERVER['REQUEST_URI'],
    PHP_URL_PATH
);

// Locate the API version prefix in the original request URL.
$apiPrefixPosition = strpos($requestUri, '/api/v1');

if ($apiPrefixPosition === false) {
    apiResponse(false, 'API endpoint not found.', null, 404);
}

$path = substr($requestUri, $apiPrefixPosition);

$method = $_SERVER['REQUEST_METHOD'];

//load api routes
$router = require __DIR__ . '/../api/v1/routes.php';

//dispatch request to the appropriate route handler
$router->dispatch(
    $method,
    $path,
    $pdo
);
