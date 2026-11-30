<?php

declare(strict_types=1);

return [
    'name' => 'CareerFair Africa API',

    'version' => 'v1',

    'environment' => getenv('APP_ENV') ?: 'development',

    'debug' => (getenv('APP_DEBUG') ?: 'false') === 'true',

    /*
     * Browser origins allowed to access the API.
     *
     * Add your actual web application's origin here
     * if it uses a different host or port.
     */
    'allowed_origins' => [
        'http://localhost',
        'http://127.0.0.1',
        'http://localhost:5500',
        'http://127.0.0.1:5500',
        'http://localhost:8080',
        'http://127.0.0.1:8080',
    ],
];
