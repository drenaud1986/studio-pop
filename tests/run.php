<?php
require __DIR__ . '/../src/avis.php';

$dossier = sys_get_temp_dir() . '/carnet-test-' . bin2hex(random_bytes(6));
mkdir($dossier);
$config = ['url_site' => 'https://studiopop.davidrenaud.fr/', 'secret' => 'x', 'mail' => ['avis_email' => 'editeur@example.org']];
$envois = [];
$panne = false;
$envoyer = function (array $c, string $sujet, string $texte) use (&$envois, &$panne): void {
    if ($panne) throw new RuntimeException('smtp');
    $envois[] = [$sujet, $texte];
};
$appel = fn (string $corps, string $methode = 'POST', ?string $origine = 'https://studiopop.davidrenaud.fr', string $ip = '1.1.1.1', ?array $c = null)
    => traiterAvis($c ?? $config, $methode, $origine, $ip, $corps, $dossier, $envoyer);
$corps = fn (string $texte, string $type = 'idee') => json_encode(['type' => $type, 'texte' => $texte]);
$rates = 0;
$verifie = function (string $nom, bool $ok) use (&$rates): void {
    echo ($ok ? 'ok   ' : 'RATÉ ') . "$nom\n";
    $rates += $ok ? 0 : 1;
};

$verifie('ouvert si une adresse est réglée', $appel('', 'GET') === [200, ['ouvert' => true]]);
$verifie('fermé sans adresse', $appel('', 'GET', c: ['mail' => ['avis_email' => '']] + $config) === [200, ['ouvert' => false]]);
$verifie('méthode refusée', $appel('', 'PUT')[0] === 405);
$verifie('autre origine refusée', $appel($corps('salut'), origine: 'https://ailleurs.example')[0] === 403);
$verifie('texte vide refusé', $appel($corps('   '))[0] === 400);
$verifie('texte trop long refusé', $appel($corps(str_repeat('é', 2001)))[0] === 400);
$verifie('type inconnu refusé', $appel($corps('a', 'autre'))[0] === 400);
$verifie('JSON abîmé refusé', $appel('{')[0] === 400);
$panne = true;
$verifie('envoi en panne : 503', $appel($corps('a'))[0] === 503);
$panne = false;
$verifie('trois envois acceptés', $appel($corps('1'))[0] === 200 && $appel($corps('2'))[0] === 200 && $appel($corps('3', 'bug'))[0] === 200 && count($envois) === 3);
$verifie('quatrième envoi refusé', $appel($corps('4'))[0] === 429);
$verifie('autre adresse acceptée', $appel($corps('5'), ip: '2.2.2.2')[0] === 200);

$verifie('sans secret : fermé', $appel($corps('a'), ip: '3.3.3.3', c: ['secret' => ''] + $config)[0] === 503);
$verifie('dossier non inscriptible : 503', traiterAvis($config, 'POST', null, '4.4.4.4', $corps('a'), $dossier . '/absent', $envoyer)[0] === 503);
for ($i = 0; $i < 30; $i++) $code = $appel($corps('a'), ip: "10.0.0.$i")[0];
$verifie('plafond global', $code === 429);

array_map('unlink', glob("$dossier/*"));
rmdir($dossier);
exit($rates ? 1 : 0);
