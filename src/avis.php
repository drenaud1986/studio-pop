<?php

// « Votre avis compte » : un e-mail à l'éditeur, 3 par heure et par adresse. Le message n'est gardé nulle part.

const TYPES_AVIS = ['bug' => 'bug', 'idee' => 'idée'];

// Renvoie [code HTTP, réponse].
function traiterAvis(array $config, string $methode, ?string $origine, string $ip, string $corps, string $dossier, callable $envoyer): array
{
    $editeur = $config['mail']['avis_email'] ?? '';
    if ($methode === 'GET') {
        return [200, ['ouvert' => $editeur !== '' && ($config['secret'] ?? '') !== '']];
    }
    if ($methode !== 'POST') {
        return [405, ['erreur' => 'Méthode refusée.']];
    }
    // Comparée à url_site, jamais à l'en-tête Host.
    if ($origine !== null && parse_url($origine, PHP_URL_HOST) !== parse_url($config['url_site'], PHP_URL_HOST)) {
        return [403, ['erreur' => 'Origine refusée.']];
    }
    $demande = json_decode($corps, true);
    $texte = is_string($demande['texte'] ?? null) ? trim($demande['texte']) : '';
    $type = is_string($demande['type'] ?? null) ? $demande['type'] : '';
    if (!isset(TYPES_AVIS[$type]) || $texte === '' || mb_strlen($texte) > 2000) {
        return [400, ['erreur' => 'Écris un message de 2 000 caractères au plus.']];
    }
    if ($editeur === '' || ($config['secret'] ?? '') === '') {
        return [503, ['erreur' => 'Les avis ne sont pas encore ouverts.']];
    }
    $cle = hash_hmac('sha256', $ip, (string) $config['secret']);
    if (!is_dir($dossier) || !is_writable($dossier)) {
        return [503, ['erreur' => 'Les avis sont indisponibles pour le moment.']];
    }
    // 3 par adresse et 20 en tout par heure : changer d'adresse ne suffit pas à inonder la boîte.
    if (!compterAvis($dossier, $cle, 1) || !compterAvis($dossier, 'total', 1, 20)) {
        return [429, ['erreur' => 'Trop de messages : réessaie dans une heure.']];
    }
    try {
        $envoyer($config, 'Studio Pop : ' . TYPES_AVIS[$type], "Message envoyé depuis l'application :\n\n$texte\n");
    } catch (Throwable $e) {
        error_log('avis : ' . $e->getMessage());
        compterAvis($dossier, $cle, -1);
        compterAvis($dossier, 'total', -1);
        return [503, ['erreur' => 'L’e-mail n’a pas pu partir. Réessaie dans quelques minutes.']];
    }
    return [200, ['ok' => true]];
}

// Ajoute (ou rend) un essai. Faux si la limite est atteinte.
function compterAvis(string $dossier, string $cle, int $pas, int $max = 3, int $duree = 3600): bool
{
    $fichier = fopen("$dossier/avis.json", 'c+');
    if (!$fichier) {
        return false;
    }
    flock($fichier, LOCK_EX);
    $essais = json_decode((string) stream_get_contents($fichier), true) ?: [];
    $maintenant = time();
    $essais = array_filter(array_map(fn (array $l) => array_values(array_filter($l, fn (int $t) => $t > $maintenant - $duree)), $essais));
    $liste = $essais[$cle] ?? [];
    $permis = $pas < 0 || count($liste) < $max;
    if ($pas < 0) {
        array_pop($liste);
    } elseif ($permis) {
        $liste[] = $maintenant;
    }
    $essais[$cle] = $liste;
    ftruncate($fichier, 0);
    rewind($fichier);
    fwrite($fichier, json_encode(array_filter($essais)));
    fclose($fichier);
    return $permis;
}
