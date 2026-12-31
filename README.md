# Studio Pop !

Des sketchs à filmer à la maison, plan par plan. 1 à 5 participants, sans compte ni base de données.
Créée par David RENAUD.

## Essai sur l'ordinateur

    php -S 127.0.0.1:8123 -t public

Puis http://127.0.0.1:8123/. Tests : `node --test` et `php tests/run.php` (PHP avec `mbstring` et `openssl`).
Pour essayer « Votre avis compte » sans e-mail : copier `config.example.php` en `config.php`, mettre
`'transport' => 'log'` et `'url_site' => 'http://127.0.0.1:8123/'` ; le message arrive dans `var/courriels.txt`.

## Mise en ligne (OVH)

1. Créer le sous-domaine `studiopop.davidrenaud.fr`, dossier racine `studiopop/public`, avec certificat SSL.
2. Envoyer dans `studiopop/` : `public/`, `src/`, `.ovhconfig`, `config.example.php`.
3. Copier `config.example.php` en `config.php` sur le serveur et remplir `secret` et `mail.smtp.pass`.
4. Ouvrir le site, puis envoyer un avis pour vérifier la réception.

Le dossier `var/` (compteur d'envois) se crée tout seul.

## Mise à jour

Augmenter `CACHE` dans `public/sw.js`, ajouter tout nouveau fichier à sa liste, lancer les tests, envoyer
`public/` et `src/`. **Ne jamais écraser le `config.php` en ligne.**

## GitHub Pages

https://drenaud1986.github.io/studio-pop/ : la branche `gh-pages` contient `public/` sans le PHP
(« Votre avis compte » y est donc masqué). Après un envoi sur `main`, la mettre à jour avec :

    bash publier.sh

## Sketchs

Un fichier par sketch dans `public/sketchs/`, tous listés dans `public/sketchs/index.js`.
