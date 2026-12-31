<?php

require_once __DIR__ . '/vendor/phpmailer/Exception.php';
require_once __DIR__ . '/vendor/phpmailer/PHPMailer.php';
require_once __DIR__ . '/vendor/phpmailer/SMTP.php';

// Envoie à mail.avis_email. transport : 'smtp', 'mail' ou 'log' (fichier dans var/). Lève une exception si l'envoi échoue.
function envoyerCourriel(array $config, string $sujet, string $texte): void
{
    $mail = $config['mail'];
    if ($mail['transport'] === 'log') {
        if (!file_put_contents(__DIR__ . '/../var/courriels.txt', "{$mail['avis_email']}\n$sujet\n$texte\n", FILE_APPEND)) {
            throw new RuntimeException('E-mail non envoyé.');
        }
        return;
    }
    $m = new PHPMailer\PHPMailer\PHPMailer(true);
    $m->CharSet = 'utf-8';
    $m->Timeout = 10;
    if ($mail['transport'] === 'smtp') {
        $m->isSMTP();
        $m->Host = $mail['smtp']['host'];
        $m->Port = $mail['smtp']['port'];
        $m->SMTPSecure = $mail['smtp']['secure'];
        $m->SMTPAuth = $mail['smtp']['user'] !== '';
        $m->Username = $mail['smtp']['user'];
        $m->Password = $mail['smtp']['pass'];
    }
    $m->setFrom($mail['from'], $mail['fromName']);
    $m->addAddress($mail['avis_email']);
    $m->Subject = $sujet;
    $m->Body = $texte;
    $m->send();
}
