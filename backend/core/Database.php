<?php
class Database {
    private $host = "localhost";
    private $db_name = "fanforte_realty";
    private $username = "root";
    private $password = "";
    public $conn;

    public function getConnection() {
        $this->conn = null;
        
        $host = getenv('DB_HOST') ?: "localhost";
        $db_name = getenv('DB_NAME') ?: "fanforte_realty";
        $username = getenv('DB_USER') ?: "root";
        $password = getenv('DB_PASS') !== false ? getenv('DB_PASS') : "";

        try {
            $this->conn = new PDO("mysql:host=" . $host . ";dbname=" . $db_name, $username, $password);
            $this->conn->exec("set names utf8");
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ATTR_ERRMODE_EXCEPTION);
        } catch(PDOException $exception) {
            error_log("Connection error: " . $exception->getMessage());
        }
        return $this->conn;
    }
}
?>
