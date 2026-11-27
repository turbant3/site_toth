#!/usr/bin/env bash
# Publica dist/ no HostGator por SFTP/FTP. NAO coloque senha aqui: o lftp pede ou usa o chaveiro.
# Antes: preencha HOST e USUARIO (painel HostGator > Contas FTP). Teste primeiro com DRY=1.
set -euo pipefail
HOST="ftp.tothambiental.com.br"; USUARIO="COLOQUE_AQUI"; PASTA="/public_html"
STAMP=$(date +%Y%m%d-%H%M)
[ "${DRY:-0}" = "1" ] && echo "(simulacao)" && exit 0
# 1) backup do que esta no ar
lftp -u "$USUARIO" "sftp://$HOST" -e "mkdir -p /backups-site; get $PASTA/index.html -o backup-$STAMP-index.html; get $PASTA/robots.txt -o backup-$STAMP-robots.txt; get $PASTA/sitemap.xml -o backup-$STAMP-sitemap.xml; bye"
# 2) envia
lftp -u "$USUARIO" "sftp://$HOST" -e "put dist/index.html -o $PASTA/index.html; put dist/index_mobile.html -o $PASTA/index_mobile.html; put dist/favicon.ico -o $PASTA/favicon.ico; put dist/og-image.jpg -o $PASTA/og-image.jpg; put dist/robots.txt -o $PASTA/robots.txt; put dist/sitemap.xml -o $PASTA/sitemap.xml; bye"
echo "Publicado. Confira: https://tothambiental.com.br/?v=$STAMP"
