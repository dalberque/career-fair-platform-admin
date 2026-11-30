
<?php

// Load authentication services.
require_once __DIR__ . '/../../services/tokenService.php';

//Load authentication middleware.
require_once __DIR__ . '/../../middleware/authMiddleware.php';

// Load controllers.
require_once __DIR__ . '/../../controllers/healthController.php';
require_once __DIR__ . '/../../controllers/authController.php';

// Create the router.
$router = new Router();

// Health check.
$router->get(
    '/api/v1/health',
    [HealthController::class, 'check']
);

// Authentication.
$router->post(
    '/api/v1/auth/login',
    [AuthController::class, 'login']
);

//retrieve the authenticated user
$router->get(
    '/api/v1/auth/me',
    [AuthController::class, 'me']
);

// Log out the currently authenticated user.
$router->post(
    '/api/v1/auth/logout',
    [AuthController::class, 'logout']
);

// Return the configured router.
return $router;
