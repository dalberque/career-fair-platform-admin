<?php
declare(strict_types=1);

// This script must only run from the command line, never through a web server.
if (PHP_SAPI !== 'cli' || !defined('STDIN')) {
    if (PHP_SAPI !== 'cli') {
        http_response_code(403);
    }
    exit("Access denied.\n");
}

// Load the existing database connection.
require_once __DIR__ . '/../config/database.php';

/**
 * Read a password without displaying it in the terminal.
 */
function readSecret(string $prompt): string
{
    echo $prompt;

    system('stty -echo');

    try {
        $value = fgets(STDIN);
    } finally {
        system('stty echo');
        echo PHP_EOL;
    }

    return rtrim((string) $value, "\r\n");
}

echo "\n====================================\n";
echo " CAREERFAIR AFRICA ADMIN SEEDER\n";
echo "====================================\n\n";

try {
    // Find the existing administrator role.
    $roleStatement = $pdo->prepare(
        "SELECT id FROM roles WHERE name = :name LIMIT 1"
    );

    $roleStatement->execute(['name' => 'administrator']);

    $adminRole = $roleStatement->fetch(PDO::FETCH_ASSOC);

    if (!$adminRole) {
        throw new RuntimeException(
            'The administrator role does not exist.'
        );
    }

    // Refuse to create another administrator through this seeder.
    $adminCountStatement = $pdo->prepare("
        SELECT COUNT(*)
        FROM user_roles ur
        INNER JOIN roles r ON r.id = ur.role_id
        WHERE r.name = :role
    ");

    $adminCountStatement->execute(['role' => 'administrator']);

    if ((int) $adminCountStatement->fetchColumn() > 0) {
        throw new RuntimeException(
            'An administrator already exists. Seeder stopped.'
        );
    }

    // Collect administrator details.
    $fullName = trim(readline('Administrator full name: '));

    $email = strtolower(trim(readline('Administrator email: ')));

    if ($fullName === '' || mb_strlen($fullName) > 160) {
        throw new RuntimeException('Invalid administrator name.');
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL) ||
        strlen($email) > 254) {
        throw new RuntimeException('Invalid email address.');
    }

    // Collect and confirm the password.
    $password = readSecret('Create password (minimum 6 characters): ');
    $confirmation = readSecret('Confirm password: ');

    if (strlen($password) < 6) {
        throw new RuntimeException(
            'Password must contain at least 6 characters.'
        );
    }

    if (!hash_equals($password, $confirmation)) {
        throw new RuntimeException('Passwords do not match.');
    }

    // Hash the password securely.
    $passwordHash = password_hash($password, PASSWORD_DEFAULT);

    if ($passwordHash === false) {
        throw new RuntimeException('Password hashing failed.');
    }

    // Create the administrator and assign the role atomically.
    $pdo->beginTransaction();

    $userStatement = $pdo->prepare("
        INSERT INTO users (
            full_name,
            email,
            password_hash,
            account_status,
            email_verified_at
        )
        VALUES (
            :full_name,
            :email,
            :password_hash,
            'active',
            NOW()
        )
    ");

    $userStatement->execute([
        'full_name' => $fullName,
        'email' => $email,
        'password_hash' => $passwordHash,
    ]);

    $userId = (int) $pdo->lastInsertId();

    $assignmentStatement = $pdo->prepare("
        INSERT INTO user_roles (user_id, role_id)
        VALUES (:user_id, :role_id)
    ");

    $assignmentStatement->execute([
        'user_id' => $userId,
        'role_id' => $adminRole['id'],
    ]);

    $pdo->commit();

    echo "\n====================================\n";
    echo " ADMINISTRATOR CREATED SUCCESSFULLY\n";
    echo "====================================\n";
    echo "User ID: {$userId}\n";
    echo "Name: {$fullName}\n";
    echo "Email: {$email}\n";
    echo "Role: administrator\n";
    echo "Account status: active\n";
    echo "Email verified: yes\n";

} catch (Throwable $exception) {

    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }

    echo "\nERROR: " . $exception->getMessage() . "\n";

    exit(1);
}
