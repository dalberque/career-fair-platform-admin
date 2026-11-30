<?php

declare(strict_types=1);

class AuthController
{
    //authenticate a user and create a session
    public static function login(PDO $pdo): never
    {
        // Read the incoming JSON request.
        $input = json_decode(
            file_get_contents('php://input'),
            true
        );

        if (!is_array($input)) {
            apiResponse(false, 'Invalid JSON request.', null, 400);
        }

        $email = strtolower(trim($input['email'] ?? ''));
        $password = $input['password'] ?? '';

        // Validate required fields.
        if (
            $email === '' ||
            !filter_var($email, FILTER_VALIDATE_EMAIL) ||
            !is_string($password) ||
            $password === ''
        ) {
            apiResponse(
                false,
                'A valid email and password are required.',
                null,
                422
            );
        }

        // Retrieve the account.
        $statement = $pdo->prepare("
            SELECT
                id,
                full_name,
                email,
                password_hash,
                account_status,
                email_verified_at
            FROM users
            WHERE email = :email
            LIMIT 1
        ");

        $statement->execute(['email' => $email]);

        $user = $statement->fetch(PDO::FETCH_ASSOC);

        // Use a generic response to avoid revealing account existence.
        if (
            !$user ||
            !password_verify($password, $user['password_hash'])
        ) {
            apiResponse(
                false,
                'Invalid email or password.',
                null,
                401
            );
        }

        // Only active accounts can log in.
        if ($user['account_status'] !== 'active') {
            apiResponse(
                false,
                'Your account is not currently active.',
                null,
                403
            );
        }

        // Require verified email addresses.
        if ($user['email_verified_at'] === null) {
            apiResponse(
                false,
                'Please verify your email before logging in.',
                null,
                403
            );
        }

        // Retrieve all assigned roles.
        $roleStatement = $pdo->prepare("
            SELECT r.name
            FROM user_roles ur
            INNER JOIN roles r ON r.id = ur.role_id
            WHERE ur.user_id = :user_id
        ");

        $roleStatement->execute([
            'user_id' => $user['id']
        ]);

        $roles = $roleStatement->fetchAll(PDO::FETCH_COLUMN);

        // Create an authentication session.
        $session = TokenService::create(
            $pdo,
            (int) $user['id']
        );

        // Update the last login timestamp.
        $updateStatement = $pdo->prepare("
            UPDATE users
            SET last_login_at = UTC_TIMESTAMP()
            WHERE id = :user_id
        ");

        $updateStatement->execute([
            'user_id' => $user['id']
        ]);

        // Return the authenticated user and token.
        apiResponse(
            true,
            'Login successful.',
            [
                'user' => [
                    'id' => (int) $user['id'],
                    'full_name' => $user['full_name'],
                    'email' => $user['email'],
                    'roles' => $roles,
                ],
                'access_token' => $session['token'],
                'token_type' => 'Bearer',
                'expires_at' => $session['expires_at'],
            ]
        );
    }

    //retrieve the currently authenticated user
    public static function me(PDO $pdo): never
    {
        // Authenticate the request using its Bearer token.
        $user = AuthMiddleware::authenticate($pdo);

        // Return the authenticated user's information.
        apiResponse(
            true,
            'Authenticated user retrieved successfully.',
            [
                'user' => $user
            ]
        );
    }


    // Log out the currently authenticated user.
    public static function logout(PDO $pdo): never
    {
        // Authenticate the current request.
        $user = AuthMiddleware::authenticate($pdo);

        // Revoke the current authentication session.
        $statement = $pdo->prepare("
            UPDATE user_sessions
            SET revoked_at = UTC_TIMESTAMP()
            WHERE id = :session_id
              AND revoked_at IS NULL
        ");

        $statement->execute([
            'session_id' => $user['session_id']
        ]);

        // Return the logout confirmation.
        apiResponse(
            true,
            'Logout successful.',
            null
        );
    }

}
