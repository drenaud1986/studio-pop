#!/usr/bin/env bash
# Met sur GitHub Pages le dossier public/ du dernier commit, sans les fichiers propres au serveur OVH.
set -euo pipefail
cd "$(dirname "$0")"
export GIT_INDEX_FILE=.git/index-pages
trap 'rm -f "$GIT_INDEX_FILE"' EXIT
git read-tree HEAD:public
git update-index --force-remove avis.php .htaccess
git update-index --add --cacheinfo "100644,$(git hash-object -w --stdin </dev/null),.nojekyll"
commit=$(git commit-tree "$(git write-tree)" -m "Mise en ligne de $(git rev-parse --short HEAD)")
git push -f origin "$commit:refs/heads/gh-pages"
