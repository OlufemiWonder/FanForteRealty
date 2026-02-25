<?php
class Controller {
    public function json($data, $status = 200) {
        http_response_code($status);
        echo json_encode($data);
    }

    protected function getPostData() {
        return json_decode(file_get_contents("php://input"), true);
    }
}
