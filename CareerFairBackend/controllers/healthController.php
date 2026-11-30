<?php

declare(strict_types=1);

class HealthController
{
    public static function check(PDO $pdo): never
    {
        try {

            $pdo->query('SELECT 1');

            apiResponse(
                true,
                'CareerFair Africa API is operational.',
                [
                    'api' => 'CareerFair Africa API',
                    'version' => 'v1',
                    'environment' => 'development',
                    'database' => 'connected',
                ]
            );

        } catch (PDOException $exception) {

            error_log(
                'Health check failed: ' . $exception->getMessage()
            );

            apiResponse(
                false,
                'Database connection unavailable.',
                null,
                503
            );
        }
    }
}
