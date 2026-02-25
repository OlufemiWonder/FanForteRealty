<?php
class Router {
    protected $routes = [];

    public function add($method, $route, $controller) {
        $this->routes[] = [
            'method' => $method,
            'route' => $route,
            'controller' => $controller
        ];
    }

    public function dispatch($url, $method) {
        foreach ($this->routes as $route) {
            if ($route['route'] === $url && $route['method'] === $method) {
                $controllerAction = explode('@', $route['controller']);
                $controllerName = $controllerAction[0];
                $actionName = $controllerAction[1];

                require_once "../controllers/$controllerName.php";
                $controller = new $controllerName();
                $controller->$actionName();
                return;
            }
        }
        http_response_code(404);
        echo json_encode(["message" => "Route not found"]);
    }
}
?>
