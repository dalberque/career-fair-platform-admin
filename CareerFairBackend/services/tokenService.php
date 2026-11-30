<?php

declare(strict_types=1);

class TokenService
{
    private const TOKEN_LIFETIME_DAYS = 30;

    //generate and store a new auth token for the user
    public static function create(PDO $pdo, int $userId): array
    {
        // Generate a cryptographically secure random token.
        $token = bin2hex(random_bytes(32));

        // Store only the SHA-256 hash of the token.
        $tokenHash = hash('sha256', $token);

        // Calculate expiration time in UTC.
        $now = new DateTimeImmutable(
            'now',
            new DateTimeZone('UTC')
        );

        $expiresAt = $now
            ->modify('+' . self::TOKEN_LIFETIME_DAYS . ' days')
            ->format('Y-m-d H:i:s');

        // Capture request information.
        $ipAddress = $_SERVER['REMOTE_ADDR'] ?? null;

        $userAgent = $_SERVER['HTTP_USER_AGENT'] ?? null;

        if ($ipAddress !== null) {
            $ipAddress = substr($ipAddress, 0, 45);
        }

        if ($userAgent !== null) {
            $userAgent = substr($userAgent, 0, 500);
        }

        // Insert the hashed token into the database.
        $statement = $pdo->prepare("
            INSERT INTO user_sessions (
                user_id,
                session_token_hash,
                ip_address,
                user_agent,
                last_activity_at,
                expires_at
            )
            VALUES (
                :user_id,
                :token_hash,
                :ip_address,
                :user_agent,
                UTC_TIMESTAMP(),
                :expires_at
            )
        ");

        $statement->execute([
            'user_id' => $userId,
            'token_hash' => $tokenHash,
            'ip_address' => $ipAddress,
            'user_agent' => $userAgent,
            'expires_at' => $expiresAt,
        ]);

        // Return the original token only to the API caller.
        return [
            'token' => $token,
            'expires_at' => $expiresAt,
        ];
    }
}
