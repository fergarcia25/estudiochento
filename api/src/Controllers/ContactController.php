<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Helpers\Security;
use App\Helpers\Response;

class ContactController
{
    public function handle(): void
    {
        $input = json_decode(file_get_contents('php://input'), true);

        if (!$input) {
            Response::error('Datos inválidos');
        }

        $nombre = Security::sanitizeInput($input['nombre'] ?? '');
        $email = Security::sanitizeEmail($input['email'] ?? '');
        $telefono = Security::sanitizeInput($input['telefono'] ?? '');
        $consulta = Security::sanitizeTextarea($input['consulta'] ?? '');

        if ($nombre === '' || $email === '' || $consulta === '') {
            Response::error('Por favor, completá tus datos correctamente.');
        }

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            Response::error('Email inválido');
        }

        try {
            $this->sendEmail($nombre, $email, $telefono, $consulta);
            Response::success('Enviado! En breve nos pondremos en contacto. Muchas gracias.');
        } catch (\Throwable $e) {
            Response::error('Error al enviar el mensaje. Intentalo de nuevo.', 500);
        }
    }

    private function sendEmail(string $nombre, string $email, string $telefono, string $consulta): void
    {
        $to = 'consultas@estudiochento.com';

        $subject = 'Nueva consulta - Estudio Chento';
        $headers = [
            'MIME-Version: 1.0',
            'Content-Type: text/html; charset=UTF-8',
            'From: ' . $email,
            'Reply-To: ' . $email,
            'X-Mailer: PHP/' . PHP_VERSION,
        ];

        $body = $this->buildEmailBody($nombre, $email, $telefono, $consulta);

        if (!mail($to, $subject, $body, implode("\r\n", $headers))) {
            throw new \RuntimeException('Error al enviar el correo');
        }
    }

    private function buildEmailBody(string $nombre, string $email, string $telefono, string $consulta): string
    {
        return '
        <body>
        <div style="padding:20px; max-width:600px; font-family:sans-serif;">
            <img src="https://www.estudiochento.com/images/logo.png" alt="Estudio Chento" style="max-width:200px;">
            <h3>Nueva consulta de ' . htmlspecialchars($nombre, ENT_QUOTES, 'UTF-8') . '</h3>
            <p><strong>Nombre:</strong> ' . htmlspecialchars($nombre, ENT_QUOTES, 'UTF-8') . '</p>
            <p><strong>Email:</strong> ' . htmlspecialchars($email, ENT_QUOTES, 'UTF-8') . '</p>
            <p><strong>Teléfono:</strong> ' . htmlspecialchars($telefono, ENT_QUOTES, 'UTF-8') . '</p>
            <p><strong>Consulta:</strong><br>' . nl2br(htmlspecialchars($consulta, ENT_QUOTES, 'UTF-8')) . '</p>
            <br>
            <a href="mailto:' . htmlspecialchars($email, ENT_QUOTES, 'UTF-8') . '"
               style="display:inline-block; padding:12px 24px; border:1px solid #ccc; border-radius:8px; color:#666; text-decoration:none;">
               Responder a ' . htmlspecialchars($nombre, ENT_QUOTES, 'UTF-8') . '
            </a>
        </div>
        </body>
        ';
    }
}
