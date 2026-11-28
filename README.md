# Portfólio Gabriel Felix

Site em HTML, CSS e JavaScript puros. Não precisa instalar nada para rodar: abra o `index.html` no navegador, ou hospede a pasta inteira.

## Estrutura

```
index.html          página (home, case, galeria e stories são telas do mesmo arquivo)
css/style.css       visual
js/data.js          TUDO que você edita: marcas, textos, resultados, WhatsApp, pastas de mídia
js/app.js           funcionamento do site (não precisa mexer)
assets/img/capas/   capas dos vídeos (.jpg)
assets/img/fotos/   fotos da galeria (.jpg)
assets/videos/      vídeos, se for hospedar junto com o site (opcional)
tools/              scripts para comprimir vídeos e gerar as capas
```

## O que trocar primeiro (js/data.js)

1. `CONFIG.whatsapp`: já está com o número do Gabriel (`5513998057017`). Troque se mudar.
2. `CONFIG.pastaVideos`: endereço onde os vídeos ficam hospedados (veja abaixo).
3. Cada marca: textos, resultados e números reais. Os números e a estratégia atuais são exemplos.
4. `PERFIL_STATS` (números do topo) e `GERAIS` (seção Resultados): hoje +30 clientes, +500 vídeos e +20M views.
5. Em `index.html`: o texto de "Quem somos" (procure `id="sobre"`). A foto de "Quem somos" é `assets/img/gabriel-sobre.jpg` e a da bolinha do topo é `assets/img/gabriel.jpg`; troque os arquivos para mudar as fotos.

## Depoimentos de clientes

No `js/data.js`, em `DEPOIMENTOS`, liste os prints e as frases. Salve os prints em `assets/img/prints/` (cubra telefone e foto de quem não autorizou).

```js
const DEPOIMENTOS={
  prints:[{arquivo:'bicudos-01.png',marca:'Bicudos Honda'}],
  frases:[{texto:'Frase do cliente.',nome:'Fulano',marca:'Nome da marca',resultado:'3x mais pedidos'}]
};
```

Com as listas vazias, o site mostra espaços tracejados de exemplo. Preencha uma delas e o espaço da outra continua tracejado até você preencher também.

## Como adicionar um vídeo ou foto

No `js/data.js`, dentro da marca, preencha o campo `arquivo` com o NOME do arquivo, sem extensão:

```js
videos:[
  {titulo:"Chegou a nova da linha",views:"820 mil",arquivo:'bicudos-01'},
]
```

O site procura:
- capa: `assets/img/capas/bicudos-01.jpg` (aparece na hora, enquanto o vídeo carrega, e nos cards)
- vídeo: `CONFIG.pastaVideos + 'bicudos-01.mp4'`
- foto: `assets/img/fotos/<arquivo>.jpg`

Se `arquivo` ficar vazio, ou o arquivo não existir, aparece o degradê colorido no lugar. Nada quebra.

Os dois primeiros vídeos de cada marca formam o story. O primeiro é o destaque da página da marca.
Para adicionar uma marca nova, copie um bloco inteiro de `MARCAS` e troque `id`, `nome`, `sig` e os textos.

## Preparar os vídeos (comprimir e gerar capa)

Vídeo direto do celular pesa muito. Coloque os originais em `tools/entrada/`, com o nome final (ex.: `bicudos-01.mov`), e rode:

- Windows: `powershell -ExecutionPolicy Bypass -File tools\preparar-midia.ps1`
- Mac/Linux: `bash tools/preparar-midia.sh`

Precisa do ffmpeg. O script gera `tools/saida-videos/<nome>.mp4` (720 px, em geral 2 a 5 MB por vídeo) e `assets/img/capas/<nome>.jpg`. O script de Mac/Linux foi testado; o de Windows não foi testado, então confira o resultado na primeira vez.

Envie as fotos já em `.jpg`, com no máximo uns 1600 px de largura.

## Onde hospedar

- **Site (HTML, CSS, JS, capas e fotos):** Netlify, Vercel, Cloudflare Pages ou GitHub Pages. Todos são gratuitos para esse uso. Arraste a pasta do projeto, sem `tools/entrada`.
- **Vídeos:** num serviço separado, e o endereço vai em `CONFIG.pastaVideos`. Opções: Cloudflare R2, Bunny Storage com CDN ou um bucket S3. Vale ter HTTPS e deixar o arquivo público.
  - Se os vídeos forem curtos e comprimidos, também dá para pôr em `assets/videos/` e usar `pastaVideos:'assets/videos/'`. Na Cloudflare Pages o limite é de 25 MB por arquivo.
- Os vídeos precisam ser `.mp4` com H.264 e áudio AAC. É o que o script gera, e toca em qualquer celular.

## Testar no computador

Abrir o `index.html` com duplo clique funciona. Se os vídeos locais não tocarem, rode um servidor simples na pasta: `python -m http.server 8000` e abra `http://localhost:8000`.
