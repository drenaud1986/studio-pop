<?php

ini_set('display_errors', '0'); // jamais de chemin du serveur dans la réponse
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

$racine = dirname(__DIR__);
if (!is_file("$racine/config.php")) {
    http_response_code($_SERVER['REQUEST_METHOD'] === 'GET' ? 200 : 503);
    echo json_encode($_SERVER['REQUEST_METHOD'] === 'GET' ? ['ouvert' => false] : ['erreur' => 'Les avis ne sont pas encore ouverts.'], JSON_UNESCAPED_UNICODE);
    exit;
}
require "$racine/src/avis.php";
require "$racine/src/courriel.php";
if (!is_dir("$racine/var")) {
    mkdir("$racine/var", 0700);
}
[$code, $reponse] = traiterAvis(
    require "$racine/config.php",
    $_SERVER['REQUEST_METHOD'],
    $_SERVER['HTTP_ORIGIN'] ?? null,
    $_SERVER['REMOTE_ADDR'] ?? '',
    (string) file_get_contents('php://input', length: 20000),
    "$racine/var",
    'envoyerCourriel',
);
http_response_code($code);
echo json_encode($reponse, JSON_UNESCAPED_UNICODE);
