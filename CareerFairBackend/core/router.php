<?php

declare(strict_types=1);

class Router
{
    private array $routes = [];

    // Register a GET route.
    public function get(string $path, callable $handler): void
    {
        $this->addRoute('GET', $path, $handler);
    }

    // Register a POST route.
    public function post(string $path, callable $handler): void
    {
        $this->addRoute('POST', $path, $handler);
    }

    // Register a PUT route.
    public function put(string $path, callable $handler): void
    {
        $this->addRoute('PUT', $path, $handler);
    }

    // Register a PATCH route.
    public function patch(string $path, callable $handler): void
    {
        $this->addRoute('PATCH', $path, $handler);
    }

    // Register a DELETE route.
    public function delete(string $path, callable $handler): void
    {
        $this->addRoute('DELETE', $path, $handler);
    }

    // Store a route
    private function addRoute(
        string $method,
        string $path,
        callable $handler
    ): void {
        $path = '/' . trim($path, '/');

        $this->routes[$method][$path] = $handler;
    }

    // Match and execute an incoming request.
    public function dispatch(
        string $method,
        string $path,
        PDO $pdo
    ): void {

        $path = '/' . trim($path, '/');

        // Check whether this URL exists.
        $pathExists = false;

        foreach ($this->routes as $registeredMethod => $registeredRoutes) {

            if (isset($registeredRoutes[$path])) {
                $pathExists = true;
                break;
            }
        }

        // URL exists, but HTTP method is incorrect.
        if (
            $pathExists &&
            !isset($this->routes[$method][$path])
        ) {
            apiResponse(
                false,
                'HTTP method not allowed.',
                null,
                405
            );
        }

        // URL does not exist.
        if (!isset($this->routes[$method][$path])) {

            apiResponse(
                false,
                'API endpoint not found.',
                null,
                404
            );
        }

        // Execute the matched controller action.
        $handler = $this->routes[$method][$path];

        call_user_func($handler, $pdo);
    }
}
