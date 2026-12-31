<?php

// Copier en config.php (ignoré par git), hors de public/, et remplir. Ne jamais versionner config.php.
return [
    // Adresse publique, avec https:// en ligne.
    'url_site' => 'https://studiopop.davidrenaud.fr/',
    // Longue chaîne aléatoire : php -r "echo bin2hex(random_bytes(32));"
    'secret' => '',
    'mail' => [
        'transport'  => 'smtp',                   // 'smtp' (recommandé), 'mail' (fonction PHP) ou 'log' (fichier)
        'from'       => 'no-reply@davidrenaud.fr', // adresse du domaine, autorisée par la boîte SMTP
        'fromName'   => 'David RENAUD',
        'avis_email' => 'toi@example.org',        // vide : formulaire « Votre avis compte » masqué
        'smtp'       => [
            'host'   => 'ssl0.ovh.net',
            'port'   => 465,                      // 465 + 'ssl', ou 587 + 'tls' (STARTTLS)
            'secure' => 'ssl',
            'user'   => 'toi@example.org',
            'pass'   => '',
        ],
    ],
];
