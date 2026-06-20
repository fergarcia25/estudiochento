<?php

declare(strict_types=1);

namespace App;

class Router
{
    private array $routes = [];

    public function post(string $path, string $handler): void
    {
        $this->routes['POST'][$path] = $handler;
    }

    public function dispatch(): void
    {
        $method = $_SERVER['REQUEST_METHOD'];
        $uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

        $handler = $this->routes[$method][$uri] ?? null;

        if (!$handler) {
            http_response_code(404);
            echo json_encode(['error' => 'Ruta no encontrada']);
            return;
        }

        [$class, $method] = explode('@', $handler);

        if (!class_exists($class)) {
            http_response_code(500);
            echo json_encode(['error' => 'Controlador no encontrado']);
            return;
        }

        $controller = new $class();
        $controller->$method();
    }
}
