#!/bin/sh
# Corre en el VPS de RedactorApp cada 2 minutos (cron de root).
# Trae la rama "publicado" de redactorapp-web y, si cambió, la copia al sitio que sirve nginx.
set -e
REPO=/opt/redactorapp-web
SITIO=/var/www/redactorapp-landing
cd "$REPO"
ANTES=$(git rev-parse HEAD)
git fetch -q origin publicado
git reset -q --hard origin/publicado
DESPUES=$(git rev-parse HEAD)
if [ "$ANTES" != "$DESPUES" ] || [ "$1" = "--forzar" ]; then
  rsync -a --delete --exclude .git "$REPO"/ "$SITIO"/
  echo "$(date '+%F %T') publicado $DESPUES"
fi
