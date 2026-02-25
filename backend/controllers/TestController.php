<?php
class TestController extends Controller {
    public function index() {
        $db = new Database();
        $conn = $db->getConnection();
        
        if ($conn) {
            echo json_encode([
                "message" => "Backend is working!",
                "database" => "Connected successfully"
            ]);
        } else {
            echo json_encode([
                "message" => "Backend is working!",
                "database" => "Connection failed"
            ]);
        }
    }
}
