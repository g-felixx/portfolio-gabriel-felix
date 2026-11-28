#!/usr/bin/env bash
# Comprime os vídeos da pasta tools/entrada e gera a capa (.jpg) de cada um.
# Precisa do ffmpeg instalado. Uso:  bash tools/preparar-midia.sh
#
# Nome do arquivo de entrada = nome que você coloca no campo "arquivo" do js/data.js
# Exemplo: tools/entrada/bicudos-01.mov  ->  saida-videos/bicudos-01.mp4  +  assets/img/capas/bicudos-01.jpg
set -e
cd "$(dirname "$0")"
mkdir -p saida-videos ../assets/img/capas
shopt -s nullglob nocaseglob
for f in entrada/*.mp4 entrada/*.mov entrada/*.m4v entrada/*.mkv; do
  nome=$(basename "${f%.*}")
  echo "Processando $nome ..."
  ffmpeg -y -loglevel error -i "$f" \
    -vf "scale='min(iw,if(gt(iw,ih),1280,720))':-2" \
    -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p \
    -c:a aac -b:a 96k -movflags +faststart \
    "saida-videos/$nome.mp4"
  ffmpeg -y -loglevel error -ss 0.5 -i "saida-videos/$nome.mp4" \
    -frames:v 1 -vf "scale=540:-2" -q:v 4 "../assets/img/capas/$nome.jpg"
done
echo "Pronto. Suba tools/saida-videos/*.mp4 na hospedagem dos vídeos."
