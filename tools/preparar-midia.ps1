# Comprime os vídeos da pasta tools\entrada e gera a capa (.jpg) de cada um.
# Precisa do ffmpeg instalado (winget install ffmpeg). Uso, na pasta do projeto:
#   powershell -ExecutionPolicy Bypass -File tools\preparar-midia.ps1
#
# Nome do arquivo de entrada = nome que você coloca no campo "arquivo" do js\data.js
$ErrorActionPreference = 'Stop'
$entrada = Join-Path $PSScriptRoot 'entrada'
$saida   = Join-Path $PSScriptRoot 'saida-videos'
$capas   = Join-Path $PSScriptRoot '..\assets\img\capas'
New-Item -ItemType Directory -Force -Path $saida, $capas | Out-Null
Get-ChildItem -Path $entrada -File | Where-Object { $_.Extension -match '^\.(mp4|mov|m4v|mkv)$' } | ForEach-Object {
  $nome = $_.BaseName
  Write-Host "Processando $nome ..."
  $mp4 = Join-Path $saida "$nome.mp4"
  ffmpeg -y -loglevel error -i $_.FullName -vf "scale='min(iw,if(gt(iw,ih),1280,720))':-2" -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart $mp4
  ffmpeg -y -loglevel error -ss 0.5 -i $mp4 -frames:v 1 -vf "scale=540:-2" -q:v 4 (Join-Path $capas "$nome.jpg")
}
Write-Host "Pronto. Suba os arquivos de tools\saida-videos na hospedagem dos vídeos."
