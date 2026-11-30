<?php

class AuthMiddleware
{
    // Authenticate a request using its Bearer token & Returns the authenticated user's information.
  
    public static function authenticate(PDO $pdo): array
    {
        $token = self::getBearerToken();

        if ($token === null) {
            header('WWW-Authenticate: Bearer realm="CareerFair API"');

            apiResponse(
                false,
                'Authentication token is required.',
                null,
                401
            );
        }

        // Hash the supplied token before looking it up.
        $tokenHash = hash('sha256', $token);

        // Find a valid session belonging to an active user.
        $statement = $pdo->prepare("
            SELECT
                us.id AS session_id,
                us.user_id,
                u.full_name,
                u.email,
                u.account_status
            FROM user_sessions us
            INNER JOIN users u ON u.id = us.user_id
            WHERE us.session_token_hash = :token_hash
              AND us.revoked_at IS NULL
              AND us.expires_at > UTC_TIMESTAMP()
            LIMIT 1
        ");

        $statement->execute([
            'token_hash' => $tokenHash
        ]);

        $session = $statement->fetch(PDO::FETCH_ASSOC);

        if (!$session) {
            header('WWW-Authenticate: Bearer realm="CareerFair API"');

            apiResponse(
                false,
                'Invalid or expired authentication token.',
                null,
                401
            );
        }

        // Ensure the account is still active.
        if ($session['account_status'] !== 'active') {
            apiResponse(
                false,
                'Your account is not currently active.',
                null,
                403
            );
        }

        // Retrieve the user's assigned roles.
        $roleStatement = $pdo->prepare("
            SELECT r.name
            FROM user_roles ur
            INNER JOIN roles r ON r.id = ur.role_id
            WHERE ur.user_id = :user_id
        ");

        $roleStatement->execute([
            'user_id' => $session['user_id']
        ]);

        $roles = $roleStatement->fetchAll(PDO::FETCH_COLUMN);

        // Update session activity.
        $activityStatement = $pdo->prepare("
            UPDATE user_sessions
            SET last_activity_at = UTC_TIMESTAMP()
            WHERE id = :session_id
        ");

        $activityStatement->execute([
            'session_id' => $session['session_id']
        ]);

        // Return authenticated user information.
        return [
            'id' => (int) $session['user_id'],
            'session_id' => (int) $session['session_id'],
            'full_name' => $session['full_name'],
            'email' => $session['email'],
            'roles' => $roles,
        ];
    }

    // Require that the authenticated user has at least one of the specified roles.
    public static function requireRole(
        array $user,
        array $allowedRoles
    ): void {
        $userRoles = $user['roles'] ?? [];

        if (empty(array_intersect($userRoles, $allowedRoles))) {
            apiResponse(
                false,
                'You do not have permission to access this resource.',
                null,
                403
            );
        }
    }

    // Extract the Bearer token from the Authorization header.
    private static function getBearerToken(): ?string
    {
        $authorization = $_SERVER['HTTP_AUTHORIZATION']
            ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION']
            ?? '';

        // Fallback for Apache configurations.
        if ($authorization === '' && function_exists('getallheaders')) {
            $headers = getallheaders();

            foreach ($headers as $name => $value) {
                if (strtolower($name) === 'authorization') {
                    $authorization = $value;
                    break;
                }
            }
        }

        if (!preg_match(
            '/^Bearer\s+([a-f0-9]{64})$/i',
            trim($authorization),
            $matches
        )) {
            return null;
        }

        return $matches[1];
    }
}
