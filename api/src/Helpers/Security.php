<?php

declare(strict_types=1);

namespace App\Helpers;

class Security
{
    private const BLOCKED_CHARS = [')', '(', '/', '=', "'", '$', ';', '&', '#', '<', '>'];
    private const BLOCKED_CHARS_TEXTAREA = ['/', '=', "'", '$', '&', '#', '<', '>'];

    public static function sanitizeInput(?string $value): string
    {
        if ($value === null || $value === '') {
            return '';
        }

        $value = str_replace(self::BLOCKED_CHARS, '', $value);
        return trim($value);
    }

    public static function sanitizeTextarea(?string $value): string
    {
        if ($value === null || $value === '') {
            return '';
        }

        $value = str_replace(self::BLOCKED_CHARS_TEXTAREA, '', $value);
        $value = str_replace(';', '.', $value);
        return trim($value);
    }

    public static function sanitizeEmail(?string $email): string
    {
        $email = self::sanitizeInput($email);
        return filter_var($email, FILTER_SANITIZE_EMAIL);
    }
}
