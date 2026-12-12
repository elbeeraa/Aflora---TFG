<?php

class Database {
    public static function getConnection() {
        $host = 'localhost';
        $dbname = 'aflora';
        $username = 'root';
        $password = '';

        try {
            return new PDO(
                "mysql:host=$host;dbname=$dbname;charset=utf8mb4",
                $username,
                $password
            );
        } catch (PDOException $e) {
            die('Error de conexión: ' . $e->getMessage());
        }
    }
}