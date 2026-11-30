<?php
// define a general format for AP>I responses, including success status, message, and optional data payload
declare(strict_types=1);

function apiResponse(
    bool $success,
    string $message,
    mixed $data = null,
    int $statusCode = 200
): never {

    http_response_code($statusCode);

    header('Content-Type: application/json; charset=utf-8');

    $response = [
        'success' => $success,
        'message' => $message,
        'data' => $data,
    ];

    echo json_encode(
        $response,
        JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES
    );

    exit;
}
